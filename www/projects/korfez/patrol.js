'use strict';
const search={center:new V(),radius:44,seen:false,outside:0,path:[],next:0};
let immortal=false,unlimited=false,agile=false;
function resetSearch(){
 heat=caught=search.outside=0;search.seen=false;patrol.root.visible=false
}
function startSearch(){
 if(room>=0)return;
 let p=here(),first=!heat;
 heat=min(5,heat+1);caught=search.outside=0;search.center.copy(p);search.seen=true;
 search.next=0;search.radius=32+heat*13;
 if(first){
  let spawn=projection({x:p.x,z:p.z+29});
  if(dist(spawn,p)<12)spawn=projection({x:p.x,z:p.z-29});
  patrol.root.position.set(spawn.x,0,spawn.z)
 }
 patrol.root.visible=true;sfx('alarm')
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
 if(!heat){patrol.root.visible=false;return}
 let p=here(),q=patrol.root.position,d=dist(p,q),s=search;
 patrol.root.visible=room<0;let range=(nightU.value>.66?29:36)+heat*4;
 let visible=room<0&&d<range&&p.y<14&&lineClear(q,p,cover?.79:1.43);
 if(visible){s.center.copy(p);s.outside=0}
 s.seen=visible;arrestCheckV2(dt,d);if(!heat)return;
 if((room<0&&dist(p,s.center)>s.radius)||room>=0){
  if(!visible)s.outside+=dt;
  if(s.outside>4+heat){resetSearch();notify(say('Takip sona erdi','You lost the patrol'));sfx('clear');return}
 }else s.outside=0;
 if(room>=0)return;
 if(clock>=s.next){
  s.next=clock+.68;
  s.path=directions(q,s.center);
 }
 while(s.path.length&&dist(q,s.path[0])<3.4)s.path.shift();
 let to=visible||!s.path.length?s.center:s.path[0],a=Math.atan2(q.x-to.x,q.z-to.z);
 let velocity=dist(q,s.center)>(visible?3.6:2.1)?(visible?9+heat*1.85:8):0;
 for(let offset of [0,.73,-.73,1.4,-1.4]){
  let dir=a+offset,x=q.x-sin(dir)*dt*velocity,z=q.z-cos(dir)*dt*velocity;
  if(!block(x,z,.96,true)&&!carHit(x,z,.8,patrol)){
   q.set(x,0,z);patrol.a=patrol.root.rotation.y=turn(patrol.a,dir,dt*6.5);
   for(let tire of patrol.tires)tire.rotation.x-=velocity*dt*2.9;break
  }
 }
}
function searchText(){
 return caught>.38?say('Yakalanma ','Arrest ')+Math.ceil(4-caught)+' s':search.seen?say('Görüşü kes','Break sight'):search.outside?say('Saklan ','Stay clear ')+Math.ceil(4+heat-search.outside)+' s':say('Çemberden çık','Leave the zone')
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

