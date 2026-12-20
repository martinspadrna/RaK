import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {extractNamedDeclaration as pick} from './runtime-vm-fixture.mjs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const core=read('core.js'),rot=read('rotace.js');
const plain=x=>JSON.parse(JSON.stringify(x));
function fixture(){
 const c=vm.createContext({app:{rotation:{months:{}}},getRakSpecialDayInfo:()=>null,getMovableHolidayInfo:()=>null,dateKeyMD:d=>(d.getMonth()+1)+'-'+d.getDate(),getVacationCountdownPeriods:()=>[{start:new Date(2027,6,25,14),end:new Date(2027,7,8,22)},{start:new Date(2027,11,23,18),end:new Date(2028,0,1,0)}],getPragueNow:()=>new Date(2027,7,8,21),parseDateToken:s=>{const m=String(s).match(/^(\d+)\.(\d+)\.\s*(.*)$/);return m?{day:+m[1],month:+m[2],shift:m[3]}:null;},normalizeShiftText:s=>String(s).trim(),getSpecialSundayNightStartHour:()=>22,getSoftMachineDisplayLabel:e=>e.machine});
 vm.runInContext([pick(core,'getVacationPeriodForDate'),pick(core,'getSpecialWorkInfo'),pick(rot,'getPersonScheduleEntryWindow'),pick(rot,'getPersonScheduleEntryEnd'),pick(rot,'getPersonScheduleEntries')].join('\n'),c);return c;
}
const entry=(day,month,shift,machine,extras={})=>({sortDate:new Date(2027,month-1,day,12).toISOString(),dateLabel:day+'.'+month+'.',date:day+'.'+month+'. '+shift,shift,machine,monthKey:month+'/27',section:'hard',...extras});
const visible=(...rows)=>plain(fixture().getPersonScheduleEntries('Test',{Test:rows}).entries);
test('restart at 22 is included; shift before restart is excluded',()=>{assert.equal(visible(entry(8,8,'N8','A')).length,1);assert.equal(visible(entry(8,8,'R8','A')).length,0);});
test('last morning before the Christmas shutdown remains; night beginning at shutdown is excluded',()=>{assert.equal(visible(entry(23,12,'R','A')).length,1);assert.equal(visible(entry(23,12,'N','A')).length,0);});
test('two shifts on same day remain distinct and sorted chronologically, but MO preferred within same shift',()=>{const result=visible(entry(14,9,'N','B'),entry(14,9,'R','A'),entry(14,9,'R','MO',{section:'soft'}));assert.deepEqual(result.map(e=>[e.shift,e.target]),[['R','MO'],['N','B']]);});
test('whole-day legacy absence covers both shifts, explicit shift absence only covers its own shift',()=>{const r=entry(14,9,'R','A'),n=entry(14,9,'N','B');assert.deepEqual(visible(r,n,entry(14,9,'','Dovolena',{absence:true})).map(e=>[e.shift,e.absence]),[['R',true],['N',true]]);assert.deepEqual(visible(r,n,entry(14,9,'R','Dovolena',{absence:true})).map(e=>[e.shift,e.absence]),[['R',true],['N',false]]);});
test('explicit empty vacation settings stay empty; missing settings keep defaults',()=>{const c=vm.createContext({VACATION_COUNTDOWN_SETTINGS_CATEGORY:'vac',DEFAULT_VACATION_COUNTDOWN_PERIODS:[{key:'default'}],getVacationCountdownSettingsRow:()=>({settings_json:{periods:[]}}),parseVacationCountdownSettingsJson:v=>v,normalizeVacationCountdownPeriod:v=>v});vm.runInContext(pick(core,'getVacationCountdownSettings'),c);assert.deepEqual(plain(c.getVacationCountdownSettings().periods),[]);c.getVacationCountdownSettingsRow=()=>null;assert.deepEqual(plain(c.getVacationCountdownSettings().periods),[{key:'default'}]);});

