// iPad ve iPhone'da oyun oynarken sayfanın kaymasını, esnemesini ve iki parmakla büyümesini durdurur.
// Safari ve iPad'deki Chrome, CSS ile verilen kaydırma yasağına tam uymaz; bu yüzden dokunma olayı durdurulur.
// Kendi içinde kayan listeler, kaydırıcılar ve yazı kutuları çalışmaya devam eder.
(function(){
 'use strict';
 const YAZI='input,textarea,select,[contenteditable=""],[contenteditable=true]';
 // Parmağın gittiği yönde kayacak yeri olan bir kutu var mı?
 const kayar=(el,dx,dy,win)=>{const dik=Math.abs(dy)>=Math.abs(dx),kok=el?.ownerDocument;
  for(;el&&el!==kok.body&&el!==kok.documentElement;el=el.parentElement){
   const s=win.getComputedStyle(el);if(!/auto|scroll/.test(dik?s.overflowY:s.overflowX))continue;
   const yer=dik?el.scrollHeight-el.clientHeight:el.scrollWidth-el.clientWidth,at=dik?el.scrollTop:el.scrollLeft,d=dik?dy:dx;
   if(yer>1&&(d>0?at>0:at<yer-1))return true;}
  return false;};
 // doc: kilitlenecek belge; acik(): kilit şu an geçerli mi (yoksa hep geçerli)
 function kilitle(doc,acik){
  if(!doc||doc.__kilit)return;doc.__kilit=true;const win=doc.defaultView;let bas=null;const dur=e=>{if(e.cancelable)e.preventDefault();},var_=()=>!acik||acik();
  doc.addEventListener('touchstart',e=>{const t=e.touches[0];if(e.touches.length===1)bas={x:t.clientX,y:t.clientY};},{passive:true});doc.addEventListener('touchend',e=>{const t=e.touches[0];if(e.touches.length===1)bas={x:t.clientX,y:t.clientY};},{passive:true});
  doc.addEventListener('touchmove',e=>{if(!var_())return;if(e.touches.length>1)return dur(e);const t=e.touches[0],el=e.target?.closest?e.target:e.target?.parentElement;
   if(!bas||!el||el.closest(YAZI))return;const dx=t.clientX-bas.x,dy=t.clientY-bas.y;if((dx||dy)&&!kayar(el,dx,dy,win))dur(e);},{passive:false});
  for(const n of ['gesturestart','gesturechange'])doc.addEventListener(n,e=>{if(var_())dur(e);},{passive:false});
  // klavye kapanınca sayfa yukarıda kalmasın
  doc.addEventListener('focusout',()=>{if(var_())setTimeout(()=>{if(!doc.activeElement?.matches?.(YAZI)){win.scrollTo(0,0);if(win.parent!==win&&win.parent.document.documentElement.classList.contains('oyun-kilit'))win.parent.scrollTo(0,0);}},60);});
 }
 const cerceve=f=>{const yap=()=>{try{kilitle(f.contentDocument);}catch{}};f?.addEventListener?.('load',yap);};
 // Oyun sayfanın tamamını kaplarken arkadaki sayfa yerinden oynamaz; çıkınca eski yerine döner.
 let yer=0;const tam=on=>{const k=document.documentElement;if(!!on===k.classList.contains('oyun-kilit'))return;if(on)yer=window.scrollY||0;k.classList.toggle('oyun-kilit',!!on);window.scrollTo(0,on?0:yer);};
 window.SPKKILIT={kilitle,cerceve,tam};
 if(document.documentElement)kilitle(document,()=>document.documentElement.classList.contains('oyun-kilit'));
})();
