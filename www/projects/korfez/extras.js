'use strict';
const specials=[];
function vehicle(kind,x,z,a){
 let root=group(scene,x,0,z),b=group(root),tires=[],doors=[group(b),group(b)],rotor;
 let c={root,shell:b,a,v:0,kind,tires,doors,crank:0};
 if(kind==='boat'){
  shape(b,0x983342,[[-.84,.71,1.75],[-.41,1.02,2.35],[-.18,1.11,2.53]],14,.48);
  shape(b,cream,[[-.18,1.11,2.54],[-.025,1.09,2.51]],14,.5);
  box(b,0x8f563c,0,0,.18,1.63,.1,3);box(b,0x27304c,0,.31,-.84,1.7,.65,.12).rotation.x=.21;
  for(let s of [-1,1])box(b,white,s*.47,.31,.42,.58,.64,.181);
  box(b,dark,0,-.28,2.33,.58,.83,.56)
 }else if(kind==='heli'){
  ball(b,0xb44838,0,1.35,.15,1.13,.98,1.84);ball(b,0x202f4e,0,1.48,-.58,1.063,.857,1.3);
  rod(b,cream,[0,1.42,.92],[0,1.92,5.05],.184);
  box(b,0xcc5035,0,2.25,4.92,.17,1.71,.72).rotation.x=.27;
  box(b,cream,0,2.45,4.8,2.05,.1,.46);
  for(let s of [-1,1]){rod(b,black,[s*.99,.15,-1.72],[s*.99,.15,1.82],.087);
   for(let j of [-1,1])rod(b,black,[s*.99,.17,j],[s*.72,.98,j],.068)}
  cyl(b,dark,0,2.31,0,.12,1);rotor=c.rotor=group(root,0,2.76,0);
  for(let i=0;i<2;i++)box(rotor,black,0,0,0,8.22,.051,.173).rotation.y=i*pi/2;
  shade(root,5,7)
 }else{
  let motor=kind==='moto',r=motor?.087:.036;
  for(let s of [-1,1]){
   let wheel=group(root,0,.37,.77*s);tires.push(wheel);
   mesh(wheel,new T.TorusGeometry(.321,r,9,24),black,0,0,0).rotation.y=pi/2;
   mesh(wheel,new T.TorusGeometry(motor?.238:.284,.014,7,36),0x858389,0,0,0).rotation.y=pi/2;
   mesh(wheel,new T.CylinderGeometry(.055,.055,.155,20),0x313136,0,0,0).rotation.z=pi/2;
   for(let j=0;j<(motor?5:14);j++)box(wheel,motor?0x50505c:0xc3c1bf,0,0,0,.023,motor?.492:.576,motor?.033:.006).rotation.x=j*pi/(motor?5:14);
   if(motor){
    mesh(wheel,new T.CylinderGeometry(.142,.142,.012,28),0x949498,.061,0,0).rotation.z=pi/2;
    mesh(wheel,new T.TorusGeometry(.11,.006,7,32),0x53535e,.07,0,0).rotation.y=pi/2
   }
   if(s>0||!motor){
    rod(b,0x292b32,[0,.37,s*.77],[0,.41,.04],motor?.036:.019);
    rod(b,0xc33819,[0,.37,s*.77],[0,.89,.121],motor?.048:.018)
   }bake(wheel)
  }
  for(let s of [-1,1])rod(b,0x77787d,[s*.086,.37,-.77],[s*.066,1.2,-.53],motor?.026:.014);rod(b,dark,[-.37,1.2,-.53],[.37,1.2,-.53],.04);
  ball(b,black,0,.938,.18,.139,.061,motor?.46:.21);
  if(motor){ball(b,0xe6522c,0,.83,-.29,.237,.21,.32);box(b,0x454452,0,.568,0,.31,.31,.59);ball(b,gold,0,1.03,-.711,.129,.12,.076)}
  if(!motor){
   rod(b,0xb53c1d,[0,.41,.04],[0,.93,.176],.023);rod(b,0xcd4420,[0,.94,.174],[0,.947,-.578],.021);
   rod(b,0x212224,[.063,.467,.04],[.063,.404,.77],.007);
   rod(b,0x212224,[.063,.325,.04],[.063,.342,.77],.007);
   mesh(b,new T.TorusGeometry(.08,.009,6,24),0x36343a,.066,.399,.04).rotation.y=pi/2
  }else{
   for(let s of [-1,1]){
    rod(b,0x23202a,[s*.154,.35,-.137],[s*.156,.85,-.556],.034);
    rod(b,0x343138,[s*.183,.46,-.269],[s*.125,.69,.49],.027);
    ball(b,0xc5381f,s*.134,.81,.421,.05,.092,.264);
    box(b,0x323038,s*.187,.58,-.038,.038,.164,.174);
    for(let j=0;j<8;j++)box(b,0x75787b,s*.208,.517+j*.017,-.038,.01,.006,.165)
   }
   for(let z of [-.77,.77]){
    mesh(b,new T.TorusGeometry(.433,.032,7,24,1.92),z<0?0xc34325:0x24242c,0,.37,z).rotation.set(0,pi/2,.62)
   }
  }
  c.pedals=group(b,0,.399,.04);
  for(let s of [-1,1]){
   let x=s*(motor?.218:.143);
   if(!motor){
    rod(c.pedals,metal,[0,0,0],[x,s*.174,0],.017);
    box(c.pedals,dark,x,s*.174,0,.106,.026,.065)
   }else{
    box(b,metal,x,.381,.12,.126,.026,.066);
    rod(b,metal,[s*.26,1.18,-.531],[s*.342,1.34,-.612],.012);
    ball(b,black,s*.342,1.34,-.622,.075,.051,.026);
    ball(b,0x9faaba,s*.342,1.34,-.601,.069,.045,.014);
    for(let i=0;i<6;i++)box(b,metal,0,.49+i*.034,-.134,.336,.016,.206);
    rod(b,0x474653,[s*.169,.434,-.15],[s*.231,.563,.76],.045);
    ball(b,0xad172a,s*.066,.916,.668,.067,.029,.037)
   }
   rod(b,black,[s*.255,1.203,-.53],[s*.374,1.203,-.53],.051)
  }
  bake(c.pedals);shade(root,1.58,3.31)
 }
 bake(b);root.rotation.y=a;cars.push(c);specials.push(c);return c
}
function installVehicles(){
 vehicle('moto',-6.95,24,0);vehicle('bike',-10.65,8,pi);
 vehicle('boat',-23,-58.5,pi);vehicle('heli',27,99,-pi/2)
}
function driveSpecial(dt,c){
 let p=c.root.position,fly=c.kind==='heli',ship=c.kind==='boat',side=analog.active?-analog.right:+!!keys.KeyA-!!keys.KeyD,f=+!!keys.KeyW-!!keys.KeyS;
 let cap={moto:32,bike:10,boat:19,heli:80}[c.kind];
 c.v=clamp(c.v+dt*f*(fly?16:11),-cap*.4,cap)*Math.exp(-dt*(keys.Space?6:f?.08:1.12));
 if(fly){
  let alt=clamp(p.y+dt*9*(+!!keys.KeyR-!!keys.KeyC),0,66);
  if(alt>=p.y||!block(p.x,p.z,1,true,alt)&&!carHit(p.x,p.z,1,c))p.y=alt;
  c.rotor.rotation.y+=dt*30
 }
 let a=c.a+side*dt*(fly?1.45:clamp(c.v*.51,-1.9,1.9));
 let x=p.x-sin(a)*c.v*dt,z=p.z-cos(a)*c.v*dt;
 let obstacle=block(x,z,ship?1:.54,true,p.y)||carHit(x,z,.42,c);
 if(fly&&p.y>25)obstacle=x< -5272||x>7292||z< -5200||z>12812;
 if(ship)obstacle=onLand(x+1.17,z)||onLand(x-1.17,z)||x< -5272||x>7292||z< -5200||z>12812||x> -38&&x< -12&&abs(z+63)<4.38||hypot((x+96)/33,(z+51)/25)<1||x< -51&&x> -74&&abs(z+51)<3.25;
 if(!obstacle)p.set(x,p.y,z);else c.v*=-.12;
 c.a=c.root.rotation.y=a;
 if(ship)c.shell.position.y=.045*sin(clock*2.6);
 if(!fly&&!ship){
  c.crank=(c.crank+c.v*dt*1.51)%TAU;c.pedals.rotation.x=-c.crank;
   c.shell.rotation.z=lerp(c.shell.rotation.z,side*clamp(c.v*.019,-.32,.32),1-Math.exp(-dt*7));for(let tire of c.tires)tire.rotation.x-=dt*c.v*2.85;
  actor.visible=true;actor.position.copy(p);actor.position.y+=.22;actor.rotation.y=a;player.pose(dt,0,.7,1)
 }
 if(orbitTime<=0)camYaw=turn(camYaw,a,1-Math.exp(-dt*4.3))
}
function shore(c){
 let p=c.root.position;
 if(c.kind==='boat'){
  if(p.x< -47){
   let q=pos(clamp(p.x,-62,-53),-51+Math.sign(p.z+51)*1.62);
   return dist(p,q)<3.55?q:null
  }
  let q=pos(clamp(p.x,-35,-15),-63+Math.sign(p.z+63)*2.43);
  return dist(p,q)<3.4?q:null
 }
 for(let s of [-1,1]){let q=doorPoint(c,s);if(canStand(q.x,q.z))return q}
}
function takeSpecial(c){
 if(!ride){ride=c;camYaw=c.a;actor.visible=c.kind==='moto'||c.kind==='bike';notify({bike:say('Bisiklet','Bicycle'),moto:say('Motosiklet','Motorcycle'),heli:say('R yüksel  •  C alçal','R ascend  •  C descend'),boat:say('İskeleye yaklaşarak in','Return to pier to exit')}[c.kind]);return}
 let q=shore(c);if(!q||c.root.position.y>.15||abs(c.v)>2)return notify(say('Önce güvenli bir yerde dur.','Stop at a safe landing.'));
 actor.position.copy(q);actor.visible=true;c.shell.rotation.z=0;actor.rotation.y=c.a;ride=null;c.v=0;player.pose(0)
}
const voices=window.speechSynthesis;
let narration=true;
const dialogue=new Audio(),gate=document.createElement('button');
gate.id='startVoice';gate.hidden=true;document.body.append(gate);
let waitForClick=false,clipFallback=0;
function stopTalk(){dialogue.pause();dialogue.removeAttribute('src');voices?.cancel();clipFallback=0}
function speak(id,txt){
 if(!narration||waitForClick)return;
 stopTalk();
 if(!en&&typeof DIALOG!=='undefined'&&DIALOG[txt]){
  dialogue.src=DIALOG[txt];dialogue.volume=.94;clipFallback=6.8;
  dialogue.play().catch(e=>{if(e.name!=='AbortError')clipFallback=0});return
 }
 const local=voices?.getVoices().filter(v=>v.localService&&v.lang.toLowerCase().startsWith(en?'en':'tr'))||[];
 if(!local.length)return;
 let line=new SpeechSynthesisUtterance(txt);
 line.voice=local[id%local.length];line.lang=line.voice.lang;line.pitch=[1,.8,.94][id];line.rate=[1,.9,1.08][id];voices.speak(line)
}
function waitForOpening(){
 if(!narration||en||!sequence)return;
 waitForClick=true;gate.hidden=false;gate.textContent='▶   Sesli başlat';$('talk').style.visibility='hidden'
}
function playOpening(){
 if(!waitForClick)return;
 waitForClick=false;gate.hidden=true;$('talk').style.visibility='';audioOn();filmLine=-1;cinematicView(0)
}
gate.onclick=playOpening;

if(voices)voices.getVoices();

