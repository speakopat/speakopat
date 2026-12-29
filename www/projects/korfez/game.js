'use strict';
const $=id=>document.getElementById(id),storageKey='korfez-erdek-v1',dist=(a,b)=>hypot(a.x-b.x,a.z-b.z),pos=(x,z)=>new V(x,0,z),turn=(a,b,t)=>a+Math.atan2(sin(b-a),cos(b-a))*t;
let saveData={};try{saveData=JSON.parse(localStorage.getItem(storageKey))||{}}catch{}
let en=!!saveData.en,done=new Set(saveData.done||[]),look=saveData.look||0,hero=0,room=-1,paused=false,cinema=-1,freeMap=false;
let job=null,step=0,seconds=0,toastTime=0,heat=0,board=null,ride=null,camYaw=0,tilt=.192,orbitTime=0,clock=0,jumpV=0,duck=0,sideIndex=0,walkSpeed=0,moving=false;
const say=(tr,eng)=>en?eng:tr,keys={},models=[person(0),person(1),person(2),person(0,1),person(0,2)],cars=[],people=[],loot=[],taken=new Set(saveData.taken||[]);
let player=models[0],actor=player.root;actor.position.set(-8.4,0,45);
for(let m of models)m.root.visible=m===player;
installVehicles();const mentor=person(1);mentor.root.position.set(-32,0,-63);mentor.root.rotation.y=-pi/2;
function progress(){return mainJobs.filter(m=>done.has(m.id)).length}
function unavailable(id){return lockedReason(id,progress(),en)}
function notify(t,secs=3){if(typeof sfx==='function'&&clock>0)sfx('note');$('toast').textContent=t;toastTime=secs}
const defaultHeroState=[
 {x:-8.4,z:45,yaw:0,room:-1},
 {x:6.4,z:-12.75,yaw:-pi/2,room:-1},
 {x:54.4,z:-66.75,yaw:-pi/2,room:-1}
];
const heroState=defaultHeroState.map((d,i)=>{
 const s=saveData.heroState?.[i];
 return s&&Number.isFinite(s.x)&&Number.isFinite(s.z)?{x:s.x,z:s.z,yaw:s.yaw||0,room:Number.isInteger(s.room)?s.room:-1}:{...d}
});
function save(){
 if(actor){
  const cur=here();
  heroState[hero]={x:cur.x,z:cur.z,yaw:ride?ride.a:actor.rotation.y,room}
 }
 try{localStorage.setItem(storageKey,JSON.stringify({...saveData,career,controls:controlPrefs,mouseGain,touch:window.touchSetting?.(),properties:[...titleDeeds],ownedWeapons:typeof ownedWeapons!=='undefined'?[...ownedWeapons]:[0,1],voice:narration,alerts:soundAlerts,done:[...done],taken:[...taken],hero,heroState,look,en,funds,stash,home:room===0||saveData.home}));return true}
 catch{notify(say('Kayıt yazılamadı','Save failed'));return false}
}
function swap(id,keepSpot=false){
 if(typeof resetActions==="function")resetActions();
 const changing=id!==hero&&!keepSpot;
 let prev=actor,prevPos=prev.position.clone(),prevRot=prev.rotation.y;
 if(changing){
  let outPos=here().clone(),outYaw=ride?ride.a:prev.rotation.y;
  if(ride){
   let side=[-1,1].find(s=>{let dp=doorPoint(ride,s);return canStand(dp.x,dp.z)});
   if(side)outPos.copy(doorPoint(ride,side));
   ride.v=0;if(!ride.kind)handlingReset(ride);ride=null
  }
  heroState[hero]={x:outPos.x,z:outPos.z,yaw:outYaw,room};
 }
 prev.visible=false;hero=id;const modelIdx=id===0&&look?2+look:id;player=models[modelIdx];if(typeof ensureHeroDressed==='function')ensureHeroDressed(modelIdx);actor=player.root;
 if(changing){
  const st=heroState[id]||defaultHeroState[id];
  room=st.room;actor.position.set(st.x,0,st.z);actor.rotation.set(0,st.yaw||0,0);
  camYaw=st.yaw||0;orbitTime=0;jumpV=0;
 }else{
  actor.position.copy(prevPos);actor.rotation.y=prevRot;
 }
 actor.visible=!ride;
 mentor.root.visible=id!==1&&(progress()===0||job?.id===0)
}
function switchHero(){
 if(job||cinema!==-1||board||swim||roll>0)return notify(say('Görev sırasında karakter sabit.','Character locked on duty.'));
 for(let i=1;i<3;i++){let id=(hero+i)%3;if(!unavailable(id)){swap(id);save();notify(names[id]);return}}
 notify(say('Şu anda başka karakter yok.','No other character is available.'))
}
function addCar(color,x,z,a=0,auto=false,police=false){
 let c=coachwork(color,police);c.paintColor=color;cars.push(c);c.root.position.set(x,0,z);c.a=c.root.rotation.y=a;c.auto=auto;if(auto)c.civilian=cabPassenger(c);c.cruise=6+rnd()*4;c.v=auto?c.cruise:0;return c
}
const coupe=addCar(0x0ec6b8,-4.05,35),colors=[0x94213b,0xebae39,0x3e698b,0xe5c99c,0xa3aec2,0x283149,0xd05f48];
for(let x of roadsX)for(let j=0;j<8;j++){
 let s=j%2?1:-1;addCar(pick(colors),x+s*2,-139+j*27+rnd()*9,s>0?0:pi,true)
}
for(let z of roadsZ)for(let i=0;i<4;i++){
 let s=i%2?1:-1;addCar(pick(colors),9+i*33,z+s*2,-s*pi/2,true)
}
const patrol=addCar(0xe5e6e6,120,-34,0,false,true);patrol.root.visible=false;
for(let i=0;i<67;i++){
 let model=person(),square=i>=47,x=square?9+rnd()*21:pick([-9.8,-8.2,7.1,41,55,89]),z=square?-80+rnd()*34:-137+rnd()*203;
 if(square&&abs(x-20)<4)x=12;
 if(hypot(x+8.4,z-45)<10||(abs(x+8.4)<3.5&&z>25&&z<46))z-=22;
 model.root.position.set(x,0,z);people.push({model,x,z,lo:square?-79:-139,hi:square?-47:69,v:(rnd()<.5?1:-1)*(.74+rnd()*.58)})
}
for(let [x,z] of [[-10,58],[-9,-111],[10,-74],[44,38],[78,24],[139,-128],[29,-48],[-35,-62],[52,-86],[99,34],[8,-27],[109,-40]]){
 let k=group(scene,x,1,z);mesh(k,new T.TorusGeometry(.23,.055,7,20),gold,0,0,0);mesh(k,tiny,ice,0,0,0,.104,.15,.1);bake(k);glow(k,0,0,0,0xffbd46,1);
 k.userData.built=true;k.visible=!taken.has(loot.length)&&hypot(x+8.4,z-45)<(low?45:90);loot.push(k)
}
function here(){return ride?ride.root.position:actor.position}
function alertPolice(){startSearch()}
// Bucket colliders for bullets, foot traffic and vehicle sweeps.
const sectors=new Map(),emptySector=[];
let indexedWalls=0;function indexWalls(){
for(let w of walls.slice(indexedWalls)){
 for(let i=floor((w.x-w.w-6)/48);i<=floor((w.x+w.w+6)/48);i++){
  for(let j=floor((w.z-w.d-6)/48);j<=floor((w.z+w.d+6)/48);j++){
   let id=i*4096+j;if(!sectors.has(id))sectors.set(id,[]);sectors.get(id).push(w)
  }
 }
}
indexedWalls=walls.length}
indexWalls();
function wallsNear(x,z){return sectors.get(floor(x/48)*4096+floor(z/48))||emptySector}
function block(x,z,r,vehicle=false,y=0){
 if(room!==-1){if(abs(x-310-30*room)>5.81-r||abs(z)>5.81-r)return true}
 else if(!(islandLand(x,z,r)&&!vehicle)&&!(onLand(x-r,z-r)&&onLand(x+r,z+r)&&onLand(x-r,z+r)&&onLand(x+r,z-r))&&(vehicle||x< -37+r||x> -13||abs(z+63)>3.1-r))return true;
 for(let w of wallsNear(x,z))if(y<w.h&&abs(x-w.x)<w.w+r&&abs(z-w.z)<w.d+r)return true;
 return false
}
// Each 16 m cell contains all centres within a 5 m margin of its edges.
const vehicleCells=new Map(),usedCells=[];
function indexCars(){
 for(const row of usedCells)row.length=0;
 usedCells.length=0;
 for(const c of cars){
  const {x,z}=c.root.position;
  for(let i=floor((x-5)/16);i<=floor((x+5)/16);i++)
   for(let j=floor((z-5)/16);j<=floor((z+5)/16);j++){
    const k=i*4096+j;
    let row=vehicleCells.get(k);
    if(!row)vehicleCells.set(k,row=[]);
    if(!row.length)usedCells.push(row);
    row.push(c)
   }
 }
}
function nearbyCars(x,z){return usedCells.length?vehicleCells.get(floor(x/16)*4096+floor(z/16))||emptySector:cars}
function carHit(x,z,r,ignore){
 for(let c of nearbyCars(x,z)){
  if(c===ignore||c.police&&!heat||c.root.position.y>3)continue;
  let dx=x-c.root.position.x,dz=z-c.root.position.z;
  if(abs(dx)>4||abs(dz)>4)continue;
  if(abs(dx*cos(c.a)-dz*sin(c.a))<.96+r&&abs(dx*sin(c.a)+dz*cos(c.a))<2.19+r)return c
 }
}
function canStand(x,z,y=0){return !block(x,z,.265,false,y)&&!carHit(x,z,.24)}
function doorPoint(c,s){let p=c.root.position;return pos(p.x+s*1.55*cos(c.a),p.z-s*1.55*sin(c.a))}
function nearest(){
 let best=3.8,out;
 for(let c of cars){if(c===runner||c.police||c.root.position.y>1)continue;let d=dist(actor.position,c.root.position);if(d<best){best=d;out=c}}
 return out
}
function toggleCar(){
 if(swim||roll>0||room>=0||board||actor.position.y>.18&&!ride)return;
 let c=ride||nearest();if(!c)return;if(c.kind)return takeSpecial(c);
 if(ride&&abs(c.v)>2)return notify(say('Önce yavaşla','Slow down first'));
 let edge,side;
 const preferred=dist(actor.position,doorPoint(c,-1))<dist(actor.position,doorPoint(c,1))?-1:1;
 for(const shift of [0,.66,-.66,1.24,-1.24]){
  for(const sign of [preferred,-preferred]){
   const p=doorPoint(c,sign);p.x+=shift*sin(c.a);p.z+=shift*cos(c.a);
   if(!canStand(p.x,p.z)||!lineClear(c.root.position,p,.7))continue;
   if(!ride&&!lineClear(actor.position,p,.7))continue;
   edge=p;side=sign;break
  }
  if(edge)break
 }
 if(!side)return notify(say('Kapılar kapalı alanda','Doors blocked'));
 let driver=null;
 if(c.auto){
  if(missionKind()==='steal')stolenCar=c;
  alertPolice();let m=person();dressCivilian(m,people.length);m.root.position.copy(c.root.position);
  driver={model:m,x:c.root.position.x,z:c.root.position.z,lo:-139,hi:70,v:0}
 }
 c.auto=false;c.v=0;handlingReset(c);board={c,side,driver,out:!!ride,t:0,from:actor.position.clone(),edge};
 if(typeof playCarDoor==='function')playCarDoor(false);
 fire=aiming=punchBuffer=false;
 if(ride){actor.position.copy(c.root.position);actor.visible=true;ride=null}
}
function animateDoor(dt){boarding(dt)}
function walk(dt){
 if(aqua(dt))return;
 if(roll>0){walkSpeed=0;player.pose(dt,0);return}
 let p=actor.position,f=+!!keys.KeyW-!!keys.KeyS,s=+!!keys.KeyD-!!keys.KeyA;
 if(analog.active){f=analog.forward;s=analog.right}
 let m=hypot(f,s);
 if(cover&&(!coverWall||f<0))cover=false;
 duck=lerp(duck,keys.KeyC||cover&&!aiming&&!fire?1:0,min(1,dt*10));
 const sprinting=analog.active?m>.84:keys.ShiftLeft||keys.ShiftRight;
 let speed=keys.KeyC||cover?1.75:sprinting?(agile?10.4:6.35):3.43;
 if(analog.active){
  const run=agile?10.4:6.35;
  speed=keys.KeyC||cover?speed*m:m<=.84?3.43*m/.84:lerp(3.43,run,(m-.84)/.16)
 }
 if(sprinting&&aiming&&weapon) speed=min(speed,4.65);
 let dx=(cos(camYaw)*s-sin(camYaw)*f)*speed*dt/(m||1),dz=(-cos(camYaw)*f-sin(camYaw)*s)*speed*dt/(m||1);
 if(cover&&coverWall){let along=dx*coverWall.x+dz*coverWall.z;dx-=along*coverWall.x;dz-=along*coverWall.z}
 let oldX=p.x,oldZ=p.z,strafe=aiming||fire||cool>0||punchBuffer;
 if(strafe)actor.rotation.y=camYaw;
 if(m){
  if(canStand(p.x+dx,p.z,p.y))p.x+=dx;
  if(canStand(p.x,p.z+dz,p.y))p.z+=dz;
  // A moving car can leave the pedestrian inside its footprint.
  if(oldX===p.x&&oldZ===p.z){
   const obstacle=carHit(p.x,p.z,.24);
   if(obstacle&&!obstacle.kind){
    for(const sign of [-1,1]){
     const exit=doorPoint(obstacle,sign);
     if(canStand(exit.x,exit.z,p.y)&&lineClear(p,exit,.6)){p.x=exit.x;p.z=exit.z;break}
    }
   }
  }
 }
 jumpV-=dt*15;p.y=max(0,p.y+jumpV*dt);if(p.y===0)jumpV=0;
 walkSpeed=footTravel(player,oldX,oldZ,dt,!strafe,duck);
 if(room===-1)for(let i=0;i<loot.length;i++){const l=loot[i];if(!taken.has(i)&&dist(p,l.position)<1.1){collectItem(l,i)}}
}
function drive(dt){
 if(ride.kind)return driveSpecial(dt,ride);
 carPhysics(ride,dt)
}
function traffic(dt){
 arterialTraffic(dt);indexCars();
 let p=here();
 for(let c of cars){
  let q=c.root.position;
  if(!c.police)c.root.visible=room===-1&&(q.x-p.x)**2+(q.z-p.z)**2<(low?49:78)**2;
  if(!c.auto||c.regional&&!c.routeDistance)continue;
  let dx=-sin(c.a),dz=-cos(c.a),x=q.x+dx*3.08,z=q.z+dz*3.08;
  let wait=carHit(x,z,.68,c)||board&&hypot(x-board.edge.x,z-board.edge.z)<1.7||(!ride&&hypot(x-p.x,z-p.z)<1.36);
  c.v=wait?0:min(c.cruise,c.v+dt*4);
  q.x+=dx*c.v*dt;q.z+=dz*c.v*dt;
  if(c.regional){
   c.routeDistance-=dt*c.v;
   if(c.routeDistance<0){c.a=c.root.rotation.y=c.a+pi;c.routeDistance=c.segmentLength;if(dist(p,q)>80)q.set(-6000,0,0)}
  }else{
   let wx=q.x>149?-4:q.x< -4.5?148:q.x,wz=q.z>77?-148:q.z< -149?76:q.z;
   if(wx!==q.x||wz!==q.z){
    if(!block(wx,wz,1.1,true)&&!carHit(wx,wz,2.4,c)&&hypot(wx-p.x,wz-p.z)>18)q.set(wx,0,wz);
    else c.v=0;
   }
  }
  if(c.root.visible)for(let w of c.tires)w.rotation.x-=dt*c.v*2.9
 }
 for(let a of people){
  if(a.down)continue;
  if(a.model.stagger){a.model.stagger-=dt;pushBack(a,dt);a.model.pose(dt,0);continue}
  let q=a.model.root.position;
  let d=dist(p,q);a.model.root.visible=room===-1&&d<57;if(!a.model.root.visible)continue;
  let hitBy=null;
  for(let c of nearbyCars(q.x,q.z)){
   if(!c.root.visible||c.root.position.y>.5)continue;
   if(c.kind&&c.kind!=='moto')continue;
   if(abs(c.v)<(c.kind?6:4.2))continue;
   if(dist(c.root.position,q)<(c.kind?1.35:2.25)){hitBy=c;break}
  }
  if(hitBy){strikeHit(a,hitBy.a+(hitBy.v<0?pi:0),2,min(9,abs(hitBy.v)*.64),hitBy===ride);continue}
  let beforeX=q.x,beforeZ=q.z,z=q.z+dt*a.v;if(z<a.lo||z>a.hi||block(q.x,z,.18)||carHit(q.x,z,.2)||d<.78)a.v*=-1;
  else q.z=z;
  if(!ride&&d<2.8){let step=q.x+(q.x<p.x?-1:1)*dt*1.54;if(canStand(step,q.z))q.x=step}
  if(ride&&d<3.6){let x=q.x+(q.x<p.x?-1:1)*dt*3.7;if(canStand(x,q.z))q.x=x}
  footTravel(a.model,beforeX,beforeZ,dt)
 }
 patrolStep(dt);
}

