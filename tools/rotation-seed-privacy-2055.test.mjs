import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {runNamedDeclarations} from './runtime-vm-fixture.mjs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const plain=x=>JSON.parse(JSON.stringify(x));
const seed=plain(vm.runInNewContext(read('data.js')+'\n;initialRotationData'));
const machines={hard:['TNKS01','TBKR07','TPKW01','TPKW02','TBKR01'],soft:['MSKC01','MSKC03','MSKC04','MFKF06','MFKF10']};

test('public startup seed has only calendar rows, fixed machine headers and empty assignment/notes',()=>{
  assert.deepEqual(Object.keys(seed),['months']);
  assert.equal(Object.keys(seed.months).length,24);
  let rows=0;
  for(const [key,month] of Object.entries(seed.months)){
    assert.match(key,/^(?:[1-9]|1[0-2])\/2[56]$/);
    assert.deepEqual(Object.keys(month).sort(),['hard','notes','soft']);
    assert.deepEqual(month.notes,[]);
    for(const section of ['hard','soft']){
      const s=month[section];
      assert.deepEqual(Object.keys(s).sort(),['machines','rows','title']);
      assert.deepEqual(s.machines,machines[section]);
      assert.equal(s.title,section==='hard'?'Rotace tvrdota':'Rotace měkota');
      for(const row of s.rows){
        rows++;
        assert.deepEqual(Object.keys(row).sort(),['cells','date']);
        assert.match(row.date,/^\d{1,2}\.\d{1,2}\.\s*(?:R8|N8|R|N)$/);
        assert.deepEqual(row.cells,Array(5).fill(''));
      }
    }
  }
  assert.equal(rows,662);
});

test('saved assignments and notes survive normalization; empty saved arrays remain empty',()=>{
 const {api}=runNamedDeclarations({modules:[{source:read('core.js'),names:['normalizeRows','normalizeMonthForImport','clone','normalizeRotationData']}],globals:{initialRotationData:seed,HARD_MACHINE_HEADERS:machines.hard,SOFT_MACHINE_HEADERS:machines.soft,rakEnsureFutureRotationMonths:r=>r},exports:{normalize:'normalizeRotationData'}});
 const date=seed.months['1/25'].hard.rows[0].date;
 const note={date,shift:'N',person:'Fiktivní pracovník',code:'N',text:'Fiktivní poznámka'};
 const incoming={months:{'1/25':{hard:{rows:[{date,cells:['Fiktivní pracovník','','','','']}]},soft:{rows:[]},notes:[note]}}};
 const actual=plain(api.normalize(incoming)).months['1/25'];
 assert.deepEqual(actual.hard.rows,incoming.months['1/25'].hard.rows);
 assert.deepEqual(actual.soft.rows,[]);
 assert.deepEqual(actual.notes,[note]);
 assert.deepEqual(plain(api.normalize({months:{'1/25':{hard:{rows:[]},notes:[]}}})).months['1/25'].hard.rows,[]);
 assert.deepEqual(plain(api.normalize({months:{}})),seed);
});
