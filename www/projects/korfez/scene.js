'use strict';
const T=THREE,V=T.Vector3,pi=Math.PI,TAU=2*pi,{sin,cos,hypot,abs,min,max,floor}=Math;
let seed=1007;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const pick=a=>a[floor(rnd()*a.length)],clamp=(x,a,b)=>max(a,min(b,x)),lerp=(a,b,t)=>a+(b-a)*t;
const scene=new T.Scene(),camera=new T.PerspectiveCamera(60,1,.055,830);
const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
document.body.prepend(renderer.domElement);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
let qualityLevel=0;
const touchDevice=matchMedia('(pointer:coarse)').matches;
let low=touchDevice;renderer.shadowMap.enabled=!low;
function resize(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setPixelRatio(min(devicePixelRatio,(low?870:1800)/innerWidth)*(low&&qualityLevel===3?.82:1));renderer.setSize(innerWidth,innerHeight)}
onresize=resize;resize();
scene.fog=new T.FogExp2(0xe7a092,.0068);
const skyLight=new T.HemisphereLight(0xfff2ff,0xcca8aa,1.68),streetLights=[];scene.add(skyLight);
const sun=new T.DirectionalLight(0xffcc88,2.25);scene.add(sun,sun.target);
 const bounce=new T.DirectionalLight(0xffe0c8,.63);bounce.position.set(14,9,18);scene.add(bounce);
sun.castShadow=true;sun.shadow.mapSize.set(low?768:1536,low?768:1536);
Object.assign(sun.shadow.camera,{left:-38,right:38,bottom:-38,top:38,near:1,far:200});
sun.shadow.normalBias=.026;sun.shadow.bias=-.00022;
const staticCells=[],cityBatches=[];let previousLightX=Infinity,previousLightZ=Infinity;
function illuminate(x,z){
 if(Math.abs(previousLightX-x)+Math.abs(previousLightZ-z)>5){
  previousLightX=x;previousLightZ=z;
  for(const cell of staticCells)cell.visible=false;
  for(let b of cityBatches){
   const {center,radius}=b.boundingSphere;
   const distance2=(center.x-x)**2+(center.z-z)**2;
   if(b.userData.small&&touchDevice){
    const limit=radius*.55+(45-qualityLevel*4);
    b.visible=distance2<limit*limit
   }else{
    b.visible=distance2<(radius+(low?(touchDevice?139-qualityLevel*12:184-qualityLevel*24):298))**2
   }
   if(b.visible&&b.parent!==scene)b.parent.visible=true
  }
 }
 sun.position.set(x-56,39,z-60);sun.target.position.set(x,0,z)}
