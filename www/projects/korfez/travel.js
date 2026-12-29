'use strict';
// Junctions for the minimap also guide patrols through the regional road network.
const links=tracks.concat(roadsX.map(x=>[x,-144,x,72]),roadsZ.map(z=>[0,z,144,z]));
// Split every segment at crossings, including oblique rural roads.
const junctions=new Map();
function vertex(x,z){
 const key=x.toFixed(3)+'/'+z.toFixed(3);
 if(!junctions.has(key))junctions.set(key,{x,z,near:new Set()});
 return junctions.get(key)
}
function linkNodes(u,v){u.near.add(v);v.near.add(u)}
const roadGraph=links.map(([a,b,c,d])=>{
 let dx=c-a,dz=d-b,span=dx*dx+dz*dz,row=new Set([vertex(a,b),vertex(c,d)]);
 for(let [x,z,e,f] of links){
  let u=e-x,v=f-z,den=dx*v-dz*u;
  if(!den)continue;
  let t=((x-a)*v-(z-b)*u)/den,h=((x-a)*dz-(z-b)*dx)/den;
  if(t>=0&&t<=1&&h>=0&&h<=1)row.add(vertex(a+dx*t,b+dz*t))
 }
 let points=[...row].sort((p,q)=>dist(p,{x:a,z:b})-dist(q,{x:a,z:b}));
 for(let i=1;i<points.length;i++)linkNodes(points[i-1],points[i]);
 return {a,b,dx,dz,span,points}
});
function projection(p){
 let gap=Infinity,hit;
 for(let road of roadGraph){
  let {a,b,dx,dz,span}=road,t=clamp(((p.x-a)*dx+(p.z-b)*dz)/span,0,1);
  let x=a+t*dx,z=b+t*dz,d=(p.x-x)**2+(p.z-z)**2;
  if(d<gap){gap=d;hit={x,z,road}}
 }
 return hit
}
function directions(from,to){
 let start=projection(from),end=projection(to);
 if(start.road===end.road)return [start,end,to];
 const cost=new Map([[start,0]]),via=new Map(),open=new Set([start]);
 while(open.size){
  let a;for(let n of open)if(!a||cost.get(n)<cost.get(a))a=n;
  if(a===end)break;
  open.delete(a);
  let next=a===start?start.road.points:[...a.near];
  if(end.road.points.includes(a))next.push(end);
  for(let n of next){
   let k=cost.get(a)+dist(a,n);
   if(k<(cost.get(n)??Infinity)){cost.set(n,k);via.set(n,a);open.add(n)}
  }
 }
 if(!via.has(end))return [start,to];
 let list=[to];for(let p=end;p;p=via.get(p))list.unshift({x:p.x,z:p.z});return list
}
let routing=[],lastAt=-Infinity,activeEnd='';
function drawRoute(c,p,t,s){
 let end={x:t[0],z:t[1]},k=t[0]+'/'+t[1];
 if((k!==activeEnd&&(!chase||clock-lastAt>.22))||clock-lastAt>.5){
  lastAt=clock;activeEnd=k;routing=room>=0||dist(p,end)<26&&lineClear(p,end,.6)||islandLand(p.x,p.z)||end.x< -14&&end.x> -140&&abs(end.z)<120&&p.x<10||['boat','heli'].includes(ride?.kind)?[end]:directions(p,end)
 }
 c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(p.x,p.z);
 for(let v of routing)c.lineTo(v.x,v.z);
 c.lineWidth=8/s;c.strokeStyle='#292139b0';c.stroke();c.lineWidth=4.8/s;c.strokeStyle='#ffbb4f';c.stroke()
}
function markPlace(e){
 if(!freeMap||job||e.button!==0)return;
 let b=map.getBoundingClientRect(),x=atlasView.x+((e.clientX-b.left)/b.width-.5)*416/atlasView.scale,z=atlasView.z+((e.clientY-b.top)/b.height-.5)*416/atlasView.scale;
 if(!onLand(x,z))return notify(say('Karada bir nokta seç.','Choose a point on land.'));
 let route=projection({x,z});waypoint=[route.x,route.z,say('İşaretli yola git','Go to the waypoint')];
 freeMap=false;map.style.cssText='';fire=aiming=false
}
map.addEventListener('mousedown',e=>e.stopPropagation());mapControls();
let tracksLocal=[],channel=-1;const stereo=new Audio();stereo.volume=.24;stereo.loop=false;
stereo.onended=()=>{
 if(channel<0||!tracksLocal.length)return;
 if(channel===tracksLocal.length-1)channel=-1;
 if(ride&&!paused)radioNext()
};
$('localMusic').onchange=()=>{
 stereo.pause();stereo.removeAttribute('src');
 for(let t of tracksLocal)URL.revokeObjectURL(t.src);
 tracksLocal=Array.from($('localMusic').files).filter(f=>f.type.startsWith('audio/')).map(f=>({src:URL.createObjectURL(f),title:f.name.replace(/\.[^.]+$/,'')}));
 channel=-1;if(tracksLocal.length){$('radio').textContent=say('Yerel parçalar','Local tracks')+'  '+tracksLocal.length}
};
$('radio').onclick=()=>$('localMusic').click();
function radioNext(){
 if(!ride)return;
 audioOn();
 if(typeof playRadioStatic==='function')playRadioStatic();
 const builtIn=typeof audioFX!=='undefined'?audioFX.stations.length:0;
 const total=builtIn+tracksLocal.length;
 if(!total)return notify(say('Radyo kapalı','Radio off'));
 stereo.pause();
 // Current slot: 0..builtIn-1 = built-in FM, builtIn..total-1 = local tracks, -1 = off
 let slot=channel>=0?builtIn+channel:(typeof audioFX!=='undefined'&&!audioFX.radioUserOff?audioFX.radioIndex:-1);
 slot++;if(slot>=total)slot=-1;
 if(slot<0){
  channel=-1;if(typeof audioFX!=='undefined')audioFX.radioUserOff=true;
  notify('📻 '+say('Radyo kapalı','Radio off'));
 }else if(slot<builtIn){
  channel=-1;audioFX.radioUserOff=false;audioFX.radioIndex=slot;audioFX.radioStep=0;audioFX.radioAcc=0;
  notify(radioBanner());
 }else{
  channel=slot-builtIn;if(typeof audioFX!=='undefined')audioFX.radioUserOff=true;
  stereo.src=tracksLocal[channel].src;stereo.play().catch(()=>notify(say('Dosya açılamadı.','Cannot play this file.')));
  notify('📻 '+['Kordon','Kapıdağ','Ada'][channel%3]+' FM   /   '+tracksLocal[channel].title);
 }
}
function roadUpdate(){
 if(!job&&waypoint&&room===-1&&dist(here(),{x:waypoint[0],z:waypoint[1]})<5){
  waypoint=null;notify(say('İşaretli yere ulaştın.','Waypoint reached.'))
 }
 const events=freeMap?'auto':'none';
 if(map.style.pointerEvents!==events)map.style.pointerEvents=events;
 if(!ride||paused||cinema>=0){if(!stereo.paused)stereo.pause()}
 else if(channel>=0&&stereo.paused)stereo.play().catch(()=>{channel=-1})
}


