#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {spawn} from 'node:child_process';

const ROOT=process.cwd();
const chrome=process.env.CHROME_BIN||['google-chrome','google-chrome-stable','chromium','chromium-browser'].map(name=>'/usr/bin/'+name).find(name=>fs.existsSync(name));
assert(chrome,'[ui-parity] Chromium is required');
assert.equal(typeof WebSocket,'function','[ui-parity] Node WebSocket client is required');
const manifest=JSON.parse(fs.readFileSync(path.join(ROOT,'tools/ui-parity-17069.json'),'utf8'));
const source=fs.readFileSync(path.join(ROOT,'index.html'),'utf8');
const bodyMatch=source.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
assert(bodyMatch,'[ui-parity] index body missing');
const localCss=[...source.matchAll(/<link\b[^>]*rel=["']stylesheet["'][^>]*href=["']([^"']+\.css(?:\?[^"']*)?)["'][^>]*>/gi)]
  .map(m=>m[1].split('?')[0]).filter(href=>!/^https?:/i.test(href)).filter((href,index,array)=>array.indexOf(href)===index)
  .map(href=>{const file=path.join(ROOT,href);assert(fs.existsSync(file),'[ui-parity] missing stylesheet '+href);return fs.readFileSync(file,'utf8')}).join('\n');
const inlineCss=[...source.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map(m=>m[1]).join('\n');
const body=bodyMatch[1].replace(/<script\b[\s\S]*?<\/script>/gi,'').replace(/<iframe\b[\s\S]*?<\/iframe>/gi,'');
const html='<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+inlineCss+'\n'+localCss+'</style></head><body>'+body+'</body></html>';

const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function freePort(){
  return await new Promise((resolve,reject)=>{const server=net.createServer();server.unref();server.on('error',reject);server.listen(0,'127.0.0.1',()=>{const address=server.address();const port=address&&typeof address==='object'?address.port:0;server.close(err=>err?reject(err):resolve(port));});});
}
async function targetFor(port){
  let lastErr=null;
  for(let i=0;i<100;i++){
    try{
      const res=await fetch('http://127.0.0.1:'+port+'/json/list');
      if(res.ok){const list=await res.json();const target=list.find(x=>x.type==='page'&&String(x.url||'').startsWith('file:'))||list.find(x=>x.type==='page');if(target&&target.webSocketDebuggerUrl)return target;}
    }catch(err){lastErr=err;}
    await sleep(100);
  }
  throw new Error('[ui-parity] DevTools target unavailable '+String(lastErr||''));
}
async function openCdp(url){
  const ws=new WebSocket(url);
  await new Promise((resolve,reject)=>{ws.addEventListener('open',resolve,{once:true});ws.addEventListener('error',reject,{once:true});});
  let seq=0;const pending=new Map();
  ws.addEventListener('message',event=>{let msg;try{msg=JSON.parse(String(event.data));}catch{return;}if(!msg.id||!pending.has(msg.id))return;const p=pending.get(msg.id);pending.delete(msg.id);if(msg.error)p.reject(new Error('[ui-parity] CDP '+JSON.stringify(msg.error)));else p.resolve(msg.result||{});});
  return {
    send(method,params={}){return new Promise((resolve,reject)=>{const id=++seq;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}));});},
    shutdown(){try{ws.send(JSON.stringify({id:++seq,method:'Browser.close'}));}catch{}},
    close(){try{ws.close();}catch{}}
  };
}
async function waitReady(cdp){
  for(let i=0;i<50;i++){const r=await cdp.send('Runtime.evaluate',{expression:'document.readyState',returnByValue:true});if(r.result&&r.result.value==='complete')return;await sleep(100);}
  throw new Error('[ui-parity] page did not reach readyState complete');
}
function measurementExpression(){
  const spec=JSON.stringify({pages:manifest.criticalPages.map(p=>p.id)});
  return "(()=>{const spec="+spec+";const rect=e=>e.getBoundingClientRect();const css=e=>getComputedStyle(e);const allPages=[...document.querySelectorAll('.page')];const pageResults=[];for(const id of spec.pages){for(const p of allPages)p.classList.remove('active');const root=document.getElementById(id);if(root)root.classList.add('active');scrollTo(0,0);const r=root?rect(root):null;pageResults.push({id,exists:!!root,display:root?css(root).display:'missing',left:r?r.left:null,right:r?r.right:null,width:r?r.width:null,scrollWidth:document.documentElement.scrollWidth});}const nav=[...document.querySelectorAll('.bottomNavBtn')].map(btn=>{const r=rect(btn);return {page:btn.dataset.page||'',action:btn.dataset.action||'',display:css(btn).display,width:r.width,height:r.height};});const navRoot=document.querySelector('.bottomNav');const nr=navRoot?rect(navRoot):null;return {viewport:{width:innerWidth,height:innerHeight},pages:pageResults,nav,navRoot:nr?{left:nr.left,right:nr.right,width:nr.width,display:css(navRoot).display}:null,docWidth:document.documentElement.scrollWidth};})()";
}

