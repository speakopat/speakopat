'use strict';
// Free mouse look. Pointer lock extends the same tracking past the window edges.
const playSurface=renderer.domElement;
let captureDenied=false;
let mouseGain=clamp(Number(saveData.mouseGain)||1,.25,2.5),capturePending=false,unlockRequested=false;
const canLook=()=>!paused&&!freeMap&&cinema<0&&!waitForClick&&$('load').hidden&&$('jobs').hidden&&duoScreen.hidden&&!duo.guest;
function releaseMouse(){
 fire=aiming=punchBuffer=false;
 if(document.pointerLockElement===playSurface){unlockRequested=true;document.exitPointerLock()}
}
function takeMouse(){
 if(!canLook()||document.pointerLockElement||capturePending||!playSurface.requestPointerLock)return;
 capturePending=true;
 try{playSurface.requestPointerLock()?.catch(()=>{capturePending=false;captureDenied=true})}catch{capturePending=false;captureDenied=true}
}
document.addEventListener('pointerlockerror',()=>{capturePending=false;captureDenied=true});
document.addEventListener('pointerlockchange',()=>{
 capturePending=false;
 if(document.pointerLockElement===playSurface){unlockRequested=false;if(!canLook())releaseMouse()}
 else{
  if(!unlockRequested&&canLook())pause(true);
  unlockRequested=false
 }
});
addEventListener('blur',()=>{if(canLook()&&document.pointerLockElement)pause(true)});
addEventListener('keyup',e=>{
 if(e.isTrusted&&['Enter','Space','KeyW','KeyA','KeyS','KeyD','KeyM'].includes(e.code)&&!window.touchSetting?.())takeMouse()
});
$('resume').addEventListener('click',e=>{if(e.isTrusted&&!window.touchSetting?.())takeMouse()});
addEventListener('mousedown',e=>{
 if(!canLook()||e.target!==playSurface||document.pointerLockElement||!e.isTrusted||e.sourceCapabilities?.firesTouchEvents)return;
 // Clicking back into the game must not discharge a weapon.
 if(e.button===0&&!captureDenied&&playSurface.requestPointerLock){e.stopImmediatePropagation();takeMouse()}
 else if(e.button===2)takeMouse()
},true);
function turnView(dx,dy,touch=false){
 if(!canLook()||!Number.isFinite(dx+dy))return;
 if(controlPrefs.aim&&(fire||aiming)&&dx*dx+dy*dy>1){manualAimUntil=clock+.55;lockedFoe=null}
 const zoom=aiming&&weapon&&!ride;
 const rate=(touch?1.4:mouseGain)*(zoom?.00195:.00325);
 camYaw-=dx*rate;
 if(zoom)tiltOffset=clamp(tiltOffset+dy*rate,-1.04,1.04);
 else tilt=clamp(tilt+dy*rate,-.36,1.12);
 orbitTime=2.15
}
onmousemove=e=>{
 if(e.sourceCapabilities?.firesTouchEvents)return;
 if(e.target===playSurface||document.pointerLockElement===playSurface)turnView(e.movementX,e.movementY)
};
const gainPanel=document.createElement('label');
gainPanel.style.cssText='display:flex;gap:12px;align-items:center;margin:14px 4px;font-size:14px';
gainPanel.innerHTML='<span></span><input type="range" min="25" max="250" step="5" style="flex:1;min-width:70px;accent-color:#ffce75"><output></output>';
$('instructions').after(gainPanel);
function showGain(){
 gainPanel.firstChild.textContent=say('Fare hassasiyeti','Mouse sensitivity');
 gainPanel.children[1].value=Math.round(mouseGain*100);
 gainPanel.lastChild.textContent=gainPanel.children[1].value+'%'
}
gainPanel.children[1].oninput=e=>{mouseGain=Number(e.target.value)/100;showGain()};
gainPanel.children[1].onchange=()=>save();showGain();

// Measure actual travel after collision resolution, in the actor's local frame.
function footTravel(m,x,z,dt,face=true,crouch=0){
 const root=m.root,p=root.position,dx=p.x-x,dz=p.z-z,len=hypot(dx,dz),speed=len/max(dt,.0001);
 if(len>1e-6&&face)root.rotation.y=Math.atan2(-dx,-dz);
 if(m.rig){
  const a=root.rotation.y;
  m.rig.lateral=(dx*cos(a)-dz*sin(a))/(len||1);
  m.rig.forward=(-dx*sin(a)-dz*cos(a))/(len||1)
 }
 m.pose(dt,speed,crouch);return speed
}
const _dsVec=new V();
function directionalSteps(m,dt,motion){
 const r=m.rig,b=r.bind,side=r.lateral||0,forward=r.forward??1;
 if(m===player&&(ride||board||swim||roll||actor.position.y>.01)||r.inCar||m.rag)return;
 if(r.speed>.01)r.stepDistance=(r.stepDistance||0)+dt*r.speed;
 const weight=Math.exp(-dt*15);
 r.strafeMix=lerp(r.strafeMix??0,forward>.985?0:motion,1-weight);
 r.strafeMix=clamp(r.strafeMix,0,motion);
 if(r.strafeMix<.04||forward>.985||!r.speed)return;
 const run=clamp((r.speed-1.7)/4.65,0,1),length=lerp(1.16,2.73,run);
 const phase=TAU*r.stepDistance/length,amp=lerp(.218,.357,run);
 for(let s of [-1,1]){
  const k=s>0?'Right':'Left',thigh=b[k+'UpLeg'],shin=b[k+'Leg'],foot=b[k+'Foot'];
  const t=phase+(s<0?pi:0),lift=max(0,sin(t)),stride=-cos(t)*amp;
  const dx=side*stride,dz=-forward*stride,bend=.09+lift*.22+r.crouch*.19;
  const world=(x,y,z)=>_dsVec.set(x,y,z).applyAxisAngle(vecUp,m.root.rotation.y);
  boneDirection(thigh,shin,world(s*.046+dx*.47,-.44+lift*.088,dz*.5-bend),motion);
  boneDirection(shin,foot,world(s*.016+dx*.53,-.45+lift*.024,dz*.5+bend),motion);
  boneDirection(foot,b[k+'ToeBase'],world(s*.07+side*.13,-.29-.25*lift,-1),r.strafeMix)
 }
}
