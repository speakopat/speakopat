'use strict';
// Each actor keeps its gameplay root. Skinned geometry and animation stay in model space.
const library=new Map(),companionLoads=new Map(),idleClips=new WeakMap(),characters=new Set();
const vecUp=new V(0,1,0);
const _bdAt=new V(),_bdTo=new V(),_bdR=new T.Quaternion(),_bdW=new T.Quaternion(),_bdP=new T.Quaternion();
const _rlQ=new T.Quaternion(),_rlF=new V(),_rlRight=new V(),_rlDir=new V();
let castReady=false;
const heroSpecs=[[0,'man','tie'],[1,'man','denim'],[2,'businessman','coat'],[3,'male','black'],[4,'man','white']];
const pendingCivilians=[];
function loadCompanion(name){
 if(library.has(name))return Promise.resolve(library.get(name));
 if(!companionLoads.has(name)){
  companionLoads.set(name,(async()=>{
   const buffer=await fetchRigBuffer(name);
   const parsed=await new RigLoader().parseAsync(buffer,'');
   library.set(name,parsed);
   rigBuffers.delete(name);
   return parsed
  })())
 }
 return companionLoads.get(name)
}
function customizeSkin(mat,style,hue){
 mat=mat.clone();mat.roughness=.87;mat.side=T.DoubleSide;
 const isDye=!['tie','denim','black','white','coat'].includes(style);
 const dyeColor=isDye?new V(...String(hue).split(',').map(Number)):null;
 mat.customProgramCacheKey=()=>'skin-'+style;
 mat.onBeforeCompile=shader=>{
  shader.uniforms.fibre={value:atlas('cloth')};
  shader.uniforms.portraits={value:atlas('faces')};
  if(isDye)shader.uniforms.dye={value:dyeColor};
  shader.vertexShader='varying vec3 bindP;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbindP=position;');
  shader.fragmentShader='varying vec3 bindP;uniform sampler2D fibre;uniform sampler2D portraits;'+(isDye?'uniform vec3 dye;':'')+'\n'+shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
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
 if(a.rig)return;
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
 a.body.visible=false;if(a.proxy)a.proxy.visible=false;
 let pivot=group(a.root);pivot.add(root);root.rotation.y=pi;root.scale.setScalar(main?(style==='denim'?1.065:style==='coat'?.981:1.016):1);
 const mixer=new T.AnimationMixer(root),walkClip=g.animations.find(v=>v.name.toLowerCase()==='walk'),runClip=g.animations.find(v=>v.name.toLowerCase()==='run');
 const walk=mixer.clipAction(walkClip).play(),run=mixer.clipAction(runClip).play();run.weight=0;
 const bind={};for(let bone of mesh3.skeleton.bones)bind[bone.name]=bone;
 let model={root,pivot,main,mixer,walk,run,bind,mesh3,idle:mixer.clipAction(makeIdle(walkClip)).play(),original:[],walkClip,runClip,time:main?0:index*.241,speed:0,crouch:0,reach:0};
 a.rig=model;characters.add(a);
 skipHidden(a.root);skipHidden(a.body);skipHidden(pivot);
 let old=a.pose;
 a.pose=(dt,speed=0,crouch=0,reach=0)=>{
  if(main)old(dt,speed,crouch,reach);
  model.speed=speed;model.crouch=crouch;model.reach=reach
 }
}
function ensureHeroDressed(idx){
 const spec=heroSpecs[idx];if(!spec)return;
 const [,name,style]=spec,m=models[idx];
 if(m.rig)return;
 if(library.has(name))dress(m,name,style);
 else loadCompanion(name).then(()=>{if(!m.rig)dress(m,name,style)})
}
function boneDirection(bone,next,dir,mix){
 if(!bone||!next)return;
 bone.getWorldPosition(_bdAt);next.getWorldPosition(_bdTo).sub(_bdAt).normalize();
 _bdR.setFromUnitVectors(_bdTo,dir.normalize());
 bone.getWorldQuaternion(_bdW);bone.parent.getWorldQuaternion(_bdP).invert();
 bone.quaternion.slerp(_bdP.multiply(_bdR).multiply(_bdW),mix);bone.updateWorldMatrix(false,true)
}
// One joined silhouette per clothing colour, shared by distant pedestrians.
const silhouettes=new Map();
function distantPedestrian(a,index){
 let mesh=silhouettes.get(index);
 if(!mesh){
  const g=new T.Group();
  box(g,[0x34747a,0xaa6040,0x405385,0xd29864][index],0,1.15,0,.45,.65,.3);
  ball(g,0xbe896e,0,1.61,0,.15,.19,.16);
  for(const side of [-1,1]){
   box(g,0x252736,side*.115,.42,side*.07,.17,.84,.22);
   box(g,0xa77962,side*.282,1.13,0,.105,.6,.14)
  }
  bake(g);mesh=g.children[0];silhouettes.set(index,mesh)
 }
 const proxy=mesh.clone();a.root.add(proxy);return proxy
}
function animateCast(elapsed){
 for(let a of characters){
  if(!a.root.visible||!a.root.parent)continue;
  const {pivot,root,main,walk,run,bind,mixer,speed,crouch,reach,walkClip,runClip}=a.rig;
  let isPlayer=a===player,fast=clamp((speed-1.9)/1.38,0,1);
  if(a.rag&&a.rag.time>=3&&a.rag.settled)continue;
  let dt=elapsed;
  if(!isPlayer&&a!==duo.mate){
   const distance=dist(here(),a.root.position);
   const far=!a.rag&&((!main&&!a.sidearm&&distance>(low?20-qualityLevel*3:49))||
    (touchDevice&&low&&cinema<0&&distance>65));
   if(far&&!a.proxy)a.proxy=distantPedestrian(a,a.root.id%4);
   if(a.proxy)a.proxy.visible=far;
   pivot.visible=!far;
   if(far)continue;
   if(!a.rag&&cinema<0&&distance>(touchDevice&&low?10:28)){
    a.rig.pending=(a.rig.pending||0)+elapsed;
    if(a.rig.pending<1/15)continue;
    dt=a.rig.pending;a.rig.pending=0
   }else a.rig.pending=0
  }
  a.rig.time+=dt;
  for(let [b,q] of a.rig.original)b.quaternion.copy(q);
  let moving=a.rag?0:clamp(speed/1.28,0,1);
  const previousMotion=a.rig.move??moving;
  const blendRate=moving>previousMotion?15:11;
  let motion=a.rig.move=lerp(previousMotion,moving,1-Math.exp(-dt*blendRate));
  let sprint=a.rig.sprint=lerp(a.rig.sprint??fast,fast,1-Math.exp(-dt*11));
  a.rig.idle.weight=1-motion;walk.weight=(1-sprint)*motion;run.weight=motion*sprint;
  if(speed<.19&&motion<.03){
   walk.time=walkClip.duration*.235;run.time=0;mixer.update(0);
   
  }else{
   const stride=lerp(1.49,2.79,sprint)*root.scale.y;
   a.rig.phase=((a.rig.phase??a.rig.time%1)+dt*speed/stride)%1;
   walk.time=a.rig.phase*walkClip.duration;run.time=a.rig.phase*runClip.duration;mixer.update(0)
  }
  if(main||a.rag||a.fight||a.stagger||speed<.19){
   if(!a.rig.original.length)a.rig.original=Object.values(bind).map(b=>[b,b.quaternion.clone()]);
   else for(const [bone,q] of a.rig.original)q.copy(bone.quaternion)
  }
  const idleBlend=clamp(1-motion*3.5,0,1);
  if(idleBlend>.01&&!swim&&!a.rag&&!(isPlayer&&roll>0))restLimbs(a,clock*1.65,idleBlend*(main?1:.75));
  if(sprint>.05&&!swim&&!a.rag&&!(isPlayer&&roll>0)&&bind.Spine)bind.Spine.rotation.x+=.13*sprint;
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
  directionalSteps(a,dt,motion);actPose(a,dt);if(a.sidearm)hostilePose(a,dt);
  if(a.rag){if(a.rag.time>=3)a.rag.settled=true;continue}
  if(isPlayer&&!ride&&!swim&&!(roll>0)&&weapon){
   poseWeapon(a,item,weapon,aiming||fire||barrelKick>.08,!!reload,-tiltOffset,barrelKick,dt);
  }
 }
}
async function loadCast(){
 const result=await downloads;
 if(result instanceof Error)throw result;
 for(let i=0;i<rigFiles.length;i++){
  await loadCompanion(rigFiles[i].slice(0,-4));
  await loadingStage(36+Math.floor(24*(i+1)/rigFiles.length))
 }
 for(const [idx] of heroSpecs)ensureHeroDressed(idx);
 dress(mentor,'man','denim');
 dress(informant,'businessman','crowd',4);
 dressCivilian(passengerModel,5);
 await loadingStage(64);
 const startHero=!done.size?0:(unavailable(saveData.hero||0)?0:saveData.hero||0);
 const startSpot=done.size?heroState[startHero]||defaultHeroState[startHero]:defaultHeroState[0];
 for(let i=0;i<people.length;i++){
  const m=people[i].model;
  if(hypot(m.root.position.x-startSpot.x,m.root.position.z-startSpot.z)<42)dressCivilian(m,i);
  else{
   m.body.visible=false;m.proxy=distantPedestrian(m,m.root.id%4);
   skipHidden(m.root);pendingCivilians.push([m,i])
  }
 }
 castReady=true;animateCast(.016)
}
async function finishCastDeferred(){
 while(pendingCivilians.length){
  const [m,i]=pendingCivilians.shift();
  dressCivilian(m,i);
  await yieldFrame()
 }
 if(typeof seedTravellersSliced==='function')await seedTravellersSliced();
 else seedTravellers()
}
function dressCivilian(a,i){dress(a,i%4===1&&library.has('woman-in-sweater')?'woman-in-sweater':'maleFar','crowd',i)}