function group(p,x=0,y=0,z=0){let g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
const cube=new T.BoxGeometry(),orb=new T.SphereGeometry(1,12,9),pole=new T.CylinderGeometry(1,1,1,10),cone=new T.ConeGeometry(1,1,20),plane=new T.PlaneGeometry(),tiny=new T.OctahedronGeometry();
const mats=new Map(),fixed=group(scene),walls=[],blocks=[];
function mat(c){if(c.isMaterial)return c;if(!mats.has(c))mats.set(c,typeof c==='string'&&c[0]==='!'?new T.MeshBasicMaterial({color:'#'+c.slice(1)}):new T.MeshStandardMaterial({color:c,roughness:.79}));return mats.get(c)}
function mesh(p,geo,c,x,y,z,w=1,h=1,d=1){
 let a=new T.Mesh(geo,mat(c));p.add(a);a.position.set(x,y,z);a.scale.set(w,h,d);a.castShadow=a.receiveShadow=!a.material.isMeshBasicMaterial;return a
}
const box=(p,c,...a)=>mesh(p,cube,c,...a),ball=(p,c,...a)=>mesh(p,orb,c,...a),cyl=(p,c,x,y,z,r,h)=>mesh(p,pole,c,x,y,z,r,h,r);
function rod(p,c,a,b,r){let v=new V(...a),u=new V(...b),m=v.clone().lerp(u,.5),o=cyl(p,c,m.x,m.y,m.z,r,v.distanceTo(u));o.quaternion.setFromUnitVectors(new V(0,1,0),u.sub(v).normalize());return o}
function wall(x,z,w,d,h=3){walls.push({x,z,w:w/2,d:d/2,h})}
function canvasTex(w,h,draw){let a=document.createElement('canvas');a.width=w;a.height=h;draw(a.getContext('2d'),w,h);let t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;t.anisotropy=touchDevice?2:4;return t}
const floorMats=new Map();
function floorMat(color,type,u,v){
 const key=color+'|'+type+'|'+u+'|'+v;
 if(floorMats.has(key))return floorMats.get(key);
 const hex=parseInt(color.slice(1),16),r0=(hex>>16)&255,g0=(hex>>8)&255,b0=hex&255;
 let t=canvasTex(256,256,(c,w,h)=>{
  const img=c.createImageData(w,h),d=img.data;
  const tileVar=new Float32Array(128);
  for(let i=0;i<128;i++)tileVar[i]=rnd()*18;
  for(let py=0;py<h;py++){
   const row=py>>4,yIn=py&15,shift=(row&1)*16;
   for(let px=0;px<w;px++){
    const idx=(py*w+px)*4,xOff=(px+shift)&31,col=((px+shift)>>5)&7;
    const edge=type&&(yIn===0||xOff===0);
    const tint=type?tileVar[(row&15)*8+col]:0;
    const n=(rnd()-.5)*18;
    const scale=edge?.78:1;
    d[idx]=clamp((r0+tint)*scale+n,0,255);
    d[idx+1]=clamp((g0+tint*.85)*scale+n,0,255);
    d[idx+2]=clamp((b0+tint*.7)*scale+n,0,255);
    d[idx+3]=255
   }
  }
  c.putImageData(img,0,0)
 });
 t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(u,v);
 const m=new T.MeshStandardMaterial({map:t,roughness:.83});
 floorMats.set(key,m);return m
}
function slab(c,x,y,z,w,d){let o=mesh(scene,plane,c,x,y,z,w,d);o.rotation.x=-pi/2;o.castShadow=false;o.updateMatrix();o.matrixAutoUpdate=false;o.matrixWorldAutoUpdate=false;return o}
const glowTex=canvasTex(128,128,c=>{let g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'white');g.addColorStop(.19,'#ffffff75');g.addColorStop(.5,'#ffffff27');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,128,128)});
const pendingGlows=[],staticGlowMeshes=[];
const glowBatchMat=new T.ShaderMaterial({
 uniforms:{map:{value:glowTex}},
 defines:touchDevice?{TOUCH_CULL:1}:{},
 transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:`varying vec2 vUv;
varying vec3 vCol;
void main(){
 vUv=uv;
#ifdef USE_INSTANCING_COLOR
 vCol=instanceColor;
#else
 vCol=vec3(1.0);
#endif
 vec4 mv=modelViewMatrix*instanceMatrix*vec4(0.0,0.0,0.0,1.0);
 float s=length(vec3(instanceMatrix[0][0],instanceMatrix[0][1],instanceMatrix[0][2]));
#ifdef TOUCH_CULL
 if(-mv.z>48.0)s=0.0;
#endif
 mv.xy+=position.xy*s;
 gl_Position=projectionMatrix*mv;
}`,
 fragmentShader:`uniform sampler2D map;
varying vec2 vUv;
varying vec3 vCol;
void main(){
 vec4 t=texture2D(map,vUv);
 gl_FragColor=vec4(vCol*t.rgb,t.a);
#include <colorspace_fragment>
}`
});
function makeGlowBatch(list,parent=scene){
 const m=new T.InstancedMesh(plane,glowBatchMat,list.length),mat4=new T.Matrix4(),col=new T.Color(),q=new T.Quaternion(),posV=new V(),scV=new V();
 for(let i=0;i<list.length;i++){
  const g=list[i];
  posV.set(g.x,g.y,g.z);scV.set(g.size,g.size,g.size);
  mat4.compose(posV,q,scV);m.setMatrixAt(i,mat4);
  col.setHex(g.color).multiplyScalar(g.opacity);m.setColorAt(i,col)
 }
 m.computeBoundingSphere();m.matrixAutoUpdate=false;m.matrixWorldAutoUpdate=false;
 parent.add(m);return m
}
function flushStaticGlows(){
 if(!pendingGlows.length)return;
 staticGlowMeshes.push(makeGlowBatch(pendingGlows.splice(0),scene))
}
function glow(p,x,y,z,color,size,opacity=.72){
 if(p===scene){pendingGlows.push({x,y,z,color,size,opacity});return {position:new V(x,y,z),scale:new V(size,size,size),visible:true}}
 let a=new T.Sprite(new T.SpriteMaterial({color,map:glowTex,opacity,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));a.scale.setScalar(size);a.position.set(x,y,z);p.add(a);return a
}
const shadeMat=new T.MeshBasicMaterial({map:glowTex,transparent:true,depthWrite:false,color:0x100a22,opacity:.93});
function shade(p,w,d){let o=mesh(p,plane,shadeMat,0,.041,0,w,d);o.rotation.x=-pi/2}
const signs=new Map(),signPages=[];
function sign(p,name,x,y,z,w,h,color='#ff5279',angle=-pi/2,bg='#201835'){
 let key=name+color+bg;
 if(!signs.has(key)){
  let page=signPages.at(-1);
  if(!page||page.count>=48){
   const cv=document.createElement('canvas');cv.width=2048;cv.height=1024;
   const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=touchDevice?2:4;
   page={cv,c:cv.getContext('2d'),tex,mat:new T.MeshBasicMaterial({map:tex,side:T.DoubleSide}),count:0};
   signPages.push(page)
  }
  const slot=page.count++,col=slot%4,row=floor(slot/4),px=col*512,py=row*85,pw=512,ph=85,c=page.c;
  c.save();c.translate(px,py);c.scale(pw/768,ph/160);
  c.fillStyle=bg;c.fillRect(0,0,768,160);c.strokeStyle=color;c.lineWidth=4;c.strokeRect(6,6,756,148);
  c.fillStyle=color;c.shadowColor=color;c.shadowBlur=22;c.textAlign='center';c.textBaseline='middle';c.font='italic 900 97px Segoe UI, Arial';c.fillText(name,384,74,714);c.shadowBlur=5;c.fillStyle='#fff5da';c.fillText(name,384,74,714);
  c.restore();page.tex.needsUpdate=true;
  const g=plane.clone(),uv=g.attributes.uv;
  const u0=(px+2)/2048,u1=(px+pw-2)/2048,vTop=1-(py+2)/1024,vBot=1-(py+ph-2)/1024;
  for(let i=0;i<uv.count;i++)uv.setXY(i,lerp(u0,u1,uv.getX(i)),lerp(vBot,vTop,uv.getY(i)));
  signs.set(key,{geo:g,mat:page.mat})
 }
 const entry=signs.get(key),a=mesh(p,entry.geo,entry.mat,x,y,z,w,h);a.rotation.y=angle;return a
}
// The horizon and water use the same solar direction.
const timeU={value:0},nightU={value:0},dayU={value:0},vert='varying vec3 wp;void main(){vec4 p=modelMatrix*vec4(position,1.);wp=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}';
function shader(geo,source){let a=new T.Mesh(geo,new T.ShaderMaterial({side:T.DoubleSide,uniforms:{t:timeU,night:nightU,noon:dayU},vertexShader:vert,fragmentShader:`
 varying vec3 wp;uniform float t;uniform float night;uniform float noon;
 float hash(vec2 p){return fract(sin(dot(p,vec2(32.52,81.45)))*4375.7);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){vec3 d=normalize(wp-cameraPosition);vec3 sun=normalize(vec3(-.44,.125,-1.));float dist=length(d-sun);
 `+source+'}'}));scene.add(a);return a}
const sky=shader(new T.SphereGeometry(620,low?22:40,low?14:24),`
 float y=max(0.,d.y);
 vec3 c=mix(vec3(1.,.68,.53),vec3(.96,.38,.53),smoothstep(0.,.24,y));
 c=mix(c,vec3(.22,.20,.48),smoothstep(.15,.58,y));
 c=mix(c,vec3(.075,.12,.27),smoothstep(.5,.95,y));
 vec2 q=d.xz/(y+.07)*vec2(1.8,5.)+t*.002;
 float f=${touchDevice?'noise(q)*.68+.32*noise(q*2.)':'noise(q)*.5+.27*noise(q*2.)+.14*noise(q*4.)+.09*noise(q*9.)'};
 c=mix(c,vec3(.99,.61,.61),smoothstep(.52,.77,f)*smoothstep(.06,.25,y)*.52);
 c+=vec3(.34,.29,.075)*exp(-dist*4.)+vec3(.28,.26,.12)*exp(-dist*19.);
 c=mix(c,vec3(1.,.998,.82),1.-smoothstep(.050,.051,dist));
 c=mix(c,mix(vec3(.71,.85,.95),vec3(.17,.47,.82),smoothstep(.0,.72,y))+.25*smoothstep(.48,.86,f),noon);
 float star=step(.999,hash(floor(d.xz/(.26+abs(d.y))*590.)))*smoothstep(.06,.4,y);
 vec3 nightSky=mix(vec3(.34,.19,.35),vec3(.032,.052,.145),smoothstep(.0,.48,y))+star;
 c=mix(c,nightSky,night);
 gl_FragColor=vec4(c,1.);`);
const water=shader(new T.PlaneGeometry(31000,31000),`
 vec2 q=wp.xz*vec2(.53,2.9);float n=${touchDevice?'1.2*noise(q+t*.46)+.5*noise(q*2.7-t*.86)':'noise(q+t*.46)+.46*noise(q*2.7-t*.86)+.24*noise(q*6.+t)'};
 float h=abs(d.y);float light=abs(d.x-sun.x+(n-.82)*.24);
 vec3 c=mix(vec3(.08,.32,.40),vec3(.98,.52,.46),pow(1.-h,12.));
 c=mix(c,vec3(.11,.56,.61),h*.75)+(n-.86)*.17;
 c+=vec3(1.,.74,.32)*exp(-light*15.)*(.12+smoothstep(.84,1.11,n)*1.45);
 c=mix(c,vec3(.029,.095,.16)+vec3(.054,.038,.08)*n+vec3(.53,.4,.36)*exp(-light*20.)*smoothstep(1.08,1.31,n),night);
 c=mix(c,vec3(.12,.49,.62)+.135*(n-.8)+vec3(.31,.36,.39)*pow(1.-h,9.),noon);
 gl_FragColor=vec4(c,1.);`);water.rotation.x=-pi/2;water.position.y=-.65;
for(let i=0;i<105;i++){let a=i*2.4,r=1240+rnd()*160,h=12+rnd()*33;if(sin(a)<0&&cos(a)<0)h*=.42;ball(fixed,0x534064,sin(a)*r,-7,cos(a)*r,68,h,55)}
const roadsX=[0,48,96,144],roadsZ=[-144,-90,-36,18,72];
slab(surface('asphalt_02',26,39,0xb1b2c0),70,0,-36,152,228);
slab(surface('pavement_02',1.64,41),-10,.025,-36,9,228);
box(fixed,0x876b6a,-14.4,-.73,-36,.3,1.5,228);
for(let x of roadsX)for(let z=-143;z<77;z+=5)if(roadsZ.every(b=>abs(z-b)>6))box(fixed,0xf4dba8,x,.009,z,.13,.014,2.5);
for(let z of roadsZ)for(let x=7;x<144;x+=5)if(roadsX.every(b=>abs(x-b)>6))box(fixed,0xf4dba8,x,.009,z,2.4,.014,.11);
for(let s of [-1,1])box(fixed,0xe7d4bb,5.23*s,.01,-36,.1,.012,227);
for(let z of roadsZ)for(let k=-4;k<=4;k++)box(fixed,0xf1dbbd,k,.008,z+6,.58,.012,2.1);
const dark=0x272237,cream=0xf1dbb1,ice='!68fff1',pink='!ff4276',gold='!ffda84';
function lamp(x,z){streetLights.push({x,z});
 cyl(fixed,dark,x,2.22,z,.072,4.45);cyl(fixed,dark,x,.42,z,.145,.84);cyl(fixed,0x957148,x,4.32,z,.22,.11);
 ball(fixed,'!ffedb6',x,4.59,z,.22,.28,.22);glow(scene,x,4.59,z,0xffab50,2.6);wall(x,z,.27,.27,5)
}
function palm(x,z,h){
 let b=group(fixed,x,0,z);let lean=.42;
 rod(b,surface('bark_willow_02',1,4),[0,0,0],[lean,h,0],.188);wall(x,z,.46,.46,h);
 for(let j=0;j<12;j++)cyl(b,0x533739,lean*j/12,h*j/12,0,.2,.055);
 palmCanopy(b,h);
}
function bench(x,z){for(let k=0;k<4;k++)box(fixed,0x9c573b,x+k*.125,.49,z,.105,.075,1.9);
 for(let k=0;k<3;k++)box(fixed,0x955036,x,.65+k*.14,z,.09,.113,1.9);
 for(let k of [-.72,.72])box(fixed,dark,x+.2,.24,z+k,.41,.48,.09);wall(x+.2,z,.6,1.95,1)}
for(let z=-142;z<77;z+=12){
 if(abs(z+63)>6){palm(-12.3,z,5+rnd()*2.4);bench(-12,z+3);lamp(-6.12,z+2)}
 if(roadsZ.every(v=>abs(v-z)>6))lamp(6.2,z);
}
for(let z=-149;z<78;z+=3)if(abs(z+63)>4){
 cyl(fixed,dark,-14,.48,z,.045,.96);for(let y of [.42,.94])box(fixed,dark,-14,y,z+1.5,.052,.053,3.05)}
// Jetty with mooring posts, small craft and a distant island.
for(let i=0;i<68;i++)box(fixed,pick([0x906258,0x9b6959,0xae7761]),-14.5-i*.34,-.118,-63,.327,.27,6.6);
for(let i=0;i<6;i++)for(let s of [-1,1]){cyl(fixed,0x543239,-16-4*i,-.51,-63+s*3.18,.18,2.1);if(i%2===1)lamp(-16-4*i,-63+s*3.18)}
function boat(x,z){
 let b=group(fixed,x,-.42,z);b.rotation.y=rnd()*.48;
 ball(b,cream,0,0,0,1.22,.65,3.44);ball(b,0x254865,0,.22,0,1.15,.52,3.31);box(b,cream,0,.8,0,1.56,.74,2.15);box(b,dark,0,1.1,0,1.63,.38,2.22);box(b,cream,0,1.36,0,1.98,.14,2.6);cyl(b,dark,0,2.66,0,.03,3);
}
for(let i=0;i<13;i++)boat(-21-rnd()*28,-133+i*16);
coastIsland();
const shops=['Kordon','YAKAMOZ','MİMOZA','Lodos','Ada Palas','MERCAN','GÜNEŞ','Marina','YELKEN','Duru','MARTI','Poyraz'];
function building(x,z,w,d,i){
 let n=2+floor(rnd()*4),h=3.8+n*3.05,p=group(fixed,x,0,z),c=pick([0xf8b38d,0xd07770,0x96c2bb,0xf7d29a,0xa486a2,0xd6c3b9]),accent=i%2?pink:ice;
 blocks.push([x,z,w,d]);wall(x,z,w,d,h);
 box(p,c,0,h/2,0,w,h,d);box(p,0x955453,0,h+.27,0,w+.5,.35,d+.5);
 box(p,cream,0,h,0,w+.76,.25,d+.76);box(p,0x85575d,1,h+.9,2,3,1.4,2);
 for(let side=0;side<4;side++){
  let a=group(p),len=side%2?w:d,t=-(side%2?d:w)/2;a.rotation.y=side*pi/2;
  facadePanel(a,i+Math.floor(side/2),len,t,h);
  if(side===0||side===3){
      if(x<42||side===3)sign(a,shops[(i+side)%shops.length],t-1.5,3.53,0,6.8,1.18,i%2?'#ff4278':'#1fffea');

  }
 }
 if(x<20){
  box(p,accent,-w/2-.45,h+.1,0,.11,.17,d+.7);
  if(i%3===0){let s=sign(p,'OTEL',-w/2-1.6,8,d/2,5.8,1.34,'#ff4689',0);s.rotateZ(pi/2)}
  glow(scene,x-w/2-1.75,3.35,z,i%2?0xff2377:0x47fffb,6,.32);
 }
}
let lot=0;
for(let i=0;i<3;i++)for(let j=0;j<4;j++){
 let x=24+i*48,z=-117+54*j;
 let ps=mesh(fixed,plane,surface('pavement_02',6.17,7.17,0xd9d0c6),x,.02,z,37,43);ps.rotation.x=-pi/2;ps.castShadow=false;
 if(i===0&&j===1)continue;
 for(let a of [-1,1])for(let b of [-1,1])building(x+7.7*a,z+9.25*b,14.9,17.8,lot++);
}
for(let i=0;i<12;i++){let x=i*13;if(i===4||i===3)continue;box(fixed,0x997577,x,4,-163,12,8+rnd()*5,15);box(fixed,0x7a6969,161,4,68-i*19,16,8+rnd()*7,17)}
for(let i=0;i<9;i++)palm(7.6,-139+i*25,6.5);
function winterPine(p){
 // Folded sprays, irregular evergreen tips, parcels and hanging baubles.
 const oldSeed=seed;seed=2027;
 const tips=[],colors=[];
 const face=(a,b,c,tint)=>{
  tips.push(...a,...b,...c);
  const color=new T.Color(tint);for(const k of [.57,.87,1])colors.push(color.r*k,color.g*k,color.b*k)
 };
 for(let i=0;i<38;i++){
  let h=.85+i*.19,rad=(8.58-h)*.337,n=Math.ceil(8+rad*26);
  for(let j=0;j<n;j++){
   const a=j*TAU/n+i*2.4,r=rad*(.94+.098*rnd()),y=h+rnd()*.19;
   const pt=(d,b,t)=>[d*cos(b),t,d*sin(b)];
   const root=pt(r*.73,a,y+.43),peak=pt(r*.95,a,y+.15);
   for(let k=-2;k<=2;k++){
    let b=a+k*.049/r,tip=pt(r*(.969+.07*rnd()),b,y-.12*rnd());
    const col=pick([0x1a6144,0x29613c,0x247558,0x1d5337,0x437649]);
    face(root,tip,pt(r*.92,b+.064/r,y+.046),col);face(peak,pt(r*.91,b-.047/r,y+.044),tip,col)
   }
  }
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(tips,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();
 const pine=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}));
 pine.position.set(20,0,-63);pine.castShadow=pine.receiveShadow=true;pine.updateMatrix();pine.matrixAutoUpdate=false;pine.matrixWorldAutoUpdate=false;scene.add(pine);
 const bauble=new T.SphereGeometry(1,9,7);
 for(let k=0;k<98;k++){
  let y=1.29+6.41*(k/98),r=(8.66-y)*.349,a=k*2.392;
  let x=r*cos(a),z=r*sin(a),s=.058+.072*rnd();
  mesh(p,bauble,pick([0xb81231,0xe9ab37,0xe43624,0xffdfaf]),x,y,z,s,s,s);
  box(p,gold,x,y+s,z,.035,.046,.035)
 }
 for(let i=0;i<26;i++){
  const a=TAU*i/26,g=group(p,2.65*cos(a),0,2.65*sin(a)),h=.62+.72*rnd(),w=.36+.22*rnd();
  g.rotation.y=-a;
  box(g,pick([0xdc2837,0x2054a3,0xf4c674,0x7c1637]),0,h/2,0,w,h,w);
  for(let k=0;k<2;k++)box(g,0xffd174,0,h/2,0,k?w+.01:.078,h+.015,k?.078:w+.01)
 }
 seed=oldSeed
}
function market(){
 let p=group(fixed,20,0,-63);wall(20,-63,6.4,6.4,8);winterPine(p);
 for(let i=0;i<7;i++)mesh(p,cone,i%2?0x145544:0x1e473c,0,1.7+i*.91,0,2.74-i*.326,3.25,2.74-i*.326);
 const bead=new T.SphereGeometry(1,8,6);
 for(let k=0;k<340;k++){
  let t=k/340,r=(1-t)*2.71+.15,y=.72+t*7.03,a=t*34;
  mesh(p,bead,0xb41c3c,r*cos(a),y,r*sin(a),.099,.098,.099);
  let s=k%6?.055:.16;mesh(p,tiny,k%6?gold:pick([gold,pink,'!fffacc']),r*cos(a+2),y,r*sin(a+2),s,s,s)
 }
 for(let i=0;i<5;i++){let a=i*TAU/5;rod(p,gold,[0,8.75+.64*cos(a),.64*sin(a)],[0,8.75+.64*cos(a+2.51),.64*sin(a+2.51)],.067)}
 glow(scene,20,8.75,-63,0xffbe53,4.1);
 for(let i=0;i<4;i++){let a=group(p);a.rotation.y=i*pi/2;
  for(let j=-3;j<=3;j+=.23)box(a,0xcb243a,-3.12,.57,j,.09,1.12,.135);
  for(let y of [.27,.86])box(a,0x941b35,-3.08,y,0,.09,.09,6.2);
  sign(a,'2 0 2 7',-3.24,.75,0,4,1.07,'#ffb341',-pi/2,'#830f2b')
 }
 for(let i=0;i<12;i++){
  let a=TAU*i/12,x=13*cos(a),z=17*sin(a);
  cyl(p,dark,x,2.7,z,.049,5.4);wall(20+x,-63+z,.12,.12);
  for(let j=0;j<=31;j++){
   let k=j/31,y=8.21-2.88*k-1.65*sin(pi*k);
   mesh(p,tiny,'!ffe39c',x*k,y,z*k,.068,.11,.068);
   if(j%8===0)glow(scene,20+x*k,y,-63+z*k,0xffbf65,.78);
  }
 }
 for(let i=0;i<5;i++){
  let z=-77+7*i,b=group(fixed,34,0,z);wall(34,z,3,4);
  box(b,0x854a36,0,1.32,0,2.9,2.64,4);box(b,'!ffba60',-1.47,1.72,0,.07,1.37,3.52);
  box(b,0xbf2033,-1.7,.58,0,.68,1.15,4);
  for(let s of [-1,1]){let m=box(b,0x77383a,0,3.14,s*1.09,4,.2,2.65);m.rotation.x=s*.48;
   rod(b,gold,[-2.01,3.79,0],[-2.01,2.55,2.28*s],.043)}
  for(let j=-1.7;j<=1.7;j+=.34)ball(b,pick([0xce2233,0x408b5e,0x65384d]),-1.74,1.31,j,.14,.16,.14)
  glow(scene,31.7,2,-63+7*i-14,0xff9131,3);
 }
 for(let s of [-1,1]){palm(12,-63+s*12,6.3);palm(29,-63+s*17,7.6)}
}
market();
// Merge static meshes sharing a material per spatial cell, splitting small props for mobile distance culling.
const batchStdMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.79});
const batchBasicMat=new T.MeshBasicMaterial({vertexColors:true});
const _mN=new T.Matrix3();
function mergeStaticList(list,material,mode){
 let totalVerts=0,totalIdx=0,cast=false,recv=false;
 for(let i=0;i<list.length;i++){
  const o=list[i],g=o.geometry;
  totalVerts+=g.attributes.position.count;
  totalIdx+=g.index?g.index.count:g.attributes.position.count;
  if(o.castShadow)cast=true;if(o.receiveShadow)recv=true
 }
 const pos=new Float32Array(totalVerts*3),norm=new Float32Array(totalVerts*3);
 const useCol=mode==='color',useUV=!useCol;
 const col=useCol?new Float32Array(totalVerts*3):null;
 const uv=useUV?new Float32Array(totalVerts*2):null;
 const idx=totalVerts>65535?new Uint32Array(totalIdx):new Uint16Array(totalIdx);
 let vOff=0,iOff=0;
 for(let k=0;k<list.length;k++){
  const o=list[k],g=o.geometry,pAttr=g.attributes.position,nAttr=g.attributes.normal,uAttr=useUV?g.attributes.uv:null;
  const pArr=pAttr.array,nArr=nAttr?nAttr.array:null,uArr=uAttr?uAttr.array:null;
  const m4=o.matrixWorld,e=m4.elements,count=pAttr.count,flip=m4.determinant()<0;
  const e0=e[0],e1=e[1],e2=e[2],e4=e[4],e5=e[5],e6=e[6],e8=e[8],e9=e[9],e10=e[10],e12=e[12],e13=e[13],e14=e[14];
  _mN.getNormalMatrix(m4);
  const nm=_mN.elements,n0=nm[0],n1=nm[1],n2=nm[2],n3=nm[3],n4=nm[4],n5=nm[5],n6=nm[6],n7=nm[7],n8=nm[8];
  const c=o.material.color,cr=c?c.r:1,cg=c?c.g:1,cb=c?c.b:1;
  const fi=mode==='facade'?o.material.userData.facadeIndex:-1;
  const ox=fi>=0?(fi%2)*.5+.0035:0,oy=fi>=0?(fi<2?.5:0)+.0035:0;
  for(let i=0;i<count;i++){
   const si=i*3,vi=(vOff+i)*3;
   const x=pArr[si],y=pArr[si+1],z=pArr[si+2];
   pos[vi]=e0*x+e4*y+e8*z+e12;
   pos[vi+1]=e1*x+e5*y+e9*z+e13;
   pos[vi+2]=e2*x+e6*y+e10*z+e14;
   if(nArr){
    const nx=nArr[si],ny=nArr[si+1],nz=nArr[si+2];
    const tx=n0*nx+n3*ny+n6*nz,ty=n1*nx+n4*ny+n7*nz,tz=n2*nx+n5*ny+n8*nz;
    const inv=1/(Math.hypot(tx,ty,tz)||1);
    norm[vi]=tx*inv;norm[vi+1]=ty*inv;norm[vi+2]=tz*inv
   }else{norm[vi]=0;norm[vi+1]=1;norm[vi+2]=0}
   if(useCol){col[vi]=cr;col[vi+1]=cg;col[vi+2]=cb}
   if(useUV){
    const ui=(vOff+i)*2,su=i*2,ux=uArr?uArr[su]:0,uy=uArr?uArr[su+1]:0;
    uv[ui]=fi>=0?ux*.493+ox:ux;uv[ui+1]=fi>=0?uy*.493+oy:uy
   }
  }
  if(g.index){
   const gArr=g.index.array,gLen=g.index.count;
   if(flip){
    for(let i=0;i<gLen;i+=3){
     idx[iOff++]=vOff+gArr[i];idx[iOff++]=vOff+gArr[i+2];idx[iOff++]=vOff+gArr[i+1]
    }
   }else{
    for(let i=0;i<gLen;i++)idx[iOff++]=vOff+gArr[i]
   }
  }else if(flip){
   for(let i=0;i<count;i+=3){idx[iOff++]=vOff+i;idx[iOff++]=vOff+i+2;idx[iOff++]=vOff+i+1}
  }else{
   for(let i=0;i<count;i++)idx[iOff++]=vOff+i
  }
  vOff+=count
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.BufferAttribute(pos,3));
 geo.setAttribute('normal',new T.BufferAttribute(norm,3));
 if(useCol)geo.setAttribute('color',new T.BufferAttribute(col,3));
 if(useUV)geo.setAttribute('uv',new T.BufferAttribute(uv,2));
 geo.setIndex(new T.BufferAttribute(idx,1));
 geo.computeBoundingSphere();
 const b=new T.Mesh(geo,material);
 b.castShadow=cast;b.receiveShadow=recv;b.boundingSphere=geo.boundingSphere;
 b.matrixAutoUpdate=false;b.matrixWorldAutoUpdate=false;
 return b
}
function batch(root){
 root.updateMatrixWorld(true);
 const regional=!!root.userData.cell;
 const cellSize=root.userData.cell||40;
 const groups=new Map();
 root.traverse(o=>{
  if(!o.isMesh)return;
  const m=o.material,e=o.matrixWorld.elements;
  const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();
  const bb=g.boundingBox;
  const bw=(bb.max.x-bb.min.x)*hypot(e[0],e[1],e[2]);
  const bh=(bb.max.y-bb.min.y)*hypot(e[4],e[5],e[6]);
  const bd=(bb.max.z-bb.min.z)*hypot(e[8],e[9],e[10]);
  const span=max(bw,bh,bd);
  const isLong=!regional&&span>60;
  const isSmall=touchDevice&&!regional&&!m.map&&span<2.2&&max(bw*bh,bw*bd,bh*bd)<2.5;
  let matKey,targetMat,mode;
  if(m.userData.facadeIndex!==undefined){matKey='facade';targetMat=facadeBatchMaterial();mode='facade'}
  else if(!m.map){matKey=m.isMeshBasicMaterial?'basic':'std';targetMat=m.isMeshBasicMaterial?batchBasicMat:batchStdMat;mode='color'}
  else{matKey='map:'+m.id;targetMat=m;mode='uv'}
  const key=matKey+'|'+(isLong?2:isSmall?1:0)+'|'+floor(e[12]/cellSize)+'|'+floor(e[14]/cellSize);
  let bucket=groups.get(key);
  if(!bucket)groups.set(key,bucket={list:[],targetMat,mode,isSmall});
  bucket.list.push(o)
 });
 for(const {list,targetMat,mode,isSmall} of groups.values()){
  const b=mergeStaticList(list,targetMat,mode);
  b.userData.small=isSmall;
  cityBatches.push(b);scene.add(b)
 }
 scene.remove(root);root.clear()
}
batch(fixed);