test('future template respects shutdown intervals and Sunday overtime starts',()=>{
 const c=fixture(),start=new Date(2027,7,8,22);
 Object.assign(c,{NO_START_HOLIDAYS:new Set(),HARD_MACHINE_HEADERS:['A'],SOFT_MACHINE_HEADERS:['B'],monthKeyFromYearMonth:(y,m)=>m+'/'+String(y).slice(-2)});
 vm.runInContext([pick(core,'rakCreateFutureRotationMonth'),pick(core,'rakEnsureFutureRotationMonths'),pick(core,'rakRefreshGeneratedCalendarMonths')].join('\n'),c);
 const dates=()=>plain(c.rakCreateFutureRotationMonth(2027,8)).hard.rows.map(r=>r.date);
 assert(dates().every(d=>Number(d.split('.')[0])>=8));
 // D works the next N8 on 15 August; use a synthetic boundary on that scheduled day.
 c.getVacationCountdownPeriods=()=>[{start:new Date(2027,7,15,14),end:new Date(2027,7,15,22)}];
 assert(dates().includes('15.8. N8'));
 c.getSpecialSundayNightStartHour=()=>18;
 assert(!dates().includes('15.8. N8'));
});
test('settings arriving later refresh only untouched drafts that this client created',()=>{
 const c=fixture();let periods=[];c.getVacationCountdownPeriods=()=>periods;
 Object.assign(c,{NO_START_HOLIDAYS:new Set(),HARD_MACHINE_HEADERS:['A'],SOFT_MACHINE_HEADERS:['B'],monthKeyFromYearMonth:(y,m)=>m+'/'+String(y).slice(-2)});
 vm.runInContext([pick(core,'rakCreateFutureRotationMonth'),pick(core,'rakEnsureFutureRotationMonths'),pick(core,'rakRefreshGeneratedCalendarMonths')].join('\n'),c);
 const saved={hard:{rows:[{date:'1.1. R',cells:['Saved']}]},notes:[]};
 const rotation={months:{'12/26':saved,'1/27':saved}};
 c.rakEnsureFutureRotationMonths(rotation,new Date(2026,11,20));
 const august=rotation.months['8/27'],july=rotation.months['7/27'];july.hard.rows[0].cells[0]='Manually edited';
 periods=[{start:new Date(2027,6,25,14),end:new Date(2027,7,8,22)}];
 assert(c.rakRefreshGeneratedCalendarMonths(rotation));
 assert.notEqual(rotation.months['8/27'],august);assert.equal(rotation.months['7/27'],july);assert.equal(rotation.months['1/27'],saved);
 assert(rotation.months['8/27'].hard.rows.every(r=>Number(r.date.split('.')[0])>=8));
 assert.equal(c.rakRefreshGeneratedCalendarMonths(rotation),false);
});

test('cold startup reads cached calendar settings without an initialized app; live settings win',()=>{
 let raw=JSON.stringify([{machine_key:'calendar',settings_json:{periods:[]}}]);
 const c=vm.createContext({localStorage:{getItem:k=>{assert.equal(k,'rotace_supabase_machine_settings_v1');return raw;}}});
 vm.runInContext('let rakCalendarCacheRaw=null,rakCalendarCacheRows=[];\n'+pick(core,'getRakCalendarSettingsRows'),c);
 assert.equal(c.getRakCalendarSettingsRows()[0].machine_key,'calendar');
 raw='invalid';assert.deepEqual(plain(c.getRakCalendarSettingsRows()),[]);
 c.app={machineSettingsRows:[{machine_key:'live'}]};assert.equal(c.getRakCalendarSettingsRows()[0].machine_key,'live');
 c.app.machineSettingsRows=[];assert.deepEqual(plain(c.getRakCalendarSettingsRows()),[]);
});

test('settings hydration never refreshes generated calendar while an admin editor is open or dirty',async()=>{
 let editor=null,refreshes=0,renders=0;
 const app={rotation:{months:{}},adminRotationDirty:false};
 const c=vm.createContext({app,document:{getElementById:()=>editor},rakRefreshGeneratedCalendarMonths:()=>{refreshes++;return true;},renderRotace:()=>renders++,renderStatsPanel:()=>{},updateDashboard:()=>{},console});
 vm.runInContext(pick(read('app-rotation-sync.js'),'refreshRakMachineSettingsInBackground'),c);
 const run=async()=>{c.refreshRakMachineSettingsInBackground({loadMachineSettings:async()=>[{machine_key:'calendar'}]});await Promise.resolve();await Promise.resolve();};
 editor={};await run();assert.equal(refreshes,0);
 editor=null;app.adminRotationDirty=true;await run();assert.equal(refreshes,0);
 app.adminRotationDirty=false;await run();assert.equal(refreshes,1);assert.equal(renders,1);
});
