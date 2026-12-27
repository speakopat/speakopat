'use strict';
const search={center:new V(),radius:44,seen:false,outside:0,path:[],next:0,stuck:0,lastPos:new V()};
let immortal=false,unlimited=false,agile=false;
function resetSearch(){
 heat=caught=search.outside=search.stuck=0;search.seen=false;patrol.root.visible=false
}
function startSearch(){
 if(room>=0)return;
 let p=here(),first=!heat;
 heat=min(5,heat+1);caught=search.outside=search.stuck=0;search.center.copy(p);search.seen=true;
 search.next=0;search.radius=32+heat*13;
 if(first){
  let spawn=projection({x:p.x,z:p.z+29});
  if(dist(spawn,p)<12)spawn=projection({x:p.x,z:p.z-29});
  patrol.root.position.set(spawn.x,0,spawn.z);
  search.lastPos.copy(patrol.root.position)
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
 // Keep patrol from overlapping/pinning the player's car
 if(ride&&!ride.kind&&d<4.4){
  let ux=q.x-p.x,uz=q.z-p.z,ul=hypot(ux,uz)||1;
  let nx=q.x+(ux/ul)*(4.6-d+.25),nz=q.z+(uz/ul)*(4.6-d+.25);
  if(!block(nx,nz,.9,true))q.set(nx,0,nz);
 }
 while(s.path.length&&dist(q,s.path[0])<3.6)s.path.shift();
 let to=visible&&d<16||!s.path.length?s.center:s.path[0],a=Math.atan2(q.x-to.x,q.z-to.z);
 let stopDist=ride&&!ride.kind?5.6:(visible?3.5:2.1);
 let velocity=dist(q,s.center)>stopDist?(visible?9.5+heat*1.7:8.5):0;
 let moved=false;
 if(velocity>0){
  for(let offset of [0,.42,-.42,.85,-.85,1.35,-1.35,1.9,-1.9,2.5,-2.5]){
   let dir=a+offset,x=q.x-sin(dir)*dt*velocity,z=q.z-cos(dir)*dt*velocity;
   if(ride&&!ride.kind&&hypot(x-p.x,z-p.z)<4.5&&hypot(x-p.x,z-p.z)<d)continue;
   if(!block(x,z,.94,true)&&!carHit(x,z,.76,patrol)){
    q.set(x,0,z);patrol.a=patrol.root.rotation.y=turn(patrol.a,dir,dt*7.5);
    for(let tire of patrol.tires)tire.rotation.x-=velocity*dt*2.9;
    moved=true;break
   }
  }
  if(!moved||dist(q,s.lastPos)<.28){
   s.stuck+=dt;
   if(s.stuck>1.15){
    s.stuck=0;
    let targetPt=s.path[0]||projection({x:lerp(q.x,s.center.x,.35),z:lerp(q.z,s.center.z,.35)});
    let cand=projection(targetPt);
    if(hypot(cand.x-p.x,cand.z-p.z)<8.5){
     let ang=Math.atan2(q.z-p.z,q.x-p.x);
     cand=projection({x:p.x+cos(ang)*14,z:p.z+sin(ang)*14});
    }
    if(!block(cand.x,cand.z,.95,true)&&!carHit(cand.x,cand.z,.8,patrol)){
     q.set(cand.x,0,cand.z);s.next=0;
    }
    s.lastPos.copy(q)
   }
  }else{
   s.stuck=0;s.lastPos.copy(q)
  }
 }else{s.stuck=0;s.lastPos.copy(q)}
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

