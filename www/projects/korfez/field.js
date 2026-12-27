'use strict';
// The firing line, driver attacks, and the player's long-term skill record.
const career=Object.assign({vest:36,shots:0,hits:0,fares:0,streak:0,medals:0,km:0,breath:0},saveData.career);
const arsenal=[
 ['Yumruk','Fists'],['Tabanca','Pistol'],['Karabina','Carbine'],['Pompalı','Shotgun'],
 ['Makineli tabanca','Machine pistol'],['Av tüfeği','Marksman'],['Altıpatlar','Revolver'],['Destek tüfeği','Support rifle']
];
const armory=[gun,gun,longGun,scatter];
for(let i=4;i<8;i++){
 let shell=([4,6].includes(i)?gun:longGun).clone();
 item.add(shell);shell.visible=false;armory.push(shell);
 if(i===4){box(shell,0x24292d,0,-.107,-.125,.05,.18,.065);box(shell,0x454955,0,0,-.245,.064,.068,.14)}
 if(i===5){cyl(shell,black,0,.116,-.15,.041,.32).rotation.x=pi/2;cyl(shell,0x4e5355,0,0,-.58,.024,.46).rotation.x=pi/2}
 if(i===6){cyl(shell,0xa89879,0,0,-.081,.051,.08).rotation.x=pi/2;box(shell,0xbfbfc1,0,0,-.22,.035,.045,.19)}
 if(i===7){box(shell,0x535544,0,-.105,-.106,.154,.125,.147);box(shell,0x313437,0,.071,-.246,.08,.038,.26)}
}
addEventListener('wheel',e=>{
 if(!canLook()||board||swim||!e.deltaY||ride?.kind)return;
 changeGun((weapon+(e.deltaY>0?1:7))%8);e.preventDefault()
},{passive:false});
const enemyTrace=new T.Line(new T.BufferGeometry().setFromPoints([new V(),new V()]),new T.LineBasicMaterial({color:0xff6649,transparent:true,opacity:.95}));
enemyTrace.visible=false;enemyTrace.frustumCulled=false;scene.add(enemyTrace);
let incoming=0,attackBearing=0;
const danger=document.createElement('div');$('ui').append(danger);
danger.style.cssText='position:absolute;left:50%;top:50%;width:170px;height:170px;border-radius:50%;border-top:5px solid #ff5635;pointer-events:none;opacity:0';
function damageCar(c,n){
 if(!c||c.kind)return;
 c.condition=max(0,(c.condition??100)-n);if(c.condition<25&&c.condition+n>=25)notify(say('Motor hasarlı. Garajda H ile onar.','Engine damaged. Use H at the garage.'));
}
function wound(n,q){
 if(immortal)return;
 let shield=min(n,career.vest);career.vest-=shield;health-=n-shield;hurt=.35;incoming=.72;
 attackBearing=Math.atan2(here().x-q.x,here().z-q.z);impact(.35)
}
function gunMount(m){
 let held=gun.clone();scene.add(held);m.sidearm=held;
 let puff=glow(held,0,.016,-.25,0xff7936,.61);puff.visible=false;m.fireFlash=puff
}
function hostilePose(a,bind){
 let h=a.sidearm;
 if(!h)return;
 h.visible=!a.rag&&a.root.visible&&a.rig.pivot.visible;
 if(!h)return;
 let f=new V(-sin(a.root.rotation.y),0,-cos(a.root.rotation.y));
 boneDirection(bind.RightArm,bind.RightForeArm,f.clone().setY(-.18),1);
 boneDirection(bind.RightForeArm,bind.RightHand,f.clone().setY(a.fireFlash.visible?.33:.05),1);
 boneDirection(bind.LeftArm,bind.LeftForeArm,f.clone().setY(-.69),.96);
 boneDirection(bind.LeftForeArm,bind.LeftHand,f.clone().add(new V(-f.z,.44,f.x)),.98);
 bind.RightHand.getWorldPosition(h.position);h.position.addScaledVector(f,.069);h.rotation.y=a.root.rotation.y
}
function deployWave(){
 const t=target();if(!t||!taskState||dist(here(),pos(t[0],t[1]))>43)return;
 let s=taskState,kind=s.k;s.wave=(s.wave||0)+1;s.waves=kind==='defend'?2:1;
 let count=kind==='hunt'?3:job.ci>3?3:2;
 for(let i=0;i<count;i++){
  let m=person(),q=m.root.position;dressCivilian(m,(i*2+s.wave)%6);
  let armed=i===0||job.ci>=2||s.wave===2;
  for(let j=0;j<44;j++){
   let a=TAU*(i/count+j*.382)+s.wave*.93,r=(s.wave===1?3:10)+j*.26;
   q.set(t[0]+sin(a)*r,0,t[1]+cos(a)*r);
   if(job.id===0&&step===0)q.set(-8.34+i*2.14,0,32-i*4);
   if(canStand(q.x,q.z)&&dist(q,here())>2.7)break
  }
  let boss=i===0&&kind==='hunt';if(armed)gunMount(m);
  encounter.push({model:m,armed,boss,hp:boss?9:job.ci>2?4:3,cool:job.id===0?4.5+i:1.26+i*.56,side:i%2?1:-1,phase:i*2.52});
 }
 encounterJob=job
}
function enemyShot(a,q,victim,ally,d){
 let m=a.model;
 if(!lineClear(q,victim,1.31,ride||a))return;
 m.fireFlash.visible=true;a.flash=.088;
 enemyTrace.geometry.setFromPoints([q.clone().setY(1.36),victim.clone().setY(1.18)]);
 enemyTrace.material.opacity=1;enemyTrace.visible=true;
 if(typeof playGunshot==='function')playGunshot(1);else impact(.38);
 if(roll||cover&&!aiming&&!fire||Math.random()>(d<6?.92:.79-min(.38,d*.013))*(duck>.64?.61:1))return;
 if(victim===ally){duo.hp-=7;duo.mate.stagger=.25}
 else if(ride&&!ride.kind&&(ride.condition??100)>0)damageCar(ride,7);
 else wound(a.boss?12:job?.id===0?5:8,q)
}
function updateHostiles(dt){
 if(enemyTrace.visible&&(enemyTrace.material.opacity-=dt*10)<=0)enemyTrace.visible=false;
 incoming=max(0,incoming-dt);
 for(let a of encounter){
  let m=a.model,q=m.root.position;
  if(a.down){if(m.sidearm)m.sidearm.visible=false;continue}
  let ally=teammate(),victim=ally&&dist(q,ally)<dist(q,here())?ally:here(),d=dist(q,victim);
  m.root.visible=room<0&&d<58;
  if(m.sidearm){m.sidearm.visible=m.root.visible;if((a.flash-=dt)<0)m.fireFlash.visible=false}
  if(!m.root.visible||d>39)continue;
  if(ride&&here().y<.6&&dist(q,here())<2.08&&abs(ride.v)>4.5){strikeHit(a,ride.a,6,min(abs(ride.v),9));ride.v*=.74;continue}
  pushBack(a,dt);
  tickStrike(m,dt,()=>{
   if(dist(q,victim)>1.88)return;
   if(victim===ally){duo.hp-=10;duo.mate.stagger=.35}
   else if(!ride&&!roll&&!cover)wound(aiming&&!weapon?3:10,q)
  });
  if(m.stagger>0){m.pose(dt,0);continue}
  const r=Math.atan2(q.x-victim.x,q.z-victim.z);
  m.root.rotation.y=r;
  let move=d>(a.armed?11:1.37)?2.59:a.armed&&d<5?-1.16:0;
  let side=a.armed&&d<17?sin(clock*1.68+a.phase)*1.38:0;
  let x=q.x+(-sin(r)*move+cos(r)*side)*dt,z=q.z+(-cos(r)*move-sin(r)*side)*dt;
  let ok=canStand(x,z);
  if(!ok&&move){x=q.x+cos(r)*a.side*dt*2;z=q.z-sin(r)*a.side*dt*2;ok=canStand(x,z)}
  if(ok)q.set(x,0,z);
  m.pose(dt,ok?abs(move)+abs(side)*.5:0);
  a.cool-=dt;
  if(a.armed){
   if(d<32&&a.cool<=0){a.cool=a.boss?.93:1.52+Math.random()*.68;enemyShot(a,q,victim,ally,d)}
  }else if(d<1.75&&a.cool<=0){a.cool=1.42;beginStrike(m,combo%2)}
 }
 if(ride&&!ride.kind&&!board&&fire&&weapon&&!reload&&cool<=0)shoot();
 if(ride&&ride.kind!=='boat'&&ride.kind!=='heli')career.km+=abs(ride.v)*dt/1000;
 if(swim&&keys.KeyC){career.breath=min(20,career.breath+dt);if(career.breath>=20)health-=12*dt}
 else career.breath=max(0,career.breath-dt*5);
}
function battleStatus(){
 const foes=encounter.filter(a=>!a.down).length;
 const row=[Math.ceil(health)+' ♥',Math.ceil(career.vest)+' ◇'];
 if(ride&&!ride.kind)row.push(say('Araç ','Car ')+Math.ceil(ride.condition??100)+'%');
 if(foes)row.push(say('Rakip ','Hostiles ')+foes);
 if(taskState?.waves>1)row.push(say('Dalga ','Wave ')+taskState.wave+'/'+taskState.waves);
 danger.style.opacity=incoming*1.38;
 danger.style.transform='translate(-50%,-50%) rotate('+(camYaw-attackBearing)+'rad)';
 stats.style.whiteSpace='pre-line';
 stats.textContent=swim?say('Nefes ','Air ')+Math.ceil(20-career.breath)+' s  ·  C ↓  X ↑':row.join('   ')+'\n'+arsenal[weapon][+en]+(weapon?'   '+(reload?'…':clip+' / '+(unlimited?'∞':inventory[weapon].reserve)):'');
 stats.style.color=hurt?'#ff8068':'white'
}
function inCarShot(spec){
 let dir=camera.getWorldDirection(new V()),best=.966,foe;
 for(let a of encounter){
  if(a.down||!a.model.root.visible)continue;
  let q=a.model.root.position,ray=q.clone().setY(1.23).sub(camera.position).normalize(),dot=ray.dot(dir);
  if(dot>best&&dist(q,here())<spec.range){foe=q;best=dot}
 }
 if(headingToRunner(dir))foe=runner.root.position;
 let src=here().clone().setY(1.39);
 let aim=foe?foe.clone().setY(1.26):camera.position.clone().addScaledVector(dir,spec.range);
 return {src,ray:aim.sub(src).normalize()}
}

