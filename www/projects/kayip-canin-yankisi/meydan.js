'use strict';
// Rules shared by the offline world and the LAN host.
const Meydan=(()=>{
const bank=typeof module==='undefined'?DilHavuzu:require('./sorular');
const levels=['A1','A2','B1','B2','C1','C2'];
const brackets=[[1,5,10,20],[6,15,30,60],[16,25,80,150],[26,40,200,400],[41,60,500,1000],[61,75,1500,3000],[76,90,4000,8000],[91,99,10000,12500]];
function kills(l){const [a,b,m,n]=brackets.find(([a,b])=>l>=a&&l<=b);return Math.round(m+(n-m)*(l-a)/(b-a))}
const xp=l=>100*kills(l);
const hunt=(p,e)=>Math.max(1,Math.round(100*({mob:1,guard:.28,boss:4.2,stone:2.6}[e.t]||1)*Math.min(1.35,Math.max(.04,1+(e.lv-p.lv)*(e.lv<p.lv?.145:.05)))));
const prize=(p,kind='turn')=>p.lv===99?0:Math.round(xp(p.lv)*(kind==='turn'?Math.max(.025,.08-(p.lv-1)*.00065):kind==='delivery'?.015:Math.min(.012,200/xp(p.lv))));
const tier=p=>levels.includes(p.study.level)?p.study.level:levels[p.lv<11?0:p.lv<26?1:p.lv<46?2:p.lv<66?3:p.lv<86?4:5];
const bucket=levels.map(l=>bank.flatMap(([lev],i)=>lev===l?[i]:[]));
const landmarks=[['Yel Değirmeni','Taş Han','Zeytin Geçidi'],['Mendirek','Gümrük Kulesi','Kuşaklı Han'],['Turna İskelesi','Sazlık Gözcüsü','Kuş Halkası'],['Şifa Pınarı','Kervan Köprüsü','Çınarlı Han'],['Fener Tepesi','Korsan İskelesi','Mermer Sarnıç'],['Tuz Kuyusu','Yitik Kervan','Kum Saati'],['Hadrian Sütunları','Agora','Batı Kapısı'],['Kestane Ocağı','Orman Gözcüsü','Sisli Geçit'],['Çan Kulesi','Yazıhane','Kemerli Avlu'],['Son Nöbet','Yankı Sütunu','Onuncu Kapı']];
const spots=[[-44,-18],[43,-32],[0,-64]];
const jobs=[
 {index:0,lv:1,title:'Çeşmedeki Fısıltı',type:'visit',need:1,x:-14,z:-9,r:4.5,gold:45,ore:1,hp:2,mp:1,xpRate:.032,story:'Haydar, Derya’nın çeşmeden gelen sesinin eski kuyu taşından yankılandığını söylüyor. Köyün kuzeyindeki taş yığınına yürü ve izi yokla.',obj:'Kuzeydeki Eski Kuyu Taşına git'},
 {index:1,lv:1,title:'Kıyıdaki Ağ',type:'fish',need:1,gold:50,ore:1,hp:2,mp:1,xpRate:.034,story:'Balıkçı, fırtına gecesi Derya’nın bakır düğmesinin ağlara takıldığını hatırlıyor. İskeleden bir kez olta atıp kıyı akıntısını yokla.',obj:'Balıkçıda avlan (F)'},
 {index:2,lv:2,title:'Zeytinlikte İlk İz',type:'mob',need:3,gold:65,ore:1,hp:2,mp:1,xpRate:.038,story:'Zeytinliğin girişindeki yaban domuzları Derya’nın bıraktığı kurdeleyi çiğnemiş. Üç yaban domuzu temizleyip patikayı aç.',obj:'Yaban Domuzu avla'},
 {index:3,lv:2,title:'Ocak Damarı',type:'mine',need:1,gold:60,ore:2,hp:1,mp:1,xpRate:.035,story:'Demirci, Derya’nın çatlak düdüğünün Edincik bakırından döküldüğünü söylüyor. Kıyı ocağından cevher çıkar.',obj:'Ocakta maden çıkar (F)'},
 {index:4,lv:3,title:'Yol Azığı',type:'buy',item:'pot',need:1,gold:75,ore:1,hp:2,mp:2,xpRate:.032,story:'Tüccar, Derya’nın o gece yola çıkarken yanına iksir almadığını anlatıyor. Aynı hataya düşme; Tüccardan iksir tedarik et.',obj:'Tüccardan can veya ruh iksiri al'},
 {index:5,lv:3,title:'İlk Darbe Talimi',type:'skill',slot:0,need:3,gold:80,ore:2,hp:2,mp:2,xpRate:.04,story:'Zeytinlik derinleştikçe sıradan vuruşlar yetmez. Derya’nın izini koruyan düşmanlara ilk becerini (1) üç kez isabet ettir.',obj:'1. beceriyle düşmana isabet ettir'},
 {index:6,lv:4,title:'Kayıp Seyir Notu',type:'grammar',need:2,gold:90,ore:2,hp:1,mp:2,xpRate:.036,story:'Derya’nın defterinden kopan iki kâğıtta İngilizce denizcilik notları var. Gramer taliminde iki soruyu doğru çözüp notları aç.',obj:'Gramer taliminde doğru yanıt ver'},
 {index:7,lv:4,title:'Topraktan Kalan',type:'loot',need:1,gold:95,ore:2,hp:2,mp:1,xpRate:.038,story:'Zeytinlikteki çatışmalardan sonra toprakta bakır kırıntıları parlıyor. Düşen bir ganimete yaklaşıp F ile topla.',obj:'Düşen ganimet topla (F)'},
 {index:8,lv:5,title:'Üç Kıyı Noktası',type:'route',need:3,pts:[[-9,9,'Balıkçı İskelesi'],[9,6,'Bakır Ocağı'],[-3,-3,'Haydar’ın Çeşmesi']],gold:110,ore:2,hp:2,mp:2,xpRate:.04,story:'Derya’nın son akşamı köyde hangi sırayla dolaştığını çıkaralım. Önce iskeleye, sonra ocağa, ardından Haydar’ın çeşmesine uğra.',obj:'Sırayla uğra: İskele → Ocak → Çeşme'},
 {index:9,lv:5,title:'Çatlak Yankı Taşı',type:'stone',need:1,gold:125,ore:3,hp:3,mp:2,xpRate:.046,story:'Zeytinliğin batısındaki Yankı Taşı gece boyunca uğuldamış. Taşı parçalayıp içinde hapsolan sesi serbest bırak.',obj:'Yankı Taşı kır'},
 {index:10,lv:6,title:'Uyanan Muhafızlar',type:'guard',need:2,gold:135,ore:3,hp:3,mp:2,xpRate:.045,story:'Yankı Taşları çatladığında eski muhafızlar uyanıyor. Bir taşa vurup muhafızları uyandır ve ikisini alt et.',obj:'Taş Muhafızı yen'},
 {index:11,lv:6,title:'Ustalık Vuruşu',type:'skill',slot:1,need:3,gold:130,ore:2,hp:2,mp:3,xpRate:.04,story:'İkinci becerin artık elinde. Zeytinlik avında ikinci becerini (2) üç kez başarıyla kullan.',obj:'2. beceriyi başarıyla kullan'},
 {index:12,lv:7,title:'Değirmen Sırtı',type:'visit',need:1,x:-36,z:-22,r:5,gold:145,ore:2,hp:2,mp:2,xpRate:.036,story:'Haydar, Derya’nın rüzgârı dinlemek için sık sık batı sırtındaki değirmen yoluna çıktığını hatırladı. O noktayı yokla.',obj:'Batı Değirmen Sırtına git'},
 {index:13,lv:7,title:'Kuzey Sürüsü',type:'mob',need:5,gold:155,ore:3,hp:3,mp:2,xpRate:.044,story:'Kuzey yamaçlarındaki domuz sürüsü Bandırma’ya giden patikayı tutmuş. Beş yaban domuzu avlayarak yolu aç.',obj:'Yaban Domuzu avla'},
 {index:14,lv:8,title:'Kıyıdan Madene Rapor',type:'route',need:3,pts:[[-24,-18,'Batı Zeytinliği'],[24,-22,'Doğu Taşlığı'],[5,-2,'Demirci Tezgâhı']],gold:175,ore:3,hp:3,mp:2,xpRate:.042,story:'Batı ve doğu taşlıklarındaki yankı izlerini sırayla incele, ardından bulguları Demirciye ulaştır.',obj:'Sırayla gez: Batı → Doğu → Demirci'},
 {index:15,lv:8,title:'İmbat’ın Ganimeti',type:'loot',need:2,gold:170,ore:3,hp:3,mp:2,xpRate:.042,story:'Taş kırıntıları arasında Derya’nın teknesi İmbat’a ait iki bakır parça parlıyor. İki ganimet topla.',obj:'Ganimet topla (F)'},
 {index:16,lv:9,title:'Zeytinlik Bekçisinin Sırrı',type:'boss',need:1,gold:210,ore:4,hp:4,mp:3,xpRate:.048,story:'Kuzeydeki Zeytinlik Bekçisi, Derya’nın düdüğünü saklayan koruyucu. Onu alt et ve kuzey yolundaki gölgeyi dağıt.',obj:'Zeytinlik Bekçisini yen'},
 {index:17,lv:9,title:'Kıyıdaki Çifte Hazırlık',type:'skill',slot:2,need:2,gold:190,ore:3,hp:2,mp:4,xpRate:.038,story:'Dokuzuncu seviyede koruyucu üçüncü becerin açıldı. Bandırma öncesi üçüncü becerini (3) iki kez etkinleştirip hazırlığını sına.',obj:'3. beceriyi kullan'},
 {index:18,lv:10,title:'Bandırma’ya Mektup',type:'grammar',need:3,gold:220,ore:3,hp:3,mp:3,xpRate:.04,story:'Haydar’ın Kaptan Salih’e yollayacağı notta eski liman terimleri geçiyor. Gramer taliminde üç soruyu doğru yanıtla.',obj:'Gramer taliminde doğru yanıt ver'},
 {index:19,lv:10,title:'İmbat’a Veda',type:'route',need:3,pts:[[0,-44,'Kuzey Gözcü Taşı'],[-9,9,'Edincik İskelesi'],[-3,-3,'Haydar’ın Yanı']],gold:240,ore:4,hp:4,mp:4,xpRate:.048,story:'Bandırma’ya geçmeden önce kuzey gözcü taşından körfeze bak, iskeleye in ve Haydar’a son selamı ver.',obj:'Sırayla gez: Kuzey Taşı → İskele → Haydar'}
];
function init(p){
 if(p.pace!==3){p.xp=p.lv===99?0:Math.round(xp(p.lv)*Math.max(0,Math.min(.999,(p.xp||0)/(100+p.lv*15))));p.pace=3}
 p.taken=p.quests.map((q,i)=>!!p.taken?.[i]||q.some(Boolean));
 p.routes??=p.quests.map(()=>({stage:0,visited:[],hunt:-1,runs:0}));
 p.study??={lv:0,level:'Auto',total:0,right:0,chain:0,best:0,wrong:[],recent:[],day:'',daily:0,streak:0,wins:0,loss:0,draw:0,crowns:0};
 p.friends??=[];p.mail??=[];p.companion??=false;p.hero=Number.isInteger(p.hero)&&p.hero>=0&&p.hero<65?p.hero:-1;
 p.jobs=jobs.map((j,idx)=>{
  const u=Array.isArray(p.jobs)?p.jobs[idx]:null;
  const stage=Number.isInteger(u?.stage)&&u.stage>=0&&u.stage<=2?u.stage:0;
  const n=stage===2?j.need:stage===1&&Number.isInteger(u?.n)?Math.max(0,Math.min(j.need,u.n)):0;
  return {stage,n}
 });
}
const pick=arr=>arr[Math.floor(Math.random()*arr.length)];
let uid=Date.now();
function question(p,review=false,level=tier(p)){
 let keys=review&&p.study.wrong.length?p.study.wrong:bucket[levels.indexOf(level)];
 let fresh=keys.filter(k=>!p.study.recent.includes(k));
 const recentTopics=p.study.recent.slice(-6).map(i=>bank[i]?.[1]);
 const varied=fresh.filter(i=>!recentTopics.includes(bank[i][1]));
 const id=pick(varied.length?varied:fresh.length?fresh:keys),[lv,topic,prompt,opts,note]=bank[id],items=opts.slice();
 for(let j=3;j;j--){const k=Math.floor(Math.random()*(j+1));[items[k],items[j]]=[items[j],items[k]]}
 return {id,answer:items.indexOf(opts[0]),note,public:{key:++uid,lv,topic,prompt,items}}
}
function record(p,q,n){
 const a=p.study,ok=n===q.answer,day=Math.floor(Date.now()/86400000);
 if(day!==a.day){a.streak=a.day===day-1?a.streak+1:1;a.day=day;a.daily=0}
 a.total++;a.recent.push(q.id);if(a.recent.length>34)a.recent.shift();
 a.wrong=a.wrong.filter(i=>i!==q.id);
 if(ok){a.right++;a.chain++;a.daily++;if(a.daily===10){p.ore+=3;a.crowns+=1}}
 else{a.chain=0;a.wrong.push(q.id);if(a.wrong.length>80)a.wrong.shift()}
 a.best=Math.max(a.best,a.chain);return {ok,answer:q.answer,note:q.note,choice:n}
}
function create({P,stop,news,roles,stats,fx}){
 const requests=new Map(),rooms=new Set(),playing=new Map();
 function ask(p,op,slot){
 const old=requests.get(p.id);if(old&&old.op===op&&old.slot===slot&&old.zone===p.zone&&op!=='practice'&&op!=='review')return;
 const q=question(p,op==='review');requests.set(p.id,{q,op,slot,zone:p.zone,item:op==='forge'?p.gear[slot]:null,plus:p.gear[slot]?.plus});
 p.test={...q.public,op,slot};p.feedback=null;
 }
 function respond(p,key,n){
 const r=requests.get(p.id);if(!r||key!==r.q.public.key||!Number.isInteger(n)||n<0||n>3)return;
 cancel(p);if(p.zone!==r.zone||r.item&&(r.item!==p.gear[r.slot]||r.plus!==r.item.plus))return news(p,'Bölge veya eşya değişti. Yeniden dene.');
 const result=record(p,r.q,n);p.feedback={...r.q.public,...result,op:r.op,slot:r.slot};
 if(!result.ok){news(p,'Tekrar dene. Kaynakların korundu.');return}
 return r
 }
 function cancel(p){requests.delete(p.id);p.test=null;p.feedback=null}
 function start(p,o,type,size){
 if(!['quiz','fight'].includes(type)||![1,3].includes(size)||[p,o].filter(Boolean).some(a=>playing.has(a.id)||a.duel||a.respawn||a.lv<(type==='fight'?15:1)))return news(p,'Arena koşulları sağlanmıyor.');
 const room={type,size,seats:[],round:0,scores:[0,0],age:0,clock:0,result:null,turn:0,log:[],level:tier(p)};
 for(let side=0;side<2;side++)for(let i=0;i<size;i++){
 const human=!i&&(side?o:p),c=human?human.c:(side*2+i)%4;
 const a={side,id:human?human.id:'a'+side+i,name:human?human.name:['Baran','Selvi','Özge','Yalaz','Uras','Cemre'][side*3+i],c,hero:human&&Number.isInteger(human.hero)?human.hero:-1,lv:human?human.lv:p.lv,bot:!human||!!human.bot,gear:human?human.gear:p.gear,x:(side?1:-1)*3.2,z:(i===0?0:i===1?-1:1)*2.6,yaw:side?-Math.PI/2:Math.PI/2,hp:100,max:100,cd:0,act:0,run:false,hit:0,walk:[0,0],target:'',spells:[0,0,0,0]};
 room.seats.push(a);
 if(human&&!human.bot){cancel(human);stop(human);human.walk=[0,0];human.invite=null;playing.set(human.id,room)}
 }
 rooms.add(room);if(type==='quiz')next(room)
 }
 function next(r){
 const owner=P[r.seats.find(a=>!a.bot).id];r.round++;r.clock=20;r.reveal=null;
 r.q=question(owner,false,r.level);
 for(const a of r.seats){a.response=null;a.think=3+Math.random()*12}
 }
 function finish(r,winner){
 if(r.result)return;r.result={winner};r.clock=0;
 for(const a of r.seats.filter(a=>!a.bot)){
 const p=P[a.id],s=p.study;
 if(winner<0)s.draw++;else if(winner===a.side){s.wins++;s.crowns+=2}else s.loss++;
 news(p,winner<0?'Arena berabere.':winner===a.side?'Arena zaferi • +2 defne':'Karşılaşmayı kaybettin.')
 }
 }
 function leave(p){
 const r=playing.get(p.id);cancel(p);if(!r)return;
 const a=r.seats.find(a=>a.id===p.id);if(!r.result)finish(r,1-a.side);
 playing.delete(p.id);if(!r.seats.some(a=>playing.has(a.id)&&playing.get(a.id)===r))rooms.delete(r)
 }
 function cast(r,a,e,k){
 const skill=k>=0;if(!e||e.hp<=0||!a.hp||a.cd>0||skill&&a.spells[k]>0)return;
 const d=Math.hypot(e.x-a.x,e.z-a.z);
 if(d>(skill?9:a.c>=2?6:2.3))return;
 a.cd=a.c===1?.5:.68;a.act=.37;a.yaw=Math.atan2(e.x-a.x,e.z-a.z);
 if(skill)a.spells[k]=[3,7,16,14][k];
 const owner=P[a.id],bonus=owner?(owner.gear[0].plus*.022+owner.gear[0].tier*.012):0;
 if(k===2)a.hp=Math.min(100,a.hp+22);
 const dmg=Math.round((skill?[15,19,3,24][k]:a.c===1?7:10)*(1+bonus)*(a.bot?.82:1));
 const targets=k===3?r.seats.filter(s=>s.side!==a.side&&s.hp&&Math.hypot(s.x-e.x,s.z-e.z)<4):[e];
 for(const t of targets){t.hp=Math.max(0,t.hp-dmg);t.hit=.21}
 r.log.push({id:++uid,type:skill?'ring':'slash',x:a.x,z:a.z,owner:a.id,color:roles[a.c][2],foe:{x:e.x,z:e.z},val:k,travel:.25},
 {id:++uid,type:'text',x:e.x,z:e.z,owner:e.id,val:'−'+dmg,color:'#ffd4aa'});
 if(r.log.length>36)r.log.splice(0,2)
 }
 function action(p,op,b,c){
 const r=playing.get(p.id),a=r.seats.find(a=>a.id===p.id);
 if(op==='exit')return leave(p);
 if(r.result)return;
 if(r.type==='quiz'){
 if(op==='choice'&&!a.response&&!r.reveal&&r.q.public.key===b&&Number.isInteger(c)&&c>=0&&c<4)a.response={n:c,sec:r.clock};
 return
 }
 if(op==='walk')a.walk=[Math.max(-1,Math.min(1,+b||0)),Math.max(-1,Math.min(1,+c||0))];
 if(op==='attack'){a.walk=[0,0];a.target=b||''}
 if(op==='skill'&&Number.isInteger(b)&&b>=0&&b<4&&a.lv>=[1,4,9,16][b])cast(r,a,enemy(r,a),b)
 }
 function enemy(r,a){
 const enemies=r.seats.filter(b=>a.side!==b.side&&b.hp);
 const dist=b=>Math.hypot(a.x-b.x,a.z-b.z);return enemies.find(b=>b.id===a.target)||enemies.sort((b,c)=>dist(b)-dist(c))[0]
 }
 function tick(dt){
 for(const r of rooms){
 if(r.result)continue;
 r.age+=dt;r.clock-=dt;
 for(const a of r.seats){a.hit=Math.max(0,a.hit-dt);a.act=Math.max(0,a.act-dt);a.cd=Math.max(0,a.cd-dt);a.spells=a.spells.map(n=>Math.max(0,n-dt))}
 if(r.type==='quiz'){
 if(r.reveal){if(r.clock<=0){if(r.round===5)finish(r,Math.sign(r.scores[0]-r.scores[1])===0?-1:r.scores[0]>r.scores[1]?0:1);else next(r)}continue}
 for(const a of r.seats)if(a.bot&&!a.response&&r.clock<=a.think)a.response={n:Math.random()<.61?r.q.answer:(r.q.answer+1)%4,sec:r.clock};
 if(r.clock<=0||r.seats.filter(a=>!a.bot).every(a=>a.response)){
 for(const a of r.seats){
 if(a.bot&&!a.response)a.response={n:Math.random()<.61?r.q.answer:(r.q.answer+1)%4,sec:a.think};
 const n=a.response?.n??-1;
 if(!a.bot)record(P[a.id],r.q,n);
 if(n===r.q.answer){a.act=.42;r.scores[a.side]+=100+Math.ceil(a.response.sec*2)}else a.hit=.23
 }
 r.reveal={answer:r.q.answer,note:r.q.note};r.clock=3.7
 }
 }else{
 for(const a of r.seats){
 a.run=false;if(!a.hp)continue;
 const e=enemy(r,a);if(!e)continue;
 const d=Math.hypot(e.x-a.x,e.z-a.z),manual=a.walk.some(Boolean);
 if(manual||d>(a.c>=2?5.85:2.15)){
 const [x,z]=manual?a.walk:[e.x-a.x,e.z-a.z];a.yaw=Math.atan2(x,z);a.run=true;
 a.x+=Math.sin(a.yaw)*dt*4.6;a.z+=Math.cos(a.yaw)*dt*4.6;const k=Math.max(1,Math.hypot(a.x,a.z)/8.4);a.x/=k;a.z/=k
 }
 if(r.age>1.2)cast(r,a,e,a.bot&&a.spells[0]===0?0:-1)
 }
 r.scores=[0,1].map(side=>r.seats.filter(a=>a.side===side).reduce((s,a)=>s+a.hp,0));
 if(r.age>=90||r.scores.includes(0))finish(r,r.scores[0]===r.scores[1]?-1:r.scores[0]>r.scores[1]?0:1)
 }
 }
 }
 function view(p){
 const r=playing.get(p.id);if(!r)return null;
 const a=r.seats.find(z=>z.id===p.id);
 return {type:r.type,side:a.side,score:r.scores.slice(),round:r.round,left:Math.max(0,Math.ceil(r.type==='quiz'?r.clock:90-r.age)),seats:r.seats.map(({response,think,...seat})=>({...seat,answered:!!response})),choice:a.response?.n,question:r.q?.public,reveal:r.reveal,result:r.result,log:r.log}
 }
 return {ask,cancel,respond,start,leave,tick,action,view,inside:p=>playing.has(p.id)}
}
return {init,levels,kills,xp,hunt,prize,tier,landmarks,spots,jobs,create,count:bank.length}
})();
if(typeof module!=='undefined')module.exports=Meydan;

