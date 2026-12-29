'use strict';
const titleDeeds=new Set(saveData.properties||[]),prices=[0,0,0,1200,2400,4100],rent=[0,0,0,145,280,475];
function placePurchase(){
 if(!prices[room]||titleDeeds.has(room))return;
 if(funds<prices[room])return notify(say('Para yetersiz','Not enough money'));
 funds-=prices[room];titleDeeds.add(room);save();sfx('cash');notify(say('İşletmeyi satın aldın.','Property purchased.'))
}
function propertyTip(){
 if(!prices[room])return '';
 let cost=titleDeeds.has(room)?say('Görev başına +₺','Income per job +₺')+rent[room]:say('P   Satın al ₺','P   Buy ₺')+prices[room];
 return (room===3?say('V   Kıyafet   /   ','V   Outfit   /   '):'')+cost
}
const mist=group(scene);mist.visible=false;
for(let i=0;i<84;i++)ball(mist,i%2?0xd7dfed:0xedbfa7,sin(i)*1.13,.46+(i%11)*.16,cos(i*1.23)*2.2,.09,.09,.09);
bake(mist);let mistTime=0;
function sprayEffect(){
 mistTime=1.7;mist.visible=true;mist.position.copy(here());if(typeof playSpray==='function')playSpray();sfx('clear')
}
const neon=group(scene),neonLights=[],neonGlows=[];
function neonSign(x,z,k){
 let p=group(neon,x,0,z),t=k%2?'!ff3179':'!2efcec',c=k%2?0xff1786:0x0edde8;
 for(let y of [3.18,3.29,3.99,4.10,6.15]){
  box(p,t,0,y,0,.069,.044,16.72)
 }
 for(let s of [-1,1]){
  box(p,t,.38,2.01,s*7.8,.057,3.99,.051);neonGlows.push({x:x-.17,y:3.58,z:z+s*6,color:c,size:4.6,opacity:.52});
  let floorGlow=mesh(p,plane,new T.MeshBasicMaterial({map:glowTex,opacity:.56,color:c,transparent:true,depthWrite:false,blending:T.AdditiveBlending}),-2.48,.046,5*s,12,9);
  floorGlow.rotation.x=-pi/2
 }
 neonLights.push({x:x-.48,z,color:c})
}
for(let [k,z] of [-126.25,-107.75,-18.25,.25,35.75,54.25].entries())neonSign(6.89,z,k);
for(let i=0;i<12;i++){
 let ang=i*pi/6,ca=cos(ang),sa=sin(ang);
 for(let j=0;j<11;j++){let a=j/10,r=12*a;neonGlows.push({x:20+r*ca,y:8.18-2.84*a-1.61*sin(a*pi),z:-63-r*sa,color:0xffbd49,size:.92,opacity:.81})}
}
makeGlowBatch(neonGlows,neon);
skipHidden(neon);
const nightSpots=[0,1].map(()=>{let light=new T.PointLight(0xffffff,0,14);scene.add(light);return light});
function lightDistrict(dt){
 const dark=nightU.value;
 neon.visible=room===-1&&dark>.05&&here().x<120&&here().x> -145&&abs(here().z)<218;
 let nearest=!low&&neon.visible?neonLights.slice().sort((a,b)=>dist(a,here())-dist(b,here())):[];
 nightSpots.forEach((l,i)=>{let q=nearest[i];l.intensity=q&&!low?dark*92:0;if(q){l.position.set(q.x,3.22,q.z);l.color.setHex(q.color)}});
 if(mistTime>0){mistTime-=dt;mist.rotation.y+=dt*1.17;mist.scale.y=1+.13*sin(clock*12);mist.visible=mistTime>0}
}
function decorate(){
 let trim=group(scene),metal=0x483943;
 for(let i=0;i<rooms.length;i++){
  let [x,z]=rooms[i],s=x===42?-1:1,p=group(trim,310+i*30,0,0);
  const plank=0x704237;
  for(let j of [-1,1]){
   box(trim,0x533435,x+s*.57,1.32,z+j*.961,.25,2.7,.14);
   box(trim,0xc6864c,x+s*.44,1.38,z+j*.58,.05,1.58,.043);
   box(p,plank,j*5.83,4.09,0,.14,.21,11.92)
  }
  box(trim,0xba8458,x+s*.57,2.81,z,.26,.21,2.12);
  box(trim,0x344050,x+s*.49,1.39,z,.165,1.96,1.54);
  box(trim,0xe9c175,x+s*.35,1.1,z+.56,.17,.067,.29);
  box(p,0x251f31,0,3.04,5.81,2,.42,.11);sign(p,'ÇIKIŞ',0,3.04,5.731,1.78,.39,'#bcffcc',pi,'#15483c');
  if(i===3){
   for(let s of [-1,1]){
    let q=group(p,s*3.26,0,.45);
    for(let k of [-1,1])cyl(q,metal,0,1,1.95*k,.039,2);
    box(q,metal,0,2,0,.064,.062,4);wall(310+30*i+s*3.26,.45,1.1,4.1,2);
    for(let j=0;j<13;j++){
     let v=(j-6)*.29,c=[0xd99970,0x283346,0x622644,0xe6ded0,0x306764][(j+1)%5];
     rod(q,metal,[0,2,v],[0,1.83,v],.012);
     box(q,c,0,1.38,v,.66,.87,.159);
     for(let k of [-1,1])box(q,c,k*.378,1.57,v,.224,.444,.154).rotation.z=k*.46
    }
   }
  }
  if(i===4){
   for(let s of [-1,1]){box(p,0x224a68,3*s,1.83,1,.54,3.66,.59);wall(310+30*i+3*s,1,.54,.59,3.66);
    for(let j=0;j<7;j++)box(p,0xf7b629,3*s,.36*j+.21,1.31,.51,.124,.035).rotation.z=.36;
    for(let j=0;j<8;j++)cyl(p,[0xd34442,0x249793,0xfbc059][j%3],s*(1.2+.31*j),1.46,-3.41,.126,.32)}
  }
  if(i===5){
   for(let s of [-1,1])for(let j of [-1,1]){
    let a=group(p,2.68*s,0,1.84*j);cyl(a,metal,0,.45,0,.071,.9);cyl(a,0xa47555,0,.92,0,.73,.09);
    wall(310+30*i+2.68*s,1.84*j,1.42,1.42,1);
    for(let v of [-1,1]){cyl(a,0x712246,1.02*v,.3,0,.28,.57);cyl(a,cream,.3*v,1.03,0,.074,.12)}
   }
  }
  // Wall panel, framed prints and domestic detail.
  for(let j=-3;j<=3;j++)box(p,plank,j*1.52,4.29,.06,.14,.19,11.77);
  for(let j of [-1,0,1]){
   box(p,0xbc865c,5.81,2.27,j*2.91,.089,1.53,2.16);
   box(p,0x1e2738,5.74,2.27,j*2.91,.036,1.39,2.05);
   let m=mesh(p,plane,panelMaterial((i+j+4)%4),5.702,2.28,j*2.91,1.85,1.24);m.rotation.y=-pi/2
  }
  if(!i){
   for(let j=0;j<6;j++)box(p,0x992337,-1.7,1.086,-3+j*.055,3.33,.033,.024);
   for(let j of [2.69,2.99])cyl(p,0xd19952,j,1.6,-4.19,.027,.33);
   box(p,0xab6d53,.7,.34,-4.81,.95,.68,.86);cyl(p,0xd39856,.7,.945,-4.81,.046,.58);
   mesh(p,new T.CylinderGeometry(.18,.31,.36,20),gold,.7,1.31,-4.81)
  }
 }
 batch(trim)
}
decorate()

