'use strict';
const Marmara=(()=>{
const A=typeof module==='undefined'?Meydan:require('./meydan');
const roles=[
 ['Korçelik','Ön safta savaşır. Ağır kılıcı kalabalığı yarar, sancağı dostlarına siper olur.','#e55e3d','Körfez Palası','Dalga Kıran','Akın','Sancak','Demir Fırtına'],
 ['Yelizi','İki hançerle hızla yaklaşır. Zehir ve kritik vuruşlarla avını tüketir.','#93adff','İkiz Hançer','Çifte İz','Yılan Dişi','Poyraz','Gölge Dansı'],
 ['Külmühür','Mühürlü kılıçla uzaktan saldırır, köz büyüsüyle rakibinin canını emer.','#d19aff','Köz Kılıcı','Kara Kor','Can Hırsızı','Kül Zırhı','Kızıl Tutulma'],
 ['Aynefes','Asasıyla suyu yönetir, yakındaki grup üyelerini iyileştirir ve korur.','#64ead3','Sedef Asa','İnci Oku','Can Suyu','Ay Halesi','Gelgit']
];
const lands=[
 ['Edincik','1. Köy • Zeytinlik','Yaban Domuzu','Zeytinlik Bekçisi','Haydar','Çeşme bu sabah su yerine kızımın sesini verdi. Derya üç kıştır kayıp. Adımı söylemeye çalışıyordu. Zeytinlikteki taşların içini dinle.','Taştan çatlak bir bakır düdük çıktı. Üzerinde tek kelime var. İmbat. Bandırma’da Salih’e sor.',38,71],
 ['Bandırma','2. Köy • Liman','Rıhtım Kurdu','Kaptan Karapala','Kaptan Salih','İmbat’ı o gece ben uğurladım. Tekne sabah boş döndü. Karapala, Derya’nın seyir defterini çaldı.','Son sayfa hâlâ ıslak. «Denizde yolumu bulamadım. Kuşları dinlemeye Manyas’a gidiyorum.»',76,64],
 ['Manyas','Kuş Cenneti','Kamış Yengeci','Kızıl Kıskaç','Selin','Derya şu kamışa dokuz çentik attı. Onuncuyu atarken gölün bütün kuşları sustu.','Turnaların kanat seslerini say. On vuruş, ardından yarım bir vuruş. Sürüyü Gönen’e kadar izle.',76,88],
 ['Gönen','Kaplıca Vadisi','Buhar Kurdu','Köprü Devi','Hekim Tarık','Köprünün üç kemerine birer tas koydum. İkisinde su, birinde insan sesi birikiyor.','Tasın dibinde bir zeytin çekirdeği var. Üstüne minicik bir ada çizilmiş. Erdek’te Defne bunu tanır.',15,88],
 ['Erdek','Kış Meydanı • Zeytinli Ada','Mercan Yengeci','Batık Nöbetçi','Defne','Derya ile Zeytinli Ada’nın altındaki çan odasına indik. Dönüşte kendi sesini kıyıda bulamadı.','O gün deniz iki yandan çekildi. Belkıs’ta kayıklarımızı kuma gömdük. Derya oradan yürüyerek geçti.',33,41],
 ['Belkıs','Tuz Çölü','Tuz Akrebi','Kumdan Gelen','Kervancı Sinan','Kervanım dün gece bir balık ağına takıldı. Buraları su basardı. Çan sustuğundan beri iki körfez de kıstağa küstü.','Kumun altında bir sütun başlığı bulduk. Kabartmada on kişi bir çan döküyor. Kyzikos’ta Leyla’ya göster.',49,56],
 ['Kyzikos','Mermer Avlu','Tunç Muhafız','Tapınak Kolosu','Arşivci Leyla','Kabartmanın kenarı kırık. Orada bir çocuk daha varmış. Çan ustaları son sözü ona bırakmış.','Kırık kenarda bir kestane yaprağı seçiliyor. Çocuğun izini Kapıdağ’ın yaşlı ağaçlarında ara.',59,43],
 ['Kapıdağ','Kestane Ormanı','Yosun Domuzu','Kara Yele','Ormancı Kerem','Bir kız şu kestanenin kovuğundan babasına sesleniyor. Üç yıldır ağacı kesmeye elim varmadı.','Kovuktan bir kâğıt düştü. «Babam düdüğümü bulursa Kirazlı’ya gelsin. Çanı tek başıma susturamıyorum.»',38,24],
 ['Kirazlı Manastırı','Sessiz Geçit','Sessiz Nöbetçi','Keşiş Vahap','Bilge Nizam','Vahap yüzyıl önce boğulanların sesini çanın içine sakladı. Şimdi çan her kış bir ses daha istiyor.','Derya sesini verip çanı üç yıl oyaladı. Dokuz yankıyı zirveye götür. Düdüğü de unutma.',72,25],
 ['Kapıdağ Zirvesi','Son Çan','Yankı Şövalyesi','Yarım Sesin Efendisi','Derya','Dokuz ses duyuyorum. Onuncusu benim. Babamın adını söylersem çan yine birini alacak. Düdüğüm hâlâ sende mi?','Çatlak düdükten yarım bir nota kaçtı. Dağdan on ses indi. Haydar çeşmenin taşına iki kez vurdu. Kızı kapıyı böyle çalardı. Sabah çeşmeden yalnız su aktı. Haydar eve döndüğünde kapıda bir çift ıslak çizme vardı.',52,14]
];
const unlocks=[[1,'İlk beceri ve taş avı'],[4,'İkinci beceri'],[5,'Yol arkadaşı'],[9,'Üçüncü beceri'],[10,'Lonca kurma ve Bandırma'],[15,'Karşılıklı düello'],[16,'Dördüncü beceri'],[25,'At çağırma'],[30,'Evlilik ve eşe ışınlanma'],[99,'Son çanı çalma']];
const wedding=(p,o)=>p.ring&&p.lv>=30&&o.lv>=30&&!p.spouse&&!o.spouse&&
 ((p.dress==='smokin'&&o.dress==='gelinlik')||(o.dress==='smokin'&&p.dress==='gelinlik'))&&p.wardrobe?.includes(p.dress)&&o.wardrobe?.includes(o.dress);
const chances=[100,92,83,73,62,51,40,30,20], min=i=>i?i*10:1, xp=A.xp, jobs=A.jobs;
function jobReward(p,job){
 const lv=Math.max(1,Math.min(99,p?.lv||1));
 return {xp:lv>=99?0:Math.round(xp(Math.min(lv,job.lv))*job.xpRate),gold:job.gold,ore:job.ore,hp:job.hp||0,mp:job.mp||0}
}
function jobReady(p,idx){
 const job=jobs[idx],st=p?.jobs?.[idx];
 return !!(p&&p.zone===0&&!p.visit&&job&&st&&st.stage===1&&st.n>=job.need)
}
const people=[['Rehber',-3,-3],['Demirci',5,-2],['Tüccar',-6,1],['Balıkçı',-9,9],['Ocak',9,6]];
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z), clamp=(x,a,b)=>Math.max(a,Math.min(x,b)),clean=(s,n=16)=>String(s||'').replace(/[^\p{L}\d _-]/gu,'').trim().slice(0,n);
const stats=p=>({hp:280+12*(p.charms?.[3]||0)+32*p.lv+15*p.s[1]+(p.gear[1].tier+1)*(42+12*p.gear[1].plus),mp:100+p.lv*4,
 atk:Math.round((26+p.lv*3.6+p.s[0]*2+(p.gear[0].tier+1)*13)*(1+.11*p.gear[0].plus)),def:2*(p.charms?.[0]||0)+p.lv+(p.gear[1].tier+1)*(4+p.gear[1].plus*1.2),crit:.08+.006*(p.charms?.[2]||0)+p.s[2]*.004+(p.c===1?.12:0)});
const news=(p,m)=>{p.logs.push(m);if(p.logs.length>8)p.logs.shift()};
const gear=(slot,tier=0,plus=0)=>({slot,tier,plus});
function character(id,name,c,hero=-1){
 const p={pace:3,id,name:clean(name)||'Gezgin',c:roles[c]&&Number.isInteger(c)?c:0,hero:Number.isInteger(hero)&&hero>=0&&hero<65?hero:-1,lv:1,xp:0,zone:0,x:0,z:3,yaw:Math.PI,gold:160,ore:2,pots:[12,8],s:[0,0,0],points:0,ranks:[1,1,1,1],sp:0,
 gear:[gear(0),gear(1)],bag:[],quests:lands.map(()=>[0,0,0,0]),horse:false,logs:[],ring:false,wardrobe:[],dress:'',spouse:'',guild:'',party:'',duel:'',cd:[0,0,0,0],cool:0,buff:0,pot:0,respawn:0,target:'',to:null,walk:[0,0],hit:0,act:0,run:false,invite:null};
 A.init(p);Object.assign(p,{hp:stats(p).hp,mp:stats(p).mp});news(p,'Haydar seni çeşmede bekliyor. Görev günlüğü için J.');return p;
}
function grant(p,n){
 if(p.lv>=99)return;p.xp+=n;
 while(p.lv<99&&p.xp>=xp(p.lv)){p.xp-=xp(p.lv++);p.points+=2;p.sp++;p.hp=stats(p).hp;p.mp=stats(p).mp;news(p,'Seviye '+p.lv+'  •  '+(unlocks.find(u=>u[0]===p.lv)?.[1]||'2 özellik puanı kazandın.'))}
 if(p.lv===99)p.xp=0;
}
// Circular footprints for permanent village buildings, stalls and well.
function obstacles(i){
 if(i===4)return [[0,-2.6,3.05],...[1,-1].flatMap(s=>[[s*7.63,-1.52,2.04],[s*8.4,3.65,2.04],[s*5,-14.6,3.12]])];
 if(![0,1,4].includes(i))return [];
 return [[-10,-5,3.1],[9.7,-6,3.1],[-14,3,3.1],[14,2,3.1],[-6.2,-.6,1.32],[6.6,-3.6,1.5],[0,-1,1.88],...(i===0?[[1,-10,3.15]]:[])]
}
function outside(x,z,list){
 for(const [u,v,r] of list){let d=Math.hypot(x-u,z-v);if(d<r){let a=Math.atan2(z-v,x-u);x=u+(r+.025)*Math.cos(a);z=v+(r+.025)*Math.sin(a)}}
 return {x,z}
}
function steer(a,x,z,list){
 const d=Math.hypot(x-a.x,z-a.z);
 if(!d)return {x,z};
 const dx=(x-a.x)/d,dz=(z-a.z)/d;
 let first=d,pt={x,z};
 for(const [u,v,r] of list){
 const along=(u-a.x)*dx+(v-a.z)*dz,cross=(u-a.x)*dz-(v-a.z)*dx;
 if(along<.02||along>first||Math.abs(cross)>r+.08)continue;
 first=along;
 const sign=cross>0?-1:1,side=r+.57;
 pt={x:u+sign*dz*side,z:v-sign*dx*side}
 }
 return pt
}
function questState(p){
 const i=p.zone,q=p.quests[i],route=p.routes[i];
 const complete=q[0]>=5&&q[1]>=1&&q[2]>=1;
 const locked=i===9&&(p.lv<99||p.quests.slice(0,9).some(a=>!a[3]));
 const readyJobs=i===0&&!p.visit&&Array.isArray(p.jobs)?jobs.filter(j=>jobReady(p,j.index)).map(j=>j.index):[];
 return {complete,locked,main:!!(p.taken[i]&&!q[3]&&complete&&!locked),map:route.stage===1&&route.visited.length===3,hunt:route.hunt>=10,jobs:readyJobs}
}
const limits={x:1056,north:-2102,south:10};
function waypoints(i){
 const l=[['Zeytin','Kiraz','Tütün'],['Rıhtım','Fener','Kervan'],['Turna','Sazlık','Göl'],['Termal','Çınar','Dere'],['Zeytinli','Ocaklar','Narlı'],['Tuz','Kum','Serap'],['Mermer','Sarnıç','Hadrian'],['Kestane','Kurt','Çam'],['Manastır','Çan','Sis'],['Kar','Buz','Yankı']][i];
 return [[0,3,'Köy'],[-420,-420,l[0]+' Geçidi'],[420,-700,l[1]+' Yolu'],[0,-1120,l[2]+' Hanı'],[-840,-1680,'Batı Nöbeti'],[840,-1820,'Doğu Kulesi'],[0,-2080,'Kuzey Sınırı']]
}
function world(){
 const P={},active=new Set(),zones=lands.map((l,i)=>({m:[],drops:[]})),market=[],chat=[],effects=[];
 let seq=Date.now(),time=0;
 function spawn(i,t,x,z,lv,guardian=''){
 if(t==='mob'){z=Math.min(z,-10.8);({x,z}=outside(x,z,obstacles(i)))}
 const size=t==='boss'?(i===0?8:13):t==='stone'?(i===0&&lv===2?8:10):t==='guard'?1.3:2.1, hp=Math.round((30+lv*5.2)*size);
 const m={id:'m'+seq++,t,zone:i,x,z,ox:x,oz:z,lv,hp,max:hp,guardian,wave:0,yaw:0,hit:0,act:0,cd:0,dead:0,run:false,aggro:'',slow:0,poison:0};
 zones[i].m.push(m);return m}
 zones.forEach((_,i)=>{
 for(let k=0;k<15;k++){let a=k*2.4,r=3+(k%4)*1.2;spawn(i,'mob',[-11,11,0][k%3]+Math.cos(a)*r,[-13,-15,-24][k%3]+Math.sin(a)*r,min(i)+k%5)}
 spawn(i,'stone',-16,-23,i===0?2:min(i)+3);spawn(i,'stone',17,-24,min(i)+6);spawn(i,'boss',1,-55,i===0?3:9+10*i);
 for(const sign of [-1,1]){
  for(let k=0;k<16;k++)spawn(i,'mob',sign*(25+(k%5)*5+Math.sin(k*3)*2),-9-Math.floor(k/5)*15+Math.cos(k*2)*4,Math.min(99,min(i)+4+k%6));
  spawn(i,'stone',sign*36,-57,Math.min(99,min(i)+8))
 }
 });
 // Stream hunting grounds around players. Recently killed enemies stay on cooldown across sector changes.
 const hunting=zones.map(()=>new Map());
 function frontier(z,i,here){
  const cells=hunting[i],visible=new Set();
  for(const p of here){
   const cx=Math.round(p.x/70),cz=Math.round(p.z/70);
   for(let u=cx-1;u<=cx+1;u++)for(let v=cz-1;v<=Math.min(0,cz+1);v++){
    if(Math.abs(u)>15||v< -30||Math.abs(u)<2&&v>=-1)continue;
    const id=u+'/'+v;visible.add(id);
    if(cells.has(id))continue;
    const cell={at:time};cells.set(id,cell);
    const k=Math.abs((u*7717+v*307+i*97)%1009);
    for(let j=0;j<7;j++){
     const a=k+j*2.4,r=j<3?11:21+k%7;
     const x=70*u+r*Math.cos(a),w=70*v+r*Math.sin(a);
     if(Math.abs(x)>1052||w< -2098||w>6||Math.abs(x)<5||Math.abs(x%140)<4)continue;
     const m=spawn(i,j===6?'stone':'mob',x,w,Math.min(99,min(i)+Math.min(9,Math.floor(-v/5)+j%4+1)));m.sector=id
    }
   }
  }
  for(const [key,cell] of cells){
   if(visible.has(key)){cell.at=time;continue}
   if(time-cell.at<40)continue;
   const gone=new Set(z.m.filter(m=>m.sector===key).map(m=>m.id));
   z.m=z.m.filter(m=>m.sector!==key&&!gone.has(m.guardian));cells.delete(key)
  }
 }
 const live=()=>Array.from(active,id=>P[id]).filter(Boolean);
 const arena=A.create({P,stop,news,roles,fx,stats});
// Only populated regions simulate travelers. Their IDs are stable across saves.
const crowds=new Map(), replies=[];
let talkAt=12,chatter=0;
const aliases=['Lodos','Gölge','Duru','Alaz','Ekin','Pars','Kuzey','Sedef','Tuna','Mercan','Çınar','Kumru'];
const suffix=['','Reis','Sis','Dere','Ada','Tuz','Sütun','Dağ','Gece','Zirve'];
const stops=[[-2.8,.6],[3.4,-1.2],[-4.8,-4],[4.8,3.6],[-3.5,4.4],[2.5,-5.2],[-8,7],[7,7],[-9,-14],[11,-18],[-17,-27],[9,-36],[1,-48],[23,-15]];
function visitors(i){
 if(!crowds.has(i)){
 const town=stops.map(([x,z],j)=>{
 const id='bot'+i+'_'+j,b=character(id,(aliases[j]||['Aras','Poyraz'][j-12])+suffix[i],(j+i)%4);
 b.bot=true;b.slot=j;b.zone=i;b.lv=Math.min(99,Math.max(min(i),[18,34,31,7,25,15,9,22,24,12,16,28,38,48][j])+i);
 b.gold=800;b.gear=[0,1].map(k=>gear(k,Math.min(i+1,Math.floor(b.lv/10)),(j*3+k*2)%8));b.hp=stats(b).hp;
 b.horse=j===11;b.yaw=j%2?-1.1:1.3;b.next=time+1+j*.64;
 Object.assign(b,outside(x,z,obstacles(i)));
 P[id]=b;return b
 });crowds.set(i,town)
 }
 return crowds.get(i)
}
function sayLine(m){chat.push(m);if(chat.length>32)chat.shift()}
function botReply(b,p,text){
 const t=text.toLocaleLowerCase('tr-TR');
 if(/selam|^sa\b|merhaba|slm/.test(t))return 'Selam '+p.name+'! İyi avlar.';
 if(/görev|nasıl|teslim/.test(t))return 'Görevleri aç. Eksik hedefe Bul ile git, bitince en üstten teslim et.';
 if(/düello|pvp|arena/.test(t))return p.lv<15?'15 olunca düello atalım. Şimdilik gramer maçına varım.':'Düello daveti gönder, hazırım.';
 if(/ticaret|sat|alır/.test(t))return 'Ticaret menüsünden teklifini gönder.';
 if(/grup|parti/.test(t))return 'Grup daveti gönder. Avda peşinden gelirim.';
 return ['Kıyıda biraz mola vereceğim.','Ben de taş arıyorum.','Haritacı üç işaret istedi. Sen buldun mu?','Bugün demircide şansımı deneyeceğim.'][b.slot%4]
}
function botTick(players,dt){
 const regions=[...new Set(players.map(a=>a.zone))];
 for(const i of regions)for(const b of visitors(i)){
 b.run=false;b.act=Math.max(0,b.act-dt);b.cool=Math.max(0,b.cool-dt);
 const opponent=players.find(a=>a.id===b.duel&&a.duel===b.id&&a.zone===i&&!a.respawn);
 const leader=players.find(a=>a.zone===i&&b.party&&a.party===b.party&&!a.visit&&!a.respawn);
 if(b.duel&&!opponent){if(P[b.duel]?.duel===b.id)P[b.duel].duel='';b.duel=''}
 const foe=opponent||(leader&&zones[i].m.find(e=>e.id===leader.target&&e.hp>0));
 if(foe){
  if(dist(b,foe)>2.1)move(b,foe.x,foe.z,5.1,dt);
  else if(!b.cool){b.yaw=Math.atan2(foe.x-b.x,foe.z-b.z);b.cool=1.12;b.act=.36;
   fx(b,'slash',b.c,roles[b.c][2],foe);
   if(opponent)damage(b,foe,stats(foe).atk*.6);
   else if(foe.hp>1){foe.hp=Math.max(1,foe.hp-Math.round(stats(leader).atk*.37));foe.hit=.1}
  }
 }else if(leader){
  if(dist(leader,b)>3)move(b,leader.x+Math.sin(b.slot)*1.45,leader.z+Math.cos(b.slot)*1.45,6.8,dt)
 }else if(b.slot>=8&&players.some(a=>a.zone===i&&Math.hypot(a.x,a.z)>100)){
  const a=players.filter(a=>a.zone===i&&Math.hypot(a.x,a.z)>100)[0],t=b.slot*2.42+time*.059;
  const x=clamp(a.x+Math.cos(t)*17,-1054,1054),z=clamp(a.z+Math.sin(t)*19,-2100,8);
  if(dist(b,a)>62){b.x=x;b.z=z}
  else if(Math.hypot(b.x-x,b.z-z)>2.5)move(b,x,z,3.8,dt)
 }else if(time>b.next){
  if(!b.to){const n=b.slot<8?8:6;const [x,z]=stops[(b.slot+1+Math.floor(Math.random()*(n-1)))%n+(b.slot<8?0:8)];b.to=outside(x,z,obstacles(i));b.until=time+18}
  if(dist(b,b.to)<.26||time>b.until||!move(b,b.to.x,b.to.z,b.horse?4.6:1.75,dt)){b.to=null;b.next=time+3+Math.random()*9}
 }
 }
 if(regions.length&&time>=talkAt){
 const i=regions[chatter%regions.length],b=visitors(i)[(chatter*5+1)%12];
 sayLine(b.name+' [Bot] › '+['Meydanda grup kuran var mı?',lands[i][3]+' için iksir alın.','Gramer maçına kim gelir?','Demircide +5 oldu!','Taşın etrafında muhafızlar var.','Haritacının son işaretini buldum.'][chatter++%6]);talkAt=time+28+Math.random()*23
 }
 while(replies.length&&replies[0].at<=time){
 const {p,b,text,pm}=replies.shift();if(!active.has(p.id))continue;
 const msg=botReply(b,p,text);
 if(pm){p.mail.push(b.name+' → '+p.name+' · '+msg);p.mail=p.mail.slice(-10);news(p,'[Özel] '+b.name+' › '+msg)}
 else sayLine(b.name+' [Bot] › '+msg)
 }
}
function botOffer(p,b,kind,a){
 if(p.zone!==b.zone)return;
 if(kind==='trade'){
  const it=p.bag[a[3]],max=(it.tier+1)*(it.plus+1)*75;
  if(a[4]>max||a[4]>b.gold)return news(p,b.name+' en fazla '+Math.min(b.gold,max)+' altın öneriyor.');
  b.gold-=a[4];p.gold+=a[4];p.bag.splice(a[3],1);return news(p,b.name+' eşyayı aldı. +'+a[4]+' altın.')
 }
 if(kind==='friend'){if(!p.friends.includes(b.id))p.friends.push(b.id);return news(p,b.name+' arkadaşlarına eklendi.')}
 if(kind==='duel'){if(dist(p,b)>35)return news(p,'Düello için rakibine yaklaş.');p.duel=b.id;b.duel=p.id;b.hp=stats(b).hp;stop(p);stop(b);p.target=b.id;return news(p,b.name+' düelloyu kabul etti.')}
 if(kind==='party'){if(b.party&&live().some(a=>a.party===b.party&&a.party!==p.party))return news(p,'Başka bir grupla avlanıyor.');b.party=p.party||(p.party='g'+seq++);return news(p,b.name+' grubuna katıldı.')}
 if(kind==='guild'){b.guild=p.guild;return news(p,b.name+' loncaya katıldı.')}
 if(kind==='marry'&&wedding(p,b)){p.ring=false;p.spouse=b.id;b.spouse=p.id;fx(p,'ring',3,'#ffdf7d');return news(p,b.name+' ile evlendin!')}
 if(['quiz','fight','quiz3','fight3'].includes(kind))return arena.start(p,b,kind.replace('3',''),kind.endsWith('3')?3:1)
}


 function connect(p){p.hero=Number.isInteger(p.hero)&&p.hero>=0&&p.hero<65?p.hero:-1;p.chatAt=0;p.x=clamp(p.x,-limits.x,limits.x);p.z=clamp(p.z,limits.north,limits.south);A.init(p);arena.cancel(p);
 if(/^bot[0-9]_/.test(p.spouse)){visitors(+p.spouse[3]);const b=P[p.spouse];if(b?.bot){b.spouse=p.id;b.dress=p.dress==='gelinlik'?'smokin':'gelinlik'}}
 if(p.duel?.startsWith('bot'))p.duel='';
 P[p.id]=p;active.add(p.id);return p}
 function stop(p){p.target='';p.to=null;p.walk=[0,0];p.run=false}
 function leave(p){arena.leave(p);if(P[p.duel])P[p.duel].duel='';p.duel='';p.invite=null;stop(p);active.delete(p.id)}
 function fx(p,type,val,color,e=null){effects.push({foe:e?{x:e.x,z:e.z}:null,travel:e?(p.c>=2?.21+dist(p,e)*.026:p.c===1?.174:.245):0,owner:p.id,id:seq++,x:p.x,z:p.z,zone:p.zone,type,val,color});if(effects.length>80)effects.shift()}
 const allies=p=>live().filter(a=>a.zone===p.zone&&!a.respawn&&!a.visit&&!arena.inside(a)&&(p===a||p.party&&a.party===p.party&&dist(a,p)<25));
 function jobStep(p,type,meta){
 if(!p||p.bot||p.zone!==0||p.visit||p.respawn||!Array.isArray(p.jobs))return;
 for(const job of jobs){
  const st=p.jobs[job.index];
  if(!st||st.stage!==1||st.n>=job.need||job.type!==type)continue;
  if(type==='skill'&&job.slot!==meta)continue;
  if(type==='buy'&&job.item==='pot'&&meta!==0&&meta!==1)continue;
  st.n=Math.min(job.need,st.n+1);
  if(st.n>=job.need){news(p,'✓ '+job.title+' hazır! Teslim için J.');fx(p,'ring',2,'#75f7d8')}
  else news(p,job.title+' · '+st.n+'/'+job.need);
 }
 }
 function reward(p,e){
 const z=zones[p.zone],i=p.zone,stone=e.t==='stone',boss=e.t==='boss';e.dead=boss?35:stone?25:9;e.aggro='';
 if(stone&&i===0)for(const m of z.m)if(m.guardian===e.id)m.hp=0;
 allies(p).forEach(o=>{
 let q=o.quests[i],k=boss?2:stone?1:0;
 if(o.taken[i]&&!q[3]&&e.t!=='guard')q[k]=Math.min(k?1:5,q[k]+1);
 let route=o.routes[i];if(e.t==='mob'&&route.hunt>=0)route.hunt=Math.min(10,route.hunt+1);
 jobStep(o,e.t);
 const value=Math.round(A.hunt(o,e)*(o===p?1:.82)*(allies(p).length>1?1.12:1));grant(o,value);
 if(o.lv<99)fx(o,'text','+'+value+' TP','#9bffd3');
 });
 const g=Math.round((12+e.lv*2)*(stone?6:boss?9:1));p.gold+=g;
 const needLoot=i===0&&Array.isArray(p.jobs)&&p.jobs.some((st,idx)=>st.stage===1&&jobs[idx].type==='loot'&&st.n<jobs[idx].need);
 if(stone||boss||Math.random()<(needLoot?.55:.3)){
 const drop={id:'d'+seq++,x:e.x,z:e.z,owner:p.id,life:75,ore:stone?5:boss?3:1,item:(stone||boss||Math.random()<.3)?gear(Math.random()<.5?0:1,i,boss?2:Math.random()<.25?1:0):null};z.drops.push(drop);
 news(p,'Ganimet düştü. Yaklaş ve F ile al.')}
 fx(p,'text','+'+g+' altın','#ffdd70');
 }
 function damage(p,e,n,skill=0){
 if(e.hp<=0)return;
 const crit=Math.random()<stats(p).crit;
 const amount=Math.max(1,Math.round(n*(crit?1.75:1)*(.92+.16*Math.random())));
 e.hp=Math.max(0,e.hp-amount);e.hit=.16;fx({...e,zone:p.zone},'text',amount+(crit?'!':''),crit?'#ffd257':'#fff1d0');
 if(e.t==='stone'){
  let spawned=null;
  while(e.hp>0&&e.wave<3&&e.hp/e.max<=.75-.25*e.wave){
    e.wave++;news(p,'Taş çatladı. Muhafızlar uyandı!');
    for(let k=0;k<2;k++){let a=k*Math.PI+e.wave;const g=spawn(p.zone,'guard',e.x+Math.cos(a)*3,e.z+Math.sin(a)*3,e.lv,e.id);g.aggro=p.id;if(!spawned)spawned=g}
  }
  if(spawned&&p.zone===0&&!p.visit&&p.target===e.id&&Array.isArray(p.jobs)&&jobs.some(j=>j.type==='guard'&&p.jobs[j.index]?.stage===1&&p.jobs[j.index].n<j.need)){
    p.target=spawned.id;news(p,'Hedef uyanan muhafıza çevrildi!');
  }
 }else if(e.t)e.aggro=p.id;
 if(e.hp<=0){
 if(e.t)reward(p,e);
 else{p.duel=e.duel='';e.hp=stats(e).hp;stop(p);stop(e);[p,e].forEach(a=>news(a,'Düelloyu '+p.name+' kazandı.'))}
 }
 }
 function target(p,id){return zones[p.zone].m.find(m=>m.id===id&&m.hp>0)||(p.duel&&id===p.duel&&P[id]?.duel===p.id&&P[id].zone===p.zone?P[id]:null)}
 const near=(p,list)=>list.filter(e=>e.hp>0).sort((a,b)=>dist(p,a)-dist(p,b))[0];
 function cast(p,k){
 const cost=[9,18,24,34][k];if(!cost||p.lv<[1,4,9,16][k]||p.cd[k]>0||p.mp<cost)return news(p,'Beceri hazır değil. Seviye, ruh ve süreyi kontrol et.');
 const z=zones[p.zone],e=target(p,p.target)||near(p,z.m),c=p.c,rank=1+.09*(p.ranks[k]-1);
 const friendly=k===2||(k===1&&c===3);
 if(!friendly&&(!e||dist(p,e)>(c>=2?13:8)))return news(p,'Hedefe yaklaş.');
 p.mp-=cost;p.cd[k]=[3,7,16,14][k];p.act=.45;
 if(friendly)fx(p,'ring',k,roles[c][2]);
 if(friendly){for(const a of (c===3||c===0?allies(p):[p])){
 if(k===2)a.buff=7+rank*1.6;
 else a.hp=Math.min(stats(a).hp,a.hp+stats(a).hp*.38*rank)
 }jobStep(p,'skill',k);return}
 p.yaw=Math.atan2(e.x-p.x,e.z-p.z);
 if(c<=1&&dist(e,p)>3){Object.assign(p,outside(e.x-1.6*Math.sin(p.yaw),e.z-1.6*Math.cos(p.yaw),obstacles(p.zone)))}
 fx(p,'ring',k,roles[c][2],e);
 const dmg=stats(p).atk*rank*[1.85,2.45,0,3.6][k]*(c===1?1.14:1);
 const targets=e.t&&(k===3||c===0||c===3)?z.m.filter(m=>m.hp>0&&dist(m,e)<(k===3?6:3.5)):[e];
 let landed=false;
 for(const a of targets){if(a.hp>0){if(a.t)landed=true;damage(p,a,dmg,k);if(a.t){if(c===1&&k===1)a.poison=4;if(c===3||k===3)a.slow=3}}}
 if(landed)jobStep(p,'skill',k);
 if(c===2&&k===1)p.hp=Math.min(stats(p).hp,p.hp+dmg*.5);
 }
 function travel(p,i,x=0,z=3){
 if(!Number.isInteger(i)||!lands[i]||p.lv<min(i)||p.duel)return news(p,'Seyahat için seviye sınırını ve düello durumunu kontrol et.');
 arena.cancel(p);stop(p);p.visit=false;p.zone=i;p.x=x;p.z=i===4&&z===3?7.6:z;news(p,lands[i][0]+' • '+lands[i][1])
 }
 function collect(p){
 const z=zones[p.zone],d=z.drops.filter(a=>dist(a,p)<8&&(a.owner===p.id||a.life<30)).sort((a,b)=>dist(a,p)-dist(b,p))[0];
 if(!d)return news(p,'Yakında toplayabileceğin ganimet yok.');
 if(d.item&&p.bag.length>=30)return news(p,'Çantanda yer aç.');
 fx(p,'loot',0,'#ffcc75');z.drops.splice(z.drops.indexOf(d),1);p.ore+=d.ore;if(d.item)p.bag.push(d.item);news(p,'+'+d.ore+' cevher'+(d.item?' ve yeni ekipman':''));jobStep(p,'loot')
 }
 const cost=n=>[70*(n+1)*(n+1),2+n,chances[n]];
 function act(p,a){
 if(!Array.isArray(a))return;let [op,b,c]=a;
 if(p.respawn&&op!=='cancel'){
  if(op!=='walk')news(p,'Köye dönünce tekrar dene.');
  return
 }
 if(arena.inside(p))return arena.action(p,op,b,c);
 let proof=false;
 if(op==='choice'){
  const pass=arena.respond(p,b,c);if(!pass)return;
  op=pass.op;b=pass.slot;proof=true;
 }
 if(op==='cancel'){arena.cancel(p);return}
 const i=p.zone,z=zones[i],s=stats(p),q=p.quests[i],o=P[b],idx=Number.isInteger(b)&&b>=0&&b<p.bag.length;
 const route=p.routes[i];
 if(op==='winter'&&!p.duel){
  if(p.lv>=40)return travel(p,4);
  if(!p.visit){p.back=p.zone;stop(p);arena.cancel(p);p.zone=4;p.x=0;p.z=7.6;p.yaw=Math.PI;p.visit=true;news(p,'Erdek Kış Meydanı • Ziyaretçi • M ile geri dön.')}
  return
 }
 if(p.visit&&!['walk','go','travel','say','cancel','practice','review','choice','level','wear','horse','ally','letter','split','hero'].includes(op))return news(p,'Meydan ziyareti • M ile bölgenize dönün.');
 const trial=()=>{if(proof)return true;arena.ask(p,op,b);return false};
 switch(op){
 case 'level': if([...A.levels,'Auto'].includes(b)){arena.cancel(p);p.study.level=b}break;
 case 'practice':case 'review':if(!proof)arena.ask(p,op);else jobStep(p,'grammar');break;
 case 'arena':arena.start(p,null,b,c);break;
 case 'takeQuest':if(!p.taken[i]&&!q[3]&&trial()){p.taken[i]=true;news(p,lands[i][0]+' • Görev alındı.')}break;
 case 'scout':if(!route.stage&&trial()){route.stage=1;news(p,'Üç işaret taşını bul.')}break;
 case 'delivery':if(questState(p).map&&trial()){route.stage=2;p.gold+=190*(i+1);p.ore+=4;grant(p,A.prize(p,op));news(p,'Haritacı defterini mühürledi. +4 cevher.')}break;
 case 'contract':if(route.hunt<0&&trial()){route.hunt=0;news(p,'Av emri alındı. On yaratık avla.')}break;
 case 'bounty':if(questState(p).hunt&&trial()){route.hunt=-1;route.runs++;p.gold+=80*(i+1);p.ore+=2;grant(p,A.prize(p,op));news(p,'Av emri tamamlandı. +2 cevher.')}break;
 case 'jobTake':{if(!Number.isInteger(b)||b<0||b>=jobs.length)return;if(i!==0||p.visit)return news(p,'Bu görev yalnızca Edincik’te alınır.');
 const job=jobs[b],st=p.jobs?.[b];if(!st||st.stage!==0)return;if(p.lv<job.lv)return news(p,'Bu görev '+job.lv+'. seviyede açılır.');
 if(!trial())return;st.stage=1;st.n=0;news(p,'Edincik · '+job.title+' alındı.');break}
 case 'jobTurn':{if(!Number.isInteger(b)||b<0||b>=jobs.length)return;if(i!==0||p.visit)return news(p,'Bu görev Edincik’te teslim edilir.');
 const job=jobs[b],st=p.jobs?.[b];if(!st||st.stage!==1||st.n<job.need)return news(p,'Önce görev hedefini tamamla.');
 if(!trial())return;st.stage=2;st.n=job.need;const rw=jobReward(p,job);p.gold+=rw.gold;p.ore+=rw.ore;if(rw.hp)p.pots[0]+=rw.hp;if(rw.mp)p.pots[1]+=rw.mp;grant(p,rw.xp);
 fx(p,'ring',2,'#75f7d8');news(p,job.title+' · +'+rw.gold+' altın, +'+rw.ore+' cevher'+(rw.hp+rw.mp?', +'+(rw.hp+rw.mp)+' iksir':'')+(rw.xp?', +'+rw.xp+' TP':''));break}
 case 'ally':if(p.lv>=5)p.companion=!p.companion;break;
 case 'letter':if(o&&o!==p&&(active.has(b)||o.bot)&&typeof c==='string'&&c.trim()){
 if(o.bot)replies.push({p,b:o,text:c.slice(0,110),pm:true,at:time+1.7});else news(o,'[Özel] '+p.name+' › '+c.slice(0,110));
 for(const h of [o,p]){h.mail.push(p.name+' → '+o.name+' · '+c.slice(0,110));if(h.mail.length>10)h.mail.shift()}}break;
 case 'split':if(c==='party'&&p.party&&typeof b==='string')for(const h of live())if(h.party===p.party){h.mail.push('[Grup] '+p.name+' › '+b.slice(0,110));if(h.mail.length>10)h.mail.shift()}break;
 case 'trinket':if(Number.isInteger(b)&&b>=0&&b<4&&p.gold>=120*(i+1)&&p.ore>=1){p.charms??=[0,0,0,0];if(p.charms[b]>=9||!trial())return;p.charms[b]++;p.gold-=120*(i+1);p.ore--;news(p,'Aksesuar kuşanıldı.')}break;

 case 'walk':stop(p);p.walk=[clamp(Number(b)||0,-1,1),clamp(Number(c)||0,-1,1)];break;
 case 'go':if(Number.isFinite(b)&&Number.isFinite(c)){stop(p);p.to={x:clamp(b,p.visit?-10:-limits.x,p.visit?10:limits.x),z:clamp(c,p.visit?-8:limits.north,limits.south)}}break;
 case 'attack':{const e=b?target(p,b):near(p,z.m.filter(m=>dist(p,m)<=24));if(e){stop(p);p.target=e.id}else if(!b)news(p,'Yakında düşman yok. Önce yaklaş veya J’den hedef seç.');break}
 case 'skill':if(Number.isInteger(b))cast(p,b);break;
 case 'pot':if((b===0||b===1)&&p.pots[b]&&p.pot<=0){p.pots[b]--;fx(p,'pot',b,b?'#55aaff':'#fa6f61');p.pot=2;let key=b?'mp':'hp';p[key]=Math.min(s[key],p[key]+s[key]*.55)}break;
 case 'pick':collect(p);break;
 case 'travel':travel(p,b);break;
 case 'horse':if(p.lv<25)return news(p,'At 25. seviyede açılır.');p.horse=!p.horse;news(p,p.horse?'Atına bindin.':'Attan indin.');break;
 case 'turn':if(!p.taken[i]||q[3]||!questState(p).complete)return news(p,'Önce bölgedeki görevleri bitir.');
 if(questState(p).locked)return news(p,'Son çan için önceki dokuz yankı ve 99. seviye gerekiyor.');
 if(!trial())return;q[3]=1;p.gold+=350*(i+1);p.ore+=8;grant(p,A.prize(p));news(p,lands[i][6]);break;
 case 'stat':if(p.points&&[0,1,2].includes(b)){p.s[b]++;p.points--}break;
 case 'rank':if(p.sp&&[0,1,2,3].includes(b)&&p.lv>=[1,4,9,16][b]&&p.ranks[b]<20){p.sp--;p.ranks[b]++}break;
 case 'equip':if(idx){const it=p.bag[b];if(p.lv>=min(it.tier)){p.bag[b]=p.gear[it.slot];p.gear[it.slot]=it}}break;
 case 'sell':if(idx){const it=p.bag.splice(b,1)[0];p.gold+=65*(it.tier+1)*(it.plus+1)}break;
 case 'forge': if(b===0||b===1){const it=p.gear[b],[g,r,ch]=cost(it.plus);if(!ch||p.gold<g||p.ore<r)return news(p,'Altın veya cevher yetersiz.');
 if(!trial())return;p.gold-=g;p.ore-=r; if(Math.random()*100<ch){it.plus++;news(p,'Başarılı! Yeni kademe +'+it.plus);fx(p,'ring',2,'#ffd163')}else news(p,'Dövme tutmadı. Eşyanın kademesi korundu.')}break;
 case 'tailor':{
 const price=b==='smokin'?750:b==='gelinlik'?900:0;p.wardrobe??=[];
 if(!price||p.wardrobe.includes(b))return;
 if(p.gold<price)return news(p,'Altın yetersiz.');
 p.gold-=price;p.wardrobe.push(b);news(p,'Yeni kıyafet çantanda. Giymek için I.');break}
 case 'hero':{const h=b===-1?-1:Number.isInteger(b)&&b>=0&&b<65?b:null;if(h!==null){p.hero=h;news(p,h<0?'Varsayılan sınıf yüzüne dönüldü.':'Kahraman görünümü güncellendi.')}break}
 case 'wear':if(b===''||p.wardrobe?.includes(b)){p.dress=b;news(p,b?'Düğün kıyafetin üzerinde.':'Zırhın yeniden görünüyor.')}break;
 case 'buy':{let price=[30,25,1200,230*(1+i),230*(1+i)][b];if(!Number.isInteger(b)||!price||p.gold<price||p.bag.length>=30)return news(p,'Altını ve çantanı kontrol et.');
 if(b===2&&p.ring)return;p.gold-=price;if(b<2)p.pots[b]+=5;else if(b===2)p.ring=true;else p.bag.push(gear(b-3,i));jobStep(p,'buy',b);break}
 case 'gather':{const npc=people[b];if(![3,4].includes(b)||Math.hypot(p.x-npc[1],p.z-npc[2])>4)return news(p,'Önce noktaya yaklaş.');
 if(p.gather>0)return;p.gather=6;if(b===3){p.pots[0]++;p.gold+=30*(1+i);news(p,'Avını sattın ve bir can iksiri aldın.');jobStep(p,'fish')}else{p.ore+=3;news(p,'+3 cevher çıkardın.');jobStep(p,'mine')}break}
 case 'say':if(typeof b==='string'&&b.trim()){sayLine(p.name+' › '+b.slice(0,125));if(time>=(p.chatAt||0)&&b.trim().length>1){p.chatAt=time+9;replies.push({p,b:visitors(i)[(chatter++*3)%8],text:b.slice(0,125),at:time+1.7})}}break;
 case 'guild':if(p.lv>=10&&!p.guild&&clean(b).length>1&&!Object.values(P).some(a=>a.guild===clean(b)))p.guild=clean(b);else news(p,'Benzersiz bir ad ve 10. seviye gerekli.');break;
 case 'un':if(b==='party'||b==='guild')p[b]='';break;
 case 'ask':if((!active.has(b)&&!o?.bot)||o===p||arena.inside(o)||o.visit||!['party','guild','duel','marry','trade','friend','quiz','fight','quiz3','fight3'].includes(c))return;
 if(c.startsWith('fight')&&(p.lv<15||o.lv<15))return news(p,'Arena 15. seviyede açılır.');
 if(c==='duel'&&(p.lv<15||o.lv<15||i!==o.zone||p.duel||o.duel))return news(p,'Düello için aynı bölge ve iki tarafta 15. seviye gerekir.');
 if(o.bot&&c==='marry'&&!o.spouse&&p.lv>=30&&o.lv>=30&&p.ring&&['gelinlik','smokin'].includes(p.dress)){o.wardrobe=['gelinlik','smokin'];o.dress=p.dress==='gelinlik'?'smokin':'gelinlik'}
 if(c==='marry'&&!wedding(p,o))return news(p,'İkiniz de 30. seviye olmalısınız. Bir smokin ve bir gelinlik giyin. Teklif edene alyans gerekli.');
  if(c==='guild'&&!p.guild)return news(p,'Önce bir lonca kur.');
 if(c==='trade'&&(!Number.isInteger(a[3])||!p.bag[a[3]]||!Number.isSafeInteger(a[4])||a[4]<0))return;
 if(o.bot)return botOffer(p,o,c,a);
 o.invite={from:p.id,kind:c,until:time+35,item:c==='trade'?p.bag[a[3]]:null,price:a[4]||0};news(p,'Teklif gönderildi.');break;
 case 'answer':{const v=p.invite;p.invite=null;if(!v||!b||!active.has(v.from)||v.until<time)return;const u=P[v.from];
 if(arena.inside(u)||u.visit)return;
 if(v.kind==='friend'){if(!u.friends.includes(p.id))u.friends.push(p.id);if(!p.friends.includes(u.id))p.friends.push(u.id);news(p,'Arkadaş eklendi.');news(u,'Arkadaş eklendi.')}
 if(['quiz','fight','quiz3','fight3'].includes(v.kind))return arena.start(u,p,v.kind.replace('3',''),v.kind.endsWith('3')?3:1);
 if(v.kind==='party')p.party=u.party||(u.party='g'+seq++);
 if(v.kind==='guild'&&!p.guild)p.guild=u.guild;
 if(v.kind==='duel'&&!p.duel&&!u.duel&&p.zone===u.zone&&!u.respawn){p.duel=u.id;u.duel=p.id}
 if(v.kind==='marry'){
 if(!wedding(u,p)){for(let a of [u,p])news(a,'Nikâh gerçekleşmedi. Alyansı, smokini ve gelinliği kontrol edin.');return}
 p.spouse=u.id;u.spouse=p.id;u.ring=false;
 for(let a of [u,p]){news(a,'Evlendiniz! Eşine gitmek için G.');fx(a,'ring',3,'#ffdf7d');fx(a,'text','♥','#ffacc7');a.invite=null}
 }
 if(v.kind==='trade'&&u.bag.includes(v.item)&&p.gold>=v.price&&p.bag.length<30){u.gold+=v.price;p.gold-=v.price;p.bag.push(u.bag.splice(u.bag.indexOf(v.item),1)[0])}break}
 case 'spouse':if((active.has(p.spouse)||P[p.spouse]?.bot)&&!P[p.spouse].visit){const a=P[p.spouse];travel(p,a.zone,a.x+1,a.z)}else news(p,'Eşin çevrimiçi değil.');break;
 case 'list':if(idx&&Number.isSafeInteger(c)&&c>0&&c<1e7)market.push({id:'l'+seq++,owner:p.id,name:p.name,price:c,it:p.bag.splice(b,1)[0]});break;
 case 'take':{const a=market.find(m=>m.id===b);if(!a||p.bag.length>=30)return;if(p.id!==a.owner){if(p.gold<a.price)return news(p,'Altın yetersiz.');p.gold-=a.price;P[a.owner].gold+=a.price}p.bag.push(a.it);market.splice(market.indexOf(a),1);break}
 }
 }

 function move(a,x,z,speed,dt){
 const list=obstacles(a.zone);
 if(list.length&&!a.walk?.some(Boolean)){
 ({x,z}=outside(x,z,list));({x,z}=steer(a,x,z,list))
 }
 const d=Math.hypot(x-a.x,z-a.z);if(d<.08)return false;
 a.yaw=Math.atan2(x-a.x,z-a.z);a.run=true;
 a.x=clamp(a.x+Math.sin(a.yaw)*Math.min(d,speed*dt),-limits.x,limits.x);a.z=clamp(a.z+Math.cos(a.yaw)*Math.min(d,speed*dt),limits.north,limits.south);if(list.length)Object.assign(a,outside(a.x,a.z,list));if(a.visit){a.x=clamp(a.x,-10,10);a.z=clamp(a.z,-8,10)}return true
 }
 function tick(dt){
 time+=dt;arena.tick(dt);const players=live().filter(a=>!arena.inside(a));
 botTick(players,dt);
 for(const p of players){
 p.run=false;const s=stats(p);
 for(const k of ['cool','buff','pot','act','hit','gather'])p[k]=Math.max(0,(p[k]||0)-dt);
 p.cd=p.cd.map(n=>Math.max(0,n-dt));if(p.invite?.until<time)p.invite=null;
 if(p.respawn>0){p.respawn-=dt;if(p.respawn<=0){p.respawn=0;p.hp=s.hp;p.mp=s.mp;p.x=0;p.z=3}continue}
 p.mp=Math.min(s.mp,p.mp+dt*s.mp*.032);p.hp=Math.min(s.hp,p.hp+dt*s.hp*((p.hit||p.target) ? .0015 : .015));
 const speed=(p.horse?11.7:5.9)+(p.charms?.[1]||0)*.112;
 const route=p.routes[p.zone];if(route.stage===1)A.spots.forEach(([x,z],j)=>{
  if(!route.visited.includes(j)&&Math.hypot(p.x-x,p.z-z)<3.4){route.visited.push(j);news(p,A.landmarks[p.zone][j]+' • '+route.visited.length+'/3');fx(p,'ring',2,'#68fdd5')}
 });
 if(p.zone===0&&!p.visit&&Array.isArray(p.jobs)){
  for(const job of jobs){
   const st=p.jobs[job.index];if(!st||st.stage!==1||st.n>=job.need)continue;
   if(job.type==='visit'){
    if(Math.hypot(p.x-job.x,p.z-job.z)<(job.r||4.5)){st.n=job.need;news(p,'✓ '+job.title+' hazır! Teslim için J.');fx(p,'ring',2,'#75f7d8')}
   }else if(job.type==='route'){
    const pt=job.pts[st.n];
    if(pt&&Math.hypot(p.x-pt[0],p.z-pt[1])<4.5){st.n++;if(st.n>=job.need){news(p,'✓ '+job.title+' hazır! Teslim için J.');fx(p,'ring',2,'#75f7d8')}else{news(p,job.title+' · '+pt[2]+' ('+st.n+'/'+job.need+')');fx(p,'ring',2,'#68fdd5')}}
   }
  }
 }
 if(p.walk[0]||p.walk[1])move(p,p.x+p.walk[0]*2,p.z+p.walk[1]*2,speed,dt);
 else if(p.to){if(!move(p,p.to.x,p.to.z,speed,dt))p.to=null}
 else if(p.target){
 const e=target(p,p.target);if(!e){stop(p);continue}
 if(dist(p,e)>(p.c===3?8:p.c===2?5:2.1)+(e.t==='stone' ? .7 : 0))move(p,e.x,e.z,speed,dt);
 else if(!p.cool){p.cool=p.c===1?.48:.69;p.act=.36;p.yaw=Math.atan2(e.x-p.x,e.z-p.z);
 damage(p,e,s.atk*(p.c===1?.8:1)*(p.buff?1.35:1)*(p.companion&&e.t?1.12:1));fx(p,'slash',p.c,roles[p.c][2],e)}
 }
 }
 zones.forEach((z,i)=>{
 const here=players.filter(p=>p.zone===i&&!p.visit);if(!here.length)return;frontier(z,i,here);
 z.drops=z.drops.filter(d=>(d.life-=dt)>0);
 for(const e of z.m){
 e.run=false;e.hit=Math.max(0,e.hit-dt);e.act=Math.max(0,e.act-dt);e.cd=Math.max(0,e.cd-dt);
 if(e.hp<=0){
 if(e.t==='guard'||(e.dead-=dt)>0)continue;
 e.hp=e.max;e.x=e.ox;e.z=e.oz;e.wave=0;e.poison=0;
 if(e.t==='stone')for(const m of z.m)if(m.guardian===e.id)m.hp=0
 }
 if(e.t==='stone')continue;
 if(e.poison>0){e.poison-=dt;e.hp=Math.max(1,e.hp-e.max*dt*.035)}
 e.slow=Math.max(0,e.slow-dt);
 const p=here.find(p=>!p.respawn&&p.id===e.aggro&&dist(e,p)<13)||near(e,here.filter(p=>!p.respawn&&dist(p,e)<(e.t==='boss'?6:3.8)));
 if(!p||dist(e,{x:e.ox,z:e.oz})>15){e.aggro='';move(e,e.ox,e.oz,3,dt);continue}
 e.aggro=p.id;
 if(dist(p,e)>(e.t==='boss'?2.5:1.65))move(e,p.x,p.z,e.slow?1.2:2.8,dt);
 else if(!e.cd){
 e.cd=1.45;e.act=.45;e.yaw=Math.atan2(p.x-e.x,p.z-e.z);
 let hit=Math.max(4,Math.round(((14+e.lv*2.65)*(e.t==='boss'?2:e.t==='guard'?.6:1)-stats(p).def*.74)*(p.buff?.55:1)));
 p.hp=Math.max(0,p.hp-hit);p.hit=.28;fx(p,'text','−'+hit,'#ff7661');
 if(!p.hp){arena.cancel(p);p.respawn=3;p.horse=false;stop(p);if(p.duel){P[p.duel].duel='';p.duel=''}news(p,'Düştün. Üç saniye sonra köye döneceksin.')}
 }
 }
 z.m=z.m.filter(m=>m.t!=='guard'||m.hp>0)
 })
 }
 function view(p,last=0){
 const others=live().filter(a=>a!==p&&!arena.inside(a)).concat(visitors(p.zone)).map(({id,bot,name,c,lv,x,z,yaw,hp,zone,run,act,horse,guild,party,duel,gear,dress,spouse,charms,companion,hero})=>({id,bot,name,c,lv,x,z,yaw,hp,zone,run,act,horse,guild,party,duel,gear,dress,spouse,charms,companion,hero}));
 return {p,match:arena.view(p),ranking:live().map(a=>[a.name,a.study.crowns,a.study.right]).sort((a,b)=>b[1]-a[1]||b[2]-a[2]).slice(0,active.size>8?15:10),others,zone:{m:zones[p.zone].m.filter(e=>!e.sector||dist(e,p)<100||p.target===e.id),drops:zones[p.zone].drops},chat,market,fx:effects.filter(f=>f.id>last&&f.zone===p.zone),last:seq-1}
 }
 return {connect,leave,act,tick,view,P,active,zones,market}
}
return {world,limits,waypoints,questState,jobs,jobReward,jobReady,roles,lands,people,unlocks,character,grant,stats,min,xp,dist,clamp,clean};
})();
if(typeof module!=='undefined')module.exports=Marmara;
