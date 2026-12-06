import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {extractNamedDeclaration} from './runtime-vm-fixture.mjs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const core=read('core.js'),bridge=read('supabase-bridge.js');
const funcs=['rakRosterCacheKey','rakRosterFingerprint','rakRefreshRosterUi','getActiveWorkerNames'].map(n=>extractNamedDeclaration(core,n)).join('\n');
function fixture(){
 const cache=new Map(),settings={custom:false,workers:[{name:'A',active:true},{name:'B',active:true}]};
 let renders=0;
 const window={SUPABASE_CONFIG:{url:'test'},renderRotace:()=>renders++,updateDashboard:()=>{}};
 const ctx=vm.createContext({window,app:{},document:{getElementById:()=>null},localStorage:{getItem:k=>cache.get(k),setItem:(k,v)=>cache.set(k,v)},getRakWorkerRosterSettings:()=>settings,KNOWN_STAT_NAMES:new Set(['A','B']),runSharedSupabaseRead:async(k,fn)=>fn()});
 vm.runInContext(funcs+'\n'+extractNamedDeclaration(bridge,'refreshRotationActiveNames'),ctx);
 return {ctx,window,cache,settings,names:()=>Array.from(ctx.getActiveWorkerNames()),renders:()=>renders,load:async(data,error)=>ctx.refreshRotationActiveNames({from:table=>{assert.equal(table,'rak_rotation_active_names');return{select:field=>{assert.equal(field,'active_names');return{eq:async()=>({data,error})}}}}})};
}
test('ordinary accounts use the server active roster, redraw once and preserve it offline',async()=>{
 const f=fixture();assert.deepEqual(f.names(),['A','B']);
 await f.load([{active_names:['A']}]);assert.deepEqual(f.names(),['A']);assert.equal(f.renders(),1);
 await f.load([{active_names:['A']}]);assert.equal(f.renders(),1);
 await f.load(null,new Error('offline'));assert.deepEqual(f.names(),['A']);
 delete f.window.__rakRotationActiveNames;assert.deepEqual(f.names(),['A']);
 await f.load([{active_names:[]}]);assert.deepEqual(f.names(),[]);
});
test('administrator private roster remains authoritative during editing and lifecycle no longer overrides public names',async()=>{
 const f=fixture();f.settings.custom=true;f.settings.workers[1].active=false;
 await f.load([{active_names:['A']}]);assert.deepEqual(f.names(),['A']);
 assert(!read('lifecycle.js').includes('window.getActiveWorkerNames = function getActiveWorkerNamesWithToggle'));
});
test('projection has explicit read-only grants and private trigger; no credentials projected',()=>{
 const sql=read('supabase/migrations/20261206140909_rak_rotation_active_names_projection.sql');
 assert(sql.includes('active_names text[]'));assert(sql.includes('ENABLE ROW LEVEL SECURITY'));
 assert(sql.includes('GRANT SELECT ON public.rak_rotation_active_names TO anon, authenticated'));
 assert(sql.includes('REVOKE ALL ON FUNCTION private.rak_refresh_rotation_active_names() FROM PUBLIC, anon, authenticated'));
 assert(sql.includes('AFTER INSERT OR UPDATE OR DELETE'));assert(!sql.includes('loginNumber'));
 assert(bridge.includes("'rak_rotation_active_names',"));
});

test('next shift shows incoming and outgoing kiln help without inflating the active roster',()=>{
 const source=extractNamedDeclaration(read('rotace.js'),'renderUpcomingShiftsPreview');
 const sortDate=day=>new Date(2026,11,day,12).toISOString();
 const entry=(day,shift,target,extra={})=>({dateLabel:day+'.12.',shift,target,sortDate:sortDate(day),...extra});
 const models={A:{entries:[entry(6,'N8','Kalírna',{kalirnaOut:true})]},B:{entries:[entry(6,'N8','TBKR07')]},C:{entries:[entry(6,'N8','Dovolená',{absence:true})]}};
 const month={hard:{machines:['TNKS01','TBKR07','TBKR01']},dayMods:[
  {type:'kalirnaIn',section:'hard',cellIndex:0,date:'6.12.N8'},
  {type:'kalirnaIn',section:'hard',cellIndex:1,date:'6.12. N8'},
  {type:'kalirnaIn',section:'hard',cellIndex:0,date:'6.12. N8'},
  {type:'kalirnaIn',section:'hard',cellIndex:2,date:'7.12. R'}
 ]};
 let html='';
 const ctx=vm.createContext({document:{getElementById:()=>({})},app:{rotation:{months:{'12/26':month}}},buildNameIndex:()=>models,getPragueNow:()=>new Date(2026,11,6,14),getPersonScheduleEntries:n=>models[n],getPersonScheduleEntryEnd:e=>new Date(new Date(e.sortDate).getTime()+18*3600000),parseDateToken:s=>{const m=s.match(/(\d+)\.(\d+)\.\s*(\w+)/);return m?{day:+m[1],month:+m[2],shift:m[3]}:null;},makeSortDateFromMonthKey:(k,d,m)=>new Date(2026,m-1,d,12).toISOString(),escapeHtml:s=>String(s??''),setRotaceHtmlIfChanged:(el,value)=>{html=value;}});
 vm.runInContext(source+'\nrenderUpcomingShiftsPreview();',ctx);
 assert(html.includes('Přítomno 2 z 3 lidí'));
 assert(html.includes('Chybí: C'));
 assert(html.includes('Kalírna →K'));
 assert.equal((html.match(/TNKS01 K→/g)||[]).length,1);
 assert(html.includes('TBKR07 K→'),'incoming assistance on occupied machine also visible');
 assert(!html.includes('TBKR01 K→'),'different shift excluded');
 assert.equal((html.match(/Kalírna k nám/g)||[]).length,2);
 assert.equal((html.match(/data-rotation-task-person=/g)||[]).length,2);
 Object.values(models).forEach(m=>m.entries=[]);
 vm.runInContext('renderUpcomingShiftsPreview()',ctx);
 assert(html.includes('Přítomno 0 z 3 lidí'));
 assert(html.includes('TNKS01 K→'),'incoming-only shift visible');
});
