'use strict';
let funds=Number.isFinite(saveData.funds)?saveData.funds:350,stash=saveData.stash||null,taskState=null,waypoint=null;
const cashEl=document.createElement('div');$('brand').append(cashEl);
cashEl.style.cssText='font-size:17px;color:#85eccb;margin-top:4px';
const marker=group(scene),pickup=group(marker);
box(pickup,0x634434,0,.13,0,.49,.26,.35);box(pickup,metal,0,.155,0,.055,.3,.369);
box(pickup,metal,0,.287,0,.173,.036,.05);glow(pickup,0,.2,0,0xffc757,1.1);
const halo=mesh(marker,new T.RingGeometry(1.23,1.31,52),new T.MeshBasicMaterial({color:0xffdb78,transparent:true,opacity:.89,side:T.DoubleSide}),0,.072,0);
halo.rotation.x=-pi/2;marker.visible=false;
const servicePoints=[
 [7.37,28.6,'Terzi','Tailor','V'],[42,9,'Garaj','Garage','K'],[42,-8,'Otopark','Pickup','L']
];
for(let [x,z,label,,key] of servicePoints){
 sign(scene,label,x+.64*(x<10?1:-1),2.3,z,2.6,.59,'#73fdda',x<10?-pi/2:pi/2);
 let o=mesh(scene,new T.RingGeometry(1.21,1.34,36),ice,x,.06,z);o.rotation.x=-pi/2
}
function serviceHere(){return room>=0?null:servicePoints.find(([x,z])=>hypot(x-here().x,z-here().z)<(ride?5:2.5))}
function service(k){
 let site=serviceHere();if(!site||k!=='Key'+site[4])return;
 if(site[4]==='V'){
  if(hero!==0||ride)return notify(say('Seymen ile yaya gel.','Visit on foot as Seymen.'));
  look=(look+1)%3;swap(0);save();notify((en?['Shirt and tie','Black tee','Cap and sweatshirt']:['Gömlek ve kravat','Siyah tişört','Şapka ve sweatshirt'])[look])
 }else if(site[4]==='K'){
  if(!ride||ride.kind||abs(ride.v)>1.6)return notify(say('Otomobille burada dur.','Stop here in a car.'));
  if(heat)return notify(say('Önce polisi atlat.','Lose the patrol first.'));
  stash={color:ride.paintColor,own:ride===coupe};if(save())notify(say('Araç kaydedildi. L noktasından al.','Vehicle saved. Collect at L.'))
 }else{
  if(ride||!stash)return notify(say('Önce bir otomobil kaydet ve yaya gel.','Save a car first and return on foot.'));
  let slot=stash.own?coupe:storedCar;
  if(carHit(43,-8,.97,slot))return notify(say('Otopark dolu.','Parking space occupied.'));
  if(!stash.own&&(!storedCar||storedCar.paintColor!==stash.color)){
   if(storedCar){cars.splice(cars.indexOf(storedCar),1);scene.remove(storedCar.root)}
   slot=storedCar=addCar(stash.color,43,-8)
  }
  if(stash.own&&slot.paintColor!==stash.color){slot.shell.traverse(o=>{if(o.isMesh&&o.material.userData.coated&&o.material.color.getHex()===slot.paintColor)o.material=finishMat(stash.color)});slot.paintColor=stash.color}
  slot.root.position.set(43,0,-8);slot.v=slot.root.rotation.y=slot.a=0;actor.position.set(41.24,0,-8);notify(say('Araç hazır. F ile bin.','Vehicle ready. Press F.'))
 }
}
let storedCar=null;
function missionKind(){
 if(!job)return '';
 let code=job.route[step],i=mainJobs.indexOf(job),last=step===job.route.length-1;
 if('ADR'.includes(code))return '';
 if(job.story){
  if(i===0)return '';
  if('HWB'.includes(code))return 'evidence';
  if([6,13,17,23,28,31,35,37].includes(i)&&step===0)return 'tail';
  if([4,9,14,19,24,29,34,39].includes(i)&&step===0)return 'search';
  if([2,7,11,15,21,25,30,36].includes(i)&&last)return 'photo';
  return last?'drop':step===0?'collect':''
 }
 let k=job.id%15-5;
 if(k===3||k===7)return 'race';
 if(k===5)return 'photo';
 if(k===8&&step===0)return 'tail';
 if(k===1&&step===0)return 'search';
 if([2,6].includes(k)&&step===1)return 'repair';
 if(k===4&&step===0)return 'collect';
 return last?'drop':step===0?'collect':''
}
function waterTransfer(){
 if(!job||room>=0)return false;
 let code=job.route[step],ashore=islandLand(here().x,here().z);
 return code==='J'&&!ashore||code==='Z'&&(ashore||ride?.kind==='boat')
}
function recallBoat(){
 if(ride||room>=0||swim||board)return;
 let q=here(),isle=islandLand(q.x,q.z);
 if(!isle&&dist(q,pos(-26,-63))>13)return notify(say('Tekneyi iskeleden çağır.','Recall the boat from a pier.'));
 let boat=specials.find(c=>c.kind==='boat');boat.v=0;boat.root.position.set(isle?-56.2:-23,0,isle?-47.32:-58.5);
 boat.root.rotation.y=boat.a=isle?-Math.PI/2:Math.PI;
 notify(say('Tekne iskelede. F ile bin.','Boat at the dock. Press F to board.'))
}
function onTaskSite(){
 let r='HWB'.indexOf(job.route[step]);return room===r&&!waterTransfer()
}
function interactiveTarget(t){
 if(!job||!onTaskSite()||!t||!isFinite(t[0]))return t;
 let k=missionKind(),s=taskState;
 if(!s||s.id!==job.id||s.step!==step){
  s=taskState={id:job.id,step,hold:0,k,origin:t.slice(0,2),tail:0,timer:0,found:0};
  if(k==='search'){
   let locations=[];
   for(let j=0;j<15&&locations.length<3;j++){
    let a=j*2.4+job.ci,x=t[0]+5*cos(a),z=t[1]+5*sin(a);
    if(!block(x,z,.4))locations.push([x,z])
   }
   s.search=locations.length?locations:[s.origin]
  }
 }
 if(!k)return t;
 let label=t[2];
 if(k==='tail'&&s.tail>0){let q=informant.root.position;return [q.x,q.z,say('Tanığı 18 m içinde takip et','Stay within 18 m of the witness')+'  '+Math.ceil(s.tail)+' / 12 s']}
 if(k==='search')return [...s.search[s.found],say('Delilleri ara','Search for evidence')+'  '+(s.found+1)+' / '+s.search.length];
 if(k==='race')return [t[0],t[1],say('Kara aracıyla geç','Cross in a road vehicle')+'  ·  '+label];
 return t
}
const informant=person();informant.root.visible=false;
function promptForTask(){
 if(!job||board||!onTaskSite()||!taskState||step!==taskState.step||job.id!==taskState.id)return '';
 let k=taskState.k;if(!k||k==='race'||k==='tail'&&taskState.tail>0)return '';
 let [x,z]=target();if(hypot(x-here().x,z-here().z)>3.25)return '';
 if(encounter.some(a=>!a.down))return say('Önce rakipleri etkisiz hâle getir','Defeat the rivals first');
 if(ride)return say('F   Araçtan in','F   Leave the vehicle');
 if(k==='photo'&&!aiming)return say('Sağ tuşla kadrajı ayarla','Hold right mouse to frame the shot');
 const label={collect:['Çantayı al','Pick up bag'],drop:['Teslim et','Hand over'],photo:['Fotoğraf çek','Take a photo'],evidence:['İzi incele','Inspect evidence'],search:['Delili topla','Gather clue'],repair:['Parçayı değiştir','Fit spare part'],tail:['Tanıkla konuş','Talk to witness']}[k];
 return 'E   '+label[+en]+(k==='repair'||k==='evidence'?say('  •  Basılı tut','  •  Hold'):'')+(taskState.hold?'  '+floor(100*taskState.hold)+'%':'')
}
function missionAction(dt,d){
 let s=taskState;if(!s||s.id!==job.id||s.step!==step||!s.k)return false;
 if(s.k==='race'){
  if(ride&&!['heli','boat'].includes(ride.kind)&&d<7)advance();
  return true
 }
 if(s.k==='tail'&&s.tail>0){
  let q=informant.root.position,a=s.timer*.39;
  if(d>18){s.tail=0;informant.root.visible=false;notify(say('Tanık uzaklaştı. Yeniden buluş.','Witness lost. Meet again.'));return true}
  let x=s.origin[0]+4*sin(a),z=s.origin[1]+3*(cos(a)-1);
  if(!block(x,z,.25)){informant.root.rotation.y=Math.atan2(q.x-x,q.z-z);q.set(x,0,z)}
  s.timer+=dt;s.tail+=dt;informant.pose(dt,1.59);if(s.tail>=12)advance();
  return true
 }
 if(d>3.25||ride||!keys.KeyE||s.k==='photo'&&!aiming){s.hold=0;return true}
 s.hold+=dt/(s.k==='repair'?1.7:s.k==='evidence'?.82:.01);
 if(s.hold<1)return true;
 keys.KeyE=false;s.hold=0;sound(360,.16);
 if(s.k==='tail'){
  informant.root.position.set(s.origin[0],0,s.origin[1]);informant.root.visible=true;s.tail=.01;s.timer=0
 }else if(s.k==='search'&&++s.found<s.search.length){notify(say('Delil alındı','Clue collected'),1)}
 else{if(s.k==='photo')document.body.animate([{filter:'brightness(3)'},{filter:'brightness(1)'}],{duration:210});advance()}
 return true
}
function resetTask(){taskState=null;informant.root.visible=false;marker.visible=false}
function taskView(t){
 cashEl.textContent='₺ '+funds.toLocaleString('tr-TR');
 marker.visible=!!(job&&t&&isFinite(t[0])&&onTaskSite()&&missionKind()&&dist(here(),{x:t[0],z:t[1]})<60);
 if(marker.visible){
  marker.position.set(t[0],0,t[1]);pickup.visible=['collect','drop','evidence','search','repair'].includes(missionKind());pickup.rotation.y=clock;
  pickup.position.y=.29+.08*sin(clock*3);
 }
 let site=serviceHere();if(site?.[4]==='K'&&ride&&!ride.kind)return say('K   Kaydet   /   H   Boya ₺150','K   Store   /   H   Paint ₺150');return promptForTask()||(site?(ride?'':'E   ')+site[4]+'  ·  '+site[en?3:2]:'')
}
function cancelJob(){
 resetTask();if(encounter.length)clearEncounter();job=null;step=seconds=0;
 if(unavailable(hero))swap(0)
}
function openJobs(){
 if(job||board||cinema>=0||swim||roll>0){notify(say('Önce görevi bitir veya G ile bırak.','Finish this assignment or leave with G.'));return}
 pause(true);$('menu').hidden=true;
 let sheet=$('jobs');sheet.hidden=false;let list=$('jobList');list.replaceChildren();
 $('back').textContent=say('Geri','Back');$('logTitle').textContent=say('Görev defteri','Assignments');
 for(let m of [mainJobs[progress()],...sides()].filter(Boolean)){
  let b=document.createElement('button');b.textContent=(m.story?'◆ ':'◇ ')+names[m.hero]+'   /   '+m[en?'en':'tr']+'    +₺'+reward(m);
  b.title=m.desc[+en];b.onclick=()=>{closeJobs();startJob(m)};list.appendChild(b)
 }
 if(!list.children.length)list.textContent=say('Tüm görevleri tamamladın.','All missions complete.')
}
function reward(m){return (m.story?750:250)+m.ci*100}
function closeJobs(){$('jobs').hidden=true;pause(false)}
$('back').onclick=closeJobs;


