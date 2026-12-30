// Orman 10.5 oyunları (Koşu, Kafa Topu, Fighter, Stars, Destan, King of Grammars): oyunu sekme içinde açar ve canlı yarış için Firestore bağlantısını sağlar.
// Oyunun kaynağı ayrı bir projede; www/doga-run/index.html derlenmiş tek dosyadır.
(function(){
 'use strict';
 const ctx=()=>window.DOGA_CTX?.()||{};
 let mis=null;const oda=()=>{const c=ctx();return c.me||!mis?c:{...c,...mis,name:''};}; // hesapsız oyuncu yalnızca oyun odalarını kullanır
 const native=()=>!!window.Capacitor?.isNativePlatform?.();
 const GAMES={'doga-run':['Koşu','doga-run/index.html','Orman 10.5 Run oyunu'],'okulunu-kur':['🏫 Okulunu Kur','okulunu-kur/index.html','Okulunu Kur: okulunu ve karakterlerini tasarla'],'doga-kafa':['Kafa Topu','doga-kafa/index.html','Orman 10.5 Kafa Topu oyunu'],'doga-fighter':['Fighter','doga-fighter/index.html','10.5 Fighter oyunu'],'doga-stars':['Stars','doga-stars/index.html','Orman Stars 10.5 oyunu'],'doga-rpg':['Destan','doga-rpg/index.html','10.5 Destanı oyunu'],'doga-kart':['Grammars','doga-kart/index.html','King of Grammars kart oyunu'],'doga-tabu':['Word Buzz','doga-tabu/index.html','Word Buzz yasak kelime oyunu'],'doga-renk':['Clash','doga-renk/index.html','Colour Clash kart oyunu'],'doga-krallik':['Kingdoms','doga-krallik/index.html','Grammar Kingdoms harita oyunu'],'harbour-masters':['Harbour','harbour-masters/index.html','Harbour Masters kutu oyunu'],'speako-guys':['Speako Guys','speako-guys/index.html','Speako Guys engelli yarış oyunu'],'speakoblox':['Speakoblox','speakoblox/index.html','Speakoblox mini oyun dünyası'],'bandirma-futbol':['⚽ Futbol','bandirma-futbol/index.html','Bandırma Futbol oyunu'],'minute-90':['⏱️ Dakika 90','minute-90/index.html','Dakika 90 futbolcu kariyeri oyunu'],'grammar-striker':['🥅 Gramer Golcüsü','grammar-striker/index.html','Gramer Golcüsü sorulu futbolcu kariyeri'],'bandirma-basketbol':['🏀 Basketbol','bandirma-basketbol/index.html','Bandırma Basketbol oyunu'],'bandirma-voleybol':['🏐 Voleybol','bandirma-voleybol/index.html','Bandırma Voleybol oyunu'],'bandirma-tenis':['🎾 Tenis','bandirma-tenis/index.html','Bandırma Tenis oyunu'],'bandirma-masa-tenisi':['🏓 Masa Tenisi','bandirma-masa-tenisi/index.html','Bandırma Masa Tenisi oyunu'],'boya-baskini':['🎨 Boya Baskını','boya-baskini/index.html','Boya Baskını paintball oyunu'],'uc-koridor':['🏰 Üç Koridor','uc-koridor/index.html','Üç Koridor takım oyunu'],'tower-tussle':['🗼 Kule Kapışması','tower-tussle/index.html','Kule Kapışması kart ve kule oyunu'],'kapidag-2':['⚔️ Kapıdağ 2','bordo2/index.html','Kapıdağ 2 macera ve rol yapma oyunu'],'orman-mun':['🌍 Orman MUN','orman-mun/index.html','Orman MUN 10.5 komite oyunu'],'orman-munazara':['🗣️ Münazara','orman-munazara/index.html','Orman Münazara 10.5 oyunu'],'doga-lore':['📖 BCU','doga-lore/index.html','Bandırma Cinematic Universe karakter hikâyeleri']};
 const DIGER=new Set(['kapidag-2']); // Other Projects sayfasına taşınan oyunlar; sekmede yalnızca açıkken görünür; mağaza uygulamasında o sayfa olmadığı için sekme kalır
 // Sinematik açılış: her ziyarette bir kez, istenirse 🎬 düğmesiyle yeniden
 const introVar=()=>{try{return !!window.sessionStorage&&!sessionStorage.getItem('doga_intro');}catch{return false;}};
 // #oyun ya da QR ile gelen #oyun/123456
 const coz=h=>{h=String(h||'').replace(/^bordo2(?=\/|$)/,'kapidag-2');const o=/^okulunu-kur\/(.+)$/.exec(h||'');if(o)return {id:'okulunu-kur',oda:o[1].replace(/[^\w-]/g,'').slice(0,4000)||'x'}; // paylaşılan okul: kodu sayfa çözer
  const m=/^([\w-]+)(?:\/(\d{6}))?$/.exec(h||'');return m&&Object.hasOwn(GAMES,m[1])?{id:m[1],oda:m[2]||''}:null;};
 const cerceve=(id,oda)=>GAMES[id][1]+(oda?(id==='okulunu-kur'?'#okul=':'#oda=')+oda:'');
 const view=(h='doga-run')=>{const {id,oda}=coz(h)||{id:'doga-run',oda:''};return '<div class="dogawrap"><div class="dogabar"><h1><img class="okul-brand-mark" src="orman-koleji.png" alt="Orman Koleji" width="129" height="37"> 10.5 Games</h1><nav class="dogaseg" aria-label="Oyun seç">'+Object.keys(GAMES).filter(k=>native()||!DIGER.has(k)||k===id).map(k=>'<a href="#'+k+'"'+(k===id?' aria-current="page"':'')+'>'+GAMES[k][0]+'</a>').join('')+'</nav><div class="dogabtns">'+(native()?'':'<a class="btn alt" id="dogaApk" href="doga-run/Orman-10.5-Run.apk" download="Orman-10.5-Run.apk" title="Android uygulamasını indir">APK indir</a>')+'<span class="dogakayit" data-oyunkayit="kisa"></span><button type="button" class="btn alt" id="dogaIntroBtn" aria-label="Açılışı izle" title="Açılışı izle">🎬</button><button type="button" class="btn alt" id="dogaFull">Tam ekran</button></div></div>'
  +'<iframe id="dogaFrame" data-game="'+id+(oda?'/'+oda:'')+'" '+(introVar()&&!oda?'data-intro="1" ':'')+'data-src="'+cerceve(id,oda)+'" title="'+GAMES[id][2]+'" allow="fullscreen; autoplay; vibrate; gamepad" allowfullscreen></iframe><button type="button" id="dogaExit" aria-label="Tam ekrandan çık">✕</button></div>';};
 let aktifIntro=null,aktifMount=null;
 const GL_WAIT=2500;
 function intro(son){
  aktifIntro?.(false);
  document.getElementById?.('dogaIntro')?.remove?.();
  try{sessionStorage.setItem('doga_intro','1');}catch{}
  if(!document.createElement||!document.body){son?.();return null;}
  const i=document.createElement('iframe');i.id='dogaIntro';i.title='Speakopat Studios';i.allow='autoplay';i.src='doga-intro/index.html';
  let bitti=false,tm=0;
  const bit=(tamam=true)=>{
   if(bitti)return;
   bitti=true;
   if(aktifIntro===bit)aktifIntro=null;
   if(tm){clearTimeout(tm);tm=0;}
   window.removeEventListener?.('message',ms);
   window.removeEventListener?.('hashchange',onHash);
   i.onload=i.onerror=null;
   i.remove?.();
   if(!document.querySelector?.('.dogamax'))document.documentElement?.classList?.remove?.('pdf-full');
   if(tamam)son?.();
  };
  const ms=e=>{if(!bitti&&e.source===i.contentWindow&&e.data?.dogaIntro)bit(true);};
  const onHash=()=>bit(false);
  aktifIntro=bit;
  tm=setTimeout(()=>bit(true),25000);
  window.addEventListener?.('message',ms);
  window.addEventListener?.('hashchange',onHash);
  i.onerror=()=>bit(true);
  i.onload=()=>{
   if(bitti)return;
   if(tm)clearTimeout(tm);
   tm=setTimeout(()=>bit(true),20000);
   try{i.contentWindow?.focus?.();}catch{}
  };
  window.SPKKILIT?.cerceve(i);
  document.documentElement?.classList?.add?.('pdf-full');
  document.body.append(i);
  return bit;
 }
 function mount(){
  aktifMount?.();
  const f=document.getElementById?.('dogaFrame'),b=document.getElementById?.('dogaFull');if(!f)return;
  const exitBtn=document.getElementById?.('dogaExit'),introBtn=document.getElementById?.('dogaIntroBtn');
  const sec=document.querySelector?.('.dogaseg [aria-current]');if(sec&&sec.parentNode)sec.parentNode.scrollLeft=Math.max(0,sec.offsetLeft-sec.parentNode.offsetLeft-60); // telefonda seçili oyun görünsün
  let disposed=false,maxOn=false,wasNativeFs=false,fsPending=false,fsToken=0;
  let curSrc=f.dataset?.src||f.getAttribute?.('src')||f.src||'';
  let watchedDoc=null,lostTimer=0,dismissed=false,warnEl=null,retryBtn=null,closeBtn=null;
  const lostTargets=new Set();
  const alive=()=>!disposed&&f.isConnected!==false&&(!document.getElementById||document.getElementById('dogaFrame')===f);
  const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement||null;
  const exitNativeFs=()=>{
   const ex=document.exitFullscreen||document.webkitExitFullscreen;
   if(!ex)return;
   try{const r=ex.call(document);if(r&&typeof r.catch==='function')r.catch(()=>{});}catch{}
  };
  const focusFrame=fallback=>{
   if(!alive())return;
   if(warnEl&&!warnEl.hidden){try{retryBtn?.focus?.();}catch{}return;}
   let ok=false;
   try{if(typeof f.focus==='function'){f.focus();ok=true;}}catch{}
   try{if(typeof f.contentWindow?.focus==='function'){f.contentWindow.focus();ok=true;}}catch{}
   if(!ok&&fallback&&fallback.isConnected!==false){try{fallback.focus?.();}catch{}}
  };
  const syncWarnLayout=()=>{
   if(!warnEl||!warnEl.style)return;
   if(maxOn){
    warnEl.style.position='absolute';warnEl.style.left='56px';warnEl.style.right='12px';warnEl.style.top='12px';
    warnEl.style.zIndex='2';warnEl.style.margin='0';warnEl.style.boxShadow='0 8px 24px rgba(0,0,0,.35)';
   }else{
    warnEl.style.position='';warnEl.style.left='';warnEl.style.right='';warnEl.style.top='';
    warnEl.style.zIndex='';warnEl.style.margin='0 0 10px';warnEl.style.boxShadow='';
   }
  };
  const addChild=(p,c)=>{if(!p||!c)return;if(typeof p.appendChild==='function')p.appendChild(c);else p.append?.(c);};
  const hideWarn=restore=>{
   if(!warnEl)return;
   const ae=document.activeElement;
   const hadFocus=!!(ae&&(ae===retryBtn||ae===closeBtn||warnEl.contains?.(ae)));
   warnEl.hidden=true;
   if(warnEl.style)warnEl.style.display='none';
   if((restore||hadFocus)&&alive()&&!aktifIntro)focusFrame(b);
  };
  const resetWebGL=(restore=false)=>{
   if(lostTimer){clearTimeout(lostTimer);lostTimer=0;}
   lostTargets.clear();dismissed=false;
   hideWarn(restore);
  };
  const detachFrameDoc=()=>{
   const d=watchedDoc;watchedDoc=null;
   if(!d)return;
   try{d.removeEventListener?.('webglcontextlost',onContextLost,true);}catch{}
   try{d.removeEventListener?.('webglcontextrestored',onContextRestored,true);}catch{}
  };
  const reloadFrame=()=>{
   if(!alive())return;
   resetWebGL(false);
   detachFrameDoc();
   try{
    const loc=f.contentWindow?.location;
    if(loc&&typeof loc.reload==='function'&&loc.href!=='about:blank'){loc.reload();return;}
   }catch{}
   const targetSrc=curSrc||f.getAttribute?.('src')||f.src;
   if(targetSrc){try{f.src=targetSrc;}catch{}}
  };
  const ensureWarn=()=>{
   if(warnEl)return warnEl;
   if(!document.createElement||!f.parentNode)return null;
   const box=document.createElement('div');
   box.id='dogaGlWarn';box.className='card';
   box.setAttribute?.('role','alert');box.setAttribute?.('aria-live','assertive');box.setAttribute?.('aria-atomic','true');
   if(box.style){
    box.style.display='flex';box.style.flexWrap='wrap';box.style.alignItems='center';box.style.justifyContent='space-between';
    box.style.gap='10px';box.style.padding='12px 14px';box.style.border='2px solid var(--coral,#ff5a5f)';
    box.style.borderRadius='14px';box.style.background='var(--bg,#ffffff)';box.style.color='var(--ink,#1d1b4b)';
   }
   const msg=document.createElement('p');
   msg.textContent='Oyun görüntüsü kesildi (WebGL). İlerlemen otomatik silinmedi; görüntü kendiliğinden dönmezse oyunu elle yeniden yükleyebilirsin.';
   if(msg.style){msg.style.margin='0';msg.style.flex='1 1 240px';msg.style.fontWeight='700';}
   const acts=document.createElement('div');acts.className='row';
   if(acts.style){acts.style.display='flex';acts.style.flexWrap='wrap';acts.style.gap='8px';}
   const rBtn=document.createElement('button');
   rBtn.type='button';rBtn.id='dogaRetry';rBtn.className='btn sm';rBtn.textContent='Oyunu yeniden yükle';
   rBtn.onclick=reloadFrame;
   const cBtn=document.createElement('button');
   cBtn.type='button';cBtn.id='dogaRetryClose';cBtn.className='btn sm alt';cBtn.textContent='Kapat';
   cBtn.setAttribute?.('aria-label','WebGL uyarısını kapat');
   cBtn.onclick=()=>{dismissed=true;hideWarn(true);};
   addChild(acts,rBtn);addChild(acts,cBtn);
   addChild(box,msg);addChild(box,acts);
   if(typeof f.parentNode.insertBefore==='function')f.parentNode.insertBefore(box,f);
   else addChild(f.parentNode,box);
   warnEl=box;retryBtn=rBtn;closeBtn=cBtn;
   syncWarnLayout();
   return warnEl;
  };
  const pruneLost=()=>{
   for(const t of lostTargets)if(t&&t.isConnected===false)lostTargets.delete(t);
  };
  const showRecovery=()=>{
   lostTimer=0;
   if(!alive()){cleanup();return;}
   pruneLost();
   if(!lostTargets.size||dismissed)return;
   if(fsEl()===f)exitNativeFs();
   const el=ensureWarn();if(!el)return;
   el.hidden=false;
   if(el.style)el.style.display='flex';
   syncWarnLayout();
   if(!aktifIntro){try{retryBtn?.focus?.();}catch{}}
  };
  const scheduleRecovery=()=>{
   if(lostTimer||dismissed||document.hidden)return;
   if(warnEl&&!warnEl.hidden)return;
   lostTimer=setTimeout(showRecovery,GL_WAIT);
  };
  const onContextLost=e=>{
   if(!alive()){cleanup();return;}
   try{e?.preventDefault?.();}catch{}
   dismissed=false;
   lostTargets.add(e?.target||watchedDoc||f);
   scheduleRecovery();
  };
  const onContextRestored=e=>{
   if(!alive()){cleanup();return;}
   if(e?.target)lostTargets.delete(e.target);
   else lostTargets.clear();
   pruneLost();
   if(!lostTargets.size)resetWebGL(true);
  };
  const frameDoc=()=>{
   try{
    const d=f.contentDocument||f.contentWindow?.document||null;
    if(!d||typeof d.addEventListener!=='function')return null;
    const lo=location?.origin,fo=f.contentWindow?.location?.origin;
    if(lo&&lo!=='null'&&fo&&fo!=='null'&&fo!==lo)return null;
    return d;
   }catch{return null;}
  };
  const attachFrameDoc=()=>{
   const d=frameDoc();
   if(d===watchedDoc)return;
   detachFrameDoc();
   if(!d)return;
   watchedDoc=d;
   try{
    d.addEventListener('webglcontextlost',onContextLost,true);
    d.addEventListener('webglcontextrestored',onContextRestored,true);
   }catch{watchedDoc=null;}
  };
  // iPhone'da gerçek tam ekran yok, iPad'inki de aşağı kaydırınca kapanıyor (SPKOWNFULL): oyun sayfanın tamamını kaplar, ✕ ile çıkılır
  const fill=on=>{
   on=!!on;
   if(on&&!alive())return;
   if(on===maxOn){if(on&&alive())focusFrame(exitBtn);return;}
   maxOn=on;
   f.parentNode?.classList?.toggle?.('dogamax',on);
   if(on||!aktifIntro)document.documentElement?.classList?.toggle?.('pdf-full',on);
   if(window.SPKKILIT)window.SPKKILIT.tam(on);else if(on)window.scrollTo?.(0,0);
   b?.setAttribute?.('aria-pressed',String(on||wasNativeFs));
   syncWarnLayout();
   if(alive())focusFrame(on?exitBtn:b);
  };
  const onFsChange=()=>{
   if(!alive()){cleanup();return;}
   const cur=fsEl();
   if(cur===f){
    wasNativeFs=true;
    b?.setAttribute?.('aria-pressed','true');
    focusFrame(b);
   }else if(wasNativeFs){
    wasNativeFs=false;
    b?.setAttribute?.('aria-pressed',String(maxOn));
    focusFrame(b);
   }
  };
  const onFsError=()=>{
   if(!alive()){cleanup();return;}
   if((fsPending||wasNativeFs)&&!maxOn&&fsEl()!==f){
    fsPending=false;wasNativeFs=false;fsToken++;
    fill(true);
   }
  };
  const onKeyDown=e=>{
   if(e?.key==='Escape'&&maxOn){
    if(!alive()){cleanup();return;}
    e.preventDefault?.();
    fill(false);
   }
  };
  const onVis=()=>{
   if(!alive()){cleanup();return;}
   if(document.hidden){if(lostTimer){clearTimeout(lostTimer);lostTimer=0;}}
   else{pruneLost();if(lostTargets.size)scheduleRecovery();}
  };
  const onFrameLoad=()=>{
   if(!alive()){cleanup();return;}
   resetWebGL(false);
   attachFrameDoc();
   if(!aktifIntro)focusFrame();
  };
  const onHash=()=>{
   if(!alive()){cleanup();return;}
   const h=location?.hash?location.hash.slice(1):'';
   const p=coz(h);
   const same=!!p&&f.dataset?.game===(p.id+(p.oda?'/'+p.oda:''));
   if(!same)cleanup();
  };
  const cleanup=()=>{
   if(disposed)return;
   disposed=true;
   if(aktifMount===cleanup)aktifMount=null;
   fsToken++;fsPending=false;
   aktifIntro?.(false);
   if(lostTimer){clearTimeout(lostTimer);lostTimer=0;}
   lostTargets.clear();
   detachFrameDoc();
   if(retryBtn)retryBtn.onclick=null;
   if(closeBtn)closeBtn.onclick=null;
   warnEl?.remove?.();warnEl=retryBtn=closeBtn=null;
   f.removeEventListener?.('load',onFrameLoad);
   document.removeEventListener?.('fullscreenchange',onFsChange);
   document.removeEventListener?.('webkitfullscreenchange',onFsChange);
   document.removeEventListener?.('fullscreenerror',onFsError);
   document.removeEventListener?.('webkitfullscreenerror',onFsError);
   document.removeEventListener?.('visibilitychange',onVis);
   window.removeEventListener?.('keydown',onKeyDown);
   window.removeEventListener?.('hashchange',onHash);
   window.removeEventListener?.('pagehide',cleanup);
   if(b)b.onclick=null;
   if(exitBtn)exitBtn.onclick=null;
   if(introBtn)introBtn.onclick=null;
   if(maxOn){maxOn=false;f.parentNode?.classList?.toggle?.('dogamax',false);}
   if(wasNativeFs||fsEl()===f){wasNativeFs=false;if(fsEl()===f)exitNativeFs();}
   document.documentElement?.classList?.remove?.('pdf-full');
   window.SPKKILIT?.tam?.(false);
  };
  aktifMount=cleanup;
  const git=()=>{if(!alive())return;if(f.dataset?.src){curSrc=f.dataset.src;f.src=curSrc;f.removeAttribute?.('data-src');}},ac=()=>{if(!alive())return;let p=null;try{p=window.SPKOYUN?.hazir?.();}catch{}if(p&&typeof p.then==='function')p.then(git,git);else git();}; // hesaptaki ilerleme gelsin, sonra oyun açılsın
  if(f.dataset?.intro)intro(()=>{if(!alive())return;ac();focusFrame(introBtn);});else ac();
  window.SPKOYUN?.boya?.();
  if(introBtn)introBtn.onclick=()=>{
   if(!alive()){cleanup();return;}
   const prev=document.activeElement;
   const fb=prev&&prev!==document.body&&prev!==document.documentElement?prev:introBtn;
   intro(()=>{if(!alive())return;if(f.dataset?.src)ac();focusFrame(fb);});
  };
  f.addEventListener?.('load',onFrameLoad);window.SPKKILIT?.cerceve(f);
  attachFrameDoc();
  if(b)b.onclick=()=>{
   if(!alive()){cleanup();return;}
   const go=!window.SPKOWNFULL&&(f.requestFullscreen||f.webkitRequestFullscreen);
   if(!go)return fill(true);
   if(fsPending)return;
   if(fsEl()===f){focusFrame(b);return;}
   fsPending=true;
   const tok=++fsToken;
   const settle=ok=>{
    if(tok===fsToken)fsPending=false;
    if(!alive()){if(ok&&fsEl()===f)exitNativeFs();return;}
    if(tok!==fsToken)return;
    if(ok){wasNativeFs=true;b.setAttribute?.('aria-pressed','true');focusFrame(b);}
    else fill(true);
   };
   try{
    const res=go.call(f);
    if(res&&typeof res.then==='function')res.then(()=>settle(true),()=>settle(false));
    else settle(true);
   }catch{settle(false);}
  };
  if(exitBtn)exitBtn.onclick=()=>{if(!alive()){cleanup();return;}fill(false);};
  document.addEventListener?.('fullscreenchange',onFsChange);
  document.addEventListener?.('webkitfullscreenchange',onFsChange);
  document.addEventListener?.('fullscreenerror',onFsError);
  document.addEventListener?.('webkitfullscreenerror',onFsError);
  document.addEventListener?.('visibilitychange',onVis);
  window.addEventListener?.('keydown',onKeyDown);
  window.addEventListener?.('hashchange',onHash);
  window.addEventListener?.('pagehide',cleanup);
 }
 function transport(){
  const {fb:f,me}=oda();if(!f||!me)throw Error('Önce giriş yap.');
  const own=x=>JSON.parse(JSON.stringify(x)); // iframe'in nesnelerini Firestore kabul etmez, burada kopyalanır
  const room=p=>f.doc(f.db,'raceRooms',p),player=(p,u)=>f.doc(f.db,'raceRooms',p,'players',u);
  return {
   uid:me.uid,
   async create(p,r){if((await f.getDoc(room(p))).exists())throw Object.assign(Error('taken'),{code:'taken'});await f.setDoc(room(p),{...own(r),createdAt:f.serverTimestamp()});},
   async get(p){const s=await f.getDoc(room(p));return s.exists()?s.data():null;},
   patch:(p,x)=>f.updateDoc(room(p),own(x)),
   watchRoom:(p,cb,err)=>f.onSnapshot(room(p),s=>{if(s.exists())cb(s.data());else if(!s.metadata.fromCache)cb(null);},err),
   setPlayer:(p,u,x)=>f.setDoc(player(p,u),own(x)),
   watchPlayers:(p,cb,err)=>f.onSnapshot(f.collection(f.db,'raceRooms',p,'players'),s=>cb(s.docs.map(d=>({uid:d.id,...d.data()}))),err),
   removePlayer:(p,u)=>f.deleteDoc(player(p,u)),
   async close(p,ids){await Promise.all(own(ids).map(u=>f.deleteDoc(player(p,u))));await f.deleteDoc(room(p));}
  };
 }
 function board(){
  const {fb:f,me}=ctx();if(!f||!me)throw Error('Önce giriş yap.');
  const own=x=>JSON.parse(JSON.stringify(x)),row=u=>f.doc(f.db,'raceScores',u),duel=i=>f.doc(f.db,'raceDuels',i),col=n=>f.collection(f.db,n);
  const rows=(s,k)=>s.docs.map(d=>({...d.data(),createdAt:null,[k]:d.id}));
  return {
   uid:me.uid,
   async mine(){const s=await f.getDoc(row(me.uid));if(!s.exists())return null;const d=s.data();return {name:d.name,char:d.char,best:d.best};},
   save:r=>f.setDoc(row(me.uid),{...own(r),createdAt:f.serverTimestamp()}),
   top:async()=>rows(await f.getDocs(f.query(col('raceScores'),f.orderBy('best','desc'),f.limit(100))),'uid'),
   duels:async()=>(await Promise.all(['to','from'].map(k=>f.getDocs(f.query(col('raceDuels'),f.where(k,'==',me.uid)))))).flatMap(s=>rows(s,'id')),
   send:(i,d)=>f.setDoc(duel(i),{...own(d),createdAt:f.serverTimestamp()}),
   win:(i,score)=>f.updateDoc(duel(i),{state:'won',score}),
   drop:i=>f.deleteDoc(duel(i))
  };
 }
 // Kafa Topu: iki cihaz birbirini buradan bulur, maç doğrudan aralarında oynanır.
 function signal(){
  const {fb:f,me}=oda();if(!f||!me)throw Error('Önce giriş yap.');
  const own=x=>JSON.parse(JSON.stringify(x)),room=p=>f.doc(f.db,'kafaRooms',p),peer=(p,u)=>f.doc(f.db,'kafaRooms',p,'peers',u),taken=()=>Object.assign(Error('taken'),{code:'taken'});
  return {
   uid:me.uid,
   async create(p,r){let s;try{s=await f.getDoc(room(p));}catch(e){throw e.code==='permission-denied'?taken():e;}if(s.exists())throw taken();await f.setDoc(room(p),{...own(r),host:me.uid,createdAt:f.serverTimestamp()});},
   async get(p){try{const s=await f.getDoc(room(p));return s.exists()?s.data():null;}catch(e){if(e.code==='permission-denied')return null;throw e;}},
   answer:(p,r)=>f.updateDoc(room(p),{...own(r),guest:me.uid}),
   watch:(p,cb)=>f.onSnapshot(room(p),s=>cb(s.exists()?s.data():null),()=>{}),
   remove:p=>f.deleteDoc(room(p)),
   // takım maçı: her misafirin ayrı el sıkışma belgesi
   peers:{
    join:(p,d)=>f.setDoc(peer(p,me.uid),own(d)),
    answer:(p,u,answer)=>f.updateDoc(peer(p,u),{answer}),
    drop:(p,u)=>f.deleteDoc(peer(p,u)),
    mine:(p,cb)=>f.onSnapshot(peer(p,me.uid),s=>cb(s.exists()?s.data():null),()=>{}),
    watch:(p,cb)=>f.onSnapshot(f.collection(f.db,'kafaRooms',p,'peers'),s=>cb(s.docs.map(d=>({uid:d.id,...d.data()}))),()=>{})
   }
  };
 }
 // Oyun sohbetinden şikâyet: öğretmen paneline düşer. Belge adı kişi başına 20 yuvadan biri; dolu yuva reddedilirse sıradaki denenir.
 async function sikayet(d){
  const {fb:f,me}=oda();if(!f||!me)throw Error('giris');const k=(v,n)=>String(v??'').replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,n),r={oyun:k(d.oyun,24),neden:k(d.neden,12),kim:k(d.kim,16)||'?',ben:k(d.ben,16)||'?',mesaj:(Array.isArray(d.mesaj)?d.mesaj:[]).slice(-5).map(x=>k(x,160)).filter(Boolean),by:me.uid,t:f.serverTimestamp()};
  for(let n=Math.floor(Math.random()*20),i=0;;i++)try{await f.setDoc(f.doc(f.db,'gameReports',me.uid+'_'+(n+i)%20),r);return;}catch(e){if(e.code!=='permission-denied'||i>5)throw e;}
 }
 window.DOGA_NET={
  state:()=>{const c=oda();return c.me&&c.fb?'ok':c.authReady?'login':'wait';},
  uye:()=>!!ctx().me, // skor tablosu ve meydan okuma hesap ister
  misafir:async()=>{const c=ctx();if(!c.me&&!mis)mis=await c.misafir();},
  name:()=>ctx().name||'',sikayet,login:()=>{try{const h=location.hash.slice(1);if(coz(h)?.oda)sessionStorage.setItem('spk_oda',h);}catch{}location.hash='account';don();},transport,board,signal
 };
 // QR ile gelip giriş yapan oyuncu odasına geri döner
 let bek=0;function don(){if(bek)clearInterval(bek);let h='';try{h=sessionStorage.getItem('spk_oda')||'';}catch{}if(!coz(h)?.oda)return;let n=0;bek=setInterval(()=>{if(++n>900)return clearInterval(bek);if(window.DOGA_NET.state()!=='ok')return;clearInterval(bek);try{sessionStorage.removeItem('spk_oda');}catch{}if(!coz(location.hash.slice(1)))location.hash=h;},1000);}
 don();
 window.SPKDOGA={has:h=>!!coz(h),view,mount,open:id=>document.getElementById('dogaFrame')?.dataset.game===(id||'doga-run')};
})();
