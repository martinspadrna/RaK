import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {runNamedDeclarations} from './runtime-vm-fixture.mjs';

const read = file => fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const localKey = 'rotace_kalkulacky_state_v123';
const metaKey = 'rotace_supabase_local_state_v1';
const rotation = name => ({months: {'2027-01': {hard: {rows: [{date: '2.1.', cells: [name]}]}}}});
const fingerprint = payload => {
  const json = JSON.stringify(payload);
  let hash = 2166136261;
  for (let i=0; i<json.length; i++) hash = Math.imul(hash ^ json.charCodeAt(i), 16777619);
  return json.length.toString(36)+':'+(hash>>>0).toString(36);
};
const record = (payload, revision=10, savedAt=50) => ({payload, revision, savedAt, fingerprint:fingerprint(payload)});

function fixture({local=record(rotation('Worker A')), durable=record(rotation('Worker A')), failLocal=false, failDurable=false}={}) {
  const memory = new Map();
  if (local) {
    memory.set(localKey, JSON.stringify(local.payload));
    memory.set(metaKey, JSON.stringify({rotationMeta: local, rotationSavedAt:local.savedAt}));
  }
  let disk = durable ? JSON.stringify(durable) : null;
  const counts = {localRead:0, metaRead:0, durableRead:0, localWrite:0, durableWrite:0, hashSerializations:0};
  const window = {location:{href:'https://test.invalid/'}};
  const localStorage = {
    getItem:key=>{if(key===localKey)counts.localRead++;else if(key===metaKey)counts.metaRead++;return memory.get(key)??null;},
    setItem:(key,value)=>{if(failLocal)throw Error('quota');if(key===localKey)counts.localWrite++;memory.set(key,value);}
  };
  const caches = {open:async()=>({
    match:async()=>{counts.durableRead++;return disk?{json:async()=>JSON.parse(disk)}:null;},
    put:async(_, response)=>{if(failDurable)throw Error('disk');counts.durableWrite++;disk=await response.text();}
  })};
  const countedJSON = {parse:JSON.parse,stringify(value,...args){if(value?.months)counts.hashSerializations++;return JSON.stringify(value,...args);}};
  vm.runInNewContext(read('rak-rotation-local-store.js'), {window,localStorage,caches,JSON:countedJSON,URL,Response});
  const state = {cacheGuard:{}};
  const {api} = runNamedDeclarations({modules:[{source:read('supabase-bridge.js'),names:['loadBestOfflineRotationState']}],globals:{window,state},exports:{load:'loadBestOfflineRotationState'}});
  return {store:window.RakRotationLocalStore,state,counts,memory,load:api.load};
}

