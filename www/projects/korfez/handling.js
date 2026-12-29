'use strict';
// Metres, seconds and radians. The chassis heading and travel direction diverge on low grip.
const beams=new T.SpotLight(0xffe8c1,0,34,.49,.68,1.42);
scene.add(beams,beams.target);
const traces=new T.InstancedMesh(plane,new T.MeshBasicMaterial({color:0x141321,transparent:true,opacity:.39,depthWrite:false}),140);
traces.frustumCulled=false;traces.count=0;scene.add(traces);
let skidIndex=0,shake=0;
function tyreMark(c){
 const p=c.root.position,a=c.a;
 if(!c.mark)c.mark=p.clone();
 let d=dist(p,c.mark);if(d<.24)return;
 if(d<1.6)for(let s of [-1,1]){
  const o=new T.Object3D();
  o.position.copy(c.mark).lerp(p,.5);o.position.x+=1.395*sin(a)+s*.87*cos(a);
  o.position.z+=1.395*cos(a)-s*.87*sin(a);o.position.y=.038;
  o.rotation.set(-pi*.5,c.travel,0,'YXZ');o.scale.set(.187,d+.052,1);o.updateMatrix();
  traces.setMatrixAt(skidIndex++%140,o.matrix);traces.count=min(140,skidIndex);traces.instanceMatrix.needsUpdate=true
 }
 c.mark.copy(p)
}
function handlingReset(c){
 c.turnInput=c.yawSpeed=c.pitchSpeed=c.swaySpeed=c.liftSpeed=0;
 c.travel=c.a;c.mark=null;c.shell.rotation.set(0,0,0);c.shell.position.y=0;
 for(let lamp of c.lamps)lamp.material.opacity=.34;
 for(let tire of c.tires)tire.rotation.y=0
}
function carPhysics(c,dt){
 const p=c.root.position,gas=+!!keys.KeyW-!!keys.KeyS,steer=analog.active?-analog.right:+!!keys.KeyA-!!keys.KeyD,hand=keys.Space;
 if(c.travel===undefined)handlingReset(c);
 const road=onRoad(p.x,p.z),old=c.v,braking=gas*old<0||!!hand;
 const touring=c.type===2,sport=c.type===0,top=sport?36:touring?26:31;
 let acc=gas*(gas*old<0?20.5:sport?10.7:touring?7.25:8.85);
 c.v=clamp((old+acc*dt)*Math.exp(-dt*(hand?4.74:gas?.114:.87)),-10,top);
 if((c.condition??100)<25)c.v=clamp(c.v,-6,11);
 if(!road)c.v*=Math.exp(-dt*(abs(c.v)>13?2.45:.22));
 if(abs(c.v)<.06||gas*old<0&&old*c.v<=0)c.v=0;
 const speed=abs(c.v),grip=hand?3.5:road?14.4:6.8;
 c.turnInput=lerp(c.turnInput,steer,1-Math.exp(-dt*(steer?7:10)));
 const wheel=c.turnInput*(.56/(1+.0048*speed*speed));
 const yaw=clamp(c.v*Math.tan(wheel)/2.79,-1.59,1.59)*(hand?1.46:1);
 c.yawSpeed=lerp(c.yawSpeed,yaw,1-Math.exp(-dt*9));
 let a=c.a+c.yawSpeed*dt;
 c.travel=turn(c.travel,a,1-Math.exp(-grip*dt));
 if(speed<.25)c.travel=a;
 const dx=-sin(c.travel)*c.v*dt,dz=-cos(c.travel)*c.v*dt;
 let other;
 function clear(x,z,angle){
  for(let l of [-1.25,0,1.25]){
   const u=x+sin(angle)*l,v=z+cos(angle)*l;
   if(block(u,v,.94,true))return false;
   const o=carHit(u,v,.88,c);if(o){other=o;return false}
  }
  return true
 }
 if(clear(p.x+dx,p.z+dz,a)){
  p.x+=dx;p.z+=dz;c.a=a
 }else if(other&&hypot(p.x+dx-other.root.position.x,p.z+dz-other.root.position.z)>hypot(p.x-other.root.position.x,p.z-other.root.position.z)+.001&&!block(p.x+dx,p.z+dz,.94,true)){
  // Allow backing out / pulling away when touching another car (e.g. police patrol)
  p.x+=dx;p.z+=dz;c.a=a
 }else if(speed>.05){
  // Retain tangential motion during a glancing impact.
  let slideX=abs(dx)>abs(dz);
  let slide=clear(p.x+(slideX?dx:0),p.z+(slideX?0:dz),c.a);
  if(!slide&&min(abs(dx),abs(dz))>speed*dt*.24){
   slideX=!slideX;
   slide=clear(p.x+(slideX?dx:0),p.z+(slideX?0:dz),c.a)
  }
  if(slide){if(slideX)p.x+=dx;else p.z+=dz;c.v*=.92}
  else c.v*=-.17;
  if(other?.auto)other.v=0;
  if(other?.police){
   let ox=other.root.position.x-p.x,oz=other.root.position.z-p.z,ol=hypot(ox,oz)||1;
   let nx=other.root.position.x+(ox/ol)*.7,nz=other.root.position.z+(oz/ol)*.7;
   if(!block(nx,nz,.9,true))other.root.position.set(nx,0,nz);
  }
  c.travel=c.a;c.yawSpeed*=-.15;
  if(speed>3.7&&clock>(c.lastImpact||-1)+.31){
   damageCar(c,max(0,speed-5)*(slide?.28:1.24));c.lastImpact=clock;shake=min(.143,speed*.006);if(typeof playCrash==='function')playCrash(min(speed/17,1));else impact(.28+.52*min(speed/17,1));
   c.pitchSpeed-=clamp(old*.049,-.7,1);c.liftSpeed+=min(speed*.023,.38)
  }
 }
 c.root.rotation.y=c.a;
 const shell=c.shell,rate=(c.v-old)/max(dt,.001);
 c.helm=lerp(c.helm||0,-c.turnInput*1.18,1-Math.exp(-dt*10));
 const pitch=clamp(rate*.0027,-.055,.031),lean=clamp(c.v*c.yawSpeed*.0028,-.075,.075);
 const load=(road?.002:.017)*sin(clock*(road?15:24))*min(speed*.2,1);
 for(let [vec,axis,velocity,target,k,d] of [[shell.rotation,'x','pitchSpeed',pitch,116,15],[shell.rotation,'z','swaySpeed',lean,89,11],[shell.position,'y','liftSpeed',load,214,17]]){
  c[velocity]+=dt*(k*(target-vec[axis])-d*c[velocity]);vec[axis]+=dt*c[velocity]
 }
 for(let [i,t] of c.tires.entries()){
  t.rotation.x-=dt*c.v/.343*(hand&&i%2?.16:1);t.rotation.y=i%2===0?wheel:0
 }
 for(let lamp of c.lamps)lamp.material.opacity=braking?.99:.27;
 if((hand||abs(c.yawSpeed)>1.25)&&speed>6.3)tyreMark(c);else c.mark=null;
 if(orbitTime<=0&&speed>.8)camYaw=turn(camYaw,c.a,1-Math.exp(-dt*(speed>12?4:5)))
}
function chaseEffects(dt){
 const c=ride&&!ride.kind?ride:null;
 beams.intensity=c&&!low&&room<0?nightU.value*124:0;
 if(beams.intensity){
  const p=c.root.position;
  beams.position.set(p.x-sin(c.a)*2.24,.7,p.z-cos(c.a)*2.24);
  beams.target.position.set(p.x-sin(c.a)*14,-.42,p.z-cos(c.a)*14)
 }
 if(c){
  const zoom=clamp(abs(c.v)-10,0,25)*.345;
  camera.fov+=zoom;camera.updateProjectionMatrix()
 }
 if(shake>.001){
  camera.position.y+=shake*sin(clock*74);camera.position.x+=shake*.4*cos(clock*61);shake*=Math.exp(-dt*9)
 }
}

