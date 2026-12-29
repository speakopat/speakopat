'use strict';
// Join rigid parts of articulated models while keeping each joint independent.
const joined=new T.MeshStandardMaterial({vertexColors:true,roughness:.71});
function bake(p){
 let pos=[],norm=[],col=[],idx=[];
 for(let o of [...p.children]){
  if(!o.isMesh||o.material.isMeshBasicMaterial||o.material.map||o.material.userData.coated)continue;
  o.updateMatrix();let g=o.geometry.clone().applyMatrix4(o.matrix),base=pos.length/3;
  pos.push(...g.attributes.position.array);norm.push(...g.attributes.normal.array);
  if(g.attributes.color)col.push(...g.attributes.color.array);else for(let i=0;i<g.attributes.position.count;i++)col.push(...o.material.color.toArray());
  if(g.index)for(let j of g.index.array)idx.push(base+j);else for(let i=base;i<pos.length/3;i++)idx.push(i);
  p.remove(o);g.dispose()
 }
 if(pos.length){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(norm,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);mesh(p,g,joined,0,0,0)}
}
// Cross-sections in local coordinates, front along negative Z.
function shape(p,c,rows,n=14,ex=1){
 let v=[],f=[],pow=x=>Math.sign(x)*Math.pow(abs(x),ex);
 for(let j=0;j<rows.length;j++){
  let [y,w,d,z=0,x=0]=rows[j];
  for(let i=0;i<n;i++){let a=TAU*(i+.5)/n;v.push(x+w*pow(cos(a)),y,z+d*pow(sin(a)));
   let k=j*n+i,l=j*n+(i+1)%n;if(j)f.push(k-n,k,l,l,l-n,k-n)}
 }
 for(let i=2,b=(rows.length-1)*n;i<n;i++)f.push(0,i-1,i,b,b+i,b+i-1);
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(f);g.computeVertexNormals();return mesh(p,g,c,0,0,0)
}
const hair=0x21191b,black=0x191827,white=0xfff8eb,metal=0xd0b589;
function person(id=3,look=0){
 let root=group(scene),body=group(root),chest=group(body,0,.965,0),head=group(chest,0,.724,-.014),arms=[],legs=[],detail=id<3;
 shade(root,1.54,1.26);
 for(let s of [-1,1]){
  let leg=group(body,s*.094,.953,0),knee=group(leg,0,-.442,0);
  let arm=group(chest,s*.214,.455,0),elbow=group(arm,0,-.302,0);
  arm.rotation.z=s*.103;legs.push([leg,knee]);arms.push([arm,elbow])
 }
 if(!detail)root.scale.setScalar(.9+rnd()*.12);
 let phase=rnd()*6;
 function pose(dt,speed=0,crouch=0,reach=0){
  let u=min(1,speed/2.8),run=min(1,speed/6);phase+=dt*(4+speed*1.26);
  body.position.y=(abs(sin(phase))*.046-.016)*u-.23*crouch;chest.rotation.x=-.14*run-.29*crouch-.42*reach;
  chest.rotation.y=sin(phase)*u*.13;head.rotation.x=.07*run+.014*sin(timeU.value*2);
  for(let i=0;i<2;i++){let f=sin(phase+i*pi),b=cos(phase+i*pi);
   legs[i][0].rotation.x=f*.65*u+.62*crouch+.07*u;legs[i][1].rotation.x=-max(0,b)*.97*u-1.24*crouch;
   arms[i][0].rotation.x=-f*.62*u-.09+.85*reach;arms[i][1].rotation.x=.21+.85*run+.23*reach
  }
 }
 pose(0);return {root,pose,chest,head,arms,body}
}
function car(color,police=false){
 const root=group(scene),shell=group(root),tires=[],doors=[],glass=finishMat(0x486177,true),chrome=0xb8bfbc;
 const heroCar=color===0x0ec6b8,paint=finishMat(color);
 shade(root,4,7);
 shape(shell,paint,[[.25,.82,2.07],[.32,.919,2.155],[.42,.94,2.19],[.56,.969,2.214],[.712,.971,2.221],[.819,.953,2.181],[.906,.902,2.08],[.937,.798,1.962]],32,.245);
 if(heroCar)touringDetails(shell,paint);
 shape(shell,glass,[[.91,.89,1.5,.12],[1.35,.729,.963,.206],[1.41,.703,.868,.21]],24,.28);
 shape(shell,paint,[[1.39,.731,.932,.215],[1.46,.69,.86,.21],[1.47,.611,.779,.21]],12,.27);
 box(shell,black,0,.58,2.177,1.75,.26,.071);box(shell,black,0,.59,-2.181,1.76,.237,.061);
 for(let s of [-1,1]){
  box(shell,chrome,0,.363,2.168*s,1.77,.068,.12);
  box(shell,chrome,.929*s,.67,0,.036,.036,3.81);
  rod(shell,color,[.822*s,.911,-1.24],[.671*s,1.395,-.61],.042);
  rod(shell,color,[.841*s,.91,1.433],[.664*s,1.41,1.001],.092);
  rod(shell,black,[.876*s,.91,.309],[.712*s,1.41,.309],.047);
  let door=group(shell,s*.928,0,-.897);doors.push(door);
  box(door,color,.016*s,.635,.61,.039,.513,1.18);box(door,chrome,.055*s,.797,1,.029,.039,.208);
  box(door,color,.098*s,1,.054,.214,.108,.147);
  box(door,glass,.099*s,1.006,.132,.184,.082,.013);bake(door);
  for(let z of [-1.398,1.398]){
   let wheel=group(root,.889*s,.35,z);tires.push(wheel);
   for(let [r,w,c,x] of [[.348,.216,0x151420,0],[.241,.224,chrome,0],[.202,.23,0x32303a,0],[.071,.25,chrome,0]])cyl(wheel,c,x,0,0,r,w).rotation.z=pi/2;
   for(let j=0;j<5;j++)box(wheel,chrome,s*.118,0,0,.012,.412,.027).rotation.x=j*pi/5;
   bake(wheel)
  }
  box(shell,'!ff213b',s*.562,.648,2.211,.5,.112,.032);box(shell,'!fff6cc',s*.567,.655,-2.213,.473,.149,.027);
  glow(root,s*.553,.642,2.24,0xff1820,.77,.61);glow(root,s*.55,.65,-2.24,0xffe892,1.24,.62)
 }
 sign(shell,'10 ER 027',0,.554,2.252,.462,.119,'#24314a',0,'#bec5ca');
 if(police){box(shell,0x154ba3,0,.75,0,1.95,.23,3.6);box(shell,'!207cff',-.24,1.547,0,.48,.12,.25);box(shell,'!ff1640',.24,1.547,0,.48,.12,.25)}
 bake(shell);
 return {root,shell,tires,doors,police,v:0,a:0,auto:false,parked:false}
}
