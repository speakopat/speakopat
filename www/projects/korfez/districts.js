'use strict';
// Regional blocks share the facade atlas. Clear the carriageway on both
// sides of a junction even when a village road meets the avenue at an angle.
async function buildBoroughs(sync=false){
 let urban=group(scene),t0=performance.now();const prior=seed;seed=7781;urban.userData.cell=165;
 const pavement=surface('pavement_02',3.4,3.4,0xb7b5a9);
 const shades=[0xf1c8a3,0xdeb486,0xb8b6a5,0xac8070,0x83acaa];
 const count={};
 for(let name of ['F','E','N','G']){
  let [x,z]=sites[name],wide=name==='F'?4:2;
  count[name]=0;
  for(let i=-wide;i<wide;i++)for(let j=-2;j<2;j++){
   let ux=x+i*108+54,uz=z+j*108+54;
   let park=rnd()<.13;
   for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){
    if(abs(a)<2&&abs(b)<2)continue;
    let cx=ux+a*18,cz=uz+b*18;
    if(!onLand(cx,cz)||!roadFree(cx,cz,11.4)||blocks.some(([u,v,w,d])=>abs(u-cx)<w/2+9&&abs(v-cz)<d/2+9))continue;
    let sidewalk=mesh(urban,plane,pavement,cx,.014,cz,18,18);sidewalk.rotation.x=-pi/2;
    if(park||rnd()<.17){
     box(urban,0x808756,cx,.035,cz,15,.05,15);
     for(let s of [-1,1]){
      let x0=cx+s*4,h=4+rnd()*3;
      cyl(urban,0x62513c,x0,h*.42,cz,.22,h*.84);
      for(let t of [-1,1])ball(urban,t===1?0x52704c:0x6e8644,x0+t,h+t*.66,cz,2.33,2.7,2.15);
      wall(x0,cz,.47,.47,h)
     }
     continue
    }
    let h=10+(name==='F'?floor(rnd()*5):floor(rnd()*3))*3.15,c=pick(shades),g=group(urban,cx,0,cz);
    count[name]++;box(g,c,0,h/2,0,15.6,h,15.6);wall(cx,cz,15.6,15.6,h);blocks.push([cx,cz,15.6,15.6]);
    box(g,cream,0,h,0,16.14,.32,16.14);box(g,0x994536,0,h+.28,0,15.7,.24,15.7);
    box(g,c,1,h+.89,3,4.72,1.6,3.18);
    for(let side=0;side<4;side++){
     let face=group(g);face.rotation.y=side*pi/2;
     let panel=mesh(face,plane,panelMaterial(floor(rnd()*4)),-7.826,h/2,0,15.57,h);panel.rotation.y=-pi/2;
     if(side===0&&a===-2||side===1&&b===2||side===2&&a===2||side===3&&b===-2){
      for(let f=0;f<3;f++){
       let y=h*(.322+.213*f);
       box(face,cream,-8.11,y,0,.65,.105,13.4);
       box(face,0x614f52,-8.42,y+.71,0,.05,.055,13.4);
       for(let t=-5;t<=5;t++)box(face,0x645454,-8.4,y+.38,t*1.3,.041,.71,.041)
      }
      box(face,pick([0xa93033,0x2f6c86,0x39805e,0xaf7938]),-8.26,h*.23,0,1.1,.18,12.82).rotation.z=.21
     }
    }
   }
   for(let k=0;k<4;k++){
    let x0=ux-45.8,z0=uz-34+k*23;
    if(!roadFree(x0,z0,.57))continue;
    cyl(urban,0x415565,x0,2.84,z0,.074,5.68);
    ball(urban,0xffdeae,x0,5.71,z0,.256,.326,.256);
    wall(x0,z0,.16,.16,5.7)
   }
   if(!sync&&performance.now()-t0>4){
    batch(urban);indexWalls();if(typeof freezeNewBatches==='function')freezeNewBatches();
    await yieldFrame();t0=performance.now();
    urban=group(scene);urban.userData.cell=165
   }
  }
 }
 batch(urban);indexWalls();if(typeof freezeNewBatches==='function')freezeNewBatches();seed=prior;return count
}
let regionalBuildings=null;

