'use strict';
// Each actor keeps its gameplay root. Skinned geometry and animation stay in model space.
const library=new Map(),characters=new Set();
const vecUp=new V(0,1,0);
let castReady=false;
function loadCompanion(name){
 const raw=atob(RIGDATA[name]),bytes=new Uint8Array(raw.length);
 for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
 return new RigLoader().parseAsync(bytes.buffer,'').then(g=>{library.set(name,g);delete RIGDATA[name]})
}
function customizeSkin(mat,style,hue){
 mat=mat.clone();mat.roughness=.87;mat.side=T.DoubleSide;
 mat.customProgramCacheKey=()=>style+'-'+hue;
 mat.onBeforeCompile=shader=>{
  shader.uniforms.fibre={value:atlas('cloth')};
  shader.uniforms.portraits={value:atlas('faces')};
  shader.vertexShader='varying vec3 bindP;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbindP=position;');
  shader.fragmentShader='varying vec3 bindP;uniform sampler2D fibre;uniform sampler2D portraits;\n'+shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   vec3 b=bindP;
   float neckShade=smoothstep(1.432,1.47,b.y)*(1.-smoothstep(1.525,1.57,b.y))*(1.-smoothstep(.068,.095,abs(b.x)));
   diffuseColor.rgb*=mix(vec3(1.),vec3(.65,.58,.57),neckShade);
   float h=b.y;float side=abs(b.x);
   vec3 base=diffuseColor.rgb;float lightness=dot(base,vec3(.3,.53,.17));
   float mask=smoothstep(.89,.929,h)*(1.-smoothstep(1.462,1.503,h))*(1.-smoothstep(.449,.504,side));
   float center=1.-smoothstep(.163,.214,side);
   vec2 uv=vec2(clamp(.5-b.x*2.46,.035,.965),clamp((h-.901)*1.70,.015,.985));
   vec2 t=vec2((b.z>-.015?.5:0.)+.5*uv.x,.5+.49*uv.y);
   vec3 fabric=texture2D(fibre,t).rgb;
   ${style==='tie'?`
   vec3 shirt=mix(vec3(.64,.645,.66),fabric,center);
   diffuseColor.rgb=mix(base,shirt*(.65+.55*sqrt(lightness)),mask);
   if(h<.925)diffuseColor.rgb*=vec3(.31,.29,.29);
   `:style==='denim'?`
   vec3 jacket=texture2D(fibre,t-vec2(0.,.5)).rgb*(.58+lightness)*vec3(.68,.84,1.06);
   diffuseColor.rgb=mix(base,mix(base*vec3(.15,.21,.34),jacket,center),mask);
   `:style==='black'?`diffuseColor.rgb=mix(base,base*.119,mask);`:style==='white'?`diffuseColor.rgb=mix(base,vec3(.48+.53*lightness),mask);`:style==='coat'?`diffuseColor.rgb=mix(base,vec3(lightness*.31),mask);`:`
    vec3 dye=vec3(${hue});
    diffuseColor.rgb=mix(base,(.06+1.6*lightness)*dye,mask*.92);
   `}
   ${['head','denim','coat'].includes(style)?`
    const bool oz=${style==='denim'?'true':'false'};
    const bool bs=${style==='coat'?'true':'false'};
    float depth=bs?.021:0.;
    float cheek=1.-smoothstep(.048,.079,side);
    float faceMask=cheek*smoothstep(.012,.052,b.z-depth)*smoothstep(1.532,1.552,h)*(1.-smoothstep(1.69,1.722,h));
    float u=.5-b.x*(oz?6.45:bs?6.62:6.95);
    float v=oz?(h-1.525)*5.72:bs?(h-1.537)*6.07:(h-1.531)*5.91;
    float mouth=1.-smoothstep(.006,.049,abs(h-(bs?1.601:1.604)));
    v-=mouth*(oz?.081:bs?.093:.012);
    vec2 st=vec2((${style==='denim'?'1.':style==='coat'?'2.':'0.'}+clamp(u,.006,.994))/3.,clamp(v,.015,.985));
    vec3 photo=texture2D(portraits,st).rgb;
    float hairline=smoothstep(1.69,1.728,h);
    if(oz || bs)diffuseColor.rgb*=mix(vec3(1.),vec3(.25,.31,.38),hairline);
    diffuseColor.rgb=mix(diffuseColor.rgb,photo*vec3(1.06,.993,.96),faceMask*.995);
   `:''}
  `)
 };
 return mat
}
const shareMat=new Map(),hues=['.08,.26,.28','.46,.16,.065','.12,.15,.28','.61,.41,.22','.16,.07,.11','.035,.055,.083','.24,.28,.16'];
function dress(a,name,style,index=0){
 const g=library.get(name);if(!g)return;
 let root=cloneRig(g.scene),mesh3,main=style!=='crowd';
 root.traverse(o=>{
  if(!o.isSkinnedMesh)return;
  mesh3=o;if(main)o.geometry=portraitGeometry(o.geometry,style);o.frustumCulled=false;o.receiveShadow=true;o.castShadow=main;
  let k=name+style+(main?'':index%hues.length);
  if(!shareMat.has(k))shareMat.set(k,customizeSkin(o.material,style,hues[index%hues.length]));
  o.material=shareMat.get(k)
 });
 if(!mesh3)return;
 if(main&&style!=='denim')sculptedHead(root,style);
 a.body.visible=false;
 let pivot=group(a.root);pivot.add(root);root.rotation.y=pi;root.scale.setScalar(main?(style==='denim'?1.065:style==='coat'?.981:1.016):1);
 const mixer=new T.AnimationMixer(root),walkClip=g.animations.find(v=>v.name.toLowerCase()==='walk'),runClip=g.animations.find(v=>v.name.toLowerCase()==='run');
 const walk=mixer.clipAction(walkClip).play(),run=mixer.clipAction(runClip).play();run.weight=0;
 const bind={};for(let bone of mesh3.skeleton.bones)bind[bone.name]=bone;
 let model={root,pivot,main,mixer,walk,run,bind,mesh3,idle:mixer.clipAction(makeIdle(walkClip)).play(),original:[],walkClip,runClip,time:main?0:index*.241,speed:0,crouch:0,reach:0};
 a.rig=model;characters.add(a);
 let old=a.pose;
 a.pose=(dt,speed=0,crouch=0,reach=0)=>{
  if(main)old(dt,speed,crouch,reach);
  model.speed=speed;model.crouch=crouch;model.reach=reach
 }
}
function boneDirection(bone,next,dir,mix){
 if(!bone||!next)return;
 let at=bone.getWorldPosition(new V()),to=next.getWorldPosition(new V()).sub(at).normalize();
 let r=new T.Quaternion().setFromUnitVectors(to,dir.normalize()),world=bone.getWorldQuaternion(new T.Quaternion()),parent=bone.parent.getWorldQuaternion(new T.Quaternion()).invert();
 bone.quaternion.slerp(parent.multiply(r).multiply(world),mix);bone.updateWorldMatrix(false,true)
}
function animateCast(dt){
 for(let a of characters){
  if(!a.root.visible||!a.root.parent)continue;
  const {pivot,root,main,walk,run,bind,mixer,speed,crouch,reach,walkClip,runClip}=a.rig;
  let isPlayer=a===player,fast=clamp((speed-1.9)/1.38,0,1);
  if(a.rag&&a.rag.time>=3&&a.rag.settled)continue;
  if(!main&&!a.rag){let distance=dist(here(),a.root.position);pivot.visible=distance<(low?23:49)&&room<0;if(!pivot.visible)continue}
  a.rig.time+=dt;
  for(let [b,q] of a.rig.original)b.quaternion.copy(q);
  let moving=a.rag?0:clamp(speed/1.28,0,1);
  let motion=a.rig.move=lerp(a.rig.move??moving,moving,1-Math.exp(-dt*17));
  let sprint=a.rig.sprint=lerp(a.rig.sprint??fast,fast,1-Math.exp(-dt*11));
  a.rig.idle.weight=1-motion;walk.weight=(1-sprint)*motion;run.weight=motion*sprint;
  if(speed<.19&&motion<.03){
   walk.time=walkClip.duration*.235;run.time=0;mixer.update(0);
   
  }else{
   const stride=lerp(1.49,2.79,sprint)*root.scale.y;
   a.rig.phase=((a.rig.phase??a.rig.time%1)+dt*speed/stride)%1;
   walk.time=a.rig.phase*walkClip.duration;run.time=a.rig.phase*runClip.duration;mixer.update(0)
  }
  if(main||a.rag||a.fight||a.stagger||speed<.19)a.rig.original=Object.values(bind).map(b=>[b,b.quaternion.clone()]);
  const idleBlend=clamp(1-motion*3.5,0,1);
  if(idleBlend>.01&&main&&!swim&&!a.rag&&!(isPlayer&&roll>0))restLimbs(a,clock*1.65,idleBlend);
  pivot.rotation.set(-.53*reach,0,0);
  const squat=isPlayer&&typeof landSquash==='number'?landSquash:0;
  const totalCrouch=clamp(crouch+squat*.55,0,1.25);
  pivot.position.y=-.25*totalCrouch;
  if(isPlayer&&roll>0){
   const rp=1-roll/.65,tuck=sin(pi*rp);
   pivot.rotation.x=a.body.rotation.x;pivot.position.y=a.body.position.y-.22*tuck;pivot.position.z=a.body.position.z;
   if(bind.Spine)bind.Spine.rotation.x+=.52*tuck;
   if(bind.Spine02)bind.Spine02.rotation.x+=.45*tuck;
   for(let s of ['Left','Right']){
    if(bind[s+'UpLeg'])bind[s+'UpLeg'].rotation.x-=1.15*tuck;
    if(bind[s+'Leg'])bind[s+'Leg'].rotation.x+=1.85*tuck;
    if(bind[s+'Arm'])bind[s+'Arm'].rotation.x-=.85*tuck;
    if(bind[s+'ForeArm'])bind[s+'ForeArm'].rotation.x-=1.1*tuck
   }
  }else pivot.position.z=0;
  if(totalCrouch>0&&!(isPlayer&&roll>0)){
   if(bind.Spine)bind.Spine.rotation.x+=.24*totalCrouch;
   if(bind.Spine02)bind.Spine02.rotation.x+=.12*totalCrouch;
   for(let s of ['Left','Right']){
    if(bind[s+'UpLeg'])bind[s+'UpLeg'].rotation.x-=.68*totalCrouch;
    if(bind[s+'Leg'])bind[s+'Leg'].rotation.x+=1.22*totalCrouch
   }
  }
  if(isPlayer&&board){entryPose(a,board);continue}
  if(a.rig.inCar){seatedPose(a);continue}
  if(isPlayer&&ride&&['moto','bike'].includes(ride.kind)){riderPose(a,ride);continue}
  directionalSteps(a,dt,motion);actPose(a,dt);if(a.sidearm)hostilePose(a,bind);
  if(a.rag){if(a.rag.time>=3)a.rag.settled=true;continue}
  if(isPlayer&&!ride&&!swim&&!(roll>0)&&weapon){
   const f=new V(-sin(actor.rotation.y),0,-cos(actor.rotation.y)),raised=aiming||fire||cool>0;
   a.rig.aimMix=lerp(a.rig.aimMix||0,raised?1:0,1-Math.exp(-dt*14));
   a.rig.relMix=lerp(a.rig.relMix||0,reload?1:0,1-Math.exp(-dt*14));
   const am=a.rig.aimMix,rm=a.rig.relMix;
   if(bind.Spine02)bind.Spine02.rotation.y+=.22*am;
   if(am>.05&&weapon>1){
    boneDirection(bind.LeftArm,bind.LeftForeArm,f.clone().setY(-.62),.96*am);
    boneDirection(bind.LeftForeArm,bind.LeftHand,f.clone().add(new V(cos(actor.rotation.y)*.82,.42,-sin(actor.rotation.y)*.82)),.97*am)
   }
   const arm=bind.RightArm,fore=bind.RightForeArm,palm=bind.RightHand;
   const armY=lerp(lerp(-1.48,-.20,am),-1.05,rm);
   const foreY=lerp(lerp(-.36,.06+barrelKick*.18-tiltOffset,am),.60,rm);
   boneDirection(arm,fore,f.clone().setY(armY),.85+.15*max(am,rm));
   boneDirection(fore,palm,f.clone().setY(foreY),.85+.15*max(am,rm));
   if(weapon&&palm){palm.getWorldPosition(item.position);item.position.addScaledVector(f,.075);item.position.y+=.016}
  }
 }
}
async function loadCast(){
 await Promise.all(Object.keys(RIGDATA).map(loadCompanion));
 for(let [i,name,style] of [[0,'man','tie'],[1,'man','denim'],[2,'businessman','coat'],[3,'male','black'],[4,'man','white']])dress(models[i],name,style);
 dress(mentor,'man','denim');
 people.forEach((p,i)=>dressCivilian(p.model,i));castReady=true;animateCast(.016)
}
function dressCivilian(a,i){dress(a,i%4===1?'woman-in-sweater':'maleFar','crowd',i)}


// An idle pose midway between opposite strides keeps weight on both feet.
function makeIdle(clip){
 let tracks=clip.tracks.map(t=>{
  const q=t.ValueTypeName==='quaternion',n=t.getValueSize(),mean=new Float32Array(n),last=t.values.length;
  for(let i=0;i<last;i+=n){
   let scale=1;
   if(q&&t.values[i]*t.values[0]+t.values[i+1]*t.values[1]+t.values[i+2]*t.values[2]+t.values[i+3]*t.values[3]<0)scale=-1;
   for(let j=0;j<n;j++)mean[j]+=t.values[i+j]*scale*n/last
  }
  if(q)new T.Quaternion().fromArray(mean).normalize().toArray(mean);
  return new t.constructor(t.name,[0],mean)
 });
 return new T.AnimationClip('rest',1,tracks)
}
function restLimbs(a,phase,blend=1){
 let {bind,root}=a.rig;
 const f=new V(0,0,1).applyQuaternion(root.getWorldQuaternion(new T.Quaternion()));
 let right=new V(1,0,0).applyQuaternion(root.getWorldQuaternion(new T.Quaternion()));
 for(let s of [-1,1]){
  let k=s<0?'Right':'Left';
  let u=bind[k+'UpLeg'],v=bind[k+'Leg'],foot=bind[k+'Foot'];
  if(u&&v&&foot){
   boneDirection(u,v,new V(0,-1,0).addScaledVector(right,s*.054).addScaledVector(f,.077),.97*blend);
   boneDirection(v,foot,new V(0,-1,0).addScaledVector(right,s*.038).addScaledVector(f,-.094),.98*blend);
   boneDirection(foot,bind[k+'ToeBase'],f.clone().addScaledVector(right,.072*s).setY(-.36),.82*blend)
  }
  let arm=bind[k+'Arm'],fore=bind[k+'ForeArm'],hand=bind[k+'Hand'];
  boneDirection(arm,fore,new V(0,-1,0).addScaledVector(right,s*.146).addScaledVector(f,-.1+.017*sin(phase)),.95*blend);
  boneDirection(fore,hand,new V(0,-1,0).addScaledVector(right,s*.04).addScaledVector(f,.204+.02*cos(phase)),.96*blend)
 }
}

