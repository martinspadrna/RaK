import RELEASE_METADATA from '../rak-release-metadata.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=fileURLToPath(new URL('..',import.meta.url));
const read=filename=>fs.readFileSync(path.join(root,filename),'utf8').replace(/\r\n?/g,'\n');

test('authenticated Home hydration and live sync still start before background audits',()=>{
  const src=read('app.js');
  const ready=src.indexOf('window.__rakBootV2StartupReady = true;');
  const sync=src.indexOf('const startSync = () => ensureFeature(\'sync\')',ready);
  const audit=src.indexOf('const runIdleAudits = () =>',sync);
  const scheduled=src.indexOf('setTimeout(() => {',audit);
  assert(ready>0&&sync>ready&&audit>sync&&scheduled>audit);
  const region=src.slice(audit,scheduled+300);
  assert(region.includes('12000'),'diagnostics must not compete with the initial 12-second sync window');
  assert(region.includes('requestIdleCallback(runIdleAudits, { timeout: 5000 })'));
  assert(region.includes('else runIdleAudits()'));
  assert(src.includes('loadFiles(idleFoundationFiles).then(() => Promise.all(idleAuditFiles.map(loadScript)))'));
  assert(src.includes('window.__rakIdleAuditsReady = true'));
  assert(src.includes('await ensureFeature(\'rotation\')'),'Rotation must still hydrate locally before startupReady');
  assert(src.includes('if (typeof requestIdleCallback === \'function\') requestIdleCallback(startSync, { timeout: 1200 })'));
});

test('unused automatic stylesheet slot scan is removed without deferring established parser CSS',()=>{
  const app=read('app.js'),html=read('index.html');
  assert(!app.includes('warmPostReadyStyles'),'no idle CSS scan for zero current slots');
  assert(!html.includes('data-rak-post-ready-style='));
  for(const href of ['styles-dashboard-fit.css','styles-dashboard-polish.css','styles-bottom-nav-runtime.css','styles-settings-runtime.css','styles-admin-polish.css']){
    assert(html.includes('rel="stylesheet" href="'+href+'"'),'existing CSS order/appearance must remain intact: '+href);
  }
  assert(app.includes('function loadFeatureStyles(styles)'),'CSS intent/on-demand API remains available');
});

test('offline PWA keeps critical app caches and defers optional diagnostic files intact',()=>{
  const sw=read('sw.js'),app=read('app.js');
  assert(sw.includes("'./app.js?v="+RELEASE_METADATA.displayVersion+"'"),'offline app startup cache missing');
  assert(sw.includes("'./rotace.js?v="+RELEASE_METADATA.displayVersion+"'"),'offline Rotation cache missing');
  for(const f of ['rak-audit-baseline.js','rak-runtime-health.js','app-health-audits.js','app-postload-audits.js']){
    assert(app.includes('"'+f+'"'),'optional diagnostic module no longer reachable '+f);
  }
  const metadata=read('rak-release-metadata.js');
  const pkg=JSON.parse(read('package.json'));
  assert.equal(pkg.version,RELEASE_METADATA.displayVersion);
  assert(metadata.includes("displayVersion: '"+RELEASE_METADATA.displayVersion+"'"));
  assert(read('tools/performance-parity-17069.json').includes('"version": "'+RELEASE_METADATA.displayVersion+'"'));
  const config=read('supabase-config.js');
  if(process.env.RAK_BUILD_TARGET==='production'){
    assert(config.includes('bkqamcbkiwumsvelahxr'),'production must use only the production database');
    assert(!config.includes('cgshssdjgzzuprlwnabl'),'production must not contain the TEST database');
  }else{
    assert(config.includes('cgshssdjgzzuprlwnabl'),'TEST must use its isolated database');
    assert(!config.includes('bkqamcbkiwumsvelahxr'),'TEST must not contain the production database');
  }
});
