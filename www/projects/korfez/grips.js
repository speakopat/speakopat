'use strict';
const weaponGrip = [
 null,
 {rear:-.006, support:-.028, twoHanded:false},
 {rear:-.054, support:-.284, twoHanded:true},
 {rear:.002, support:-.335, twoHanded:true},
 {rear:.009, support:-.139, twoHanded:true},
 {rear:-.054, support:-.257, twoHanded:true},
 {rear:.007, support:-.018, twoHanded:false},
 {rear:-.054, support:-.272, twoHanded:true}
];
const _gfSide=new V(),_gfZ=new V(),_gfMat=new T.Matrix4(),_ghThumb=new V(),_ghRestQ=new T.Quaternion(),_ghWorldQ=new T.Quaternion(),_ghLocalQ=new T.Quaternion(),_ghPalmQ=new T.Quaternion(),_ghIn=new V(),_ghDir=new V(),_ghUp=new V(0,1,0);
const _pwRight=new V(),_pwFace=new V(),_pwEuler=new T.Euler(0,0,0,'YXZ'),_pwQ=new T.Quaternion(),_pwFwd=new V(),_pwUp=new V(),_pwSh=new V(),_pwOth=new V(),_pwCen=new V(),_pwLow=new V(),_pwBend=new V(),_pwOff=new V(),_pwSup=new V();
function gripFrame(forward, up, out){
 _gfSide.crossVectors(forward,up).normalize();
 _gfZ.crossVectors(_gfSide,forward);
 return out.setFromRotationMatrix(_gfMat.makeBasis(_gfSide,forward,_gfZ))
}
function gripHand(bind, side, direction, thumbUp, amount, curl){
 const wrist=bind[side+'Hand'];
 if(!wrist)return;
 const index=bind[side+'HandIndex1'],pinky=bind[side+'HandPinky1'];
 if(index&&pinky)_ghThumb.copy(index.position).sub(pinky.position);else _ghThumb.set(side==='Right'?-1:1,0,0);
 gripFrame(_ghUp,_ghThumb,_ghRestQ).invert();
 gripFrame(direction,thumbUp,_ghWorldQ).multiply(_ghRestQ);
 wrist.parent.getWorldQuaternion(_ghLocalQ).invert().multiply(_ghWorldQ);
 wrist.quaternion.slerp(_ghLocalQ,amount);
 wrist.updateWorldMatrix(false,true);
 if(!index)return;
 wrist.getWorldQuaternion(_ghPalmQ);
 _ghIn.set(0,0,side==='Right'?1:-1).applyQuaternion(_ghPalmQ);
 for(const finger of ['Index','Middle','Ring','Pinky']){
  const knuckle=bind[side+'Hand'+finger+'1'],middle=bind[side+'Hand'+finger+'2'],tip=bind[side+'Hand'+finger+'3'];
  const bend=finger==='Index'?.52:1;
  boneDirection(knuckle,middle,_ghDir.copy(direction).addScaledVector(_ghIn,.66*bend),amount*curl);
  boneDirection(middle,tip,_ghDir.copy(direction).multiplyScalar(.23).add(_ghIn),amount*curl*bend);
 }
}
function poseWeapon(m,object,id,raised,reloading,pitch,kick,dt){
 const bind=m.rig.bind,spec=weaponGrip[id];
 if(!spec||!bind.RightHand||!bind.LeftHand)return;
 const yaw=m.root.rotation.y;
 _pwRight.set(cos(yaw),0,-sin(yaw));
 _pwFace.set(-sin(yaw),0,-cos(yaw));
 const previous=m.rig.weaponPose??0;
 const ready=m.rig.weaponPose=lerp(previous,raised?1:spec.twoHanded?.4:0,1-Math.exp(-dt*17));
 const reloadMix=m.rig.magPose=lerp(m.rig.magPose??0,reloading?1:0,1-Math.exp(-dt*19));
 const angle=lerp(lerp(spec.twoHanded?-.8:-1.15,clamp(pitch,-.68,.69)+kick*.15,ready),.38,reloadMix);
 _pwEuler.set(angle,yaw,-.22*reloadMix,'YXZ');
 _pwQ.setFromEuler(_pwEuler);
 _pwFwd.set(0,0,-1).applyQuaternion(_pwQ);
 _pwUp.set(0,1,0).applyQuaternion(_pwQ);
 bind.RightArm.getWorldPosition(_pwSh);
 bind.LeftArm.getWorldPosition(_pwOth);
 _pwCen.copy(_pwSh).lerp(_pwOth,.5);
 const wide=spec.twoHanded?.078:.033;
 const reach=id===3?.181:spec.twoHanded?.225:.402;
 const high=clamp(sin(angle)*reach,-.18,.16);
 _pwCen.addScaledVector(_pwRight,wide).addScaledVector(_pwFace,reach-kick*.042-reloadMix*.085);
 _pwCen.y+=high+(spec.twoHanded?.026:.094)-reloadMix*.228;
 _pwLow.copy(_pwSh).addScaledVector(_pwRight,.028).addScaledVector(_pwFace,.04);
 _pwLow.y-=.436;
 _pwLow.lerp(_pwCen,max(ready,reloadMix*.86));
 reachLimb(bind.RightArm,bind.RightForeArm,bind.RightHand,_pwLow,_pwBend.copy(_pwRight).setY(-1.15).addScaledVector(_pwFace,-.42));
 object.quaternion.copy(_pwQ);
 gripHand(bind,'Right',_pwFwd,_pwUp,1,1);
 bind.RightHand.getWorldPosition(object.position);
 const handDepth=spec.twoHanded?.025:.017;
 object.position.add(_pwOff.set(-handDepth,.039,-spec.rear-.046).applyQuaternion(_pwQ));
 if(ready>.08||reloadMix>.06){
  const magazineMotion=reloading?sin(pi*clamp(1-reload/guns[id].time,0,1))*.11:0;
  if(spec.twoHanded)_pwSup.set(-.071,-.078,spec.support+.049);else _pwSup.set(-.058,-.066,spec.support+.055);
  _pwSup.y-=reloadMix*(.034+magazineMotion);
  _pwSup.z=lerp(_pwSup.z,spec.rear-.07,reloadMix);
  _pwSup.applyQuaternion(_pwQ).add(object.position);
  const amount=clamp(max(ready*1.5,reloadMix),0,1);
  reachLimb(bind.LeftArm,bind.LeftForeArm,bind.LeftHand,_pwSup,_pwBend.copy(_pwRight).multiplyScalar(-.7).setY(-1).addScaledVector(_pwFace,-.13),amount);
  gripHand(bind,'Left',_pwFwd,spec.twoHanded?_pwOff.copy(_pwRight).addScaledVector(_pwUp,.48):_pwUp,amount,.76);
 }
}

