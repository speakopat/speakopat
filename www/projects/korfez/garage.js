'use strict';
// Body panels use the same hinge, axle and collision envelope as the simulation.
const chassisCache=new Map(),rimCache=new Map();
function coachwork(color,police=false){
 const root=group(scene),shell=group(root),doors=[],tires=[];
 const type=police?1:color===0x0ec6b8?0:([0x3e698b,0xebae39,0xa3aec2].includes(color)?2:1);
 const paint=finishMat(color),key=type+(police?10:0);
 if(!chassisCache.has(key))chassisCache.set(key,buildBody(type,police));
 let src=chassisCache.get(key),body=src.clone();shell.add(body);
 body.traverse(m=>{
  if(m.name==='hinge')doors.push(m);
  if(m.isMesh&&m.material.userData.bodyPaint)m.material=paint;
 });
 for(let s of [-1,1])for(let z of [-1.395,1.395]){
  let w=group(root,s*.884,.347,z);w.rotation.order='YXZ';tires.push(w);
  let k=type*3+s;if(!rimCache.has(k))rimCache.set(k,buildWheel(type,s));
  w.add(rimCache.get(k).clone());
 }
 shade(root,4.2,7.5);
 const lamps=[];
 for(let s of [-1,1]){
  glow(root,s*.635,.652,-2.20,0xffecc9,.68,.35);
  lamps.push(glow(root,s*.607,.745,2.206,0xff0a1b,.87,.41))
 }
 return {root,shell,doors,tires,lamps,type,police,v:0,a:0,auto:false,parked:false}
}
function buildWheel(type,s){
 let g=new T.Group(),r=type===0?.25:.223;
 const ring=(radius,tube,color,x)=>mesh(g,new T.TorusGeometry(radius,tube,touchDevice?6:8,touchDevice?18:40),color,x*s,0,0).rotation.y=pi/2;
 const hub=(radius,width,color,x)=>mesh(g,new T.CylinderGeometry(radius,radius,width,touchDevice?18:40),color,x*s,0,0).rotation.z=pi/2;
 hub(.337,.182,0x121118,0);hub(.327,.208,0x201e21,0);ring(.32,.027,0x1d1c22,.079);
 ring(.306,.004,0x383439,.104);ring(r+.012,.007,0x14141b,.105);
 hub(r,.024,0x121321,.101);hub(.179,.01,0x74737a,.113);ring(.158,.003,0x494851,.12);
 ring(r-.003,.012,0xd3d0c2,.12);ring(r-.02,.004,0x6d7580,.115);
 box(g,type?0x423d43:0xc1301a,s*.12,.038,.147,.031,.152,.055);
 for(let j=0;j<18;j++){
  let a=j*TAU/18;ball(g,0x383741,s*.119,.148*cos(a),.148*sin(a),.003,.005,.005)
 }
 let n=type===0?6:type===1?8:5;
 for(let i=0;i<n;i++){
  let a=i*TAU/n;
  for(let t of [-1,1]){
   let b=a+.138*t;
   rod(g,0xcbc9bc,[s*.149,.047*cos(a),.047*sin(a)],[s*.12,(r-.007)*cos(b),(r-.007)*sin(b)],type===2?.021:.013);
  }
  hubBolt(i,a)
 }
 function hubBolt(i,a){ball(g,0x444553,s*.154,.044*cos(a),.044*sin(a),.008,.008,.008)}
 hub(.058,.034,0xb6b6b4,.133);hub(.031,.015,0x292834,.151);bake(g);return g
}
// Consolidate static materials, retaining moving doors and transparent glazing.
function weldPanels(g,materials){
 for(let m of materials){
  let pos=[],norm=[],ids=[];
  for(let a of [...g.children]){
   if(a.material!==m)continue;
   a.updateMatrix();let geo=a.geometry.clone().applyMatrix4(a.matrix),off=pos.length/3;
   pos.push(...geo.attributes.position.array);norm.push(...geo.attributes.normal.array);
   for(let v of geo.index.array)ids.push(v+off);
   g.remove(a);geo.dispose()
  }
  if(!pos.length)continue;
  let r=new T.BufferGeometry();r.setAttribute('position',new T.Float32BufferAttribute(pos,3));r.setAttribute('normal',new T.Float32BufferAttribute(norm,3));r.setIndex(ids);mesh(g,r,m,0,0,0)
 }
 bake(g)
}
function buildBody(type,police){
 let car=new T.Group(),paint=finishMat(0x247d86).clone();paint.userData.bodyPaint=true;
 let glass=finishMat(0x586d80,true).clone();glass.transparent=true;glass.opacity=.49;glass.depthWrite=false;glass.side=T.DoubleSide;
 const ink=0x181825,trim=0x343442,bright=0xccc7bf,ruby=mat('!ff293b'),whiteLED=mat('!fff2c8'),amber=mat('!ff9528');
 const weld=g=>weldPanels(g,[paint,glass,ruby,whiteLED,amber]);
 const gt=type===0,wagon=type===2,roof=gt?1.325:wagon?1.577:1.437;
 const back=wagon?1.846:gt?1.66:1.51,tail=wagon?1.47:gt?.69:.953,front=gt?-.367:-.516;
 const shoulder=z=>.847+.048*z-.076*Math.max(0,abs(z)-1.81);
 const width=z=>.965-.096*(Math.max(0,abs(z)-1.7)/.48)**2-.024*cos(z*2.2);
 const rim=z=>Math.max(.195,.346+Math.sqrt(max(0,.405**2-(abs(z)-1.395)**2))-(max(0,abs(abs(z)-1.395)-.405)*9));
 const arch=z=>abs(abs(z)-1.395)<.423;
 const skin=(p,c,nu,nv,fn,rev=false)=>surfaceGrid(p,c,nu,nv,(u,v)=>[...fn(u,v),u,v],rev);
 const outside=(s,z,t)=>[s*(width(z)-.04*(1-t)**3+.011*sin(t*pi)-.022*t**9),lerp(rim(z),shoulder(z),t),z];
 const endDoor=gt?.49:.205;
 const belt=(s,z)=>[s*(width(z)-.055),shoulder(z),z];
 const roofline=(s,z)=>[s*(wagon?.733:.687),roof-.056,z];
 const at=(a,b,f)=>a.map((v,i)=>lerp(v,b[i],f));
 const frontGlass=-1.133;
 for(let s of [-1,1]){
  let door=group(car,.923*s,0,-.941);door.name='hinge';
  let relative=([x,y,z])=>[x-s*.923,y,z+.941];
  for(let [a,b,count] of (touchDevice?[[-2.18,-.941,24],[-.935,endDoor,8],[endDoor+.006,2.18,28]]:[[-2.18,-.941,70],[-.935,endDoor,18],[endDoor+.006,2.18,88]])){
   let mid=a===-.935;
   skin(mid?door:car,paint,count,touchDevice?5:9,(u,v)=>{
    let z=lerp(a,b,u),xyz=outside(s,z,v);return mid?relative(xyz):xyz
   },s>0);
  }
  for(let z of [-1.395,1.395]){
   skin(car,ink,touchDevice?16:36,1,(u,v)=>{let a=u*pi,q=z+.397*cos(a);return [s*lerp(width(q)-.028,.76,v),.345+.404*sin(a),q]},s<0);
   skin(car,paint,touchDevice?16:36,2,(u,v)=>{let a=u*pi,q=z+(.393+v*.018)*cos(a);return [s*(width(q)+.003),.344+(.394+v*.022)*sin(a),q]},s<0)
  }
  box(car,ink,.90*s,.192,0,.108,.071,1.97);
  box(car,paint,.934*s,.225,0,.046,.048,1.929);
  box(car,trim,.924*s,.48,endDoor,.035,.58,.01);
  for(let z of gt?[.335]:[.048,.824]){
   let holder=z<.4?door:car;
   let point=z<.4?relative([s*(width(z)+.006),shoulder(z)-.088,z]):[s*(width(z)+.006),shoulder(z)-.088,z];
   ball(holder,ink,...point,.013,.023,.111);point[0]+=s*.014;ball(holder,bright,...point,.01,.012,.087)
  }
  const glassPane=(p,a,b,c,d)=>{
   let local=p===door?relative:v=>v;
   skin(p,glass,9,4,(u,v)=>local(at(at(a,b,u),at(c,d,u),v)),s>0);
   for(let [q,r] of [[a,b],[b,d],[d,c],[c,a]])rod(p,ink,local(q),local(r),.015)
  };
  let fore=belt(s,frontGlass),aft=belt(s,back),A=roofline(s,front),B=roofline(s,tail);
  let p=belt(s,endDoor),q=roofline(s,endDoor-.04);
  glassPane(door,fore,p,A,q);glassPane(car,p,aft,q,B);
  rod(car,paint,fore,A,.036);rod(car,paint,aft,B,wagon?.065:.076);rod(car,ink,p,q,.035);
  rod(car,bright,A,B,.019);rod(car,bright,p,aft,.014);
  if(wagon)rod(car,trim,roofline(s,.8),belt(s,.86),.037);
  rod(door,ink,relative([s*.87,.831,-.837]),relative([s*1.022,.941,-.781]),.028);
  ball(door,paint,...relative([s*1.043,.963,-.751]),.128,.057,.074);
  ball(door,trim,...relative([s*1.044,.96,-.712]),.115,.049,.051);
  ball(door,bright,...relative([s*1.045,.96,-.691]),.102,.039,.036);
  box(car,ink,.437*s,.697,.28,.557,.593,.182).rotation.x=.19;
  ball(car,trim,.437*s,1.065,.336,.176,.127,.089);
  // Moulded door cards with window rails, armrest and latch.
  const inside=(c,x,y,z,w,h,d)=>box(door,c,...relative([s*x,y,z]),w,h,d);
  inside(trim,.894,.595,(endDoor-.935)*.5,.044,.366,endDoor+.91);
  inside(ink,.856,.674,-.304,.074,.053,.519);
  inside(bright,.853,.752,-.527,.042,.023,.138);
  rod(door,trim,relative(fore),relative(p),.021);
  rod(door,bright,relative([s*.941,.278,-.931]),relative([s*.941,.278,endDoor]),.01);
  box(car,trim,s*.435,.469,.129,.474,.135,.497);
  for(let d of [-1,1])box(car,ink,s*.435+.205*d,.709,.169,.075,.433,.16).rotation.x=.21;
  weld(door)
 }
 mesh(car,new T.TorusGeometry(.152,.016,6,24),ink,-.407,.808,-.35).rotation.x=-.4;
 rod(car,ink,[-.407,.79,-.356],[-.407,.708,-.76],.042);
 box(car,ink,0,.394,0,1.60,.37,3.89);box(car,ink,0,.703,-.858,1.65,.17,.376);
 box(car,trim,0,.524,.523,.28,.524,1.48);
 box(car,ink,0,.791,-.655,.304,.15,.112).rotation.x=-.21;
 box(car,0x368393,0,.799,-.589,.256,.11,.009);
 for(let s of [-1,1]){
  const g=group(car,-.41+s*.083,.809,-.641);
  cyl(g,bright,0,0,0,.077,.02).rotation.x=pi/2;
  cyl(g,ink,0,0,.014,.069,.018).rotation.x=pi/2;
  rod(g,0xe6472c,[0,0,.027],[.035*s,.036,.027],.004);
  bake(g);
  rod(car,ink,[s*.772,.852,-1.064],[s*.291,.86,-1.049],.011);
  rod(car,ink,[s*.63,.889,back],[s*.62,roof-.055,tail],.021)
 }
 box(car,ink,0,.668,1.23,1.62,.292,.37);
 for(let [a,b] of [[-2.18,frontGlass],[back,2.18]]){
  skin(car,paint,24,10,(u,t)=>{
   let z=lerp(a,b,t),k=u*2-1;
   return [k*(width(z)-.022),shoulder(z)+(.027+.023*(z<0?1:0))*(1-k**4)+.015*Math.exp(-(((abs(k)-.68)/.068)**2))*sin(pi*t),z]
  },true)
 }
 skin(car,paint,18,12,(u,v)=>{let k=u*2-1;return [k*(wagon?.744:.697),roof-.046*k**4-.018*(v*2-1)**4,lerp(front-.02,tail+.02,v)]},true);
 for(let [z,q] of [[frontGlass,front],[back,tail]]){
  skin(car,glass,18,9,(u,v)=>{
   let a=at(belt(-1,z),belt(1,z),u),b=at(roofline(-1,q),roofline(1,q),u),r=at(a,b,v);
   r[1]+=(1-(u*2-1)**4)*.054;return r
  },z<0)
 }


 // Curved fascia, lamp bezels and separate optical elements.
 for(let s of [-1,1]){
  let z=2.18*s,h=shoulder(z),w=width(z);
  skin(car,paint,24,8,(u,v)=>{let x=2*u-1;return [x*(w-.022*(v**9)-.04*(1-v)**3),lerp(.195,h+(s<0?.05:.027)*(1-x**4),v),z+s*.022*sin(v*pi)*(1-x**4)]},s<0);
  box(car,ink,0,.205,s*2.185,w*1.96,.079,.112);
  box(car,ink,0,.346,s*2.201,1.29,.17,.058);
  for(let j=0;j<5;j++)box(car,trim,0,.278+j*.032,s*2.234,1.23,.012,.01)
 }
 box(car,ink,0,.606,-2.202,1.68,.193,.042);
 box(car,ink,0,.738,2.191,1.689,.172,.059);
 for(let i=0;i<15;i++)box(car,trim,-.332+.047*i,.602,-2.23,.016,.15,.017);
 box(car,bright,0,.601,-2.245,.067,.067,.02).rotation.z=.785;
 for(let s of [-1,1]){
  for(let x of [.49,.699]){
   for(let [r,z,c] of [[.088,-2.226,bright],[.076,-2.241,ink],[.052,-2.25,whiteLED]])
    mesh(car,new T.CylinderGeometry(r,r,.016,20),c,x*s,.602,z).rotation.x=pi/2
  }
  box(car,amber,.81*s,.606,-2.227,.04,.131,.025);
  box(car,whiteLED,.706*s,.36,-2.197,.106,.032,.052);
  for(let i=0;i<3;i++)box(car,ruby,s*(.414+i*.15),.744,2.232,.125,.103,.023);
  box(car,bright,.563*s,.308,2.24,.189,.099,.06);box(car,ink,.563*s,.308,2.275,.153,.078,.02);
  if(gt){box(car,ink,s*.601,1,1.966,.033,.168,.089);box(car,paint,0,1.082,1.966,1.632,.047,.21)}
  box(car,trim,s*.536,.918,2.14,.56,.016,.037);
  for(let i=0;i<3;i++)box(car,trim,s*(.415+i*.15),.74,2.246,.125,.008,.012);
  if(gt)for(let i=0;i<6;i++)box(car,ink,s*.47,.832-i*.004,-1.37-.043*i,.283,.016,.019).rotation.x=-.068;
  if(wagon)box(car,ink,s*.56,roof+.026,.467,.054,.062,1.89);
  if(police)box(car,0x1454ad,s*.959,.549,.02,.026,.163,1.85)
 }
 if(police){box(car,ink,0,roof+.033,.26,1.05,.065,.184);box(car,'!2a5fff',-.25,roof+.107,.26,.5,.09,.19);box(car,ruby,.25,roof+.107,.26,.5,.09,.19)}
 sign(car,police?'10 A 112':gt?'10 ER 027':wagon?'10 YL 181':'10 KY 055',0,.529,2.222,.455,.113,'#172448',0,'#c7cccf');
 weld(car);return car
}

