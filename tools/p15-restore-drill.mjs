#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { createClient } from '@supabase/supabase-js';

const MODE=String(process.argv[2]||'');
const ROOT=path.resolve(process.argv[3]||'.rak-p15-private');
const PRIVATE=path.join(ROOT,'private');
const SNAPSHOT_PATH=path.join(PRIVATE,'snapshot.json');
const STATUS_PATH=path.join(ROOT,'status.env');
const EVIDENCE_PATH=path.join(ROOT,'restore-proof.json');
const BRIDGE_URL='https://cgshssdjgzzuprlwnabl.supabase.co/functions/v1/rak-p15-restore-export';
const OIDC_AUDIENCE='rak-p15-restore-drill';
const MAX_ROWS=1000;
const SKIP_PUBLIC_DATA=new Set(['rak_admin_devices']);
const STORAGE_CANARY_BUCKET='rak-p15-restore-canary';
const STORAGE_CANARY_NAME='restore-proof/canary.txt';
const STORAGE_CANARY_TEXT='RaK P1.5 isolated Storage restore canary v1\\n';

function assert(ok,msg){if(!ok)throw new Error('[P1.5 restore drill] '+msg);}
function safeName(v){return String(v||'').replace(/[^a-zA-Z0-9_-]+/g,'_').replace(/^_+|_+$/g,'')||'migration';}
const CLEAN_RESTORE_GUARDS=new Map([
  ['20260918200612',"RAISE EXCEPTION 'No legacy rotation backup rows; review before applying';"],
  ['20260918203159',"RAISE EXCEPTION 'Expected legacy admin change-log row missing; review before applying';"],
  ['20260918214441',"RAISE EXCEPTION 'Expected worker roster baseline missing';"],
  ['20260918220817',"RAISE EXCEPTION 'Unexpected employee payload baseline; review before migration';"],
  ['20260919054241',"RAISE EXCEPTION 'Unexpected recursive identity baseline; review first';"],
]);
const CLEAN_RESTORE_VERIFICATIONS=new Map([
  ['20260919054241',"RAISE EXCEPTION 'Admin login capability regression';"],
]);
function stripKnownMigrationBlock(version,sql,marker,openToken,endToken,label){
  const markerPos=sql.indexOf(marker);
  assert(markerPos>=0,'known '+label+' marker missing from '+version);
  const start=sql.lastIndexOf(openToken,markerPos);
  const end=sql.indexOf(endToken,markerPos);
  assert(start>=0&&end>markerPos,'known '+label+' bounds missing from '+version);
  const normalized=sql.slice(0,start)+'-- P1.5 clean restore: historical '+label+' intentionally deferred until restored data are verified below.\\n'+sql.slice(end+endToken.length).replace(/^\\s*/,'');
  assert(!normalized.includes(marker),label+' normalization was incomplete for '+version);
  return normalized;
}
function normalizeMigrationForCleanRestore(version,sql,sourceExtensions){
  let normalized=sql;
  const guardMarker=CLEAN_RESTORE_GUARDS.get(version);
  if(guardMarker) normalized=stripKnownMigrationBlock(version,normalized,guardMarker,'DO $guard$','END $guard$;','live-data presence guard');
  const verifyMarker=CLEAN_RESTORE_VERIFICATIONS.get(version);
  if(verifyMarker) normalized=stripKnownMigrationBlock(version,normalized,verifyMarker,'DO $verify$','END $verify$;','live-data verification block');
  // The hosted TEST already had pgsql-http enabled outside migration history.
  // Only restore that recorded prerequisite in the isolated replay, before the
  // historical calendar RPC references the extension's composite response type.
  if(version==='20260929022427'){
    assert(normalized.includes('extensions.http_response'),'calendar HTTP prerequisite marker missing');
    assert(Array.isArray(sourceExtensions)&&sourceExtensions.some(e=>e?.name==='http'&&e?.schema==='extensions'),'source HTTP extension prerequisite missing');
    normalized='CREATE EXTENSION IF NOT EXISTS http WITH SCHEMA extensions;\n'+normalized;
  }
  return normalized;
}
// Check both targets before any client is created or SQL is run.
function assertLocalRestoreTarget(api,db){
  let a,d;
  try{a=new URL(api);d=new URL(db);}catch{assert(false,'restore target URL is invalid');}
  const loopback=new Set(['127.0.0.1','localhost','[::1]']);
  assert(a.protocol==='http:'&&loopback.has(a.hostname)&&a.port==='54321'&&a.pathname==='/'&&!a.username&&!a.password&&!a.search&&!a.hash,'restore API must be fresh local Supabase on port 54321');
  assert(['postgres:','postgresql:'].includes(d.protocol)&&loopback.has(d.hostname)&&d.port==='54322'&&d.pathname==='/postgres'&&d.username==='postgres'&&!d.search&&!d.hash,'restore database must be fresh local PostgreSQL on port 54322');
}
function assertRestoreRunner(env){
  assert(env.GITHUB_ACTIONS==='true'&&env.GITHUB_REPOSITORY==='martinspadrna/RaK'&&env.GITHUB_REF==='refs/heads/development','restore is restricted to the isolated development CI runner');
}
function assertSourceInventory(snapshot){
  const data=snapshot?.data;const schema=snapshot?.schema;
  assert(snapshot?.format==='rak-complete-backup-v1'&&data&&schema,'invalid backup snapshot');
  assert(Array.isArray(schema.tables)&&Array.isArray(schema.policies),'schema inventory missing');
  const publicNames=schema.tables.filter(t=>t?.schema==='public').map(t=>t.name);
  assert(publicNames.length>0&&publicNames.includes('rak_admin_secrets')&&new Set(publicNames).size===publicNames.length,'invalid public schema inventory');
  const expected=publicNames.filter(t=>t!=='rak_admin_secrets').sort();
  const actual=Object.keys(data.public||{}).sort();
  assert(JSON.stringify(expected)===JSON.stringify(actual)&&actual.includes('rotation_state')&&actual.every(t=>/^[a-z_][a-z0-9_]*$/i.test(t)&&Array.isArray(data.public[t])&&data.public[t].every(r=>r&&typeof r==='object'&&!Array.isArray(r))),'incomplete public data inventory');
  assert(Array.isArray(data.private?.rak_rotation_import_metadata_v1)&&Array.isArray(data.auth?.users_sanitized)&&Array.isArray(data.auth?.identities_sanitized),'private/import/auth data missing');
  assert(Array.isArray(data.storage?.buckets)&&Array.isArray(data.storage?.objects),'Storage inventory missing');
  const buckets=new Set();
  for(const b of data.storage.buckets){assert(typeof b?.id==='string'&&b.id&&!buckets.has(b.id),'invalid Storage bucket');buckets.add(b.id);}
  assert(data.storage.objects.every(o=>buckets.has(o?.bucket_id)),'Storage object references missing bucket');
  buildStorageObjectPlan(data.storage.objects);
}
function storageArchivePath(index){return 'supabase/storage-files/'+String(index+1).padStart(8,'0')+'.bin';}
function buildStorageObjectPlan(objects){
  const seen=new Set();
  return objects.map((object,index)=>{
    const bucket=object?.bucket_id;const name=object?.name;
    assert(typeof bucket==='string'&&bucket&&!bucket.includes('/')&&bucket!=='.'&&bucket!=='..'&&typeof name==='string'&&name.split('/').every(part=>part&&part!=='.'&&part!=='..'),'invalid Storage path');
    const identity=JSON.stringify([bucket,name]);assert(!seen.has(identity),'duplicate Storage object');seen.add(identity);
    return {bucket_id:bucket,name,path:storageArchivePath(index),expectedSize:object.metadata?.size};
  });
}
function storageFileRecord(item,bytes){
  assert(item.expectedSize==null||(Number.isSafeInteger(Number(item.expectedSize))&&Number(item.expectedSize)===bytes.length),'Storage byte length differs from metadata');
  return {bucket_id:item.bucket_id,name:item.name,path:item.path,bytes:bytes.length,sha256:crypto.createHash('sha256').update(bytes).digest('hex')};
}
function writeStorageFile(item,bytes){
  const record=storageFileRecord(item,bytes);
  const file=path.join(PRIVATE,item.path);
  fs.mkdirSync(path.dirname(file),{recursive:true,mode:0o700});fs.writeFileSync(file,bytes,{mode:0o600});
  return record;
}
function verifyStorageFileIndex(objects,index,readBytes){
  const plan=buildStorageObjectPlan(objects);
  assert(index?.format==='rak-storage-file-index-v1'&&Array.isArray(index.files)&&index.files.length===plan.length,'incomplete Storage file index');
  for(let i=0;i<plan.length;i++){
    const item=plan[i];const r=index.files[i];
    assert(r?.bucket_id===item.bucket_id&&r?.name===item.name&&r?.path===item.path,'Storage file index mapping mismatch');
    const actual=storageFileRecord(item,readBytes(item.path));
    assert(actual.bytes===r.bytes&&actual.sha256===r.sha256,'Storage file index checksum mismatch');
  }
  return plan;
}
function writeJson(file,value){fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,JSON.stringify(value,null,2)+'\n',{mode:0o600});}
function readJson(file){return JSON.parse(fs.readFileSync(file,'utf8'));}
function parseEnv(file){const out={};for(const line of fs.readFileSync(file,'utf8').split(/\r?\n/)){const m=line.match(/^([A-Z0-9_]+)=(.*)$/);if(!m)continue;let v=m[2].trim();if((v.startsWith('"')&&v.endsWith('"'))||(v.startsWith("'")&&v.endsWith("'")))v=v.slice(1,-1);out[m[1]]=v;}return out;}
function canon(v){if(Array.isArray(v))return v.map(canon);if(v&&typeof v==='object'){const o={};for(const k of Object.keys(v).sort())o[k]=canon(v[k]);return o;}return v;}
function rowKey(v){return JSON.stringify(canon(v));}
function digestRows(rows){return crypto.createHash('sha256').update(JSON.stringify([...rows].map(canon).sort((a,b)=>rowKey(a).localeCompare(rowKey(b))))).digest('hex');}
function remapValue(v,map){if(typeof v==='string'&&map.has(v))return map.get(v);if(Array.isArray(v))return v.map(x=>remapValue(x,map));if(v&&typeof v==='object'){const o={};for(const [k,x] of Object.entries(v))o[k]=remapValue(x,map);return o;}return v;}
function sqlLit(v){return "'"+String(v).replaceAll("'","''")+"'";}
function qident(v){return '"'+String(v).replaceAll('"','""')+'"';}
function psql(dbUrl,sql){
  try{return execFileSync('psql',[dbUrl,'-X','-v','ON_ERROR_STOP=1','-q','-t','-A','-f','-'],{input:sql,encoding:'utf8',stdio:['pipe','pipe','pipe'],maxBuffer:128*1024*1024});}
  catch(error){
    // PostgreSQL diagnostics may contain row values or credentials. Never write
    // its command line, SQL, stderr, or raw exception to public CI logs.
    const status=Number.isInteger(error?.status)?String(error.status):'unknown';
    throw new Error('[P1.5 restore drill] local SQL operation failed (exit '+status+'); sensitive details suppressed');
  }
}
function psqlJson(dbUrl,sql){const s=psql(dbUrl,sql).trim();return s?JSON.parse(s):null;}

