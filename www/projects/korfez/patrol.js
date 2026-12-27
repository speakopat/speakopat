'use strict';
const search={center:new V(),radius:44,seen:false,outside:0,path:[],next:0,stuck:0,sweep:0,destination:null};
const patrolLights=[
 glow(patrol.shell,-.26,1.62,.26,0x327cff,1.55,.66),
 glow(patrol.shell,.26,1.62,.26,0xff3438,1.55,.66)
];
let immortal=false,unlimited=false,agile=false;
function resetSearch(){
 heat=caught=search.outside=search.stuck=0;search.seen=false;patrol.root.visible=false
}
function startSearch(){
 if(room>=0)return;
 let p=here(),first=!heat;
 heat=min(5,heat+1);caught=search.outside=search.stuck=0;search.center.copy(p);search.seen=true;
 search.next=0;search.destination=null;search.sweep=0;search.radius=32+heat*13;
 if(first){
  let spawn=projection({x:p.x,z:p.z+29});
  if(dist(spawn,p)<12)spawn=projection({x:p.x,z:p.z-29});
  patrol.root.position.set(spawn.x,0,spawn.z);
  patrol.v=0
 }
 patrol.root.visible=true;sfx('alarm')
}
function lineClear(a,b,height=1.32,ignore=null,alsoIgnore=null){
 let n=Math.ceil(dist(a,b)*3);
 for(let i=1;i<n;i++){
  let x=lerp(a.x,b.x,i/n),z=lerp(a.z,b.z,i/n);
  if(block(x,z,.046,false,height))return false;
  if(ignore){const obstacle=carHit(x,z,.01,ignore);if(obstacle&&obstacle!==alsoIgnore)return false}
 }
 return true
}
function sweepPoint(s){
 const angle=patrol.a+(++s.sweep)*2.39996;
 const radius=min(26,s.radius*.56);
 return projection({x:s.center.x+cos(angle)*radius,z:s.center.z+sin(angle)*radius})
}
function patrolStep(dt){
 if(!heat){patrol.root.visible=false;return}
 const p=here(),q=patrol.root.position,d=dist(p,q),s=search;
 patrol.root.visible=room<0;
 const flashPhase=floor(clock*8)%6;
 patrolLights[0].visible=flashPhase===0||flashPhase===2;
 patrolLights[1].visible=flashPhase===3||flashPhase===5;
 const range=(nightU.value>.66?29:36)+heat*4;
 const visible=room<0&&d<range&&p.y<14&&lineClear(q,p,cover?.79:1.43,patrol,ride);
 if(visible){
  s.center.copy(p);s.outside=0;s.sweep=0;s.destination=null;
 }else if(room>=0||dist(p,s.center)>s.radius){
  s.outside+=dt;
  if(s.outside>4+heat){
   resetSearch();notify(say('Takip sona erdi','You lost the patrol'));sfx('clear');return
  }
 }else s.outside=0;
 s.seen=visible;
 arrestCheckV2(dt,d);
 if(!heat||room>=0)return;
 // Prevent patrol from ever overlapping/pinning the player's car
 if(ride&&!ride.kind&&d<4.6){
  let ux=q.x-p.x,uz=q.z-p.z,ul=hypot(ux,uz)||1;
  let nx=p.x+(ux/ul)*4.9,nz=p.z+(uz/ul)*4.9;
  if(!block(nx,nz,.9,true))q.set(nx,0,nz);
 }

 if(!visible){
  if(!s.destination)s.destination=projection(s.center);
  if(dist(q,s.destination)<4){s.destination=sweepPoint(s);s.next=0}
 }
 const goal=visible?s.center:s.destination;
 if(clock>=s.next){
  s.next=clock+.68;s.path=directions(q,goal)
 }
 while(s.path.length&&dist(q,s.path[0])<3.6)s.path.shift();
 const to=visible&&d<16||!s.path.length?goal:s.path[0];
 const bearing=Math.atan2(q.x-to.x,q.z-to.z);
 const gap=visible?(ride&&!ride.kind?5.4:3.5):3;
 const targetSpeed=dist(q,goal)>gap?(visible?11+heat*2:8.5):0;
 patrol.v=lerp(patrol.v,targetSpeed,1-Math.exp(-dt*4));
 const offsets=s.stuck>.48?[1.25,-1.25,1.8,-1.8,2.55,-2.55,pi,0]:[0,.42,-.42,.86,-.86,1.34,-1.34];
 let moved=false;
 if(patrol.v>.12&&targetSpeed){
  for(let offset of offsets){
   const direction=bearing+offset;
   const x=q.x-sin(direction)*dt*patrol.v,z=q.z-cos(direction)*dt*patrol.v;
   if(visible&&ride&&!ride.kind&&hypot(x-p.x,z-p.z)<5.15&&hypot(x-p.x,z-p.z)<d)continue;
   if(block(x,z,.94,true)||carHit(x,z,.76,patrol))continue;
   q.set(x,0,z);patrol.a=patrol.root.rotation.y=turn(patrol.a,direction,dt*7);
   for(let wheel of patrol.tires)wheel.rotation.x-=patrol.v*dt*2.9;
   moved=true;break
  }
 }
 s.stuck=targetSpeed&&!moved?s.stuck+dt:max(0,s.stuck-dt*.3);
 if(s.stuck>1.3){
  s.stuck=0;
  let cand=projection(s.path[0]||{x:lerp(q.x,goal.x,.35),z:lerp(q.z,goal.z,.35)});
  if(hypot(cand.x-p.x,cand.z-p.z)<8.5){
   let ang=Math.atan2(q.z-p.z,q.x-p.x);
   cand=projection({x:p.x+cos(ang)*14,z:p.z+sin(ang)*14});
  }
  if(!block(cand.x,cand.z,.95,true)&&!carHit(cand.x,cand.z,.8,patrol)){q.set(cand.x,0,cand.z);s.next=0}
 }
}
function searchText(){
 if(caught>.38)return say('Yakalanma ','Arrest ')+Math.ceil(4-caught)+' s';
 if(search.seen)return say('Görüşü kes','Break sight');
 if(search.outside)return say('Arama bitiyor ','Search ending ')+Math.ceil(4+heat-search.outside)+' s';
 return say('Devriye son konumunu arıyor','Patrol searching last known location')
}
function searchZone(c,s){
 if(!heat||room>=0)return;
 // Prevent patrol from ever overlapping/pinning the player's car
 if(ride&&!ride.kind&&d<4.6){
  let ux=q.x-p.x,uz=q.z-p.z,ul=hypot(ux,uz)||1;
  let nx=p.x+(ux/ul)*4.9,nz=p.z+(uz/ul)*4.9;
  if(!block(nx,nz,.9,true))q.set(nx,0,nz);
 }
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