function boarding(dt){
 let b=board,c=b.c,p=actor.position;
 let duration=b.out?.72:b.driver?1.65:.95;
 b.time=(b.time||0)+dt;let t=clamp01(b.time/duration);
 const ease=x=>{x=clamp01(x);return x*x*(3-2*x)};
 const stage=(a,d)=>ease((t-a)/(d-a));
 let edge=b.edge,seat=c.root.position.clone().addScaledVector(pos(cos(c.a),-sin(c.a)),.41*b.side);
 let g=b.driver?.52:.28,opening=stage(b.out?0:.08,b.out?.26:g*.9)*(1-stage(.76,1));
 b.t=t;b.handle=opening;
 c.doors[b.side<0?0:1].rotation.y=b.side*opening*1.09;
 if(b.driver){
  let q=b.driver.model,outStep=stage(.18,.48),run=stage(.45,1);
  let away=edge.clone().addScaledVector(pos(sin(c.a),cos(c.a)),run*2.8);
  q.root.visible=true;
  q.root.position.copy(seat).lerp(edge,outStep).lerp(away,run);
  q.root.rotation.y=c.a+b.side*pi*.5*(1-run)+pi*run;
  q.pose(dt,run>.02?3.1:outStep>.02?1.2:0,(1-outStep)*.85,0);
 }
 let sit=b.sit=b.out?1-stage(.18,.78):stage(g,.86);
 let walkMix=b.out?(1-sit)*1.3:(t<g?.95:0);
 p.copy(b.out?edge:b.from).lerp(edge,b.out?1:stage(0,.22)).lerp(seat,sit);
 if(b.driver)p.addScaledVector(pos(sin(c.a),cos(c.a)),.55*sin(pi*stage(.15,.55)));
 actor.rotation.y=c.a+b.side*pi*.5*(1-ease(sit*1.35));
 p.y=0;
 actor.visible=true;
 player.pose(dt,walkMix,sit*.82,sit*.32);
 if(t>=1){
  if(b.driver){b.driver.v=2.9;people.push(b.driver)}
  board=null;actor.visible=b.out;actor.position.y=0;
  if(!b.out){ride=c;camYaw=c.a;orbitTime=0;actor.position.y=0}
  player.pose(0);if(typeof playCarDoor==='function')playCarDoor(true);else impact(.37)
 }
}


