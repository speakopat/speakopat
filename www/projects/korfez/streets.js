'use strict';
// Local cars stay in Erdek. Reuse a second pool on the road in view elsewhere.
const commuters=Array.from({length:10},(_,i)=>{
 let c=addCar(colors[i%colors.length],-6000-i*7,0,0,true);
 c.regional=true;c.root.visible=false;return c
});
const visitors=[];
let roadTimer=0;
async function seedTravellersSliced(){
 for(let i=visitors.length;i<16;i++){
  let m=person();dressCivilian(m,i%6);m.root.position.set(-6000,0,i);m.root.visible=false;
  let a={model:m,local:true,v:i%2?1.35:-1.24,hi:0,lo:0};
  visitors.push(a);people.push(a);
  await yieldFrame()
 }
}
function seedTravellers(){
 for(let i=visitors.length;i<16;i++){
  let m=person();dressCivilian(m,i%6);m.root.position.set(-6000,0,i);m.root.visible=false;
  let a={model:m,local:true,v:i%2?1.35:-1.24,hi:0,lo:0};
  visitors.push(a);people.push(a)
 }
}
function arterialTraffic(dt){
 const p=here();
 if(room>=0||hypot(p.x,p.z)<229||(roadTimer-=dt)>0)return;
 roadTimer=.72;
 let main=projection(p),choices=tracks.filter(t=>roadGap(p.x,p.z,t)<185);
 if(!choices.length)return;
 let town=townCenters.find(([x,z])=>hypot(x-p.x,z-p.z)<430);
 for(let c of commuters){
  if(!c.auto||dist(c.root.position,p)<210)continue;
  for(let j=0;j<8;j++){
   let [a,b,u,v]=pick(choices);
   if(j%2===0){let t=main.road;a=t.a;b=t.b;u=a+t.dx;v=b+t.dz}
   let len=hypot(u-a,v-b),dx=(u-a)/len,dz=(v-b)/len;
   let proj=(p.x-a)*dx+(p.z-b)*dz;
   let l=clamp(proj+(rnd()>.5?1:-1)*(91+75*rnd()),3,len-3);
   let sign=rnd()>.5?1:-1,x=a+l*dx-2.22*dz*sign,z=b+l*dz+2.22*dx*sign;
   if(!onRoad(x,z)||hypot(p.x-x,p.z-z)<83||carHit(x,z,1.55,c)||block(x,z,1,true))continue;
   c.root.position.set(x,0,z);c.a=c.root.rotation.y=Math.atan2(-dx*sign,-dz*sign);
   c.routeDistance=sign>0?len-l:l;c.segmentLength=len;c.cruise=(town?6:13)+rnd()*6;c.v=c.cruise;break
  }
 }
 if(!town)return;
 for(let a of visitors){
  let q=a.model.root.position;
  if(a.down||dist(q,p)<81)continue;
  let [x,z]=town;
  if('FEGN'.split('').some(k=>sites[k]===town)){
   x+=108*Math.round((p.x-x)/108);z+=108*Math.round((p.z-z)/108)
  }
  x+=(rnd()>.5?1:-1)*7.41;z+=rnd()*103-51;
  if(!canStand(x,z)||hypot(p.x-x,p.z-z)<9)continue;
  q.set(x,0,z);a.lo=z-26;a.hi=z+26
 }
}
function restStop(){
 if(job||ride||board||swim||room>=0||heat)return notify(say('Otobüs için serbest dolaşımda yaya ol.','Walk up in free roam to take the bus.'));
 let stops=[['Erdek',-9,45],...['U','E','F','G','N'].map(k=>[sites[k][2],sites[k][0],sites[k][1]])];
 let nearest=stops.find(([,x,z])=>dist(here(),pos(x,z))<84);
 if(!nearest)return notify(say('Duraklar Erdek, Düzler, Edincik, Bandırma, Gönen ve Manyas merkezlerinde.','Bus stops are in the six town centers.'));
 pause(true);$('menu').hidden=true;$('jobs').hidden=false;$('jobList').replaceChildren();
 $('logTitle').textContent=say('Körfez • Otobüs hattı','Körfez • Bus service');$('back').textContent=say('Geri','Back');
 for(let stop of stops){
  if(stop===nearest)continue;
  let [n,x,z]=stop,b=document.createElement('button');b.textContent=n+'    •    '+(hypot(x-here().x,z-here().z)/1000).toFixed(1)+' km';
  b.onclick=async()=>{
   if(typeof buildFarRegions==='function')await buildFarRegions(true);
   let p=actor.position;
   for(let j=0;j<34;j++){
    let u=x+cos(j)*6,v=z+sin(j)*6;
    if(canStand(u,v)){p.set(u,0,v);break}
   }
   camYaw=0;tilt=.21;resetActions();closeJobs();notify(n);roadTimer=0
  };$('jobList').append(b)
 }
}
function arrestCheckV2(dt,d){
 if(immortal||board||roll>0||here().y>.42||!search.seen||d>(ride?6.3:5)||ride&&abs(ride.v)>1.7||!ride&&walkSpeed>2.1){
  caught=max(0,caught-2*dt);return
 }
 caught+=dt;
 if(caught<4)return;
 const penalty=min(funds,100+heat*40);
 funds-=penalty;
 if(ride){ride.v=0;ride=null}
 actor.visible=true;resetActions();resetSearch();failOperation();room=-1;
 actor.position.set(-8.4,0,45);camYaw=0;save();
 notify(say('Yakalandın. Ceza ₺','Busted. Fine ₺')+penalty+(checkpoint?say(' • Y yeniden dene',' • Y retry'):''),5)
}

