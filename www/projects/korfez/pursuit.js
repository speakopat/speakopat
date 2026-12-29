'use strict';
// A moving target on a closed circuit. It has a driver, can be followed in
// either direction and stays in the world as a stopped car after interception.
const runner=addCar(0x841d32,-6310,-4010,0,false);
runner.civilian=cabPassenger(runner);
const circuit=[[0,18],[0,-90],[0,-144],[48,-144],[144,-144],[144,-36],[144,72],[96,72],[48,72],[0,72]];
let chase=null;
function startChase(){
 let p=circuit[0];runner.root.position.set(p[0],0,p[1]);runner.root.visible=false;
 runner.a=runner.root.rotation.y=0;runner.condition=100;
 chase={started:false,next:1,hp:16+job.ci*3,delay:0,far:0,hit:0};
}
function stopChase(){
 if(!chase)return;
 chase=null;runner.root.position.set(-6310,0,-4010);runner.root.visible=false
}
function chaseDamage(n){
 if(!chase||!chase.started)return;
 chase.hit=.15;chase.hp=max(0,chase.hp-n);hitTimer=.16
}
function runTarget(dt){
 if(!chase)return;
 let q=runner.root.position,d=dist(here(),q);
 if(!chase.started){
  if(d<24&&ride&&!ride.kind){chase.started=true;notify(say('Bordo aracı durdur. Ateş et veya tamponuna vur!','Stop the red car. Fire or ram it!'),4)}
  return
 }
 chase.hit-=dt;chase.delay-=dt;
 if(d>105)chase.far+=dt;else chase.far=0;
 if(chase.far>10){
  stopChase();startChase();notify(say('İzi kaybettin. Kordon kavşağında yeniden yakala.','Lost the car. Intercept it again by the promenade.'));return
 }
 let [x,z]=circuit[chase.next],len=hypot(q.x-x,q.z-z);
 let a=Math.atan2(q.x-x,q.z-z),speed=chase.hp<8?6:job.ci>4?13:9.5;
 if(len<1.25)chase.next=(chase.next+1)%circuit.length;
 if(ride&&!ride.kind&&d<5.36&&abs(ride.v)>5&&chase.delay<0){chaseDamage(7);chase.delay=.8;damageCar(ride,4);impact(.4)}
 runner.a=runner.root.rotation.y=turn(runner.a,a,1-Math.exp(-dt*11));
 q.x-=sin(a)*dt*speed;q.z-=cos(a)*dt*speed;
 for(let w of runner.tires)w.rotation.x-=dt*speed/2.9;
 if(!chase.hp){
  let v=runner.root.position;
  runner.v=0;chase=null;runner.civilian.visible=false;
  notify(say('Motor sustu. Sürücü kaçıyor.','Engine disabled. The driver is running.'),3);
  advance()
 }
}
function chaseTarget(){
 let p=runner.root.position;
 let message=!chase.started?say('Otomobille bordo araca yaklaş','Approach the red car in a car'):chase.far>0?say('Hedef uzaklaşıyor ','Losing target ')+Math.ceil(10-chase.far)+' s':say('Aracı durdur • Motor ','Disable the car • Engine ')+Math.ceil(chase.hp*100/(16+job.ci*3))+'%';
 return [p.x,p.z,message]
}
function headingToRunner(dir){
 if(!chase?.started||dist(here(),runner.root.position)>60)return false;
 let q=runner.root.position.clone().setY(1.12);
 return q.sub(camera.position).normalize().dot(dir)>.966&&lineClear(here(),runner.root.position,1.3)
}
function hitRunner(origin,dir,range){
 if(!chase?.started)return null;
 let v=runner.root.position.clone(),a=v.clone().setY(1.05).sub(origin),t=dir.dot(a);
 if(t<0||t>range||!lineClear(origin,v,1.37))return null;
 let end=origin.clone().addScaledVector(dir,t);
 if(end.y<0||end.y>1.82||dist(end,v)>1.38)return null;
 return end
}
const hostileTags=Array.from({length:4},()=>{
 let t=document.createElement('div');$('ui').append(t);
 t.style.cssText='position:absolute;pointer-events:none;transform:translate(-50%,-50%);color:#ff7255;font:900 15px system-ui;text-shadow:0 1px 4px #120915,1px 1px 1px #441111';
 t.textContent='▼';t.hidden=true;return t
});
const _tagVec=new V();
function hostileView(){
 let topBlocked=false,bottomBlocked=false;
 const pHere=here(),portrait=innerHeight>innerWidth,top=portrait?210:99;
 let idx=0;
 const check=(a,boss)=>{
  if(idx>=hostileTags.length)return;
  const tag=hostileTags[idx++];
  if(freeMap||room>=0||paused||cinema>=0)return;
  let p=a.model.root.position;
  if(dist(p,pHere)>54||!lineClear(pHere,p,1.64))return;
  let v=_tagVec.copy(p).setY(2.13).project(camera);
  if(v.z<=0||v.z>1||abs(v.x)>.97||abs(v.y)>.94)return;
  const y=(1-v.y)*innerHeight*.5;
  if(y>top-18&&y<top+120)topBlocked=true;
  if(y>innerHeight-(portrait?368:156))bottomBlocked=true;
  tag.hidden=false;tag.textContent=boss?'◆':'▼';tag.style.left=(1+v.x)*50+'%';tag.style.top=(1-v.y)*50+'%'
 };
 for(let i=0;i<hostileTags.length;i++)hostileTags[i].hidden=true;
 for(let i=0;i<encounter.length;i++){const a=encounter[i];if(!a.down&&a.model.root.visible)check(a,a.boss)}
 if(chase)check({model:runner},true);
 const toast=$('toast');
 toast.classList.toggle('lower',topBlocked);
 toast.classList.toggle('obscured',topBlocked&&bottomBlocked)
}
