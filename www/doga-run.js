// Orman 10.5 oyunları (Koşu, Kafa Topu, Fighter, Stars, Destan, King of Grammars): oyunu sekme içinde açar ve canlı yarış için Firestore bağlantısını sağlar.
// Oyunun kaynağı ayrı bir projede; www/doga-run/index.html derlenmiş tek dosyadır.
(function(){
 'use strict';
 const ctx=()=>window.DOGA_CTX?.()||{};
 let mis=null;const oda=()=>{const c=ctx();return c.me||!mis?c:{...c,...mis,name:''};}; // hesapsız oyuncu yalnızca oyun odalarını kullanır
 const native=()=>!!window.Capacitor?.isNativePlatform?.();
 const GAMES={'doga-run':['Koşu','doga-run/index.html','Orman 10.5 Run oyunu'],'okulunu-kur':['🏫 Okulunu Kur','okulunu-kur/index.html','Okulunu Kur: okulunu ve karakterlerini tasarla'],'doga-kafa':['Kafa Topu','doga-kafa/index.html','Orman 10.5 Kafa Topu oyunu'],'doga-fighter':['Fighter','doga-fighter/index.html','10.5 Fighter oyunu'],'doga-stars':['Stars','doga-stars/index.html','Orman Stars 10.5 oyunu'],'doga-rpg':['Destan','doga-rpg/index.html','10.5 Destanı oyunu'],'doga-kart':['Grammars','doga-kart/index.html','King of Grammars kart oyunu'],'doga-tabu':['Word Buzz','doga-tabu/index.html','Word Buzz yasak kelime oyunu'],'doga-renk':['Clash','doga-renk/index.html','Colour Clash kart oyunu'],'doga-krallik':['Kingdoms','doga-krallik/index.html','Grammar Kingdoms harita oyunu'],'harbour-masters':['Harbour','harbour-masters/index.html','Harbour Masters kutu oyunu'],'speako-guys':['Speako Guys','speako-guys/index.html','Speako Guys engelli yarış oyunu'],'speakoblox':['Speakoblox','speakoblox/index.html','Speakoblox mini oyun dünyası'],'bandirma-futbol':['⚽ Futbol','bandirma-futbol/index.html','Bandırma Futbol oyunu'],'minute-90':['⏱️ Dakika 90','minute-90/index.html','Dakika 90 futbolcu kariyeri oyunu'],'grammar-striker':['🥅 Gramer Golcüsü','grammar-striker/index.html','Gramer Golcüsü sorulu futbolcu kariyeri'],'bandirma-basketbol':['🏀 Basketbol','bandirma-basketbol/index.html','Bandırma Basketbol oyunu'],'bandirma-voleybol':['🏐 Voleybol','bandirma-voleybol/index.html','Bandırma Voleybol oyunu'],'bandirma-tenis':['🎾 Tenis','bandirma-tenis/index.html','Bandırma Tenis oyunu'],'bandirma-masa-tenisi':['🏓 Masa Tenisi','bandirma-masa-tenisi/index.html','Bandırma Masa Tenisi oyunu'],'boya-baskini':['🎨 Boya Baskını','boya-baskini/index.html','Boya Baskını paintball oyunu'],'uc-koridor':['🏰 Üç Koridor','uc-koridor/index.html','Üç Koridor takım oyunu'],'tower-tussle':['🗼 Kule Kapışması','tower-tussle/index.html','Kule Kapışması kart ve kule oyunu'],'kapidag-2':['⚔️ Kapıdağ 2','bordo2/index.html','Kapıdağ 2 macera ve rol yapma oyunu'],'orman-mun':['🌍 Orman MUN','orman-mun/index.html','Orman MUN 10.5 komite oyunu'],'orman-munazara':['🗣️ Münazara','orman-munazara/index.html','Orman Münazara 10.5 oyunu'],'doga-lore':['📖 BCU','doga-lore/index.html','Bandırma Cinematic Universe karakter hikâyeleri']};
 // Sinematik açılış: her ziyarette bir kez, istenirse 🎬 düğmesiyle yeniden
 const introVar=()=>{try{return !!window.sessionStorage&&!sessionStorage.getItem('doga_intro');}catch{return false;}};
 // #oyun ya da QR ile gelen #oyun/123456
 const coz=h=>{h=String(h||'').replace(/^bordo2(?=\/|$)/,'kapidag-2');const o=/^okulunu-kur\/(.+)$/.exec(h||'');if(o)return {id:'okulunu-kur',oda:o[1].replace(/[^\w-]/g,'').slice(0,4000)||'x'}; // paylaşılan okul: kodu sayfa çözer
  const m=/^([\w-]+)(?:\/(\d{6}))?$/.exec(h||'');return m&&Object.hasOwn(GAMES,m[1])?{id:m[1],oda:m[2]||''}:null;};
 const cerceve=(id,oda)=>GAMES[id][1]+(oda?(id==='okulunu-kur'?'#okul=':'#oda=')+oda:'');
 const view=(h='doga-run')=>{const {id,oda}=coz(h)||{id:'doga-run',oda:''};return '<div class="dogawrap"><div class="dogabar"><h1><img class="okul-brand-mark" src="orman-koleji.png" alt="Orman Koleji" width="129" height="37"> 10.5 Games</h1><nav class="dogaseg" aria-label="Oyun seç">'+Object.keys(GAMES).map(k=>'<a href="#'+k+'"'+(k===id?' aria-current="page"':'')+'>'+GAMES[k][0]+'</a>').join('')+'</nav><div class="dogabtns">'+(native()?'':'<a class="btn alt" id="dogaApk" href="doga-run/Orman-10.5-Run.apk" download="Orman-10.5-Run.apk" title="Android uygulamasını indir">APK indir</a>')+'<span class="dogakayit" data-oyunkayit="kisa"></span><button type="button" class="btn alt" id="dogaIntroBtn" aria-label="Açılışı izle" title="Açılışı izle">🎬</button><button type="button" class="btn alt" id="dogaFull">Tam ekran</button></div></div>'
  +'<iframe id="dogaFrame" data-game="'+id+(oda?'/'+oda:'')+'" '+(introVar()&&!oda?'data-intro="1" ':'')+'data-src="'+cerceve(id,oda)+'" title="'+GAMES[id][2]+'" allow="fullscreen; autoplay; vibrate; gamepad" allowfullscreen></iframe><button type="button" id="dogaExit" aria-label="Tam ekrandan çık">✕</button></div>';};
 function intro(son){
  document.getElementById('dogaIntro')?.remove();try{sessionStorage.setItem('doga_intro','1');}catch{}
  const i=document.createElement('iframe');i.id='dogaIntro';i.title='Speakopat Studios';i.allow='autoplay';i.src='doga-intro/index.html';
  let bitti=false,tm=0;const bit=()=>{if(bitti)return;bitti=true;clearTimeout(tm);window.removeEventListener('message',ms);window.removeEventListener('hashchange',bit);i.remove();document.documentElement.classList.remove('pdf-full');son?.();};
  const ms=e=>{if(e.source===i.contentWindow&&e.data?.dogaIntro)bit();};tm=setTimeout(bit,25000);
  window.addEventListener('message',ms);window.addEventListener('hashchange',bit);i.onerror=bit;i.onload=()=>{clearTimeout(tm);tm=setTimeout(bit,20000);i.contentWindow?.focus();};window.SPKKILIT?.cerceve(i);document.documentElement.classList.add('pdf-full');document.body.append(i);
 }
 function mount(){
  const f=document.getElementById('dogaFrame'),b=document.getElementById('dogaFull');if(!f)return;
  const sec=document.querySelector?.('.dogaseg [aria-current]');if(sec)sec.parentNode.scrollLeft=Math.max(0,sec.offsetLeft-sec.parentNode.offsetLeft-60); // telefonda seçili oyun görünsün
  const git=()=>{if(f.dataset.src&&f.isConnected!==false){f.src=f.dataset.src;f.removeAttribute('data-src');}},ac=()=>{const b=window.SPKOYUN?.hazir?.();if(b)b.then(git,git);else git();}; // hesaptaki ilerleme gelsin, sonra oyun açılsın
  if(f.dataset.intro)intro(ac);else ac();window.SPKOYUN?.boya?.();document.getElementById('dogaIntroBtn').onclick=()=>intro(()=>f.contentWindow?.focus());
  f.addEventListener('load',()=>f.contentWindow?.focus());window.SPKKILIT?.cerceve(f);
  // iPhone'da gerçek tam ekran yok, iPad'inki de aşağı kaydırınca kapanıyor (SPKOWNFULL): oyun sayfanın tamamını kaplar, ✕ ile çıkılır
  const fill=on=>{f.parentNode.classList.toggle('dogamax',on);document.documentElement.classList.toggle('pdf-full',on);if(window.SPKKILIT)window.SPKKILIT.tam(on);else if(on)window.scrollTo(0,0);f.contentWindow?.focus();};
  b.onclick=()=>{const go=!window.SPKOWNFULL&&(f.requestFullscreen||f.webkitRequestFullscreen);if(!go)return fill(true);try{Promise.resolve(go.call(f)).then(()=>f.contentWindow?.focus()).catch(()=>fill(true));}catch{fill(true);}};
  document.getElementById('dogaExit').onclick=()=>fill(false);
  window.addEventListener('hashchange',()=>{document.documentElement.classList.remove('pdf-full');window.SPKKILIT?.tam(false);},{once:true});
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