// Separate interior cells, with doorways on the west side of three blocks.
const rooms=[[-0+7.55,38.25,'Güvenli ev','Safe house'],[7.55,-12.75,'Ozan’ın atölyesi','Ozan’s workshop'],[55.55,-66.75,'Beşir’in ofisi','Beşir’s office'],[7.37,28.6,'Lodos Giyim','Lodos Clothing'],[42,9,'Körfez Boya','Coast Customs'],[7.55,-117,'Kordon Kafe','Kordon Café']];
const inside=group(scene);
for(let i=0;i<rooms.length;i++){
 let [x,z,label]=rooms[i],u=310+30*i,p=group(inside,u,0,0),wood=0x83513f,paint=[0x5d8387,0x576475,0x443451,0x815858,0x3f515b,0x695747][i];
 p.userData.roomIndex=i;
 box(inside,wood,x+(i===4?-.85:.85),1.4,z,.13,2.8,1.9);sign(inside,label,x+(i===4?-.24:.24),2.38,z,1.85,.43,'#fff4b4',i===4?pi/2:-pi/2);glow(scene,x+.25,2,z,0xffcc77,2);
 slab(floorMat(i===1?'#928989':'#ac7960',1,2,2),u,0,0,12,12);
 box(p,cream,0,4.49,0,12,.18,12);
 for(let s of [-1,1]){
  box(p,paint,s*6,2.22,0,.2,4.44,12);box(p,paint,0,2.22,s*6,12,4.44,.2);
  box(p,wood,s*5.8,.145,0,.1,.29,12);box(p,wood,0,.145,s*5.8,12,.29,.1);
  box(p,wood,4.82,.56,3*s,1.5,1.12,2.22);
  wall(u+4.82,3*s,1.5,2.22,1.13);
  for(let k=0;k<3;k++){box(p,0xad7753,4.04,.2+k*.34,3*s,.07,.31,2.17);box(p,metalColor(),3.98,.2+k*.34,3*s,.06,.06,.33)}
  lampInside(s*3.8,s*3.7);
 }
 function metalColor(){return 0xe9b474}
 function lampInside(x,z){let l=new T.PointLight(0xffbd78,15,9);l.position.set(x,3.35,z);p.add(l);cyl(p,wood,x,4,z,.03,.81);cyl(p,gold,x,3.52,z,.34,.31)}
 box(p,wood,0,1.4,5.84,1.97,2.8,.1);box(p,metalColor(),.71,1.15,5.74,.09,.13,.12);
 sign(p,label,0,3.07,-5.84,4.8,.9,i===2?'#ff4466':'#69ead2',0);
 box(p,i===2?0x662c40:0x224052,0,.015,0,6.7,.025,5.53);box(p,0xd19c6e,0,.031,0,6.27,.012,5.1);box(p,0x443348,0,.042,0,6.12,.012,4.94);
 for(let j=-2;j<=2;j++)box(p,0x966040,-4.97,1.5+j*.58,-3,1,.09,4);
 for(let k=0;k<51;k++)box(p,pick([0x864537,cream,dark,0x376270]),-4.88,.55+k%5*.58,-4.8+floor(k/5)*.34,.63,.36,.29);
 wall(u-4.97,-3,1,4,3);
 if(i===0){
  box(p,wood,-1.7,.35,-4.13,3.32,.7,3.34);box(p,0xf0e0cf,-1.7,.84,-4.13,3.31,.31,3.34);box(p,0xa13f4e,-1.7,1,-3.65,3.34,.13,2.17);
  for(let x of [-2.45,-.94])ball(p,cream,x,1.08,-5.14,.66,.16,.37);wall(u-1.7,-4.13,3.35,3.35,1.11);
  box(p,wood,2.84,1.49,-5,3,2.98,1.32);wall(u+2.84,-5,3,1.32);
  for(let x of [2.2,3.51])box(p,0xb17c5b,x,1.52,-4.29,1.21,2.71,.088);
 }else{
  box(p,wood,0,1,-3.36,5,.19,1.62);wall(u,-3.36,5,1.62,1.14);
  for(let s of [-1,1])box(p,dark,s*2,.5,-3.36,.23,1,1.29);
  if(i===1)for(let k=0;k<4;k++){cyl(p,0x25212c,3,.22+k*.41,.1,.82,.391);cyl(p,0x616570,3,.23+k*.41,.1,.59,.401);if(!k)wall(u+3,0,1.64,1.64,1.7)}
  else{box(p,dark,0,1.68,-3.44,1.74,.92,.11);box(p,ice,0,1.68,-3.37,1.64,.82,.01);cyl(p,dark,0,1.26,-3.44,.066,.37)}
  for(let j=0;j<6;j++)box(p,cream,1.3,1.11+j*.04,-3.16,.69,.04,.51).rotation.y=.16*j
 }
}

