'use strict';
// Join rigid parts of articulated models while keeping each joint independent.
const joined=new T.MeshStandardMaterial({vertexColors:true,roughness:.71});
function bake(p){
 let pos=[],norm=[],col=[],idx=[];
 for(let o of [...p.children]){
  if(!o.isMesh||o.material.isMeshBasicMaterial||o.material.map||o.material.userData.coated)continue;
  o.updateMatrix();let g=o.geometry.clone().applyMatrix4(o.matrix),base=pos.length/3;
  pos.push(...g.attributes.position.array);norm.push(...g.attributes.normal.array);
  for(let i=0;i<g.attributes.position.count;i++)col.push(...o.material.color.toArray());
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
 let skin=detail?[0xd28e6a,0xba7858,0xe6ae90][id]:pick([0xd88e62,0xb27150,0x975339,0xe8ae7d]);
 let shirt=detail?(id===0?(look===1?black:white):id===1?0x202636:0x211e26):pick([0x356b82,0xb24158,0xf3be63,0x263342,0x269282,0xe2c3ad,0x9a5384]);
 let pants=detail?0x20202a:pick([0x323b58,0x222433,0x865d4b,0xb09075]),hc=detail?hair:pick([hair,0x69352b,0xb68146,0x3b3132]);
 shade(root,1.54,1.26);
 if(id===1||id===0&&look===0)clothes(chest,id,look,shirt);
 else shape(chest,shirt,[[id===2?-.29:-.062,.194,.131],[.03,.182,.128],[.073,.192,.136],[.099,.179,.122],[.195,.174,.119],[.36,.212,.136],[.48,.241,.124],[.53,.218,.108],[.572,.084,.086]]);
 cyl(chest,skin,0,.582,0,.072,.134);
 ball(body,pants,0,.934,0,.186,.118,.126);
 if(detail){faceModel(head,id,skin);locks(head,id)}
 else shape(head,skin,[[-.134,.05,.058,-.037],[-.106,.083,.09,-.018],[-.053,.099,.105,-.015],[.018,.108,.117,-.005],[.086,.106,.11],[.137,.079,.088],[.16,.031,.043]],18);
 ball(head,hc,0,.101,.025,.117,.087,.126);
 ball(head,hc,0,.03,.075,.113,.128,.065);
 if(id===0||(!detail&&rnd()<.32)){
  for(let i=0;i<15;i++){
   let a=i/14*3.88-.36,r=.103,xx=cos(a)*r,zz=sin(a)*r,L=.206+rnd()*.071;
   shape(head,i%3?hc:0x322527,[[-L,.015,.018,zz+.046,xx*1.4],[-L+.046,.039,.036,zz+.049,xx*1.25],[-.12,.04,.04,zz+.025,xx*1.32],[-.035,.034,.042,zz+.016,xx*1.13],[.072,.033,.048,zz,xx],[.137,.04,.049,zz*.71,xx*.78],[.165,.03,.05,zz*.33,xx*.42]],8)
  }
 }
 {
  for(let s of [-1,1]){
   if(!detail){
    ball(head,skin,s*.105,-.014,0,.018,.033,.022);
    ball(head,0xffe7d4,s*.045,.005,-.111,.023,.007,.006);ball(head,hair,s*.044,.005,-.117,.008,.008,.003);
    ball(head,hair,s*.044,.029,-.111,.032,.006,.006).rotation.z=s*.107;
   }
   if(detail&&id!==1&&look!==2){
    let lens=mesh(head,new T.TorusGeometry(.039,.0026,5,20),metal,s*.051,.003,-.133,1.16,.89,1);lens.rotation.y=-s*.11;
    rod(head,metal,[s*.094,.015,-.132],[s*.11,.012,.01],.0028);
    box(head,metal,0,.012,-.135,.022,.004,.004)
   }
  }
  if(!detail){ball(head,skin,0,-.019,-.119,.017,.033,.019);ball(head,0x8f483e,0,-.071,-.119,.036,.005,.005);
  }else if(id===0&&look===2){
   ball(head,white,0,.122,.005,.143,.098,.15);ball(head,black,0,.098,-.124,.144,.012,.105);
   mesh(head,new T.TorusGeometry(.019,.003,5,12),metal,-.12,-.052,-.01);
   for(let s of [-1,1])rod(chest,metal,[.115*s,.543,-.12],[0,.354,-.146],.005)
  }
  else if(id===2){ball(chest,0x483746,0,.577,-.005,.153,.075,.136);box(chest,0x423143,-.059,.378,-.131,.098,.39,.05)}
 }
 for(let s of [-1,1]){
  let leg=group(body,s*.094,.953,0),knee=group(leg,0,-.442,0);
  shape(leg,pants,[[-.483,.069,.073],[-.415,.078,.082],[-.22,.089,.092],[-.063,.101,.117],[.027,.084,.084]],10);
  shape(knee,pants,[[-.431,.069,.07],[-.387,.074,.076],[-.332,.061,.068],[-.17,.079,.093,.018],[-.026,.072,.074],[.031,.069,.073]],10);
  ball(knee,id===1?white:black,0,-.443,-.053,.075,.065,.149);box(knee,0x302734,0,-.487,-.055,.139,.027,.253);
  let arm=group(chest,s*.214,.455,0),elbow=group(arm,0,-.302,0),short=id===0&&look!==2;
  if(detail&&look===0)clothSleeve(arm,id);else shape(arm,shirt,[[-.328,.068,.072],[-.28,.071,.074],[-.261,.066,.068],[-.248,.073,.077],[-.13,.074,.078],[.016,.077,.091],[.063,.056,.066],[.075,.022,.033]],10);
  shape(elbow,short?skin:shirt,[[-.266,.043,.045],[-.114,.061,.067],[-.042,.064,.062],[.008,.056,.06]],10);
  if(detail)fingers(elbow,s,skin);else ball(elbow,skin,0,-.316,-.008,.044,.08,.05);
  if(detail&&s<0){cyl(elbow,black,0,-.226,0,.054,.035);ball(elbow,metal,-.053,-.226,0,.011,.024,.022)}
  arm.rotation.z=s*.103;legs.push([leg,knee]);arms.push([arm,elbow]);[leg,knee,arm,elbow].forEach(bake)
 }
 [head,chest,body].forEach(bake);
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