test('healthy offline startup fingerprints the two verified candidates only once each',async()=>{
  const f=fixture();
  const result=await f.store.loadBestOfflineRotationState({repair:true});
  assert.equal(result.revision,10);
  assert.deepEqual(f.counts,{localRead:1,metaRead:1,durableRead:1,localWrite:0,durableWrite:0,hashSerializations:2});
});
test('bridge selection and diagnostics share one read of each healthy offline copy',async()=>{
  const f=fixture();
  await f.load({repair:true});
  assert.deepEqual(f.counts,{localRead:1,metaRead:1,durableRead:1,localWrite:0,durableWrite:0,hashSerializations:2});
  assert.equal(f.state.cacheGuard.rotationOfflineCopies,2);
  assert.equal(f.state.cacheGuard.rotationOfflineSelection,'durable-cache');
  assert.equal(f.state.cacheGuard.rotationOfflineReady,true);
  // A later operation must read again, not return a stale memoized copy.
  f.memory.set(localKey, JSON.stringify(rotation('Worker B')));
  f.memory.set(metaKey, JSON.stringify({rotationMeta:record(rotation('Worker B'),11,60)}));
  const result=await f.load({repair:true});
  assert.equal(result.revision,11);
  assert.equal(result.payload.months['2027-01'].hard.rows[0].cells[0],'Worker B');
  assert.equal(f.counts.durableWrite,1);
});
test('repair chooses newer revision and verifies replacement copy, even with older timestamp',async()=>{
  const f=fixture({local:record(rotation('Old'),9,999), durable:record(rotation('New'),10,50)});
  const {selected,diagnostics}=await f.store.loadBestOfflineRotationStateWithDiagnostics({repair:true});
  assert.equal(selected.revision,10);
  assert.equal(diagnostics.local.revision,10);
  assert.equal(diagnostics.durable.revision,10);
  assert.equal(diagnostics.equivalent,true);
  assert.equal(f.counts.localWrite,1);
  assert.equal(f.counts.durableWrite,0);
});
test('corrupt local metadata never outranks a verified durable revision',async()=>{
  const f=fixture({local:{...record(rotation('Old'),900,999),fingerprint:'wrong'},durable:record(rotation('New'),10,50)});
  const {selected,diagnostics}=await f.store.loadBestOfflineRotationStateWithDiagnostics({repair:false});
  assert.equal(selected.revision,10);
  assert.equal(diagnostics.local.revision,0);
  assert.equal(diagnostics.equivalent,false);
  assert.equal(f.counts.localWrite,0);
});
test('corrupt durable payload is rejected and repaired from the local verified one',async()=>{
  const f=fixture({durable:{...record(rotation('Broken'),900,999),fingerprint:'bad'}});
  const {selected,diagnostics}=await f.store.loadBestOfflineRotationStateWithDiagnostics({repair:true});
  assert.equal(selected.revision,10);
  assert.equal(diagnostics.copies,2);
  assert.equal(diagnostics.equivalent,true);
  assert.equal(f.counts.durableWrite,1);
  assert.equal(f.counts.durableRead,2);
});
test('failed repair reports a single verified copy and never promotes corrupt copy',async()=>{
  const f=fixture({durable:{...record(rotation('Broken'),900,999),fingerprint:'bad'},failDurable:true});
  const result=await f.load({repair:true});
  assert.equal(result.revision,10);
  assert.equal(f.state.cacheGuard.rotationOfflineCopies,1);
  assert.equal(f.state.cacheGuard.rotationOfflineError,'rotation-offline-single-copy');
  assert.equal(f.counts.durableWrite,0);
  const localFailure=fixture({local:null, failLocal:true});
  const repaired=await localFailure.store.loadBestOfflineRotationStateWithDiagnostics({repair:true});
  assert.equal(repaired.diagnostics.copies,1);
  assert.equal(repaired.diagnostics.local.present,false);
});
test('missing copies remain missing and the caller receives truthful status',async()=>{
  const f=fixture({local:null,durable:null});
  assert.equal(await f.load(),null);
  assert.equal(f.state.cacheGuard.rotationOfflineReady,false);
  assert.equal(f.state.cacheGuard.rotationOfflineCopies,0);
  assert.equal(f.state.cacheGuard.rotationOfflineError,'rotation-offline-missing');
});
test('explicit persistence continues to verify both read-backs',async()=>{
  const f=fixture();
  const r=await f.store.persistRotationOfflineSnapshot(rotation('Fresh'),{revision:12});
  assert.equal(r.ok,true);
  assert.equal(r.copies,2);
  assert.equal(r.revision,12);
  const failure=fixture({failDurable:true});
  const partial=await failure.store.persistRotationOfflineSnapshot(rotation('Fresh'),{revision:12});
  assert.equal(partial.copies,1);
  assert.equal(partial.durable,false);
});
test('legacy store remains compatible with a new bridge during PWA updates',async()=>{
  const state={cacheGuard:{}};
  let reads=0,diagnostics=0;
  const window={RakRotationLocalStore:{
    loadBestOfflineRotationState:async()=>{reads++;return record(rotation('Legacy'));},
    getRotationOfflineDiagnostics:async()=>{diagnostics++;return {offlineReady:true,copies:2,selectedSource:'durable-cache'};}
  }};
  const {api}=runNamedDeclarations({modules:[{source:read('supabase-bridge.js'),names:['loadBestOfflineRotationState']}],globals:{window,state},exports:{load:'loadBestOfflineRotationState'}});
  assert.equal((await api.load()).revision,10);
  assert.equal(reads,1);
  assert.equal(diagnostics,1);
  assert.equal(state.cacheGuard.rotationOfflineCopies,2);
});
test('changed rotation renders each subview only once and keeps fallback and Home updates',()=>{
  const source=read('app-rotation-sync.js');
  const app={rotation:rotation('Old'),selectedMonth:'2027-01',selectedName:'Worker A',selectedYear:2027};
  for(const full of [true,false]){
    let counts={save:0,full:0,stats:0,month:0,person:0,home:0};
    const subviews={renderStatsPanel:()=>counts.stats++,renderMonth:()=>counts.month++,renderPerson:()=>counts.person++};
    const globals={app,...subviews,saveRotationData:()=>counts.save++,getAvailableYears:()=>[2027],updateDashboard:()=>counts.home++};
    if(full)globals.renderRotace=()=>{counts.full++;subviews.renderStatsPanel();subviews.renderMonth();subviews.renderPerson();};
    const {api}=runNamedDeclarations({modules:[{source,names:['applyRakRotationState']}],globals,exports:{apply:'applyRakRotationState'}});
    api.apply(rotation(full?'New':'Newer'),{});
    assert.deepEqual(counts,{save:1,full:Number(full),stats:1,month:1,person:1,home:1});
    api.apply(app.rotation,{});
    assert.deepEqual(counts,{save:1,full:Number(full),stats:1,month:1,person:1,home:1});
  }
  const renderer=read('rotace.js').slice(0,read('rotace.js').indexOf('function setRotaceHtmlIfChanged'));
  for(const call of ['renderStatsPanel()','renderMonth(app.selectedMonth)','renderPerson(app.selectedName)'])assert(renderer.includes(call));
});