function nearRoom(){
 if(ride||board)return -1;
 if(room>=0)return dist(here(),pos(310+room*30,5.4))<2.25?room:-1;
 return rooms.findIndex(([x,z])=>dist(here(),pos(x,z))<2.06)
}
let pendingPursuit=false;
function checkPursuit(){
 if(pendingPursuit&&room<0&&job?.route[step]==='R'){pendingPursuit=false;alertPolice()}
}
function enter(){
 let i=nearRoom();if(i===-1)return false;
 if(room===-1){freeMap=false;map.style.cssText="";room=i;actor.position.set(310+30*i,0,3.68);camYaw=0}
 else{room=-1;actor.position.set(rooms[i][0]+(i===4?.37:-.37),0,rooms[i][1]);camYaw=pi/2;checkPursuit()}
 actor.rotation.y=camYaw;jumpV=0;tilt=.19;if(typeof playBuildingDoor==='function')playBuildingDoor();else sound(205,.14);return true
}
function startJob(m,replaying=false){
 if(!m||board||swim||roll>0||job||done.has(m.id)&&!replaying)return;
 if(unavailable(m.hero))return notify(names[m.hero]+' · '+unavailable(m.hero));
 pendingPursuit=false;resetTask();job=m;swap(m.hero);step=0;seconds=job.limit||0;startOperation();
 if(m.id!==0)speak(hero,m.desc[+en]);notify(names[hero]+'   /   '+m.desc[+en],4);sound(440,.18);
}
function sides(){return missions.filter(m=>!m.story&&m.ci<max(1,Math.ceil(progress()/5))&&!done.has(m.id)&&!unavailable(m.hero))}
function finish(){
 if(done.has(job.id)){
  let name=job[en?'en':'tr'];dropOperation();resetTask();job=null;step=seconds=0;mentor.root.visible=false;
  notify(say('Tekrar tamamlandı  •  ','Replay complete  •  ')+name);return
 }
 let bonus=payBonus;if(!job.story&&job.type===3)career.medals++;funds+=bonus+reward(job)+[...titleDeeds].reduce((a,i)=>a+rent[i],0);dropOperation();resetTask();done.add(job.id);let title=job[en?'en':'tr'],end=job===mainJobs.at(-1);job=null;step=0;seconds=0;mentor.root.visible=false;
 if(unavailable(hero))swap(0);
 save();sfx("cash");
 const newlyUnlocked=typeof weaponUnlocks!=='undefined'?weaponUnlocks.findIndex((req,id)=>id>1&&req===progress()):-1;
 if(newlyUnlocked>1){
  if(typeof ownedWeapons!=='undefined')ownedWeapons.add(newlyUnlocked);
  inventory[newlyUnlocked]={clip:guns[newlyUnlocked].size,reserve:guns[newlyUnlocked].reserve};
  notify(say('Yeni silah açıldı: ','New weapon unlocked: ')+arsenal[newlyUnlocked][+en]+' ('+(newlyUnlocked+1)+')',5)
 }else notify(end?say('Defter savcıda. Beşir kaçtı. Ozan’la eve döndün.','The ledger is with the prosecutor. Beşir fled. You and Ozan walked home.'):say('Görev tamamlandı  •  ','Mission complete  •  ')+title+(bonus?"   +₺"+bonus:""),5)
}
function target(){return interactiveTarget(operationTarget(destination()))}
function destination(){
 if(!job)return null;
 let code=job.route[step],r='HWB'.indexOf(code),p;
 if(room>=0&&r!==room)return [310+30*room,5.4,say('Dışarı çık','Go outside')];
 if(code==='A'){p=coupe.root.position;return [p.x,p.z,ride&&ride!==coupe?say('Araçtan in ve turkuaz arabaya bin','Switch to the turquoise car'):say('Turkuaz arabaya bin','Get into the turquoise car')]}
 if(code==='R')return pendingPursuit?[310+room*30,5.4,say('Binadan çık','Leave the building')]:[NaN,NaN,searchText()];
 if(r>=0){
  let [x,z,tr,eng]=rooms[r];if(room===r)return [310+30*r,-1.6,say('Masanın yanındaki izi incele','Inspect the clue')];
  return [x,z,(ride?say('İn ve gir','Get out and enter'):say('İçeri gir','Enter'))+'  ·  '+(en?eng:tr)]
 }
 if(code==='J'&&!islandLand(here().x,here().z)){
  if(ride?.kind==='boat')return [-56.2,-47.32,say('Ada iskelesinin yanında dur ve F ile in','Stop beside the island dock and exit with F')];
  let boat=specials.find(c=>c.kind==='boat').root.position;
  return [boat.x,boat.z,say('İskeleden tekneye bin  •  U tekneyi çağır','Board the boat at the pier  •  U to recall')];
 }
 if(code==='Z'&&islandLand(here().x,here().z))return [-55,-51,say('Tekneyle Erdek iskelesine dön','Return to Erdek pier by boat')];
 if(code==='Z'&&ride?.kind==='boat')return [-23,-58.5,say('İskelede dur ve F ile in','Stop at the pier and press F')];
 p=points[code];return [p[0],p[1],code==='P'&&ride?say('Araçtan in, iskeleye yürü','Get out and walk to the pier'):p[en?3:2]]
}
function advance(){resetTask();
 if(encounter.length)clearEncounter();
 step++;stageStart();storyCall();sound(558,.13);
 if(step===job.route.length){if(job.id===0)beginFilm();else if(job===mainJobs.at(-1))cinemaStart(ending);else finish()}
 else if(job.route[step]==='R'){pendingPursuit=true;checkPursuit()}
}
function checkJob(dt){
 if(!job||board||cinema>=0)return;
 if(seconds>0&&(seconds-=dt)<=0){failOperation();notify(say('Süre doldu. Y ile yeniden dene.','Time is up. Press Y to retry.'));return}
 let code=job.route[step],r='HWB'.indexOf(code),[x,z]=target(),d=dist(here(),{x,z});
 if(code==='R'){checkPursuit();if(!pendingPursuit&&heat<=0)advance();return}
 if(room!==r||swim)return;
 if(waterTransfer()||specialStage(dt,d))return;
 if(code==='A'){if(ride===coupe)advance();return}
 if(code==='D'){if(ride&&here().y<.2&&d<7&&abs(ride.v)<2.1)advance();return}
 if(missionAction(dt,d))return;
 if(code==='P'&&ride)return;
 if(d<(ride?5:1.75))advance()
}
function beginFilm(){
 cinema=0;actor.position.set(-30.35,0,-63);actor.rotation.y=pi/2;player.pose(0);showLine()
}
function showLine(){
 let [id,tr,eng]=introLines[cinema];speak(id,en?eng:tr);$('talk').innerHTML='<b>'+names[id]+'</b>'+(en?eng:tr)+'<small>ENTER &nbsp; ›</small>';
 let line=$('talk');line.dataset.speaker=names[id]
}
function nextLine(){
 if(sequence){filmFinish();return}
 stopTalk();if(++cinema>=introLines.length){cinema=-1;finish();camYaw=-pi/2;actor.rotation.y=camYaw}
 else showLine()
}
let audioCtx,engine,volume;
function audioOn(){
 try{
  if(!audioCtx)audioCtx=new AudioContext();
  if(audioCtx.state==='suspended')audioCtx.resume().catch(()=>{});
  if(typeof initSoundscape==='function')initSoundscape(audioCtx);
 }catch{}
}
function sound(freq,len){
 if(!audioCtx)return;
 let o=audioCtx.createOscillator(),g=audioCtx.createGain(),a=audioCtx.currentTime;o.type='triangle';o.frequency.value=freq;
 g.gain.setValueAtTime(.06,a);g.gain.exponentialRampToValueAtTime(.001,a+len);o.connect(g);g.connect(typeof audioFX!=='undefined'&&audioFX.sfxBus?audioFX.sfxBus:audioCtx.destination);o.start();o.stop(a+len)
}
const viewFocus=new V(),viewBack=new V();
function updateCamera(dt){
 if(sequence){cinematicView(dt);return}
 aimView(dt);let p=here();if(cinema>=0){
  let side=cinema===1?1:-1;
  camera.position.set(-31.2-side*.31,1.69,-61.35);camera.lookAt(-31.2+side*.38,1.54,-63);return
 }
 let back=ride?.kind==="heli"?11:ride?6.93:room>=0?3.1:4.27,h=ride?1.43:1.32-duck*.24,angle=tilt+(ride?.062:0);
 let focus=viewFocus.set(p.x,p.y+h,p.z),v=viewBack.set(sin(camYaw)*cos(angle),sin(angle),cos(camYaw)*cos(angle));
 for(let f=.12;f<back;f+=.12){
  let x=p.x+v.x*f,z=p.z+v.z*f,y=focus.y+v.y*f;
  if(room>=0&&(abs(x-310-30*room)>5.72||abs(z)>5.72||y>4.24)||wallsNear(x,z).some(w=>w.h>y&&abs(x-w.x)<w.w+.13&&abs(z-w.z)<w.d+.13)){back=max(.035,f-.14);break}
 }
 camera.position.copy(focus).addScaledVector(v,back);camera.position.y=max(swim&&keys.KeyC?-3.2:.26,camera.position.y);camera.lookAt(focus);camera.updateMatrixWorld();shoulderView()
}
const map=$('map'),ctx=map.getContext('2d');
let lastRadar=-Infinity,wasAtlas=false;
function radar(t){
 const now=performance.now();
 if(freeMap===wasAtlas&&now-lastRadar<(freeMap?32:81))return;
 wasAtlas=freeMap;lastRadar=now;
 let c=ctx,p=here(),s=room>=0?25:freeMap?atlasView.scale:3.45;
 const dpi=freeMap?2:1;
 if(map.width!==416*dpi)map.width=map.height=416*dpi;
 c.setTransform(dpi,0,0,dpi,0,0);c.fillStyle='#225664';c.fillRect(0,0,416,416);
 c.save();c.translate(208,208);if(!freeMap)c.rotate(camYaw);c.scale(s,s);c.translate(freeMap?-atlasView.x:-p.x,freeMap?-atlasView.z:-p.z);
 let rect=(x,z,w,h,color)=>{c.fillStyle=color;c.fillRect(x,z,w,h)};
 specialtyMap(c,s,rect);rect(-37,-66,23,6,'#a88772');c.fillStyle='#6a894f';c.beginPath();c.ellipse(-96,-51,32,24,0,0,TAU);c.fill();rect(-69,-53,17,4,'#be9661');rect(6,-84,36,42,'#556c5b');
 for(let x of roadsX)rect(x-4.8,-150,9.6,228,'#b9acac');
 for(let z of roadsZ)rect(-4.8,z-4.8,154,9.6,'#b9acac');
 for(let [x,z,w,d] of blocks)rect(x-w/2,z-d/2,w,d,'#6c5c67');
 function dot(x,z,color,size,letter=''){
  if(!freeMap&&(abs(x-p.x)>225/s||abs(z-p.z)>225/s))return;
  c.save();c.translate(x,z);c.scale(1/s,1/s);if(!freeMap)c.rotate(-camYaw);else if(s<.12)size*=.66;
  c.fillStyle=color;c.strokeStyle='#171426';c.lineWidth=2;c.beginPath();c.arc(0,0,size,0,TAU);c.fill();c.stroke();
  if(letter){c.fillStyle='#141728';c.font='bold 17px Arial';c.textAlign='center';c.fillText(letter,0,6)}c.restore()
 }
 if(room>=0){let x=310+room*30;rect(x-6,-6,12,12,'#a58065');dot(x,5.3,'#fff2be',9)}
 if(!freeMap)for(let [x,z,,,key] of servicePoints)dot(x,z,"#eda0ee",11,key);
 if(!freeMap)for(let i=0;i<rooms.length;i++)dot(rooms[i][0],rooms[i][1],'#63f0ce',13,['E','O','B','V','P','A'][i]);
 if(freeMap){
  c.save();c.scale(1/s,1/s);c.fillStyle='#fff0ce';c.font='bold 13px Segoe UI';c.textAlign='left';
  villageNames(c,s);c.font='bold 11px Segoe UI';
  if(s>.25)c.fillText('Zeytinli Ada',-96*s-83,-51*s+4);
  c.restore()
 }collectionDots(dot,p,s);
 dutyDots(dot,s);if(typeof armoryRadar==='function')armoryRadar(dot);searchZone(c,s);if(heat)dot(patrol.root.position.x,patrol.root.position.z,'#ff4252',10);
 if(!freeMap)for(let v of specials)dot(v.root.position.x,v.root.position.z,'#94d6fe',10,{boat:'T',heli:'H',bike:'B',moto:'M'}[v.kind]);
 if(!ride)dot(coupe.root.position.x,coupe.root.position.z,'#43ded4',7);
 if(t&&isFinite(t[0])){
  let dx=t[0]-p.x,dz=t[1]-p.z,f=freeMap?1:min(1,53/(hypot(dx,dz)||1));
  drawRoute(c,p,t,s);
  dot(p.x+dx*f,p.z+dz*f,'#ffbc52',12)
 }
 c.translate(p.x,p.z);c.rotate(-(ride?ride.a:actor.rotation.y));c.scale((freeMap?.48:1)/s,(freeMap?.48:1)/s);c.fillStyle='white';c.strokeStyle='#151429';c.lineWidth=3;
 c.beginPath();c.moveTo(0,-18);c.lineTo(-13,14);c.lineTo(0,8);c.lineTo(13,14);c.closePath();c.fill();c.stroke();c.restore()
}
const _hudMarkV=new V();
function setHidden(el,value){if(el.hidden!==value)el.hidden=value}
function hud(){
 showAtlas();actionUI();
 setHidden($('ui'),cinema>=0||paused);setHidden($('cinema'),cinema<0||paused);setHidden($('menu'),!paused);
 if(paused||cinema>=0)return;
 let t=target()||(!job&&room<0?waypoint:null),p=here(),main=mainJobs[progress()],m=job||main,near=nearRoom(),other=nearest();
 const write=(id,txt)=>{if($(id).textContent!==txt)$(id).textContent=txt};
 hostileView();missionProps(t);write('chapter',names[hero].toLocaleUpperCase(en?'en':'tr')+'   /   '+(job?(job.story?say('HİKÂYE','STORY'):say('YAN GÖREV','SIDE JOB'))+'   '+(step+1)+' · '+job.route.length:say('SERBEST DOLAŞIM','FREE ROAM')));
 write('title',job?(en?job.en:job.tr):say('Körfez','Körfez')+'  ·  '+done.size+'/'+missions.length);
 write('goal',t?t[2]+(seconds>0?'   '+Math.ceil(seconds)+' s':''):(main?'N   '+names[main.hero]+'  /  '+(en?main.en:main.tr)+'     ':'')+(sides().length?say('B   Görevler','B   Jobs'):''));
 write('time',(room>=0||p.z<78&&p.z> -150&&p.x<150?'ERDEK':district(p.x,p.z).toUpperCase())+'   •   '+timeDisplay());write('stars',heat?'★'.repeat(heat)+' '+searchText():'');
 write('place',room>=0?rooms[room][en?3:2]:p.z>78||p.z< -150||p.x>150?district(p.x,p.z):islandLand(p.x,p.z)?'Zeytinli Ada':p.x< -14?say('İskele','Pier'):p.z< -42&&p.z> -86&&p.x<44?say('Cumhuriyet Meydanı','Republic Square'):p.x<6?say('Ali Haydar Sahili','Ali Haydar Beach'):say('Erdek Merkez','Central Erdek'));
 let text=board?'':ride&&abs(ride.v)<2?'F  ·  '+say('Araçtan in','Exit car'):near>=0?'E  ·  '+(room>=0?say('Dışarı çık','Exit'):rooms[near][en?3:2]):!ride&&other?'F  ·  '+(other.auto?say('Aracı çal','Steal car'):say('Araca bin','Enter car')):room===0?(hero===0?say('K  Kaydet    V  Kıyafet','K  Save    V  Outfit'):say('K  Kaydet','K  Save')):'';
 write('action',near>=0&&!ride&&room>=0?text:(typeof gunShopTip==='function'&&gunShopTip())||propertyTip()||taskView(t)||text);
 let speed=ride?Math.round(abs(ride.v)*3.6)+'<small>KM/H</small>':'';
 if($('speed').innerHTML!==speed)$('speed').innerHTML=speed;
 let hint='<kbd>WASD</kbd> '+(ride?say('Sür','Drive'):say('Yürü','Walk'))+'　'+(ride?'<kbd>SPACE</kbd> '+say('Fren','Brake')+'　<kbd>T</kbd> '+say('Radyo','Radio'):'<kbd>SHIFT</kbd> '+say('Koş','Run'))+'　<kbd>M</kbd> '+say('Harita','Map')+'　<kbd>ESC</kbd> '+say('Menü','Menu');
 if($('keys').innerHTML!==hint)$('keys').innerHTML=hint;
 let mark=$('target'),showMark=false;
 if(!freeMap&&t&&isFinite(t[0])&&(!encounterAtGoal()||!encounter.length||dist(here(),pos(t[0],t[1]))>34)&&!chase?.started){
  let d=hypot(t[0]-p.x,t[1]-p.z),q=_hudMarkV.set(t[0],(job?.route[step]==='A'?2.32:2.68)+sin(clock*2)*.09,t[1]).project(camera);
  if(q.z<1&&q.z>0&&abs(q.x)<.96&&abs(q.y)<.91&&d>1.96){
   showMark=true;mark.style.left=(q.x+1)*50+'%';mark.style.top=(1-q.y)*50+'%';const meters=Math.ceil(d)+' m';if(mark.lastElementChild.textContent!==meters)mark.lastElementChild.textContent=meters
  }
 }
 setHidden(mark,!showMark);setHidden($('toast'),freeMap);radar(t)
}