let caught=0;
function arrestCheck(dt,d){
 let close=room===-1&&d<5.18&&here().y<2&&!board&&(!ride||abs(ride.v)<2);
 caught=clamp(caught+(close?1:-2.5)*dt,0,6);
 if(close&&caught>1.6&&toastTime<.15)notify(say('Devriyeden uzaklaş','Move away from the patrol')+'  •  '+Math.ceil(6-caught)+' s',.87);
 if(caught<6)return;
 resetSearch();cancelJob();resetActions();if(ride)ride.v=0;ride=null;actor.visible=true;actor.position.set(-8.4,0,45);camYaw=0;actor.rotation.y=0;
 funds=max(0,funds-125);save();notify(say('Yakalandın. Görev iptal edildi.','Busted. Assignment cancelled.'),4)
}
function garageTune(){
 if(!ride||ride.kind||serviceHere()?.[4]!=='K'||abs(ride.v)>1.6)return;
 if(heat&&search.seen)return notify(say('Devriye seni görüyor. Önce görüşü kes.','Break sight before respraying.'));
 if(funds<150)return notify(say('Boya için ₺150 gerekiyor.','A respray costs ₺150.'));
 let current=ride.paintColor,next=colors[(colors.indexOf(current)+1)%colors.length];
 ride.shell.traverse(o=>{if(o.isMesh&&o.material.userData.coated&&o.material.color.getHex()===current)o.material=finishMat(next)});
 ride.paintColor=next;funds-=150;resetSearch();sprayEffect();
 if(stash&&stash.own===(ride===coupe))stash.color=next;
 save();notify(say('Boya yenilendi.','New paint applied.')+'  −₺150')
}