function cabPassenger(c){
 const g=group(c.shell,-.395,.64,.174);let face=0xa76847;
 ball(g,0x323140,0,.202,0,.231,.283,.139);
 ball(g,face,0,.46,-.045,.104,.143,.118);
 ball(g,0x231e21,0,.521,-.024,.11,.107,.123);
 for(let s of [-1,1]){rod(g,0x323140,[s*.174,.31,0],[s*.16,.081,-.18],.06);rod(g,face,[s*.16,.081,-.18],[s*.146,.186,-.437],.043)}
 bake(g);return g
}
function sitIn(c,m,s){
 const base=m.root,p=c.root.position;
 base.visible=true;base.rotation.set(0,c.a,0);
 base.position.copy(p).addScaledVector(pos(cos(c.a),-sin(c.a)),s*.407);
 base.position.addScaledVector(pos(sin(c.a),cos(c.a)),.14);
 m.pose(0,0);m.rig.inCar=c;m.rig.seat=s
}
// Two joint reach with an explicit bend direction for each elbow or knee.
const _rlA=new V(),_rlB=new V(),_rlC=new V(),_rlAxis=new V(),_rlLat=new V(),_rlEnd=new V();
function reachLimb(first,second,end,goal,bend,weight=1){
 if(!first||!second||!end)return;
 first.getWorldPosition(_rlA);second.getWorldPosition(_rlB);end.getWorldPosition(_rlC);
 const u=_rlA.distanceTo(_rlB),v=_rlB.distanceTo(_rlC),axis=_rlAxis.copy(goal).sub(_rlA);
 if(axis.lengthSq()<1e-7||u*v<1e-6)return;
 const d=clamp(axis.length(),abs(u-v)+.001,u+v-.001);
 axis.normalize();
 const along=(u*u-v*v+d*d)/(2*d);
 const lateral=_rlLat.copy(bend).addScaledVector(axis,-axis.dot(bend)).normalize();
 const mid=axis.multiplyScalar(along).addScaledVector(lateral,Math.sqrt(max(0,u*u-along*along)));
 boneDirection(first,second,mid,weight);
 boneDirection(second,end,_rlEnd.copy(goal).sub(second.getWorldPosition(_rlB)),weight)
}
function entryPose(m,b){
 const c=b.c,{pivot,bind}=m.rig,side=b.side,sit=b.sit||0,contact=b.handle||0;
 const mix=clamp01(contact+sit),space=(x,y,z)=>c.root.localToWorld(new V(x,y,z));
 const local=(x,y,z)=>new V(x,y,z).applyAxisAngle(vecUp,c.a);
 pivot.rotation.x=-.045*sit-.41*contact*(1-sit);
 const hip=bind.Hips.getWorldPosition(new V());
 const floorHeight=.955-.106*contact;
 pivot.position.y=mix*(lerp(floorHeight,c.type===0?.449:.493,sit)-hip.y);
 for(let s of [-1,1]){
  const k=s===1?'Right':'Left',outer=s===side;
  const t=clamp01(outer?(sit-.38)/.62:sit*2.2),f=t*t*(3-2*t);
  const foot=space(side*(outer?1.51:1.28),.113,outer?.135:-.193).lerp(space(side*.407+s*.106,.205,-.46),f);
  foot.y+=sin(pi*f)*.27;
  reachLimb(bind[k+'UpLeg'],bind[k+'Leg'],bind[k+'Foot'],foot,local(s*.22,.46,-1),mix);
  boneDirection(bind[k+'Foot'],bind[k+'ToeBase'],local(.052*s,-.24,-1),mix);
  const handle=c.doors[side<0?0:1].localToWorld(new V(side*.014,.807,1.13));
  const hand=outer?handle:space(side*.74,1.157,-.354);
  hand.lerp(space(side*.407+s*.145,.811,-.35),outer?1-contact:sit);
  reachLimb(bind[k+'Arm'],bind[k+'ForeArm'],bind[k+'Hand'],hand,local(s*.43,-1,.19),mix)
 }
}
function seatedPose(m){
 const {pivot,bind,inCar:c,seat}=m.rig;
 const world=(x,y,z)=>new V(x,y,z).applyAxisAngle(vecUp,c.a);
 const point=(x,y,z)=>c.shell.localToWorld(new V(x,y,z));
 pivot.rotation.set(-.041+c.shell.rotation.x,0,c.shell.rotation.z);
 pivot.position.set(0,0,0);
 const hip=bind.Hips.getWorldPosition(new V()),targetHip=point(seat*.407,c.type===0?.449:.493,.135);
 pivot.position.copy(targetHip.sub(hip).applyAxisAngle(vecUp,-c.a));
 const rot=c.helm||0;
 for(let s of [-1,1]){
  let k=s===1?'Right':'Left';
  const pedal=point(seat*.407+s*.106,.205,-.482+(s<0?.054:0));
  reachLimb(bind[k+'UpLeg'],bind[k+'Leg'],bind[k+'Foot'],pedal,world(s*.21,1,-.46));
  boneDirection(bind[k+'Foot'],bind[k+'ToeBase'],world(.06*s,-.14,-1),.94);
  if(seat<0&&m===player&&item.visible&&s<0){
   let aim=camera.getWorldDirection(new V());
   let target=point(-.87,1.13,-.09).addScaledVector(aim,.17);
   const up=new V(0,1,0);
   reachLimb(bind.LeftArm,bind.LeftForeArm,bind.LeftHand,target,world(-.66,-1,.28));
   gripHand(bind,'Left',aim,up,1,.89);
   bind.LeftHand.getWorldPosition(item.position);
   item.rotation.set(Math.asin(aim.y)+barrelKick*.08,Math.atan2(-aim.x,-aim.z),0,'YXZ');
   item.position.add(new V(.024,.039,-weaponGrip[weapon].rear-.043).applyQuaternion(item.quaternion));
   continue
  }
  const grip=seat<0?point(-.407+s*.147*cos(rot),.808+s*.147*sin(rot),-.35-s*.056*sin(rot)):point(.407+s*.126,.563,-.192);
  reachLimb(bind[k+'Arm'],bind[k+'ForeArm'],bind[k+'Hand'],grip,world(.37*s,-1,.19))
 }
}
function riderPose(m,c){
 const {pivot,bind:b}=m.rig,bicycle=c.kind==='bike';
 const to=(x,y,z)=>c.shell.localToWorld(new V(x,y,z));
 const world=(x,y,z)=>new V(x,y,z).applyAxisAngle(vecUp,c.a);
 pivot.rotation.set(bicycle?-.32:-.24,0,c.shell.rotation.z);
 pivot.position.set(0,0,0);
 pivot.position.copy(to(0,1.055,.154).sub(b.Hips.getWorldPosition(new V())).applyAxisAngle(vecUp,-c.a));
 for(let s of [-1,1]){
  const k=s===1?'Right':'Left',t=c.crank+(s===1?0:pi);
  const foot=to(s*(bicycle?.143:.218),bicycle?.477+.174*cos(t):.459,bicycle?.04-.174*sin(t):.12);
  reachLimb(b[k+'UpLeg'],b[k+'Leg'],b[k+'Foot'],foot,world(.27*s,.35,-1));
  boneDirection(b[k+'Foot'],b[k+'ToeBase'],world(0,-.25,-1),.94);
  reachLimb(b[k+'Arm'],b[k+'ForeArm'],b[k+'Hand'],to(s*.315,1.21,-.505),world(.67*s,-1,.18))
 }
}
function cabinStep(){
 for(let m of [...models,duo.mate])if(m?.rig)m.rig.inCar=null;
 if(ride&&!ride.kind&&!board){sitIn(ride,player,-1);if(duo.active&&duo.seat)sitIn(ride,duo.mate,1)}
 for(let c of cars)if(c.civilian)c.civilian.visible=c===runner?!!chase:c.auto
}



// Distant traffic in performance mode uses one joined mesh per paint colour.
const trafficModels=new Map(),trafficProxies=[];
function makeTrafficProxy(c){
 let base=trafficModels.get(c.paintColor);
 if(!base){
  const g=new T.Group();
  box(g,c.paintColor,0,.65,0,1.86,.69,4.35);
  box(g,0x29354b,0,1.19,.12,1.61,.51,2.38);
  box(g,c.paintColor,0,1.475,.13,1.62,.09,2.32);
  for(const s of [-1,1]){
   for(const z of [-1.39,1.39])cyl(g,0x191923,s*.88,.34,z,.34,.21).rotation.z=pi/2;
   box(g,0xffdfb1,s*.65,.72,-2.18,.4,.16,.04);
   box(g,0xad1821,s*.65,.73,2.18,.4,.16,.04)
  }
  bake(g);base=g.children[0];trafficModels.set(c.paintColor,base)
 }
 c.proxy=base.clone();scene.add(c.proxy);c.proxy.visible=false;skipHidden(c.proxy)
}