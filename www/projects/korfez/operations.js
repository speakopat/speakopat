'use strict';
// Every story beat has its own sequence. Existing mission IDs stay valid in old saves.
const acts=[
 'fight.a A D P',
 'evidence.W repair.K defend.V evidence.H',
 'evidence.B tail.M intercept.o fight.X photo.S',
 'search.M hunt.V escape.R evidence.H',
 'race.X race.U fight.U photo.U evidence.W',
 'evidence.H tail.K hunt.X evidence.W',
 'repair.W search.V fight.D photo.P',
 'evidence.B race.X drop.S fight.S escape.R',
 'tail.X intercept.o fight.L photo.Y evidence.W',
 'race.U tail.U hunt.C escape.R evidence.H',
 'photo.P repair.V defend.X evidence.W',
 'evidence.W repair.Y fight.Y photo.P',
 'tail.P hunt.D race.L escape.R evidence.B',
 'tail.Y photo.V defend.M evidence.H',
 'race.U race.I search.I hunt.I photo.I',
 'evidence.W defend.K repair.L photo.Y',
 'fight.Y intercept.o race.L escape.R repair.W',
 'evidence.B tail.X fight.S race.C escape.R',
 'evidence.B hunt.K escape.R evidence.H',
 'race.U race.I race.E fight.E tail.E',
 'evidence.W photo.P hunt.V evidence.H',
 'repair.W tail.X fight.M evidence.B',
 'evidence.B race.Y fight.Y escape.R',
 'tail.M intercept.o hunt.X photo.K evidence.B',
 'race.I race.E race.F defend.F photo.Q',
 'evidence.H repair.W defend.M photo.M',
 'evidence.W race.U race.Q tail.Q hunt.Q',
 'evidence.B search.M defend.X escape.R',
 'tail.K hunt.M photo.P evidence.H',
 'evidence.B race.I fight.Q photo.Q escape.R',
 'photo.P tail.M intercept.o fight.X evidence.B',
 'tail.Y defend.V escape.R photo.P',
 'evidence.B A intercept.o race.S fight.D escape.R',
 'search.M hunt.V repair.W D photo.P',
 'race.E race.F race.N defend.N escape.R evidence.H',
 'evidence.H hunt.M escape.R repair.W',
 'repair.W fight.Y tail.V photo.P',
 'evidence.B race.X fight.D escape.R',
 'tail.X intercept.o evidence.B hunt.M photo.M',
 'race.U race.E race.G hunt.G search.G defend.M evidence.W P',
 'evidence.H tail.M hunt.X evidence.W',
 'repair.W search.P fight.X photo.V',
 'evidence.B race.U drop.S fight.S escape.R',
 'tail.M intercept.o fight.P photo.Y evidence.H',
 'race.Y defend.M hunt.X evidence.W',
 'race.U fight.U search.C photo.C evidence.W',
 'evidence.W tail.Y hunt.P photo.P',
 'evidence.B race.I defend.I escape.R',
 'search.C hunt.C fight.M evidence.H',
 'photo.P defend.D repair.W evidence.H',
 'race.E race.F fight.F drop.F evidence.W',
 'evidence.W tail.F hunt.Q photo.Q',
 'evidence.B intercept.o fight.D escape.R',
 'search.Y hunt.Y evidence.H evidence.B',
 'race.M fight.D photo.P evidence.H',
 'evidence.H defend.K fight.V evidence.W',
 'repair.W tail.X hunt.M evidence.B',
 'evidence.B race.Y fight.Y escape.R',
 'tail.M intercept.o hunt.P photo.V evidence.H',
 'evidence.B race.L fight.X escape.R evidence.W',
 'race.E race.G fight.G defend.G evidence.W',
 'race.G race.N tail.N hunt.N evidence.W',
 'evidence.B search.X fight.K escape.R',
 'tail.Y intercept.o hunt.M photo.K evidence.H',
 'race.N race.F defend.F fight.M evidence.W',
 'photo.P defend.M hunt.X evidence.B',
 'evidence.H repair.W fight.P photo.P',
 'evidence.B intercept.o race.S fight.D escape.R',
 'tail.M hunt.X repair.W evidence.W',
 'race.Y fight.D defend.M escape.R evidence.H',
 'evidence.H tail.M hunt.V evidence.W',
 'repair.W race.U fight.I photo.I evidence.P',
 'evidence.B intercept.o race.F fight.Q escape.R',
 'tail.X hunt.M evidence.B photo.M',
 'race.U race.E race.G hunt.G defend.M evidence.W P'
];
const locations={
 p:[-226,-141,'Batı şamandırası','West buoy'],q:[-209,26,'Şamandıra','Outer marker'],r:[-292,-65,'Dönüş','Hairpin'],
 a:[-8.4,31,'Sahil pususu','Seafront ambush'],
 b:[-4,48,'Taksi durağı','Cab stand'],c:[48,18,'Çarşı durağı','Shopping street'],
 d:[96,-90,'Hastane kavşağı','Clinic junction'],e:[144,-144,'Çevre yolu','Ring road'],
 f:[27,99,'Helikopter pisti','Helipad'],g:[-46,-97,'Kuzey şamandırası','North buoy'],
 h:[-156,-72,'Ada açıkları','Offshore'],i:[-98,-9,'Güney şamandırası','South buoy'],
 j:[-23,-58.5,'Erdek iskelesi','Erdek dock'],k:[42,9,'Boya atölyesi','Body shop'],
 l:[-4,-124,'Sahil yolu','Coast road'],m:[96,72,'Otogar','Bus station'],
 n:[-4,-29,'Kordon','Promenade'],o:[-4,12,'Cadde','Avenue']
};
Object.assign(points,locations);
const routeDistricts=['d','U','C','I','E','F','G','N'];
const dutyTypes=[
 ['Taksi','Taxi',0,'Yolcuyu otomobille al. Hasarsız ve seri servis bonus kazandırır.','Collect the passenger by car. Fast, clean trips earn a bonus.','#ffcb37'],
 ['Kurye','Courier',0,'Zarfı al. Pusuyu geç ve mühür bozulmadan teslim et.','Take the envelope. Survive the ambush and deliver it intact.','#64dcff'],
 ['Acil yardım','Rescue',1,'Yaralıya müdahale et ve hastaneye götür.','Stabilize the wounded passenger and drive to the clinic.','#ff686c'],
 ['Ralli','Rally',0,'İlk kapıdan geçince süre başlar. Kestirmeleri kullan.','The timer starts at the first gate. Look for shortcuts.','#faf5d7'],
 ['Kaçak yük','Contraband',2,'Yükü koru, peşindekileri atlat ve depoya ulaştır.','Defend the cargo. Evade the patrol and reach the depot.','#de85ff'],
 ['Deniz etabı','Boat trial',0,'İskeleye git. Tekneyle üç şamandırayı dön ve geri yanaş.','Board at the pier, round three buoys and dock again.','#3de4d2'],
 ['Araç listesi','Vehicle list',1,'Trafikten bir otomobil al. Aynı aracı takipten kurtarıp garaja teslim et.','Take a car from traffic. Escape and bring that car to the garage.','#94d94e'],
 ['Hava hattı','Air trail',0,'Helikopterle yüksel. Halkalardan geç ve piste in.','Take off in the helicopter. Fly through the rings and land.','#82b6ff'],
 ['Nöbet','Defense',0,'İki saldırı dalgasını durdur ve vericiyi onar.','Repel both waves and restore the transmitter.','#f5a353'],
 ['Ödül avı','Bounty',0,'Muhbiri takip et, ekibi durdur ve fotoğrafla.','Follow the informant. Neutralize the crew and take a photo.','#ff7752']
];
function applyPlan(m,text){
 m.plan=text.split(' ').map(token=>{let p=token.split('.');return {kind:p.length===1?'':p[0],code:p.at(-1)}});
 m.route=m.plan.map(a=>a.code).join('');m.limit=0
}
mainJobs.forEach((m,i)=>applyPlan(m,acts[i]));
for(let m of missions.filter(m=>!m.story)){
 let i=m.ci,k=m.id%15-5,t=dutyTypes[k],zone=routeDistricts[i],near='clmendoX'[i];
 m.hero=t[2];m.desc=t.slice(3,5);m.type=k;
 const loc=k===5?['Kuzey','Güney','Fener','Dalgakıran','Zeytinli','Ada','Batı','Final'][i]:(sites[zone]?.[2]||'Erdek');
 m.tr=t[0]+' · '+loc;m.en=t[1]+' · '+loc;
 const buoy=['ghi','ihg','gphi','iqhg','grphi','ihprg','gprqhi','iqhrpg'][i].split('').map(c=>'sea.'+c).join(' ');
 const line=[
  'fare.b meter.'+near+' fare.'+near+' meter.'+zone,
  'collect.K fight.'+near+' race.'+zone+' drop.'+zone,
  'aid.'+zone+' fare.'+zone+(i?' meter.d':' meter.n'),
  'race.b race.'+near+(near==='e'?' race.d':' race.e')+' race.'+zone+' race.l',
  'collect.K fight.'+zone+' escape.R drop.'+near,
  'boat.j '+buoy+' dock.j',
  'steal.o escape.R race.'+zone+' deliver.k',
  'pilot.f fly.'+near+' fly.'+zone+' land.f',
  'defend.'+zone+' repair.'+zone+' fight.'+near,
  'tail.'+near+' hunt.'+zone+' photo.'+zone
 ][k];
 applyPlan(m,line)
}
let checkpoint=null,tripCar=null,payBonus=0,conditionStart=100,stolenCar=null;
const dutyLabel={
 fight:['Pusuyu durdur','Stop the ambush'],defend:['İki dalgayı püskürt','Repel both waves'],hunt:['Lideri ve ekibini durdur','Defeat the leader and crew'],
 race:['Kara aracıyla geç','Drive through'],fare:['Otomobille dur ve yolcuyu al','Stop in a car for the passenger'],
 meter:['Yolcuyu indir','Stop and drop off'],aid:['Yaralıya ilk yardım yap','Stabilize patient'],
 steal:['F ile trafikten otomobil al','F to seize a car in traffic'],deliver:['Aynı aracı garaja bırak','Return the requested car'],
 boat:['İskeleye git, F ile tekneye bin','Board the boat with F'],sea:['Tekneyle şamandırayı geç','Pass buoy by boat'],dock:['İskeleye yanaş ve dur','Stop at the dock'],
 pilot:['F ile helikoptere bin','Board the helicopter with F'],fly:['Halka • 18–48 m yükseklik','Ring • 18–48 m altitude'],land:['Piste in ve dur','Land and stop'],
 photo:['Nişan al ve fotoğraf çek','Aim and photograph'],repair:['Onar','Repair'],drop:['Teslim et','Deliver'],collect:['Emaneti al','Collect package'],tail:['Tanığı bul','Meet the witness']
};
function readyOperation(){
 if(!job)return;
 if(!weapon)changeGun(job.ci>1?2:1);
 if(clip===0&&inventory[weapon]?.reserve===0)refillAll();
 if(job.id===0&&step===0)notify(window.touchSetting?.()?say('Sahilde pusu! Solda yürü, sağda bak. Ateşi basılı tutarak hedefi izle.','Ambush! Move on the left, look on the right. Hold fire and drag to track.'):say('Sahilde pusu! Sağ tuş nişan • Sol tuş ateş • R doldur','Ambush! Right aim • Left fire • R reload'),6)
}
function operationTarget(t){
 if(!t||!job||!onTaskSite())return t;
 let k=missionKind(),code=job.route[step];if(k==='intercept'&&chase)return chaseTarget();
 if(k==='boat'||k==='pilot'){
  let p=specials.find(a=>a.kind===(k==='boat'?'boat':'heli')).root.position;
  return [p.x,p.z,dutyLabel[k][+en]]
 }
 if(k==='steal'){
  let c=cars.filter(c=>c.auto).sort((a,b)=>dist(here(),a.root.position)-dist(here(),b.root.position))[0];
  return c?[c.root.position.x,c.root.position.z,dutyLabel[k][+en]]:t
 }
 if(!dutyLabel[k])return t;
 let n=sites[code]?.[2]||locations[code]?.[2]||t[2];
 if(code==='a')n=say('Sahil','Seafront');
 return [t[0],t[1],dutyLabel[k][+en]+'  ·  '+n]
}
const airGate=mesh(scene,new T.TorusGeometry(15,.52,8,64),new T.MeshBasicMaterial({color:0xffc13d}),0,32,0);
const buoyGroup=group(scene);
cyl(buoyGroup,0xfaa83e,0,.17,0,.68,1.74);cyl(buoyGroup,cream,0,.18,0,.69,.35);glow(buoyGroup,0,1.14,0,0xffce43,4);
const passengerModel=person();passengerModel.root.visible=false;airGate.visible=buoyGroup.visible=false;
function leavePassenger(){
 if(tripCar?.rider)tripCar.rider.visible=false;
 passengerModel.root.visible=false;tripCar=null;
}
function dropOperation(){
 stopChase();leavePassenger();buoyGroup.visible=airGate.visible=false;
 stolenCar=null;payBonus=0
}
function startOperation(){
 dropOperation();checkpoint=null;readyOperation();stageStart()
}
function stageStart(){
 if(!job||step>=job.plan.length)return;
 if(missionKind()==='intercept')startChase();
 let k=missionKind(),p=here();
 job.limit=seconds=0;
 if(!job.story&&['race','meter','fly','land','dock','sea','deliver'].includes(k)&&step>0){
  let [x,z]=points[job.route[step]],dest=pos(x,z),road=k==='race'||k==='meter'||k==='deliver',length=dist(p,dest);
  if(road){
   let q=p;length=0;
   for(let node of directions(p,dest)){length+=dist(q,node);q=node}
  }
  seconds=job.limit=Math.ceil((k==='meter'?27:18)+length/(road?16:k==='fly'?39:12))
 }
 if(!job.story&&job.type===2&&k==='meter')seconds=job.limit=Math.ceil(job.limit*1.16);
 if(encounterAtGoal()&&!weapon)readyOperation();
 if(step>0&&k==='defend')notify(say('İkinci ekip yolda. Şarjörünü kontrol et.','Two crews inbound. Check your magazine.'));
 if(k==='hunt')notify(say('Lider zırhlı. Haritadaki kırmızı hedefi izle.','The leader has armor. Watch the red target.'));
}
function failOperation(){
 if(job)checkpoint={mission:job,stage:job.story?step:0};
 cancelJob()
}
function retryOperation(){
 if(!checkpoint||job||board||swim||cinema>=0)return;
 if(ride){ride.v=0;ride=null;actor.visible=true}
 let {mission,stage}=checkpoint;
 if(unavailable(mission.hero))return;
 room=-1;actor.position.set(-8.4,0,45);actor.visible=true;camYaw=0;tilt=.192;
 startJob(mission,done.has(mission.id));
 if(job!==mission)return;
 step=stage;resetTask();career.vest=max(25,career.vest);refillAll();resetSearch();
 if(job.route[step]==='R'){pendingPursuit=true;checkPursuit()}
 if(step>0&&encounterAtGoal()){
  let [x,z]=points[job.route[step]];
  for(let i=0;i<32;i++){
   let u=x+sin(i)*19,v=z+cos(i)*19;
   if(canStand(u,v)){actor.position.set(u,0,v);camYaw=Math.atan2(u-x,v-z);break}
  }
 }
 stageStart()
}
function specialStage(dt,d){
 let k=missionKind(),s=taskState;
 if(!s||!job)return false;
 if(k==='intercept'){runTarget(dt);return true}
 if(encounterAtGoal()){
  if(encounterJob===job&&encounter.length&&encounter.every(a=>a.down)){
   let wave=s.wave,waves=s.waves;
   clearEncounter();
   fire=punchBuffer=false;if(weapon)inventory[weapon].reserve+=8;
   if(wave<waves){notify(say('Takviye geldi!','Reinforcements!'));deployWave()}
   else advance()
  }
  return true
 }
 let car=ride&&!ride.kind?ride:null,slow=ride&&abs(ride.v)<1.7;
 if(k==='steal'){if(stolenCar&&ride===stolenCar)advance();return true}
 if(k==='deliver'){if(ride===stolenCar&&slow&&d<6){payBonus+=Math.round((ride.condition??100)*2);advance()}return true}
 if(k==='fare'){
  if(!car||d>6||!slow){s.hold=0;return true}
  if((s.hold+=dt)<.78)return true;
  tripCar=car;conditionStart=car.condition??100;
  if(!car.rider){car.rider=cabPassenger(car);car.rider.position.x=.399}
  car.rider.visible=true;passengerModel.root.visible=false;advance();return true
 }
 if(k==='meter'){
  if(car!==tripCar||!car){failOperation();notify(say('Yolcuyu bıraktın. Y ile yeniden dene.','Left your fare. Press Y to retry.'));return true}
  if(slow&&d<6){
   let clean=(car.condition??100)>=conditionStart-1;
   let tip=(clean?120:0)+min(180,Math.ceil(seconds)*3)+min(150,career.streak*15);
   payBonus+=tip;career.fares++;career.streak=clean?career.streak+1:0;
   leavePassenger();notify(say('Bahşiş +₺','Tip +₺')+tip);advance()
  }
  return true
 }
 if(k==='boat'||k==='pilot'){if(ride?.kind===(k==='boat'?'boat':'heli'))advance();return true}
 if(k==='dock'||k==='sea'){if(ride?.kind==='boat'&&d<(k==='dock'?5:9)&&(k==='sea'||slow))advance();return true}
 if(k==='fly'||k==='land'){
  let y=here().y;
  if(ride?.kind==='heli'&&(k==='fly'?d<16&&y>=18&&y<=48:d<10&&y<.2&&slow))advance();
  return true
 }
 if(k==='aid'){
  if(d>3.25||ride||!keys.KeyE)s.hold=0;
  else if((s.hold+=dt/2.5)>=1){keys.KeyE=false;advance()}
  return true
 }
 return false
}
function missionProps(t){
 const k=missionKind(),show=!!job&&room<0&&t&&isFinite(t[0]);
 passengerModel.root.visible=!!(show&&['fare','aid'].includes(k)&&dist(here(),pos(t[0],t[1]))<46);
 if(passengerModel.root.visible){
  passengerModel.root.position.set(t[0]+3.9,0,t[1]);passengerModel.pose(0,0,k==='aid'?1:0)
 }
 airGate.visible=!!(show&&k==='fly');buoyGroup.visible=!!(show&&k==='sea');
 if(airGate.visible){airGate.position.set(t[0],33,t[1]);airGate.rotation.y=camYaw}
 if(buoyGroup.visible)buoyGroup.position.set(t[0],.06*sin(clock*3),t[1])
}
function jobPrompt(k){
 if(['fare','meter','deliver','land','dock'].includes(k))return say('Frenle ve dur','Brake and stop');
 if(k==='aid')return ride?say('F   Araçtan in','F   Exit car'):say('E basılı tut • İlk yardım ','Hold E • First aid ')+Math.floor(taskState.hold*100)+'%';
 if(['boat','pilot','steal'].includes(k))return say('F   Araca bin','F   Board vehicle');
 if(['fight','defend','hunt','fly','sea','intercept'].includes(k))return '';
 return null
}
function dutyDots(dot,s){
 for(let a of encounter)if(!a.down&&a.model.root.visible){
  let q=a.model.root.position;dot(q.x,q.z,a.boss?'#ff4042':'#ff735d',a.boss?7:4)
 }
 if(chase)dot(runner.root.position.x,runner.root.position.z,'#ff4931',7);
 if(!freeMap)return;
 if(s>.65)for(let [x,z,,,key] of servicePoints)dot(x,z,'#eba2fc',7,key);
 const seen=new Set();
 for(let m of sides()){
  const code=m.plan.find(p=>points[p.code]&&['fight','race','aid','fly','meter','sea','defend','hunt'].includes(p.kind))?.code;
  if(!code||seen.has(code))continue;
  seen.add(code);let [x,z]=points[code];dot(x,z,dutyTypes[m.type][5],s<.09?3:5)
 }
}
function supply(){
 if(room!==0||funds<180)return notify(say('Güvenli evde ₺180 ile ikmal yap.','Restock at home for ₺180.'));
 funds-=180;career.vest=100;refillAll();save();notify(say('Zırh ve mühimmat tamamlandı.','Armor and ammo restored.'))
}
