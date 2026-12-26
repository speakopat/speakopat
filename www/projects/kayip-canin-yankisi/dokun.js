'use strict';
// Dokunmatik kontroller: solda yürüme çubuğu, sağda saldırı ve beceri düğmeleri. Kamera sahne.js içinde parmakla döner.
const Dokun=(()=>{
const D={x:0,z:0,ac:false,ayar:localStorage.getItem('b105dokun')||'oto'},el=(t,id,h='')=>{const e=document.createElement(t);e.id=id;e.innerHTML=h;document.body.append(e);return e};
const kol=el('div','cubuk','<i></i>'),top=kol.firstChild;kol.setAttribute('aria-hidden','true');
function kur(){
 D.ac=D.ayar==='acik'||D.ayar!=='kapali'&&(D.gordu||matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0&&Math.min(screen.width,screen.height)<600);
 document.body.classList.toggle('dokun',D.ac);if(!D.ac)birak()
}
let parmak=null;
function birak(){parmak=null;D.x=D.z=0;top.style.transform='';kol.classList.remove('tut')}
function cek(e){
 const r=kol.getBoundingClientRect(),R=r.width/2;let x=e.clientX-r.left-R,z=e.clientY-r.top-R;const d=Math.hypot(x,z),k=d>R*.72?R*.72/d:1;
 x*=k;z*=k;top.style.transform='translate('+x+'px,'+z+'px)';
 if(d<R*.18)D.x=D.z=0;else{D.x=(e.clientX-r.left-R)/d;D.z=(e.clientY-r.top-R)/d}
}
kol.addEventListener('pointerdown',e=>{e.preventDefault();if(parmak!==null)return;parmak=e.pointerId;try{kol.setPointerCapture(parmak)}catch{}kol.classList.add('tut');cek(e)});
kol.addEventListener('pointermove',e=>{if(e.pointerId===parmak)cek(e)});
for(const t of ['pointerup','pointercancel','lostpointercapture'])kol.addEventListener(t,e=>{if(e.pointerId===parmak)birak()});
addEventListener('blur',birak);
// İlk dokunuşta kendiliğinden açılır (akıllı tahta, dokunmatik dizüstü)
addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&!D.gordu){D.gordu=true;kur()}},true);
// Sayfa kaymaz ve büyümez; pencerelerin içi kayar
document.addEventListener('touchmove',e=>{if(e.touches.length>1||!e.target.closest?.('dialog,#saved,#desc,.duelCard,input'))e.preventDefault()},{passive:false});
for(const t of ['gesturestart','gesturechange'])document.addEventListener(t,e=>e.preventDefault(),{passive:false});
D.sec=a=>{D.ayar=a;localStorage.setItem('b105dokun',a);kur()};
/** Başka parmak çubuktayken de çalışsın diye düğmeler basar basmaz tepki verir */
D.bas=(kutu,f)=>{let son=0;
 kutu.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')return;const b=e.target.closest('button');if(!b||b.disabled)return;e.preventDefault();son=performance.now();f(b);b.classList.add('basili');setTimeout(()=>b.classList.remove('basili'),130)});
 kutu.addEventListener('click',e=>{if(performance.now()-son<700)return;const b=e.target.closest('button');if(b)f(b)})};
D.tam=()=>{const d=document;if(d.fullscreenElement)d.exitFullscreen?.();else d.documentElement.requestFullscreen?.().catch(()=>{})};
kur();return D
})();
