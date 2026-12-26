// 10.5 Games ilerlemesi hesaba kaydedilir: seviye, altın, kupa, açılan karakterler, kariyerler... Başka cihazda kalınan yerden sürer.
// Oyunlar cihazda (localStorage) kayıt tutmaya devam eder; burası o kaydı gameSaves/{uid} belgesiyle birleştirir, üstüne yazmaz.
(function(root){
 'use strict';
 const ON=/^(d105|dkafa|dfight|dstars|drpg|kart|dtabu|drenk|dkral|dliman|sguys|sblox|bfut|boya|moba|bbas|bvol|bten|bmas|dk90|ggol|kule|bordo|dmun|dmnz)_/,OKUL='okul_v1',Z='spk_oyun_kayit',YEDEK='spk_oyun_yedek_';
 // cihaza özel ayarlar hesaba gitmez
 const CIHAZ=/_(muted|grf|grk|grs|rname)$/,bizim=k=>k===OKUL||(ON.test(k)&&!CIHAZ.test(k));
 const EK={'doga-run':'d105','doga-kafa':'dkafa','doga-fighter':'dfight','doga-stars':'dstars','doga-rpg':'drpg','doga-kart':'kart','doga-tabu':'dtabu','doga-renk':'drenk','doga-krallik':'dkral','harbour-masters':'dliman','speako-guys':'sguys','speakoblox':'sblox','bandirma-futbol':'bfut','boya-baskini':'boya','uc-koridor':'moba','bandirma-basketbol':'bbas','bandirma-voleybol':'bvol','bandirma-tenis':'bten','bandirma-masa-tenisi':'bmas','minute-90':'dk90','grammar-striker':'ggol','tower-tussle':'kule','kapidag-2':'bordo','orman-mun':'dmun','orman-munazara':'dmnz','okulunu-kur':'okul_v1'};
 const coz=s=>{try{return JSON.parse(s);}catch{return undefined;}},ayni=(a,b)=>a===b||JSON.stringify(a)===JSON.stringify(b),nesne=x=>!!x&&typeof x==='object'&&!Array.isArray(x),sayi=x=>typeof x==='number'&&Number.isFinite(x);
 // ---- birleştirme. b: iki tarafın en son aynı olduğu hâl (ilk seferde yok), l: bu cihaz, r: hesap
 const topla=(b,l,r)=>sayi(b)?Math.max(0,l+r-b):Math.max(l,r);
 function derin(b,l,r){
  if(l===undefined)return r;if(r===undefined)return l;if(ayni(l,r))return l;if(b!==undefined){if(ayni(l,b))return r;if(ayni(r,b))return l;}
  if(sayi(l)&&sayi(r))return topla(b,l,r);
  if(typeof l==='boolean'&&typeof r==='boolean')return l||r;
  if(nesne(l)&&nesne(r)){const o={};for(const k of new Set([...Object.keys(r),...Object.keys(l)]))o[k]=derin(nesne(b)?b[k]:undefined,l[k],r[k]);return o;}
  if(Array.isArray(l)&&Array.isArray(r)&&[...l,...r].every(x=>sayi(x))&&l.length===2&&r.length===2&&Array.isArray(b)&&b.length===2)return l.map((x,i)=>topla(b[i],x,r[i]));
  if(Array.isArray(l)&&Array.isArray(r)&&[...l,...r].every(x=>typeof x!=='object'))return [...new Set([...r,...l])];
  return l;
 }
 const ust=(l,r)=>{for(let i=0;i<Math.max(l.length,r.length);i++){const d=(+l[i]||0)-(+r[i]||0);if(d)return d>0?l:r;}return l;}; // [seviye, puan]: hangisi ilerideyse
 function gelisim(b,l,r){ // Orman Stars: coin, karakter seviyeleri, kupalar, kostümler
  if(!nesne(l)||!nesne(r))return l||r;const B=nesne(b)?b:{},o={...r,...l};
  o.coin=sayi(B.coin)?topla(B.coin,+l.coin||0,+r.coin||0):(+l.coin||0)+(+r.coin||0);o.c={};for(const k of new Set([...Object.keys(r.c||{}),...Object.keys(l.c||{})])){const x=l.c?.[k],y=r.c?.[k];o.c[k]=x&&y?ust(x,y):x||y;}
  o.st={};for(const k of new Set([...Object.keys(r.st||{}),...Object.keys(l.st||{})])){const x=+l.st?.[k]||0,y=+r.st?.[k]||0;o.st[k]=/^(mod|kar2?)$/.test(k)?x|y:k==='enk'?Math.max(x,y):topla(B.st?.[k],x,y);}
  for(const k of ['ach','ac'])o[k]=[...new Set([...(r[k]||[]),...(l[k]||[])])];o.kp=derin(B.kp,l.kp||{},r.kp||{});o.sn=[0,1,2].map(i=>topla(B.sn?.[i],+l.sn?.[i]||0,+r.sn?.[i]||0));o.bl=topla(B.bl,+l.bl||0,+r.bl||0);for(const k of ['top','yol','fk','fk2'])o[k]=Math.max(+l[k]||0,+r[k]||0);return o;
 }
 const puan=x=>!nesne(x)?-1:sayi(x.lv)||sayi(x.xp)?(+x.lv||0)*1e9+(+x.xp||0):JSON.stringify(x).length; // bütün hâlinde duran kayıtlarda (kahraman, kariyer) ilerideki kalır
 const REKOR=/_(best|a|b|v|lv|star)$/,PARA=/_bank$/,DERIN=/_(levels|seyir|kupa|tac)$/,KUME=/_done$/;
 function birlestir(k,bs,ls,rs){ // metin alır, metin verir; null: kayıt yok
  if(ls===rs)return ls;if(bs!==undefined){if(ls===bs)return rs;if(rs===bs)return ls;}if(ls==null||ls==='null')return bs===undefined||bs===null||rs!=null?rs:ls;if(rs==null||rs==='null')return ls;
  const l=coz(ls),r=coz(rs),b=bs==null?undefined:coz(bs);if(l===undefined)return rs;if(r===undefined)return ls;let o;
  if(k==='dstars_gelisim')o=gelisim(b,l,r);else if(/_best$/.test(k))o=Math.max(+l||0,+r||0);else if(PARA.test(k))o=sayi(b)?topla(b,+l||0,+r||0):(+l||0)+(+r||0);else if(DERIN.test(k))o=derin(b,l,r);else if(KUME.test(k))o=[...new Set([...(Array.isArray(r)?r:[]),...(Array.isArray(l)?l:[])])];
  else if(nesne(l)&&nesne(r))o=b!==undefined&&!sayi(l.lv)?l:puan(l)>=puan(r)?l:r;else o=b===undefined&&!REKOR.test(k)?r:l;
  return JSON.stringify(o);
 }
 // Kapıdağ 2'de aynı yuvada iki ayrı kahraman çakışırsa ikisi de yaşar: biri boş yuvaya geçer
 function kahramanlar(L,B,R){const bos=x=>x==null||x==='null',kim=s=>{const h=coz(s);return h?[h.sn,h.tr].join():'';};for(let i=0;i<4;i++){const k='bordo_h'+i;if(bos(L[k])||bos(R[k])||L[k]===R[k]||kim(L[k])===kim(R[k])||B[k]!==undefined&&(B[k]===L[k]||B[k]===R[k]))continue;
   const es=[0,1,2,3].find(j=>!bos(R['bordo_h'+j])&&kim(R['bordo_h'+j])===kim(L[k])),y=es??[0,1,2,3].find(j=>bos(L['bordo_h'+j])&&bos(R['bordo_h'+j]));if(y===undefined||y===i)continue;const t=L['bordo_h'+y];L['bordo_h'+y]=L[k];L[k]=es!==undefined&&!bos(t)?t:null;if(L[k]===null)delete L[k];}}
 /** L cihaz, B son ortak hâl, R hesap; hepsi {anahtar: metin}. Dönen: yeni ortak hâl */
 function esle(L,B,R){L={...L};kahramanlar(L,B,R);const Y={};for(const k of new Set([...Object.keys(L),...Object.keys(R),...Object.keys(B)])){if(!bizim(k))continue;const v=birlestir(k,k in B?B[k]:undefined,k in L?L[k]:null,k in R?R[k]:null);if(v!=null)Y[k]=v;else if(k in R||k in B)Y[k]=null;}return Y;}
 const API=root.SPKOYUN={esle,birlestir,bizim,ON,EK};
 if(typeof module!=='undefined'&&module.exports){module.exports=API;}
 if(typeof document==='undefined')return;
 // ---- cihaz
 const depo=()=>{try{return root.localStorage;}catch{return null;}},ls=depo();if(!ls)return;
 const topl=()=>{const o={};try{for(let i=0;i<ls.length;i++){const k=ls.key(i);if(bizim(k))o[k]=ls.getItem(k);}}catch{}return o;},koy=(k,v)=>{try{if(v==null)ls.removeItem(k);else ls.setItem(k,v);return true;}catch{return false;}};
 const okuZ=()=>{const z=coz(ls.getItem(Z)||'');return nesne(z)&&nesne(z.b)?{uid:z.uid||'',b:z.b,p:nesne(z.p)?z.p:{}}:{uid:'',b:{},p:{}};},yazZ=()=>koy(Z,JSON.stringify(S));
 let S=okuZ(),durum='misafir',sonY=0,sonO=0,is=null,ilk=null,dokun=0,timer=0;
 // Açık oyunun elindeki kayıt değiştirilmez; yeni hâl bekler, oyun kapanınca yerine konur
 const acik=()=>{const f=document.getElementById('dogaFrame');if(f)return f.getAttribute('src')?EK[(f.dataset.game||'').split('/')[0]]||'':'';return root.SPKOYUN_BURADA||'';};
 const mesgul=k=>{const a=acik();return !!a&&(a===OKUL?k===OKUL:k.startsWith(a+'_'));};
 function bekleyen(){let n=0;for(const k in S.p){if(mesgul(k)&&!API.basta)continue;const l=ls.getItem(k),b=k in S.b?S.b[k]:null;if(l===b){koy(k,S.p[k]);S.b[k]=S.p[k];n++;}delete S.p[k];}if(n)yazZ();return n;}
 const kirli=()=>{const L=topl();for(const k in L)if(L[k]!==(S.b[k]??null))return true;for(const k in S.b)if(S.b[k]!=null&&!(k in L)&&!(k in S.p))return true;return false;};
 const belge=c=>c.fb.doc(c.fb.db,'gameSaves',c.me.uid),coz2=s=>{const d=s.exists()?coz(s.data().data):null;return nesne(d?.k)?d.k:{};};
 function sakla(uid){const L=topl();if(Object.keys(L).length)koy(YEDEK+uid,JSON.stringify({L,b:S.b}));for(const k in L)koy(k,null);} // hesap değişince önceki kişinin kaydı cihazda ayrı durur
 function sahip(uid){ // cihazdaki kayıt kimin?
  if(S.uid===uid)return;if(S.uid)sakla(S.uid);const y=coz(ls.getItem(YEDEK+uid)||''),mis=S.uid?{}:topl();
  S={uid,b:{},p:{}};if(nesne(y?.L)){S.b=nesne(y.b)?y.b:{};const Y=esle(mis,{},y.L);for(const k in Y)koy(k,Y[k]);koy(YEDEK+uid,null);}yazZ();
 }
 function cikis(){if(!S.uid)return;const u=S.uid;sakla(u);S={uid:'',b:{},p:{}};yazZ();durum='misafir';boya();if(root.SPKOYUN_BURADA)root.location?.reload();}
 async function esitle(){
  if(is)return is;const c=root.DOGA_CTX?.()||{};if(!c.me||!c.fb||c.me.isAnonymous)return;const uid=c.me.uid;
  return is=(async()=>{try{
   let R;const ref=belge(c);if(c.fb.getDocFromServer)R=coz2(await c.fb.getDocFromServer(ref));else R=coz2(await c.fb.getDoc(ref));
   if((root.DOGA_CTX?.()||{}).me?.uid!==uid)return;sahip(uid);const L=topl();let Y=esle(L,S.b,R);
   if(Object.keys(Y).some(k=>(Y[k]??null)!==(R[k]??null))){
    const veri=y=>{const s=JSON.stringify({v:1,k:y});if(s.length>880000)throw Object.assign(Error('buyuk'),{code:'spk/buyuk'});return s;};
    if(c.fb.runTransaction)Y=await c.fb.runTransaction(c.fb.db,async t=>{const y=esle(L,S.b,coz2(await t.get(ref)));t.set(ref,{data:veri(y),updatedAt:c.fb.serverTimestamp()});return y;});else await c.fb.setDoc(ref,{data:veri(Y),updatedAt:c.fb.serverTimestamp()});
    sonY=Date.now();
   }
   let deg=0;for(const k in Y){const v=Y[k]??null,simdi=ls.getItem(k),l=k in L?L[k]:null;if(simdi===v){S.b[k]=v;delete S.p[k];continue;}if(simdi!==l){S.b[k]=l;S.p[k]=v;continue;} // bu arada oyun yeni kayıt yazdı
     if(mesgul(k)&&(dokun||document.getElementById('dogaFrame'))){S.b[k]=l;S.p[k]=v;}else{koy(k,v);S.b[k]=v;delete S.p[k];if(mesgul(k))deg++;}}
   yazZ();durum='tamam';sonO=Date.now();if(deg&&root.SPKOYUN_BURADA&&!dokun)root.location.reload();
  }catch(e){durum=e?.code==='permission-denied'?'kural':e?.code==='spk/buyuk'?'buyuk':'cevrimdisi';}finally{is=null;boya();}})();
 }
 // ---- durum yazısı (oyun çubuğu ve uygulamadaki hesap penceresi)
 API.yazi=()=>({misafir:'💾 İlerlemen bu cihazda. Giriş yaparsan her cihazda sürer.',tamam:'☁️ İlerlemen hesabına kaydedildi',cevrimdisi:'💾 Bağlantı gelince hesabına kaydedilecek',kural:'💾 İlerlemen bu cihazda',buyuk:'💾 İlerlemen bu cihazda'})[durum]||'';
 API.kisa=()=>durum==='tamam'?'☁️ Kayıtlı':'💾 Bu cihazda';
 function boya(){for(const e of document.querySelectorAll('[data-oyunkayit]')){e.textContent=e.dataset.oyunkayit==='kisa'?API.kisa():API.yazi();e.title=API.yazi();e.setAttribute('aria-label',API.yazi());}}
 API.boya=boya;API.durum=()=>durum;API.esitle=esitle;
 /** Oyun açılmadan önce: hesaptaki son hâl gelsin (en çok 3 sn beklenir) */
 API.hazir=()=>{const c=root.DOGA_CTX?.()||{};bekleyen();if(c.authReady&&(!c.me||c.me.isAnonymous)||durum==='kural')return null;if(durum==='tamam'&&Date.now()-sonO<20000&&!kirli())return null;const son=Date.now()+3000;return Promise.race([(async()=>{while(!(root.DOGA_CTX?.()||{}).authReady&&Date.now()<son)await new Promise(r=>setTimeout(r,60));await esitle();bekleyen();})(),new Promise(r=>setTimeout(r,3000))]);};
 API.sil=()=>{for(const k in topl())koy(k,null);koy(YEDEK+S.uid,null);koy(Z,null);S={uid:'',b:{},p:{}};}; // hesap silinince
 API.basta=1;bekleyen();API.basta=0;
 function bak(){const c=root.DOGA_CTX?.()||{};if(!c.authReady)return;if(!c.me||c.me.isAnonymous){if(S.uid)cikis();ilk=null;return;}if(ilk!==c.me.uid){ilk=c.me.uid;durum='cevrimdisi';esitle();return;}if(durum==='kural')return;if(!acik())bekleyen();const n=Date.now();if(kirli()&&n-sonY>(acik()?60000:15000)&&n-sonO>10000)esitle();}
 timer=root.setInterval(bak,3000);root.addEventListener?.('hashchange',()=>root.setTimeout(()=>{if(kirli()&&durum!=='kural')esitle();else if(!acik())bekleyen();},300));
 document.addEventListener('visibilitychange',()=>{if(durum==='kural'||durum==='misafir')return;if(document.hidden?kirli():Date.now()-sonO>60000)esitle();});for(const t of ['pointerdown','keydown'])document.addEventListener(t,()=>{dokun=1;},true);
 API.dur=()=>root.clearInterval(timer);
})(typeof window!=='undefined'?window:globalThis);
