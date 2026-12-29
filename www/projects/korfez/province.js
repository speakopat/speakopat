'use strict';
// Independent sketch of the Marmara coast in metres. North points toward -Z.
const extent=[-5272,-5200,7292,12812];
const atlasView={x:1010,z:3806,scale:.0218};

const coastLine=[
 [-14.2,78],[-14.2,-680],[-210,-1050],[-160,-1350],[-660,-1680],[-1040,-1710],[-1180,-2000],
 [-1730,-2280],[-1560,-2410],[-2180,-2610],[-2840,-2540],[-3110,-2850],[-2960,-3390],[-3450,-3700],[-3290,-4350],[-2940,-4260],
 [-2450,-4770],[-1700,-4640],[-1290,-5010],[-670,-4800],[-210,-5200],[550,-5070],[1060,-4800],[1640,-5060],[2580,-4730],
 [3010,-4410],[3230,-4540],[4060,-3950],[4650,-3810],[5350,-3430],[5150,-2960],[5500,-2780],[4930,-2110],
 [4460,-1900],[4270,-1660],[3670,-1690],[3100,-1150],[2590,-1110],[2500,-630],[2070,-370],[1930,50],[2120,290],
 [2660,465],[2890,585],[3230,440],[3340,740],[3830,600],[4080,210],[4520,85],[5170,310],[5810,40],[6610,-110],[7292,350],
 [7292,12812],[-5272,12812],[-5272,2810],[-4400,2370],[-3820,2660],[-3470,2400],[-2520,2840],[-1920,2710],
 [-1050,3120],[-300,3010],[700,2290],[1190,2100],[1610,1590],[1820,1020],[1620,580],[1240,300],[1090,-160],
 [850,-310],[612,-430],[381,-270],[244,-89],[200,86],[142,314],[84,514],[-14.2,518]
];
const lakeLine=[[1820,7230],[1960,6570],[2530,6000],[2780,5240],[3520,4900],[3980,4990],[4630,4680],[5420,4780],[6080,5080],[6570,5870],[6430,6520],[6800,7120],[6730,8390],[6070,8520],[5200,8240],[4350,8570],[3440,8310],[2510,8650],[1830,8110],[1520,7650]];
const isletLine=[[-5030,-3390],[-4650,-3890],[-4320,-3760],[-4100,-3190],[-3980,-2680],[-4200,-2790],[-4520,-3060],[-4950,-2960]];
const sites={
 C:[48,-2250,'Kapıdağ','Kapıdağ'],U:[780,-800,'Düzler','Düzler'],I:[1530,-320,'Kyzikos','Kyzikos'],
 E:[2100,1790,'Edincik','Edincik'],F:[4820,1040,'Bandırma','Bandırma'],Q:[3860,850,'Bandırma Limanı','Bandırma Port'],
 G:[-3140,9750,'Gönen','Gönen'],N:[4480,11280,'Manyas','Manyas'],V:[-8,4,'Kurbağalı','Kurbağalı'],S:[8,-135,'Seyitgazi','Seyitgazi']
};
const villageData=[
 [-790,-1980,'Ocaklar'],[-2420,-2920,'Narlı'],[-2780,-4050,'İlhanlar'],[-1460,-4360,'Doğanlar'],[-410,-4700,'Turan'],[720,-4360,'Ormanlı'],[2130,-4430,'Ballıpınar'],[3080,-3820,'Çayağzı'],[3900,-3380,'Kestanelik'],[4610,-2830,'Çakıl'],[4110,-2070,'Karşıyaka'],[2930,-1630,'Tatlısu'],[2090,-1090,'Aşağıyapıcı'],[1380,-1740,'Yukarıyapıcı'],[480,-1340,'Çeltikçi'],[1210,-840,'Belkıs'],
 [2190,370,'Ayyıldız'],[3020,1260,'Paşakent'],[4410,1940,'Paşakonak'],[5650,1620,'600 Evler'],[6400,850,'Kayacık'],[6990,420,'Dutliman'],
 [1690,2650,'Hıdır'],[3050,3070,'Çinge'],[4010,3320,'Doğapınar'],[6070,2830,'Doğruca'],[6250,3630,'Yeni Sığırcı'],[5670,4110,'Kuşcenneti'],[4770,4150,'Bereketli'],[3340,4240,'Külefli'],
 [1850,4040,'Bezirci'],[480,3930,'Beyköy'],[-780,3620,'Şirinçavuş'],[-1940,3350,'Misakça'],[-3270,3250,'Havutça'],[-4430,3830,'Gebeçınar'],
 [-4360,5290,'Ulukır'],[-3010,5160,'Körpeağaç'],[-1860,5390,'Paşaçiftlik'],[-680,5240,'Buğdaylı'],[1110,5410,'Killik'],[1460,6320,'Gölyaka'],
 [-4710,6570,'Sarıköy'],[-3630,6940,'Bostancı'],[-2270,6570,'Taştepe'],[-1170,7010,'Köteyli'],[-380,6440,'Ilıcak'],[830,7450,'Asmalıdere'],[1160,8170,'Kocagöl'],
 [-4290,8300,'Hasanbey'],[-3520,8990,'Kurtuluş'],[-2450,8550,'Tuzakçı'],[-1170,9300,'Osmanpazar'],[120,9480,'Saraçlar'],[1770,9260,'Akçaova'],[2710,9720,'Hamamlı'],[4310,9340,'Kızıksa'],[5610,9220,'Eşen'],[6920,8910,'Ergili'],[7030,5750,'Yenisarıbey'],
 [-4330,11210,'Karaağaç'],[-1700,10910,'Gökçesu'],[140,11470,'Soğucak'],[1900,11030,'Şevketiye'],[3240,10640,'Salur'],[5810,10800,'Bölceağaç'],[6690,11940,'Değirmenboğazı']
];
const tracks=[],townCenters=[...Object.values(sites).slice(0,8),...villageData];
function highway(...nodes){
 let last;
 for(let key of nodes){
  let p=typeof key==='string'?sites[key]:typeof key==='number'?villageData[key]:key;
  if(last)tracks.push([last[0],last[1],p[0],p[1]]);last=p
 }
}
highway([0,72],[0,108],[48,108],[96,108],[144,108],[144,72]);
highway([48,72],[48,108]);highway([96,72],[96,108]);
highway([48,-144],[48,-820],14,'C',4);
highway([144,-144],[144,-590],'U',15,'I',16,'E',22,30,40,41,47,48,54,55,64,'N',65,66);
highway([0,-144],[0,-670],[42,-1390],[-394,-1700],0,1,2,3,4,5,6,7,8,9,10,11,12,'I');
highway(0,'C',13,11);highway(13,15);highway(13,5);highway(14,'U');
highway(16,17,'Q','F',20,21);highway('E',17,18,19,20);
highway('F',18,24,28,27,26,25,19);highway('E',23,24,29,30,31,32,33,34,35,36,42,49,'G',60);
highway(22,31,39,46,47);highway(36,37,38,39,40,29);
highway(42,43,44,45,46);highway(34,37,43,51,'G',61,62,63,64);
highway(32,38,44,51,52,53,54,48);highway(45,52,61);highway(49,50,'G',52);
highway(26,59,[7030,7960],58,57,56,55);highway(56,'N');highway(57,65);highway(63,54);
for(let key of ['F','G','N','E']){
 let [x,z]=sites[key],w=key==='F'?432:216;
 for(let i=-w;i<=w;i+=108){
  highway([x+i,z-216],[x+i,z+216]);
  if(abs(i)<=216)highway([x-w,z+i],[x+w,z+i])
 }
}
function ringTest(x,z,path){
 let inside=false;
 for(let i=0,j=path.length-1;i<path.length;j=i++){
  let [a,b]=path[i],[c,d]=path[j];
  if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)inside=!inside
 }
 return inside
}
function onLand(x,z){
 if(x>=-14.2&&x<=172&&z>=-450&&z<=165)return true;
 return ringTest(x,z,coastLine)&&!(z>=4680&&z<=8650&&ringTest(x,z,lakeLine))||x< -3930&&ringTest(x,z,isletLine)
}
function onRoad(x,z){return x>=-7&&x<150&&z<78&&z> -150||tracks.some(t=>roadGap(x,z,t)<6)}
function roadGap(x,z,[a,b,c,d]){
 let dx=c-a,dz=d-b,f=clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz),0,1);
 return hypot(x-a-f*dx,z-b-f*dz)
}
function district(x,z){
 let best=Infinity,name='Marmara';
 for(let [u,v,n] of townCenters){let d=hypot(x-u,z-v);if(d<best){best=d;name=n}}
 return best<1370?name:'Marmara'
}
function makeIsland(outline,holes){
 const path=p=>p.map(([x,z])=>new T.Vector2(x,z));
 let faces=T.ShapeUtils.triangulateShape(path(outline),holes.map(path)).flat();
 let g=new T.BufferGeometry(),v=outline.concat(...holes);
 g.setAttribute('position',new T.Float32BufferAttribute(v.flatMap(([x,z])=>[x,-.043,z]),3));
 g.setAttribute('uv',new T.Float32BufferAttribute(v.flatMap(([x,z])=>[x/12,z/12]),2));
 g.setIndex(faces.reverse());g.computeVertexNormals();
 let m=surface('grass_path_2',1,1,0xc7bd8e);m.side=T.DoubleSide;
 let land=new T.Mesh(g,m);scene.add(land);land.receiveShadow=true;land.matrixAutoUpdate=false;land.matrixWorldAutoUpdate=false
}
makeIsland(coastLine,[lakeLine]);makeIsland(isletLine,[]);
function layAsphalt(){
 let material=surface('asphalt_02',1,1,0xb1b2c0);
 let paint=document.createElement('canvas');paint.width=256;paint.height=128;
 let c=paint.getContext('2d');c.fillStyle='#ffefe1';c.fillRect(9,0,3,128);c.fillRect(244,0,3,128);
 c.fillStyle='#ffd698';c.fillRect(126,0,4,62);
 let lines=new T.CanvasTexture(paint);lines.wrapS=lines.wrapT=T.RepeatWrapping;lines.anisotropy=touchDevice?2:4;
 let paintMat=new T.MeshBasicMaterial({map:lines,transparent:true,opacity:.73,depthWrite:false});
 const roadCells=new Map(),paintCells=new Map();
 for(let [x,z,u,v] of tracks){
  let h=hypot(u-x,v-z),angle=Math.atan2(u-x,v-z),mx=(x+u)/2,mz=(z+v)/2;
  const key=floor(mx/600)+'|'+floor(mz/600);
  for(let band of [false,true]){
   let g=new T.PlaneGeometry(11,band?h:h+10.9);
   let uv=g.attributes.uv;
   for(let i=0;i<4;i++)uv.setXY(i,uv.getX(i),uv.getY(i)*(h/(band?6.6:10)));
   g.rotateX(-pi/2);g.rotateY(angle);
   let o=new T.Mesh(g,band?paintMat:material);o.position.set(mx,band?.004:-.012,mz);
   o.receiveShadow=true;o.updateMatrixWorld(true);
   const map=band?paintCells:roadCells;
   if(!map.has(key))map.set(key,[]);
   map.get(key).push(o)
  }
 }
 for(const list of roadCells.values()){
  const m=mergeStaticList(list,material,'uv');m.castShadow=false;m.receiveShadow=true;scene.add(m);
  for(const o of list)o.geometry.dispose()
 }
 for(const list of paintCells.values()){
  const m=mergeStaticList(list,paintMat,'uv');m.castShadow=false;m.receiveShadow=false;scene.add(m);
  for(const o of list)o.geometry.dispose()
 }
}
layAsphalt();
function roadFree(x,z,r){
 return tracks.every(t=>roadGap(x,z,t)>r+6)
}
async function newProvince(sync=false){
 const prior=seed;seed=1989;
 let t0=performance.now();
 for(let i=0;i<villageData.length;i++){
  const [x,z,label]=villageData[i],b=group(scene);b.userData.cell=350;
  let g=group(b,x,0,z);sign(g,label,-8,2.23,9,5.22,1.1,'#efedf0',0,'#113153');
  for(let s of [-1,1])cyl(g,0x858288,-8+s*2.12,1.1,9,.052,2.18);
  for(let n=-4;n<=4;n++)for(let s of [-1,1]){
   if(!n||rnd()<.19)continue;
   let u=s*(18+rnd()*4),v=n*16.5,h=(i===0?8:4)+rnd()*5,plot=group(g,u,0,v);
   if(!roadFree(x+u,z+v,8))continue;
   box(plot,pick([0xf9d3b0,0xd5c9aa,0xf0cbad]),0,h/2,0,11,h,12);
   for(let k of [-1,1]){
    box(plot,0xa14731,k*2.9,h+.94,0,6.35,.26,13).rotation.z=-k*.31;
    mesh(plot,plane,panelMaterial((i+n+6)%4),k*5.51,h/2,0,12,h).rotation.y=k*pi/2;
    for(let f of [-1,1])box(plot,0x35616a,k*2.35,h*.62,f*6.05,1.48,1.9,.05)
   }
   box(plot,cream,2.1,h+1.93,3,1.25,1.74,1.2);wall(x+u,z+v,11,12,h+2)
  }
  if(i%3===0&&roadFree(x-41,z-29,10)){
   let q=group(g,-41,0,-29);cyl(q,cream,0,4,0,6.3,8);ball(q,0x62697a,0,8,0,6.63,5.75,6.63);
   cyl(q,cream,-6,10,3,.75,20);cyl(q,cream,-6,14,3,1.48,1);mesh(q,cone,0x465062,-6,22,3,1.05,5,1.05);wall(x-41,z-29,14,13,15)
  }
  batch(b);indexWalls();if(typeof freezeNewBatches==='function')freezeNewBatches();
  if(!sync&&performance.now()-t0>4){await yieldFrame();t0=performance.now()}
 }
 let countryside=group(scene);countryside.userData.cell=560;
 for(let ti=0;ti<tracks.length;ti++){
  const [a,b,c,d]=tracks[ti];
  let len=hypot(c-a,d-b),nx=(c-a)/len,nz=(d-b)/len;
  for(let l=68;l<len-48;l+=27+rnd()*24){
   let offset=(rnd()<.5?1:-1)*(14+rnd()*41);
   let x=a+l*nx-offset*nz,z=b+l*nz+offset*nx;
   if(!onLand(x,z)||!roadFree(x,z,5)||townCenters.some(([u,v])=>hypot(x-u,z-v)<80)||z>-220&&z<150&&x<260)continue;
   let h=4+rnd()*8;
   cyl(countryside,0x694d39,x,h*.31,z,.25,h*.62);
   if(z<0||rnd()>.51){
    for(let j=0;j<2;j++)mesh(countryside,cone,j?0x447859:0x345339,x,h*(.57+j*.23),z,h*(.31-j*.084),h*.67,h*(.31-j*.084));
   }else ball(countryside,0x626e39,x,h*.72,z,h*.43,h*.38,h*.39);
   wall(x,z,.48,.48,h)
  }
  if(!sync&&performance.now()-t0>4){
   batch(countryside);indexWalls();if(typeof freezeNewBatches==='function')freezeNewBatches();
   await yieldFrame();t0=performance.now();
   countryside=group(scene);countryside.userData.cell=560
  }
 }
 batch(countryside);indexWalls();if(typeof freezeNewBatches==='function')freezeNewBatches();
 let ridges=group(scene);ridges.userData.cell=650;
 for(let i=0;i<4600;i++){
  let x=-5000+rnd()*12000,z=-4900+rnd()*17400,r=46+rnd()*154;
  if(!onLand(x,z)||!onLand(x+r,z)||!onLand(x-r,z)||!onLand(x,z+r)||!onLand(x,z-r)||!roadFree(x,z,r*1.44+9)||hypot(x,z)<480)continue;
  let h=r*(z<0?.58+rnd()*.52:.13+rnd()*.23);
  ball(ridges,pick(z<0?[0x465e44,0x4e704b,0x3e6946]:[0x828251,0x707d47,0x84854c]),x,-2,z,r,h,r);
  wall(x,z,r*1.65,r*1.65,h);
  if(!sync&&i%120===119&&performance.now()-t0>4){
   batch(ridges);indexWalls();if(typeof freezeNewBatches==='function')freezeNewBatches();
   await yieldFrame();t0=performance.now();
   ridges=group(scene);ridges.userData.cell=650
  }
 }
 batch(ridges);indexWalls();if(typeof freezeNewBatches==='function')freezeNewBatches();
 seed=prior
}
// Draw fast coastline & base relief immediately; defer decorative terrain ellipses until after frame 1.
const relief=document.createElement('canvas');relief.width=1510;relief.height=2165;
const reliefCtx=relief.getContext('2d');
let reliefDone=false,reliefStarted=false;
{
 const c=reliefCtx;
 c.scale(1510/12564,2165/18012);c.translate(5272,5200);
 c.beginPath();for(let path of [coastLine,lakeLine,isletLine]){
  c.moveTo(...path[0]);for(let v of path.slice(1))c.lineTo(...v);c.closePath()
 }
 c.strokeStyle='#59b7b9';c.lineWidth=106;c.stroke();c.strokeStyle='#f5deb0';c.lineWidth=42;c.stroke();c.clip('evenodd');
 let g=c.createLinearGradient(0,-5200,0,12812);
 ['#44674e','#85945c','#ccb779','#c5a875','#938853'].forEach((t,i)=>g.addColorStop(i/4,t));
 c.fillStyle=g;c.fillRect(-5272,-5200,12564,18012);
 for(let [x,z] of townCenters){
  let r=x===4820?475:z===9750||z===11280||z===1790?290:69;
  c.fillStyle='#b6aaa0';c.beginPath();c.ellipse(x,z,r,r*.77,0,0,TAU);c.fill()
 }
 c.fillStyle='#c0a898';c.fillRect(-14,-150,182,243);
}
async function finishRelief(sync=false){
 if(reliefDone||reliefStarted)return;
 reliefStarted=true;
 const c=reliefCtx,total=touchDevice?2600:17000,speckles=touchDevice?900:5300;
 let s=870;
 const nextRnd=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};
 const cols=['#2c573840','#54834a69','#ffdf8d34','#5e793254'];
 let t0=performance.now();
 for(let i=0;i<total;i++){
  let x=-5272+nextRnd()*12564,z=-5200+nextRnd()*18012,r=22+nextRnd()*(z<0?242:114);
  c.fillStyle=cols[floor(nextRnd()*4)];c.beginPath();c.ellipse(x,z,r,r*.55,sin(x*.002+z*.0003)*1.6,0,TAU);c.fill();
  if(!sync&&i%120===119&&performance.now()-t0>4){await yieldFrame();t0=performance.now()}
 }
 for(let [x,z] of townCenters){
  let r=x===4820?475:z===9750||z===11280||z===1790?290:69;
  c.fillStyle='#b6aaa0';c.beginPath();c.ellipse(x,z,r,r*.77,0,0,TAU);c.fill()
 }
 c.fillStyle='#c0a898';c.fillRect(-14,-150,182,243);
 c.fillStyle='#ffffff19';
 for(let i=0;i<speckles;i++){
  const x=nextRnd()*12564-5272,z=nextRnd()*18012-5200;
  c.fillRect(x,z,12,12)
 }
 reliefDone=true
}
function specialtyMap(c,s,rect){
 c.drawImage(relief,-5272,-5200,12564,18012);
 if(s>.28){c.fillStyle='#b4a36c';c.fillRect(-14,-150,182,230)}
 c.lineCap='round';c.lineJoin='round';
 for(let layer=0;layer<2;layer++){
  c.beginPath();
  for(let [a,b,x,z] of tracks){
   if(hypot(x-a,z-b)<600&&s<.073)continue;
   c.moveTo(a,b);c.lineTo(x,z)
  }
  c.strokeStyle=layer?'#ffe4ad':'#745f4d';c.lineWidth=layer?max(9,1.3/s):max(11,2.4/s);c.stroke()
 }
}
function villageNames(c,s){
 c.font='bold 11px Segoe UI';c.lineWidth=3;c.strokeStyle='#182f39';c.lineJoin='round';
 function label(txt,x,z){c.strokeText(txt,x*s+4,z*s-5);c.fillText(txt,x*s+4,z*s-5)}
 if(s>.045)for(let [i,[x,z,n]] of villageData.entries()){
  if(s<.11&&i%3)continue;label(n,x,z)
 }
 c.fillStyle='#a4ecf1';label(en?'Lake Manyas':'Manyas Gölü',3030,7160);
 c.font='bold 13px Segoe UI';c.fillStyle='#fffaea';
 for(let [k,[x,z,n]] of Object.entries(sites))if('CFGNV'.includes(k)||s>.09&&'EQUI'.includes(k))label(k==='V'?'Erdek':n,x,z)
}
function mapControls(){
 map.addEventListener('wheel',e=>{
  if(!freeMap)return;e.preventDefault();
  let b=map.getBoundingClientRect(),x=((e.clientX-b.left)/b.width-.5)*416,z=((e.clientY-b.top)/b.height-.5)*416;
  const old=atlasView.scale;atlasView.scale=clamp(old*Math.exp(-.0016*e.deltaY),.018,4.4);
  atlasView.x+=x*(1/old-1/atlasView.scale);atlasView.z+=z*(1/old-1/atlasView.scale)
 },{passive:false});
 const fingers=new Map();
 let tap=null;
 function gesture(){
  const [a,b=a]=fingers.values(),rect=map.getBoundingClientRect(),k=416/rect.width;
  return {x:((a.x+b.x)/2-rect.left)*k-208,z:((a.y+b.y)/2-rect.top)*k-208,d:max(1,hypot(a.x-b.x,a.y-b.y))}
 }
 map.onpointerdown=e=>{
  if(!freeMap||fingers.size>=2)return;
  map.setPointerCapture(e.pointerId);
  fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  tap=fingers.size===1?[e.clientX,e.clientY]:null
 };
 map.onpointermove=e=>{
  const finger=fingers.get(e.pointerId);if(!freeMap||!finger)return;
  const a=gesture(),old=atlasView.scale;
  finger.x=e.clientX;finger.y=e.clientY;
  if(tap&&hypot(tap[0]-finger.x,tap[1]-finger.y)>5)tap=null;
  const b=gesture();
  atlasView.scale=clamp(old*b.d/a.d,.018,4.4);
  atlasView.x+=a.x/old-b.x/atlasView.scale;atlasView.z+=a.z/old-b.z/atlasView.scale
 };
 map.onpointerup=e=>{if(fingers.delete(e.pointerId)&&tap)markPlace(e);tap=null};
 map.onpointercancel=map.onlostpointercapture=e=>{if(fingers.delete(e.pointerId))tap=null};
 addEventListener('blur',()=>{fingers.clear();tap=null})
}



