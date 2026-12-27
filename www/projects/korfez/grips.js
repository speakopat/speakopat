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
function gripFrame(forward, up){
 const side=new V().crossVectors(forward,up).normalize();
 return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(
  side,forward,new V().crossVectors(side,forward)
 ));
}
function gripHand(bind, side, direction, thumbUp, amount, curl){
 const wrist=bind[side+'Hand'];
 if(!wrist)return;
 const index=bind[side+'HandIndex1'],pinky=bind[side+'HandPinky1'];
 const thumbSide=index&&pinky?index.position.clone().sub(pinky.position):new V(side==='Right'?-1:1,0,0);
 const rest=gripFrame(new V(0,1,0),thumbSide);
 const world=gripFrame(direction,thumbUp).multiply(rest.invert());
 const local=wrist.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(world);
 wrist.quaternion.slerp(local,amount);
 wrist.updateWorldMatrix(false,true);
 if(!index)return;
 const palm=wrist.getWorldQuaternion(new T.Quaternion());
 const inward=new V(0,0,side==='Right'?1:-1).applyQuaternion(palm);
 for(const finger of ['Index','Middle','Ring','Pinky']){
  const knuckle=bind[side+'Hand'+finger+'1'],middle=bind[side+'Hand'+finger+'2'],tip=bind[side+'Hand'+finger+'3'];
  const bend=finger==='Index'?.52:1;
  boneDirection(knuckle,middle,direction.clone().addScaledVector(inward,.66*bend),amount*curl);
  boneDirection(middle,tip,direction.clone().multiplyScalar(.23).add(inward),amount*curl*bend);
 }
}
function poseWeapon(m,object,id,raised,reloading,pitch,kick,dt){
 const bind=m.rig.bind,spec=weaponGrip[id];
 if(!spec||!bind.RightHand||!bind.LeftHand)return;
 const yaw=m.root.rotation.y;
 const right=new V(cos(yaw),0,-sin(yaw));
 const facing=new V(-sin(yaw),0,-cos(yaw));
 const previous=m.rig.weaponPose??0;
 const ready=m.rig.weaponPose=lerp(previous,raised?1:spec.twoHanded?.4:0,1-Math.exp(-dt*17));
 const reloadMix=m.rig.magPose=lerp(m.rig.magPose??0,reloading?1:0,1-Math.exp(-dt*19));
 const angle=lerp(lerp(spec.twoHanded?-.8:-1.15,clamp(pitch,-.68,.69)+kick*.15,ready),.38,reloadMix);
 const weaponRotation=new T.Quaternion().setFromEuler(new T.Euler(angle,yaw,-.22*reloadMix,'YXZ'));
 const forward=new V(0,0,-1).applyQuaternion(weaponRotation);
 const up=new V(0,1,0).applyQuaternion(weaponRotation);
 const shoulder=bind.RightArm.getWorldPosition(new V());
 const otherShoulder=bind.LeftArm.getWorldPosition(new V());
 const center=shoulder.clone().lerp(otherShoulder,.5);
 const wide=spec.twoHanded?.078:.033;
 const reach=id===3?.181:spec.twoHanded?.225:.402;
 const high=clamp(sin(angle)*reach,-.18,.16);
 const raisedWrist=center.addScaledVector(right,wide).addScaledVector(facing,reach-kick*.042-reloadMix*.085);
 raisedWrist.y+=high+(spec.twoHanded?.026:.094)-reloadMix*.228;
 const lowWrist=shoulder.clone().addScaledVector(right,.028).addScaledVector(facing,.04);
 lowWrist.y-=.436;
 const wristGoal=lowWrist.lerp(raisedWrist,max(ready,reloadMix*.86));
 reachLimb(bind.RightArm,bind.RightForeArm,bind.RightHand,wristGoal,right.clone().setY(-1.15).addScaledVector(facing,-.42));
 object.quaternion.copy(weaponRotation);
 gripHand(bind,'Right',forward,up,1,1);
 bind.RightHand.getWorldPosition(object.position);
 const handDepth=spec.twoHanded?.025:.017;
 object.position.add(new V(-handDepth,.039,-spec.rear-.046).applyQuaternion(weaponRotation));
 if(ready>.08||reloadMix>.06){
  const magazineMotion=reloading?sin(pi*clamp(1-reload/guns[id].time,0,1))*.11:0;
  const supportOffset=spec.twoHanded?new V(-.071,-.078,spec.support+.049):new V(-.058,-.066,spec.support+.055);
  supportOffset.y-=reloadMix*(.034+magazineMotion);
  supportOffset.z=lerp(supportOffset.z,spec.rear-.07,reloadMix);
  const target=supportOffset.applyQuaternion(weaponRotation).add(object.position);
  const amount=clamp(max(ready*1.5,reloadMix),0,1);
  reachLimb(bind.LeftArm,bind.LeftForeArm,bind.LeftHand,target,right.clone().multiplyScalar(-.7).setY(-1).addScaledVector(facing,-.13),amount);
  gripHand(bind,'Left',forward, spec.twoHanded?right.clone().addScaledVector(up,.48):up,amount,.76);
 }
}

