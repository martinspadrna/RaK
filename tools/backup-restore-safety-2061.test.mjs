import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import {runNamedDeclarations} from './runtime-vm-fixture.mjs';

const read=file=>fs.readFileSync(new URL('../'+file,import.meta.url),'utf8');
const backup=read('rak-complete-backup.js');
const drill=read('tools/p15-restore-drill.mjs');
const localApi='http://127.0.0.1:54321';
const localDb='postgresql://postgres:synthetic@127.0.0.1:54322/postgres';
const cli=runNamedDeclarations({
  modules:[{source:drill,names:['assert','assertLocalRestoreTarget','assertRestoreRunner','assertSourceInventory','storageArchivePath','buildStorageObjectPlan','storageFileRecord','verifyStorageFileIndex']}],
  globals:{crypto},
  exports:{guard:'assertLocalRestoreTarget',runner:'assertRestoreRunner',inventory:'assertSourceInventory',plan:'buildStorageObjectPlan',record:'storageFileRecord',verify:'verifyStorageFileIndex'}
}).api;
const fixture=(objects=[])=>({format:'rak-complete-backup-v1',schema:{tables:[
  {schema:'public',name:'rotation_state'},{schema:'public',name:'machine_settings'},{schema:'public',name:'rak_admin_secrets'}
],policies:[]},data:{public:{rotation_state:[],machine_settings:[]},private:{rak_rotation_import_metadata_v1:[]},
auth:{users_sanitized:[],identities_sanitized:[]},storage:{buckets:[{id:'bucket'}],objects}}});
const clone=x=>JSON.parse(JSON.stringify(x));
const row=(name,size=3)=>({bucket_id:'bucket',name,metadata:{size}});
const indexPath='supabase/storage/file-index.json';
function browser(fetchImpl,subtle=crypto.webcrypto.subtle){
  return runNamedDeclarations({modules:[{source:backup,names:['encodePath','addJson','storageArchivePath','buildStorageObjectPlan','addStorageObjectBytes']}],
    globals:{fetch:fetchImpl,window:{crypto:{subtle},SUPABASE_CONFIG:{url:'https://test.invalid',publishableKey:'synthetic'}}},
    exports:{plan:'buildStorageObjectPlan',add:'addStorageObjectBytes'}}).api;
}
function zipFixture(){
  const files=new Map();
  return {files,file(name,bytes){assert(!files.has(name),'duplicate zip entry: '+name);files.set(name,bytes);}};
}
const response=bytes=>({ok:true,status:200,arrayBuffer:async()=>Uint8Array.from(bytes).buffer});
test('restore only permits distinct local API and DB ports, no redirects or connection overrides',()=>{
  cli.guard(localApi,localDb);
  cli.guard('http://localhost:54321','postgresql://postgres:synthetic@[::1]:54322/postgres');
  for(const api of ['https://test.supabase.co','https://127.0.0.1:54321','http://127.0.0.1:54322','http://127.0.0.1:54321.example.invalid','http://user@127.0.0.1:54321','http://127.0.0.1:54321/?redirect=remote','http://127.0.0.1:54321/anything']) assert.throws(()=>cli.guard(api,localDb),/restore (API|target)/);
  for(const db of ['postgresql://postgres:synthetic@db.test.supabase.co:5432/postgres','postgresql://postgres:synthetic@127.0.0.1:54321/postgres',localDb+'?host=remote.invalid',localDb+'?hostaddr=198.51.100.1',localDb+'#test',localDb.replace('/postgres','/other'),localDb.replace('postgres:synthetic','other:synthetic')]) assert.throws(()=>cli.guard(localApi,db),/restore database/);
  const scope=drill.slice(drill.indexOf('async function restoreTarget()'));
  assert(scope.indexOf('assertLocalRestoreTarget(api,db)')<scope.indexOf('createClient(api,service'));
  assert(scope.indexOf('verifyStorageFileIndex(')<scope.indexOf('createClient(api,service'));
});
test('incomplete table inventory, forbidden secret table and dangling bucket all fail closed',()=>{
  cli.inventory(fixture());
  for(const corrupt of [
    f=>delete f.data.public.machine_settings,
    f=>f.data.public.rak_admin_secrets=[],
    f=>f.data.public.rotation_state=[null],
    f=>delete f.data.private,
    f=>f.data.storage.objects=[{bucket_id:'missing',name:'x'}]
  ]){
    const f=fixture();corrupt(f);assert.throws(()=>cli.inventory(f));
  }
});
test('destructive restore is bounded to development CI and SQL errors redact raw row data',()=>{
  const env={GITHUB_ACTIONS:'true',GITHUB_REPOSITORY:'martinspadrna/RaK',GITHUB_REF:'refs/heads/development'};
  cli.runner(env);
  for(const override of [{GITHUB_ACTIONS:'false'},{GITHUB_REPOSITORY:'other/repo'},{GITHUB_REF:'refs/heads/main'}]) assert.throws(()=>cli.runner({...env,...override}),/isolated development/);
  const {api}=runNamedDeclarations({modules:[{source:drill,names:['psql']}],
    globals:{execFileSync:()=>{throw Object.assign(Error('synthetic-secret-row'),{status:3,stderr:'synthetic-secret-row'});}},exports:{run:'psql'}});
  assert.throws(()=>api.run(localDb,'synthetic-secret-row'),e=>e.message.includes('sensitive details suppressed')&&!e.message.includes('synthetic-secret-row'));
});
test('browser ZIP preserves colliding and case-variant names via unique reversible index',async()=>{
  const objects=[row('a:b.txt'),row('a?b.txt'),row('Case.txt'),row('case.txt'),row('nested/space name.txt')];
  let calls=0;const urls=[];
  const b=browser(async url=>{urls.push(url);return response([calls++,2,3]);});
  const zip=zipFixture();
  assert.equal(await b.add(zip,fixture(objects),'synthetic',()=>{}),objects.length);
  const index=JSON.parse(zip.files.get(indexPath));
  assert.equal(index.files.length,objects.length);
  assert.equal(new Set(index.files.map(f=>f.path)).size,objects.length);
  assert.deepEqual(index.files.map(f=>f.name),objects.map(o=>o.name));
  assert(urls.some(u=>u.includes('a%3Ab.txt')));
  assert(urls.some(u=>u.includes('a%3Fb.txt')));
  assert(urls.some(u=>u.includes('nested/space%20name.txt')));
  assert.deepEqual(clone(cli.plan(objects)),clone(b.plan(objects)));
  assert.equal(cli.verify(objects,index,p=>Buffer.from(zip.files.get(p))).length,objects.length);
  assert.equal(zip.files.size,objects.length+1);
});
test('Storage path ambiguity and repeated identities are rejected before any fetch',async()=>{
  let calls=0;const b=browser(async()=>{calls++;return response([1,2,3]);});
  for(const objects of [[row('a/../b')],[row('a//b')],[row('./a')],[row('a'),row('a')],[{...row('a'),bucket_id:'bad/bucket'}]]){
    assert.throws(()=>cli.plan(objects));
    await assert.rejects(b.add(zipFixture(),fixture(objects),'synthetic',()=>{}));
  }
  assert.equal(calls,0);
});
test('truncated download, HTTP error and unavailable hashing fail before creating completion index',async()=>{
  for(const b of [
    browser(async()=>response([1,2])),
    browser(async()=>({ok:false,status:404})),
    browser(async()=>response([1,2,3]),{})
  ]){
    const zip=zipFixture();
    await assert.rejects(b.add(zip,fixture([row('a')]),'synthetic',()=>{}));
    assert(!zip.files.has(indexPath));
  }
});
test('restore rejects altered bytes, wrong mappings and incomplete index, including zero-length object',()=>{
  const objects=[row('first'),row('empty',0)];
  const plan=cli.plan(objects);const buffers=[Buffer.from([1,2,3]),Buffer.alloc(0)];
  const files=plan.map((item,i)=>cli.record(item,buffers[i]));
  const idx=clone({format:'rak-storage-file-index-v1',files});
  const read=p=>buffers[plan.findIndex(item=>item.path===p)];
  assert.equal(cli.verify(objects,idx,read).length,2);
  assert.throws(()=>cli.verify(objects,idx,p=>p===plan[0].path?Buffer.from([1,2,4]):read(p)),/checksum/);
  for(const modify of [o=>o.files.pop(),o=>o.files[0].path='../outside.bin',o=>o.files[0].name='wrong',o=>o.files[0].sha256='bad',o=>o.files[0].bytes=2]){
    const bad=clone(idx);modify(bad);assert.throws(()=>cli.verify(objects,bad,read));
  }
});
test('empty Storage still writes an explicit empty file index',async()=>{
  const b=browser(async()=>{throw Error('unexpected network');});
  const zip=zipFixture();
  const result=await b.add(zip,fixture(),'synthetic',()=>{});
  assert.equal(result,0);
  assert.deepEqual(JSON.parse(zip.files.get(indexPath)),{format:'rak-storage-file-index-v1',files:[]});
  assert.equal(cli.verify([],JSON.parse(zip.files.get(indexPath)),()=>{throw Error('unexpected read');}).length,0);
});
test('clean replay restores recorded HTTP prerequisite only for exact calendar migration',()=>{
  const {api}=runNamedDeclarations({modules:[{source:drill,names:['assert','CLEAN_RESTORE_GUARDS','CLEAN_RESTORE_VERIFICATIONS','stripKnownMigrationBlock','normalizeMigrationForCleanRestore']}],
    exports:{normalize:'normalizeMigrationForCleanRestore'}});
  const version='20260929022427',sql='-- synthetic dependency: extensions.http_response\nSELECT 1;\n';
  const extensions=[{name:'http',schema:'extensions',version:'1.0'}];
  assert.equal(api.normalize(version,sql,extensions),'CREATE EXTENSION IF NOT EXISTS http WITH SCHEMA extensions;\n'+sql);
  assert.equal(api.normalize('20260929022428',sql,extensions),sql);
  assert.throws(()=>api.normalize(version,sql,[]),/source HTTP extension/);
  assert.throws(()=>api.normalize(version,sql,[{name:'http',schema:'public'}]),/source HTTP extension/);
  assert.throws(()=>api.normalize(version,'SELECT 1;',extensions),/prerequisite marker/);
});
