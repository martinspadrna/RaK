#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import RELEASE_METADATA from '../rak-release-metadata.js';
import {resolveRakBuildTarget} from './build-target.mjs';

// Native Vercel Git builds do not inherit the GitHub Actions target variable.
// Infer the target before child checks run, preserving production/TEST isolation.
process.env.RAK_BUILD_TARGET=resolveRakBuildTarget(process.env);

export const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export const STATE=path.join(ROOT,'.rak-canonical-build');
export const WORK=path.join(STATE,'work');
export const OUTPUT=path.join(ROOT,'.rak-dist');
export const VARIABLE_OUTPUTS=Object.freeze(['rak-complete-backup-source.zip']);
export const RELEASE=RELEASE_METADATA.displayVersion;
export const BUILD_ID=RELEASE_METADATA.buildId;
export const TECHNICAL_VERSION=RELEASE_METADATA.technicalVersion;
const SUPABASE_VENDOR_RELATIVE='supabase-vendor-2.110.7.js';
const SUPABASE_VENDOR_SOURCE=path.join(ROOT,'node_modules','@supabase','supabase-js','dist','umd','supabase.js');
const SUPABASE_VENDOR_SHA384='hazsLVND17GNLVdtV19te6qbFT2YuLgl8SamcF+QR5eIOC+W4dGKrUNMxU1jH1zD';
const REQUIRED=Object.freeze(['ios-install.html','apple-touch-icon.png','index.html','sw.js','app.js','supabase-config.js','supabase-bridge.js','rak-release-metadata.js','rak-runtime-diagnostics.js','features/shift-overview-image.js','features/shift-overview-extra.css','features/shift-report-sections.css','features/rotation-calendar-refresh.js',SUPABASE_VENDOR_RELATIVE,'rak-complete-backup-source.zip']);
const STATIC_EXT=/\.(?:js|mjs|css|html|json|webmanifest|svg|png|jpe?g|gif|webp|ico|woff2?|ttf|otf|zip)$/i;
const STATIC_DIR=/^(?:assets|fonts|icons|images|vendor|features)\//;
const SOURCE_ONLY_ROOT=new Set(['package.json','package-lock.json','vercel.json']);
const EXCLUDED_ARCHIVE_DIRS=new Set(['.git','node_modules','.vercel','.next','dist','coverage','.cache','.rak-canonical-build','.rak-dist','.rak-promotion']);

