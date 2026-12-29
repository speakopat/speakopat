'use strict';
const atlasCache=new Map(),textureCache=new Map();
function atlas(name){
 if(!atlasCache.has(name)){
  let t=assetTexture(name);
  atlasCache.set(name,t)
 }
 return atlasCache.get(name)
}
let sharedFacadeMat=null;
function facadeBatchMaterial(){
 if(!sharedFacadeMat){
  const t=atlas('facade');
  sharedFacadeMat=new T.MeshStandardMaterial({map:t,roughness:.78,emissiveMap:t,emissive:0xffc488,emissiveIntensity:.245})
 }
 return sharedFacadeMat
}
function panelMaterial(i){
 if(!textureCache.has(i)){
  let t=assetTexture('facade');t.repeat.set(.493,.493);t.offset.set((i%2)*.5+.0035,(i<2?.5:0)+.0035);
  let mat=new T.MeshStandardMaterial({map:t,roughness:.78,emissiveMap:t,emissive:0xffc488,emissiveIntensity:.245});
  mat.userData.facadeIndex=i;
  textureCache.set(i,mat)
 }
 return textureCache.get(i)
}
function facadePanel(a,i,len,t,h){
 let k=i%4;
 let panel=mesh(a,plane,panelMaterial(k),t-.057,h/2,0,len,h);panel.rotation.y=-pi/2;
 for(let j=0;j<3;j++){
  let y=h*(.322+.213*j),width=k===0?len*.17:len*.88;
  for(let x of (k===0?[-.36,-.115,.118,.359]:[0])){
   box(a,k===0?0xb29783:0xb7a18e,t-.269,y,x*len,.58,.097,width);
   box(a,0x493f41,t-.546,y+.71,x*len,.046,.049,width);
   let count=Math.ceil(width/.33);
   for(let j=0;j<=count;j++)box(a,0x473841,t-.546,y+.358,x*len-width/2+j*width/count,.023,.704,.023)
  }
 }
 // Deep fabric awnings at shop fronts
 let tint=[0x803747,0x93312a,0x335c79,0xb44b3c][k];
 for(let q=-1;q<=1;q++){
  let u=q*len*.31;
  box(a,tint,t-.687,3.33,u,1.39,.068,len*.29).rotation.z=.275;
  box(a,tint,t-1.35,3.04,u,.08,.19,len*.29);
  box(a,'!ffc38a',t-.62,2.97,u,.05,.045,len*.271);
 }
}
function surfaceGrid(p,material,nu,nv,fn,reverse=false){
 const pos=[],uv=[],idx=[];
 for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
  let [x,y,z,u,v]=fn(i/nu,j/nv);pos.push(x,y,z);uv.push(u,v);
  let a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;
  if(i<nu&&j<nv)reverse?idx.push(a,c,b,b,c,d):idx.push(a,b,c,b,d,c)
 }
 let g=new T.BufferGeometry();g.setIndex(idx);g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
 return mesh(p,g,material,0,0,0)
}
function profile(rows,t){
 let i=0;while(i<rows.length-2&&t>rows[i+1][0])i++;
 let a=rows[i],b=rows[i+1],u=clamp((t-a[0])/(b[0]-a[0]),0,1);return a.map((q,j)=>lerp(q,b[j],u))
}
function faceModel(p,id,skin){
 const rows=[[-.143,.034,.045,-.041],[-.129,.062,.074,-.032],[-.097,.085,.093,-.02],[-.055,.097,.105,-.014],[.007,.107,.112,-.006],[.066,.107,.113,0],[.12,.09,.095,.011],[.155,.056,.062,.018],[.173,.009,.014,.017]];
 const m=new T.MeshStandardMaterial({map:atlas('faces'),roughness:.82,side:T.DoubleSide});
 const bell=(n,w)=>Math.exp(-n*n/(w*w));
 surfaceGrid(p,m,56,42,(u,v)=>{
  let y=-.142+v*.31,a=(u-.5)*TAU,front=cos(a),[,w,d,o]=profile(rows,y),x=w*sin(a)*(id===2?1.046:1);
  let z=o-d*front;
  if(front>0){
   let nose=.022*bell(x,.015)*bell(y+.019,.052)+.014*bell(x,.021)*bell(y+.03,.013);
   let cheek=.009*bell(abs(x)-.057,.031)*bell(y+.021,.034);
   let eye=.009*bell(abs(x)-.045,.026)*bell(y-.006,.013);
   let lip=.005*bell(x,.042)*bell(y+.071,.013);
   z+=eye-nose-cheek-lip
  }
  let tex=clamp(.5-a*.392,.012,.988);
  return [x,y,z,(id+tex)/3,clamp((y+.139)/.199,.012,.984)]
 },true);
 for(let s of [-1,1]){
  ball(p,skin,s*.104,-.016,.001,.016,.034,.018);
  ball(p,0xb8755d,s*.111,-.013,-.009,.009,.018,.009)
 }
}
function clothes(chest,id,look,shirt){
 let rows=[[-.062,.194,.131],[.028,.185,.129],[.06,.194,.133],[.079,.179,.122],[.093,.185,.123],[.18,.176,.118],[.343,.212,.136],[.456,.239,.124],[.496,.233,.112],[.532,.199,.106],[.571,.084,.081]];
 let surface=new T.MeshStandardMaterial({map:atlas('cloth'),side:T.DoubleSide,roughness:.92,color:id===0?0xfff9ef:0xd6d7df});
 for(let s of [-1,1])surfaceGrid(chest,surface,34,27,(u,v)=>{
  let y=-.062+.632*v,a=pi*(u-.5),[,w,d]=profile(rows,y),x=sin(a)*w;
  let wr=.0034*sin(70*y+6*a)*sin(a*4+v*7)+.0027*cos(y*123+x*32);
  return [x,y+wr,cos(a)*s*(d+wr),.5*((s<0?1:0)+.012+.976*(s<0?1-u:u)),(id===0?.5:0)+.006+.488*v]
 },s<0);
}
function locks(p,id){
 // Curved, tapered strands follow the scalp and fall behind the collar.
 let n=id===0?97:48;
 for(let i=0;i<n;i++){
  let a=i*2.39996,r=.091+.018*sin(i*34.13),off=sin(i*8.7),x=cos(a)*r,z=sin(a)*r;
  let length=id===0&&z>-.059?.215+.052*off:.012+.026*off;
  let shade=[0x191519,0x271e20,0x372727,0x1e1719,0x493534][i%5];
  let pts=[new V(x*.32,.147+.013*sin(a),z*.39),new V(x*.75,.142+off*.008,z*.83),new V(x*1.05,.097,z*1.12)];
  if(length>.1)pts.push(new V(x*1.19,.008,z*1.11+.009),new V(x*1.24+.008*off,-.079,z*1.21+.037),new V(x*1.34,-length+.039,z*1.14+.05),new V(x*1.47+.01*off,-length,z+.069));
  else pts.push(new V(x*1.11,.076+off*.013,z*1.07+.003));
  let curve=new T.CatmullRomCurve3(pts),geo=new T.TubeGeometry(curve,length>.1?13:6,.008+(i%3)*.002,5,false);
  mesh(p,geo,shade,0,0,0)
 }
}
function fingers(elbow,s,skin){
 ball(elbow,skin,0,-.309,-.006,.034,.056,.044);
 for(let i=0;i<4;i++){
  let z=-.034+.019*i,len=[.063,.069,.066,.053][i];
  rod(elbow,skin,[0,-.337,z],[-s*.016,-.337-len,z+.004],.01);
  ball(elbow,skin,-s*.016,-.337-len,z+.004,.009,.01,.01)
 }
 rod(elbow,skin,[-s*.018,-.289,-.023],[-s*.032,-.34,-.047],.014)
}
function palmCanopy(b,h){
 for(let j=0;j<14;j++){
  let a=j*2.399,l=2.34+.99*rnd(),up=j%4*.56,leaf=group(b,.42,h,0);leaf.rotation.y=a;
  let c=pick([0x225643,0x3a6b46,0x2e6044,0x3b7644]),curve=t=>t*(2.62+up)-t*t*(4.23-up*.79);
  for(let k=0;k<11;k++){
   let f=k/11,e=(k+1)/11;
   rod(leaf,0x455b36,[l*f,curve(f),0],[l*e,curve(e),0],.027*(1-.74*f));
   for(let side of [-1,1]){
    let w=(.18+.51*sin(pi*f))*(.8+.36*rnd()),u=f+.084;
    let q=box(leaf,c,l*u,curve(f)-w*.26,side*w*.44,l*.104,.032,w*1.22);
    q.rotation.order='YXZ';q.rotation.y=side*.44;q.rotation.x=side*.45;q.rotation.z=Math.atan2(curve(e)-curve(f),l/11)
   }
  }
 }
}


