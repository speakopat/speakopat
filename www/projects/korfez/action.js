'use strict';
// On-foot actions and short encounters. Fictional game state only.
let aiming=false,fire=false,weapon=0,cool=0,roll=0,cover=false,swim=false,health=100,hurt=0,clip=12,reload=0;
const item=group(scene),gun=group(item),longGun=group(item);
box(gun,black,0,0,-.078,.052,.069,.231);box(gun,dark,0,-.054,0,.042,.128,.06);
for(let j=0;j<6;j++)box(gun,0x555465,0,.021,.01+j*.007,.056,.028,.003);
box(gun,0xffd283,0,.045,-.18,.011,.019,.014);
bake(gun);
const flash=glow(item,0,0,-.32,0xffa03a,.65);item.visible=false;
const cross=document.createElement('div');document.body.append(cross);
cross.style.cssText='position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font:26px Arial;color:#fff;text-shadow:0 2px 4px black;pointer-events:none';cross.textContent='⊹';cross.hidden=true;
const stats=document.createElement('div');stats.id='stats';$('ui').append(stats);stats.style.cssText='top:22.5%;right:3%;text-align:right;font-size:14px;';
let encounter=[],encounterJob=null;
function clearEncounter(){
 for(let a of encounter){
  if(a.model.sidearm){a.model.sidearm.removeFromParent();a.model.sidearm=null}
  if(a.model.rag)continue;
  characters.delete(a.model);a.model.root.removeFromParent();
  a.model.root.traverse(o=>{if(o.material===joined&&o!==a.model.proxy)o.geometry.dispose()})
 }
 encounter=[];encounterJob=null
}
function encounterAtGoal(){return !!job&&['fight','defend','hunt'].includes(missionKind())}
function resetActions(){
 punchBuffer=false;player.fight=null;player.guard=0;cool=0;
 cover=aiming=fire=swim=false;roll=0;actor.rotation.x=0;actor.rotation.z=0;item.visible=false;cross.hidden=true
}
function selectWeapon(k){
 if(k==='KeyQ')findCover();
 if(k==='KeyR'&&weapon)beginReload();
 if(k==='KeyZ'&&roll<=0&&room===-1&&!swim){
  let a=+!!keys.KeyD-+!!keys.KeyA,b=+!!keys.KeyW-+!!keys.KeyS;if(analog.active){a=analog.right;b=analog.forward}rollAngle=camYaw-Math.atan2(a,b||(!a?1:0));cover=false;roll=.65;if(typeof playRoll==='function')playRoll()
 }
 if(/^Digit[1-8]$/.test(k))changeGun(Number(k.at(-1))-1)
}
function waterSpace(x,z){return x< -14.31&&x> -142&&!islandLand(x,z)&&abs(z)<180&&(x< -37.55||abs(z+63)>3.37)&&hypot((x+96)/31,(z+51)/23)>1}
function aqua(dt){
 let p=actor.position;
 if(!swim&&abs(p.z+63)<3.4&&p.x< -35&&(keys.KeyX||clock<swimReady)){swim=true;p.x=-38.1}
 if(!swim)return false;
 let f=+!!keys.KeyW-!!keys.KeyS,s=+!!keys.KeyD-!!keys.KeyA;
 if(analog.active){f=analog.forward;s=analog.right}
 let x=p.x+(s*cos(camYaw)-f*sin(camYaw))*dt*3,z=p.z+(-s*sin(camYaw)-f*cos(camYaw))*dt*3;
 if(waterSpace(x,z)){p.x=x;p.z=z}
 p.y=lerp(p.y,keys.KeyC?-3.45:-1.57,dt*6);actor.rotation.x=-1.04;actor.rotation.y=camYaw;
 player.pose(dt,3);player.arms.forEach(([arm],i)=>arm.rotation.x=clock*3.5+i*pi);
 if(keys.KeyX&&p.x> -39.6&&abs(p.z+63)<4.6&&p.y< -1.23&&clock>swimReady){
  resetActions();actor.position.set(-35.2,0,-63);jumpV=0;keys.KeyX=false
 }
 return true
}
let swimReady=0;
function attack(){
 if(!weapon){
  combo=clock-lastStrike<.86?(combo+1)%3:0;lastStrike=clock;
  beginStrike(player,combo);cool=player.fight.duration;punchBuffer=false;return
 }
 shoot()
}
function actionStep(dt){
 let p=actor.position;hurt=max(0,hurt-dt);cool=max(0,cool-dt);

 if(roll>0&&!ride&&!board){
  roll=max(0,roll-dt);let x=p.x-5*dt*sin(rollAngle),z=p.z-5*dt*cos(rollAngle);
  if(canStand(x,z)){p.x=x;p.z=z}
  actor.rotation.y=rollAngle;player.body.rotation.x=-TAU*(1-roll/.65);
  player.body.position.y+=.96*(1-cos(player.body.rotation.x));player.body.position.z=-.96*sin(player.body.rotation.x)
 }else{player.body.rotation.x=0;player.body.position.z=0}
 assistAim(dt);
 if(!ride&&!board&&!swim&&!roll){
  tickStrike(player,dt,c=>melee(player,actor.rotation.y,c));
  if((fire||punchBuffer)&&cool<=0&&!reload){punchBuffer=false;actor.rotation.y=camYaw;attack()}
  if(aiming||fire||cool>0){
   actor.rotation.y=camYaw;
   let [arm,fore]=player.arms[1];arm.rotation.x=weapon?1.49:.45+1.07*sin(pi*cool/.415);fore.rotation.x=.12;
   if(weapon===2)player.arms[0][0].rotation.x=1.36
  }
 }
 item.visible=!!weapon&&(!ride||!ride.kind&&(fire||aiming||barrelKick>0))&&!board&&!swim&&roll<=0&&cinema<0;
 if(item.visible){
  let hand=player.arms[1][1];hand.updateWorldMatrix(true,false);
  item.position.set(0,-.31,0).applyMatrix4(hand.matrixWorld);
  item.rotation.set(aiming||fire||cool>0?0:-1.27,actor.rotation.y,0,'YXZ');gun.visible=weapon===1;longGun.visible=!gun.visible;
  flash.visible=cool>(weapon===1?.249:.097);flash.position.z=weapon===1?-.21:-.55
 }
 if(encounterJob&&encounterJob!==job)clearEncounter();
 if(encounterAtGoal()&&room===-1&&encounterJob!==job)deployWave();
 updateHostiles(dt);
 combatUpdate(dt);
 if(health<=0){failOperation();ride=null;board=null;actor.visible=true;resetActions();resetSearch();health=100;room=0;actor.position.set(310,0,2);notify(say('Güvenli evdesin. Y ile son aşamayı dene.','You woke up at home. Y retries the last stage.'))}
 if(room===0)health=min(100,health+dt*8)
}
function actionUI(){
 showLock();
 setHidden(cross,freeMap||paused||cinema>=0||!!ride?.kind||!(aiming||fire||hitTimer||killUntil>clock)||swim);
 battleStatus()
}
onmousedown=e=>{if(canLook()&&!ride?.kind&&!board){audioOn();if(e.button===2){aiming=true;tiltOffset=clamp(tilt-.135,-1.04,1.04)};if(e.button===0){manualAimUntil=0;fire=true;punchBuffer=!ride}}};
onmouseup=e=>{if(e.button===2){if(aiming&&weapon&&!ride)tilt=clamp(tiltOffset+.135,-.36,1.12);aiming=false;}if(e.button===0)fire=false};