const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'rak-ui-parity-cdp-'));
let proc=null;let cdp=null;let debugPort=0;let stderr='';
try{
  const file=path.join(tmp,'index.html');fs.writeFileSync(file,html,'utf8');
  const port=await freePort();debugPort=port;
  const profile=path.join(tmp,'profile');
  proc=spawn(chrome,['--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--disable-background-networking','--allow-file-access-from-files','--remote-debugging-address=127.0.0.1','--remote-debugging-port='+port,'--user-data-dir='+profile,'--no-first-run','--no-default-browser-check',pathToFileURL(file).href],{stdio:['ignore','ignore','pipe']});
  proc.stderr.on('data',chunk=>{stderr=(stderr+String(chunk)).slice(-5000);});
  const target=await targetFor(port);
  cdp=await openCdp(target.webSocketDebuggerUrl);
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  for(const viewport of manifest.viewports){
    await cdp.send('Emulation.setDeviceMetricsOverride',{width:viewport.width,height:viewport.height,deviceScaleFactor:3,mobile:true,screenWidth:viewport.width,screenHeight:viewport.height,positionX:0,positionY:0,screenOrientation:{type:'portraitPrimary',angle:0}});
    await cdp.send('Page.reload',{ignoreCache:true});
    await waitReady(cdp);
    await sleep(150);
    const evaluated=await cdp.send('Runtime.evaluate',{expression:measurementExpression(),returnByValue:true});
    const data=evaluated.result&&evaluated.result.value;
    assert(data,'[ui-parity] no evaluation result');
    assert(data.viewport.width===viewport.width,'[ui-parity] emulated viewport width mismatch '+JSON.stringify({wanted:viewport.width,actual:data.viewport.width}));
    assert(data.viewport.height===viewport.height,'[ui-parity] emulated viewport height mismatch '+JSON.stringify({wanted:viewport.height,actual:data.viewport.height}));
    const limit=manifest.invariants.maxHorizontalOverflowPx;
    assert.equal(data.pages.length,manifest.criticalPages.length);
    for(const page of data.pages){
      assert(page.exists,'[ui-parity] page missing '+page.id);
      assert(page.display!=='none','[ui-parity] page hidden after activation '+page.id);
      assert(page.width>0,'[ui-parity] zero-width page '+page.id);
      assert(page.left>=-limit,'[ui-parity] page escapes left '+JSON.stringify(page));
      assert(page.right<=data.viewport.width+limit,'[ui-parity] page escapes right '+JSON.stringify(page));
      assert(page.scrollWidth<=data.viewport.width+limit,'[ui-parity] horizontal overflow on '+page.id+' '+JSON.stringify(page));
    }
    assert.deepEqual(data.nav.map(x=>({page:x.page,action:x.action})),manifest.bottomNav);
    assert(data.nav.every(x=>x.display!=='none'&&x.height>=manifest.invariants.minBottomNavButtonHeightPx),'[ui-parity] bottom-nav target hidden/too short '+JSON.stringify(data.nav));
    assert(data.navRoot&&data.navRoot.display!=='none','[ui-parity] bottom nav hidden');
    assert(data.docWidth<=data.viewport.width+limit,'[ui-parity] document horizontal overflow '+JSON.stringify(data));
    process.stdout.write('[ui-parity] OK '+viewport.width+'x'+viewport.height+' '+JSON.stringify(data)+'\n');
  }
  // 2.0.64: verify the approved visual structure with synthetic, non-personal
  // populated card markup. No network or real account access.
  for(const viewport of [{width:320,height:568},{width:390,height:844},{width:430,height:932}]){
    await cdp.send('Emulation.setDeviceMetricsOverride',{...viewport,deviceScaleFactor:1,mobile:true,screenWidth:viewport.width,screenHeight:viewport.height});
    await cdp.send('Page.reload',{ignoreCache:true});await waitReady(cdp);
    const checked=await cdp.send('Runtime.evaluate',{returnByValue:true,expression:`(()=>{
      const home=document.getElementById('home'),hero=document.getElementById('dashHero');
      document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p===home));
      document.documentElement.dataset.rakTheme='obsidian';
      document.documentElement.dataset.rakBackground='obsidian';
      hero.classList.add('dashboardHeroCard--personal');
      hero.innerHTML='<div class="dashboardPersonalHero"><div class="dashboardPersonalGreeting">Ahoj, pracovníku</div><div class="dashboardPersonalStatus">Právě v práci · Ranní</div><div class="dashboardPersonalTitle">Dnes jsi na <span class="dashboardMachine">TPKW01.</span></div><div class="dashboardPersonalTask"><span>Nezapomeň</span><b>Kontrola stroje</b></div><div class="dashboardPersonalTiming">Končí za 3 h 24 min</div><div class="dashboardPersonalBar"><span style="--fill:72%"></span><b>72 %</b></div></div>';
      const cards=[...home.querySelectorAll('.dashboardGrid > .dashboardCard')];
      const labels=['Kalendář','Zbývá','Kantýna','Jídelna','Jídelní lístek','Eportal','Výplata','Dovolená'];
      cards.forEach((card,i)=>{card.innerHTML='<div class="dashboardTop"><div class="dashboardHead"><div class="dashboardLabelRow"><span class="dashboardIcon dashboardIconInline"></span><div class="dashboardLabel">'+labels[i]+'</div></div></div></div><div class="dashboardValue">'+(['28. 12.','3 h 24 min','Zavřeno','Do 18:00','Otevřít','Otevřít','10. 1.','52 dní'][i])+'</div><div class="dashboardMeta">Další: Zítra 10:30–13:00</div>';});
      const rect=e=>{const r=e.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height};};
      const nav=document.querySelector('nav.bottomNav'),active=nav.querySelector('.bottomNavBtn.active');
      const homeRect=rect(home),heroRect=rect(hero),cardRects=cards.map(rect);
      const overlaps=cardRects.some((a,i)=>cardRects.slice(i+1).some(b=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1));
      const data={count:cards.length,homeRect,heroRect,cardRects,overlaps,docWidth:document.documentElement.scrollWidth,
        logo:getComputedStyle(home.querySelector('.dashboardAppTitle'),'::before').backgroundImage,
        machineFont:parseFloat(getComputedStyle(hero.querySelector('.dashboardMachine')).fontSize),
        activeBG:getComputedStyle(active).backgroundColor,activeLabel:getComputedStyle(active.querySelector('.bottomNavLabel')).visibility,
        iconsOnRight:cards.every(c=>rect(c.querySelector('.dashboardIcon')).left>=rect(c.querySelector('.dashboardLabel')).left),
        reachable:cards.every(c=>rect(c).bottom<=Math.max(document.documentElement.scrollHeight,document.body.scrollHeight)+1)};
      return data;
    })()`});
    assert(!checked.exceptionDetails,'[modern Home] fixture failed '+JSON.stringify(checked.exceptionDetails));
    const a=checked.result.value;
    assert.equal(a.count,8);
    assert(a.logo.includes('rak-login-crab.png')&&a.machineFont>=25,'[modern Home] brand/shift hierarchy '+JSON.stringify(a));
    assert(!a.overlaps&&a.iconsOnRight&&a.reachable&&a.docWidth<=viewport.width+1,'[modern Home] card layout '+JSON.stringify({viewport,a}));
    assert(a.cardRects.every(r=>r.left>=-1&&r.right<=viewport.width+1&&r.top>=a.heroRect.bottom-1),'[modern Home] card bounds '+JSON.stringify({viewport,a}));
    assert(a.activeBG!=='rgba(0, 0, 0, 0)'&&a.activeLabel==='visible','[modern Home] active nav '+JSON.stringify(a));
    process.stdout.write('[modern Home] OK '+viewport.width+'x'+viewport.height+'\n');
  }


  // 2.0.65: switch every real appearance on the populated modern Home using
  // the production appearance renderer. No persistence or account/network access.
  const appearanceSource=fs.readFileSync(path.join(ROOT,'appearance-theme.js'),'utf8');
  const installedAppearance=await cdp.send('Runtime.evaluate',{expression:'const APP_KEY="rak-theme-test";\n'+appearanceSource+'\n;true;',returnByValue:true});
  assert(!installedAppearance.exceptionDetails,'[modern themes] real renderer failed '+JSON.stringify(installedAppearance.exceptionDetails));
  const themes=await cdp.send('Runtime.evaluate',{returnByValue:true,expression:`(()=>{
    const root=document.documentElement,home=document.getElementById('home'),hero=document.getElementById('dashHero');
    const card=home.querySelector('.dashboardGrid > .dashboardCard'),nav=document.querySelector('nav.bottomNav'),active=nav.querySelector('.bottomNavBtn.active'),calc=document.querySelector('#kalkulacky .calcTile');
    const probe=document.createElement('span');document.body.appendChild(probe);
    const color=(value)=>{probe.style.color=value;return getComputedStyle(probe).color;};
    const css=e=>getComputedStyle(e);
    const backgroundImage=(value)=>{probe.style.backgroundImage=value;return css(probe).backgroundImage;};
    const read=(name)=>css(root).getPropertyValue(name).trim();
    const results=[];
    const defs=window.RAK_APPEARANCE_DEFS;
    for(const theme of [...defs,defs[0]]){
      const applied=window.applyAppearancePreference(theme.id,false,{skipProfile:true,skipRemote:true});
      const actual={id:theme.id,applied,theme:root.dataset.rakTheme,background:root.dataset.rakBackground,
        backgroundVars:Object.entries(theme.bgVars).every(([k,v])=>read(k)===v),
        paletteVars:Object.entries(theme.themeVars).every(([k,v])=>read(k)===v),
        appBackground:getComputedStyle(document.body,'::before').backgroundImage,expectedBackground:backgroundImage(theme.bgVars['--rakAppBackground']),rootBackground:css(root).backgroundColor,expectedRoot:color(theme.bgVars['--rakBgBase']),hero:css(hero).backgroundImage,card:css(card).backgroundColor,icon:css(card.querySelector('.dashboardIcon')).backgroundColor,
        text:css(card.querySelector('.dashboardValue')).color,expectedText:color(theme.themeVars['--text']),
        nav:css(nav).backgroundColor,active:css(active).backgroundColor,expectedAccent:color(theme.themeVars['--rakThemeAccentStrong']),
        activeLabel:css(active.querySelector('.bottomNavLabel')).color,expectedOnAccent:color(theme.bgVars['--rakBgBase']),
        machine:css(hero.querySelector('.dashboardMachine')).color,cardRadius:css(card).borderRadius};
      document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id==='kalkulacky'));
      actual.calc=css(calc).backgroundColor;
      document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p===home));
      results.push(actual);
    }
    probe.remove();
    return {results,count:defs.length};
  })()`});
  assert(!themes.exceptionDetails,'[modern themes] switch failed '+JSON.stringify(themes.exceptionDetails));
  const {results:themeResults,count:themeCount}=themes.result.value;
  assert(themeCount>=10,'[modern themes] appearance choices missing');
  for(const a of themeResults){
    assert(a.id===a.applied&&a.id===a.theme&&a.id===a.background&&a.backgroundVars&&a.paletteVars&&a.rootBackground===a.expectedRoot&&a.appBackground===a.expectedBackground,'[modern themes] selected palette/background overridden '+JSON.stringify(a));
    assert(a.text===a.expectedText&&a.active===a.expectedAccent&&a.machine===a.expectedAccent&&a.activeLabel===a.expectedOnAccent,'[modern themes] foreground/accent mismatch '+JSON.stringify(a));
    assert(a.hero!=='none'&&a.cardRadius==='15px','[modern themes] modern geometry missing '+JSON.stringify(a));
    process.stdout.write('[modern themes] OK '+a.id+'\n');
  }
  for(const k of ['appBackground','hero','card','icon','nav','calc']){
    assert.equal(new Set(themeResults.slice(0,themeCount).map(a=>a[k])).size,themeCount,'[modern themes] unchanged '+k+' '+JSON.stringify(themeResults.map(a=>[a.id,a[k]])));
    assert.equal(themeResults[0][k],themeResults[themeCount][k],'[modern themes] switching back failed '+k);
  }

  // P8.1: exercise the unchanged shell plus real login renderer at narrow,
  // tablet and desktop sizes. The synthetic login lookup never reaches a server.
  const loginSource=fs.readFileSync(path.join(ROOT,'rak-login-splash.js'),'utf8');
  for(const viewport of [{width:320,height:568},{width:360,height:800},{width:390,height:844},{width:768,height:1024},{width:1366,height:768},{width:667,height:375}]){
    await cdp.send('Emulation.setDeviceMetricsOverride',{width:viewport.width,height:viewport.height,deviceScaleFactor:1,mobile:viewport.width<768,screenWidth:viewport.width,screenHeight:viewport.height});
    await cdp.send('Page.reload',{ignoreCache:true});
    await waitReady(cdp);
    const shell=await cdp.send('Runtime.evaluate',{expression:measurementExpression(),returnByValue:true});
    const layout=shell.result.value;
    assert.equal(layout.viewport.width,viewport.width);
    for(const page of layout.pages){
      assert(page.exists&&page.display!=='none'&&page.width>0,'[P8 shell] missing '+page.id);
      assert(page.left>=-1&&page.right<=viewport.width+1&&page.scrollWidth<=viewport.width+1,'[P8 shell] overflow '+JSON.stringify({viewport,page}));
    }
    const installed=await cdp.send('Runtime.evaluate',{expression:loginSource+'\n;window.installRakLoginSplash();',returnByValue:false});
    assert(!installed.exceptionDetails,'[P8 login] renderer failed '+JSON.stringify(installed.exceptionDetails));
    await cdp.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
    const checked=await cdp.send('Runtime.evaluate',{expression:`(async()=>{
      const overlay=document.getElementById('rakUserLoginOverlay'),scroll=overlay.querySelector('.rakSplashScroll'),input=document.getElementById('rakUserLoginAccountNumber'),button=document.getElementById('rakUserLoginSubmit'),status=document.getElementById('rakUserLoginStatus'),foot=overlay.querySelector('.rakSplashFoot'),hint=overlay.querySelector('.rakSplashHint');
      const get=(e,p)=>getComputedStyle(e,p), rect=e=>{const r=e.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height}};
      const rgba=s=>s.match(/[\\d.]+/g).map(Number);
      const luminance=rgb=>rgb.slice(0,3).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);
      // Conservative upper-bound teal for this dark glass panel.
      const contrast=s=>{const c=rgba(s),bg=[31,69,66],a=c[3]??1,fg=bg.map((v,i)=>c[i]*a+v*(1-a));return (luminance(fg)+.05)/(luminance(bg)+.05)};
      let lookups=0;window.rakUserProfileLookup=async()=>{lookups++;return {ok:false,reason:'ambiguous'}};
      input.value='123';button.click();
      const incomplete=status.textContent;
      const before=lookups;input.value='0000';button.click();
      await new Promise(resolve=>setTimeout(resolve,30));
      // Verify that a real multi-line error is not hidden underneath the button.
      status.textContent='Číslo není jednoznačné. Obrať se na správce. Ověření se nepodařilo. Zkus to znovu.';
      button.scrollIntoView({block:'end'});
      const statusRect=rect(status),buttonRect=rect(button),panelRect=rect(overlay.querySelector('.rakSplashPanel'));
      return {placeholderContrast:contrast(get(input,'::placeholder').color),footContrast:contrast(get(foot).color),hintContrast:contrast(get(hint).color),footSize:parseFloat(get(foot).fontSize),statusSize:parseFloat(get(status).fontSize),incomplete,before,lookups,statusRect,buttonRect,panelRect,scrollHeight:status.scrollHeight,overlayWidth:scroll.clientWidth,overlayScrollWidth:scroll.scrollWidth,overlayHeight:scroll.clientHeight,overlayScrollHeight:scroll.scrollHeight,overlayOverflow:get(scroll).overflowY,outerOverflow:get(overlay).overflowY};
    })()`,awaitPromise:true,returnByValue:true});
    assert(!checked.exceptionDetails,'[P8 login] fixture failed '+JSON.stringify(checked.exceptionDetails));
    const a=checked.result.value;
    assert(a.placeholderContrast>=4.5&&a.footContrast>=4.5&&a.hintContrast>=4.5,'[P8 login] insufficient design contrast '+JSON.stringify(a));
    assert(a.footSize>=12&&a.statusSize>=13,'[P8 login] tiny text '+JSON.stringify(a));
    assert(a.incomplete==='Zadej 4 číslice.'&&a.before===0&&a.lookups===1,'[P8 login] input validation/lookup regression');
    assert(a.statusRect.height>=a.scrollHeight-1&&a.statusRect.bottom<=a.buttonRect.top+1,'[P8 login] error overlaps submit '+JSON.stringify(a));
    assert(a.panelRect.left>=-1&&a.panelRect.right<=viewport.width+1&&a.buttonRect.height>=44&&a.buttonRect.bottom<=viewport.height+1,'[P8 login] submit not reachable '+JSON.stringify(a));
    assert.equal(a.overlayOverflow,'auto','[P8 login] actual content must scroll vertically');
    assert.equal(a.outerOverflow,'hidden','[P8 login] decorative outer layers must not extend scroll');
    assert(a.overlayScrollWidth<=a.overlayWidth+1,'[P8 login] horizontal scroll content '+JSON.stringify(a));
    if(viewport.width===1366)assert(a.overlayScrollHeight<=a.overlayHeight+1,'[P8 login] unnecessary desktop scrollbar '+JSON.stringify(a));
    process.stdout.write('[P8 UI] OK '+viewport.width+'x'+viewport.height+' '+JSON.stringify(a)+'\n');
  }

  // P8.2: previously unreachable calculator div actions use the existing
  // delegated keyboard handler with a real focus target; callbacks are synthetic.
  await cdp.send('Emulation.setDeviceMetricsOverride',{width:1366,height:768,deviceScaleFactor:1,mobile:false});
  await cdp.send('Page.reload',{ignoreCache:true});
  await waitReady(cdp);
  const actionsSource=fs.readFileSync(path.join(ROOT,'app-actions.js'),'utf8');
  const bound=await cdp.send('Runtime.evaluate',{expression:actionsSource+'\n;installDelegatedAppActions();',returnByValue:false});
  assert(!bound.exceptionDetails,'[P8 keyboard] action binding failed');
  const k=await cdp.send('Runtime.evaluate',{expression:`(()=>{
    const targets=[...document.querySelectorAll('#kalkulacky .calcTile[data-action],#soustruhy .bbtn[data-action],#brusy .bbtn[data-action]')];
    const calls=[];
    window.showPage=p=>calls.push('page:'+p);window.setMachine=m=>calls.push('machine:'+m);
    const activate=id=>{document.querySelectorAll('.page').forEach(e=>e.classList.toggle('active',e.id===id));};
    const press=(e,key)=>{e.focus();const focused=document.activeElement===e;const accepted=e.dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true,cancelable:true}));return {focused,prevented:!accepted};};
    activate('kalkulacky');const tile=targets[0],t=press(tile,'Enter');const outline=getComputedStyle(tile).outlineStyle;
    activate('brusy');const machine=document.querySelector('#brusy [data-machine="TBKR07"]'),m=press(machine,' ');
    return {count:targets.length,allFocusable:targets.every(e=>e.tabIndex===0&&e.getAttribute('role')==='button'),calls,t,m,outline};
  })()`,returnByValue:true});
  assert(!k.exceptionDetails,'[P8 keyboard] fixture error '+JSON.stringify(k.exceptionDetails));
  const result=k.result.value;
  assert.equal(result.count,26);
  assert(result.allFocusable&&result.t.focused&&result.m.focused&&result.t.prevented&&result.m.prevented,'[P8 keyboard] inaccessible action '+JSON.stringify(result));
  assert.deepEqual(result.calls,['page:soustruhy','machine:TBKR07']);
  assert(result.outline!=='none','[P8 keyboard] keyboard focus must stay visible');
  process.stdout.write('[P8 keyboard] OK '+JSON.stringify(result)+'\n');

}catch(err){
  throw new Error(String(err&&err.message||err)+'\n'+stderr);
}finally{
  if(cdp){
    cdp.shutdown();
    for(let attempt=0;attempt<50;attempt++){
      try{await fetch('http://127.0.0.1:'+debugPort+'/json/version');await sleep(100);}
      catch{break;}
    }
    cdp.close();
  }
  if(proc&&proc.exitCode===null){
    proc.kill('SIGTERM');
    await Promise.race([
      new Promise(resolve=>proc.once('exit',resolve)),
      sleep(1200).then(()=>{if(proc.exitCode===null)proc.kill('SIGKILL');})
    ]);
  }
  let removed=false;
  for(let attempt=0;attempt<5&&!removed;attempt++){
    try{fs.rmSync(tmp,{recursive:true,force:true,maxRetries:3,retryDelay:100});removed=true;}
    catch(err){
      if(attempt===4){
        if(process.platform==='win32')process.stderr.write('[ui-parity] cleanup warning: '+String(err&&err.code||err)+' '+tmp+'\n');
        else throw err;
      }else await sleep(150);
    }
  }
}
