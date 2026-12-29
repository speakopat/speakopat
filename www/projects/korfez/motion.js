'use strict';
let remains=[],lastStrike=-1,combo=0,punchBuffer=false;
const clamp01=t=>clamp(t,0,1);
function impact(level=.5,hit=true){
 if(!audioCtx)return;
 let ctx=audioCtx,t=ctx.currentTime,n=Math.floor(ctx.sampleRate*.19),b=ctx.createBuffer(1,n,ctx.sampleRate),data=b.getChannelData(0),last=0;
 for(let i=0;i<n;i++){
  let u=i/n;last=.73*last+.27*(Math.random()*2-1);
  data[i]=level*(hit?(last*2.4+sin(110*u-54*u*u)*.68)*Math.exp(-6*u):last*sin(pi*u)*.73)
 }
 let src=ctx.createBufferSource();src.buffer=b;src.connect(typeof audioFX!=='undefined'&&audioFX.sfxBus?audioFX.sfxBus:ctx.destination);src.start(t)
}
function beginStrike(m,which){
 m.fight={age:0,duration:which===2?.56:.43,which,landed:false};m.guard=1.28;
 impact(.36,false)
}
function tickStrike(m,dt,hit){
 if(m.guard)m.guard=max(0,m.guard-dt);
 if(m.stagger)m.stagger=max(0,m.stagger-dt);
 let f=m.fight;if(!f)return;
 f.age+=dt;let t=f.age/f.duration;
 if(!f.landed&&t>=.47){f.landed=true;hit(f.which)}
 if(t>=1)m.fight=null
}
function recoil(a,yaw,force){
 a.model.fight=null;a.model.stagger=.35;a.shove=new V(-sin(yaw),0,-cos(yaw)).multiplyScalar(force)
}
function pushBack(a,dt){
 if(!a.shove)return;
 let p=a.model.root.position,q=p.clone().addScaledVector(a.shove,dt);
 if(canStand(q.x,q.z))p.copy(q);
 a.shove.multiplyScalar(Math.exp(-8*dt));if(a.shove.lengthSq()<.001)a.shove=null
}
function melee(m,yaw,which=0){
 let who,closest=1.78,p=m.root.position;
 for(let a of (encounter.length?encounter:people)){
  if(a.down||!a.model.root.visible)continue;
  let q=a.model.root.position,d=dist(p,q);
  if(d>=closest||abs(q.y-p.y)>1||-(q.x-p.x)*sin(yaw)-(q.z-p.z)*cos(yaw)<d*.57)continue;
  if(block((p.x+q.x)/2,(p.z+q.z)/2,.07,false,1))continue;
  who=a;closest=d
 }
 if(who)strikeHit(who,yaw,which===2?2:1,which===2?5:3.2)
}
function strikeHit(a,yaw,damage,force,byPlayer=true){
 if(a.down)return;
 impact(.78);let enemy=encounter.includes(a);
 if(byPlayer&&!enemy&&!heat)alertPolice();
 a.hp=(a.hp??2)-damage;
 if(byPlayer&&enemy){hitTimer=.17;if(a.hp<=0)killUntil=clock+.38}
 if(a.hp>0){recoil(a,yaw,force*.65);return}
 fall(a,yaw,force)
}
// Verlet particles for pelvis, chest, head, two knees, two feet, two elbows and wrists.
function fall(a,yaw,power){
 let m=a.model,p=m.root.position,f=new V(-sin(yaw),0,-cos(yaw)),r=new V(-f.z,0,f.x);
 a.down=true;m.fight=null;m.root.visible=true;m.root.rotation.y=yaw+pi;
 let nodes=[],links=[];
 function node(x,h,z,radius,impulse){
  let pos=p.clone().addScaledVector(f,z).addScaledVector(r,x);pos.y=h;
  nodes.push({pos,last:pos.clone().addScaledVector(f,-power*impulse/60).addScaledVector(r,x*.006),radius})
 }
 node(0,.94,0,.15,.48);node(0,1.43,.067,.177,1);node(0,1.68,.012,.126,1.1);
 for(let s of [-1,1]){
  node(s*.123,.50,-.102,.10,.15);node(s*.174,.105,s*.104,.08,.045);
  node(s*.32,1.18,s*.11,.092,.65);node(s*.42,1.05,-.158,.062,.33)
 }
 function link(i,j,len=nodes[i].pos.distanceTo(nodes[j].pos),k=1){links.push([nodes[i],nodes[j],len,k])}
 link(0,1);link(1,2);link(0,2,.742,.85);
 for(let i of [3,7]){
  link(0,i);link(i,i+1);link(0,i+1,.856,.43);link(1,i,.917,.49);link(1,i+1,1.33,.61);
  link(1,i+2);link(i+2,i+3);link(1,i+3,.602,.21);link(0,i+2,.52,.24);link(2,i+2,.532,.34)
 }
 link(3,7,.344);link(4,8,.553,.25);link(5,9,.72,.35);link(6,10,1.22,.21);
 m.rag={nodes,links,time:0,yaw,actor:a,acc:0};remains.push(m);
 if(remains.length>16)discardBody(remains.shift());
}
function discardBody(m){
 characters.delete(m);m.root.removeFromParent();
 let i=people.findIndex(a=>a.model===m);if(i>=0)people.splice(i,1)
}
function fallStep(dt){
 for(let m of remains){
  let a=m.rag;m.root.visible=room<0&&dist(here(),m.root.position)<72;
  if(a.time>=3)continue;
  a.acc+=dt;
  while(a.acc>=1/60-1e-9){
   a.acc-=1/60;a.time+=1/60;
   for(let b of a.nodes){
    let vel=b.pos.clone().sub(b.last).multiplyScalar(.991);b.last.copy(b.pos);
    vel.y-=9.81/3600;b.pos.add(vel)
   }
   let delta=new V();
   for(let n=0;n<8;n++){
    for(let [u,v,l,k] of a.links){
     delta.subVectors(u.pos,v.pos);let d=max(.0001,delta.length());delta.multiplyScalar(.5*k*(1-l/d));
     u.pos.sub(delta);v.pos.add(delta)
    }
    for(let b of a.nodes){
     let p=b.pos;
     if(p.y<b.radius){p.y=b.radius;b.last.y=p.y+(p.y-b.last.y)*.14;b.last.x=lerp(b.last.x,p.x,.19);b.last.z=lerp(b.last.z,p.z,.19)}
     if(n===7&&block(p.x,p.z,.08,false,p.y)){p.x=b.last.x;p.z=b.last.z}
    }
   }
   let p=a.nodes[0].pos;m.root.position.set(p.x,0,p.z)
  }
 }
}
function applyFall(m){
 const {pivot,bind}=m.rig,b=m.rag.nodes,dir=(i,j)=>b[j].pos.clone().sub(b[i].pos).normalize(),up=dir(0,1);
 pivot.visible=true;pivot.position.set(0,0,0);pivot.quaternion.identity();
 const local=up.clone().applyAxisAngle(vecUp,-m.root.rotation.y);
 pivot.rotation.x=Math.atan2(local.z,local.y);
 pivot.rotation.z=-Math.asin(clamp(local.x,-.95,.95));
 const delta=b[0].pos.clone().sub(bind.Hips.getWorldPosition(new V())).applyAxisAngle(vecUp,-m.root.rotation.y);
 pivot.position.copy(delta);
 for(let i of [3,7]){
  let k=i===3?'Left':'Right';
  for(let [j,l,from,to] of [['UpLeg','Leg',0,i],['Leg','Foot',i,i+1],['Arm','ForeArm',1,i+2],['ForeArm','Hand',i+2,i+3]])boneDirection(bind[k+j],bind[k+l],dir(from,to),1)
 }
 boneDirection(bind.neck,bind.Head,dir(1,2),.8)
}
let airBlend=0,landSquash=0,peakAirY=0;
const _apVec=new V();
function actPose(m,dt){
 let {bind:b,pivot}=m.rig,is=m===player;
 if(m.rag){applyFall(m);return}
 let t=clock*1.97+m.root.position.x*.7,st=m.stagger?sin(m.stagger*pi/.35):is&&hurt?.25:0;
 let f=m.fight,phase=f?f.age/f.duration:0;
 let hit=phase<.21?0:phase<.48?Math.sin((phase-.21)/.27*pi/2):Math.pow(clamp01(1-(phase-.48)/.52),1.5);
 let lead=f?.which===1?-1:1,guard=m.guard||f||is&&aiming&&!weapon;
 if(is&&roll)return;
 let spine=b.Spine02||b.Spine,neck=b.neck||b.Head;
 if(spine)spine.rotation.x+=.016*sin(t)+.23*st;
 if(neck){neck.rotation.y+=.052*sin(t*.73);neck.rotation.x+=.018*cos(t)+.21*st}
 if(is&&ride&&['moto','bike'].includes(ride.kind))guard=false;
 // Smooth jump arc & landing absorption
 if(is&&!ride&&!board&&!swim){
  const inAir=actor.position.y>.03;
  if(inAir)peakAirY=max(peakAirY,actor.position.y);
  else if(peakAirY>.12){landSquash=clamp(peakAirY*1.15,.38,.95);peakAirY=0}
  airBlend=lerp(airBlend,inAir?1:0,1-Math.exp(-dt*16));
  landSquash=max(0,landSquash-dt*5.5);
  if(airBlend>.02){
   const rise=clamp(jumpV/4.8,-1,1);
   if(spine)spine.rotation.x+=(.16+.12*max(0,rise))*airBlend;
   if(b.LeftUpLeg)b.LeftUpLeg.rotation.x-=(.52+.28*max(0,rise))*airBlend;
   if(b.LeftLeg)b.LeftLeg.rotation.x+=(.78+.38*max(0,rise))*airBlend;
   if(b.RightUpLeg)b.RightUpLeg.rotation.x-=(.22-.18*min(0,rise))*airBlend;
   if(b.RightLeg)b.RightLeg.rotation.x+=(.55+.2*max(0,rise))*airBlend;
  }
 }
 // 3-hit melee combo torso follow-through
 if(f){
  let turnAmt=lead*((f.which===2?.82:.64)*hit-.24*sin(pi*phase));
  if(spine)spine.rotation.y+=turnAmt;
  if(b.Spine&&b.Spine!==spine)b.Spine.rotation.y+=turnAmt*.45;
  pivot.position.z-=.20*hit;pivot.rotation.x-=(f.which===2?.16:.11)*hit;
 }
 // Smooth guard transition & swimming strokes + flutter-kick
 m.rig.guardMix=lerp(m.rig.guardMix||0,guard&&!st&&(!is||!weapon)?1:0,1-Math.exp(-dt*13));
 const gm=m.rig.guardMix;
 const swimMoving=is&&swim&&(keys.KeyW||keys.KeyS||keys.KeyA||keys.KeyD);
 if(is&&swim){
  const kick=sin(clock*(swimMoving?9:3))*(swimMoving?.34:.1);
  if(b.LeftUpLeg)b.LeftUpLeg.rotation.x+=kick;
  if(b.RightUpLeg)b.RightUpLeg.rotation.x-=kick;
  if(b.LeftLeg)b.LeftLeg.rotation.x+=max(0,-kick)*.8+.15;
  if(b.RightLeg)b.RightLeg.rotation.x+=max(0,kick)*.8+.15;
 }
 const yaw=m.root.rotation.y;
 for(let s of [-1,1]){
  let k=s===1?'Right':'Left',u=b[k+'Arm'],l=b[k+'ForeArm'],h=b[k+'Hand'];
  let world=(x,y,z)=>_apVec.set(s*x,y,-z).applyAxisAngle(vecUp,yaw);
  if(is&&swim){
   let a=clock*(swimMoving?4.2:1.9)+(swimMoving?s*1.571:0);
   let reach=swimMoving?1:.45;
   boneDirection(u,l,world(.38,cos(a)*reach,sin(a)*reach),1);
   boneDirection(l,h,world(.22,cos(a-.65)*reach,sin(a-.65)*reach),1)
  }else if(is&&board){
   let q=sin(pi*clamp01(board.t));boneDirection(u,l,world(.15,-.55,.88),q);boneDirection(l,h,world(.15,.07,1),q)
  }else if(is&&ride?.kind&&m.root.visible){
   boneDirection(u,l,world(.07,-.87,.53),1);boneDirection(l,h,world(.03,-.24,1),1)
  }else if(is&&airBlend>.05&&!weapon){
   const lift=clamp(jumpV/4.8,-1,1);
   boneDirection(u,l,world(.32,-.45+.38*lift,.28),airBlend*.75);
   boneDirection(l,h,world(.18,-.15+.45*lift,.52),airBlend*.75)
  }else if(gm>.02){
   let w=s===lead?hit:0,hook=f?.which===2&&s===lead?.67*sin(pi*phase):0;
   boneDirection(u,l,world(.19+hook,-.82+.9*w,.47+.53*w),gm);
   boneDirection(l,h,world(-.21-.73*hook,.92-.85*w,.42+.58*w),gm)
  }
 }
}
