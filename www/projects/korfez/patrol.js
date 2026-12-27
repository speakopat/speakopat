'use strict';
const search={center:new V(),radius:44,seen:false,outside:0,path:[],next:0};
let immortal=false,unlimited=false,agile=false;
function resetSearch(){
 heat=caught=search.outside=0;search.seen=false;patrol.root.visible=false
}
function startSearch(){
 resetSearch();
}
function lineClear(a,b,height=1.32,ignore=null){
 let n=Math.ceil(dist(a,b)*3);
 for(let i=1;i<n;i++){
  let x=lerp(a.x,b.x,i/n),z=lerp(a.z,b.z,i/n);
  if(block(x,z,.046,false,height))return false;
  if(ignore&&carHit(x,z,.01,ignore))return false
 }
 return true
}
function patrolStep(dt){
 heat=caught=0;patrol.root.visible=false;return;
}
function searchText(){
 return ''
}
function searchZone(c,s){
 if(!heat||room>=0)return;
 c.save();c.beginPath();c.arc(search.center.x,search.center.z,search.radius,0,TAU);
 c.fillStyle=search.seen?'#ff3d513d':'#3084ff40';c.fill();
 c.lineWidth=2.7/s;c.strokeStyle=search.seen?'#ff6b70':'#64aaff';c.stroke();c.restore()
}
function extraCode(text){
 switch(text){
  case 'KASA':funds+=5000;save();break;
  case 'ZIRH':immortal=!immortal;break;
  case 'CEPHANE':unlimited=!unlimited;refillAll();break;
  case 'MARTI':agile=!agile;break;
  case 'SIREN':if(room<0)startSearch();else return false;break;
  case 'KORDON':$('reset').click();break;
  default:return false
 }
 return true
}
function sfx(kind){
 if(!audioCtx||!soundAlerts)return;
 let start=audioCtx.currentTime;
 const [freq,end,duration]=({alarm:[760,270,.36],clear:[420,940,.21],cash:[1520,1160,.15],door:[160,65,.13],fail:[220,82,.25],note:[810,610,.091],click:[1100,160,.047]})[kind]||[660,750,.1];
 let o=audioCtx.createOscillator(),g=audioCtx.createGain();
 o.type='triangle';o.frequency.setValueAtTime(freq,start);o.frequency.exponentialRampToValueAtTime(end,start+duration);
 g.gain.setValueAtTime(.0001,start);g.gain.linearRampToValueAtTime(.058,start+.008);g.gain.exponentialRampToValueAtTime(.0001,start+duration);
 o.connect(g);g.connect(typeof audioFX!=='undefined'&&audioFX.sfxBus?audioFX.sfxBus:audioCtx.destination);o.start(start);o.stop(start+duration)
}
let soundAlerts=saveData.alerts!==false;