let minutes=1062;
const blueHour=new T.Color(0x413966),warmSky=new T.Color(0xe7a092);
function timeDisplay(){
 return [floor(minutes/60),floor(minutes%60)].map(i=>String(i).padStart(2,'0')).join('.')
}
const pools=Array.from({length:5},()=>{
 let o=new T.PointLight(0xffaa6c,0,13,2);scene.add(o);return o
});
function evening(dt){
 if(!sequence)minutes=(minutes+dt*.51)%1440;
 if(touchDevice&&!sequence&&clock-(evening.last??-1)<.12)return;
 evening.last=clock;
 let hour=minutes/60,night=sequence?0:clamp(min((hour-17.82)/1.65,(30.45-hour)/1.6),0,1);
 if(!sequence&&hour<6.4)night=clamp((6.4-hour)/1.6,0,1);
 let noon=sequence?0:clamp(min((hour-6.15)/1.2,(17.7-hour)/1.85),0,1);
 nightU.value=night;dayU.value=noon;
 scene.fog.color.copy(warmSky).lerp(blueHour,night).lerp(dayFog,noon);
 sun.intensity=2.25-night*2.03;skyLight.intensity=1.68-night*.8;bounce.intensity=.63-night*.42;
 let near=low||!night?emptySector:streetLights.filter(q=>dist(q,here())<26).sort((a,b)=>dist(a,here())-dist(b,here()));
 for(let i=0;i<pools.length;i++){
  let q=near[i];pools[i].intensity=q&&!low?night*41:0;
  if(q)pools[i].position.set(q.x,3.45,q.z)
 }
}
const dayFog=new T.Color(0xaeccdf);
function cheat(){
 let text=$('cheatInput').value.trim().toUpperCase().replaceAll('İ','I');$('cheatInput').value='';
 if(!text)return;
 let ok=true;
 if(text==='LIMAN'){resetSearch()}
 else if(text==='ZEYTIN')health=100;
 else if(text==='YAKAMOZ')minutes=22*60;
 else if(text==='GUNES')minutes=12*60;
 else if(text==='KIZIL')minutes=1062;
 else ok=extraCode(text);
 if(ok){pause(false);notify(say('Etkin','Enabled')+' · '+text)}
 else $('cheatInput').placeholder=say('Geçersiz kod','Invalid code')
}
$('cheatGo').onclick=cheat;
$('cheatInput').addEventListener('keydown',e=>{if(e.code!=='Escape')e.stopPropagation();if(e.code==='Enter')cheat()})