async function oidcToken(){
  const rawUrl=String(process.env.ACTIONS_ID_TOKEN_REQUEST_URL||'');
  const reqToken=String(process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN||'');
  assert(rawUrl&&reqToken,'GitHub OIDC environment is missing');
  const u=new URL(rawUrl);u.searchParams.set('audience',OIDC_AUDIENCE);
  const res=await fetch(u,{headers:{authorization:'Bearer '+reqToken}});
  assert(res.ok,'GitHub OIDC token request failed');
  const body=await res.json();
  assert(body&&typeof body.value==='string'&&body.value.split('.').length===3,'invalid GitHub OIDC token');
  return body.value;
}
async function bridgeJson(token,action,payload={}){
  const res=await fetch(BRIDGE_URL,{method:'POST',headers:{authorization:'Bearer '+token,'content-type':'application/json'},body:JSON.stringify({action,...payload})});
  const body=await res.text();
  assert(res.ok,'TEST backup bridge '+action+' failed (HTTP '+res.status+')');
  try{return JSON.parse(body);}catch{throw new Error('[P1.5 restore drill] invalid JSON from TEST backup bridge');}
}
async function bridgeBytes(token,bucket,name){
  const res=await fetch(BRIDGE_URL,{method:'POST',headers:{authorization:'Bearer '+token,'content-type':'application/json'},body:JSON.stringify({action:'storage-object',bucket,name})});
  assert(res.ok,'TEST Storage export failed (HTTP '+res.status+')');
  return Buffer.from(await res.arrayBuffer());
}