function pause(state){
 paused=state;for(let k in keys)keys[k]=false;
 if(dialogue.src&&!dialogue.ended){if(paused)dialogue.pause();else if(narration)dialogue.play().catch(()=>{})}
 if(paused){
  duo.input=0;for(let key in keys)keys[key]=false;
  fire=aiming=false;
  releaseMouse();showGain();
  $('instructions').textContent=say('Fareyle bak, sağ tuşla nişan al. İlk sol tık fareyi oyuna bağlar. WASD hareket, Shift koşu, C eğilme, Boşluk zıplama / fren. F araç, E kapı, M harita. Evde K kayıt ve V kıyafet. 1–8 veya tekerlek silah, sol tık saldırı, R doldur, Q siper, Z yuvarlan. İskele ucunda X yüz, C dal.\nB görev defteri, N hikâye, J yan görev, G görevi bırak, Y tekrar. Evde I ikmal. İlçe merkezinde O otobüs. Tab karakter değiştirir. Araçta T radyo. Serbest dolaşımda M haritasında konum seç.','Move the mouse to look, right-click to aim. Click once to capture the mouse. WASD move, Shift run, C crouch, Space jump / brake. F car, E door, M map. At home K saves, V outfit. 1–8 or wheel weapon, click attack, R reload, Q cover, Z roll. X swim from pier, C dive.\nB assignments, N story, J side job, G leave job, Y retry. I restock at home. O bus at town centers. Tab switches characters. T radio in a car. Pick waypoints on M in free roam.')+'\n\n'+names.map((n,i)=>n+' — '+(unavailable(i)||(job?say('Görev sürüyor','Mission active'):say('Açık','Available')))).join('\n')+'\n\n'+say('Hikâye ','Story ')+progress()+'/'+mainJobs.length+'     '+say('Yan görev ','Side jobs ')+(done.size-progress())+'/'+(missions.length-mainJobs.length)+'     '+say('Keşif ','Exploration ')+taken.size+'/'+loot.length;
  $('instructions').textContent+='\n'+say('Sürüş ','Distance ')+career.km.toFixed(1)+' km    '+say('Yolcu ','Fares ')+career.fares+'    '+say('Yarış ','Races ')+career.medals+'    '+say('İsabet ','Hits ')+career.hits;
  if(job)$('instructions').textContent=names[job.hero]+'  /  '+job[en?'en':'tr']+'\n'+job.desc[+en]+'\n\n'+$('instructions').textContent;
  $('localDuo').textContent='F2 · '+say('Bölünmüş ekran','Split screen');$('intro').textContent=say('Açılış filmi','Opening film');$('cheatInput').placeholder=say('Hile kodu','Cheat code');$('cheatGo').textContent=say('Uygula','Apply');$('radio').textContent=say('Radyo dosyaları','Radio files');$('voice').textContent=say('Yerel ses ','Local voice ')+(narration?say('Açık','On'):say('Kapalı','Off'));
  $('resume').textContent=say('Devam','Resume');$('reset').textContent=say('Yola dön','Back to road');$('lang').textContent=en?'Türkçe':'English';$('full').textContent=say('Tam ekran','Fullscreen');$('quality').textContent=low?say('Yüksek kalite','High quality'):say('Performans','Performance')
 }
 hud()
}
$('voice').onclick=()=>{narration=!narration;save();if(narration)speak(hero,say('Erdek’e hoş geldin.','Welcome to Erdek.'));else stopTalk();pause(true)};
$('resume').onclick=()=>pause(false);
$('reset').onclick=()=>{
 if(cinema>=0||board)return pause(false);
 resetActions();if(ride){ride.v=0;if(!ride.kind)handlingReset(ride);ride=null}
 room=-1;actor.visible=true;actor.position.set(-8.4,0,45);camYaw=0;tilt=.19;jumpV=0;
 coupe.root.position.set(-4.05,0,35);coupe.a=coupe.root.rotation.y=coupe.v=0;pause(false)
};
$('lang').onclick=()=>{en=!en;save();if(sequence)filmLine=-1;else if(cinema>=0)showLine();pause(true)};
$('quality').onclick=()=>{low=!low;qualityLevel=0;previousLightX=Infinity;renderer.shadowMap.enabled=!low;resize();pause(true)};
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
onkeydown=e=>{
 let k=e.code;if(['Tab','Space','ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(k))e.preventDefault();
 audioOn();if(e.repeat)return;
 if(!$('jobs').hidden){if(k==='Escape'||k==='KeyB')closeJobs();return}
 if(waitForClick){if(k==='Enter'||k==='Space')playOpening();return}
 if(k==='Escape'){if(freeMap){freeMap=false;map.style.cssText='';return}pause(!paused);return}
 if(paused)return;
 if(cinema>=0){if(k==='Enter'||k==='Space')nextLine();return}
 keys[k]=true;
 if(k==="KeyM"&&room===-1){freeMap=!freeMap;if(freeMap){releaseMouse();for(let key in keys)keys[key]=false}map.style.cssText=freeMap?'width:min(70vh,72vw);left:50%;bottom:50%;transform:translate(-50%,50%);border-radius:12px':''}
 if(board||freeMap)return;
 if(k==='KeyY'&&!job)retryOperation();
 if(k==='KeyI')supply();if(k==='KeyO')restStop();
 if(!ride||!ride.kind&&(/Digit/.test(k)||k==='KeyR'))selectWeapon(k);
 if(k==='KeyX'&&!swim)swimReady=clock+.85;
 if(k==='Tab')switchHero();
 if(k==='KeyF')toggleCar();
 if(k==='KeyU')recallBoat();
 if(k==='KeyE'&&!(typeof openGunShop==='function'&&openGunShop())&&!promptForTask())enter();
 if(k==='KeyB')openJobs();
 if(['KeyV','KeyK','KeyL'].includes(k))service(k);
 if(k==='KeyP'&&!(typeof openGunShop==='function'&&openGunShop()))placePurchase();
 if(k==='KeyV'&&room===3&&hero===0){look=(look+1)%3;swap(0);save();notify(say('Kıyafet değişti','Changed outfit'))}
 if(k==='KeyK'&&room===0&&save())notify(say('İlerleme kaydedildi','Progress saved'));
 if(k==='KeyV'&&room===0&&hero===0){look=(look+1)%3;swap(0);save()}
 if(k==='Space'&&!ride&&!swim&&(aiming||keys.KeyC)){selectWeapon('KeyZ');return}
 if(k==='Space'&&!ride&&actor.position.y<=.06){jumpV=4.95;if(typeof playJump==='function')playJump()}
 if(k==="KeyT")radioNext();if(k==='KeyH')garageTune();if(k==='Delete'&&!job)waypoint=null;
 if(k==='KeyN'&&!job)startJob(mainJobs[progress()]);
 if(k==='KeyJ'&&!job){let list=sides();startJob(list[sideIndex++%list.length])}
 if(k==='KeyG'&&job){cancelJob();notify(say('Serbest dolaşım','Free roam'))}
};
onkeyup=e=>keys[e.code]=false;
onblur=()=>{aiming=fire=false;for(let k in keys)keys[k]=false};
oncontextmenu=e=>e.preventDefault();

function simulate(dt){
 if(paused||freeMap)return;
 clock+=dt;
 if(!touchDevice||clock-timeU.value>=1/15)timeU.value=clock;
 orbitTime-=dt;
 if((toastTime-=dt)<=0&&$('toast').textContent)$('toast').textContent='';
 if(cinema<0){
  if(keys.ArrowLeft||keys.ArrowRight){camYaw+=(keys.ArrowLeft?1:-1)*dt*2.45;orbitTime=1.5}
  if(keys.ArrowUp||keys.ArrowDown)tilt=clamp(tilt+dt*(keys.ArrowUp?-1:1),-.08,.98);
  if(board)animateDoor(dt);else if(ride)drive(dt);else walk(dt);
  traffic(dt);partnerStep(dt);actionStep(dt);fallStep(dt);checkJob(dt);
 }
 mentor.pose(dt)
}
function updateLootVisuals(dt){
 const p=here(),cull=low?45:90;
 for(let i=0;i<loot.length;i++){
  const l=loot[i];
  if(taken.has(i)||room>=0){l.visible=false;continue}
  const near=abs(l.position.x-p.x)<cull&&abs(l.position.z-p.z)<cull;
  if(near&&!l.userData.built&&typeof buildCollectibleMesh==='function')buildCollectibleMesh(l,l.userData.kind||0);
  l.visible=near;
  if(near)l.rotation.y=clock*1.5
 }
 if(typeof updatePickups==='function')updatePickups(dt)
}
let last=performance.now(),qualityTime=0,qualityFrames=0;
function adaptQuality(dt){
 if(!low||!coarse||cinema>=0||freeMap||duo.active)return;
 qualityTime+=dt;qualityFrames++;
 if(qualityTime<2)return;
 const fps=qualityFrames/qualityTime,old=qualityLevel;
 qualityLevel=clamp(old+(fps<29?1:fps>48?-1:0),0,3);
 if(old!==qualityLevel){previousLightX=Infinity;if(old===3||qualityLevel===3)resize()}
 qualityTime=qualityFrames=0
}
function frame(now){
 // Preserve movement time on slow touch frames. Never catch up a background tab.
 const elapsed=(now-last)/1000;
 let dt=clamp(elapsed,0,touchDevice&&elapsed<.5?.25:.105);last=now;
 if(!paused){
  if(freeMap){hud();roadUpdate();requestAnimationFrame(frame);return}
  adaptQuality(dt);
  const slice=max(1/60,dt/8);
  for(let t=dt;t>1e-7;t-=slice)simulate(min(slice,t));
  evening(dt);lightDistrict(dt);updateCamera(dt);chaseEffects(dt);sky.position.copy(camera.position);illuminate(here().x,here().z);
  if(!farRegionsBuilt&&hypot(here().x,here().z)>160)buildFarRegions(false);
  updateLootVisuals(dt);cabinStep();prepareView();animateCast(dt);hud();renderWorld();restoreView()
 }
 roadUpdate();if(typeof soundUpdate==='function')soundUpdate(dt);
 requestAnimationFrame(frame)
}
function yieldFrame(){return new Promise(resolve=>requestAnimationFrame(resolve))}
async function loadingStage(value){
 $('loading').value=value;
 await yieldFrame()
}
let deferredReady=Promise.resolve(),farRegionsBuilt=false;
async function buildFarRegions(sync=false){
 if(farRegionsBuilt)return;farRegionsBuilt=true;
 if(typeof buildRegionSites==='function'){await buildRegionSites(sync);if(!sync)await yieldFrame()}
 if(typeof newProvince==='function')await newProvince(sync);
 if(typeof buildBoroughs==='function'){regionalBuildings=await buildBoroughs(sync);if(!sync)await yieldFrame()}
 if(typeof buildFarCollectibles==='function')await buildFarCollectibles(sync)
}
async function bootDeferred(){
 loadVoices();
 await yieldFrame();
 if(typeof finishCastDeferred==='function')await finishCastDeferred()
}
async function boot(){
 await loadingStage(32);
 indexWalls();indexCars();narration=saveData.voice!==false;
 await loadCast();await loadingStage(68);
 if(typeof ensureAllWeapons==='function')ensureAllWeapons();
 if(!done.size){
  startJob(missions[0]);waitForClick=narration&&!en;cinemaStart(opening);waitForOpening()
 }else{
  const id=unavailable(saveData.hero||0)?0:saveData.hero||0;
  swap(id);
  const saved=heroState[id];
  room=saved.room;actor.position.set(saved.x,0,saved.z);actor.rotation.y=camYaw=saved.yaw;
  if(saveData.home){room=0;actor.position.set(310,0,2.5)}
  else if(!canStand(saved.x,saved.z)){
   const fallback=defaultHeroState[id];room=-1;actor.position.set(fallback.x,0,fallback.z)
  }
 }
 if(abs(here().x)>220||abs(here().z)>220)await buildFarRegions(true);
 freezeScenery();
 sampleStreet();await loadingStage(78);
 updateCamera(0);illuminate(here().x,here().z);prepareView();
 await loadingStage(86);
 if(!touchDevice){
  if(renderer.compileAsync)await renderer.compileAsync(scene,camera);else renderer.compile(scene,camera)
 }
 renderer.render(scene,camera);restoreView();
 await loadingStage(100);last=performance.now();$('load').hidden=true;requestAnimationFrame(frame);
 deferredReady=new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
  bootDeferred().then(resolve,e=>{console.error(e);resolve()})
 })))
}
function loadVoices(){
 for(const file of ['dialog.js','calls-audio.js']){
  const script=document.createElement('script');script.async=false;script.src=file;document.head.append(script)
 }
}
addEventListener('DOMContentLoaded',()=>boot().catch(error=>{
 console.error(error);$('load').textContent='Yükleme başarısız. Sayfayı yenileyin.'
}));


