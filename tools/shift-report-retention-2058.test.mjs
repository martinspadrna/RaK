import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
const source = fs.readFileSync(new URL('../rak-shift-report.js',import.meta.url),'utf8');
const instrumented = source.replace('  window.rakExpireShiftReportDraftIfDue=', '  window.__test={reportTeam,defaultShiftContext,draftStorageKey,draftRetentionDeadline,loadDraft,makeSavedDraft,archiveDraft,readArchive,reportText,formatShiftReportText,saveDraft,restoreArchivedDraft};\n  window.rakExpireShiftReportDraftIfDue=');
assert.notEqual(source,instrumented);
function fixture({team='A',account='test-a',now=new Date(2027,1,7,12)}={}) {
  const values = new Map(), calls = [];
  let activeTeam=team,activeAccount=account,failKey='', currentState=null, confirm=true;
  const NativeDate=Date;
  class Clock extends Date { constructor(...args){super(...(args.length?args:[now.getTime()]));} static now(){return now.getTime();} }
  const doc={readyState:'loading',addEventListener(){},getElementById(){return null;}};
  const store={getItem:k=>values.get(k)??null,setItem(k,v){if(failKey && k.endsWith(failKey))throw Error('quota');values.set(k,v);},removeItem:k=>values.delete(k)};
  const ctx=vm.createContext({Date:Clock,Intl,document:doc,localStorage:store,rakUserProfileGet:()=>({accountNumber:activeAccount,shiftTeam:activeTeam}),getRakActiveAccountShiftInfo:()=>({accountId:activeAccount,team:activeTeam||'D',outside:false}),getTeamShiftState:()=>currentState,getDashboardNextTeamShift:(anchor,team)=>{calls.push(team);return {start:new Clock(anchor.getTime()+({A:24,B:48,C:72,D:96}[team])*3600000)};},confirm:()=>confirm,rakAdminCanOpenShiftReport:()=>true});
  ctx.window=ctx;
  vm.runInContext(instrumented,ctx);
  const api=ctx.__test;
  const root={dataset:{reportTeam:team,reportAccountKey:api.draftStorageKey()},querySelector:(sel)=>sel==='.rakShiftDate'?{value:'2027-02-07'}:sel==='.rakShiftShift'?{value:'R8'}:sel==='.rakShiftTotalNok'?{value:'5'}:null,querySelectorAll:()=>[]};
  const draft={date:'2027-02-07',shift:'R8',team,production:{mo:[{index:'AF',qty:'10'}]},problems:[]};
  return {api,ctx,values,calls,root,draft,key:api.draftStorageKey(),setTeam(v){activeTeam=v;},setAccount(v){activeAccount=v;},fail(v){failKey=v;},setState(v){currentState=v;},setConfirm(v){confirm=v;},clock:(...args)=>new Clock(...args)};
}
test('deadline follows each report team and is not changed by profile reassignment',()=>{
  for(const team of ['A','B','C','D']){
    const f=fixture({team});const saved=f.api.makeSavedDraft(f.draft,f.clock(2027,1,6,6));
    f.setTeam(team==='A'?'D':'A');f.api.draftRetentionDeadline(saved);
    assert.deepEqual(f.calls,[team,team]);assert.equal(saved.retentionTeam,team);
  }
});
test('unknown team or corrupt dates do not expire reports',()=>{
  const f=fixture({team:''});
  assert.equal(f.api.draftRetentionDeadline({updatedAt:'2027-02-01',draft:f.draft}),null);
  f.setTeam('B');assert.equal(f.api.draftRetentionDeadline({updatedAt:'invalid',draft:f.draft}),null);
  assert.equal(f.calls.length,0);
});
test('v1 hardcoded deadline and team are ignored, expired draft is backed up before removal',()=>{
  const f=fixture({team:'B'});
  const legacy={updatedAt:f.clock(2027,1,4,6).toISOString(),retainUntil:f.clock(2027,1,20,6).toISOString(),retentionVersion:1,retentionTeam:'D',draft:{...f.draft,team:undefined}};
  f.values.set(f.key,JSON.stringify(legacy));assert.equal(f.api.loadDraft(),null);
  assert.equal(f.values.has(f.key),false);const archived=f.api.readArchive(f.key);
  assert.equal(archived.length,1);assert.equal(archived[0].draft.team,'B');assert.equal(archived[0].draft.production.mo[0].qty,'10');assert.equal(f.calls[0],'B');
});
test('failure to archive never deletes active report',()=>{
  const f=fixture();const saved=f.api.makeSavedDraft(f.draft,f.clock(2027,1,4,6));f.values.set(f.key,JSON.stringify(saved));
  f.fail(':archive');assert.equal(f.api.loadDraft().draft.production.mo[0].qty,'10');assert.ok(f.values.has(f.key));
});
test('account switch cannot read or overwrite another report',()=>{
  const f=fixture();assert.equal(f.api.saveDraft(f.root),true);const original=f.values.get(f.key);
  f.setAccount('test-b');assert.equal(f.api.loadDraft(),null);assert.equal(f.api.saveDraft(f.root),false);assert.equal(f.values.get(f.key),original);
  f.setAccount('');assert.equal(f.api.draftStorageKey(),'');assert.equal(f.api.loadDraft(),null);
});
test('Sunday R8/N8 and after-midnight overnight date use the actual shift start',()=>{
  const f=fixture();
  f.setState({active:true,start:f.clock(2027,1,7,6),label:'ranní'});assert.equal(f.api.defaultShiftContext().shift,'R8');
  f.setState({active:true,start:f.clock(2027,1,7,22),label:'noční'});const context=f.api.defaultShiftContext(f.clock(2027,1,8,2));assert.equal(context.shift,'N8');assert.equal(context.date,'2027-02-07');
  f.setState({active:false,next:{start:f.clock(2027,1,8,18),label:'noční'}});assert.equal(f.api.defaultShiftContext().shift,'N');
});
test('text preview preserves short shift and fixes TBKR07, including historic typo',()=>{
  const f=fixture();const text=f.api.reportText(f.draft);
  assert.match(text,/Směna A · Ranní 8 h/);assert.match(text,/TBKR07:/);assert.doesNotMatch(text,/TRBR07:/);assert.match(f.api.formatShiftReportText('TRBR07:\n  20 AD'),/TBKR07:/);
});
test('restore switches only after both reports are safely written; cancellation and quota protect data',()=>{
  const f=fixture();const old=f.api.makeSavedDraft(f.draft,f.clock(2027,1,2,6));
  f.api.archiveDraft(f.key,old);
  f.api.saveDraft(f.root);const original=f.values.get(f.key);
  const before=f.values.get(f.key+':archive');
  const root={...f.root,querySelector(sel){return sel==='.rakShiftArchiveSelect'?{value:'0'}:f.root.querySelector(sel);}};
  const body={innerHTML:'',querySelector:()=>null};
  f.setConfirm(false);f.api.restoreArchivedDraft(root,body);assert.equal(f.values.get(f.key),original);assert.equal(f.values.get(f.key+':archive'),before);
  f.setConfirm(true);f.fail(':archive');f.api.restoreArchivedDraft(root,body);assert.equal(f.values.get(f.key),original);
  f.fail('');f.api.restoreArchivedDraft(root,body);assert.equal(JSON.parse(f.values.get(f.key)).draft.production.mo[0].qty,'10');
  assert.equal(f.api.readArchive(f.key)[0].draft.moNok,'5');
});
