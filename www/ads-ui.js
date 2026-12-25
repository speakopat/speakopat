(function(){
'use strict';
const cfg=window.SPK_ADS_CONFIG||{},native=()=>!!window.Capacitor?.isNativePlatform?.();
let adult=sessionStorage.getItem('spk.ads.eligibility')||'',opt=false,plugin=null,slot=null,consent=false,seq=0;
const allowedPage=()=>['','home','learn'].includes(location.hash.slice(1));
const guest=()=>window.CLOUD?.guestReady?.()===true;
const eligible=()=>adult==='adult'&&opt&&guest()&&allowedPage();
const footer=document.querySelector('.social-footer');
if(!footer)return;
if(native()&&!window.Capacitor?.isPluginAvailable?.('Monetization'))return; // mağaza paketinde reklam bileşeni yok, düğmesi de görünmez
const button=document.createElement('button');button.type='button';button.className='install-guide-button';button.textContent='Reklam ayarları';footer.querySelector('.social-links').appendChild(button);
const dialog=document.createElement('dialog');dialog.className='install-guide';dialog.setAttribute('aria-label','Reklam ayarları');document.body.appendChild(dialog);
function settings(){
 dialog.innerHTML='<h2>Reklam ayarları</h2><p>Reklamlar yalnızca oturumda 18 yaş ve üzeri olduğunu belirten misafirler için ana sayfa ve Learn bölümünde açılabilir. Okul ve etkinlik ekranlarında gösterilmez.</p>'+
 '<form><label>Yaşınız <input name="age" type="number" min="1" max="120" required autocomplete="off"></label><p><label><input type="checkbox" name="enable"> Uygun olduğumda reklam göster</label></p><button class="btn">Kaydet</button></form>'+
 '<p data-ad-status role="status"></p><div class="row"><button type="button" class="btn sm alt" data-ad-privacy>Gizlilik tercihleri</button><button type="button" class="btn sm alt" data-ad-close>Kapat</button></div>';
 dialog.querySelector('form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),age=Number(f.get('age'));adult=age>=18?'adult':'minor';opt=adult==='adult'&&f.has('enable');sessionStorage.setItem('spk.ads.eligibility',adult);dialog.close();update();};
 dialog.querySelector('[data-ad-close]').onclick=()=>dialog.close();
 dialog.querySelector('[data-ad-privacy]').onclick=async()=>{if(native()&&plugin){try{await plugin.privacy();}catch{}}else if(typeof window.SPKAdsOpenPrivacy==='function')window.SPKAdsOpenPrivacy();else dialog.querySelector('[data-ad-status]').textContent='Gizlilik seçenekleri, yayıncı izin sistemi yapılandırılınca açılır.';};
}
button.onclick=()=>{settings();dialog.showModal();};
function remove(){if(slot){slot.remove();slot=null;}document.body.classList.remove('spk-native-ad');if(plugin)plugin.hide().catch(()=>{});}
function validWeb(){return /^ca-pub-\d{16}$/.test(cfg.webPublisher||'')&&/^\d{10}$/.test(cfg.webSlot||'');}
function loadScript(){
 if(document.querySelector('script[data-spk-adsense]'))return;
 const s=document.createElement('script');s.async=true;s.crossOrigin='anonymous';s.dataset.spkAdsense='';
 s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+encodeURIComponent(cfg.webPublisher);document.head.appendChild(s);
}
function tcf(){
 if(typeof window.__tcfapi!=='function'||!validWeb())return;
 window.__tcfapi('addEventListener',2,(d,ok)=>{
  const next=!!(ok&&d&&['tcloaded','useractioncomplete'].includes(d.eventStatus)&&(d.gdprApplies===false||(d.purpose?.consents?.[1]&&d.vendor?.consents?.[755])));
  if(consent!==next){consent=next;update(false);}
 });
}
let tcfStarted=false;
async function update(startTcf=true){
 const n=++seq;
 if(!eligible()){remove();return;}
 if(native()){
  if(!window.Capacitor?.isPluginAvailable?.('Monetization'))return;
  try{plugin=plugin||(await import('./vendor/capacitor-core.js')).registerPlugin('Monetization');await plugin.show();if(n!==seq||!eligible()){await plugin.hide();return;}document.body.classList.add('spk-native-ad');}catch{remove();}
  return;
 }
 if(!validWeb())return;
 if(startTcf&&!tcfStarted&&typeof window.__tcfapi==='function'){tcfStarted=true;tcf();}
 if(!consent){remove();return;}
 if(slot)return;
 loadScript();slot=document.createElement('aside');slot.className='spk-web-ad';slot.setAttribute('aria-label','Reklam');
 const label=document.createElement('small');label.textContent='Reklam';slot.appendChild(label);
 const ins=document.createElement('ins');ins.className='adsbygoogle';ins.style.display='block';ins.dataset.adClient=cfg.webPublisher;ins.dataset.adSlot=cfg.webSlot;ins.dataset.adFormat='auto';slot.appendChild(ins);footer.before(slot);
 try{(window.adsbygoogle=window.adsbygoogle||[]).requestNonPersonalizedAds=1;window.adsbygoogle.push({});}catch{remove();}
}
window.addEventListener('spk-ads-cmp-ready',()=>update());
window.addEventListener('hashchange',()=>update());
document.addEventListener('spk-auth-changed',()=>update());
window.SPKADS={update};
})();