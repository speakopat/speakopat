'use strict';
// Progressive weapon unlocks, world weapon/armor pickups, and Erdek Gun Shop (Silahçı).
const ownedWeapons=new Set(Array.isArray(saveData.ownedWeapons)?saveData.ownedWeapons:[0,1]);
ownedWeapons.add(0);ownedWeapons.add(1);
const gunPrices=[0,0,850,650,450,1350,950,1800];
const gunShopPos=[42,24];

// Build Silahçı (Gun Shop) storefront marker on Erdek shopping street
const gunShopSign=sign(scene,'Silahçı',gunShopPos[0]-.64,2.3,gunShopPos[1],2.6,.59,'#ffae52',pi/2);
const gunShopRing=mesh(scene,new T.RingGeometry(1.22,1.36,36),new T.MeshBasicMaterial({color:0xff9c3b,side:T.DoubleSide}),gunShopPos[0],.065,gunShopPos[1]);
gunShopRing.rotation.x=-pi/2;

// World pickups: weapons (unlock permanently + full ammo) and armor/health kits (respawn in 120s)
const worldPickups=[
 {kind:'weapon',id:4,x:-9,z:-124,respawn:0},
 {kind:'weapon',id:3,x:-10,z:62,respawn:0},
 {kind:'weapon',id:2,x:-76,z:-46,respawn:0},
 {kind:'weapon',id:6,x:28,z:-56,respawn:0},
 {kind:'weapon',id:5,x:136,z:-138,respawn:0},
 {kind:'weapon',id:7,x:138,z:-28,respawn:0},
 {kind:'armor',id:0,x:-16,z:-63,respawn:0},
 {kind:'armor',id:1,x:54,z:18,respawn:0}
];

for(let pk of worldPickups){
 const g=group(scene,pk.x,.95,pk.z);
 const col=pk.kind==='weapon'?0xffa73d:0x4ce0ff;
 if(pk.kind==='weapon'){
  box(g,0x272a33,0,0,0,.11,.13,.58);
  box(g,0x7a4e32,0,-.06,.22,.09,.12,.22);
  box(g,0x9fa6b2,0,.04,-.24,.05,.05,.28);
 }else{
  box(g,0x24567a,0,0,0,.36,.42,.18);
  box(g,0x64f0ff,0,.02,0,.22,.08,.2);
  box(g,0x64f0ff,0,.02,0,.08,.22,.2);
 }
 const ring=mesh(g,new T.TorusGeometry(.42,.035,7,20),new T.MeshBasicMaterial({color:col}),0,-.65,0);
 ring.rotation.x=pi/2;
 glow(g,0,0,0,col,1.15);
 pk.mesh=g;
}

function nearGunShop(){
 return room===-1&&!ride&&!board&&!swim&&dist(here(),pos(gunShopPos[0],gunShopPos[1]))<2.8
}

function gunShopTip(){
 return nearGunShop()?'E / P  ·  '+say('Silahçı','Gun shop'):''
}

function openGunShop(){
 if(!nearGunShop()||cinema>=0)return false;
 pause(true);$('menu').hidden=true;
 const sheet=$('jobs'),list=$('jobList');
 sheet.hidden=false;list.replaceChildren();
 $('logTitle').textContent=say('Silahçı  •  ₺','Gun Shop  •  ₺')+funds.toLocaleString('tr-TR');
 $('back').textContent=say('Geri','Back');

 // Full ammo refill button
 const ammoBtn=document.createElement('button');
 ammoBtn.textContent=say('◆ Tüm silahlar için tam cephane','◆ Full ammo refill (all unlocked)')+'    ₺150';
 ammoBtn.onclick=()=>{
  if(funds<150)return notify(say('Para yetersiz','Not enough money'));
  funds-=150;refillAll();save();sfx('cash');
  notify(say('Cephane dolduruldu','Ammo refilled'));openGunShop()
 };
 list.appendChild(ammoBtn);

 // Body armor button
 const vestBtn=document.createElement('button');
 vestBtn.textContent=say('◆ Çelik yelek (+100 zırh) • Mevcut: ','◆ Body armor (+100) • Current: ')+Math.ceil(career.vest)+'    ₺220';
 vestBtn.onclick=()=>{
  if(career.vest>=100)return notify(say('Yelek zaten tam','Armor already full'));
  if(funds<220)return notify(say('Para yetersiz','Not enough money'));
  funds-=220;career.vest=100;save();sfx('cash');
  notify(say('Çelik yelek kuşanıldı','Body armor equipped'));openGunShop()
 };
 list.appendChild(vestBtn);

 // Weapons 2..7
 for(let id=2;id<guns.length;id++){
  const unlocked=weaponUnlocked(id),price=gunPrices[id];
  const b=document.createElement('button');
  b.textContent=(unlocked?'✓ ':'◇ ')+arsenal[id][+en]+' ('+(id+1)+')   —   '+(unlocked?say('Açık • Kuşan','Unlocked • Equip'):'₺'+price+'  /  '+say(weaponUnlocks[id]+'. görevde ücretsiz','Free at mission '+weaponUnlocks[id]));
  b.onclick=()=>{
   if(unlocked){changeGun(id);closeJobs();return}
   if(funds<price)return notify(say('Para yetersiz','Not enough money'));
   funds-=price;ownedWeapons.add(id);
   inventory[id]={clip:guns[id].size,reserve:guns[id].reserve};
   save();sfx('cash');changeGun(id);
   notify(say('Satın alındı: ','Purchased: ')+arsenal[id][+en]);
   openGunShop()
  };
  list.appendChild(b)
 }
 return true
}

function updatePickups(dt){
 const p=here();
 for(let pk of worldPickups){
  if(pk.respawn>0)pk.respawn=max(0,pk.respawn-dt);
  const avail=pk.respawn<=0&&(pk.kind==='armor'||!ownedWeapons.has(pk.id)||inventory[pk.id].reserve<guns[pk.id].reserve);
  pk.mesh.visible=room===-1&&avail&&dist(p,pk.mesh.position)<72;
  if(!pk.mesh.visible)continue;
  pk.mesh.rotation.y=clock*1.8;
  pk.mesh.position.y=.92+.1*sin(clock*3+pk.x);
  if(!ride&&!board&&dist(p,pk.mesh.position)<1.35){
   if(pk.kind==='weapon'){
    const isNew=!weaponUnlocked(pk.id);
    ownedWeapons.add(pk.id);
    inventory[pk.id]={clip:guns[pk.id].size,reserve:guns[pk.id].reserve};
    pk.respawn=90;save();sfx('cash');
    if(isNew)changeGun(pk.id);
    notify((isNew?say('Silah bulundu: ','Weapon found: '):say('Cephane alındı: ','Ammo found: '))+arsenal[pk.id][+en]+' ('+(pk.id+1)+')',3.5)
   }else{
    career.vest=min(100,career.vest+50);health=min(100,health+35);
    pk.respawn=120;save();sfx('clear');
    notify(say('Çelik yelek ve sağlık alındı','Armor & health restored'),2.5)
   }
  }
 }
}

function armoryRadar(dot){
 if(room!==-1||freeMap)return;
 dot(gunShopPos[0],gunShopPos[1],'#ff9c3b',12,'S');
 for(let pk of worldPickups){
  if(pk.mesh.visible)dot(pk.x,pk.z,pk.kind==='weapon'?'#ffbe55':'#5ae2ff',5)
 }
}
