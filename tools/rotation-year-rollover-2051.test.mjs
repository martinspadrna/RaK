import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync(new URL('../core.js',import.meta.url),'utf8');
const read=name=>fs.readFileSync(new URL('../'+name,import.meta.url),'utf8');
const code=source.slice(source.indexOf('function rakCreateFutureRotationMonth('),source.indexOf('function normalizeRotationData('));
const holidays=source.slice(source.indexOf('function getEasterSundayDate('),source.indexOf('function rakSpecialDaysSettingsJson('));
const constants=source.split(/\r?\n/).filter(line=>/^const (HARD_MACHINE_HEADERS|SOFT_MACHINE_HEADERS|NO_START_HOLIDAYS) =/.test(line)).join('\n');
const makeKey=source.slice(source.indexOf('function monthKeyFromYearMonth('),source.indexOf('function getAvailableYears('));
const context=vm.createContext({Date,console});
vm.runInContext(constants+'\n'+holidays+'\n'+makeKey+'\n'+code+'\nfunction dateKeyISO(d){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");}',context);
const plain=v=>JSON.parse(JSON.stringify(v));
const make=(year,month)=>plain(context.rakCreateFutureRotationMonth(year,month));
test('creates missing years and never replaces an existing month',()=>{
 const old={hard:{rows:[{date:'30.12. R',cells:['kept']}]},notes:[{text:'kept'}]};
 const state={months:{'12/26':old,'1/27':old}};
 context.rakEnsureFutureRotationMonths(state,new Date(2026,11,2));
 assert.equal(Object.keys(state.months).length,13);
 assert.strictEqual(state.months['12/26'],old);
 assert.strictEqual(state.months['1/27'],old);
 context.rakEnsureFutureRotationMonths(state,new Date(2027,0,1));
 assert.equal(Object.keys(state.months).length,25);
 assert.strictEqual(state.months['1/27'],old);
 assert.ok(state.months['12/28']);
});
test('January 2027 continues the existing D four-week cycle with empty cells',()=>{
 const result=make(2027,1);
 const days=result.hard.rows.map(x=>x.date);
 assert.deepEqual(days.slice(0,5),['2.1. N','3.1. N8','6.1. R','7.1. R','11.1. N']);
 assert.ok(!days.includes('1.1. N'));
 assert.deepEqual(result.soft.rows.map(x=>x.date),days);
 assert.ok(result.hard.rows.every(x=>x.cells.length===5&&x.cells.every(c=>c==='')));
 assert.deepEqual(result.notes,[]);
 assert.ok(make(2028,2).hard.rows.every(x=>Number(x.date.split('.')[0])<=29));
});
test('calendar and overtime use UTC civil weeks and generator uses chronological prior months',()=>{
 assert.ok(read('stats.js').includes('Date.UTC(currentWeek.getFullYear()'));
 assert.ok(read('admin-rotation-overtime.js').includes('Date.UTC(currentWeek.getFullYear()'));
 assert.ok(source.includes('return rakEnsureFutureRotationMonths(src);'));
 assert.ok(read('admin-rotation-generator.js').includes('adminRotationMonthSortValue(monthKey) < targetSort'));
 assert.ok(read('rotation-name-index.js').includes('makeSortDateFromMonthKey(monthKey, 1)'));
});

test('2027 has exactly the 13 production-calendar holidays, including 17 November not 17 October',()=>{
 const info=source.slice(source.indexOf('function getSpecialWorkInfo(now)'),source.indexOf('const DEFAULT_VACATION_COUNTDOWN_PERIODS'));
 vm.runInContext(source.slice(source.indexOf('function dateKeyMD(date)'),source.indexOf('const SPECIAL_OVERTIME_SUNDAY_NIGHTS_2025'))+'\n'+info,context);
 const days=[];
 for(let m=0;m<12;m++)for(let d=1;d<=new Date(2027,m+1,0).getDate();d++){
  const date=new Date(2027,m,d,12);
  if(context.getSpecialWorkInfo(date)?.type==='holiday')days.push(context.dateKeyISO(date));
  const noStart=vm.runInContext('NO_START_HOLIDAYS',context).has((m+1)+'-'+d)||!!context.getMovableHolidayInfo(date);
  assert.equal(!!context.getSpecialWorkInfo(date),noStart,'calendar/generator parity '+context.dateKeyISO(date));
 }
 assert.deepEqual(days,['2027-01-01','2027-03-26','2027-03-29','2027-05-01','2027-05-08','2027-07-05','2027-07-06','2027-09-28','2027-10-28','2027-11-17','2027-12-24','2027-12-25','2027-12-26']);
});
test('on an actual D-team workday the 17 October shift remains and 17 November is removed',()=>{
 // Neither date is a scheduled D shift in 2027; in 2028 both are.
 const oct=make(2028,10),nov=make(2028,11);
 assert.ok(oct.hard.rows.some(row=>row.date==='17.10. N'));
 assert.ok(oct.soft.rows.some(row=>row.date==='17.10. N'));
 assert.ok(!nov.hard.rows.some(row=>row.date.startsWith('17.11.')));
 assert.ok(!nov.soft.rows.some(row=>row.date.startsWith('17.11.')));
});

