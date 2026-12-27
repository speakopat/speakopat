'use strict';
const grounds=new Map();
function surface(name,x,y,tint=0xffffff){
 let key=[name,x,y,tint].join();
 if(!grounds.has(key)){
  let tex=new T.TextureLoader().load(SURFACES[name]);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(x,y);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
  grounds.set(key,new T.MeshStandardMaterial({map:tex,bumpMap:tex,bumpScale:.038,roughness:name==='asphalt_02'?.68:.89,color:tint}))
 }
 return grounds.get(key)
}
function islandLand(x,z,r=0){
 return hypot((x+96)/(30-r),(z+51)/(22-r))<1||x< -52-r&&x> -73&&abs(z+51)<2.15-r
}
function coastIsland(){
 const rock=surface('aerial_rocks_02',1,1),bark=surface('bark_willow_02',2,4),grass=surface('grass_path_2',7,5),g=group(fixed,-96,0,-51);
 const ground=new T.CircleGeometry(1,80);let island=mesh(g,ground,grass,0,-.012,0,32.6,24.8,1);island.rotation.x=-pi/2;
 let stone=new T.DodecahedronGeometry(1,1);
 for(let j=0;j<110;j++){
  let a=TAU*j/110;if(abs(sin(a))<.155&&cos(a)>0)continue;
  let x=(32+cos(7*a))*cos(a),z=(24+sin(5*a))*sin(a),r=1.5+.87*rnd();
  let m=mesh(g,stone,rock,x,-.67,z,r,.84+rnd()*.96,r*1.27);m.rotation.y=a*3
 }
 for(let j=0;j<16;j++){
  let x=-15+rnd()*9,z=-10+rnd()*20;
  mesh(g,stone,rock,x,0,z,4.3,1+rnd()*2.3,3.2);wall(x-96,z-51,6.9,4.5,2.7)
 }
 for(let j=0;j<52;j++){
  let x=rnd()*48-24,z=rnd()*36-18;if(hypot(x/26,z/19)>.95||abs(z)<4.5||hypot(x-8,z-8)<5)continue;
  let h=2+rnd()*2;
  rod(g,bark,[x,0,z],[x+.27,h,z],.172);wall(x-96,z-51,.41,.41,h+1.6);
  for(let s of [-1,1]){
   let a=rnd()*TAU;rod(g,bark,[x,.53*h,z],[x+1.3*cos(a),h+.42,z+sin(a)],.093);
   for(let q=0;q<4;q++){
    let b=x+1.2*cos(a)+s*rnd()*.82,k=z+sin(a)+rnd()-.5;
    mesh(g,stone,pick([0x2d4a35,0x4b6334,0x54663b,0x6c783d]),b,h+q*.31,k,1.42,1.07,1.39)
   }
  }
 }
 for(let j=0;j<61;j++)box(g,pick([0x975740,0xa9674c,0xaf7954]),26+.29*j,-.125,0,.284,.26,4.3);
 for(let j=0;j<6;j++)for(let s of [-1,1])cyl(g,bark,26+j*3.47,-.37,2.02*s,.137,1.77);
 sign(g,'ZEYTİNLİ ADA',28,2.88,-2.8,4.61,.79,'#f7cd6a',pi/2);
 for(let s of [-1,1])cyl(g,bark,28,1.35,-2.8+1.68*s,.072,2.7);
 mesh(g,new T.CylinderGeometry(1.45,2.28,11.7,28),cream,14,5.82,0);
 wall(-82,-51,4.5,4.5,13);
 for(let j=0;j<3;j++){
  let h=2.8+3.34*j;
  cyl(g,0xb54438,14,h,0,2.38-h*.07,.82);
  box(g,dark,14+2.319-h*.071,h+1.2,0,.11,1,.45)
 }
 for(let i=0;i<18;i++){let a=TAU*i/18;cyl(g,dark,14+1.94*cos(a),12.17,1.94*sin(a),.032,1.1)}
 cyl(g,dark,14,11.63,0,2.12,.21);cyl(g,gold,14,12.67,0,1.13,1.87);
 for(let i=0;i<8;i++)cyl(g,dark,14+1.17*cos(i*pi/4),12.67,1.17*sin(i*pi/4),.05,1.9);
 mesh(g,cone,0x8a393b,14,14.24,0,1.83,1.54,1.83);glow(scene,-82,12.7,-51,0xffb971,6);
 box(g,cream,9,1.91,8,7,3.8,6);wall(-87,-43,7,6,4);
 for(let s of [-1,1]){box(g,0xa4523d,9,4.25,8+s*1.6,7.8,.26,3.72).rotation.x=.355*s;
 box(g,0x407682,12.54,1.92,8+s*1.8,.15,1.53,1.03)}
 box(g,0x613728,12.55,1.2,8,.15,2.43,1.33)
}

