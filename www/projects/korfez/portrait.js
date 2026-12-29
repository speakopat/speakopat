'use strict';
// Sculpt in rest space. The skin bind matrices and joints stay untouched.
const portraitCache=new Map();
function portraitGeometry(src,role){
 const key=src.uuid+role;if(portraitCache.has(key))return portraitCache.get(key);
 const geo=src.clone(),p=geo.attributes.position;
 const bell=(x,k,s)=>Math.exp(-(((x-k)/s)**2));
 for(let i=0;i<p.count;i++){
  let x=p.getX(i),a=abs(x),y=p.getY(i),z=p.getZ(i),u=x,h=y,v=z;
  let flank=bell(y,1.31,.24),face=bell(y,1.62,.085),chin=bell(y,1.566,.037),nose=bell(y,1.624,.022)*bell(a,0,.017);
  if(role==='denim'){
   u*=1-.073*chin+.012*face+.047*flank;
   v+=.003*nose+.001*chin+.004*bell(y,1.674,.013);
   v*=1+.064*flank;
   h-=.006*chin;
  }else if(role==='coat'){
   u*=1+.118*face+.102*chin+.075*bell(y,1.03,.25);
   v+=.008*face*bell(a,.038,.022)-.005*nose;v*=1+.13*flank;
   h+=.007*chin
  }else if(role==='head'){
   u*=.922-.038*bell(y,1.53,.044);v-=.002*bell(a,0,.018)*bell(y,1.59,.02);
   v-=.033;h=1.654+(y-1.625)*1.068
  }else{
   u*=1-.075*flank-.052*bell(y,1.49,.052);v*=1-.045*flank;
  }
  p.setXYZ(i,u,h,v)
 }
 if(['head','tie','white','black'].includes(role)){
  let idx=geo.index.array,subset=[];
  for(let i=0;i<idx.length;i+=3){
   let h=(p.getY(idx[i])+p.getY(idx[i+1])+p.getY(idx[i+2]))/3;
   if(role==='head'?h>1.516:h<(role==='black'?1.51:1.536))subset.push(idx[i],idx[i+1],idx[i+2])
  }
  geo.setIndex(subset)
 }
 geo.computeVertexNormals();portraitCache.set(key,geo);return geo
}
let cachedHairMesh=null;
const glassesCache=new Map();
function buildHairMesh(){
 if(cachedHairMesh)return cachedHairMesh.clone();
 const hairpiece=new T.Group();
 ball(hairpiece,0x1c1718,0,1.731,-.047,.090,.077,.097);
 for(let j=0;j<108;j++){
  let s=j%2?1:-1,a=floor(j/2)/53*1.89-.40;
  let u=cos(a)*s,v=-sin(a),jig=sin(72*j),k=.011*jig,reach=.014*sin(j*57),end=1.446+.032*cos(a*2)+k+.017*sin(j*1.23);
  const wave=.013*sin(3.3*a+.56*s)+.005*cos(14*a);
  let path=[
   [ .055*u,1.75+k,.081*v],
   [.082*u,1.712+k,.112*v-.014],
   [.098*u+wave,1.631+reach,.117*v-.042],
   [.103*u+.008*jig-wave,1.569,.123*v-.051],
   [.116*u+wave,1.515+k,.123*v-.046+reach],
   [.121*u+.013*jig, end+.017,.124*v-.049+reach],
   [.098*u+.025*jig,end,.117*v-.038]
  ];
  if(a<.06){for(let i=3;i<7;i++){path[i][2]+=.027*(i-2);path[i][0]*=1.02;path[i][1]-=.033}}
  taperedStrand(hairpiece,path,j,.014)
 }
 for(let i=-27;i<=27;i++){
  let x=i/27,k=abs(x),r=.006*sin(i*1.73),h=1.731-k*k*.047+r+.004*cos(i*.48);
  taperedStrand(hairpiece,[[x*.073,h-.015,.059-.033*k],[x*.093-.013,h+.023,.063-.043*k],[x*.102-.008,1.784-.056*k*k+r,.012-.019*k],[x*.103+.007,1.799-.061*k*k+r,-.052],[x*.079,1.771-.057*k*k,-.143],[x*.083,1.671,-.161]],i+28,.013)
 }
 for(let j=0;j<28;j++){
  let s=j%2?1:-1,r=j/28,k=.012*sin(j*1.62);
  taperedStrand(hairpiece,[[s*(.018+.063*r),1.736+k,.044],[s*(.028+.057*r),1.794-r*.055,.053-r*.036],[s*(.063+.043*r),1.779-r*.072,.014],[s*(.103+k),1.723-r*.054,-.027],[s*(.086+k),1.66,-.078]],j,.007)
 }
 bake(hairpiece);cachedHairMesh=hairpiece.children[0];return cachedHairMesh.clone()
}
function buildGlasses(suit){
 if(!glassesCache.has(suit)){
  const g=new T.Group(),wire=suit?0x655340:0xb3956d,z=suit?.139:.096,y=suit?1.657:1.654;
  for(let s of [-1,1]){
   let line=[];
   for(let i=0;i<36;i++){
    let a=i*TAU/36,f=x=>Math.sign(x)*Math.pow(abs(x),suit?.68:.53);
    line.push(new V(s*(.036+.0305*f(cos(a))),y+.0216*f(sin(a)),z-.006*f(cos(a))))
   }
   mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(line,true),touchDevice?24:48,.00145,touchDevice?4:6,true),wire,0,0,0);
   rod(g,wire,[s*.067,y+.009,z-.006],[s*.086,y+.008,.002],.0016)
  }
  rod(g,wire,[-.009,y+.008,z+.006],[.009,y+.008,z+.006],.0019);
  if(!suit)rod(g,wire,[-.034,y+.023,z],[.034,y+.023,z],.00125);
  bake(g);glassesCache.set(suit,g.children[0])
 }
 return glassesCache.get(suit).clone()
}
function sculptedHead(root,style){
 const anchor=root.getObjectByName('Head');root.updateMatrixWorld(true);
 const art=new T.Group(),sport=style==='black',suit=style==='coat';
 if(!suit){
  let base;library.get('male').scene.traverse(o=>{if(o.isSkinnedMesh)base=o});
  if(!shareMat.has('head'))shareMat.set('head',customizeSkin(base.material,'head',0));
  const head=mesh(art,portraitGeometry(base.geometry,'head'),shareMat.get('head'),0,sport?-.031:0,sport?.031:0);
  head.material.userData.coated=true;
  if(sport)art.position.set(0,-.031,.031),head.position.set(0,0,0);
  art.add(buildHairMesh());
  if(style==='white'){
   const cap=new T.Group();
   ball(cap,0xe8e3dd,0,1.758,-.028,.12,.094,.16);
   ball(cap,0x282533,0,1.733,.116,.124,.009,.106);
   mesh(cap,new T.TorusGeometry(.014,.0026,6,20),0xe6c885,.09,1.594,-.008);
   bake(cap);art.add(cap.children[0])
  }
 }
 if(style!=='white')art.add(buildGlasses(suit));
 anchor.attach(art)
}
const _strandV=new V();
function taperedStrand(parent,points,i,radius){
 const segs=touchDevice?10:18,radSegs=touchDevice?4:6;
 let curve=new T.CatmullRomCurve3(points.map(a=>new V(...a))),tube=new T.TubeGeometry(curve,segs,radius,radSegs),p=tube.attributes.position;
 for(let j=0;j<p.count;j++){
  let t=floor(j/(radSegs+1))/segs,q=curve.getPointAt(t),r=(1-t**3)*(.58+.36*sin(pi*t))+.028;
  _strandV.fromBufferAttribute(p,j).sub(q);_strandV.y*=.72;_strandV.x*=.94;_strandV.multiplyScalar(r).add(q);p.setXYZ(j,_strandV.x,_strandV.y,_strandV.z)
 }
 mesh(parent,tube,[0x201919,0x241d1c,0x382a23,0x18151a,0x2b211f,0x201918][i%6],0,0,0)
}
