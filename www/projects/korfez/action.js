'use strict';
// On-foot actions and short encounters. Fictional game state only.
let aiming=false,fire=false,weapon=0,cool=0,roll=0,cover=false,swim=false,health=100,hurt=0,clip=12,reload=0;
const item=group(scene),gun=group(item),longGun=group(item);
box(gun,black,0,0,-.078,.052,.069,.231);box(gun,dark,0,-.054,0,.042,.128,.06);
box(longGun,dark,0,0,-.142,.071,.089,.49);box(longGun,0x85492c,0,-.04,.148,.08,.101,.27);
box(longGun,black,0,-.082,-.056,.06,.155,.08);cyl(longGun,black,0,.007,-.454,.022,.223).rotation.x=pi/2;
const flash=glow(item,0,0,-.32,0xffa03a,.65);item.visible=false;
const cross=document.createElement('div');document.body.append(cross);
cross.style.cssText='position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font:26px Arial;color:#fff;text-shadow:0 2px 4px black;pointer-events:none';cross.textContent='⊹';cross.hidden=true;
const stats=document.createElement('div');$('ui').append(stats);stats.style.cssText='top:17%;right:3%;text-align:right;font-size:14px;';
let encounter=[],encounterJob=null;
function makeEncounter(){
 let p=target();if(!p||!isFinite(p[0]))return;
 for(let i=0;i<2;i++){
  let model=person(),q=model.root.position;dressCivilian(model,i*2);q.set(p[0]+(i?3:-3),0,p[1]+3);
  if(block(q.x,q.z,.3))q.set(p[0],0,p[1]+i);
  encounter.push({model,hp:2,cool:1.4+i})
 }
 encounterJob=job
}
function clearEncounter(){
 for(let a of encounter){
  if(a.model.rag)continue;
  characters.delete(a.model);a.model.root.removeFromParent();
  a.model.root.traverse(o=>{if(o.material===joined)o.geometry.dispose()})
 }
 encounter=[];encounterJob=null
}
function encounterAtGoal(){
 if(!job||!job.story||![3,7,12,17,22,27,32,38,39].includes(mainJobs.indexOf(job)))return false;
 return step===job.route.indexOf('M')&&job.route.includes('M')||step===job.route.indexOf('X')&&job.route.includes('X')||step===job.route.indexOf('Y')&&job.route.includes('Y')
}
function resetActions(){
 punchBuffer=false;player.fight=null;player.guard=0;cool=0;
 cover=aiming=fire=swim=false;roll=0;actor.rotation.x=0;actor.rotation.z=0;item.visible=false;cross.hidden=true
}
function selectWeapon(k){
 if(k==='KeyQ')findCover();
 if(k==='KeyR'&&weapon)beginReload();
 if(k==='KeyZ'&&roll<=0&&room===-1&&!swim){
  let a=+!!keys.KeyD-+!!keys.KeyA,b=+!!keys.KeyW-+!!keys.KeyS;rollAngle=camYaw-Math.atan2(a,b||(!a?1:0));cover=false;roll=.65;if(typeof playRoll==='function')playRoll()
 }
 if(/^Digit[1234]$/.test(k))changeGun(Number(k.at(-1))-1)
}
function waterSpace(x,z){return x< -14.31&&x> -142&&!islandLand(x,z)&&abs(z)<180&&(x< -37.55||abs(z+63)>3.37)&&hypot((x+96)/31,(z+51)/23)>1}
function aqua(dt){
 let p=actor.position;
 if(!swim&&abs(p.z+63)<3.4&&p.x< -35&&keys.KeyX){swim=true;p.x=-38.1}
 if(!swim)return false;
 let f=+!!keys.KeyW-!!keys.KeyS,s=+!!keys.KeyD-!!keys.KeyA;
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
 if(!ride&&!board&&!swim&&!roll){
  tickStrike(player,dt,c=>melee(player,actor.rotation.y,c));
  if((fire||punchBuffer)&&cool<=0&&!reload){punchBuffer=false;actor.rotation.y=camYaw;attack()}
  if(aiming||fire||cool>0){
   actor.rotation.y=camYaw;
   let [arm,fore]=player.arms[1];arm.rotation.x=weapon?1.49:.45+1.07*sin(pi*cool/.415);fore.rotation.x=.12;
   if(weapon===2)player.arms[0][0].rotation.x=1.36
  }
 }
 item.visible=!!weapon&&!ride&&!board&&!swim&&cinema<0;
 if(item.visible){
  let hand=player.arms[1][1];hand.updateWorldMatrix(true,false);
  item.position.set(0,-.31,0).applyMatrix4(hand.matrixWorld);
  item.rotation.set(aiming||fire||cool>0?0:-1.27,actor.rotation.y,0,'YXZ');gun.visible=weapon===1;longGun.visible=!gun.visible;
  flash.visible=cool>(weapon===1?.249:.097);flash.position.z=weapon===1?-.21:-.55
 }
 if(encounterJob&&encounterJob!==job)clearEncounter();
 if(encounterAtGoal()&&room===-1&&encounterJob!==job)makeEncounter();
 for(let a of encounter){
  if(a.down)continue;
  let q=a.model.root.position,ally=teammate(),victim=ally&&dist(q,ally)<dist(q,here())?ally:here(),d=dist(q,victim);a.model.root.visible=room<0&&d<60;
  if(!a.model.root.visible||d>18)continue;
  pushBack(a,dt);
  tickStrike(a.model,dt,()=>{if(victim===ally&&dist(q,ally)<1.76){impact(.5);duo.hp-=10;duo.mate.stagger=.35}else if(dist(q,here())<1.76&&!ride&&!roll&&!cover){impact(.49);hurt=.4;health-=aiming&&!weapon?3:10}});
  if(a.model.stagger){a.model.pose(dt,0);continue}
  let r=Math.atan2(q.x-victim.x,q.z-victim.z);a.model.root.rotation.y=r;
  let x=q.x-sin(r)*dt*2.28,z=q.z-cos(r)*dt*2.28;
  const moving=d>1.28&&canStand(x,z);if(moving)q.set(x,0,z);
  a.model.pose(dt,moving?2.28:0);if(d<2)a.model.guard=.37;
  if((!ride||ally===victim)&&d<1.72&&(a.cool-=dt)<=0){a.cool=1.4;beginStrike(a.model,combo%2)}
 }
 combatUpdate(dt);
 if(health<=0){clearEncounter();resetActions();cancelJob();health=100;room=0;actor.position.set(310,0,2);notify(say('Güvenli evde uyandın.','You woke up at home.'))}
 if(room===0)health=min(100,health+dt*8)
}
function actionUI(){
 cross.hidden=paused||cinema>=0||ride||!aiming||swim;
 let remaining=encounter.filter(a=>!a.down).length;
 stats.textContent=swim?say('C dal • X iskeleye çık','C dive • X climb at pier'):(remaining||weapon||health<100?'♥ '+Math.ceil(health)+(weapon?'    /    '+(reload?'…':clip+' / '+(unlimited?'∞':inventory[weapon].reserve)):'')+(remaining?'   •   '+say('Rakip ','Rivals ')+remaining:''):'');
 stats.style.color=hurt?'#ff6259':'white'
}
onmousedown=e=>{if(canLook()&&!ride){audioOn();if(e.button===2){aiming=true;tiltOffset=clamp(tilt-.135,-1.04,1.04)};if(e.button===0){fire=true;punchBuffer=true}}};
onmouseup=e=>{if(e.button===2){if(aiming&&weapon)tilt=clamp(tiltOffset+.135,-.36,1.12);aiming=false;}if(e.button===0)fire=false};

