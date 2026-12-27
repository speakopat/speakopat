'use strict';
async function sahne(canvas,label,click){
const T=THREE,{roles,lands,people,clamp}=Marmara,PI=Math.PI,TAU=2*PI;
const render=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'}),cam=new T.PerspectiveCamera(43,1,.12,230),scene=new T.Scene(),ray=new T.Raycaster(),v=new T.Vector3();
render.setPixelRatio(Math.min(1.55,devicePixelRatio));render.shadowMap.enabled=true;render.shadowMap.type=T.PCFSoftShadowMap;
function resize(){render.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}resize();addEventListener('resize',resize);
const sun=new T.DirectionalLight(0xffdfaa,2.48);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.00022;sun.shadow.normalBias=.021;Object.assign(sun.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:.1,far:100});sun.shadow.camera.updateProjectionMatrix();
scene.add(sun,sun.target,new T.HemisphereLight(0xfff9ef,0xb2b9d1,1.75));
async function atlas(src){
 const im=new Image();im.src=src;await im.decode();
 return [0,1,2,3].map(i=>{let c=document.createElement('canvas');c.width=c.height=512;let w=im.width/2,h=im.height/2;c.getContext('2d').drawImage(im,i%2*w+3,(i>>1)*h+3,w-6,h-6,0,0,512,512);let m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;m.wrapS=m.wrapT=T.RepeatWrapping;m.anisotropy=8;return m})
}
if(typeof KADRO!=='undefined'&&KADRO.ready)await KADRO.ready;
if(typeof KadroYuz!=='undefined'&&KadroYuz.ready)await KadroYuz.ready();
const [[stone,grass,tile,plaster],leaves]=await Promise.all([atlas(B105_ATLAS),atlas(KORU)]);
const [timber,silk,mail,water]=await atlas(IPEK);const wellWater=water.clone();wellWater.repeat.set(1.2,1.2);wellWater.needsUpdate=true;water.repeat.set(28,18);
const geo={},mats={};
const memo=(key,fn)=>geo[key]??=fn();
function mat(col,map=null,metal=0,glow=0){
 if(col?.isMaterial)return col;let key=[col,map?.id,metal,glow].join('/');
 return mats[key]??=new T.MeshStandardMaterial({color:col,map,bumpMap:map&& !leaves.includes(map)&&map!==water?map:null,bumpScale:map===plaster?.019:metal?.004:.009,roughness:metal?.32:.88,metalness:metal,emissive:glow?col:0,emissiveIntensity:glow})
}
function group(g,x=0,y=0,z=0){const a=new T.Group();g.add(a);a.position.set(x,y,z);return a}
function mesh(g,geom,m,x,y,z,w=1,h=1,d=1){let a=new T.Mesh(geom,mat(m));a.position.set(x,y,z);a.scale.set(w,h,d);a.castShadow=a.receiveShadow=true;g.add(a);return a}
const box=(g,m,x,y,z,w,h,d)=>mesh(g,memo('b',()=>new T.BoxGeometry()),m,x,y,z,w,h,d);
const oval=(g,m,x,y,z,w,h,d)=>mesh(g,memo('s',()=>new T.SphereGeometry(1,12,9)),m,x,y,z,w,h,d);
const cyl=(g,m,x,y,z,r,h,top=1,n=12)=>mesh(g,memo('c'+top+','+n,()=>new T.CylinderGeometry(top,1,1,n)),m,x,y,z,r,h,r);
const tor=(g,m,x,y,z,r,t)=>mesh(g,memo('t'+t,()=>new T.TorusGeometry(1,t,6,28)),m,x,y,z,r,r,r);
function bar(g,m,a,b,r,top=1){let u=new T.Vector3(...a),v=new T.Vector3(...b),p=u.clone().lerp(v,.5),l=cyl(g,m,p.x,p.y,p.z,r,u.distanceTo(v),top,8);l.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.sub(u).normalize());return l}
const brass=mat('#f6bb57',null,.42,.12),metal=mat('#9aacba',null,.47),ink='#252333',wood=mat('#d8bfa9',timber),dark=mat('#916d57',timber),wall=mat('#fff6dc',plaster),pave=mat('#ccc6b5',stone),roof=mat('#cc9265',tile);
function batch(root){
 root.updateWorldMatrix(true,true);const by=new Map(),inv=root.matrixWorld.clone().invert();
 root.traverse(a=>{if(a.isMesh){let k=a.material.uuid;if(!by.has(k))by.set(k,[]);by.get(k).push(a)}});
 root.clear();
 for(const set of by.values()){
 let pos=[],norm=[],uv=[],ix=[],o=0;
 for(const a of set){const g=a.geometry,mt=inv.clone().multiply(a.matrixWorld),n=new T.Matrix3().getNormalMatrix(mt),at=g.attributes;
 for(let j=0;j<at.position.count;j++){v.fromBufferAttribute(at.position,j).applyMatrix4(mt);pos.push(v.x,v.y,v.z);v.fromBufferAttribute(at.normal,j).applyMatrix3(n).normalize();norm.push(v.x,v.y,v.z);uv.push(at.uv.getX(j),at.uv.getY(j))}
 if(g.index)for(let j of g.index.array)ix.push(j+o);else for(let j=0;j<at.position.count;j++)ix.push(j+o);o+=at.position.count}
 let g=new T.BufferGeometry();for(let [k,data,size] of [['position',pos,3],['normal',norm,3],['uv',uv,2]])g.setAttribute(k,new T.Float32BufferAttribute(data,size));g.setIndex(ix);g.userData.own=true;mesh(root,g,set[0].material,0,0,0)
 }
}
function dispose(a){a.traverse(n=>{if(n.geometry?.userData.own)n.geometry.dispose();if(n.material?.userData.year)n.material.map.dispose();if(n.material?.userData.own)n.material.dispose();if(n.isInstancedMesh)n.dispose()});a.removeFromParent()}
let Z=-1,env,ground,sea,grove=[],houses=[],actors=new Map(),yaw=.19,pitch=.52,range=11.5,clock=0,particles=[],state,targets=[],seed;
const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
const coast=()=>Z<5;
let quality=Number(localStorage.getItem('marmaraQuality')??(matchMedia('(pointer:coarse)').matches&&Math.min(window.screen.width,window.screen.height)<900?0:1)),darkness=localStorage.getItem('marmaraNight')==='1',isArena=false,sky,windDust,beacons=[],moon,well,firefly;
function setQuality(q){
 quality=q;localStorage.setItem('marmaraQuality',String(q));render.setPixelRatio(Math.min(Math.sqrt([1200000,2304000,4900000][q]/(innerWidth*innerHeight)),[.84,1.4,2][q],devicePixelRatio*(q===2?1.27:1)));render.shadowMap.enabled=q>0;
 sun.shadow.mapSize.setScalar(q===2?3072:1536);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}
 resize()
}
setQuality(quality);
const hemi=scene.children.find(o=>o.isHemisphereLight);
const fillLight=new T.DirectionalLight(0x95dafa,.65);fillLight.position.set(10,9,-12);scene.add(fillLight);
const nearLight=new T.PointLight(0xffbc67,0,9);scene.add(nearLight);
function lighting(){
 const n=darkness||isArena;sun.color.setHex(n?0x8aadff:0xffd9a2);sun.intensity=n?1.36:3.45;
 hemi.color.setHex(n?0x849ae1:0xfff2e2);hemi.groundColor.setHex(n?0x957c9d:0xb1bfcb);hemi.intensity=n?1.09:1.31;
 fillLight.intensity=n?.65:.72;nearLight.intensity=n?12:0;
 if(sky){sky.material.uniforms.night.value=Number(n);scene.fog.color.set(n?0x202f50:scene.background)}
 if(sea)sea.material.color.setHex(n?0x385c82:0xb9e5f3)
}
function night(){darkness=!darkness;localStorage.setItem('marmaraNight',darkness?'1':'0');lighting()}
function atmosphere(){
 const shade=new T.ShaderMaterial({
  uniforms:{night:{value:0},time:{value:0},haze:{value:scene.background}},
  side:T.BackSide,depthWrite:false,
  vertexShader:'varying vec3 dir; void main(){dir=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 dir;uniform float time,night;uniform vec3 haze;
  float hash(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5453);}
  float noise(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
  void main(){
   vec3 d=normalize(dir);float h=max(0.,d.y),a=smoothstep(0.,.64,h);
   vec3 c=mix(mix(haze,vec3(.084,.35,.62),a),mix(vec3(.014,.028,.082),vec3(.001,.006,.025),a),night);
   vec2 q=d.xz/(h+.075)*1.6+vec2(time*.015,0.);
   float f=noise(q)*.5+noise(q*2.04)*.26+noise(q*4.11)*.14+noise(q*8.3)*.08;
   c+=night*step(.997,hash(floor(d.xz*433.)))*smoothstep(.08,.28,h)*.9;
   float s=max(0.,dot(d,normalize(vec3(-.47,.33,-.78))));
   c+=mix(vec3(1.,.73,.38),vec3(.6,.8,1.),night)*(pow(s,25.)*.35+pow(s,411.)*.7+smoothstep(.9983,.999,s)*1.2);
   c=mix(c,mix(vec3(1.,.94,.88),vec3(.078,.099,.16),night),smoothstep(.45,.68,f)*smoothstep(.025,.175,h)*.76);
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
  }`
 });
 shade.userData.own=true;sky=mesh(env,memo('horizon',()=>new T.SphereGeometry(151,40,24)),shade,0,0,0);sky.castShadow=sky.receiveShadow=false;sky.renderOrder=-10;
 const g=new T.BufferGeometry(),p=[];
 for(let i=0;i<450;i++)p.push(rand()*50-25,rand()*8,rand()*50-25);
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.userData.own=true;
 const m=new T.PointsMaterial({map:mistMap,transparent:true,depthWrite:false,size:.112,opacity:.74,color:0xffdb8a,blending:T.AdditiveBlending});m.userData.own=true;
 windDust=new T.Points(g,m);env.add(windDust);lighting()
}
function towers(fix,i){
 beacons=[];
 Meydan.spots.forEach(([x,z],j)=>{
  const y=height(x,z),a=group(fix,x,y,z),tr=mat([0xf8bd58,0x72ecdf,0xffaf76][j],null,.21,.43);
  for(let k=0;k<3;k++)cyl(a,pave,0,-.26+.135*k,0,3.08-.21*k,.24,1,28);
  for(let k=0;k<16;k++){
   const t=k*TAU/16;box(a,brass,2.24*Math.sin(t),.144,2.24*Math.cos(t),.096,.035,.39).rotation.y=t
  }
  const arc=group(a,0,0,-2.05);arc.rotation.y=(j-1)*.43;
  if(j===0&&[0,1,4,7,8].includes(i)){
   cyl(arc,wall,0,3.37,-2,2.2,7.6,.64,24);cyl(arc,roof,0,8,-2,1.95,2.53,0,18);
   for(let k=0;k<3;k++)cyl(arc,wood,0,5.4+k*.81,-2,1.85-k*.09,.17,1,24);
   for(let k=0;k<10;k++){
    const t=k*TAU/10;box(arc,ink,1.56*Math.sin(t),5.98,1.56*Math.cos(t)-2,.47,.92,.1).rotation.y=t
   }
   if(!i||i===7){
    const blades=group(env,x,y+5.82,z-1.93);beacons.push(blades);
    for(let k=0;k<4;k++){const wing=group(blades);wing.rotation.z=k*PI/2;box(wing,wood,0,1.91,0,.13,4.4,.14);box(wing,mat(0xe5d3aa,plaster),.411,2.38,0,.71,3.3,.067);for(let b=0;b<6;b++)box(wing,dark,.37,1+b*.57,.053,.89,.048,.031)}
    batch(blades)
   }
  }else{
   for(let s of [-1,1]){
    cyl(arc,pave,s*2.42,2.23,0,.43,4.9,.83,14);
    for(let k of [0,4.5])box(arc,wall,s*2.42,k,0,1.12,.64,1.08);
    const banner=mat([0xa43923,0x286263,0x553467][j],silk);
    box(arc,banner,s*1.74,3.37,0,.72,2.34,.08);box(arc,brass,s*1.74,2.27,.049,.74,.092,.036)
   }
   for(let k=0;k<19;k++){
    let t=(k+.5)*PI/19;box(arc,pave,Math.cos(t)*2.399,4.6+Math.sin(t)*2.36,0,.63,.4,.93).rotation.z=t
   }
   box(arc,brass,0,6.99,.522,.59,.59,.12).rotation.z=PI/4
  }
  cyl(a,metal,0,.36,0,.43,.55,.74);cyl(a,tr,0,1.08,0,.21,.96,.32,6);
  const halo=tor(a,tr,0,1.6,0,.43,.072);halo.rotation.y=j;
  oval(a,tr,0,1.6,0,.142,.23,.142);
  for(let k=-4;k<5;k++)if(k)box(a,pave,k,.031,3+Math.sin(k),.91,.085,1.28)
 });
}
let tx=0,tz=0;
const fields=new Map();
function stream(x,z){
 if(isArena||!ground)return;
 const u=Math.round(x/70),w=Math.round(z/70);
 if(tx===u&&tz===w&&fields.size)return;
 tx=u;tz=w;
 const a=ground.geometry.attributes.position,c=ground.geometry.attributes.color;
 for(let k=0;k<a.count;k++){
  const X=(k%237-118)*1.25+70*u,Z0=(Math.floor(k/237)-118)*1.25+70*w;
  a.setXYZ(k,X,height(X,Z0),Z0);
  const radius=Math.hypot(X,Z0),f=Math.sin(X*.6)*.22+Math.sin(Z0*.63)*.18;
  const road=Math.min(Math.abs(X-140*Math.round(X/140)+Math.sin(Z0*.075)*1.5),Math.abs(Z0-140*Math.round(Z0/140)+Math.sin(X*.06)*1.3));
  const junction=Math.min(Math.abs(X+Z0*.52),Math.abs(X-Z0*.58));
  const path=Math.min(road,radius<85?junction:99);
  ground.geometry.attributes.uv.setXY(k,X/3.45,Z0/3.45);c.setXYZ(k,clamp((([0,1,4].includes(Z)?7.5:4)-radius+f)*1.3+.4,0,1),Math.max(clamp((2.2+f-path)*1.2,0,1),coast()?clamp((Z0-7)*.4,0,1):0),.94+f*.25)
 }
 ground.geometry.attributes.uv.needsUpdate=a.needsUpdate=c.needsUpdate=true;ground.geometry.computeVertexNormals();ground.geometry.computeBoundingSphere();
 if(sea)sea.position.x=u*70;
 if(ridge)ridge.position.set(u*70,height(x,z),w*70);
 for(const [key,g] of fields)if(Math.abs(g.userData.u-u)>1||Math.abs(g.userData.w-w)>1){dispose(g);fields.delete(key)}
 for(let i=u-1;i<=u+1;i++)for(let j=w-1;j<=Math.min(0,w+1);j++){
  const key=i+'/'+j;if(fields.has(key))continue;
  const cell=group(env);cell.userData={u:i,w:j};fields.set(key,cell);
  if(!i&&!j)continue;
  seed=((i+19)*6971+(j+32)*953+Z*21377)>>>0;
  const stoneMat=mat(Z===9?0xa6b2be:Z===5?0xd6ac78:0x938b7c,stone);
  for(let n=0;n<60;n++){
   const X=i*70+rand()*68-34,Y=j*70+rand()*68-34,h=height(X,Y);
   if(Y>8||Math.hypot(X,Y)<65||Math.abs(X%140)<4||Math.abs(Y%140)<4)continue;
   const r=rand()**3*3+.28;
   mesh(cell,memo('crag',()=>new T.DodecahedronGeometry(1,0)),stoneMat,X,h-.21*r,Y,r,r*(.47+rand()),r*.78).rotation.set(rand(),rand()*6,rand());
   if(n<34&&Z!==5){
    const f=4+rand()*6,t=leaves[Z===9||Z===7?2:Z===4?3:n%2];
    const m=mat(0xf4f1df,t);m.alphaTest=.52;m.side=T.DoubleSide;
    for(let d=0;d<2;d++)mesh(cell,memo('plane',()=>new T.PlaneGeometry()),m,X,h+f*.46,Y,f,f,1).rotation.y=d*PI*.5+X
   }
  }
  if(!(i%2)&&!(j%2)){
   const X=i*70,Y=j*70;
   for(let side of [-1,1]){
    const h=height(X+side*4,Y);
    for(let k=0;k<6;k++)box(cell,stoneMat,X+side*4,h+.47+k*.93,Y,1.42,.91,1.63).rotation.y=.025*Math.sin(k);
    box(cell,brass,X+side*4,h+5.6,Y,1.78,.16,2);
    cyl(cell,dark,X+side*4,h+6.75,Y,.07,2.45);
    box(cell,mat(side<0?0x6b1424:0x104b63,silk),X+side*4,h+4.52,Y+.89,.8,3.28,.08);
    box(cell,brass,X+side*4,h+4.6,Y+.941,.44,.44,.05).rotation.z=PI/4;
    cyl(cell,mat(0xffaa42,null,0,2),X+side*4,h+6,Y,.26,.59,.6)
   }
   for(let k=0;k<19;k++){const b=(k+.5)*PI/19,X0=4*Math.cos(b);box(cell,stoneMat,X+X0,height(X,Y)+5.6+3.95*Math.sin(b),Y,.667,1.18,1.52).rotation.z=b-PI/2}
  }
  batch(cell)
 }
}
let ridge;
function dramaticPit(g){
 const coal=mat(0x354455,stone,.22),hot=mat(0xff982f,null,.14,2.1);
 const disk=mesh(g,memo('disk',()=>new T.CircleGeometry(9.69,96)),mat(0x56596b,stone,.23),0,-.012,0);
 disk.rotation.x=-PI/2;
 for(const r of [2.48,8.27,9.42])tor(g,hot,0,.02,0,r,.0036).rotation.x=PI/2;
 for(let j=0;j<12;j++){
  const a=group(g);a.rotation.y=TAU*j/12;
  for(let k=0;k<12;k++){
   const b=PI*(k+.5)/12;
   box(a,coal,4.1*Math.cos(b),6.7+4.8*Math.sin(b),-15,1.19,1.06,1.6).rotation.z=b-PI/2
  }
  for(let k=0;k<8;k++)box(a,coal,4.1,k*.89+.45,-15,1.43,.87,1.7);
  for(let k=0;k<5;k++)box(a,hot,2.82-k*.13,5.85,-14.7,.038,6.7-k*.33,.06);
  const e=group(a);e.rotation.y=PI/12;
  for(let k=0;k<13;k++)tor(e,brass,0,10+.57*k,-15,.39,.155).rotation.y=k%2*PI/2;
  box(e,mat(j%2?0xab3129:0x176173,silk),0,10,-14,1.72,4.8,.06);box(e,hot,0,9.36,-13.9,.65,.65,.04).rotation.z=PI/4;
 }
 for(const k of [-1,1]){
  const flame=new T.PointLight(k===1?0xff632c:0x45bfff,84,15);flame.position.set(k*6,3.45,-3);env.add(flame)
 }
}


function pit(){
 const g=group(env);beacons=[];
 for(let k=0;k<5;k++)cyl(g,k===4?mat(0xffefdc,stone):pave,0,-.7+k*.14,0,11-k*.32,.23,1,84);
 for(const radius of [2.4,2.51,8.45,8.62,9.16])tor(g,brass,0,.017,0,radius,.005).rotation.x=-PI/2;
 for(let j=0;j<32;j++){
  const e=group(g),col=mat(j<16?0x1c7085:0x9d2e21,silk);e.rotation.y=j*TAU/32;
  box(e,brass,0,.014,7.82,.24,.022,.24).rotation.y=PI/4;
  for(let n=0;n<5;n++)box(e,pave,0,.18+.54*n,10.4+n*.84,2.09+n*.165,.59,.98);
  if(j%2===0){
   cyl(e,wall,0,4.69,13.5,.5,5.68,.84,14);box(e,pave,0,7.46,13.5,1.33,.55,1.33);
   box(e,col,0,5.58,12.93,1.19,3.2,.05);box(e,brass,0,5.58,12.84,.51,.51,.094).rotation.z=PI/4;
   cyl(e,brass,0,7.98,13.5,.23,.74,.03)
  }
 }
 dramaticPit(g);batch(g);atmosphere();lighting();scene.fog.density=.037;scene.fog.color.setHex(0x583343)
}
function weather(pos){
 if(festivalSnow){
  for(const mat of garlands){mat.uniforms.t.value=clock;mat.uniforms.size.value=innerHeight*render.getPixelRatio()*(darkness?.285:.113)}
  const buf=festivalSnow.geometry.attributes.position;for(let k=0;k<buf.count;k++){let y=buf.getY(k)-.021;if(y<0)y+=19;buf.setY(k,y)}
  buf.needsUpdate=true;festivalSnow.position.x=Math.sin(clock*.63)*1.14;
  for(const m of marketLights)m.visible=darkness
 }
 sky.position.copy(cam.position);sky.material.uniforms.time.value=clock;
 windDust.position.set(pos.x+Math.cos(clock*.23)*6,pos.y-.9+Math.sin(clock*.65),pos.z);windDust.rotation.y=clock*.028;
 windDust.visible=quality!==0;
 for(const b of beacons)b.rotation.z=clock*.44;
 nearLight.position.set(pos.x,pos.y+2.5,pos.z+1.6)
}

function height(x,z){
 if(isArena)return 0;
 let r=Math.hypot(x,z),t=clamp((r-10)/10,0,1),h=t*(Math.sin(x*.29+z*.22)*.43+Math.cos(x*.21-z*.18)*.5+.024*Math.min(84,-z));
 if(Z===5)h*=1.8;
 h+=clamp((r-30)/36,0,1)*(Math.sin(x*.165+Z)*.81+Math.cos(z*.193)*.78);
 if(r>90)h+=clamp((r-90)/58,0,1)*(Math.cos(x*.057+Z)*1.82+Math.sin(z*.041)*1.63+1.44*Math.sin(x*.036+z*.074));
 if(coast()&&z>9)h=h*.25-Math.min(5,(z-9)*.38);
 return h
}
function terrain(){
 const g=new T.PlaneGeometry(184,184,236,236);g.rotateX(-PI/2);g.translate(0,0,-29);let a=g.attributes.position,colors=[];
 for(let j=0;j<a.count;j++){
 let x=a.getX(j),z=a.getZ(j),y=height(x,z);a.setY(j,y);
 let f=Math.sin(x*.6)*.22+Math.sin(z*.63)*.18+rand()*.3,
 path=Math.min(Math.abs(x+Math.sin(z*.34)*1.5),Math.abs(z+1+Math.sin(x*.34)),Math.abs(x+z*.52),Math.abs(x-z*.58));
 const plaza=Z<2||Z===4?7.2:3.7;
 const routes=Math.min(...Meydan.spots.map(([a,b])=>{let k=clamp((a*x+b*z)/(a*a+b*b),0,1);return Math.hypot(x-a*k,z-b*k)}));
 colors.push(clamp((plaza-Math.hypot(x,z)+f)*2+.45,0,1),Math.max(clamp((1.45+f-Math.min(path,routes))*1.65,0,1),coast()?clamp((z-7)*.4,0,1):0),.86+f*.21+rand()*.09)
 }
 g.computeVertexNormals();g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.userData.own=true;
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.83,bumpMap:stone,bumpScale:.035});m.userData.own=true;
 m.onBeforeCompile=s=>{
 Object.assign(s.uniforms,{t1:{value:grass},t2:{value:stone},t3:{value:plaster},sand:{value:Z===5?1:Z===9?.7:Z===6?.37:0}});
 s.vertexShader='varying vec2 worldXZ;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nworldXZ=position.xz;');
 s.fragmentShader='varying vec2 worldXZ;uniform sampler2D t1,t2,t3;uniform float sand;\n'+s.fragmentShader.replace('#include <color_fragment>',`
 vec2 pt=worldXZ;vec3 a=texture2D(t1,pt/4.6).rgb;
 vec3 b=texture2D(t2,pt/3.45).rgb;
 vec3 dust=texture2D(t3,pt/4.).rgb*vec3(.71,.61,.45);
 float trail=smoothstep(.08,.96,vColor.g+.56*(a.r-.3));
 vec3 meadow=mix(a*vec3(.82,1.09,.97),dust*vec3(1.25,1.05,.78),sand);
 float shade=.86+.10*sin(pt.x*.615+sin(pt.y*.375))+.04*sin(pt.y*.85);
 vec3 fine=texture2D(t1,pt/1.32).rgb;
 meadow*=vec3(shade)+.25*(fine-.27);
 diffuseColor.rgb=mix(mix(meadow,dust*.85+b*.12,trail),b,vColor.r)*vColor.b;
 `)
 };
 ground=mesh(env,g,m,0,0,0);ground.castShadow=false;
 if(coast()){
 const w=new T.PlaneGeometry(320,140,100,72);w.rotateX(-PI/2);w.userData.own=true;
 const wm=new T.MeshPhongMaterial({map:water,color:0xc4edf2,specular:0xc2f9ff,shininess:44,transparent:true,opacity:.85});wm.userData.own=true;
 sea=mesh(env,w,wm,0,-.96,72);sea.castShadow=false
 }else sea=null;
 const mountains=new T.PlaneGeometry(320,320,130,130);mountains.rotateX(-PI/2);let l=mountains.attributes.position;
 for(let j=0;j<l.count;j++){let x=l.getX(j),z=l.getZ(j),r=Math.hypot(x,z);let k=(Math.sin(x*.09)*5+Math.cos(z*.21)*3+Math.cos(x*.18-z*.16)*3+rand()*3);
 l.setY(j,clamp((r-(z>0&&coast()?91:98))/30,0,1)*(19+k+6*Math.cos(x*.05+z*.041))-5)}
 mountains.computeVertexNormals();mountains.userData.own=true;ridge=mesh(env,mountains,'#73877a',0,0,0);ridge.castShadow=false
}
function tree(x,z,i,s){
 let y=height(x,z);if(y<-.7&&z<30)return;
 const a=group(env,x,z>=30?.05:y-.14,z),m=mat('#ffffff',leaves[i]);m.side=T.DoubleSide;m.alphaTest=.43;m.emissiveMap=leaves[i];m.emissive.setRGB(.29,.29,.29);
 mesh(a,memo('plane',()=>new T.PlaneGeometry()),m,0,s*.49,0,s,s,1).receiveShadow=false;grove.push(a)
}
function house(g,x,z,angle,paint){
 const h=group(g,x,height(x,z)-.25,z);h.rotation.y=angle;
 box(h,pave,0,.32,0,5.2,.84,4.5);box(h,wall,0,1.67,0,5.1,2.3,4.4);box(h,mat(paint,plaster),0,3.81,.24,5.62,2.38,4.98);
 for(let j of [-1,1]){
 box(h,roof,j*1.55,5.57,.2,3.45,.16,5.66).rotation.z=-j*.37;
 box(h,dark,j*3.13,4.95,.2,.16,.22,5.72);
 box(h,dark,j*2.72,3.75,2.75,.16,2.48,.15);
 box(h,wood,j*2.42,1.68,2.22,.17,2.42,.14);
 for(let k of [0,1,2])bar(h,wood,[j*(.9+k*.72),2.03,2.17],[j*(.9+k*.72),2.7,2.75],.095)
 }
 for(let k=0;k<16;k++)box(h,wall,0,5+k*.07,.24,5.62-k*.346,.072,4.97);
 box(h,wall,1.35,5.98,-.9,.58,1.7,.53);box(h,wood,1.35,6.83,-.9,.7,.14,.67);
 for(let y of [2.61,2.81,4.95])box(h,dark,0,y,.23,5.83,.115,5.19);
 for(let j of [-1,0,1]){let u=j*1.69;
 box(h,dark,u,3.85,2.77,1.06,1.57,.12);
 for(let k of [-1,1]){
 box(h,wood,u+k*.64,3.85,2.85,.24,1.45,.12);
 for(let q=0;q<3;q++)box(h,q===0?'#37424b':'#6e8080',u+k*.22,3.4+q*.46,2.85,.36,.39,.03)
 }
 box(h,wood,u,3.02,2.87,1.32,.12,.35);
 for(let j=0;j<6;j++)oval(h,j%2?'#bf4253':'#47752e',u+rand()-.5,3.14,3,.13,.14,.14)
 }
 box(h,dark,0,1.32,2.2,1.44,2.42,.2);for(let j=-2;j<=2;j++)box(h,wood,j*.24,1.28,2.33,.22,2.28,.1);
 for(let j of [-1,1]){box(h,dark,j*1.68,1.55,2.22,.81,1.13,.14);box(h,'#b48754',j*1.68,1.56,2.31,.64,.98,.08);box(h,dark,j*1.68,1.56,2.37,.07,1,.07)}
 batch(h);houses.push(h)
}
function stall(g,x,z,col){
 const a=group(env,x,0,z);houses.push(a);
 for(const j of [-1,1]){cyl(a,wood,j*1.65,1.36,0,.076,2.82);box(a,wood,j*1.6,.42,.74,.12,.84,.96)}
 for(let k=-5;k<=5;k++){const c=k%2?col:'#ead4a1';box(a,c,k*.34,2.66,.4,.342,.065,2.1).rotation.x=.23;box(a,c,k*.34,2.31,1.4,.34,.25,.04)}
 box(a,wood,0,.86,.75,3.62,.15,1.1);
 for(let k=0;k<30;k++)oval(a,k%3===0?'#ca4431':'#e7ab38',rand()*3-1.5,.99+rand()*.07,rand()*.65+.4,.13,.12,.12);batch(a)
}
function boat(g,x,z,s){
 const a=group(g,x,-.86,z);a.scale.setScalar(s);a.rotation.y=1.22+rand()*.49;
 cyl(a,wood,0,.22,0,.76,.88,1.55,12).scale.x=2.9;box(a,dark,0,.66,0,6,.14,1.66);cyl(a,wood,0,3.1,0,.117,6.8,.55);
 const sail=mesh(a,memo('sail',()=>{const g=new T.PlaneGeometry(3.5,4.6,10,10),p=g.attributes.position;for(let j=0;j<p.count;j++){let t=(p.getY(j)+2.3)/4.6;p.setX(j,p.getX(j)*(1-t)-1.7*(1-t));p.setZ(j,Math.sin(t*PI)*.62)}g.computeVertexNormals();return g}),mat('#ffedbf',plaster),0,3.5,0);sail.material.side=T.DoubleSide;
 bar(a,wood,[-3.45,1,0],[0,5.9,0],.046);box(a,'#922d26',.53,6.26,0,1,.45,.07)
}
// The winter market is built in world space. All strings and ornaments share a handful of draw calls.
let marketLights=[],garlands=[],festivalSnow,seasonal=false;
function fair(){
 const z0=-2.6,base=group(env,0,0,z0),hard=group(base),bulbs=[],pine=group(hard);
 const red=mat(0xbd1024,null,.17,.17),ribbon=mat(0xf52326,null,.13,.28),bronze=mat(0xfdac36,null,.45,.38),frost=mat(0xfff1d9,null,.12,.29);
 const wire=mat(0x302514),spark=new T.MeshBasicMaterial({color:0xffed9d}),tin=mat(0x173629,null,.21);
 const goldLED=(x,y,z,k=1)=>bulbs.push([x,y,z,k]);
 function star(g,x,y,z,r,spin=0){
  const a=group(g,x,y,z);a.rotation.y=spin;
  for(let i=0;i<10;i++){
   const p=k=>[Math.sin(k*PI/5)*r*(k%2?.46:1),Math.cos(k*PI/5)*r*(k%2?.46:1),0];
   bar(a,spark,p(i),p(i+1),r*.083)
  }
 }
 function hut(x,z,angle){
  const g=group(env,x,0,z+z0);g.rotation.y=angle;
  box(g,dark,0,1.25,-.93,3.8,2.48,.17);
  for(let k=0;k<16;k++)box(g,wood,k*.23-1.74,1.17,-.814,.213,2.18,.075);
  for(let sign of [-1,1]){
   for(let k of [-1,1])box(g,wood,sign*1.8,1.28,k*.94,.131,2.58,.135);
   box(g,dark,sign*1.79,1,0,.12,2,1.77);
   box(g,wood,sign*1.03,2.99,0,2.41,.165,2.82).rotation.z=-sign*.485;
   box(g,tin,sign*1.03,3.097,0,2.47,.078,2.87).rotation.z=-sign*.485;
   for(let j=0;j<14;j++){
    const x1=sign*j*.157;
    oval(g,spark,x1,3.47-.524*Math.abs(x1),1.46,.04,.045,.04);
    goldLED(x+x1*Math.cos(angle)+1.46*Math.sin(angle),3.47-.524*Math.abs(x1),z+1.46*Math.cos(angle)-x1*Math.sin(angle),1.6)
   }
  }
  for(let i=0;i<8;i++)box(g,wood,0,2.42+i*.133,1.18,3.82-i*.454,.126,.08);
  box(g,wood,0,.54,1,3.8,1.08,.73);box(g,red,0,1.12,1,3.84,.065,.85);box(g,red,0,.868,1.41,3.8,.46,.046);
  for(let i=0;i<9;i++){
   let x=i*.39-1.56,h=.18+rand()*.24;
   cyl(g,[frost,red,bronze,tin][i%4],x,1.15+h*.5,1.12,.1,h,.85,9);cyl(g,bronze,x,1.15+h,1.12,.108,.054);
   bar(g,wire,[x,2.51,1],[x,2.14+h*.5,1],.008);oval(g,i%2?ribbon:bronze,x,2.07+h*.5,1,.075,.097,.075)
  }
  star(g,0,2.895,1.32,.304);
  for(let j=-2;j<=2;j++)oval(g,spark,j*.72,2.29,.49,.049,.085,.049);
  batch(g);houses.push(g);
  const light=new T.PointLight(0xffa84f,9,5);light.position.set(x+1.53*Math.sin(angle),2.18,z+z0+1.74*Math.cos(angle));env.add(light);marketLights.push(light)
 }
 for(let s of [-1,1]){
  hut(7.63*s,1.08,-s*1.21);hut(8.4*s,6.25,-s*1.31);
  for(let k=0;k<3;k++)house(env,s*(14+k*1.9),-10+8*k,-s*1.45,['#a3c4c1','#eac99c','#cb977a'][k])
 }
 for(const s of [-1,1])house(env,s*5,-14.6,0,s<0?'#b5c8b3':'#edb789');
 box(hard,mat(0xee3b32,silk,0,.125),0,.045,7.52,2.37,.045,9.28);
 for(let s of [-1,1])for(let k=0;k<2;k++)box(hard,bronze,s*(1.03+k*.063),.072,7.52,.024,.01,9.28);
 for(let k=0;k<4;k++){
  const wall=group(hard);wall.rotation.y=k*PI/2;
  for(let j=-12;j<=12;j++){const h=j%6?.882:1.036;
   box(wall,red,j*.205,h/2,2.49,.155,h,.083);
   cyl(wall,ribbon,j*.205,h+.028,2.49,.102,.112,.016,4)
  }
  for(const y of [.24,.71])box(wall,red,0,y,2.445,5.07,.077,.073)
 }
 const cv=document.createElement('canvas');cv.width=768;cv.height=196;
 const ctx=cv.getContext('2d');ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 201px Georgia';ctx.lineWidth=8;ctx.strokeStyle='#ffcd4e';ctx.shadowColor='#ff8b07';ctx.shadowBlur=22;
 for(let i=0;i<5;i++)ctx.strokeText('2027',384,107);
 ctx.shadowBlur=0;ctx.strokeStyle='#fffbc6';ctx.lineWidth=3;ctx.strokeText('2027',384,107);
 const yMap=new T.CanvasTexture(cv);yMap.colorSpace=T.SRGBColorSpace;
 const yMat=new T.MeshBasicMaterial({map:yMap,transparent:true,depthWrite:false});yMat.userData.own=true;yMat.userData.year=true;
 mesh(base,memo('year',()=>new T.PlaneGeometry()),yMat,0,.65,2.593,4.33,1.086,1);
 const green=[0x163e2b,0x276237,0x123d2b,0x28533b].map(c=>mat(new T.Color(c).multiplyScalar(2.4).getHex(),grass,0,.07));
 cyl(pine,dark,0,2,0,.24,4);
 function firRadius(y){return 2.237*(8.26-y)/7.49+.037}
 for(let tier=0;tier<21;tier++){
  const h=.697+tier*.354,r=firRadius(h);
  cyl(pine,green[tier%4],0,h+.446,0,r,.994,.51,28);
  for(let j=0;j<44;j++){
   const a=TAU*(j/44+tier*.265),len=r*(.93+rand()*.085),w=.063+.18*r;
   const tip=[Math.sin(a)*len,h-rand()*.178,Math.cos(a)*len];
   const stem=[tip[0]*.65,h+.52,tip[2]*.65];
   bar(pine,green[(tier+j)%4],stem,tip,w*.54,.066)
  }
 }
 for(let i=0;i<224;i++){
  const a=i*2.4,y=1.03+rand()*6.92,r=firRadius(y)+.026,x=r*Math.sin(a),z=r*Math.cos(a);
  const ornament=group(pine,x,y,z);ornament.rotation.y=a;
  const R=.052+rand()*.081;
  if(i%13===0)star(ornament,0,0,.068,.231);
  else if(i%11===0){
   const candy=cyl(ornament,frost,0,0,0,.164,.053,1,16);candy.rotation.x=PI/2;
   for(let k=0;k<6;k++){const a=TAU*k/6;bar(ornament,ribbon,[0,0,.028],[.147*Math.cos(a),.147*Math.sin(a),.028],.009,4)}
  }else oval(ornament,[ribbon,bronze,frost,bronze][i%4],0,0,0,R,R,R);
 }
 let prev;
 for(let j=0;j<=330;j++){
  const y=.885+j*.0217,r=firRadius(y)+.1,t=j*.132,a=[Math.sin(t)*r,y,Math.cos(t)*r];
  if(prev)bar(pine,ribbon,prev,a,.041);prev=a;
  if(j%2===0)oval(pine,red,...a,.066,.066,.066)
 }
 for(let i=0;i<720;i++){const t=i*2.3999,y=.85+rand()*7.36,r=firRadius(y)+.127;goldLED(Math.sin(t)*r,y,Math.cos(t)*r,.84+rand()*.6)}
 for(let j=0;j<10;j++){
  let a=j*2.4,y=1.23+(j%4)*.92,r=firRadius(y)+.162;
  const hook=group(pine,r*Math.sin(a),y,r*Math.cos(a));hook.rotation.y=a;hook.rotation.z=.32;
  for(let k=0;k<13;k++)cyl(hook,k%2?ribbon:frost,0,k*.062,0,.052,.069);
  for(let k=0;k<9;k++){const p=t=>[.151*(1-Math.cos(t*PI/9)),.767+.151*Math.sin(t*PI/9),0];bar(hook,k%2?ribbon:frost,p(k),p(k+1),.052)}
 }
 star(pine,0,8.46,0,.532);star(pine,0,8.46,0,.5,PI/2);
 for(let sign of [-1,1]){oval(pine,ribbon,sign*.206,7.88,.23,.243,.151,.083).rotation.z=sign*.42;box(pine,red,.155*sign,7.626,.22,.124,.55,.024).rotation.z=sign*.34}
 for(let j=0;j<21;j++){
  const x=4.04*(rand()-.5),z=j%2?1.64+rand()*.56:-1.59,h=.38+rand()*.812,w=.443+rand()*.502;
  box(hard,[bronze,red,tin,0x223d81][j%4],x,h/2,z,w,h,w);
  box(hard,frost,x,h/2,z,.065,h+.026,w+.026);box(hard,bronze,x,h/2,z,w+.025,h+.03,.067)
 }
 // Suspended lights with a catenary-like sag. Geometry is static, glints move independently.
 for(let arm=0;arm<18;arm++){
  let a=arm*TAU/18,old;
  for(let j=0;j<=58;j++){
   let t=j/58,r=.13+15.8*t,point=[Math.sin(a)*r,8.09-2.14*t-1.83*Math.sin(PI*t),Math.cos(a)*r];
   if(old)bar(hard,wire,old,point,.009);old=point;goldLED(...point,1.15);
   if(j%2===0)goldLED(point[0]+.041,point[1]-.143*rand(),point[2]+.043,.72)
  }
 }
 for(let s of [-1,1])for(let j=0;j<3;j++){
  const x=s*(5.54+rand()*1.5),z=-6.3+j*6.42;
  function branch(p,q,r,k){
   bar(hard,dark,p,q,r,.64);
   if(k<1)return;
   for(let n=0;n<3;n++){
    const t=rand()*TAU,l=k*.635;
    let end=[q[0]+l*Math.cos(t),q[1]+l*(.44+rand()),q[2]+l*Math.sin(t)];
    branch(q,end,r*.57,k-1)
   }
  }
  branch([x,0,z],[x,4.34,z],.304,4);
  for(let a=0;a<92;a++)goldLED(x+.29*Math.sin(a*.41),a*.047,z+.29*Math.cos(a*.41),.84)
 }
 for(let s of [-1,1])for(let k=0;k<2;k++){
  const x=s*(3.86+k*.78),z=2.94+k*3.11;
  cyl(hard,red,x,.614,z,.41,1.22,.58,18);cyl(hard,ribbon,x,1.2,z,.541,.054,1,18);
  cyl(hard,tin,x,1.39,z,.085,.34);goldLED(x,1.61,z,2)
 }
 batch(hard);const led=new T.BufferGeometry(),pos=[],scales=[];
 for(let [x,y,z,s] of bulbs){pos.push(x,y,z);scales.push(s)}
 led.setAttribute('position',new T.Float32BufferAttribute(pos,3));led.setAttribute('power',new T.Float32BufferAttribute(scales,1));led.userData.own=true;
 const material=new T.ShaderMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false,uniforms:{t:{value:0},size:{value:1}},
 vertexShader:`attribute float power;uniform float t,size;varying float lum;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);lum=.83+.17*sin(position.x*13.+position.y*7.+t*2.6);gl_PointSize=clamp(size*power*lum/max(1.,-p.z),2.,56.);gl_Position=projectionMatrix*p;}`,
 fragmentShader:`varying float lum;void main(){float r=length(gl_PointCoord-.5)*2.;float a=exp(-r*r*7.);gl_FragColor=vec4(vec3(1.,.6,.18)*a*.52+vec3(1.,.94,.73)*smoothstep(.255,.04,r),lum);}`});
 material.userData.own=true;const pts=new T.Points(led,material);base.add(pts);garlands.push(material);
 const light=new T.PointLight(0xffb040,26,9);light.position.set(0,3.05,3.457);base.add(light);marketLights.push(light);
 const flakes=new T.BufferGeometry();const pp=[];for(let i=0;i<1300;i++)pp.push(rand()*38-19,rand()*19,rand()*32-16);
 flakes.setAttribute('position',new T.Float32BufferAttribute(pp,3));flakes.userData.own=true;
 const sm=new T.PointsMaterial({map:mistMap,color:0xebf6ff,transparent:true,depthWrite:false,opacity:.84,size:.087});sm.userData.own=true;
 festivalSnow=new T.Points(flakes,sm);base.add(festivalSnow)
}

function build(i){
 fields.clear();ridge=null;garlands=[];marketLights=[];festivalSnow=null;
 if(seasonal){darkness=localStorage.getItem('marmaraNight')==='1';seasonal=false}
 if(i===4&&!isArena){darkness=true;seasonal=true}
 if(env)dispose(env);for(let b of bursts)dispose(b.g);bursts.length=0;for(let p of particles)p.el.remove();particles=[];for(const a of actors.values())dispose(a.root);actors.clear();grove=[];houses=[];env=group(scene);Z=i;seed=2042+i;baseCam();yaw=i===1?PI+.42:.30;
 const mist=['#c0d7d9','#b0d7ed','#d3dcbb','#d8d4bc','#afdce6','#f3ce94','#efdfc2','#b0c8bc','#c3bbcd','#b4c4ee'][i];
 scene.background=new T.Color(mist);scene.fog=new T.FogExp2(mist,[.023,.018,.032,.027,.022,.022,.024,.038,.036,.026][i]);
 if(isArena){sea=null;range=10.5;pitch=.255;yaw=-.56;pit();return}
 terrain();const fix=group(env);atmosphere();towers(fix,i);
 if(i===4){fair();yaw=.286;pitch=.06;range=8.78}
 if([0,1].includes(i)){
 house(env,-10,-5,1.02,'#f6e0b0');house(env,9.7,-6,-.87,'#b5dad2');
 house(env,-14,3,1.62,'#ffcc9b');house(env,14,2,-1.5,'#faf0ce');
 if(i===0)house(env,1,-10,.07,'#ffedcf');
 stall(fix,-6.2,-1,'#b33429');stall(fix,6.6,-4,'#1a6a71');
 for(let k=0;k<16;k++){let j=k%2?1:-1,x=j*(7.2+rand()*1.8),z=rand()*6-2;
 cyl(fix,wood,x,.47,z,.41,.95);for(let y of [.17,.7])cyl(fix,dark,x,y,z,.418,.09)}
 for(let k=0;k<3;k++){let y=.13+k*.21;cyl(fix,pave,0,y,-1,1.78-k*.12,.23,1,24)}
 cyl(fix,mat(0x97d0ef,wellWater),0,.69,-1,1.46,.04,1,28);
 cyl(fix,pave,0,1.34,-1,.34,1.4,.72);cyl(fix,pave,0,1.93,-1,.35,.27,2.55,20);cyl(fix,brass,0,2.2,-1,.12,.36,0);
 for(let k=0;k<8;k++){let a=TAU*k/8;bar(fix,mat(0xbad7de,null,.22),[.82*Math.cos(a),2,-1+.82*Math.sin(a)],[Math.cos(a),.66,-1+Math.sin(a)],.022)}
 for(let j=-1;j<=1;j+=2){cyl(fix,wood,j*5.4,2.55,-5,.075,5.25)}
 for(let k=-10;k<=10;k++){let x=.53*k,y=4.05+x*x*.036+(i===1?2:0);
 box(fix,dark,x,y,-5,.6,.032,.034).rotation.z=x*.071;
 cyl(fix,k%2?'#ad3324':'#e1aa43',x,y-.31,-5,.022,.64,10,4).scale.z=.003}
 }
 if(coast()&&i!==3){
 for(let u of (i===1?[-11,-3,6,14]:[-5,7])){
 for(let k=0;k<21;k++)box(fix,wood,u,-.11,10+k*.57,2.5,.22,.55);
 for(let j of [-1,1])for(let k=0;k<5;k++)cyl(fix,dark,u+j*1.26,-.53,11+k*2.65,.12,2.12);
 if(i!==2)boat(fix,u+2.7,23.8,.89)
 }
 if(i===1||i===4){for(let k=0;k<8;k++)boat(fix,-32+rand()*65,28+rand()*16,.65+rand()*.86);
 const l=group(fix,7,-1,37);oval(l,'#898364',0,-1,0,9,2.5,6);
 cyl(l,wall,0,5,0,1.5,9,.6);cyl(l,dark,0,9.55,0,1.32,.3);cyl(l,brass,0,10.2,0,.75,1.4);cyl(l,roof,0,11.5,0,1.26,1.22,0);
 for(let k=-3;k<=3;k++)if(k)tree(7+k*1.8,37,0,5)
 }
 }
 if(i===2||i===3){
 for(let n=0;n<440;n++){let x=rand()*76-38,z=10+rand()*4;if(Math.abs(x)<5)continue;bar(fix,n%3?'#77803c':'#b49952',[x,-1,z],[x+rand()*.48,rand()*1.7,z],.044,.1)}
 }
 if(i===3||i===8){
 const br=group(fix,0,0,i===3?14:-10);
 for(let k=-1;k<2;k++){
 const x=k*6;
 for(let j=0;j<18;j++){const a=(j+.5)*PI/18;box(br,pave,x+Math.cos(a)*2.81,Math.sin(a)*2.81,0,.6,.54,2.5).rotation.z=a}
 box(br,pave,x,3.27,0,6,.55,2.6);
 for(let j of [-1,1])box(br,pave,x+j*2.86,.68,0,.68,3.94,2.55)
 }
 if(i===8){box(br,pave,1,4.44,0,12,1.9,2.8);box(br,pave,7,4,.1,2.8,9,3)}
 }
 if(i===6||i===9){
 for(let j of [-1,1])for(let k=0;k<9;k++){let x=j*6.6,z=7-k*4.9,h=k%3?5.72:2.15;
 cyl(fix,pave,x,.16,z,1,.4);cyl(fix,wall,x,h*.5,z,.62,h,.81,20);cyl(fix,pave,x,h,z,.85,.45,1,8);
 if(k%3===1)box(fix,wall,x,6.22,z-2.45,1.56,.76,6.4)}
 }
 if(i===9){
 let a=group(fix,0,0,-36);for(let k of [-1,1])cyl(a,pave,k*4,5,0,.86,10);
 box(a,wood,0,10,0,11,1,2);cyl(a,brass,0,7.2,0,2.44,4.86,.5,28);
 cyl(a,brass,0,4.98,0,3,.53,.82,28);oval(a,metal,0,4.46,0,.6,.62,.6)
 }
 if(i===5){for(let k=0;k<8;k++){let x=rand()*60-30,z=rand()*40-34;cyl(fix,mat('#ffdca7',plaster),x,height(x,z)+1,z,1,4+rand()*5,.2,6).rotation.z=rand()*.7}}
 for(let k=0;k<(i===7?328:185);k++){
 const x=rand()*130-65,z=rand()*93-82;
 if(Meydan.spots.some(([a,b])=>Math.hypot(x-a,z-b)<6)||(Math.abs(x)<8&&z>-32)||Math.hypot(x,z)<12||i===5||i===9||i===6&&k%3)continue;
 tree(x,z,i===4?3:i===7||i===8?2:k%4===0?1:0,4.3+rand()*5)
 }
 for(let k=0;k<470;k++){let x=rand()*108-54,z=rand()*82-72;if(Math.hypot(x,z)<10)continue;let r=.12+rand()*.5;mesh(fix,memo('rock',()=>new T.DodecahedronGeometry(1,0)),pave,x,height(x,z),z,r,r*.76,r*1.33).rotation.y=rand()*3}
 for(let j of [-1,1]){
 for(let i=0;i<3;i++){let x=4*j,z=5-i*5;
 cyl(fix,dark,x,1.33,z,.064,2.75);box(fix,wood,x+j*.24,2.66,z,.74,.08,.08);
 cyl(fix,mat('#ff9334',null,0,.82),x+j*.45,2.28,z,.18,.47,.93,8);cyl(fix,dark,x+j*.45,2.56,z,.23,.16,.34,8)}
 }
 batch(fix);
 // Meadow tufts and wildflowers, grouped by colour into one draw per type.
 if(i!==5&&i!==9){
 const blade=memo('blade',()=>new T.ConeGeometry(.032,1,3)),tmp=new T.Object3D();
 for(let k=0;k<3;k++){const a=new T.InstancedMesh(blade,mat(['#627a24','#9d9b31','#ecc87b'][k]),k===2?2500:11500);
 let n=0;for(let b=0;b<a.count;b+=7){let x=rand()*108-54,z=rand()*82-72;if(Math.hypot(x,z)<7.7||Math.abs(x)<2)continue;
 for(let j=0;j<7&&n<a.count;j++){let u=x+rand()*.41,w=z+rand()*.41,h=.15+rand()*.29;tmp.position.set(u,height(u,w)+h*.38,w);tmp.scale.set(1,h,1);tmp.rotation.z=rand()-.5;tmp.updateMatrix();a.setMatrixAt(n++,tmp.matrix)}}
 a.count=n;env.add(a)}
 }
}
function appearance(a){return JSON.stringify([a.c,a.dress,a.gear,a.charms,!!a.spouse,a.hero??-1])}
// Anatomical profiles use half width, half depth, and sagittal offset in world units.
// Reflections: narrow warm key and broad cool skylight for brushed metal.
const pixels=new Uint8Array(256*128*4);
for(let y=0;y<128;y++)for(let x=0;x<256;x++){
 const k=4*(y*256+x),a=y/128,b=x/256;
 const key=Math.exp(-((b-.33)**2*230+(a-.63)**2*58)),fill=Math.exp(-((b-.73)**2*84+(a-.74)**2*34));
 const base=a<.49?.075:.18+.24*a;
 pixels.set([base+key+.28*fill,base+.83*key+.44*fill,base+.55*key+.73*fill,1].map(x=>Math.min(255,x*255)),k)
}
const reflections=new T.DataTexture(pixels,256,128);reflections.mapping=T.EquirectangularReflectionMapping;reflections.needsUpdate=true;
const [faces,[breast,hide,scales,locks]]=await Promise.all([atlas(YUZ),atlas(ZIRH)]);
function grid(cols,rows,point){
 const pos=[],uv=[],ix=[];
 for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
  const [x,y,z,u,v]=point(i/cols,j/rows,j,i),k=pos.length/3;
  pos.push(x,y,z);uv.push(u,v);
  if(i<cols&&j<rows)ix.push(k,k+1,k+cols+1,k+cols+1,k+1,k+cols+2)
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g
}
function shell(g,m,rows,fold=0,n=24){
 if(m.metalness&&!m.envMap){m.envMap=reflections;m.envMapIntensity=.69;m.needsUpdate=true}
 const shape=grid(n,rows.length-1,(u,v,j)=>{
  let [y,w,d=w,z=0]=rows[j],a=(u-.5)*TAU,r=1+fold*Math.cos(12*a)*(1-.72*v);
  return [Math.sin(a)*w*r,y,z+Math.cos(a)*d*r,.5+.496*Math.sin(a),.005+.99*v]
 });
 return mesh(g,shape,m,0,0,0)
}
function lock(g,m,path,rad){
 const curve=new T.CatmullRomCurve3(path.map(p=>new T.Vector3(...p))),frames=curve.computeFrenetFrames(9,false);
 const geom=grid(8,9,(u,v,j)=>{
  let a=u*TAU,p=curve.getPointAt(v),r=rad*(1.04-v*v);
  p.addScaledVector(frames.normals[j],r*Math.cos(a)).addScaledVector(frames.binormals[j],r*.65*Math.sin(a));
  return [p.x,p.y,p.z,u,v]
 });
 mesh(g,geom,m,0,0,0)
}
function sculpt(head,c,skin,hair,female){
 const bell=(x,w)=>Math.exp(-(x*x)/(w*w));
 const face=grid(42,38,(u,v)=>{
  const a=(u-.5)*TAU,f=Math.cos(a),s=Math.sin(a),b=1-v,eye=female?.34:.303;
  const jaw=Math.min(1,Math.pow(v*3.22,.328)),w=.106*(female?.95:1)*(.78+.22*Math.min(1,v*2))*jaw;
  let x=w*s,y=v*.231+(.008+.035*(1-v)**6)*(1-f),z=.012+(.097+.009*bell(b-.46,.27))*f;
  z-=.019*(1-jaw)+.058*(1-v)**10;
  if(f>0){
   const j=Math.abs(s);
   z+=f*(.018*bell(j,.19)*bell(b-eye-.117,.155)+.028*bell(j,.155)*bell(b-eye-.22,.062)
    +.009*bell(j-.182,.085)*bell(b-eye-.26,.042)-.008*bell(j-.43,.26)*bell(b-eye,.065)
    +.009*bell(j-.5,.3)*bell(b-eye+.098,.065)+.011*bell(j-.56,.28)*bell(b-eye-.17,.13)
    +.012*bell(j,.39)*bell(b-eye-.40,.069)+.013*bell(j,.42)*bell(b-.9,.077))
  }
  return [x,y,z,.5+.414*s*w/.106,.006+.988*v]
 });
 mesh(head,face,mat(0xfff8f2,faces[c],0,.008),0,0,0);
 for(const side of [-1,1]){
  oval(head,skin,side*.105,.134,-.001,.017,.036,.021).rotation.z=-side*.19;
  if(female)tor(head,brass,.111*side,.088,.007,.015,.15)
 }
 shell(head,hair,[[.036,.076,.046,-.059],[.107,.111,.088,-.039],[.185,.115,.105,-.014],[.22,.115,.125],[.257,.097,.109],[.283,.055,.065],[.29,.002,.002]]);
 for(let i=-9;i<=9;i++){
  let x=i/9;
  lock(head,hair,[[x*.083,.235,-.02],[x*.098,.302-.066*x*x,-.014],[x*.111,.21,-.105+.044*x*x],[x*.093,.024-.022*Math.sin(i*27),-.113+.043*x*x]],.026);
  const s=i>0?1:-1;
  lock(head,hair,[[x*.061-.016,.27,.025],[x*.081-.019,.281-.043*x*x,.073],[x*.103,.253-.072*x*x,.106-.04*x*x],[x*.122+.024,.212-.081*x*x+.021*Math.sin(i*18),.126-.068*x*x]],.018);
 }
 for(let i=-6;i<=6;i++){
  let s=i/6,side=s<0?-1:1,h=.214-.068*s*s;
  lock(head,hair,[[s*.07,.268-.025*s*s,.011],[s*.103,.251-.051*s*s,.091-.032*s*s],[s*.113-.012,h,.115-.072*s*s],[s*.111-.019,h-.001-.009*(i%2),.112-.073*s*s]],.021);
  if(Math.abs(i)>3)lock(head,hair,[[s*.092,.22,.045],[side*.107,.18,.057],[side*.106,.12,.035],[side*.095,female?-.083:.09,.042]],.017)
 }
 if(female||c===2){
  for(let i=-5;i<=5;i++){
   const s=i/5;
   lock(head,hair,[[s*.08,.233,-.043],[s*.096,.129,-.09],[s*.095,.01,-.126],[s*.14,c===1?-.17:-.277,-.193]],.031)
  }
 }
}
const shades=[0xb0b9ce,0x82bde4,0xb1d592,0xdd895f,0x6bdccd,0xffc565,0xffe4a7,0x80cf75,0xd2adff,0xffce56];
function weapon(hand,c,tier,plus,side,gem,trim,leather){
 const hilt=group(hand),steel=mat(0xf1faff,null,.36,.18),spine=mat(shades[tier],null,.46,.13),
 fuller=mat(0x213448,null,.31),light=mat(roles[c][2],null,.16,.6+plus*.18);
 for(const m of [steel,spine,trim,fuller]){m.envMap=reflections;m.envMapIntensity=.9;m.needsUpdate=true}
 const staff=c===3,dagger=c===1,base=staff?-.85:-.19,guard=staff?.84:.16;
 // local +Z follows the cutting edge
 const along=(m,z1,z2,r,R=1)=>bar(hilt,m,[0,0,z1],[0,0,z2],r,R);
 along(leather,base,guard,.022);along(trim,base-.042,base,.012,2.1);
 for(let j=0;j<8;j++)along(trim,-.14+j*.038,-.135+j*.038,.023);
 oval(hilt,trim,0,0,base,.036,.037,.052);
 oval(hilt,gem,0,.021,base,.022,.024,.031);
 if(staff){
  for(let i=0;i<5;i++)along(trim,.53+i*.068,.55+i*.068,.029,1.1);
  for(const s of [-1,1]){
   lock(hilt,trim,[[0,0,.805],[0,s*.147,.953],[0,s*.135,1.08],[0,s*.042,1.185]],.036);
   lock(hilt,steel,[[0,0,.71],[0,s*.08,.86],[0,s*.09,.976]],.021)
  }
  oval(hilt,light,0,0,1.012,.067,.067,.097);
  tor(hilt,trim,0,0,1.01,.098,.056).rotation.y=PI/2
 }else{
  const w=(dagger?.034:c===2?.058:.052)*(1+.026*tier),length=(dagger?.52:c===2?1:1.12)+tier*.016;
  for(const s of [-1,1]){
   const l=dagger?.105:.172;
   bar(hilt,trim,[0,0,guard],[0,s*l,guard-.04],.046,.42);
   bar(hilt,trim,[0,s*l,guard-.04],[0,s*l*1.25,guard+.043],.023,.06);
   bar(hilt,spine,[0,s*.043,guard],[0,s*.02,guard+.17],.024,.1)
  }
  const outline=[[0,.86],[.09,1.21],[.16,.89],[.58,.84],[.83,.91],[.94,.54],[1,.005]];
  for(const s of [-1,1])for(const [a,b,m] of [[-1,-.67,steel],[-.67,-.11,spine],[-.11,.11,plus>3?light:fuller],[.11,.67,spine],[.67,1,steel]]){
   const g=grid(1,outline.length-1,(u,v,j)=>{
    const [f,r]=outline[j],q=s*(u?b:a),curve=c===2?.018*Math.sin(f*7):f**3*.127;
    return [s*(1-Math.abs(q))*.022*r,q*w*r+curve,guard+length*f,u,v]
   });mesh(hilt,g,m,0,0,0)
  }
  for(let s of [-1,1]){
   oval(hilt,trim,.027*s,0,guard,.023,.059,.08);
   oval(hilt,gem,.043*s,0,guard,.019,.035,.053)
  }
 }
 batch(hilt);return hilt
}
function avatar(c,plus=0,npc=false,look={}){
 const outfit=look.dress,bride=outfit==='gelinlik',suit=outfit==='smokin',armed=!outfit&&!npc,female=c%2;
 const wt=look.gear?.[0].tier||0,at=look.gear?.[1].tier||0,ap=look.gear?.[1].plus||0;
 const root=group(scene),body=group(root),pelvis=group(body,0,1.02),torso=group(pelvis,0,.095),head=group(torso,0,.596,.039);
 const heroIdx=!look.t&&!npc&&Number.isInteger(look.hero)&&look.hero>=0?look.hero:-1;
 const heroData=heroIdx>=0&&typeof KADRO!=='undefined'?KADRO.get(heroIdx):null;
 const useRpgFace=heroIdx>=0&&typeof KadroYuz!=='undefined'&&heroIdx<KadroYuz.count;
 const heroGeom=!useRpgFace&&heroData?KADRO.geometry(heroIdx,T):null;
 const neckCol=useRpgFace?KadroYuz.neck(heroIdx,heroData?.neck):heroData?.neck;
 const skin=mat(neckCol||[0xb97754,0xeab595,0xb57456,0xe2ad88][c]),hair=mat([0x563930,0x45323a,0xd1d4de,0xa37154][c],locks);
 const cloth=mat(look.t?0x59232a:heroData?.col||[0xa73822,0x4967ac,0x9039a9,0x15a8a3][c],silk),dark=mat(0x29252b,hide),leather=mat(0xc69570,hide);
 const trim=mat(look.t?0x988473:at?shades[at]:0xd3a15d,null,.55,.065+ap*.022),plate=mat(0xd6e4fc,scales,.36,.009),
 chest=mat(look.t?0x867c8c:at?shades[at]:[0xf0efee,0xadcaff,0xd6bbf7,0x8deee7][c],breast,.26,.004),gem=mat(roles[c][2],null,.2,.55);
 const ivory=mat(0xfffaf3,null,0,.12),black=mat(0x171a23),lapel=mat(0x343742,null,.25),lace=mat(0xffedc7,null,.15,.16);
 const tunic=bride?ivory:suit?black:npc?cloth:chest,sleeve=outfit?tunic:cloth;
 const arms=[],legs=[],feet=[],elbows=[],hands=[],weapons=[],boots=[];
 const width=female?.207:.256;
 const chestpiece=group(torso),belt=group(pelvis),cape=group(torso,0,.516,-.126);
 shell(chestpiece,skin,[[.464,.117,.093],[.581,female?.066:.083,.078],[.649,.069,.076,.013],[.699,.069,.078,.029]]);
 shell(chestpiece,tunic,[[-.061,.176,.116],[.053,.164,.107],[.134,.16,.112],[.25,.188,.135],[.343,width*.93,.152,.011],[.404,width,.162,.011],[.493,width*.98,.131],[.533,.195,.109],[.573,.098,.092],[.579,.078,.077]]);
 chestpiece.scale.x=female?.92:1;
 const sash=outfit?tunic:leather;
 shell(belt,sash,[[.034,.19,.138],[.118,.182,.131],[.157,.169,.124]]);
 if(suit){
  for(let s of [-1,1]){
   bar(chestpiece,lapel,[s*.121,.534,.101],[s*.016,.251,.143],.046,.18).scale.z*=.42;
   oval(chestpiece,black,s*.031,.502,.15,.037,.023,.019).rotation.z=s*.24;
   bar(chestpiece,ivory,[s*.092,.55,.085],[s*.018,.467,.15],.023,.35)
  }
  shell(chestpiece,ivory,[[.304,.001,.006,.14],[.442,.061,.022,.159],[.53,.068,.019,.115],[.584,.079,.093]]);
  for(let i=0;i<4;i++)oval(chestpiece,i>1?black:lapel,0,.182+i*.088,i>1?.188:.141,.009,.009,.005);
  oval(chestpiece,cloth,.116,.413,.158,.029,.028,.019)
 }else if(bride){
  for(let s of [-1,1]){
   bar(chestpiece,lace,[s*.161,.497,.106],[0,.388,.177],.016,.5);
   for(let j=0;j<7;j++)oval(chestpiece,lace,s*.134*j/7,.508+.046*j/7,.139-.028*j/7,.009,.009,.009)
  }
  oval(chestpiece,gem,0,.497,.148,.013,.023,.011);
  shell(belt,lace,[[.082,.19,.136],[.133,.184,.132]]);
  if(look.horse){
   shell(belt,ivory,[[-.422,.606,.526,.037],[-.28,.574,.604,.108],[-.126,.517,.549,.122],[-.059,.381,.372,.102],[.03,.226,.222,.044],[.104,.178,.129]],.043,72);
   shell(belt,lace,[[-.429,.61,.529,.037],[-.405,.606,.542,.048]],.043,72)
  }else{
  shell(belt,ivory,[[-.988,.485,.555,-.083],[-.945,.479,.55,-.082],[-.73,.401,.453,-.065],[-.41,.32,.341,-.045],[-.162,.259,.237],[.025,.213,.165],[.104,.178,.129]],.057,72);
  for(let i=0;i<3;i++)shell(belt,lace,[[-.987+i*.046,.49-i*.018,.561-i*.021,-.083],[-.977+i*.046,.487-i*.018,.558-i*.021,-.083]],.057,72);
  }
  const veil=mat(0xfff6ea);veil.transparent=true;veil.opacity=.55;veil.side=T.DoubleSide;
  mesh(cape,grid(24,12,(u,v)=>[(u-.5)*(.72-.48*v),-.913+1.24*v,-.252*(1-v)-.042*Math.sin(u*29),u,v]),veil,0,0,0);
  for(let j=-6;j<=6;j++)oval(head,lace,.106*Math.sin(j*.23),.259-.015*Math.abs(j),.11*Math.cos(j*.23),.017,.016,.018)
 }else{
  shell(chestpiece,trim,[[.536,.132,.112],[.56,.113,.102],[.58,.098,.099]]);
  shell(chestpiece,cloth,[[.546,.132,.113],[.579,.111,.104],[.603,.106,.096]]);
  for(const h of [.041,.144])shell(belt,trim,[[h,.193-h*.116,.142-h*.082],[h+.011,.193-h*.116,.141-h*.082]]);
  box(belt,trim,0,.092,.14,.109,.081,.024);box(belt,dark,0,.092,.156,.084,.059,.01);
  box(belt,gem,0,.092,.166,.033,.033,.011).rotation.z=PI/4;
  for(let s of [-1,1]){
   oval(chestpiece,trim,.151*s,.507,.105,.044,.041,.019);
   box(chestpiece,gem,.151*s,.507,.127,.033,.033,.011).rotation.z=PI/4;
   for(let j=0;j<4;j++)bar(chestpiece,trim,[s*.156,.1+j*.054,.055],[s*(.07+j*.019),.077+j*.051,.116+j*.011],.007,.38);
   for(let j=0;j<(c===1?2:3);j++){
    const skirt=group(belt,s*(.143+j*.025),-.01-j*.062,0);
    skirt.rotation.z=s*.32;skirt.rotation.y=s*.32;
    shell(skirt,npc?cloth:plate,[[-.078,.109,.153],[.014,.096,.141],[.055,.082,.132]]);
    shell(skirt,trim,[[-.079,.11,.155],[-.068,.11,.154]])
   }
  }
  shell(belt,cloth,[[-.261,.234,.152],[-.164,.232,.165],[-.04,.217,.17],[.054,.189,.131]],.037,48);
  const flap=group(belt,0,.047,.144);flap.rotation.x=-.19;
  for(const [inset,m,z] of [[0,trim,0],[.01,cloth,.004]]){
   mesh(flap,grid(10,8,(u,v)=>[(u-.5)*(.184-.064*v-inset*2),-(1-v)*(.386-.13*Math.abs(u-.5)-inset),z+.01*Math.cos(u*11),u,v]),m,0,0,0)
  }
  if(armed&&c>1){
   for(let sign of [-1,1]){
    const panel=group(belt,sign*.161,.012,-.047);panel.rotation.z=sign*.17;
    shell(panel,cloth,[[-.705,.126,.222,-.061],[-.558,.12,.213,-.041],[-.327,.121,.193,-.029],[-.128,.113,.168],[.012,.061,.114]],.056,36);
    shell(panel,trim,[[-.704,.128,.225,-.061],[-.676,.127,.225,-.061]],.056,36)
   }
  }
  const tail=(u,v)=>[(u-.5)*(.75-.39*v),(v-1)*(c===1?.75:1.147)+.042*Math.cos(u*18)*(1-v),-.023-.185*(1-v)+.021*Math.cos(u*23),u,v];
  const flag=cloth.clone();flag.side=T.DoubleSide;flag.userData.own=true;
  mesh(cape,grid(28,12,tail),flag,0,0,0);
  for(const i of [.028,.972])mesh(cape,grid(2,12,(u,v)=>tail(i+.02*u,v)),brass,0,0,-.005);
  const thread=trim.clone();thread.side=T.DoubleSide;thread.userData.own=true;
  for(const k of [-1,1])for(let j=0;j<3;j++){
   mesh(cape,grid(24,2,(u,v)=>tail(.5+(u-.5)*(.38-j*.07),.688+k*(.113-.023*j)*(1-2*Math.abs(u-.5))+.012*v)),thread,0,0,-.008)
  }
  for(let j=0;j<2;j++)mesh(cape,grid(32,2,(u,v)=>tail(u,.026+.025*j+.009*v)),thread,0,0,-.009);
  batch(cape)
 }
 if(look.t){
  shell(head,plate,[[-.01,.071,.084,.012],[.059,.112,.122,.009],[.174,.131,.142],[.242,.125,.124],[.305,.076,.078],[.367,.005,.005]]);
  shell(head,trim,[[.166,.135,.148],[.182,.137,.148]]);
  for(let sign of [-1,1]){
   let eye=box(head,mat(0xff431f,null,.16,2),sign*.051,.144,.136,.069,.012,.016);
   eye.rotation.z=sign*.22;eye.rotation.y=sign*.32;
   lock(head,trim,[[sign*.09,.184,0],[sign*.168,.228,-.034],[sign*.182,.316,-.103],[sign*.145,.391,-.174]],.047)
  }
  bar(head,trim,[0,.212,.132],[0,.015,.114],.022,.24)
 }else if(useRpgFace)KadroYuz.build(head,heroIdx,T,{grid,mesh,mat,shell,oval,box,bar,lock,tor,reflections,locks,brass,fallbackFace:faces[c]});
 else if(!heroGeom)sculpt(head,c,skin,hair,female);
 if(armed&&look.charms?.[0]){
  const helm=heroGeom&&heroData?.c&&heroData.c[0]>.13?group(head):head;
  if(helm!==head){const hs=Math.min(1.22,heroData.c[0]/.125);helm.scale.set(hs,1,hs)}
  shell(helm,plate,[[.202,.143,.154],[.26,.14,.149],[.305,.109,.132],[.345,.002,.004]]);
  shell(helm,trim,[[.198,.145,.159],[.215,.145,.159]]);
  box(helm,gem,0,.21,.159,.04,.04,.016).rotation.z=PI/4
 }
 if(armed&&look.charms?.[3]){
  for(let sign of [-1,1])bar(chestpiece,brass,[sign*.11,.54,.113],[0,.34,.193],.008);
  box(chestpiece,gem,0,.337,.199,.045,.045,.023).rotation.z=PI/4
 }
 if(armed&&!look.bot&&!look.t){
  const wool=mat(c===0?0x49342d:c===1?0x314259:c===2?0x3d284a:0x8a7964,locks);
  for(let j=0;j<114;j++){
   const a=PI*(.24+1.52*j/114),y=.519+.029*Math.sin(j*2.51),u=.15*Math.sin(a),v=.145*Math.cos(a);
   bar(chestpiece,wool,[u*.68,y+.022,v*.66],[u*(1.32+.26*Math.sin(j*4.2)),y-.046+.024*Math.sin(j),v*1.24],.036,.015)
  }
  shell(chestpiece,leather,[[.512,.177,.157],[.536,.172,.155]]);
  shell(chestpiece,trim,[[.511,.18,.16],[.519,.18,.16]]);
 }
 batch(head);batch(chestpiece);batch(belt);
 if(heroGeom){const hm=new T.Mesh(heroGeom,KADRO.material(T,reflections,!!heroData.ds));hm.castShadow=hm.receiveShadow=true;head.add(hm)}
 for(let i=0;i<2;i++){
  const s=i?1:-1,arm=group(torso,s*width,.47),elbow=group(arm,0,-.322),hand=group(elbow,0,-.286),leg=group(pelvis,s*(bride?.076:.105),0),shin=group(leg,0,-.488),foot=group(shin,0,-.431);
  arms.push(arm);legs.push(leg);feet.push(shin);boots.push(foot);elbows.push(elbow);hands.push(hand);
  const upper=group(arm),fore=group(elbow),palm=group(hand),thigh=group(leg),calf=group(shin);
  shell(upper,sleeve,[[-.358,.062],[-.306,.064],[-.224,.077],[-.137,.086],[-.05,.094],[.025,.085],[.077,.049],[.088,.003]]);
  if(armed)for(let j=0;j<(c===1?1:c===3?2:at>=4?3:2);j++){
   let y=-.155+j*.078,r=.118+j*.012+(female?-.022:.006);
   const spaulder=group(upper);spaulder.rotation.z=s*(.17+j*.076);spaulder.scale.y=c===1?.77:1;
   shell(spaulder,plate,[[y,r,r*1.11],[y+.068,r*.96,r*1.11],[y+.119,r*.76,r*.92],[y+.171,.021,.033]]);
   shell(spaulder,trim,[[y,r+.004,r*1.13],[y+.014,r+.003,r*1.13]]);
   oval(spaulder,trim,0,y+.036,r*1.1,.012,.012,.01);
   if(!look.bot&&!look.t)for(let q=0;q<11;q++){
    const a=q*TAU/11;oval(spaulder,brass,r*.994*Math.sin(a),y+.033,r*1.11*Math.cos(a),.006,.006,.006)
   }
  }
  shell(fore,armed?plate:sleeve,[[-.306,.041],[-.274,.047],[-.2,.051],[-.087,.074],[-.028,.072],[.024,.057]]);
  for(let y of [-.278,-.091])shell(fore,armed?trim:suit&&y<-.2?ivory:sleeve,[[y,y<-.11?.049:.078],[y+.021,y<-.11?.05:.079]]);
  const fist=armed?dark:skin,gripping=armed&&(!i||c===1);
  oval(palm,fist,0,-.048,0,.041,.069,.05);
  for(let j=0;j<4;j++){
   let z=.037-j*.023,x=gripping?-s*.012:s*.013;
   bar(palm,fist,[0,-.073,z],[x,gripping?-.115:-.148+Math.abs(1-j)*.009,z],.014,.84);
   if(gripping)bar(palm,fist,[x,-.115,z],[-s*.045,-.092,z],.013,.9);
   if(look.spouse&&i&&j===2)tor(palm,brass,x,-.098,z,.015,.32).rotation.x=PI/2
  }
  bar(palm,fist,[0,-.021,.035],[-s*.047,-.068,.033],.021,.77);
  if(gripping){let grip=group(hand,-s*.029,-.078,0);weapons[i]=weapon(grip,c,wt,plus,s,gem,trim,leather)}
  shell(thigh,bride?ivory:suit?black:dark,[[-.522,.063],[-.437,.081],[-.314,.084],[-.139,.11],[-.028,.114],[.084,.089]]);
  shell(calf,bride?ivory:suit?black:leather,[[-.471,.066,.081],[-.376,.057,.068],[-.235,.069,.082,-.013],[-.139,.082,.094,-.016],[-.042,.078,.069],[.024,.063]]);
  if(armed){
   shell(calf,plate,[[-.364,.066,.078],[-.19,.082,.101,-.012],[-.087,.087,.091],[-.044,.079,.088]]);
   oval(calf,trim,0,-.007,.071,.068,.091,.029);oval(calf,plate,0,-.006,.084,.057,.078,.023);
   for(const y of [-.357,-.117])shell(calf,trim,[[y,y<-.2?.068:.09,y<-.2?.079:.102],[y+.016,y<-.2?.069:.09,y<-.2?.08:.102]])
  }
  shell(foot,suit?black:dark,[[-.093,.069,.148,.062],[-.068,.072,.154,.068],[-.035,.073,.149,.063],[.005,.066,.101,.028],[.066,.057,.062]]);
  shell(foot,black,[[-.104,.07,.15,.065],[-.083,.073,.154,.068]]);
  if(armed&&look.charms?.[1])shell(foot,trim,[[-.058,.079,.164,.058],[-.029,.08,.159,.056],[.019,.064,.114,.035]]);
  if(armed&&look.charms?.[2]){shell(fore,brass,[[-.258,.062],[-.215,.063]]);oval(fore,gem,0,-.237,.058,.023,.025,.017)}
  if(bride&&look.horse){
    shell(thigh,ivory,[[-.53,.152,.169],[-.315,.166,.181],[-.08,.152,.158],[.073,.117,.136]],.047,36);
    shell(calf,ivory,[[-.412,.164,.195],[-.211,.149,.166],[-.04,.174,.178],[.063,.143,.154]],.056,36)
  }
  for(const part of [upper,fore,palm,thigh,calf,foot])batch(part)
 }
 return {root,body,pelvis,torso,head,arms,elbows,hands,legs,feet,boots,cape,weapons,c,armed,bride}
}
function pose(r,t,run,attack,ride){
 const {c,pelvis,torso,head,armed}=r,phase=t*(ride?12:10.6),stride=run?Math.sin(phase):0,breath=Math.sin(t*2.34);
 const duration=r.cast?.61:c===1?.44:.62;
 const p=clamp((t-(r.start??-20))/duration,0,1),combo=r.combo||0;
 const arch=(a,b)=>p<=a||p>=b?0:Math.sin(PI*(p-a)/(b-a)),wind=arch(0,.4),swing=arch(.2,.8),rest=arch(.48,1);
 const ease=(a,b)=>{let x=clamp((p-a)/(b-a),0,1);return x*x*(3-2*x)};
 const cut=ease(.23,.55)-ease(.61,1),back=ease(0,.23)-ease(.23,.55);
 const dir=combo===1?-1:1,over=combo===2||r.cast,hit=Math.sin(Math.min(1,(r.a?.hit||0)/.29)*PI);
 r.body.position.y=(ride?1.21:-.028)+Math.abs(stride)*.067-.04*Number(!!run)-.049*swing-.031*hit;
 pelvis.position.z=.187*swing-.068*wind-.043*hit;
 pelvis.rotation.set(0,.09*stride+dir*(-.31*back+.49*cut),-.043*stride);
 torso.rotation.set((run?.184:0)-.116*wind+.287*swing-.28*hit+.012*breath,armed?.32-.195*stride+dir*(-.62*back+.53*cut):-.12*stride,.051*stride-.072*wind+.082*rest);
 head.rotation.set(-.038-.01*breath-.082*swing-(run?.142:0),-torso.rotation.y*.63+.037*Math.sin(t*.94),-.03*stride);
 r.cape.rotation.set((run?.48:ride?.46:.094)+.044*Math.sin(t*4)+.14*swing,.054*Math.sin(t*2),.05*stride);
 for(let i=0;i<2;i++){
  const s=i?1:-1,step=s*stride,active=armed&&(c===1?i===combo%2:!i);
  const knee=ride?1.19:run?.22+Math.max(0,s*Math.cos(phase))*.91:.115+(i?.11:.01)+swing*(i?.42:.1);
  const hip=ride?-1.31:run?step*(r.bride?.31:.67)-.236:-.138-s*.185-.46*swing*(i?1:-.34);
  r.legs[i].rotation.set(hip,s*.102,s*(ride?.51:armed?.135:.079+.077*wind));
  r.feet[i].rotation.x=knee;r.boots[i].rotation.x=ride?.19:-(hip+knee)*(run?.51:1);
  const arm=r.arms[i],el=r.elbows[i],hand=r.hands[i],lead=armed&&(!i||c===1);
  arm.rotation.order='YXZ';
  arm.rotation.set((lead?.014:-.045)-step*(lead?.32:.59)+.027*breath,lead?s*.31:0,s*(ride?.34:armed?.214:.127),'YXZ');
  el.rotation.set(lead?(c===3?-.72:c===1?-.84:-.679):run?-.73:-.182-.029*breath,0,0);
  hand.rotation.set(lead?(c===3?-.893:c===1?.63:.948):.049,0,lead?(c===3?-.46:s*.33):0);
  if(active){
   arm.rotation.x-=wind*(over?2.19:.96)+cut*(over?.82:1.13);
   arm.rotation.y+=dir*(-.41*back+.46*cut);
   arm.rotation.z+=s*(.65*back+.26*swing);
   el.rotation.x+=-.89*back+.39*cut;
   hand.rotation.x+=(c===3?.78:.35)*swing-.47*back+.23*rest;
   hand.rotation.y+=dir*(.33*cut-.52*back);
  }else if(armed){
   arm.rotation.x+=.56*swing-.47*wind;
   arm.rotation.z+=s*(.39*swing+.21*wind);
   el.rotation.x-=.62*wind+.21*rest
  }
 }
 if(r.horseRig)gait(r.horseRig,t,run,0,false)
}
// Fur, mane, articulated hocks and tapered muzzles for the local wildlife.
function beast(kind,boss){
 const root=group(scene),body=group(root),h=group(body),legs=[],feet=[],horse=kind==='horse',wolf=kind==='wolf',boar=!horse&&!wolf;
 const fur=mat(horse?0xa96848:wolf?0xbeb5ad:0x886350,locks,0,.015),ruff=mat(wolf?0x666468:0x422d29,locks),toe=mat(0x282326),snout=mat(wolf?0xb8ada2:0x593f3b,locks);
 const y=horse?1.12:wolf?.754:.685,k=horse?1:wolf?.81:.91,skull=group(body,0,y+(horse?.736:wolf?.23:.067),horse?.771:.708);
 const spine=group(h,0,y);spine.rotation.x=PI/2;
 shell(spine,fur,[[-.931,.015,.045],[-.848,.242,.286],[-.63,.359,.358],[-.4,.335,.364],[-.08,.324,.36,.043],[.32,.359,.409],[.513,.363,.452],[.724,.284,.351],[.82,.076,.112]],0,16).scale.set(k,1,boar?1.09:k);
 if(!boar){
  shell(h,fur,[[y+.055,.302,.342,.48],[y+.33,.241,.289,.534],[y+(horse?.616:.4),.166,.229,.657],[y+(horse?.838:.471),.127,.121,.745]]);
 }
 for(let j=0;j<(horse?10:6);j++){
  const z=horse?.337+j*.038:.147+j*.087,a=horse?y+.233+j*.072:y+.368+(boar?.087:.024);
  lock(h,ruff,[[0,a,z],[0,a+.053,z-.1],[0,a-.078,z-.186],[.04,a-.211,z-.192]],horse?.077:.094)
 }
 const face=group(skull),nose=group(face);nose.rotation.x=PI/2;
 shell(nose,fur,[[-.18,.06,.09],[-.087,.202,.229],[.06,.225,.239],[.181,.189,.207,.015],[.294,.146,.139,.077],[.477,.109,.104,.114],[.549,.111,.101,.111]],0,18);
 oval(face,boar?snout:toe,0,-.115,.545,.114,.092,.054);
 oval(face,snout,0,-.203,.339,.111,.066,.198);
 skull.rotation.x=horse?.683:boar?.312:-.019;skull.scale.setScalar(horse?1.015:wolf?.805:1.1);
 for(const side of [-1,1]){
  const ear=group(face,.139*side,.156,-.025);ear.rotation.z=-side*(boar?.85:.28);
  shell(ear,ruff,[[-.023,.079,.066],[.09,.072,.049],[horse?.255:.199,.003,.002]],0,10);
  oval(face,toe,side*.167,.041,.209,.039,.034,.051);
  oval(face,boss?0xfe6238:0xc98f48,side*.184,.047,.235,.018,.019,.024);
  oval(face,toe,side*.19,.049,.245,.012,.016,.015);
  oval(face,toe,side*.058,-.121,.589,.021,.026,.013);
  if(boar)lock(face,0xffeac0,[[side*.089,-.164,.371],[side*.199,-.157,.409],[side*.245,-.108,.45],[side*.258,.014,.491]],.047);
  if(boss)lock(face,brass,[[side*.12,.155,0],[side*.28,.285,-.12],[side*.32,.45,-.31]],.061);
  for(let end of [-1,1]){
   let hip=group(body,.202*side,y,.552*end),joint=group(hip,0,-y*.548,end===-1?-.074:.014);
   legs.push(hip);feet.push(joint);
   let r=end===1?.147:.174;
   shell(hip,fur,[[-.59*y,.073,.078,end<0?-.074:.02],[-.429*y,r*.72,r*.93,end<0?.067:.004],[-.162*y,r,r*1.25],[.124*y,r*1.04,r*1.23],[.244*y,.084,.105]],0,12);
   shell(joint,fur,[[-.4*y,.059,.072,.048],[-.289*y,.049,.052,.012],[-.107*y,.066,.075,-.019],[.06,.074,.081]],0,10);
   oval(joint,toe,0,-.452*y+.067,.079,.081,.077,.121);
   batch(joint)
  }
 }
 lock(h,ruff,[[0,y+.21,-.76],[0,y+.085,-.968],[0,y-.198,-1.092],[.045,horse?.15:wolf?.33:.518,horse?-1.18:-1.302]],horse?.113:wolf?.13:.035);
 if(horse){
  const saddle=mat(0xcaa67e,hide);
  oval(h,saddle,0,1.478,-.089,.437,.115,.491);
  for(let s of [-1,1]){
   oval(h,mat(0x92342b,silk),s*.331,1.189,0,.042,.324,.366);
   bar(h,saddle,[s*.404,1.39,0],[s*.425,.786,.147],.028);tor(h,brass,s*.425,.766,.16,.082,.15).rotation.y=PI/2;
   bar(face,saddle,[s*.193,.141,.027],[s*.122,-.119,.444],.018)
  }
  tor(face,saddle,0,-.107,.443,.132,.132)
 }
 batch(h);batch(face);root.scale.setScalar(horse?1.366:boss?1.64:1);
 return {root,body,legs,feet,horse,skull}
}
function animal(kind,boss=false){
 if(kind!=='crab')return beast(kind,boss);
 const root=group(scene),body=group(root),legs=[],h=group(body),horse=kind==='horse',crab=kind==='crab',wolf=kind==='wolf',m=horse?'#633824':wolf?'#615e58':crab?'#9d4021':'#4b3021';
 if(crab){
 const shellRed=mat(0xa6472c,hide,.15,.018),lip=mat(0xda8451,hide,.11);
 shell(h,shellRed,[[.229,.315,.289],[.426,.718,.59],[.548,.747,.564],[.647,.566,.48],[.714,.309,.252],[.756,.006,.007]],.052,36);
 shell(h,lip,[[.42,.721,.593],[.459,.746,.607]],.047,36);
 for(let j=-4;j<=4;j++)bar(h,shellRed,[j*.146,.522,.36-Math.abs(j)*.024],[j*.187,.61,.572-Math.abs(j)*.021],.083,.07);
 for(let j of [-1,1]){
 for(let i=0;i<4;i++){let a=group(body,j*.47,.46,i*.24-.42);legs.push(a);bar(a,shellRed,[0,0,0],[j*.52,.12,.1],.108,.69);bar(a,lip,[j*.52,.12,.1],[j*.67,-.46,.17],.08,.045)}
 oval(h,shellRed,j*.73,.73,.64,.24,.202,.329);bar(h,shellRed,[j*.64,.692,.823],[j*.52,.693,1.233],.109,.034);bar(h,brass,[j*.78,.73,.95],[j*.64,.82,1.27],.083,.03);oval(h,ink,j*.2,.79,.32,.073,.073,.073)
 }
 }
 batch(h);if(boss)root.scale.setScalar(1.64);return {root,body,legs,horse}
}
function crystal(drop){
 const root=group(scene),body=group(root);const a=drop?'#ffcb45':'#1ca6cd';
 cyl(body,pave,0,.13,0,1.02,.32,.84,8);
 for(let k=0;k<7;k++){let x=Math.sin(k*2.4),z=Math.cos(k*2.4);let g=group(body,k?x*.54:0,0,k?z*.54:0);
 g.rotation.z=k?-.29*x:0;g.rotation.x=k?.29*z:0;let h=k?1.15+.46*Math.cos(k):2.85;
 cyl(g,mat(k?a:'#79ebff',null,.25,.31),0,h*.52,0,k?.31:.52,h,.81,5);cyl(g,mat(a,null,.18,.72),0,h+.28,0,k?.255:.43,.62,0,5)}
 for(let j=0;j<2;j++)tor(body,brass,0,.95+j,0,1.09-j*.39,.034).rotation.x=1.37;
 batch(body);if(drop)root.scale.setScalar(.19);return {root,body,legs:[],spin:true}
}
const contact=new T.MeshBasicMaterial({color:0x110c07,transparent:true,opacity:.88,map:glowMap(false),depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
const npcs=()=>people.map(([name,x,z],j)=>({id:'n'+j,name:j?name:lands[Z][4],x,z,npc:true,j,yaw:Math.atan2(-x,3-z)}));
function sync(data){
 state=data;const {p,others,zone}=data;if(Z!==p.zone||!!data.arena!==isArena){isArena=!!data.arena;build(p.zone)}
 stream(p.x,p.z);
 const arr=[p,...others.filter(a=>a.zone===Z&&(!a.bot||isArena||Marmara.dist(p,a)<(quality?28:14)||p.duel===a.id)),...zone.m.filter(a=>a.hp>0&&(a.id===p.target||Marmara.dist(a,p)<(quality===0?18:32))),...zone.drops,...(isArena?[]:npcs())];
 if(!isArena&&p.companion)arr.push({id:'wolf',pet:true,name:'Bozkurt',x:p.x-1.15*Math.cos(p.yaw)-Math.sin(p.yaw),z:p.z+1.15*Math.sin(p.yaw)-Math.cos(p.yaw),yaw:p.yaw,run:p.run,act:p.act});
 const keys=new Set();targets=[];
 for(let a of arr){
 keys.add(a.id);let rig=actors.get(a.id);const plus=a.gear?.[0].plus||0;
 if(rig&&(rig.mount!==!!a.horse||rig.look!==appearance(a))){dispose(rig.root);actors.delete(a.id);rig=null}
 if(!rig){
 if(a.pet){rig=animal('wolf');rig.root.scale.setScalar(.83)}else if(a.t==='stone'||a.owner||a.j===4) rig=crystal(!!a.owner||a.j===4);
 else if(a.t){
 const humanoid=[6,8,9].includes(Z)||a.t==='guard'||(a.t==='boss'&&[1,3,4,5].includes(Z));
 rig=humanoid?avatar(2,5,false,a):animal(['boar','wolf','crab','wolf','crab','crab','wolf','boar','wolf','wolf'][Z],a.t==='boss');
 if(humanoid)rig.root.scale.setScalar(a.t==='boss'?1.6:.89)
 }else rig=avatar(a.npc?[2,0,1,3][a.j]:a.c,plus,a.npc,a);
 if(a.horse){let horse=animal('horse');horse.root.removeFromParent();rig.root.add(horse.root);rig.horseRig=horse;rig.body.position.y=1.21}
 if(!a.owner){
 const sh=mesh(rig.root,memo('shade',()=>new T.PlaneGeometry()),contact,0,.026,0,rig.pelvis&&!a.horse?1.42:2.14,a.horse?4.8:rig.pelvis?1.18:2.97,1);
 sh.rotation.x=-PI/2;sh.castShadow=sh.receiveShadow=false;rig.contact=sh
 }
 rig.plus=plus;rig.look=appearance(a);rig.mount=!!a.horse;rig.root.userData.id=a.id;rig.root.position.set(a.x,height(a.x,a.z),a.z);actors.set(a.id,rig)
 }
 rig.a=a;if(a.id!==p.id&&!a.pet)targets.push(rig.root)
 }
 for(const [id,r] of actors)if(!keys.has(id)){
  const hit=data.fx.find(f=>f.type==='text'&&f.owner===id);
  if(r.a.t&&hit){
   const delay=data.fx.find(f=>f.foe&&Math.hypot(f.foe.x-hit.x,f.foe.z-hit.z)<.5)?.travel||.17;
   const y=r.root.position.y,stone=r.a.t==='stone';
   if(stone)sparkle(hit.x,y+1.7,hit.z,0x57f3ff,delay,42,true);
   effect(r.root,delay+.65,(u,age)=>{
    let k=clamp((age-delay)/.52,0,1);
    if(!stone)r.body.rotation.z=1.54*k*k;
    r.root.position.y=y-(stone?3.7:.74)*k**3
   })
  }else dispose(r.root);
  actors.delete(id)
 }

 for(const f of data.fx){
 if(f.type==='text'){
 const el=document.createElement('b');el.textContent=f.val;el.className='number';el.style.color=f.color;label.appendChild(el);
 const event=data.fx.find(x=>x.foe&&Math.hypot(x.foe.x-f.x,x.foe.z-f.z)<.5);
 particles.push({...f,el,age:-(event?.travel||0)});el.hidden=true
 }else if(f.type==='pot'||f.type==='loot'){
 sparkle(f.x,height(f.x,f.z)+.67,f.z,f.color,0,9)
 }else strike(f,actors.get(f.owner))
 }
}
// Transient geometry is owned by its effect and released at the end of its lifetime.
const bursts=[];
let kick=0;
function glow(color,opacity=1,map=null){
 const m=new T.MeshBasicMaterial({color,side:T.DoubleSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity,map});m.forceSinglePass=true;
 m.userData.own=true;return m
}
function glowMap(line){
 const cv=document.createElement('canvas');cv.width=cv.height=96;
 let ctx=cv.getContext('2d'),grad=line?ctx.createLinearGradient(0,0,0,96):ctx.createRadialGradient(48,48,0,48,48,48);
 grad.addColorStop(0,'white');grad.addColorStop(.23,'#ffffff85');grad.addColorStop(1,'#ffffff00');ctx.fillStyle=grad;ctx.fillRect(0,0,96,96);
 if(line){ctx.globalCompositeOperation="destination-in";const a=ctx.createLinearGradient(0,0,96,0);a.addColorStop(0,"#fff0");a.addColorStop(.5,"white");a.addColorStop(1,"#fff0");ctx.fillStyle=a;ctx.fillRect(0,0,96,96)}return new T.CanvasTexture(cv)
}
const mistMap=glowMap(false),beamMap=glowMap(true);
function flare(g,m,x,y,z,w){
 const plane=mesh(g,memo('lightQuad',()=>new T.PlaneGeometry()),m,x,y,z,w,w,1);
 plane.castShadow=false;plane.receiveShadow=false;return plane
}
function effect(g,life,update,delay=0){
 g.visible=false;g.traverse(n=>{n.castShadow=n.receiveShadow=false});
 bursts.push({g,life,update,age:-delay})
}
function tickFx(dt){
 for(let j=bursts.length-1;j>=0;j--){
  let a=bursts[j];a.age+=dt;
  if(a.age>=a.life){dispose(a.g);bursts.splice(j,1);continue}
  if(a.age>=0){a.g.visible=true;a.update(a.age/a.life,a.age)}
 }
}
function sparkle(x,y,z,color,delay=0,n=15,large=false){
 const g=group(scene,x,y,z),m=glow(color),hot=glow(0xfff7cf,1,mistMap),flash=flare(g,hot,0,0,0,2);
 let stars=[];
 for(let j=0;j<n;j++){
  const a=j*2.4,d=(.32+Math.random())*(large?2.3:1),h=Math.random()*1.64;
  let s=mesh(g,memo('thorn',()=>new T.OctahedronGeometry()),m,0,0,0,.017,.105,.017);
  const dir=new T.Vector3(Math.sin(a)*d,h,Math.cos(a)*d);
  s.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.clone().normalize());stars.push({s,dir})
 }
 effect(g,large?.83:.46,(u,t)=>{
  flash.quaternion.copy(cam.quaternion);hot.opacity=(1-u)**6*1.7;m.opacity=1-u*u;
  for(let {s,dir} of stars){s.position.copy(dir).multiplyScalar(1-(1-u)**2);s.position.y-=t*t*3.7;s.scale.y=.114*(1-u)}
 },delay)
}
function seal(g,col){
 let m=glow(col),h=group(g);
 for(let r of [.63,.89,.982])mesh(h,memo('halo',()=>new T.RingGeometry(.983,1,96)),m,0,0,0,r,r,1);
 for(let j=0;j<24;j++){
  const a=j*PI/12;
  box(h,m,.766*Math.cos(a),.766*Math.sin(a),0,j%3?.04:.127,j%3?.04:.127,.005).rotation.z=a+PI/4
 }
 batch(h);h.rotation.x=-PI/2;return {h,m}
}
function celebrate(kind){
 const level=kind==='level',col=level?0xffb735:0x4bffdb,g=group(scene),{h,m}=seal(g,col),light=glow(col,.7,beamMap),hot=glow(col,1,mistMap);
 const points=[],rays=[];
 for(let i=0;i<56;i++){
  const a=i*2.3999,r=.43+Math.random()*1.25;
  let b=mesh(g,memo('thorn',()=>new T.OctahedronGeometry()),m,0,0,0,.023,.085,.023);
  points.push({b,r,a,k:Math.random()});
  if(i<15){
   let ray=flare(g,light,r*Math.cos(a),0,r*Math.sin(a),1);
   ray.scale.set(.17+.18*Math.random(),(level?4.5:2.2)*(.5+Math.random()),1);ray.position.y=ray.scale.y*.5;rays.push(ray)
  }
 }
 const core=flare(g,hot,0,.14,0,5);core.rotation.x=-PI/2;
 effect(g,2.55,(u,t)=>{
  g.position.copy(actors.get(state.p.id).root.position);g.position.y+=.102;
  const k=Math.min(1,u*6)*(1-u**2);
  h.scale.setScalar((1-(1-u)**7)*(level?1.92:1.58));h.rotation.z=t*(level?1:-1);
  m.opacity=k;light.opacity=k*.53;hot.opacity=k;
  for(let ray of rays)ray.rotation.y=yaw;
  for(let {b,r,a,k} of points){
   const q=(u*1.44+k)%1,angle=a+t*(level?1.7:-1);b.position.set(r*Math.cos(angle),q*(level?4.5:2.62),r*Math.sin(angle));
   b.scale.y=.12*Math.sin(q*PI)
  }
 })
}
function strike(f,r){
 const {foe,color}=f,spell=f.type==='ring',ranged=r?.c>=2,delay=f.travel||.215;
 if(r){r.start=clock;r.combo=((r.combo??-1)+1)%3;r.cast=spell}
 if(spell){
  const g=group(scene,f.x,height(f.x,f.z)+.095,f.z),{h,m}=seal(g,color);
  effect(g,.83,u=>{h.rotation.z=u*2;h.scale.setScalar(.39+Math.sqrt(u)*(f.val===3?4.4:2.16));m.opacity=1-u*u})
 }
 if(!foe)return;
 const y=height(foe.x,foe.z)+1;
 sparkle(foe.x,y,foe.z,spell?color:0xffc667,delay,spell?32:16,spell);
 if(f.owner===state.p.id)effect(group(scene),.115,u=>{kick=Math.max(kick,(spell?.064:.034)*(1-u))},delay);
 if(ranged){
  const g=group(scene),m=glow(color,1,mistMap),h=glow(0xfff7cf);
  const start=new T.Vector3(f.x,height(f.x,f.z)+(r.mount?2.7:1.51),f.z),end=new T.Vector3(foe.x,y,foe.z);
  const streaks=Array.from({length:10},(_,i)=>flare(g,m,0,0,0,.82-i*.068));
  const orb=oval(g,h,0,0,0,.098,.098,.098);
  effect(g,delay-.098,u=>{
   streaks.forEach((s,j)=>{let q=Math.max(0,u-j*.029);s.position.lerpVectors(start,end,q);s.position.y+=.47*Math.sin(q*PI);s.quaternion.copy(cam.quaternion)});
   orb.position.copy(streaks[0].position)
  },.098)
 }
 const w=r?.weapons?.[r.c===1?r.combo%2:0];if(!w)return;
 const g=group(scene),m=glow(color),edge=glow(0xfff1b2);
 // Two strips follow the actual tip and spine in world space.
 const ribbons=[m,edge].map(m=>{
  let geo=grid(1,27,(a,b)=>[0,0,0,a,b]);geo.userData.own=true;
  const strip=mesh(g,geo,m,0,0,0);strip.frustumCulled=false;
  return geo.attributes.position
 });
 let path=[];
 effect(g,r.c===1?.39:.56,(u,t)=>{
  const len=r.c===1?.69:r.c===3?1.1:1.27;
  if(u<.79){
   w.updateWorldMatrix(true,false);
   const point=f=>new T.Vector3(0,r.c===3?0:.12*f*f,len*f).applyMatrix4(w.matrixWorld);
   path.unshift([point(.51),point(.974),point(1),t])
  }
  path=path.filter(p=>t-p[3]<.158).slice(0,12);
  g.visible=path.length>1;
  if(path.length<2)return;
  const curves=[0,1,2].map(i=>new T.CatmullRomCurve3(path.map(p=>p[i]),false,'centripetal'));
  for(let j=0;j<28;j++){
   const q=j/27,tip=curves[2].getPoint(q);
   const base=curves[0].getPoint(q).lerp(tip,.23+.77*q);
   ribbons[0].setXYZ(2*j,base.x,base.y,base.z);
   const inner=curves[1].getPoint(q).lerp(tip,q);
   ribbons[1].setXYZ(2*j,inner.x,inner.y,inner.z);
   for(let attr of ribbons){attr.setXYZ(2*j+1,tip.x,tip.y,tip.z);attr.needsUpdate=true}
  }
  m.opacity=(spell?.47:.29)*Math.sin(u*PI);edge.opacity=.8*Math.sin(u*PI)
 },.052)
}

function gait(r,t,run,attack,ride){
 if(r.pelvis)return pose(r,t,run,attack,ride);
 const stride=run?Math.sin(t*(ride?12:10)):0;
 r.body.position.y=(ride?1.21:0)+Math.abs(stride)*.077+.012*Math.sin(t*3);
 r.legs.forEach((l,i)=>{l.rotation.x=ride?-.98:stride*(i===1||i===2?1:-1)*.59;if(r.feet)r.feet[i].rotation.x=ride?1.18:Math.max(0,l.rotation.x)*.84});
 if(r.skull){
  r.skull.position.z=(r.horse?.771:.708)+.206*Math.sin((attack||0)*PI/.45);
  r.skull.rotation.y=.091*Math.sin(t*1.5);
  r.skull.rotation.x=(r.horse?.683:r.skull.scale.x>1?.312:0)+.107*Math.sin(t*3.1)+.145*stride;
  r.feet.forEach((k,j)=>k.rotation.x=Math.min(.82,Math.max(0,-r.legs[j].rotation.x)*1.3));
  r.body.rotation.x=-.067*stride-.084*Math.sin((attack||0)*PI/.45)
 }else if(r.spin)r.body.rotation.y=t*.57;
 else r.body.rotation.x=attack?Math.sin(attack*12)*.23:0
 if(r.horseRig)gait(r.horseRig,t,run,0,false)
}
function screen(x,y,z){v.set(x,y,z).project(cam);return v.z>1||v.z< -1||Math.abs(v.x)>1.1||Math.abs(v.y)>1.16?null:[(v.x+1)*innerWidth/2,(1-v.y)*innerHeight/2]}
const names=document.createElement('div');label.appendChild(names);
const marker=mesh(scene,memo('circle',()=>new T.RingGeometry(.94,1,56)),new T.MeshBasicMaterial({color:'#ffd162',side:T.DoubleSide}),0,0,0);marker.rotation.x=-PI/2;marker.castShadow=false;
const fitting=new T.Scene(),portrait=new T.PerspectiveCamera(34,1,.1,20);
fitting.background=new T.Color('#26333b');
const soft=new T.DirectionalLight(0xffefd6,2.36);soft.position.set(-2,4,3);
fitting.add(soft,new T.HemisphereLight(0xf1faff,0xb8b6cb,1.65));
const rim=new T.DirectionalLight(0xffdaa3,3.4);rim.position.set(1,2,-3);fitting.add(rim);
let dummy,angle=-.17,zoom=0;
function showGear(p){
 const dest=document.querySelector('dialog[open] #model');if(!dest)return;
 if(dummy?.look!==appearance(p)){
 if(dummy)dispose(dummy.root);
 dummy=avatar(p.c,p.gear[0].plus,false,{...p,horse:false});dummy.look=appearance(p);dummy.a=p;fitting.add(dummy.root)
 }
 let sonX=0;dest.addEventListener('pointerdown',e=>{sonX=e.clientX});dest.onpointermove=e=>{if((e.buttons&1)!==0){angle+=(e.clientX-sonX)*.016;sonX=e.clientX}};
 dummy.root.rotation.y=angle;gait(dummy,clock,false,0,false);
 dest.onwheel=e=>{e.preventDefault();zoom=clamp(zoom-Math.sign(e.deltaY)*.25,0,1)};
 portrait.position.set(0,1.37+zoom*.44,3.88-zoom*2.49);portrait.lookAt(0,1.035+zoom*.638,0);
 const w=Math.min(660,innerWidth,innerHeight),s=Math.floor(w*render.getPixelRatio());
 render.setViewport(0,0,w,w);render.render(fitting,portrait);
 dest.getContext('2d').drawImage(canvas,0,canvas.height-s,s,s,0,0,dest.width,dest.height);
 render.setViewport(0,0,innerWidth,innerHeight)
}
let cinema=localStorage.getItem('b105cam')!=='classic',combatZoom=0;
function baseCam(){pitch=cinema?.158:.48;range=cinema?4.15:9.3;combatZoom=0}
function toggle(){cinema=!cinema;localStorage.setItem('b105cam',cinema?'shoulder':'classic');baseCam()}
const composite=new T.Scene(),flat=new T.OrthographicCamera(-1,1,1,-1,0,1);
const rt=new T.WebGLRenderTarget(1,1,{depthBuffer:true});
rt.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType);
const grading=new T.ShaderMaterial({
 uniforms:{pic:{value:rt.texture},dep:{value:rt.depthTexture},px:{value:new T.Vector2()},focus:{value:4},night:{value:0},fine:{value:1}},
 depthTest:false,depthWrite:false,
 vertexShader:'varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`varying vec2 st;uniform sampler2D pic,dep;uniform vec2 px;uniform float focus,night,fine;
 float depthAt(vec2 uv){return 27.6/(230.-texture2D(dep,uv).r*229.88);}
 void main(){
 vec3 c=texture2D(pic,st).rgb;
 float z=depthAt(st),occ=0.;
 vec3 bloom=vec3(0.),soft=vec3(0.);float total=0.;
 float blur=smoothstep(focus*1.55+3.,focus*5.+14.,z)*fine;
 for(int j=0;j<8;j++){
  float phi=float(j)*2.39996;
  vec2 dir=vec2(cos(phi),sin(phi))*(.35+float(j)*.096);
  float dz=z-depthAt(st+dir*px*clamp(65./z,2.,18.));
  occ+=smoothstep(.018,.13,dz)*(1.-smoothstep(.14,1.5,dz));
  vec3 b=texture2D(pic,st+dir*px*(9.+night*9.)).rgb;
  bloom+=max(b-.52,vec3(0.));
  soft+=texture2D(pic,st+dir*px*(1.1+blur*3.7)).rgb;
 }
 c=mix(c,soft/8.,blur*.79);
 c*=1.-occ*.068;
 c+=bloom*(.046+.027*night);
 float lum=dot(c,vec3(.2126,.7152,.0722));
 c=mix(vec3(lum),c,.97);
 c=mix(c*vec3(.86,.985,1.105),c*vec3(1.08,1.025,.94),smoothstep(.02,.44,lum));
 c=pow(max(c,vec3(0.)),vec3(1.062))*1.13;
 c=c*(1.-.73*dot(st-.5,st-.5));
 c=mix(c,vec3(1.)-.24*exp(-max(c-.76,vec3(0.))*4.),step(vec3(.76),c));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`
});
const quad=new T.Mesh(new T.PlaneGeometry(2,2),grading);quad.frustumCulled=false;composite.add(quad);
function finish(){
 if(!quality){render.render(scene,cam);return}
 const u=grading.uniforms,w=canvas.width,h=canvas.height;
 if(w!==rt.width||h!==rt.height||rt.samples!==(quality===2?2:0)){
  rt.samples=quality===2?2:0;rt.setSize(w,h);u.px.value.set(1/w,1/h)
 }
 u.focus.value=range+combatZoom;u.night.value=darkness?1:0;u.fine.value=quality===2?1:.7;
 render.setRenderTarget(rt);render.render(scene,cam);render.setRenderTarget(null);render.render(composite,flat)
}


function draw(dt){
 if(!state)return;clock+=dt;let {p}=state,html='';
 for(const r of actors.values()){
 const a=r.a;r.root.position.lerp(v.set(a.x,height(a.x,a.z),a.z),Math.min(1,dt*19));
 if(r.contact){const x=a.x,z=a.z;
 const dx=(height(x+.23,z)-height(x-.23,z))/.46,dz=(height(x,z+.23)-height(x,z-.23))/.46;
 r.contact.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(-dx,1,-dz).normalize().applyAxisAngle(new T.Vector3(0,1,0),-(a.yaw||0)))}
 r.root.rotation.y=a.yaw||0;r.root.rotation.z=a.respawn?1.32:a.hit?.065:0;
 if((a.t||isArena)&&a.act&&!r.lastAct){r.start=clock;r.combo=((r.combo??-1)+1)%3}r.lastAct=a.act;
 r.root.visible=!r.pelvis||a.id===p.id||Marmara.dist(p,a)<32;
 if(a.bot&&!isArena){const x=a.x-p.x,z=a.z-p.z;if(x*Math.sin(yaw)+z*Math.cos(yaw)>.2&&Math.abs(x*Math.cos(yaw)-z*Math.sin(yaw))<1.05&&Math.hypot(x,z)<range+1)r.root.visible=false}
 if(r.root.visible) gait(r,clock,a.run,a.act,a.horse)
 }
 tickFx(dt);const pos=isArena?actors.get(p.id).root.position.clone().multiplyScalar(.45):actors.get(p.id).root.position,dx=Math.sin(yaw)*Math.cos(pitch),dz=Math.cos(yaw)*Math.cos(pitch);
 const follow=cinema&&!isArena&&(!seasonal||Math.hypot(pos.x,pos.z)>19||range<6);
 const combat=!!p.target||!!p.duel;
 const want=follow?(combat?2.4:p.horse?1.65:0):0;
 combatZoom+=(want-combatZoom)*(1-Math.exp(-5*dt));
 const arm=range+combatZoom;
 const aim=follow?1.52+(p.horse?.94:0)+Math.min(.33,Math.max(0,(5.6-arm)*.16)):seasonal?1.03+1.75*clamp((range-3)/4,0,1)*clamp((18-Math.hypot(pos.x,pos.z+2.6))/7,0,1):1.03;
 const side=follow?Math.min(.61,arm*.149)*Math.min(1,cam.aspect):0;
 const focusX=pos.x+side*Math.cos(yaw),focusZ=pos.z-side*Math.sin(yaw);
 cam.position.set(focusX+arm*dx,pos.y+aim+.05+arm*Math.sin(pitch),focusZ+arm*dz);
 if(follow&&!combat&&arm<5.5&&Math.abs(p.z)<8&&Z===0)cam.position.y-=.12;
 cam.position.y=Math.max(cam.position.y,height(cam.position.x,cam.position.z)+.45);
 cam.lookAt(focusX+kick*Math.sin(clock*85),pos.y+aim+kick*Math.cos(clock*93),focusZ);kick*=Math.exp(-dt*23);cam.updateMatrixWorld();
 sun.position.set(pos.x-21,pos.y+(darkness?26:20),pos.z+(darkness?9:-12));sun.target.position.copy(pos);weather(pos);
 if(!isArena)scene.fog.density=[.023,.021,.034,.03,.023,.022,.028,.04,.037,.032][Z];
 for(let a of grove){a.rotation.y=yaw;a.rotation.x=-pitch*.38;const x=a.position.x-pos.x,z=a.position.z-pos.z;a.visible=!(x*dx+z*dz>0&&Math.abs(x*dz-z*dx)<2.5&&Math.hypot(x,z)<range)}
 for(let h of houses){let x=h.position.x-pos.x,z=h.position.z-pos.z;h.visible=!(x*dx+z*dz>0&&Math.abs(x*dz-z*dx)<3.4&&Math.hypot(x,z)<range+2)}
 if(sea){wellWater.offset.y=clock*.043;water.offset.x=clock*.022;water.offset.y=clock*.015;let a=sea.geometry.attributes.position;for(let j=0;j<a.count;j++)a.setY(j,.087*Math.sin(j*1.1+clock*1.3)+.057*Math.sin(j*.56-clock));a.needsUpdate=true;sea.geometry.computeVertexNormals()}
 marker.visible=false;
 for(const r of actors.values()){
 let a=r.a,own=a.id===p.id,selected=a.id===p.target;
 if(selected){marker.visible=true; marker.position.copy(r.root.position);marker.position.y+=.115}
 if(!r.root.visible)continue;
 if(a.bot&&!isArena&&Math.abs(a.x-pos.x)<.87&&Math.abs(a.z-pos.z)<.87)continue;
 if(own&&cinema&&!isArena&&!seasonal)continue;
 if(Marmara.dist(p,a)>(a.t==='mob'?10:a.bot?10:23)&&!selected)continue;
 if(a.t==='mob'&&!selected&&[0,1,4].includes(Z)&&p.z>-5&&a.z<-6)continue;
 let xy=screen(a.x,height(a.x,a.z)+(a.t==='stone'?3.76:a.owner||a.j===4?1.04:a.horse?3.64:a.t==='boss'?3.65:!r.arms?1.68:2.34),a.z);if(!xy)continue;
 if(a.bot&&!isArena&&(xy[0]>innerWidth-207&&xy[1]<380||xy[0]<240&&xy[1]<142))continue;
 let title=a.t?(a.t==='stone'?'Yankı Taşı':a.t==='boss'?lands[Z][3]:a.t==='guard'?'Taş Muhafızı':lands[Z][2]):a.owner?'Ganimet':a.name;
 html+='<span data-id="'+a.id+'" class="'+(own?'me':a.npc||a.owner?'npc':a.t?'beast':a.bot?'bot':'')+'" style="left:'+xy[0]+'px;top:'+xy[1]+'px">'+(a.j===0?'◆ ':'')+title+(a.bot?' · Bot':'')+(a.lv?' · '+a.lv:'')+(a.max&&a.hp<a.max?'<i style="--life:'+a.hp/a.max*100+'%"></i>':'')+'</span>'
 }
 if(!isArena)Meydan.spots.forEach(([x,z],j)=>{
 if(Math.hypot(x-p.x,z-p.z)>22)return;
 const xy=screen(x,height(x,z)+2.58,z);if(xy)html+='<span class="npc" style="pointer-events:none;left:'+xy[0]+'px;top:'+xy[1]+'px">✦ '+Meydan.landmarks[Z][j]+'</span>'
 });
 names.innerHTML=html;
 particles=particles.filter(f=>{
 f.age+=dt;if(f.age<0)return true;f.el.hidden=false;let t=f.age/.96;
 if(t>=1){f.el.remove();return false}
 if(f.el){let pt=screen(f.x,height(f.x,f.z)+1.7+t*1.9,f.z);if(pt)f.el.style.cssText='color:'+f.color+';left:'+pt[0]+'px;top:'+pt[1]+'px;opacity:'+(1-t*t)}

 return true});
 showGear(p);finish()
}
let drag=false,rightX=0,rightY=0,moved=false,holdAt=0;
// Dokunmatik: tek parmak sürükle kamera, iki parmak yakınlaştırma, kısa dokunuş yürü ya da hedef seç
const parmak=new Map();let ara=0,surdu=false;
// Lock the selected traveler at pointer-down, even if they keep walking.
let held='';
// A finger released above a freshly opened dialog can produce a second browser click on its first button.
let worldTouch=false;
window.addEventListener('pointerdown',e=>{worldTouch=e.pointerType==='touch'&&(e.target===canvas||names.contains(e.target))},true);
window.addEventListener('click',e=>{
 if(worldTouch&&e.detail!==0&&e.target.closest('dialog')){e.preventDefault();e.stopImmediatePropagation()}
 worldTouch=false
},true);
function travelerAt(e){
 if(!state||isArena)return '';
 let pick='',best=2;
 for(const a of state.others){
  const r=actors.get(a.id);if(!r?.root.visible)continue;
  const {x,y,z}=r.root.position,base=screen(x,y,z),head=screen(x,y+(a.horse?3.3:2.15),z);
  if(!base||!head)continue;
  const size=Math.abs(base[1]-head[1]),w=clamp(size*.21,16,92);
  if(e.clientY<head[1]-10||e.clientY>base[1]+9)continue;
  const d=Math.abs((base[0]+head[0])*.5-e.clientX)/w;
  if(d<=1&&d<best){best=d;pick=a.id}
 }
 return pick
}
function parmakIn(e){
 held=travelerAt(e);if(held)e.preventDefault();

 holdAt=e.timeStamp;canvas.setPointerCapture(e.pointerId);if(!parmak.size)surdu=false;parmak.set(e.pointerId,[e.clientX,e.clientY,e.clientX,e.clientY]);if(parmak.size>1){surdu=true;const [a,b]=[...parmak.values()];ara=Math.hypot(a[0]-b[0],a[1]-b[1])}}
function parmakGit(e){
 const a=parmak.get(e.pointerId);if(!a)return;const dx=e.clientX-a[0],dy=e.clientY-a[1];a[0]=e.clientX;a[1]=e.clientY;
 if(parmak.size>1){const [u,v]=[...parmak.values()],d=Math.hypot(u[0]-v[0],u[1]-v[1]);if(ara>20&&d>20)range=clamp(range*ara/d,2.84,23);ara=d;return}
 if(!surdu&&Math.hypot(a[0]-a[2],a[1]-a[3])<9)return;surdu=true;yaw-=dx*.0075;pitch=clamp(pitch+dy*.0055,.045,1.24)
}
function parmakKalk(e,sec){

 if(!parmak.delete(e.pointerId)||!sec||surdu||parmak.size)return;
 if(held&&(e.timeStamp-holdAt>=400||held!==state.p.duel))return click(held,0,0,true);
 dokunSec(e,false)
}
canvas.onpointercancel=e=>parmakKalk(e,false);
canvas.oncontextmenu=e=>e.preventDefault();canvas.onpointerdown=e=>{
 if(e.pointerType==='touch')return parmakIn(e);
 if(e.button===2){held=travelerAt(e);rightX=e.clientX;rightY=e.clientY;moved=false;drag=true;canvas.setPointerCapture(e.pointerId);return}
 dokunSec(e)
};
function dokunSec(e,context=false){
 ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam);
 let hit=ray.intersectObjects(targets,true)[0];if(hit){let a=hit.object;while(a&&!a.userData.id)a=a.parent;if(a)return click(a.userData.id,undefined,undefined,context)}
 if(context||isArena)return;hit=ray.intersectObject(ground)[0];if(hit)click('',hit.point.x,hit.point.z)
}
canvas.onpointermove=e=>{if(e.pointerType==='touch')return parmakGit(e);if(drag){if(Math.hypot(e.clientX-rightX,e.clientY-rightY)>5)moved=true;if(!moved)return;yaw-=e.movementX*.007;pitch=clamp(pitch+e.movementY*.005,.045,1.24)}};
canvas.onpointerup=e=>{if(e.pointerType==='touch')return parmakKalk(e,true);if(drag&&!moved){if(held)click(held,0,0,true);else dokunSec(e,true)}drag=false};canvas.onlostpointercapture=e=>{if(e.pointerType==='touch')return parmakKalk(e,false);drag=false};canvas.onwheel=e=>range=clamp(range+Math.sign(e.deltaY)*.84,2.84,23);
names.oncontextmenu=e=>e.preventDefault();
 names.onpointerdown=e=>{const id=e.target.closest('span')?.dataset.id;if(id)click(id,undefined,undefined,e.button===2||e.pointerType==='touch'&&state.others.some(a=>a.id===id)&&!isArena&&state.p.duel!==id)};
return {sync,draw,toggle,get cinema(){return cinema},celebrate,night,setQuality,get quality(){return quality},get yaw(){return yaw},reset(){yaw=.30;baseCam()}}
}

