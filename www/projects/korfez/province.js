'use strict';
// Generalised northern peninsula, agricultural plain and lakeside roads. Units are game metres.
const provinceTiles=[
 [-14,-542,172,-405],[-442,-775,733,-541],[-348,-1070,863,-774],[-163,-1234,518,-1069],
 [-758,779,1516,1090],[-758,1090,410,1730],[1130,1090,1516,1730],[-758,1730,1516,2072],
 [-466,503,-13,779],[805,503,1380,779]
];
const villageData=[
 [-250,-652,'Ocaklar'],[-250,-968,'Narlı'],[48,-1135,'İlhanlar'],[402,-1135,'Ormanlı'],[677,-968,'Çayağzı'],[677,-652,'Karşıyaka'],[249,-652,'Tatlısu'],
 [-295,913,'Gebeçınar'],[-295,1438,'Sarıköy'],[144,1438,'Köteyli'],[144,1866,'Osmanpazar'],[322,1208,'Gölyaka'],[1234,1000,'Kuşcenneti'],[1234,1866,'Ergili'],[757,1866,'Kızıksa']
];
const atlasView={x:365,z:417,scale:.117};
let mapPointer=null;
function countryside(x,z){return provinceTiles.some(([a,b,c,d])=>x>=a&&x<=c&&z>=b&&z<=d)}
function provinceRoads(){
 tracks.push([48,-1135,48,-377],[-250,-652,677,-652],[-250,-968,677,-968],[-250,-968,-250,-652],[677,-968,677,-652],[48,-1135,402,-1135],[402,-1135,402,-968],[249,-968,249,-652],
 [144,720,144,1866],[595,720,595,913],[-295,913,1234,913],[1234,913,1234,1866],[-295,913,-295,1866],[-295,1866,1234,1866],[-295,1438,322,1438],[322,913,322,1866],[1234,1300,1421,1300],[1421,1300,1421,1866],[1234,1866,1421,1866]);
}
function newProvince(){
 const b=group(scene),prior=seed;seed=1989;
 for(let [a,z,x,d] of provinceTiles){
  let w=x-a,h=d-z;slab(surface('grass_path_2',w/12,h/12,z>0?0xcbbb85:0x98ae75),(x+a)/2,-.051,(d+z)/2,w,h)
 }
 villageData.forEach(([x,z,label],i)=>{
  let g=group(b,x,0,z);sign(g,label,-8,2.23,9,5.22,1.1,'#efedf0',0,'#113153');
  for(let s of [-1,1])cyl(g,0x858288,-8+s*2.12,1.1,9,.052,2.18);
  for(let n=-4;n<=4;n++)for(let s of [-1,1]){
   if(!n||rnd()<.19)continue;
   let u=s*(18+rnd()*4),v=n*16.5,h=(i===0?8:4)+rnd()*5,plot=group(g,u,0,v);
   box(plot,pick([0xf9d3b0,0xd5c9aa,0xf0cbad]),0,h/2,0,11,h,12);
   for(let k of [-1,1]){
    box(plot,0xa14731,k*2.9,h+.94,0,6.35,.26,13).rotation.z=-k*.31;
    mesh(plot,plane,panelMaterial((i+n+6)%4),k*5.51,h/2,0,12,h).rotation.y=k*pi/2;
    for(let f of [-1,1])box(plot,0x35616a,k*2.35,h*.62,f*6.05,1.48,1.9,.05)
   }
   box(plot,cream,2.1,h+1.93,3,1.25,1.74,1.2);wall(x+u,z+v,11,12,h+2)
  }
  if(i%3===0){
   let q=group(g,-41,0,-29);cyl(q,cream,0,4,0,6.3,8);ball(q,0x62697a,0,8,0,6.63,5.75,6.63);
   cyl(q,cream,-6,10,3,.75,20);cyl(q,cream,-6,14,3,1.48,1);mesh(q,cone,0x465062,-6,22,3,1.05,5,1.05);wall(x-41,z-29,14,13,15)
  }
 });
 for(let i=0;i<1270;i++){
  let x=-690+rnd()*2120,z=-1210+rnd()*3230;if(!countryside(x,z)||onRoad(x,z)||villageData.some(([a,b])=>hypot(a-x,b-z)<82))continue;
  let r=z<0?15+rnd()*49:9+rnd()*28;
  if(i%8===0&&!tracks.some(([a,b,c,d])=>x>a-r-8&&x<c+r+8&&z>b-r-8&&z<d+r+8)){
   ball(b,pick([0x5a7944,0x566c48,0x516f4b]),x,-.49,z,r,r*(z<0?1.43:.23),r);
   wall(x,z,1.77*r,1.77*r,r)
  }else{
   let h=2.8+4*rnd();cyl(b,0x694d39,x,h*.32,z,.24,h*.64);
   for(let j=0;j<2;j++)mesh(b,cone,j?0x386447:0x294e3b,x,h*(.6+j*.23),z,h*(.33-j*.097),h*.7,h*(.33-j*.097));
   wall(x,z,.45,.45,h)
  }
 }
 // Reed beds and observation deck along the lake.
 for(let j=0;j<134;j++){
  let z=1100+j*4.63;for(let k=0;k<6;k++)cyl(b,k%2?0xb9a65d:0x95984e,401+rnd()*10,.61,z+rnd()*4,.058,.9+rnd()*1.35).rotation.z=rnd()*.57
 }
 for(let x of [375,382])for(let z of [1196,1204]){cyl(b,0x553d32,x,3,z,.15,6);wall(x,z,.33,.33,6)}
 box(b,0x936342,378,4,1200,8.2,.22,9.8);box(b,0x8f4236,378,6.3,1200,9.6,.32,10.3);
 batch(b);seed=prior
}
function specialtyMap(c,s,rect){
 for(let [x,z,a,b] of provinceTiles)rect(x,z,a-x,b-z,z<0?'#46634c':'#78704d');
 c.save();c.scale(1/s,1/s);c.font='bold 12px Segoe UI';c.fillStyle='#92dce1';c.fillText(en?'Lake Manyas':'Manyas Gölü',650*s,1430*s);
 c.restore()
}
function villageNames(c,s){
 c.font='bold 11px Segoe UI';c.lineWidth=3;c.strokeStyle='#142739';
 for(let [i,[x,z,label]] of villageData.entries()){
  if(s<.165&&[2,6,9,11,14].includes(i))continue;
  c.strokeText(label,x*s+2,z*s-4);c.fillText(label,x*s+2,z*s-4)
 }
}
function mapControls(){
 map.addEventListener('wheel',e=>{
  if(!freeMap)return;e.preventDefault();
  let b=map.getBoundingClientRect(),x=((e.clientX-b.left)/b.width-.5)*416,z=((e.clientY-b.top)/b.height-.5)*416;
  const old=atlasView.scale;atlasView.scale=clamp(old*Math.exp(-.0016*e.deltaY),.108,3.6);
  atlasView.x+=x*(1/old-1/atlasView.scale);atlasView.z+=z*(1/old-1/atlasView.scale)
 },{passive:false});
 map.onpointerdown=e=>{if(!freeMap)return;map.setPointerCapture(e.pointerId);mapPointer=[e.clientX,e.clientY,atlasView.x,atlasView.z]};
 map.onpointermove=e=>{if(!mapPointer)return;let [x,y,u,v]=mapPointer,k=416/map.getBoundingClientRect().width/atlasView.scale;
  atlasView.x=u+(x-e.clientX)*k;atlasView.z=v+(y-e.clientY)*k};
 map.onpointerup=e=>{if(mapPointer&&hypot(mapPointer[0]-e.clientX,mapPointer[1]-e.clientY)<5)markPlace(e);mapPointer=null};
 map.onpointercancel=()=>mapPointer=null
}

