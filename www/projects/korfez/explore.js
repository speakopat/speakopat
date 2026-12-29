'use strict';
const collectionTypes=[
 ['Nazar boncuğu','Charm',60,'#5fe7ff'],['Amfora','Amphora',20,'#ff9c5e'],
 ['Mektup','Letter',12,'#fff5ce'],['Seyir noktası','Viewpoint',15,'#e2adef'],['Sandık','Chest',12,'#ffd448']
];
const pendingLootMeshes=[];
function buildCollectibleMesh(g,i){
 if(g.userData.built)return;
 g.userData.built=true;
 const type=collectionTypes[i];
 switch(i){
  case 0:mesh(g,new T.TorusGeometry(.22,.06,8,18),0x256fa3,0,0,0);ball(g,cream,0,0,0,.14,.14,.07);ball(g,0x183d62,0,0,.062,.086,.086,.035);break;
  case 1:ball(g,0xb35a36,0,0,0,.19,.29,.19);cyl(g,gold,0,.27,0,.102,.15);for(let s of [-1,1])mesh(g,new T.TorusGeometry(.104,.027,6,14),0x90472c,s*.142,.132,0);break;
  case 2:box(g,cream,0,0,0,.46,.28,.02);for(let s of [-1,1])box(g,0xba835b,s*.11,.062,.015,.268,.015,.01).rotation.z=s*.59;ball(g,0xb83320,0,-.01,.022,.044,.044,.015);break;
  case 3:for(let s of [-1,1]){cyl(g,black,s*.107,0,0,.096,.26).rotation.x=pi/2;cyl(g,ice,s*.107,0,.132,.082,.02).rotation.x=pi/2}box(g,black,0,0,0,.31,.09,.08);break;
  case 4:box(g,0x6a3a24,0,0,0,.53,.36,.31);for(let s of [-1,1])box(g,gold,s*.175,0,0,.054,.37,.33);box(g,metal,0,0,.164,.082,.08,.021);break
 }
 bake(g);
 glow(g,0,0,0,parseInt(type[3].slice(1),16),1.4)
}
function placeCollectibles(){
 const prior=seed;seed=2132;
 const stops=[...villageData,...townCenters.slice(0,8),...Object.values(locations).filter(([x,z])=>x>=0)];
 for(let [i,type] of collectionTypes.entries())for(let j=i?0:12;j<type[2];j++){
  let [x,z]=stops[(j*17+i*9)%stops.length];
  for(let n=0;n<60;n++){
   let r=8+rnd()*23,a=rnd()*TAU,b=x+cos(a)*r,c=z+sin(a)*r;
   if(!canStand(b,c)||loot.some(o=>hypot(b-o.position.x,c-o.position.z)<4))continue;
   x=b;z=c;break
  }
  let g=group(scene,x,1,z);g.userData.kind=i;g.userData.idx=loot.length;g.userData.built=false;
  if(hypot(x,z)<250)buildCollectibleMesh(g,i);else pendingLootMeshes.push([g,i]);
  g.visible=!taken.has(loot.length)&&hypot(x+8.4,z-45)<(low?45:90);
  skipHidden(g);loot.push(g)
 }
 seed=prior
}
async function buildFarCollectibles(sync=false){
 while(pendingLootMeshes.length){
  for(let k=0;k<12&&pendingLootMeshes.length;k++){
   const [g,i]=pendingLootMeshes.shift();
   buildCollectibleMesh(g,i)
  }
  if(!sync)await yieldFrame()
 }
}
function collectionCount(i){return loot.reduce((n,g,k)=>n+(taken.has(k)&&(g.userData.kind||0)===i?1:0),0)}
function collectItem(l,i){
 l.visible=false;taken.add(i);
 let k=l.userData.kind||0,t=collectionTypes[k],n=collectionCount(k);
 const pay=[75,185,130,100,350][k]+(n===t[2]?1800:0);funds+=pay;
 if(k===4){refillAll();career.vest=min(100,career.vest+25)}
 if(k===3&&typeof playShutter==='function')playShutter();
 if(k===2&&!en){
  let line=['Eski anahtar hâlâ bende.','Ozan iki defa aradı.','Martıların sesi kayıtta yok.','Saat on biri geçti.','Bandırma’da buluşmayalım.','Kasa sandığından hafif.','Mührün içi boş.','Kâğıdı ışığa tut.','Gönen’deki odayı boşalttım.','Bilet kimin adına?','İkimiz de sustuk.','Defterin ilk sayfasını çevirdin mi?'];
  notify('“'+line[n-1]+'”  •  '+t[0]+' '+n+'/'+t[2],5)
 }else notify(t[+en]+'   '+n+' / '+t[2]+'    +₺'+pay);
 sfx('cash');save()
}
const guide=document.createElement('aside');$('ui').append(guide);
guide.id='guide';guide.hidden=true;
const mapStyle=document.createElement('style');
mapStyle.textContent=`
#guide{position:absolute;left:3.2%;top:7%;width:22%;font:600 clamp(12px,1.35vw,18px)/1.38 "Segoe UI",sans-serif;color:#fff5da}
#guide h2{font:italic 950 clamp(27px,4vw,68px)/1 "Arial Black",sans-serif;letter-spacing:-2px;margin:0 0 12px}
#guide h3{font-size:.8em;text-transform:uppercase;color:#f6ba64;letter-spacing:2px;border-bottom:1px solid #ffffff3d;margin:1.4em 0 .5em;padding-bottom:.5em}
#guide p{font-size:.8em;margin:.38em 0}
#guide b{float:right;font-variant-numeric:tabular-nums}
#guide i{font-style:normal;margin-right:.42em}
body.atlas-open #ui{background:linear-gradient(115deg,#101a27f7,#0d223be0 54%,#182b35eb);backdrop-filter:blur(6px)}
body.atlas-open #mission,body.atlas-open #ui>div:not(#brand){display:none}
body.atlas-open #map{width:min(91vh,61vw)!important;left:59%!important;border:1px solid #e6d9b76e;border-radius:5px!important}
body.atlas-open #brand{right:1.8%;font-size:12px}
body.atlas-open #brand b{display:none}
@media(max-aspect-ratio: 6/5){body.atlas-open #map{left:50%!important;width:94vw!important}#guide{top:1.2%;left:4%;width:92%}#guide h2{font-size:22px}#guide h3,#guide .wide{display:none}body.atlas-open #brand{display:none}}
@media(max-height:540px){#guide .wide{display:none}}
`;
document.head.append(mapStyle);
function showAtlas(){
 if(freeMap===!guide.hidden)return;
 document.body.classList.toggle('atlas-open',freeMap);guide.hidden=!freeMap;
 if(!freeMap)return;
 if(typeof finishRelief==='function')finishRelief(false);
 guide.innerHTML='<h2>Marmara</h2><p>'+say('M kapat • Tekerlek yakınlaştır','M close • Wheel to zoom')+'</p><p>'+say('Sürükle • Serbestken tıkla ve rota çiz','Drag • Click to route in free roam')+'</p><h3>'+say('İlerleme','Progress')+'</h3><div class="wide"><p>'+say('Hikâye','Story')+'<b>'+progress()+'/'+mainJobs.length+'</b></p><p>'+say('Yan görevler','Side missions')+'<b>'+(done.size-progress())+'/'+(missions.length-mainJobs.length)+'</b></p>'+
 collectionTypes.map((t,i)=>'<p><i style="color:'+t[3]+'">◆</i>'+t[+en]+'<b>'+collectionCount(i)+'/'+t[2]+'</b></p>').join('')+'<h3>'+say('Etkinlikler','Activities')+'</h3>'+
 dutyTypes.map(d=>'<span style="display:inline-block;margin-right:10px;font-size:.77em"><i style="color:'+d[5]+'">●</i>'+d[+en]+'</span>').join('')+'</div>'
}
function collectionDots(dot,p,s){
 for(let i=0;i<loot.length;i++){
  if(taken.has(i))continue;
  let l=loot[i];
  if((!freeMap&&dist(p,l.position)>65)||freeMap&&s<.152)continue;
  let k=l.userData.kind||0;dot(l.position.x,l.position.z,collectionTypes[k][3],freeMap?3.4:6)
 }
}
placeCollectibles();