// Generate a reflection probe from the actual Erdek scene, once at launch.
const streetTarget=new THREE.WebGLCubeRenderTarget(matchMedia("(pointer:coarse)").matches?64:256,{generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter});
let cityReflection=null;
function sampleStreet(){
 const rt=streetTarget;
 const probe=new T.CubeCamera(.3,235,rt);probe.position.set(-2,1.8,31);scene.add(probe);
 const shadows=renderer.shadowMap.enabled;renderer.shadowMap.enabled=false;
 illuminate(-2,31);
 for(const o of inside.children)if(o.userData.roomIndex!==undefined)o.visible=false;
 probe.update(renderer,scene);renderer.shadowMap.enabled=shadows;
 scene.remove(probe);cityReflection=rt.texture;
 for(const m of finishes.values()){m.envMap=cityReflection;m.needsUpdate=true}
}
const finishes=new Map();
function finishMat(color,glass=false){

 let key=color+'|'+glass;
 if(!finishes.has(key)){
  let m=new T.MeshStandardMaterial({color,metalness:glass?.76:.49,roughness:glass?.095:.235,envMap:cityReflection,envMapIntensity:glass?1.24:1.43});
  m.userData.coated=true;finishes.set(key,m)
 }
 return finishes.get(key)
}
function touringDetails(p,paint){
 let ink=0x131524,silver=0xb1a5a0;
 for(let s of [-1,1]){
  // Wheel lips, door handles and rocker mouldings.
  for(let z of [-1.4,1.4]){
   let g=mesh(p,new T.TorusGeometry(.39,.028,6,28,pi),ink,.945*s,.351,z);g.rotation.y=pi/2;
   let wheelTrim=mesh(p,new T.TorusGeometry(.427,.019,6,30,pi),paint,.943*s,.351,z);wheelTrim.rotation.y=pi/2
  }
  box(p,ink,.937*s,.288,0,.078,.094,1.93);
  box(p,silver,.937*s,.902,.04,.04,.023,2.54);
  box(p,ink,.964*s,.617,.328,.01,.525,.016);
  box(p,silver,.956*s,.772,.866,.037,.042,.162);
  rod(p,ink,[s*.842,.919,1.42],[s*.669,1.39,.983],.033);
  box(p,ink,s*.619,.657,2.224,.549,.164,.033);
  for(let j=0;j<3;j++)box(p,'!ff2a37',s*(.435+.162*j),.659,2.245,.129,.108,.026);
  box(p,'!ffd1a1',s*.831,.653,-2.186,.068,.069,.084);
  cyl(p,silver,s*.59,.228,2.148,.062,.245).rotation.x=pi/2;
  cyl(p,ink,s*.59,.228,2.275,.047,.013).rotation.x=pi/2;
  box(p,dark,s*.52,.974,1.875,.054,.105,.149)
 }
 box(p,paint,0,1.034,1.9,1.77,.058,.234);
 box(p,ink,0,.507,2.22,.603,.183,.044);
 box(p,ink,0,.256,2.123,1.62,.084,.134);
 for(let i=0;i<4;i++)box(p,silver,0,.509+.045*i,-2.225,.56,.012,.012);
 box(p,'!f72c49',0,1.391,1.142,.5,.038,.044)
}
function clothSleeve(arm,id){
 let m=new T.MeshStandardMaterial({map:atlas('cloth'),roughness:.88,side:T.DoubleSide,color:id===2?0x4d4854:0xffffff});
 let rows=[[-.328,.065,.07],[-.308,.074,.074],[-.28,.078,.082],[-.266,.071,.069],[-.255,.079,.084],[-.228,.071,.076],[-.177,.074,.076],[-.119,.077,.083],[-.052,.081,.087],[.014,.08,.092],[.053,.068,.072],[.072,.039,.044],[.08,.004,.005]];
 surfaceGrid(arm,m,24,29,(u,v)=>{
  let y=-.328+.408*v,[,w,d]=profile(rows,y),a=TAU*u+.016*sin(v*21),wr=.0034*sin(34*v+a*2);
  return [cos(a)*(w+wr),y,sin(a)*(d+wr),.046+.254*u,(id===0?.515:.015)+.441*v]
 },true)
}
function islandGrove(){
 let island=group(scene);
 for(let j=0;j<108;j++){
  let a=j*2.4,r=18*rnd(),x=-98+r*cos(a),z=-51+r*sin(a),y=6.56-.0053*r*r;
  cyl(island,0x4a3432,x,y+.63,z,.126,1.8);
  let w=1.16+rnd()*1.24;ball(island,pick([0x263e37,0x374931,0x44513a,0x3e533f]),x,y+2,z,w,w*.72,w)
 }
 for(let i=0;i<68;i++){
  let a=i*TAU/68;
  ball(island,pick([0x8c7367,0x806761,0x65585a]),-96+31*cos(a),-.33,-51+23*sin(a),2+rnd(),.5+rnd()*1.45,2.55)
 }
 batch(island)
}

