// Doğa 10.5 Run: oyunu sekme içinde açar ve canlı yarış için Firestore bağlantısını sağlar.
// Oyunun kaynağı ayrı bir projede; www/doga-run/index.html derlenmiş tek dosyadır.
(function(){
 'use strict';
 const ctx=()=>window.DOGA_CTX?.()||{};
 const native=()=>!!window.Capacitor?.isNativePlatform?.();
 const view=()=>'<div class="dogawrap"><div class="dogabar"><h1>Doğa 10.5 Run</h1><div class="dogabtns">'+(native()?'':'<a class="btn alt" id="dogaApk" href="doga-run/Doga-10.5-Run.apk" download="Doga-10.5-Run.apk" title="Android uygulamasını indir">APK indir</a>')+'<button type="button" class="btn alt" id="dogaFull">Tam ekran</button></div></div>'
  +'<iframe id="dogaFrame" src="doga-run/index.html" title="Doğa 10.5 Run oyunu" allow="fullscreen; autoplay; vibrate" allowfullscreen></iframe></div>';
 function mount(){
  const f=document.getElementById('dogaFrame'),b=document.getElementById('dogaFull');if(!f)return;
  f.addEventListener('load',()=>f.contentWindow?.focus());
  if(!f.requestFullscreen)b.hidden=true;
  b.onclick=()=>f.requestFullscreen().then(()=>f.contentWindow.focus()).catch(()=>{});
 }
 function transport(){
  const {fb:f,me}=ctx();if(!f||!me)throw Error('Önce giriş yap.');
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
 window.DOGA_NET={
  state:()=>{const c=ctx();return c.me&&c.fb?'ok':c.authReady?'login':'wait';},
  name:()=>ctx().name||'',login:()=>{location.hash='account';},transport
 };
 window.SPKDOGA={view,mount,open:()=>!!document.getElementById('dogaFrame')};
})();
