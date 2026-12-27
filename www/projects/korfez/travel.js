'use strict';
// Junctions for the minimap also guide patrols through the regional road network.
const links=tracks.concat(roadsX.map(x=>[x,-144,x,72]),roadsZ.map(z=>[0,z,144,z]));
const junctions=new Map();
function vertex(x,z){
 let k=x+','+z;if(!junctions.has(k))junctions.set(k,{x,z,near:new Map()});
 return junctions.get(k)
}
for(let [a,b,x,z] of links){
 vertex(a,b);vertex(x,z);
 for(let [u,v,w,h] of links)if(a===x&&v===h&&u<=a&&a<=w&&b<=v&&v<=z)vertex(a,v)
}
function projection(point){
 let best=Infinity,hit;
 for(let [a,b,x,z] of links){let v={x:clamp(point.x,a,x),z:clamp(point.z,b,z)},d=dist(point,v);if(d<best){best=d;hit=v}}
 return hit
}
function directions(from,to){
 let start=projection(from),end=projection(to),nodes=[...junctions.values(),start,end].map(v=>({x:v.x,z:v.z,cost:Infinity,next:[]}));
 for(let [a,b,x,z] of links){
  let row=nodes.filter(v=>v.x>=a&&v.x<=x&&v.z>=b&&v.z<=z).sort((a,b)=>a.x-b.x||a.z-b.z);
  for(let i=1;i<row.length;i++){let u=row[i-1],v=row[i];u.next.push(v);v.next.push(u)}
 }
 let source=nodes.at(-2),dest=nodes.at(-1),open=new Set(nodes);source.cost=0;
 while(open.size){
  let a;for(let n of open)if(!a||n.cost<a.cost)a=n;
  if(a===dest||!isFinite(a.cost))break;
  open.delete(a);
  for(let v of a.next){let cost=a.cost+dist(v,a);if(cost<v.cost){v.cost=cost;v.via=a}}
 }
 let list=[to];for(let p=dest;p;p=p.via)list.unshift({x:p.x,z:p.z});return list
}
let routing=[],lastAt=-Infinity,activeEnd='';
function drawRoute(c,p,t,s){
 let end={x:t[0],z:t[1]},k=t[0]+'/'+t[1];
 if(k!==activeEnd||clock-lastAt>.5){
  lastAt=clock;activeEnd=k;routing=room>=0||dist(p,end)<26||islandLand(p.x,p.z)||end.x< -14&&p.x<10||['boat','heli'].includes(ride?.kind)?[end]:directions(p,end)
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
 map.style.pointerEvents=freeMap?'auto':'none';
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
 let hour=minutes/60,night=sequence?0:clamp(min((hour-17.82)/1.65,(30.45-hour)/1.6),0,1);
 if(!sequence&&hour<6.4)night=clamp((6.4-hour)/1.6,0,1);
 let noon=sequence?0:clamp(min((hour-6.15)/1.2,(17.7-hour)/1.85),0,1);
 nightU.value=night;dayU.value=noon;
 scene.fog.color.copy(warmSky).lerp(blueHour,night).lerp(dayFog,noon);
 sun.intensity=2.25-night*2.03;skyLight.intensity=1.68-night*.8;bounce.intensity=.63-night*.42;
 let near=streetLights.filter(q=>dist(q,here())<26).sort((a,b)=>dist(a,here())-dist(b,here()));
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