async function exportSource(){
  assert(process.env.GITHUB_REPOSITORY==='martinspadrna/RaK','wrong GitHub repository');
  assert(process.env.GITHUB_REF==='refs/heads/development','restore drill is development-only');
  fs.mkdirSync(PRIVATE,{recursive:true,mode:0o700});
  const token=await oidcToken();
  const manifest=await bridgeJson(token,'manifest');
  assert(manifest?.format==='rak-complete-backup-manifest-v2','unexpected backup manifest format');
  const names=Array.isArray(manifest.public_tables)?manifest.public_tables.map(String):[];
  assert(names.length>0&&new Set(names).size===names.length,'invalid table inventory');
  const pub={};
  for(const table of names){
    assert(/^[a-z_][a-z0-9_]*$/i.test(table)&&table!=='rak_admin_secrets','unsafe table in manifest');
    const part=await bridgeJson(token,'table',{table});
    assert(part?.format==='rak-complete-backup-table-v2'&&part.table===table&&Array.isArray(part.rows),'invalid table payload for '+table);
    pub[table]=part.rows;
  }
  const md=manifest.data&&typeof manifest.data==='object'?manifest.data:{};
  const snapshot={format:'rak-complete-backup-v1',generated_at:manifest.generated_at,database:manifest.database,data:{public:pub,private:md.private,auth:md.auth,storage:md.storage,redacted:md.redacted},schema:manifest.schema,sensitive_exclusions:manifest.sensitive_exclusions};
  assertSourceInventory(snapshot);
  writeJson(SNAPSHOT_PATH,snapshot);

  const migrations=await bridgeJson(token,'migrations');
  assert(migrations?.format==='rak-complete-backup-migrations-v1'&&Array.isArray(migrations.migrations)&&migrations.migrations.length>0,'migration history missing');
  const migDir=path.join(ROOT,'supabase','migrations');
  fs.mkdirSync(migDir,{recursive:true,mode:0o700});
  let last='';
  for(const m of migrations.migrations){
    const version=String(m?.version||'');const name=String(m?.name||'');const statements=m?.statements;
    assert(/^\d{14}$/.test(version)&&version>last,'migration order is invalid at '+version);
    assert(Array.isArray(statements)&&statements.length>0&&statements.every(x=>typeof x==='string'&&x.trim()),'migration SQL missing for '+version);
    const migrationSql=normalizeMigrationForCleanRestore(version,statements.join('\n\n')+'\n',snapshot.schema.extensions);
    fs.writeFileSync(path.join(migDir,version+'_'+safeName(name)+'.sql'),migrationSql,{mode:0o600});
    last=version;
  }
  writeJson(path.join(PRIVATE,'migration-index.json'),migrations.migrations.map(m=>({version:String(m.version),name:String(m.name)})));

  const storage=snapshot.data?.storage||{};
  const sourceBuckets=Array.isArray(storage.buckets)?storage.buckets:[];
  const sourceObjects=Array.isArray(storage.objects)?storage.objects:[];
  assert(!sourceBuckets.some(b=>String(b?.id||b?.name||'')===STORAGE_CANARY_BUCKET),'TEST Storage unexpectedly uses reserved P1.5 canary bucket');
  const canaryBytes=Buffer.from(STORAGE_CANARY_TEXT,'utf8');
  storage.buckets=[...sourceBuckets,{id:STORAGE_CANARY_BUCKET,name:STORAGE_CANARY_BUCKET,public:false}];
  storage.objects=[...sourceObjects,{bucket_id:STORAGE_CANARY_BUCKET,name:STORAGE_CANARY_NAME,metadata:{mimetype:'text/plain',size:canaryBytes.length}}];
  snapshot.data.storage=storage;
  const storageFiles=[];
  for(const item of buildStorageObjectPlan(storage.objects)){
    const bytes=item.bucket_id===STORAGE_CANARY_BUCKET?canaryBytes:await bridgeBytes(token,item.bucket_id,item.name);
    storageFiles.push(writeStorageFile(item,bytes));
  }
  writeJson(path.join(PRIVATE,'supabase/storage/file-index.json'),{format:'rak-storage-file-index-v1',files:storageFiles});
  snapshot.drill={...(snapshot.drill||{}),storage_canary:{bucket:STORAGE_CANARY_BUCKET,name:STORAGE_CANARY_NAME,sha256:crypto.createHash('sha256').update(canaryBytes).digest('hex'),source_bucket_count:sourceBuckets.length,source_object_count:sourceObjects.length}};
  writeJson(SNAPSHOT_PATH,snapshot);
  console.log('[P1.5] private TEST export complete: tables='+names.length+', migrations='+migrations.migrations.length+', storage_source_objects='+sourceObjects.length+', storage_canary=1');
}