function run(command,args,options={}){
  return execFileSync(command,args,{cwd:options.cwd||ROOT,encoding:'utf8',stdio:options.stdio||'pipe',
    maxBuffer:128*1024*1024,env:options.env||process.env});
}
function assert(condition,message){if(!condition)throw Error('[canonical-build] '+message);}
function split0(value){return value.split('\0').filter(Boolean);}
function hash(buffer){return crypto.createHash('sha256').update(buffer).digest('hex');}
export function equivalentJsonText(left,right){
  const normalize=value=>{
    if(Array.isArray(value))return value.map(normalize);
    if(value&&typeof value==='object')return Object.fromEntries(Object.keys(value).sort().map(key=>[key,normalize(value[key])]));
    return value;
  };
  try{return JSON.stringify(normalize(JSON.parse(left)))===JSON.stringify(normalize(JSON.parse(right)));}
  catch{return false;}
}
function validateSourceTree(phase){
  const changed=run('git',['diff','--name-only','HEAD','--']).trim();
  if(!changed)return;
  if(changed==='vercel.json'&&process.env.VERCEL==='1'){
    const canonical=run('git',['show','HEAD:vercel.json']);
    const working=fs.readFileSync(path.join(ROOT,'vercel.json'),'utf8');
    assert(equivalentJsonText(canonical,working),'Vercel changed vercel.json semantics '+phase);
    console.log('[canonical-build] accepted Vercel formatting-only vercel.json normalization '+phase);
    return;
  }
  assert(false,'source tree is dirty '+phase+': '+changed);
}
function sourceFingerprint(){
  const digest=crypto.createHash('sha256');
  for(const relative of trackedFiles().sort()){
    digest.update(relative);digest.update('\0');digest.update(fs.readFileSync(path.join(ROOT,relative)));digest.update('\0');
  }
  return digest.digest('hex');
}
function trackedFiles(){return split0(run('git',['ls-files','-z']));}
function isStatic(relative){
  const p=relative.replaceAll('\\','/');
  if(!STATIC_EXT.test(p)||p.startsWith('api/')||p.startsWith('tools/')||p.startsWith('supabase/')||p.startsWith('.github/'))return false;
  if(!p.includes('/'))return !SOURCE_ONLY_ROOT.has(p);
  return STATIC_DIR.test(p);
}
function safeArchivePath(relative){
  const p=String(relative||'').replaceAll('\\','/'),base=path.posix.basename(p).toLowerCase();
  if(!p||p.startsWith('../')||p.split('/').some(part=>EXCLUDED_ARCHIVE_DIRS.has(part)))return false;
  if(/^\.env(?:\.|$)/i.test(base)||/\.(?:pem|key|p12|pfx|zip|log)$/i.test(base))return false;
  return !/^(?:id_rsa|id_ed25519)(?:\.|$)/i.test(base);
}
function copy(relative,from,to){
  const source=path.join(from,relative),destination=path.join(to,relative);
  fs.mkdirSync(path.dirname(destination),{recursive:true});fs.copyFileSync(source,destination);fs.chmodSync(destination,fs.statSync(source).mode);
}
function prepareWork(){
  fs.rmSync(WORK,{recursive:true,force:true});fs.mkdirSync(WORK,{recursive:true});
  for(const relative of trackedFiles())copy(relative,ROOT,WORK);
}
function prepareVendor(){
  assert(fs.existsSync(SUPABASE_VENDOR_SOURCE),'pinned Supabase SDK missing from node_modules; run npm install');
  const data=fs.readFileSync(SUPABASE_VENDOR_SOURCE);
  const digest=crypto.createHash('sha384').update(data).digest('base64');
  assert(digest===SUPABASE_VENDOR_SHA384,'pinned Supabase SDK SHA-384 mismatch');
  const destination=path.join(WORK,SUPABASE_VENDOR_RELATIVE);
  fs.mkdirSync(path.dirname(destination),{recursive:true});
  fs.writeFileSync(destination,data);
}
function archiveAllowlistedTree(inventory){
  // Passing every path to `git archive` exceeds Windows' command-line limit.
  // Build an isolated temporary index containing the exact same allowlist and
  // archive its tree object instead. The real index and working tree stay
  // untouched, and no excluded file can enter the backup.
  const archiveIndex=path.join(STATE,'archive-index');
  const archiveEnv={...process.env,GIT_INDEX_FILE:archiveIndex};
  fs.rmSync(archiveIndex,{force:true});
  try{
    run('git',['read-tree','--empty'],{env:archiveEnv});
    const wanted=new Set(inventory);
    const entries=split0(run('git',['ls-files','-s','-z'])).filter(entry=>{
      const separator=entry.indexOf('\t');
      return separator>=0&&wanted.has(entry.slice(separator+1));
    });
    assert(entries.length===inventory.length,'temporary archive index inventory mismatch');
    execFileSync('git',['update-index','-z','--index-info'],{
      cwd:ROOT,encoding:null,input:Buffer.from(entries.join('\0')+'\0','utf8'),
      maxBuffer:128*1024*1024,env:archiveEnv
    });
    const tree=run('git',['write-tree'],{env:archiveEnv}).trim();
    assert(/^[a-f0-9]{40,64}$/.test(tree),'temporary archive tree is invalid');
    return execFileSync('git',['archive','--format=zip',tree],{cwd:ROOT,encoding:null,maxBuffer:128*1024*1024});
  }finally{
    fs.rmSync(archiveIndex,{force:true});
  }
}
function prepareBackup(){
  const commit=run('git',['rev-parse','HEAD']).trim();
  assert(/^[a-f0-9]{40}$/.test(commit),'invalid source commit');
  const inventory=trackedFiles().map(p=>p.replaceAll('\\','/')).filter(safeArchivePath).sort();
  assert(inventory.length>80&&inventory.includes('rak-complete-backup.js'),'source inventory incomplete');
  const backupFile=path.join(WORK,'rak-complete-backup.js');
  let source=fs.readFileSync(backupFile,'utf8');
  assert(/const RAK_COMPLETE_BACKUP_BUILD_SHA = '[a-f0-9]{40}';/.test(source),'backup SHA marker missing');
  source=source.replace(/const RAK_COMPLETE_BACKUP_BUILD_SHA = '[a-f0-9]{40}';/,"const RAK_COMPLETE_BACKUP_BUILD_SHA = '"+commit+"';");
  const inventoryRe=/const RAK_COMPLETE_BACKUP_REPO_FILES = Object\.freeze\(\[[\s\S]*?\]\);/;
  assert(inventoryRe.test(source),'backup inventory marker missing');
  source=source.replace(inventoryRe,'const RAK_COMPLETE_BACKUP_REPO_FILES = Object.freeze([\n'+inventory.map(file=>'    '+JSON.stringify(file)).join(',\n')+'\n  ]);');
  fs.writeFileSync(backupFile,source);
  const archive=archiveAllowlistedTree(inventory);
  assert(Buffer.isBuffer(archive)&&archive.length>100000,'source archive incomplete');
  fs.writeFileSync(path.join(WORK,'rak-complete-backup-source.zip'),archive);
}
// This optimization touches only published CSS bytes, never tracked source or the
// backup archive. Preserve all CSS tokens and string literals: comments are lexical
// whitespace, and leading indentation is not a selector or declaration token.
export function compactPublishedCss(source){
  const input=String(source||'');
  let out='',quote=null;
  for(let i=0;i<input.length;){
    const c=input[i];
    if(quote){
      out+=c; i++;
      if(c==='\\' && i<input.length){out+=input[i++];continue;}
      if(c===quote)quote=null;
      continue;
    }
    if(c==='"'||c==="'"){quote=c;out+=c;i++;continue;}
    if(c==='/'&&input[i+1]==='*'){
      const end=input.indexOf('*/',i+2);
      assert(end>=0,'unterminated CSS comment');
      out+=' ';i=end+2;continue;
    }
    out+=c;i++;
  }
  // Keep every nonempty line break and every interior selector/value space.
  return out.replace(/^[ \t]+/gm,'').replace(/^[ \t]*\r?\n/gm,'');
}
function optimizePublishedCss(){
  for(const relative of ['styles-overrides-legacy-early.css','styles-admin-polish.css','styles-dashboard-polish.css']){
    const file=path.join(OUTPUT,relative);
    const original=fs.readFileSync(file,'utf8');
    const compact=compactPublishedCss(original);
    assert(compact.length<original.length-3000,'no meaningful CSS optimization: '+relative);
    fs.writeFileSync(file,compact,'utf8');
  }
}