// An idle pose midway between opposite strides keeps weight on both feet.
function makeIdle(clip){
 if(idleClips.has(clip))return idleClips.get(clip);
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
 const idle=new T.AnimationClip('rest',1,tracks);
 idleClips.set(clip,idle);return idle
}
function restLimbs(a,phase,blend=1){
 let {bind,root}=a.rig;
 root.getWorldQuaternion(_rlQ);
 _rlF.set(0,0,1).applyQuaternion(_rlQ);
 _rlRight.set(1,0,0).applyQuaternion(_rlQ);
 const sp=sin(phase),cp=cos(phase);
 for(let s of [-1,1]){
  let k=s<0?'Right':'Left';
  let u=bind[k+'UpLeg'],v=bind[k+'Leg'],foot=bind[k+'Foot'];
  if(u&&v&&foot){
   boneDirection(u,v,_rlDir.set(0,-1,0).addScaledVector(_rlRight,s*.054).addScaledVector(_rlF,.077),.97*blend);
   boneDirection(v,foot,_rlDir.set(0,-1,0).addScaledVector(_rlRight,s*.038).addScaledVector(_rlF,-.094),.98*blend);
   boneDirection(foot,bind[k+'ToeBase'],_rlDir.copy(_rlF).addScaledVector(_rlRight,.072*s).setY(-.36),.82*blend)
  }
  let arm=bind[k+'Arm'],fore=bind[k+'ForeArm'],hand=bind[k+'Hand'];
  boneDirection(arm,fore,_rlDir.set(0,-1,0).addScaledVector(_rlRight,s*.146).addScaledVector(_rlF,-.1+.017*sp),.95*blend);
  boneDirection(fore,hand,_rlDir.set(0,-1,0).addScaledVector(_rlRight,s*.04).addScaledVector(_rlF,.204+.02*cp),.96*blend)
 }
}