async function fetchAll(client,table){
  const out=[];for(let from=0;;from+=MAX_ROWS){const {data,error}=await client.from(table).select('*').range(from,from+MAX_ROWS-1);if(error)throw error;out.push(...(data||[]));if(!data||data.length<MAX_ROWS)break;}return out;
}

async function restoreTarget(){
  assertRestoreRunner(process.env);
  const env=parseEnv(STATUS_PATH);
  const api=env.API_URL||env.SUPABASE_URL;const service=env.SERVICE_ROLE_KEY;const anon=env.ANON_KEY;const db=env.DB_URL;
  assert(api&&service&&anon&&db,'local Supabase status is incomplete');
  assertLocalRestoreTarget(api,db);
  const snapshot=readJson(SNAPSHOT_PATH);
  assertSourceInventory(snapshot);
  const storageIndex=readJson(path.join(PRIVATE,'supabase/storage/file-index.json'));
  const storagePlan=verifyStorageFileIndex(snapshot.data.storage.objects,storageIndex,relative=>fs.readFileSync(path.join(PRIVATE,relative)));
  const admin=createClient(api,service,{auth:{persistSession:false,autoRefreshToken:false}});
  const users=Array.isArray(snapshot.data?.auth?.users_sanitized)?snapshot.data.auth.users_sanitized:[];
  const identities=Array.isArray(snapshot.data?.auth?.identities_sanitized)?snapshot.data.auth.identities_sanitized:[];
  const idMap=new Map();const creds=new Map();
  for(const u of users){
    const oldId=String(u?.id||'');assert(oldId,'sanitized Auth user without id');
    const password=crypto.randomBytes(24).toString('base64url')+'aA1!';
    const attrs={password,email_confirm:true};
    if(u?.email)attrs.email=String(u.email);else if(u?.phone){delete attrs.email_confirm;attrs.phone=String(u.phone);attrs.phone_confirm=true;}else attrs.email='restore-'+oldId+'@invalid.local';
    const {data,error}=await admin.auth.admin.createUser(attrs);assert(!error&&data?.user?.id,'local Auth recreation failed');
    idMap.set(oldId,String(data.user.id));creds.set(String(data.user.id),{email:attrs.email||'',phone:attrs.phone||'',password});
  }

  const publicData=snapshot.data?.public||{};
  const publicTables=Object.keys(publicData).sort();
  const tableList=publicTables.concat(['rak_admin_secrets']).filter((v,i,a)=>a.indexOf(v)===i);
  if(tableList.length){
    psql(db,'set session_replication_role=replica; truncate table '+tableList.map(t=>'public.'+qident(t)).join(', ')+' restart identity cascade; set session_replication_role=origin;');
  }

  const expected={};
  let sql='set session_replication_role=replica;\n';
  for(const table of publicTables){
    const rows=SKIP_PUBLIC_DATA.has(table)?[]:(Array.isArray(publicData[table])?publicData[table].map(r=>remapValue(r,idMap)):[]);
    expected[table]=rows;
    if(!rows.length)continue;
    const columns=Object.keys(rows[0]);assert(columns.length,'row without columns in '+table);
    const identity=Array.isArray(snapshot.schema?.columns)&&snapshot.schema.columns.some(c=>c?.schema==='public'&&c?.table===table&&c?.identity==='YES');
    sql+='insert into public.'+qident(table)+' ('+columns.map(qident).join(',')+') '+(identity?'overriding system value ':'')+'select '+columns.map(qident).join(',')+' from jsonb_populate_recordset(null::public.'+qident(table)+','+sqlLit(JSON.stringify(rows))+'::jsonb);\n';
  }
  const privateRows=Array.isArray(snapshot.data?.private?.rak_rotation_import_metadata_v1)?snapshot.data.private.rak_rotation_import_metadata_v1.map(r=>remapValue(r,idMap)):[];
  psql(db,'set session_replication_role=replica; truncate table private.rak_rotation_import_metadata_v1; set session_replication_role=origin;');
  if(privateRows.length){
    const columns=Object.keys(privateRows[0]);
    sql+='insert into private.rak_rotation_import_metadata_v1 ('+columns.map(qident).join(',')+') select '+columns.map(qident).join(',')+' from jsonb_populate_recordset(null::private.rak_rotation_import_metadata_v1,'+sqlLit(JSON.stringify(privateRows))+'::jsonb);\n';
  }
  sql+='set session_replication_role=origin;\n';
  psql(db,sql);
  psql(db,`do $$ declare r record; begin for r in select n.nspname as s,c.relname as t,a.attname as c,pg_get_serial_sequence(format('%I.%I',n.nspname,c.relname),a.attname) as seq from pg_class c join pg_namespace n on n.oid=c.relnamespace join pg_attribute a on a.attrelid=c.oid and a.attnum>0 and not a.attisdropped where n.nspname in ('public','private') loop if r.seq is not null then execute format('select setval(%L,coalesce((select max(%I) from %I.%I),1),true)',r.seq,r.c,r.s,r.t); end if; end loop; end $$;`);

  const storage=snapshot.data?.storage||{};const buckets=Array.isArray(storage.buckets)?storage.buckets:[];const objects=Array.isArray(storage.objects)?storage.objects:[];
  for(const b of buckets){const id=String(b?.id||b?.name||'');assert(id,'Storage bucket without id');const {error}=await admin.storage.createBucket(id,{public:Boolean(b?.public),fileSizeLimit:b?.file_size_limit??undefined,allowedMimeTypes:Array.isArray(b?.allowed_mime_types)?b.allowed_mime_types:undefined});assert(!error||/already exists/i.test(String(error.message||'')),'local Storage bucket restore failed');}
  for(let i=0;i<storagePlan.length;i++){const item=storagePlan[i];const bytes=fs.readFileSync(path.join(PRIVATE,item.path));const record=storageFileRecord(item,bytes);assert(record.sha256===storageIndex.files[i].sha256,'Storage file changed before restore');const {error}=await admin.storage.from(item.bucket_id).upload(item.name,bytes,{upsert:true,contentType:String(objects[i]?.metadata?.mimetype||'application/octet-stream')});assert(!error,'local Storage object restore failed');}

  const tableProof={};
  for(const table of publicTables){const actual=await fetchAll(admin,table);const ehash=digestRows(expected[table]);const ahash=digestRows(actual);assert(expected[table].length===actual.length,'row count mismatch for '+table);assert(ehash===ahash,'row hash mismatch for '+table);tableProof[table]={rows_match:true,hash_match:true};}
  const actualPrivate=psqlJson(db,"select coalesce(jsonb_agg(to_jsonb(t)),'[]'::jsonb) from private.rak_rotation_import_metadata_v1 t")||[];
  assert(digestRows(privateRows)===digestRows(actualPrivate),'private rotation import hash mismatch');

  const sourceMigrations=readJson(path.join(PRIVATE,'migration-index.json'));
  const localMigrations=psqlJson(db,"select coalesce(jsonb_agg(jsonb_build_object('version',version,'name',name) order by version),'[]'::jsonb) from supabase_migrations.schema_migrations")||[];
  assert(rowKey(sourceMigrations)===rowKey(localMigrations),'migration order/history mismatch');
  const httpExtension=psql(db,"select count(*) from pg_extension e join pg_namespace n on n.oid=e.extnamespace where e.extname='http' and n.nspname='extensions'").trim();
  assert(httpExtension==='1','calendar HTTP extension schema mismatch');

  const expectedRls=(Array.isArray(snapshot.schema?.tables)?snapshot.schema.tables:[]).filter(t=>t&&['public','private'].includes(t.schema)).map(t=>({schema:String(t.schema),name:String(t.name),rls:Boolean(t.rls_enabled),force_rls:Boolean(t.rls_forced)})).sort((a,b)=>(a.schema+'.'+a.name).localeCompare(b.schema+'.'+b.name));
  const actualRls=psqlJson(db,"select coalesce(jsonb_agg(jsonb_build_object('schema',x.schema,'name',x.name,'rls',x.rls,'force_rls',x.force_rls) order by x.schema,x.name),'[]'::jsonb) from (select n.nspname schema,c.relname name,c.relrowsecurity rls,c.relforcerowsecurity force_rls from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname in ('public','private') and c.relkind='r') x")||[];
  assert(rowKey(expectedRls)===rowKey(actualRls),'RLS table flags mismatch');
  const expectedPolicies=(Array.isArray(snapshot.schema?.policies)?snapshot.schema.policies.filter(p=>p&&['public','private'].includes(String(p.schema||''))).length:0);
  const localPolicies=Number(psql(db,"select count(*) from pg_policies where schemaname in ('public','private')").trim()||0);
  assert(expectedPolicies===localPolicies,'RLS policy count mismatch');

  const profiles=expected.rak_admin_profiles||[];const roleProof=[];
  for(const p of profiles.filter(x=>['owner','admin','deputy'].includes(String(x?.role||''))&&x?.enabled!==false)){
    const newId=String(p.user_id||'');const c=creds.get(newId);assert(c,'restored admin profile has no recreated Auth account');
    const client=createClient(api,anon,{auth:{persistSession:false,autoRefreshToken:false}});
    const login=c.email?{email:c.email,password:c.password}:{phone:c.phone,password:c.password};
    const {error:loginError}=await client.auth.signInWithPassword(login);assert(!loginError,'restored '+p.role+' cannot sign in with replacement credential');
    const {data:ctx,error:ctxError}=await client.rpc('rak_admin_context');assert(!ctxError&&String(ctx?.role||'')===String(p.role),'restored '+p.role+' role gate failed');
    roleProof.push(String(p.role));await client.auth.signOut();
  }
  const localIdentityRows=psqlJson(db,"select coalesce(jsonb_agg(jsonb_build_object('user_id',user_id,'provider',provider)),'[]'::jsonb) from auth.identities")||[];
  const sourceProviders=new Map();
  for(const identity of identities){const old=String(identity?.user_id||'');const provider=String(identity?.provider||'');if(!old||!provider)continue;const mapped=idMap.get(old);assert(mapped,'sanitized identity references missing Auth user');if(!sourceProviders.has(mapped))sourceProviders.set(mapped,new Set());sourceProviders.get(mapped).add(provider);}
  const localProviders=new Map();
  for(const identity of localIdentityRows){const user=String(identity?.user_id||'');const provider=String(identity?.provider||'');if(!localProviders.has(user))localProviders.set(user,new Set());localProviders.get(user).add(provider);}
  for(const [user,providers] of sourceProviders){const actual=localProviders.get(user)||new Set();for(const provider of providers)assert(actual.has(provider),'restored Auth identity provider missing');}
  assert(localIdentityRows.length>=sourceProviders.size,'restored Auth identity count is incomplete');
  assert(roleProof.includes('owner'),'owner role was not functionally restored');
  const anonClient=createClient(api,anon,{auth:{persistSession:false,autoRefreshToken:false}});
  const anonRead=await anonClient.from('rak_admin_profiles').select('account_id').limit(1);
  assert(anonRead.error||!(anonRead.data&&anonRead.data.length),'anonymous admin profile read is not blocked');

  const {data:localBuckets,error:bucketError}=await admin.storage.listBuckets();assert(!bucketError,'local Storage list failed');
  const bucketIds=new Set((localBuckets||[]).map(b=>String(b.id)));
  for(const b of buckets)assert(bucketIds.has(String(b.id||b.name||'')),'restored Storage bucket missing');
  assert((localBuckets||[]).length===buckets.length,'restored Storage bucket count mismatch');
  for(let i=0;i<storagePlan.length;i++){const item=storagePlan[i];const {data,error}=await admin.storage.from(item.bucket_id).download(item.name);assert(!error&&data,'restored Storage object missing');const actual=storageFileRecord(item,Buffer.from(await data.arrayBuffer()));const expected=storageIndex.files[i];assert(actual.bytes===expected.bytes&&actual.sha256===expected.sha256,'Storage byte hash mismatch');}
  const localStorageObjectCount=Number(psql(db,"select count(*) from storage.objects").trim()||0);
  assert(localStorageObjectCount===objects.length,'restored Storage object count mismatch');
  const canary=snapshot.drill?.storage_canary;assert(canary&&canary.bucket===STORAGE_CANARY_BUCKET&&canary.name===STORAGE_CANARY_NAME,'Storage canary metadata missing');
  const {data:canaryData,error:canaryError}=await admin.storage.from(canary.bucket).download(canary.name);assert(!canaryError&&canaryData,'Storage canary restore missing');
  const canaryActual=Buffer.from(await canaryData.arrayBuffer());
  assert(crypto.createHash('sha256').update(canaryActual).digest('hex')===String(canary.sha256),'Storage canary SHA-256 mismatch');

  const proof={format:'rak-p15-restore-proof-v1',source:'TEST Supabase via GitHub OIDC',target:'ephemeral local Supabase on GitHub-hosted runner',production_touched:false,local_target_guard_verified:true,cost_model:'public-repo standard GitHub runner + local Supabase Docker',tables:{count:publicTables.length,all_counts_match:true,all_hashes_match:true,admin_devices_intentionally_reset:true},auth:{sanitized_users:users.length,sanitized_identities:identities.length,recreated_users:idMap.size,identity_providers_verified:true,credentials_restored:false,replacement_credentials_verified:true,roles_verified:[...new Set(roleProof)].sort()},storage:{source_bucket_count:Number(canary.source_bucket_count||0),source_object_count:Number(canary.source_object_count||0),restored_bucket_count:buckets.length,restored_object_count:objects.length,bytes_verified:true,file_index_verified:true,synthetic_canary:true,synthetic_canary_hash_verified:true},schema:{migration_count:sourceMigrations.length,migration_order_match:true,rls_table_flags_match:true,rls_policy_count_match:true,http_extension_schema_verified:true,clean_replay_normalizations:['20260918200612:legacy-rotation-data-presence-guard','20260918203159:legacy-admin-change-log-data-presence-guard','20260918214441:worker-roster-data-presence-guard','20260918220817:employee-payload-data-presence-guard','20260919054241:recursive-identity-data-presence-guard','20260919054241:admin-login-live-profile-verification','20260929022427:source-http-extension-prerequisite']},private_data:{rotation_import_metadata_match:true,other_private_runtime_state_intentionally_reset:true},result:'PASS'};
  writeJson(EVIDENCE_PATH,proof);
  console.log('[P1.5] RESTORE_DRILL_PASS tables='+publicTables.length+' auth_users='+users.length+' storage_source_objects='+Number(canary.source_object_count||0)+' storage_canary=1 migrations='+sourceMigrations.length+' rls_policies='+expectedPolicies);
}

try{
  if(MODE==='export')await exportSource();
  else if(MODE==='restore')await restoreTarget();
  else throw new Error('usage: p15-restore-drill.mjs <export|restore> <private-root>');
}catch(error){console.error(error instanceof Error?error.message:String(error));process.exit(1);}

