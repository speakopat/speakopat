const {spawn,execFileSync}=require('node:child_process'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
const {createServer}=require('../scripts/serve.cjs');
const base=fs.mkdtempSync(path.join(os.tmpdir(),'spk-smoke-')),server=createServer();
const delay=n=>new Promise(r=>setTimeout(r,n));let chrome,ws;
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const url='http://127.0.0.1:'+server.address().port;
 chrome=spawn(process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-extensions','--disable-background-mode','--disable-sync','--no-first-run','--remote-debugging-port=0','--user-data-dir='+base,'about:blank'],{windowsHide:true,stdio:'ignore'});
 let port;for(let i=0;i<100;i++){try{port=fs.readFileSync(path.join(base,'DevToolsActivePort'),'utf8').split('\n')[0];break;}catch{}await delay(200);}
 if(!port)throw Error('Chrome did not start');
 const pages=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();ws=new WebSocket(pages.find(p=>p.type==='page').webSocketDebuggerUrl);
 await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});let id=0;const pending=new Map(),errors=[];
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id);}};
 const send=(method,params={})=>new Promise(r=>{const n=++id;pending.set(n,r);ws.send(JSON.stringify({id:n,method,params}));});
 const evalJS=async expression=>{const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.result?.exceptionDetails)throw Error(r.result.exceptionDetails.exception?.description||r.result.exceptionDetails.text);return r.result?.result?.value;};
 await send('Runtime.enable');await send('Page.enable');await send('Network.enable');await send('Network.setBypassServiceWorker',{bypass:true});
 await send('Page.navigate',{url:url+'/#practice'});
 for(let i=0;i<100;i++){if(await evalJS("!!document.querySelector('#multi-practice')"))break;await delay(200);}
 const practice=await evalJS("(()=>{let c=document.querySelector('#multi-practice'),r=c?.getBoundingClientRect();return {visible:!!r&&r.width>0&&r.height>0,checks:c?.querySelectorAll('[data-mp-topic]').length,parent:c?.parentElement.id}})()");
 assert.ok(practice.visible&&practice.checks>0,JSON.stringify(practice));
 const nav=async h=>{await evalJS("location.hash="+JSON.stringify(h));await delay(400);};


 const verifyGrammarVerse=async()=>{
 await nav('game-studio');
 assert.ok(await evalJS("!!document.querySelector('#app a[href=\"#grammar-verse\"]')"));
 await nav('grammar-verse');
 for (const width of [360, 1200]) {
  await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});
  assert.ok(await evalJS("(() => {const box=document.querySelector('#verse').getBoundingClientRect();return box.left>=0&&box.right<=innerWidth+1})()"));
 }
 await send('Emulation.clearDeviceMetricsOverride');
 await evalJS("document.querySelector('[data-verse=boss]').click();document.querySelector('[data-setup] button').click()");
 assert.ok(await evalJS("document.querySelector('#verse h1').textContent==='Copper Sentinel'"));
 for(let i=0;i<4;i++){
  const roundData=await evalJS("(()=>({prompt:document.querySelector('#verse .verse-card h2')?.textContent, choices:[...document.querySelectorAll('.verse-option')].map(b=>b.textContent.slice(2).trim())}))()");
  if(!roundData.prompt)break;
  const verse=require('../www/grammar-verse-core.js');
  const answer=verse.questions([]).find(q=>q.prompt===roundData.prompt).answer;
  const correct=roundData.choices.indexOf(answer);
  await evalJS("document.querySelectorAll('.verse-option')["+correct+"].click();document.querySelector('[data-verse=next]').click()");
 }
 assert.ok(await evalJS("document.querySelector('#verse h1').textContent==='Rakip yenildi'"));
 await evalJS("document.querySelector('#verse nav a').click();document.querySelector('[data-verse=history]').click()");
 assert.ok(await evalJS("!!document.querySelector('#verse details')"));
 await evalJS("document.querySelector('#verse nav a').click();document.querySelector('[data-verse=online]').click()");
 await delay(400);
 assert.ok(await evalJS("document.querySelector('#verse h1').textContent.includes('Live Code')"));
 await nav('grammar-verse');
 assert.ok(await evalJS("!!document.querySelector('.verse-hero')"));
 assert.equal(await evalJS("Array.from(document.querySelectorAll('.verse-card a')).filter(link=>link.hash.startsWith('#grammar-verse-arcade/')).length"),7);
 await evalJS("document.querySelector('[data-verse=practice]').click();document.querySelector('[name=topic]').checked=true;document.querySelector('[data-setup] button').click()");
 assert.ok(await evalJS("document.querySelectorAll('.verse-option').length===4"));
 await nav('grammar-verse-live');
 await nav('grammar-verse');
 await evalJS("document.querySelector('[data-verse=bracket]').click();document.querySelector('[data-bracket] button').click()");
 assert.ok(await evalJS("document.querySelector('#verse').textContent.includes('Takım 7 / Takım 8')"));
 await evalJS("document.querySelector('[data-verse=match]').click()");
 assert.ok(await evalJS("document.querySelectorAll('.verse-option').length===4"));



 for(const mode of ['sprint','shots','clash','relay','story','reddertude','decks']){
  await nav('grammar-verse-arcade/'+mode);
  const ready="(()=>{const frame=document.querySelector('.verse-three-frame');const d=frame?.contentDocument;return !!(d?.querySelector('[data-v3-open]')&&d.querySelector('canvas'))})()";
  for(let i=0;i<70;i++){if(await evalJS(ready))break;await delay(200);}
  assert.ok(await evalJS(ready),mode+' loads the 3D view');
  const frameState=await evalJS(`(()=>{const f=document.querySelector('.verse-three-frame'),w=f.contentWindow,d=f.contentDocument;
    const nativeWebgl=Array.from(d.querySelectorAll('canvas')).some(c=>{try{const gl=c.getContext('webgl2');return gl&&!gl.isContextLost()&&gl.drawingBufferWidth>0}catch{return false}});
    return {mode:w.V3_MODE,game:f.getAttribute('src'),nativeWebgl,full:!!document.querySelector('[data-verse-full]')};
  })()`);
  assert.deepEqual(frameState,{mode,game:'grammar-verse-3d/'+mode+'.html',nativeWebgl:true,full:true});
  const hrefs=await evalJS("Array.from(document.querySelectorAll('.verse-room-links a')).map(a=>a.hash)");
  assert.deepEqual(hrefs,['#grammar-verse-play/'+mode+'/host','#grammar-verse-play/'+mode+'/join']);
  if(mode==='sprint'){
   const playing="(()=>{const d=document.querySelector('iframe.verse-three-frame').contentDocument;return d.querySelector('#play').getClientRects().length>0})()";
   for(let i=0;i<50;i++){if(await evalJS(playing))break;await delay(150);}
   await evalJS("document.querySelector('iframe.verse-three-frame').contentDocument.querySelector('#play').click()");
   const hud="(()=>{const d=document.querySelector('iframe.verse-three-frame').contentDocument;return !d.querySelector('#hud').hidden})()";
   for(let i=0;i<50;i++){if(await evalJS(hud))break;await delay(150);}
   assert.ok(await evalJS(hud),'Syntax Sprint connects to the native run');

   const checkpoint="(()=>{const frame=document.querySelector('iframe.verse-three-frame'),d=frame.contentDocument;return !d.querySelector('#v3-lesson').hidden&&d.querySelector('#v3-lesson').dataset.automatic==='true'})()";
   for(let i=0;i<70;i++){
    if(await evalJS(checkpoint))break;
    await evalJS("(()=>{const w=document.querySelector('iframe.verse-three-frame').contentWindow;w.dispatchEvent(new w.KeyboardEvent('keydown',{key:'ArrowUp',code:'ArrowUp',bubbles:true}));w.dispatchEvent(new w.KeyboardEvent('keyup',{key:'ArrowUp',code:'ArrowUp',bubbles:true}))})()");
    await delay(125);
   }
   assert.ok(await evalJS(checkpoint),'A question appears without touching a question button');
   const distance="document.querySelector('iframe.verse-three-frame').contentWindow.V3.runDistance()";
   const stopped=await evalJS(distance);
   await delay(450);
   assert.equal(await evalJS(distance),stopped,'The native run stops while the question is displayed');
   await evalJS("document.querySelector('iframe.verse-three-frame').contentDocument.querySelector('[data-v3-answer=\"2\"]').click()");
   for(let i=0;i<40;i++){if(await evalJS(distance)>stopped)break;await delay(120);}
   assert.ok(await evalJS(distance)>stopped,'The same run resumes after the question');
   if(process.env.SPK_VERSE_SCREENSHOT){
    await send('Emulation.setDeviceMetricsOverride',{width:1200,height:880,deviceScaleFactor:1,mobile:false});
    await evalJS("document.querySelector('iframe.verse-three-frame').scrollIntoView({block:'start'})");
    await delay(450);
    const screenshot=await send('Page.captureScreenshot',{format:'png'});
    fs.writeFileSync(process.env.SPK_VERSE_SCREENSHOT,Buffer.from(screenshot.result.data,'base64'));
   }
  }
 }
 await nav('grammar-verse-play/reddertude/join');
 assert.ok(await evalJS("document.querySelector('.verse-three-frame').getAttribute('src')==='grammar-verse-3d/reddertude.html?intent=join'"));
 };
 if(process.argv.includes('--verse-only')){
  await verifyGrammarVerse();
  assert.deepEqual(errors,[]);
  await send('Network.setBypassServiceWorker',{bypass:false});
  const installation=await evalJS("(async()=>{const response=await navigator.serviceWorker.register('sw.js');return Promise.race([navigator.serviceWorker.ready.then(()=>({ready:true})),new Promise(resolve=>setTimeout(async()=>resolve({installing:response.installing?.state,waiting:response.waiting?.state,active:response.active?.state,caches:await caches.keys()}),20000))])})()");
  assert.ok(installation.ready,'offline service worker available '+JSON.stringify(installation));
  await send('Network.setBypassServiceWorker',{bypass:false});
  await send('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0});
  await send('Page.navigate',{url:url+'/?offline-test=1#grammar-verse'});
  let offlineReady=false;
  for(let i=0;i<50;i++){if(await evalJS("!!document.querySelector('[data-verse=practice]')")){offlineReady=true;break;}await delay(200);}
  assert.ok(offlineReady,'Grammar Verse hub loads offline');
  await evalJS("document.querySelector('[data-verse=practice]').click();document.querySelector('[data-setup] button').click()");
  assert.ok(await evalJS("document.querySelectorAll('.verse-option').length===4"),'Practice Arena starts offline');
  console.log('Grammar Verse browser and offline smoke passed');
  return;
 }
 // Header stays within the viewport on desktop and mobile.
 for(const width of [1900, 900, 720, 375, 320]){
  await send('Emulation.setDeviceMetricsOverride',{width,height:850,deviceScaleFactor:1,mobile:false});
  const layout=await evalJS(`(()=>{let t=document.querySelector('#tabs'),r=t.getBoundingClientRect(),items=[...t.children].filter(x=>x.getClientRects().length&&getComputedStyle(x).display!=='none');return {left:r.left,right:r.right,width:innerWidth,items:items.map(x=>{let q=x.getBoundingClientRect();return [q.left,q.right]})}})()`);
  assert.ok(layout.left>=-1&&layout.right<=layout.width+1&&layout.items.every(([a,b])=>a>=-1&&b<=layout.width+1),'navigation width '+width+' '+JSON.stringify(layout));
 }
 await evalJS("document.querySelector('.nav-more').open=true");
 assert.ok(await evalJS("!![...document.querySelectorAll('.nav-menu a[href=\\\"#dictionary\\\"]')].find(x=>x.getClientRects().length)"));
 await evalJS("document.querySelector('.nav-more').open=false");
 await send('Emulation.clearDeviceMetricsOverride');
 await verifyGrammarVerse();
 await nav('jduo');
 await evalJS(`window.__journeyFx=[];window.__oldFx={};for(const k of ['playStartQ','playNewQ','playPoints','playFail','playDone']){window.__oldFx[k]=SPKAPP[k];SPKAPP[k]=()=>window.__journeyFx.push(k)}document.querySelector('[data-jd=start]').click()`);
 for(let i=0;i<10;i++)await evalJS("document.querySelector('[data-jd-player=\\\"0\\\"]').click();document.querySelector('[data-jd-player=\\\"1\\\"]').click();document.querySelector('[data-jd=next]').click()");
 const fx=await evalJS("window.__journeyFx");
 assert.equal(fx.filter(x=>x==='playStartQ').length,1);assert.equal(fx.filter(x=>x==='playNewQ').length,9);assert.equal(fx.filter(x=>x==='playDone').length,1);assert.equal(fx.filter(x=>x==='playPoints'||x==='playFail').length,10);
 await evalJS("Object.assign(SPKAPP,window.__oldFx);delete window.__oldFx;delete window.__journeyFx");
 const waitFor=async expr=>{for(let i=0;i<50;i++){if(await evalJS(expr))return;await delay(200);}throw Error('Timed out: '+expr+' '+JSON.stringify(await evalJS("({mode:document.querySelector('#lex-mode')?.value,query:document.querySelector('#lex-query')?.value,result:document.querySelector('#lex-results')?.innerText})")));};
 await nav('bastan-sona');
 await waitFor("document.querySelector('#app')?.innerText.includes('Baştan Sona İngilizce') && [...document.links].some(a=>a.hash.startsWith('#bastan-sona-unit/'))");
 await nav('bastan-sona-unit/0');
 await waitFor("[...document.links].some(a=>a.hash.startsWith('#bastan-sona-lesson/'))");
 const lessonHref=await evalJS("[...document.links].find(a=>a.hash.startsWith('#bastan-sona-lesson/')).hash");
 await nav(lessonHref.slice(1));await waitFor("document.querySelector('#app')?.innerText.includes('Ders pratiği')");
 await evalJS("[...document.links].find(a=>a.hash.startsWith('#bastan-sona-practice/lesson/')).click()");
 await waitFor("document.querySelector('#app')?.innerText.includes('Soru 1 /')");
 await nav('dictionary');
 await evalJS("document.querySelector('#lex-mode').value='tr-en';document.querySelector('#lex-mode').dispatchEvent(new Event('change',{bubbles:true}));document.querySelector('#lex-query').value='\u0131\u015f\u0131k';document.querySelector('#lex-query').dispatchEvent(new Event('input',{bubbles:true}))");
 await waitFor("document.querySelector('#lex-results')?.innerText.toLowerCase().includes('light')");
 await evalJS("document.querySelector('#lex-mode').value='en-tr';document.querySelector('#lex-mode').dispatchEvent(new Event('change',{bubbles:true}));document.querySelector('#lex-query').value='apple';document.querySelector('#lex-query').dispatchEvent(new Event('input',{bubbles:true}))");
 await waitFor("document.querySelector('#lex-results')?.innerText.toLowerCase().includes('elma')");
 await evalJS("document.querySelector('#lex-query').value='book';document.querySelector('#lex-query').dispatchEvent(new Event('input',{bubbles:true}))");
 await waitFor("document.querySelector('#lex-results')?.innerText.toLowerCase().includes('kitap')");

 await nav('litcat/numerology');
 await waitFor("document.querySelector('[data-lit-list]')?.innerText.includes('Digital root')");
 await nav('litcat/symbolism');
 await waitFor("document.querySelector('[data-lit-count]')?.innerText.includes('entries')");
 await nav('jduo');assert.ok(await evalJS("!!document.querySelector('#jd-u option')"));
 await evalJS("document.querySelector('[data-jd=start]').click()");
 assert.ok(await evalJS("document.querySelectorAll('.jd-panel').length===2"));

 assert.ok(await evalJS("!!document.querySelector('footer a[href=\"https://www.instagram.com/speakopat/\"]') && !!document.querySelector('footer a[href=\"https://www.youtube.com/@speakopat\"]')"));
 assert.ok(await evalJS("!!document.querySelector('#tabs a[href=\"#school\"]')"));
 await evalJS("document.querySelector('.install-guide-button').click()");
 assert.ok(await evalJS("document.querySelector('dialog[open]').textContent.includes('Ana Ekrana Ekle')"));
 await evalJS("document.querySelector('[data-install-close]').click()");
 assert.ok(await evalJS('!!document.querySelector(\'footer a[href="https://www.tiktok.com/@speakopat"]\')'));
 await nav('account');assert.ok(await evalJS('!!document.querySelector("#school-root")'));
 await nav('home');await evalJS('('+fs.readFileSync(path.join(__dirname,'school-ui-scenario.js'),'utf8').trim()+')()');
 await nav('school');assert.ok(await evalJS("!!document.querySelector('#school-root') || document.body.innerText.includes('Firebase')"));
 await nav('trivia');assert.ok(await evalJS("!!document.querySelector('a[href=\"#trivia-football\"]')"));
 assert.ok(await evalJS("!!document.querySelector('#tabs a[href=\"#classopat\"]')"));await evalJS("document.querySelector('#tabs a[href=\"#classopat\"]').click()");await delay(400);assert.ok(await evalJS("document.body.innerText.includes('Classopat') && !!document.querySelector('#tabs a.on[data-t=\"classopat\"]')"));
 await evalJS("document.querySelector('#co-name').value='Smoke Student';document.querySelector('#co-add').requestSubmit()");
 await delay(100);assert.ok(await evalJS("document.body.innerText.includes('Smoke Student')"));
 await evalJS("document.querySelector('[data-co=plus]').click()");assert.ok(await evalJS("document.body.innerText.includes('1 puan') && document.querySelector('#co-feedback').textContent.includes('+1')"));
 await evalJS("document.querySelector('[data-co=minus]').click()");assert.ok(await evalJS("document.querySelector('#co-feedback').classList.contains('negative')"));
 for(const [page,id] of [['duel','dsrc'],['tourney','tsrc'],['battle','bsrc'],['studio-lp','studio-source'],['speaking-games','sg-topic']]){
  if(page==='speaking-games'){await nav(page);await evalJS("document.querySelector('[data-sg^=setup]').click()");await delay(100);}
  else await nav(page);
  const ok=await evalJS("(()=>{let s=document.getElementById("+JSON.stringify(id)+");return !!s&&s.hidden&&document.querySelectorAll('.multi-source-picker input[type=checkbox]').length>2})()");
  assert.ok(ok,page+' multiple source picker');
 }
 await evalJS("window.__audioLog=[];window.__audioOriginal=window.Audio;window.Audio=class{constructor(src){this.src=src;window.__audioLog.push(src)}play(){return Promise.resolve()}pause(){}}");
 try{
  await nav('practice');await nav('q-trivia:football:all');
  assert.equal(await evalJS("window.__audioLog.filter(x=>x.endsWith('duel-start.mp3')).length"),1,'practice opening');
  await evalJS("document.querySelector('.quiz .opt').click();document.querySelector('#nextq').click()");
  assert.equal(await evalJS("window.__audioLog.filter(x=>x.endsWith('duel-start.mp3')).length"),1,'practice next must not replay opening');
 }finally{await evalJS("window.Audio=window.__audioOriginal;delete window.__audioOriginal;delete window.__audioLog");}
 await nav('duel');
 await evalJS("(()=>{let p=document.querySelector('.multi-source-picker'),b=[...p.querySelectorAll('input[type=checkbox]')].filter(x=>!['all','mixed','g:mix'].includes(x.value));b[0].click();b[1].click();})()");
 assert.ok(await evalJS("document.querySelector('#dsrc').value.startsWith('multi:')"));
 await evalJS("window.__audioLog=[];window.__audioOriginal=window.Audio;window.Audio=class{constructor(src){this.src=src;window.__audioLog.push(src)}play(){return Promise.resolve()}pause(){}}");
 try{
 await evalJS("document.querySelector('#duelf').requestSubmit()");await delay(100);
 assert.ok(await evalJS("!!document.querySelector('[data-dp]')"));
  assert.equal(await evalJS("window.__audioLog.filter(x=>x.endsWith('duel-start.mp3')).length"),1,'duel opening');
  await evalJS("document.querySelector('.dpl:first-child .dopt').click();document.querySelector('.dpl:last-child .dopt').click();document.querySelector('#dnext').click()");
  assert.equal(await evalJS("window.__audioLog.filter(x=>x.endsWith('duel-start.mp3')).length"),1,'duel next must not replay opening');
  assert.ok(await evalJS("window.__audioLog.some(x=>x.endsWith('sounds/newq.mp3'))"),'duel next sound');
 }finally{await evalJS("window.Audio=window.__audioOriginal;delete window.__audioOriginal;delete window.__audioLog");}
 await nav('studio-lp');assert.ok(await evalJS("!!document.querySelector('#studio-setup')"));
 await evalJS("document.querySelector('#studio-setup').requestSubmit()");await delay(100);
 assert.ok(await evalJS("document.body.innerText.includes('4000 LP')"));
 await nav('studio-categories');await evalJS("document.querySelector('#studio-letter').value='B';document.querySelector('#studio-setup').requestSubmit()");await delay(100);
 await evalJS("document.querySelector('[data-st-action=examples]').click()");assert.ok(await evalJS("document.querySelectorAll('#studio-body li').length===5"));
 await nav('journey/section/5');assert.ok(await evalJS(`!!document.querySelector('a[href="#journey/place/5"]')`));
 await nav('journey/place/5');assert.ok(await evalJS(`document.body.innerText.includes('Seviye testi') && document.querySelector('.j-summary').textContent.includes('1 / 10')`));
 await nav('journey/daily');assert.ok(await evalJS(`document.body.innerText.includes('Daily Refresh')`));
 await nav('grammar/advanced');assert.equal(await evalJS(`document.querySelectorAll('a[href^="#grammar/unit/advanced/"]').length`),16);
 await nav('grammar/unit/advanced/1');assert.ok(await evalJS(`document.body.innerText.includes('Yapı tablosu') && document.body.innerText.includes('Rarely')`));
 await evalJS(`(()=>{window.__oldPron=window.SPKPRON;window.SPKPRON={supported:()=>true,score:async()=>({pct:60,heard:'sin'}),listen:async()=>[{t:'hello',c:0.8}]};const el=document.createElement('div');el.id='speech-smoke';el.innerHTML=SPKSPEECH.widget('thin','read');document.body.appendChild(el);el.querySelector('[data-speech=assess]').click()})()`);
 for(let i=0;i<50;i++){if(await evalJS(`document.querySelector('#speech-smoke .speech-result').textContent.includes('/ 5')`))break;await delay(100);}
 assert.ok(await evalJS(`document.querySelector('#speech-smoke .speech-result').textContent.includes('3 / 5') && document.querySelector('#speech-smoke .speech-result').textContent.includes('Olası ses farkı')`));
 await evalJS(`document.querySelector('#speech-smoke [data-speech=skip]').click()`);assert.ok(await evalJS(`document.querySelector('#speech-smoke .speech-result').textContent.includes('Atlandı')`));
 await evalJS(`document.querySelector('#speech-smoke').remove();window.SPKPRON=window.__oldPron;delete window.__oldPron`);
 await nav('learn');assert.ok(await evalJS(`!!document.querySelector('a[href="#grammar"]')`));
 await nav('grammar');assert.ok(await evalJS(`document.querySelectorAll('a[href^="#grammar/book/"]').length===12`));
 await nav('grammar/beginner');assert.ok(await evalJS(`!!document.querySelector('a[href="#grammar/unit/beginner/0"]')`));
 await nav('grammar/unit/beginner/0');assert.ok(await evalJS(`document.body.innerText.includes('Temel cümle ve be') && document.body.innerText.includes('Konu anlatımı')`));
 await nav('vocab');assert.ok(await evalJS(`!!document.querySelector('a[href="#phrasal"]')`));
 await nav('phrasal');await evalJS(`document.querySelector('#pv-level').value='B2';document.querySelector('#pv-level').dispatchEvent(new Event('change',{bubbles:true}))`);
 assert.ok(await evalJS(`[...document.querySelectorAll('[data-pv-id]')].filter(x=>!x.hidden).length>0`));
 await nav('phrasal/quiz/B2');
 for(let i=0;i<10;i++)await evalJS(`document.querySelector('[data-pv-answer]').click();document.querySelector('[data-pv-next]').click()`);
 assert.ok(await evalJS(`document.body.innerText.includes('Sonuç')`));
 await evalJS(`document.querySelector('[data-pv-retry]').click()`);assert.ok(await evalJS(`!!document.querySelector('[data-pv-answer]')`));
 await nav('journey');assert.ok(await evalJS(`document.querySelectorAll('.j-section').length===10`));
 await nav('journey/unit/0/0');assert.ok(await evalJS(`document.querySelectorAll('.j-node.locked').length===4`));
 await nav('journey/lesson/0/0/0');
 for(let i=0;i<10;i++){
  await evalJS(`(()=>{const target=document.querySelector('.j-question h2').textContent;const pair=(window.__journeyPairs||=(SPKJOURNEY.parse(SPKJOURNEYDATA).flatMap(s=>s.units.flatMap(u=>u.pairs)))).find(p=>p.en===target);[...document.querySelectorAll('[data-j-option]')].find(b=>b.textContent===pair.tr).click();document.querySelector('[data-j-action=next]').click()})()`);
 }
 assert.ok(await evalJS(`document.body.innerText.includes('Ders tamamlandı') && JSON.parse(localStorage.getItem('spk.journey-v2-en')).xp===10`));
 await nav('journey/unit/0/0');assert.ok(await evalJS(`document.querySelectorAll('.j-node.locked').length===3`));
 await nav('learn');assert.ok(await evalJS("!!document.querySelector('a[href=\"#u-ydt-advanced\"]') && !!document.querySelector('a[href=\"#u-yds-advanced\"]') && !!document.querySelector('a[href=\"#u-be-foundations\"]')"));
 await nav('t-be-0');assert.ok(await evalJS("document.body.innerText.includes('am/is/are') || document.body.innerText.includes('am, is, are')"));
 await nav('practice');assert.ok(await evalJS("!!document.querySelector('a[href=\"#q-trivia:football:all\"]')"));
 await nav('q-trivia:football:all');assert.ok(await evalJS("!!document.querySelector('.quiz .opt')"));
 await nav('esl-sources');await evalJS("document.querySelector('#cs-text').value='School interviews';document.querySelector('#cs-import').requestSubmit()");await delay(100);
 assert.ok(await evalJS("!!document.querySelector('#cs-generate')"));
 await evalJS("document.querySelector('#cs-generate').requestSubmit()");await delay(100);
 assert.ok(await evalJS("document.body.innerText.includes('48')"));
 await nav('esl-studio');assert.ok(await evalJS("document.body.innerText.includes('384 fikir')"));
 await nav('scene-studio-the-last-bus-1');assert.ok(await evalJS("document.body.innerText.includes('The timetable')"));
 await nav('full-drama');assert.ok(await evalJS("document.querySelectorAll('a[href^=\"#full-drama/\"]').length===24"));
 await evalJS("document.querySelector('#full-kind').value='absurd';document.querySelector('#full-kind').dispatchEvent(new Event('change',{bubbles:true}))");
 const filtered=await evalJS("({kind:document.querySelector('#full-kind').value,visible:[...document.querySelectorAll('[data-full-kind]')].filter(x=>!x.hidden).map(x=>x.dataset.fullKind)})");
 assert.ok(filtered.visible.length===4,JSON.stringify(filtered));
 await nav('full-drama/the-station-noticeboard');assert.ok(await evalJS("document.querySelectorAll('.cr-script').length===6"));
 await nav('reading');assert.ok(await evalJS("!!document.querySelector('a[href*=extra-r-en-the-red-cup]')"));
 await nav('read-extra-r-en-the-red-cup');assert.ok(await evalJS("document.body.innerText.includes('This is my cup')"));
 await nav('q-rd:extra-r-en-the-red-cup');assert.ok(await evalJS("!!document.querySelector('.quiz .opt')"));
 await nav('full-drama/the-empty-chair');assert.ok(await evalJS("document.querySelectorAll('.cr-script').length===4"));
 await nav('esl-studio');assert.ok(await evalJS("document.body.innerText.includes('ESL Studio') && document.body.innerText.includes('384 fikir')"));
 await evalJS("document.querySelector('[data-cr=next]').click()");assert.ok(await evalJS("document.body.innerText.includes('2 / 16')"));
 await evalJS("document.querySelector('a[href^=\"#esl-generator/\"]').click()");await delay(400);
 await evalJS("document.querySelector('#gen-form').requestSubmit()");await delay(100);
 assert.ok(await evalJS("document.querySelectorAll('[data-gen-save]').length===3"));
 await evalJS("document.querySelector('[data-gen-save]').click()");await delay(100);
 await nav('esl-studio');await evalJS("document.querySelector('[data-cr=saved]').click()");await delay(100);
 assert.ok(await evalJS("document.querySelectorAll('[data-gen-save]').length===1"));
 await nav('creator-board');assert.ok(await evalJS("document.querySelector('#cr-person')!==null"));
 await nav('learn');assert.ok(await evalJS("!!document.querySelector('a[href=\"#understanding-ataturk\"]') && !!document.querySelector('a[href=\"#exam-learn/yds\"]')"));
 await nav('understanding-ataturk');assert.equal(await evalJS("document.querySelectorAll('a[href^=\"#ataturk-lesson/\"]').length"),28);
 await nav('ataturk-lesson/0');assert.ok(await evalJS("document.body.innerText.includes('Childhood in Salonica')"));
 await evalJS("window.__atAudio=[];window.__oldAudio=window.Audio;window.Audio=class{constructor(src){this.src=src;window.__atAudio.push(src)}play(){return Promise.resolve()}pause(){}}");
 try{
  await nav('ataturk-practice/0');for(let i=0;i<3;i++){await evalJS("document.querySelector('[data-ataturk=answer]').click();document.querySelector('[data-ataturk=next]').click()");}
  assert.ok(await evalJS("window.__atAudio.some(x=>x.endsWith('duel-start.mp3')) && window.__atAudio.some(x=>x.endsWith('complete.mp3')) && window.__atAudio.length>=4"),'Ataturk practice audio');
 }finally{await evalJS("window.Audio=window.__oldAudio;delete window.__oldAudio;delete window.__atAudio");}
 assert.ok(await evalJS("document.body.innerText.includes('Practice complete')"));
 await nav('understanding-ataturk');assert.ok(await evalJS("document.body.innerText.includes('1 / 28')"));
 await nav('exam-learn/ydt');assert.ok(await evalJS("document.body.innerText.includes('YDT Advanced Learn')"));
 await nav('exam-learn/yds/group/g0');assert.ok(await evalJS("!!document.querySelector('a[href*=\"lesson/g-0\"]')"));
 await nav('deep-grammar/lesson/g-0');assert.ok(await evalJS("document.body.innerText.includes('Verb to be')"));
 await nav('reading');await evalJS("(()=>{const s=document.querySelector('#reading-topic');s.value='Turkish history';s.dispatchEvent(new Event('change',{bubbles:true}));})()");
 assert.ok(await evalJS("document.body.innerText.includes('The Hittite Capital') && !document.body.innerText.includes('The Puzzle Level')"));
 await evalJS("(()=>{const s=document.querySelector('#reading-topic');s.value='all';s.dispatchEvent(new Event('change',{bubbles:true}));})()");
 await nav('classopat');await evalJS("document.querySelector('[data-co=award-skill]').click()");
 assert.ok(await evalJS("document.querySelector('#co-feedback').textContent.includes('+1')"));
 await nav('common-phrases');await evalJS("document.querySelector('[data-ph-lang=it]').click()");assert.ok(await evalJS("document.body.innerText.includes('Buongiorno')"));
 await nav('phrase-practice');await evalJS("(()=>{const s=document.querySelector('#ph-count');s.value='50';s.dispatchEvent(new Event('change',{bubbles:true}));})()");assert.ok(await evalJS("document.querySelector('#ph-count').value==='50'"));assert.ok(await evalJS("document.querySelectorAll('[data-ph-answer]').length===4"));
 await evalJS("document.querySelector('[data-trans-open]').click()");assert.ok(await evalJS("!document.querySelector('[data-trans-panel]').hidden"));
 await nav('q-mixed');assert.ok(await evalJS("!!document.querySelector('[data-trans-open]')"));
 const cues=await evalJS("(()=>{const old=window.Audio,seen=[];window.Audio=class{constructor(src){this.src=src;seen.push(src)}play(){return Promise.resolve()}pause(){}};try{SPKAPP.playNewQ();SPKAPP.playDuelQ();return seen}finally{window.Audio=old}})()");
 assert.ok(cues[0].endsWith('sounds/correct.mp3')&&cues[1].endsWith('sounds/newq.mp3'),JSON.stringify(cues));
 await evalJS("localStorage.setItem('spk.lang',JSON.stringify('it'))");
 await send('Page.navigate',{url:url+'/?language-test=it#reading'});
 for(let i=0;i<100;i++){try{if(await evalJS("!!document.querySelector('a[href*=extra-r-it-la-borsa-verde]')"))break;}catch{}await delay(200);}
 assert.ok(await evalJS("!!document.querySelector('a[href*=extra-r-it-la-borsa-verde]')"),'Italian reading list');
 await nav('read-extra-r-it-la-borsa-verde');assert.ok(await evalJS("document.body.innerText.includes('La mia borsa è verde')"));
 await nav('journey');assert.ok(await evalJS("document.body.innerText.includes('İtalyanca') && document.querySelectorAll('.j-section').length===10"));
 await nav('journey/guide/0/0');assert.ok(await evalJS("document.body.innerText.includes('Ciao!')"));
 await nav('grammar');assert.ok(await evalJS("document.body.innerText.includes('Beginner')"));
 await nav('q-rd:extra-r-it-la-borsa-verde');assert.ok(await evalJS("!!document.querySelector('.quiz .opt')"),'Italian reading quiz');
 assert.deepEqual(errors,[]);console.log('Browser smoke passed',JSON.stringify(practice));
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(async()=>{
 if(ws)ws.close();if(chrome?.pid){try{if(process.platform==='win32')execFileSync('taskkill',['/PID',String(chrome.pid),'/T','/F'],{windowsHide:true,stdio:'ignore'});else chrome.kill();}catch{}}server.close();
 await delay(500);const resolved=path.resolve(base),parent=path.resolve(os.tmpdir());
 if(path.dirname(resolved)===parent&&path.basename(resolved).startsWith('spk-smoke-'))try{fs.rmSync(resolved,{recursive:true,force:true});}catch{}
});
