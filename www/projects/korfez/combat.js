'use strict';
const guns=[null,{size:12,time:1.03,delay:.295,range:54,damage:2,spread:.006,reserve:60},{size:30,time:1.61,delay:.109,range:94,damage:1,spread:.012,reserve:120},{size:7,time:1.92,delay:.74,range:28,damage:1,spread:.065,reserve:35},
 {size:24,time:1.21,delay:.079,range:40,damage:1,spread:.027,reserve:96},
 {size:5,time:2.08,delay:.98,range:165,damage:6,spread:.001,reserve:20},
 {size:6,time:1.45,delay:.45,range:62,damage:4,spread:.009,reserve:36},
 {size:60,time:2.65,delay:.143,range:95,damage:2,spread:.02,reserve:120}];
const inventory=guns.map(g=>g?{clip:g.size,reserve:g.reserve}:null);
let shoulder=0,barrelKick=0,rollAngle=0,tiltOffset=0,hitTimer=0,coverWall=null;
const rays=Array.from({length:7},()=>{let g=new T.BufferGeometry().setFromPoints([new V(),new V()]);let l=new T.Line(g,new T.LineBasicMaterial({color:0xffdb96,transparent:true,depthWrite:false}));l.frustumCulled=false;scene.add(l);l.visible=false;return l});
const scatter=group(item);
box(scatter,0x60412f,0,-.078,.025,.061,.134,.112);
box(scatter,0x23262a,0,0,-.148,.081,.103,.46);box(scatter,0x684432,0,-.021,.193,.091,.12,.247);
for(let y of [-.043,.012])cyl(scatter,0x23252a,0,y,-.462,.026,.44).rotation.x=pi/2;
box(scatter,0x7c5033,0,-.057,-.381,.071,.061,.211);
for(let j=0;j<6;j++)box(gun,0x555465,0,.021,.01+j*.007,.056,.028,.003);
for(let j=0;j<12;j++)box(longGun,0x444954,0,.045,-.047-j*.026,.071,.027,.015);
box(longGun,0x303035,0,.091,-.097,.043,.081,.093);box(gun,0xffd283,0,.045,-.18,.011,.019,.014);
const weaponUnlocks=[0,0,10,6,3,24,16,35];
function weaponUnlocked(id){return id<=1||unlimited||(typeof ownedWeapons!=='undefined'&&ownedWeapons.has(id))||progress()>=(weaponUnlocks[id]??0)}
function changeGun(id){
 if(!weaponUnlocked(id)){
  sfx('click');
  return notify(arsenal[id][+en]+'  •  '+say(weaponUnlocks[id]+'. ana görevde açılır','Unlocks at story mission '+weaponUnlocks[id]),2)
 }
 if(weapon)inventory[weapon].clip=clip;
 weapon=id;clip=inventory[id]?.clip||0;reload=0;cool=.13;player.fight=null;punchBuffer=false;
 notify(arsenal[id][+en],1)
}
function refillAll(){for(let i=1;i<guns.length;i++){let info=guns[i];inventory[i]={clip:info.size,reserve:info.reserve}}clip=inventory[weapon]?.clip||0}
function beginReload(){
 if(!weapon||reload||clip===guns[weapon].size)return;
 if(!inventory[weapon].reserve){sfx('click');return}
 reload=guns[weapon].time;if(typeof playReload==='function')playReload(false);else sfx('click')
}
function loadChamber(){
 let g=inventory[weapon];if(!g)return;
 let take=min(guns[weapon].size-clip,g.reserve);
 g.reserve-=take;clip+=take;g.clip=clip;if(typeof playReload==='function')playReload(true);else sfx('click')
}
function findCover(){
 if(cover){cover=false;coverWall=null;return}
 let p=actor.position,near=1.26;
 for(let w of walls){
  let dx=p.x-clamp(p.x,w.x-w.w,w.x+w.w),dz=p.z-clamp(p.z,w.z-w.d,w.z+w.d),d=hypot(dx,dz);
  if(w.h>.79&&d<near&&d>.01){coverWall=pos(dx/d,dz/d);near=d}
 }
 cover=near<1.26;notify(cover?say('Siperde • Q çık','In cover • Q leave'):say('Duvara yaklaş','Get closer to a wall'),1)
}
function rayImpact(origin,direction,range){
 let p=origin.clone(),travel=0,hit=null;
 let list=[...encounter,...people].filter(a=>!a.down&&a.model.root.visible&&dist(origin,a.model.root.position)<range+1);
 for(;travel<range;travel+=.14){
  p.copy(origin).addScaledVector(direction,travel);
  if(p.y<.01||block(p.x,p.z,.02,false,p.y)||p.y<1.34&&carHit(p.x,p.z,.01,ride))break;
  hit=list.find(a=>{let q=a.model.root.position,height=p.y-q.y;return height>0&&height<1.84&&dist(q,p)<(height>1.53?.174:.34)});
  if(hit)break
 }
 return {p,hit}
}
function shoot(){
 const spec=guns[weapon];if(!spec||reload)return;
 if(!clip){beginReload();cool=.22;return}
 if(!unlimited)clip--;
 inventory[weapon].clip=clip;cool=spec.delay;
 career.shots++;
 const carAim=ride?inCarShot(spec):null;
 const origin=carAim?.src||actor.position.clone().add(new V(0,1.37-duck*.43,0));
 let baseYaw=camYaw,angle=aiming?-tiltOffset:0;
 if(carAim){baseYaw=Math.atan2(-carAim.ray.x,-carAim.ray.z);angle=Math.asin(carAim.ray.y)}
 else if(aiming&&shoulder>.8){
  let fwd=camera.getWorldDirection(new V()),aimPoint=rayImpact(camera.position,fwd,spec.range).p.sub(origin).normalize();
  baseYaw=Math.atan2(-aimPoint.x,-aimPoint.z);angle=Math.asin(aimPoint.y)
 }
 let spread=spec.spread*(1-min(.24,career.hits*.0015))*(aiming?.47:1.5)*(1+walkSpeed*.17+barrelKick*1.25);
 for(let i=0;i<(weapon===3?7:1);i++){
  let a=baseYaw+(Math.random()-.5)*spread*2,t=angle+(Math.random()-.5)*spread*2+barrelKick*.048;
  let dir=new V(-sin(a)*cos(t),sin(t),-cos(a)*cos(t)),{p,hit}=rayImpact(origin,dir,spec.range);
  let carPoint=hitRunner(origin,dir,spec.range);if(carPoint&&!hit){chaseDamage(spec.damage);p=carPoint}
  if(hit){if(encounter.includes(hit)&&!hitTimer)career.hits++;strikeHit(hit,a,spec.damage*(p.y>1.52?2:1),4.15);hitTimer=.17}
  else if(typeof sparkBurst==='function'&&i===0)sparkBurst(p,4);
  let l=rays[i];l.geometry.setFromPoints([origin.clone().addScaledVector(dir,.58),p]);l.visible=true;l.material.opacity=.83
 }
 if(typeof triggerMuzzleLight==='function')triggerMuzzleLight(origin);
 barrelKick=weapon===3?1:.59;if(typeof playGunshot==='function')playGunshot(weapon>=4?2:weapon);else{impact(.82);sound(weapon===3?55:90,.117)}
 if(!chase&&!encounter.length&&!heat)alertPolice()
}
function combatUpdate(dt){
 if(immortal)health=100;
 if(reload){reload=max(0,reload-dt);if(!reload)loadChamber()}
 barrelKick=max(0,barrelKick-dt*5.6);hitTimer=max(0,hitTimer-dt);
 cross.textContent=hitTimer?'×':'⊹';cross.style.color=hitTimer?'#ff8359':'#fff';
 for(let l of rays)if(l.visible&&((l.material.opacity-=dt*14)<=0))l.visible=false;
 if(weapon&&item.visible){
  for(let i=1;i<armory.length;i++)armory[i].visible=weapon===i;
  flash.position.z=[0,-.205,-.563,-.694,-.324,-.814,-.312,-.564][weapon];flash.visible=barrelKick>.29;
  item.rotation.x=reload?-.68:aiming||fire||cool>0?barrelKick*.19-tiltOffset:-1.27
 }
}
let sprintFov=0;
function aimView(dt){
 shoulder=lerp(shoulder,!ride&&!board&&!swim&&!roll&&aiming&&weapon?1:0,1-Math.exp(-dt*15));
 if(shoulder<.001)shoulder=0;
 const sprinting=!ride&&!board&&!swim&&!aiming&&walkSpeed>4.6;
 sprintFov=lerp(sprintFov,sprinting?4.5:0,1-Math.exp(-dt*6));
 camera.fov=60+sprintFov-shoulder*(weapon===5?40:14);camera.updateProjectionMatrix()
}
function shoulderView(){
 if(!shoulder)return;
 let right=new V(cos(camYaw),0,-sin(camYaw)),focus=actor.position.clone();focus.y+=1.485-duck*.404;
 focus.addScaledVector(right,shoulder*.478);
 let dir=new V(-sin(camYaw)*cos(tiltOffset),-sin(tiltOffset),-cos(camYaw)*cos(tiltOffset));
 let back=1.96;
 for(let d=.21;d<=back;d+=.13){let p=focus.clone().addScaledVector(dir,-d);if(block(p.x,p.z,.09,false,p.y)){back=d-.14;break}}
 camera.position.lerp(focus.clone().addScaledVector(dir,-back),shoulder);
 let view=camera.getWorldDirection(new V()).lerp(dir,shoulder);view.y+=barrelKick*.023;camera.lookAt(view.add(camera.position));camera.updateMatrixWorld()
}

