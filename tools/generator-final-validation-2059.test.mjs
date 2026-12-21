import test from 'node:test';
import assert from 'node:assert/strict';
import {rotationAmendFixture,sampleMonthSource} from './rotation-amend-fixture-217.mjs';
const names=['Blažek','Kmínek','Kříž','Novotný','Pech','Starý','Střížek','Synek','Třasák','Špadrna'];
const clone = v=>JSON.parse(JSON.stringify(v));
function fixture(){
 const f=rotationAmendFixture();
 f.context.app.machineSettingsRows=[{machine_key:'WORKER_ROSTER_SETTINGS',category:'frezka',settings_json:{type:'worker_roster_settings',stored_category:'worker_roster_settings',custom:true,workers:names.map(name=>({name,active:true,machines:['MSK','MFK','TNK','TBK','TPKW01','TPKW02']})),appAccounts:[]}}];
 f.context.app.rotation.months['10/26']=clone(f.evaluate(sampleMonthSource));
 return f;
}
test('zero spread survives normalization, persistence, runtime settings and status display',()=>{
 const f=fixture();
 f.evaluate("app.machineSettingsRows.push(makeAdminRotationGeneratorSettingsRow({soloMillMaxSpread:0,softTotalMaxSpread:'0',hardPeopleSoftKindMaxSpread:0}))");
 const rules=clone(f.evaluate("getAdminRotationGeneratorRules()"));
 for(const key of ['soloMillMaxSpread','softTotalMaxSpread','hardPeopleSoftKindMaxSpread'])assert.equal(rules[key],0,key);
 assert.deepEqual(clone(f.evaluate("[undefined,null,'',NaN,Infinity,-5,0,'0',3,99].map(adminRotationGeneratorSpreadLimit)")),[1,1,1,1,1,0,0,0,3,6]);
 assert.match(f.evaluate("buildAdminRotationGeneratorRuleSummaryHtml()"),/rozdíl max 0/);
});
test('final validation honors zero solo-mill spread (rather than accepting spread one)',()=>{
 const f=fixture();
 f.context.month={hard:{rows:[{date:'1.11. R8',cells:names.slice(0,5)}]},soft:{rows:[{date:'1.11. R8',cells:['',names[5],'','',names[6]]}]},notes:names.slice(7).map(person=>({date:'1.11. R8',shift:'R8',person,code:'D'}))};
 const issues=()=>clone(f.evaluate("adminRotationValidateMonthRules(month,'11/26',{source:'generator'}).issues"));
 assert(!issues().some(i=>i.type==='solo-mill-balance'));
 f.evaluate("app.machineSettingsRows.push(makeAdminRotationGeneratorSettingsRow({soloMillMaxSpread:0}))");
 assert(issues().some(i=>i.type==='solo-mill-balance'&&i.severity==='error'));
});
test('absences, shutdown notes and kiln display exceptions are evaluated for exact shifts',()=>{
 const f=fixture();
 f.context.month={notes:[
  {date:'7.2. R8',person:'Pech',code:'D'},
  {date:'7.2.',shift:'N8',person:'Starý',code:'D'},
  {date:'7.2.',person:'Kmínek',code:'D'},
  {date:'7.2. N8',text:'odstávka'}
 ],dayMods:[{date:'7.2. N8',type:'kalirnaOut',person:'Novotný',section:'soft',cellIndex:3}]};
 const get=shift=>clone(f.evaluate("Array.from(adminRotationUnavailableNamesForDate(month,"+JSON.stringify(shift)+",adminGetKnownNames())).sort()"));
 assert.deepEqual(get('7.2. R8'),['Kmínek','Pech']);
 assert.deepEqual(get('7.2. N8'),['Kmínek','Novotný','Starý']);
 assert.equal(f.evaluate("adminRotationGeneratorIsDayBlocked(adminRotationGeneratorDateNotes(month,'7.2. R8'))"),false);
 assert.equal(f.evaluate("adminRotationGeneratorIsDayBlocked(adminRotationGeneratorDateNotes(month,'7.2. N8'))"),true);
});
test('wizard prefill keeps two shifts separate and date-only absences apply to both',()=>{
 const f=fixture();
 f.context.month={notes:[{date:'7.2. R8',person:'Pech',code:'D'},{date:'7.2.',shift:'N8',person:'Starý',code:'D'},{date:'7.2.',person:'Kmínek',code:'D'}]};
 const prefill=clone(f.evaluate("adminRotationCollectMonthAbsencesFromMonth(month,['7.2. R8','7.2. N8'])"));
 assert.deepEqual(prefill.map(day=>day.rows.map(row=>row.person).sort()),[['Kmínek','Pech'],['Kmínek','Starý']]);
 const align=clone(f.evaluate("adminRotationGeneratorAlignAbsencesToDays(['7.2. R8','7.2. N8'],[{date:'7.2. R8',rows:[{person:'Pech',code:'D'}]}])"));
 assert.equal(align[0].rows.length,1);assert.equal(align[1].rows.length,0);
});
test('generator rejects mismatched, duplicate, or empty shift structure before persisting a draft',()=>{
 const f=fixture();
 const row=date=>({date,cells:Array(5).fill('')});
 for(const month of [{hard:{rows:[row('1.11. R')]},soft:{rows:[row('2.11. R')]}},
  {hard:{rows:[row('1.11. R'),row('1.11. R')]},soft:{rows:[row('1.11. R'),row('1.11. R')]}},
  {hard:{rows:[]},soft:{rows:[]}}]){
  f.context.prepared=month;
  assert.throws(()=>f.evaluate("adminGenerateRotationMonthDraft('11/26',prepared,{ignoreDom:true,persistPending:true})"),/Návrh má nesouhlasící směny/);
  assert.equal(f.evaluate("Boolean(adminRotationGeneratorGetPendingDraft('11/26'))"),false);
 }
 f.context.prepared={hard:{rows:[row('7.2. R8'),row('7.2. N8')]},soft:{rows:[row('7.2. R8'),row('7.2. N8')]}};
 assert.equal(f.evaluate("adminRotationGeneratorStructureIssues(prepared).length"),0);
});
test('final staffing checks the actual 6-person allocation and protected empty TPKW02',()=>{
 const f=fixture();
 f.context.month={hard:{rows:[{date:'1.11. R8',cells:names.slice(0,5)}]},soft:{rows:[{date:'1.11. R8',cells:['','','','',names[5]]}]},notes:names.slice(6).map(person=>({date:'1.11. R8',person,code:'D'}))};
 const issues=clone(f.evaluate("adminRotationValidateMonthRules(month,'11/26',{source:'generator'}).issues"));
 assert(issues.some(i=>i.type==='staffing-count'&&i.severity==='error'));
 assert(issues.some(i=>i.type==='three-absence-staffing'&&i.message.includes('TPKW02')&&i.severity==='error'));
});