function publish(){
  fs.rmSync(OUTPUT,{recursive:true,force:true});fs.mkdirSync(OUTPUT,{recursive:true});
  const candidates=trackedFiles().filter(isStatic);
  for (const name of ['icon-any-16.png','icon-any-32.png','icon-any-180.png','icon-any-192.png','icon-any-512.png']) candidates.push('assets/app-icons/'+name);
  candidates.push('apple-touch-icon.png');
  candidates.push('ios-install.html');
  if(!candidates.includes(SUPABASE_VENDOR_RELATIVE))candidates.push(SUPABASE_VENDOR_RELATIVE);
  if(!candidates.includes('rak-complete-backup-source.zip'))candidates.push('rak-complete-backup-source.zip');
  for(const relative of candidates.sort())if(fs.existsSync(path.join(WORK,relative)))copy(relative,WORK,OUTPUT);
  optimizePublishedCss();
  for(const required of REQUIRED)assert(fs.existsSync(path.join(OUTPUT,required)),'missing output '+required);
}
function manifest(){
  const files=[];
  const visit=(folder,prefix='')=>{
    for(const entry of fs.readdirSync(folder,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name))){
      const relative=prefix?prefix+'/'+entry.name:entry.name,absolute=path.join(folder,entry.name);
      if(entry.isDirectory())visit(absolute,relative);
      else if(entry.isFile()){const data=fs.readFileSync(absolute);files.push({path:relative,bytes:data.length,sha256:hash(data)});}
    }
  };
  visit(OUTPUT);
  const stable=files.filter(file=>!VARIABLE_OUTPUTS.includes(file.path));
  return {schema:'rak-isolated-canonical-build-v1',sourceCommit:run('git',['rev-parse','HEAD']).trim(),
    release:RELEASE,buildId:BUILD_ID,technicalVersion:TECHNICAL_VERSION,variableOutputs:[...VARIABLE_OUTPUTS],files,
    stableDigest:hash(Buffer.from(JSON.stringify(stable)))};
}
function compare(first,second){
  assert(first.sourceCommit===second.sourceCommit,'commit changed between builds');
  assert(first.stableDigest===second.stableDigest,'repeat build differs outside declared variable outputs');
  const a=new Map(first.files.map(file=>[file.path,file.sha256])),b=new Map(second.files.map(file=>[file.path,file.sha256]));
  const differences=[...new Set([...a.keys(),...b.keys()])].filter(file=>a.get(file)!==b.get(file));
  assert(differences.every(file=>VARIABLE_OUTPUTS.includes(file)),'undeclared variable output: '+differences.join(', '));
  return differences;
}
export function build(){
  fs.mkdirSync(STATE,{recursive:true});
  validateSourceTree('before build');
  const beforeFingerprint=sourceFingerprint();
  prepareWork();prepareBackup();prepareVendor();
  run(process.execPath,[path.join(ROOT,'tools/build-transparent-pwa-icons.mjs'),WORK],{cwd:ROOT,stdio:'inherit'});
  const env={...process.env,GIT_DIR:path.join(ROOT,'.git'),GIT_WORK_TREE:WORK};
  if(process.platform==='win32')run(process.execPath,['tools/portable-check.mjs'],{cwd:WORK,env,stdio:'inherit'});
  else run('npm',['run','check'],{cwd:WORK,env,stdio:'inherit'});
  publish();
  validateSourceTree('after build');
  assert(sourceFingerprint()===beforeFingerprint,'build modified tracked source bytes');
  const result=manifest(),lastPath=path.join(STATE,'last.json');
  if(fs.existsSync(lastPath)){
    const previous=JSON.parse(fs.readFileSync(lastPath,'utf8'));
    if(previous.sourceCommit===result.sourceCommit){
      const differences=compare(previous,result);
      fs.writeFileSync(path.join(STATE,'verified.json'),JSON.stringify({...result,repeatBuild:true,firstStableDigest:previous.stableDigest,differences},null,2)+'\n');
      console.log('[canonical-build] VERIFIED second clean pass; declared variable differences: '+(differences.join(', ')||'none'));
    }
  }
  fs.writeFileSync(lastPath,JSON.stringify(result,null,2)+'\n');
  console.log('[canonical-build] PASS '+result.files.length+' files; stable digest '+result.stableDigest+'; source unchanged');
  return result;
}
export function verifyRepeat(){
  fs.rmSync(path.join(STATE,'last.json'),{force:true});fs.rmSync(path.join(STATE,'verified.json'),{force:true});
  build();build();assert(fs.existsSync(path.join(STATE,'verified.json')),'repeat proof was not written');
}
const mode=process.argv[2]||'build';
if(path.resolve(process.argv[1]||'')===fileURLToPath(import.meta.url)){
  if(mode==='build')build();else if(mode==='verify-repeat')verifyRepeat();else throw Error('[canonical-build] expected build or verify-repeat');
}