// Static roots have no moving ancestors. Keep dynamic objects on Three's normal path.
const staticDistrictMap=new Map();
let frozenBatchCount=0;
function freezeNewBatches(){
 for(;frozenBatchCount<cityBatches.length;frozenBatchCount++){
  const b=cityBatches[frozenBatchCount];
  const {x,z}=b.boundingSphere.center,key=floor(x/128)*4096+floor(z/128);
  let cell=staticDistrictMap.get(key);
  if(!cell){
   cell=group(scene);cell.matrixAutoUpdate=false;cell.updateMatrixWorld=()=>{};
   staticDistrictMap.set(key,cell);staticCells.push(cell)
  }
  cell.add(b)
 }
 previousLightX=Infinity
}
function freezeScenery(){
 flushStaticGlows();
 inside.updateMatrixWorld(true);
 inside.traverse(o=>{o.matrixAutoUpdate=false;o.matrixWorldAutoUpdate=false});
 inside.updateMatrixWorld=()=>{};
 freezeNewBatches();
 for(const c of cars){
  skipHidden(c.root);
  if(!c.kind&&c.auto)makeTrafficProxy(c)
 }
}
function skipHidden(root){
 const update=root.updateMatrixWorld;
 root.updateMatrixWorld=function(force){if(this.visible)update.call(this,force)}
}
const viewFrustum=new T.Frustum(),viewMatrix=new T.Matrix4(),bounds=new T.Sphere(),culled=[];
function prepareView(){
 for(const child of inside.children)if(child.userData.roomIndex!==undefined)child.visible=child.userData.roomIndex===room;
 for(const g of staticGlowMeshes)g.visible=room<0;
 if(duo.active||cinema>=0)return;
 viewFrustum.setFromProjectionMatrix(viewMatrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
 const proxyDist=touchDevice?20-3*qualityLevel:29-4*qualityLevel;
 for(const c of cars){
  if(c===ride||c===board?.c||c.kind)continue;
  hideOutside(c.root,low?4:13);
  if(low&&c.auto&&c.root.visible&&c.proxy&&dist(c.root.position,here())>proxyDist){
   c.proxy.position.copy(c.root.position);c.proxy.rotation.y=c.a;
   c.proxy.visible=true;c.root.visible=false;culled.push(c.root);trafficProxies.push(c.proxy)
  }
 }
 for(const a of people)hideOutside(a.model.root,low?2.5:5)
}
function hideOutside(root,radius){
 if(!root.visible)return;
 bounds.center.copy(root.position);bounds.radius=radius;
 if(!viewFrustum.intersectsSphere(bounds)){root.visible=false;culled.push(root)}
}
function restoreView(){
 for(const root of culled)root.visible=true;
 for(const mesh of trafficProxies)mesh.visible=false;
 culled.length=trafficProxies.length=0
}