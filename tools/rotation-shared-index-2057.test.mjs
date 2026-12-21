import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {test} from 'node:test';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const shared=read('rotation-name-index.js'),brusy=read('brusy.js');
const plain=x=>JSON.parse(JSON.stringify(x));
function fixture(){const c=vm.createContext({getActiveWorkerNames:()=>new Set(['Pracovník','Absence']),makeSortDateFromMonthKey:(key,day,month)=>new Date(2000+Number(key.split('/')[1]),Number(month||key.split('/')[0])-1,day||1,12).toISOString()});c.window=c;return c;}
const rotation={months:{'3/27':{hard:{machines:['TNKS01','TBKR07'],rows:[{date:'2.3. N',cells:['','Host']}]},soft:{machines:['MSKC01'],rows:[]},dayMods:[{date:'2.3. N',type:'kalirnaOut',person:'Pracovník'}],notes:[{date:'3.3. N',shift:'N',person:'Absence',code:'D'}]}}};
test('loading Brusy after the shared Rotation index cannot replace its builder or roster lookup',()=>{const c=fixture();vm.runInContext(shared,c);const build=c.buildNameIndex,known=c.getKnownStatNames,overview=c.buildRotationOverviewNameIndex;assert.equal(build(rotation).Pracovník[0].machine,'Kalírna');vm.runInContext(brusy,c);assert.strictEqual(c.buildNameIndex,build);assert.strictEqual(c.getKnownStatNames,known);assert.strictEqual(c.buildRotationOverviewNameIndex,overview);assert.equal(c.buildNameIndex(rotation).Pracovník[0].machine,'Kalírna');assert(!Object.hasOwn(c.buildNameIndex(rotation),'Host'));assert.equal(c.buildRotationOverviewNameIndex(rotation).Host[0].machine,'TBKR07');});
test('loading calculators first and then Rotation keeps the same index results',()=>{const a=fixture(),b=fixture();vm.runInContext(shared+'\n'+brusy,a);vm.runInContext(brusy+'\n'+shared,b);assert.deepEqual(plain(a.buildNameIndex(rotation)),plain(b.buildNameIndex(rotation)));assert.deepEqual(plain(a.buildRotationOverviewNameIndex(rotation)),plain(b.buildRotationOverviewNameIndex(rotation)));});
test('legacy absence without a parsed date uses its own month, not January 2026',()=>{const c=fixture();vm.runInContext(shared+'\n'+brusy,c);const r={months:{'11/27':{notes:[{date:'',person:'Absence',code:'D'}]}}};const note=c.buildNameIndex(r).Absence[0];assert(note);const d=new Date(note.sortDate);assert.equal(d.getFullYear(),2027);assert.equal(d.getMonth(),10);assert.equal(d.getDate(),1);});
