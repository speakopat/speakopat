'use strict';
(()=>{
const $=id=>document.getElementById(id),{roles,lands,stats,min,xp,unlocks,people,dist}=Marmara;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const OD=Ortak.O,on=()=>OD.mod!=='tek',konuk=()=>OD.mod==='katil', /* sunucu yok: ortak dünya ortak.js ile kodla kurulur */ G=Marmara.world(), key='marmara105v2',profile=localStorage.getItem(key+'key')||Array.from(crypto.getRandomValues(new Uint32Array(8)),x=>x.toString(16).padStart(8,'0')).join('');
localStorage.setItem(key+'key',profile);
let saves=JSON.parse(localStorage.getItem(key)||'[]'),choice=0,scene,p,view,last=0,commands=[],busy=false,mode='',keys={},move='0,0',started=false,audio,notice='',timer=0,msgs=[],chatCount=0;
const names={r:'Arena',l:'Akademi',v:'Seferler',c:'Kahraman',i:'Çanta',k:'Beceriler',j:'Görevler',m:'Harita',g:'Topluluk',u:'Demirci',t:'Tüccar',o:'Ayarlar'};
const asks={quiz:'Gramer 1×1',quiz3:'Gramer 3×3',fight:'PvP 1×1',fight3:'PvP 3×3',friend:'Arkadaş ol',party:'Grup',guild:'Lonca',duel:'Düello',marry:'Evlilik',trade:'Takas'};
const titles=['Usta','Yolcu','Avcı','Kâhin'];
const A=Meydan;
const activities={trinket:'Kuyumcu',takeQuest:'Görevi al',turn:'Yankıyı kurtar',scout:'Haritacıya yardım et',delivery:'Raporu teslim et',contract:'Av emrini al',bounty:'Av emrini teslim et',jobTake:'Görevi al',jobTurn:'Görevi teslim et',forge:'Örs başında',practice:'Gramer talimi',review:'Yanlışlarım'};
let seenTest=0,lastRoom=0,seenSide='',inMatch=false,quizStamp='',lastFx=0,seenJobs=null,jobTab='open',jobAll=false;
function questionBody(t,answer,option){
 const letters=['A','B','C','D'];
 return '<div class="exam"><div class="eyebrow">'+esc(t.lv)+'　 •　 '+(answer?esc(t.topic):'İNGİLİZCE DİLBİLGİSİ')+'</div><h2 lang="en">'+esc(t.prompt)+'</h2><div class="answers">'+t.items.map((x,j)=>{
  const status=answer?answer.answer===j?'correct':answer.choice===j?'miss':'':option===j?'picked':'';
  return '<button lang="en" class="'+status+'" data-test="'+j+'" data-key="'+t.key+'" '+(answer||option!=null?'disabled':'')+'><span>'+letters[j]+'</span>'+esc(x)+'</button>'
 }).join('')+'</div>'+(answer?'<div class="reason"><strong>'+(answer.choice===answer.answer?'Doğru!':answer.choice===-1?'Süre doldu.':'Doğru yanıt '+letters[answer.answer])+ '</strong>　'+esc(answer.note)+'</div>':'')+'</div>'
}
function grade(e){
 const b=e.target.closest('[data-test]');if(!b)return;
 b.closest('.answers').querySelectorAll('button').forEach(a=>a.disabled=true);
 send('choice',Number(b.dataset.key),+b.dataset.test)
}
$('content').addEventListener('click',grade);
$('battle').addEventListener('click',grade);
$('battle').addEventListener('click',e=>{if(e.target.closest('[data-exit]'))send('exit')});
$('panel').addEventListener('close',()=>{if(p&&!$('panel').open&&(p.test||p.feedback))send('cancel')});
function academy(sec){
 if(view?.match)return;
 if(p){close();send('walk',0,0);save()}
 Akademi.open(sec);levels()
}
$('academy').addEventListener('close',()=>{levels();prev=performance.now()});
$('enterAcad').onclick=()=>academy('Derslik');
function practice(){
 const a=p.study;
 let h='<div class="lead"><small>TERSANENİN USTALARI</small><h2>Gramer talimi</h2><p>'+A.count.toLocaleString('tr-TR')+' açıklamalı soru • Etkin düzey '+A.tier(p)+'</p></div>';
 h+='<div class="counts"><div><b>'+a.right+'/'+a.total+'</b>Doğru</div><div><b>'+a.chain+'</b>Seri</div><div><b>'+a.best+'</b>Rekor</div><div><b>'+(a.day===Math.floor(Date.now()/86400000)?a.daily:0)+'/10</b>Günlük hedef</div></div>';
 h+='<p>Günde 10 doğru cevap sana 3 cevher ve 1 defne kazandırır. Ders puanları kahraman seviyeni yükseltmez.</p>';
 h+=['Auto',...A.levels].map(n=>btn((n===a.level?'◆ ':'')+(n==='Auto'?'Seviyeme göre':n),()=>send('level',n))).join('');
 h+='<p></p>'+btn('Alıştırmaya başla',()=>send('practice'))+btn('Yanlışlarım · '+a.wrong.length,()=>send('review'),!a.wrong.length)+btn('Gramer Arenası',()=>open('r'));
 return h+'<h3>Akademi</h3>'+['Derslik','Atölye','Seferler','Mücadele','Spor'].map(sec=>btn(sec,()=>academy(sec))).join('')
}
function arenas(){
 const a=p.study;
 let h='<div class="lead"><small>ERDEK　 /　 MERMER MEYDAN</small><h2>Arena kapıları</h2><p>'+a.wins+' galibiyet　•　'+a.loss+' yenilgi　•　'+a.draw+' beraberlik　•　'+a.crowns+' defne</p></div><div class="gates">';
 for(const mode of ['quiz','fight']){
 const gr=mode==='quiz';
 h+='<section><small>'+(gr?'SV. 1　 /　 '+A.tier(p):'SV. 15　 /　 PVP')+'</small><h2>'+(gr?'Gramer Arenası':'Savaş Arenası')+'</h2><p>'+(gr?'Aynı 5 soru, tur başına 20 saniye. Doğru cevap 100 puan ve kalan saniye başına 2 puan getirir.':'90 saniye, eşit başlangıç canı. WASD ile hareket et, hedefe tıkla ve 1–4 ile beceri kullan. Canı yüksek taraf kazanır.')+'</p>'+[1,3].map(n=>btn(n+' × '+n+' · Bot',()=>send('arena',mode,n),!gr&&p.lv<15)).join('')+'</section>'
 }
 h+='</div><h3>Oyuncu daveti</h3><p>Takım maçlarında iki oyuncu karşı karşıya gelir. Diğer dört yeri botlar doldurur.</p>';
 if(!on())h+='<p>Arkadaşını davet etmek için ortak dünya aç ya da kodla katıl.</p>'+btn('Ortak dünya',()=>open('g'));
 else if(!view.others.length)h+='<p>Ortak dünyada şu an başka oyuncu yok.</p>';
 for(const u of view.others)h+=row(esc(u.name)+(u.bot?' · Bot':'')+' · '+u.lv,['quiz','quiz3','fight','fight3'].map(k=>btn(asks[k],()=>{send('ask',u.id,k);close()},k.startsWith('fight')&&Math.min(p.lv,u.lv)<15)).join(''));
 h+='<h3>Defne sıralaması • Çevrimiçi kahramanlar</h3>'+view.ranking.map(([n,w,d],i)=>row((i+1)+'. '+esc(n),w+' defne · '+d+' doğru')).join('');
 return h+btn('Soru düzeyini seç',()=>open('l'))
}
function liveScene(d){
 const r=d.match;
 if(!r){
  if(inMatch){$('battle').innerHTML='';document.body.classList.remove('dueling','spelling');inMatch=false;quizStamp='';keys={};move='0,0';lastFx=0}
  return d
 }
 if(!inMatch){if($('panel').open)close();inMatch=true;keys={};move='0,0';document.body.classList.add('dueling');document.body.classList.toggle('spelling',r.type==='quiz')}
 const mine=r.seats.find(a=>a.id===p.id),grammar=r.type==='quiz';
 const stamp=[r.question?.key,r.choice,!!r.reveal,r.result?.winner,grammar?'':r.score.join()].join('/');
 if(quizStamp!==stamp){
  quizStamp=stamp;
  let text=r.result?r.result.winner===-1?'Berabere':r.result.winner===r.side?'Zafer　 •　 +2 defne':'Karşılaşma bitti':grammar?'Soru '+r.round+' / 5':'Savaş Arenası';
  let names=[0,1].map(i=>r.seats.filter(a=>a.side===i).map(x=>esc(x.name)).join(' • '));
  $('battle').innerHTML='<div class="scoreBoard"><div>'+names[0]+'<b>'+r.score[0]+'</b></div><div><small>'+text+'</small><strong id="seconds"></strong></div><div>'+names[1]+'<b>'+r.score[1]+'</b></div></div>'+
  (r.result?'<div class="victory"><h2>'+text+'</h2><p>'+r.score[0]+'　 /　 '+r.score[1]+'</p><button class="gold" data-exit>Kasabaya dön</button></div>':
  (grammar?'<div class="duelCard">'+questionBody(r.question,r.reveal?{...r.reveal,choice:r.choice??-1}:null,r.choice)+(r.choice!=null&&!r.reveal?'<p>Yanıtın alındı. Rakibin bekleniyor.</p>':'')+'</div>':'')+
  '<button data-exit class="exitMatch">Çekil</button>');
  if(r.result)sound(r.result.winner===r.side?'level':'death');
  if(r.reveal&&!r.result)sound(r.choice===r.reveal.answer?'loot':'hurt')
 }
 $('seconds').textContent=r.result?'':r.left+' sn';
 const add=a=>({...a,zone:p.zone,horse:false,respawn:a.hp?0:1});
 const effects=r.log.filter(f=>f.id>lastFx);if(effects.length)lastFx=effects.at(-1).id;
 if(effects.length){const own=effects.find(e=>e.owner===p.id&&e.foe);if(own)exert(own.type==='ring');sound('slash',.6);sound('hit',.61,.21);combatUntil=performance.now()+4900}
 return {p:add(mine),others:r.seats.filter(a=>a!==mine).map(add),zone:{m:[],drops:[]},fx:effects,arena:true}
}
function questions(k){
 const t=p.test||p.feedback;if(!t)return '';
 const response=p.test?null:p.feedback;
 const job=(t.op==='jobTake'||t.op==='jobTurn')?Marmara.jobs[t.slot]:null;
 $('heading').textContent=(activities[t.op]||'Soru')+(job?' · '+job.title:'');
 let h=questionBody(t,response);
 if(!response)return h+'<p>Devam etmek için doğru yanıtı seç. Yanlış cevapta malzeme harcanmaz.</p>';
 if(response.ok&&['takeQuest','contract','scout','jobTake'].includes(t.op))h+='<p class="accepted">✓ Görev alındı. '+({takeQuest:'Geri dön ve ilk eksik hedef için Bul düğmesine bas.',contract:'Avla ile normal yaratıkları takip et.',scout:'Keşif noktalarının adlarına tıklayarak yola çık.',jobTake:'Hedefe hemen yönelmek için aşağıdan devam et.'})[t.op]+'</p>';
 if(response.ok&&t.op==='jobTake'&&job)h+=btn('Hedefe git',()=>{send('cancel');jobGo(job,p.jobs?.[job.index]||{stage:1,n:0})});
 if(!response.ok)h+=btn('Yeni soruyla tekrar dene',()=>send(t.op,t.slot));
 if(t.op==='practice'||t.op==='review')h+=btn('Sonraki soru',()=>send(t.op==='review'&&p.study.wrong.length?'review':'practice'));
 return h+btn('Geri dön',()=>send('cancel'))
}
function extras(i){
 const u=p.routes[i],names=A.landmarks[i];
 let h='<h3>Haritacının izinde</h3><p>Üç işaret taşını ziyaret et. Ödül '+190*(i+1)+' altın, 4 cevher ve '+A.prize(p,'delivery')+' TP.</p>';
 if(!u.stage)h+=btn('Keşif görevini al',()=>send('scout'));
 else if(u.stage===1)h+=names.map((n,j)=>btn((u.visited.includes(j)?'✓ ':'')+n,()=>{send('go',...A.spots[j]);close()})).join('')+row(u.visited.length+'/3 iz',u.visited.length<3?'<small>Eksik işaretleri ziyaret et.</small>':'✓ Rapor hazır');
 else h+='<p>✓ Üç işaret de defterde.</p>';
 h+='<h3>Av emri · '+u.runs+' kez tamamlandı</h3><p>10 normal yaratık • '+80*(i+1)+' altın, 2 cevher ve '+A.prize(p,'bounty')+' TP.</p>';
 h+=u.hunt<0?btn('Av emrini al',()=>send('contract')):row(u.hunt+'/10',btn('Avla',()=>seek('mob'))+(u.hunt===10?'✓ Emir hazır':''));
 return h
}
function seek(t){
 if(t==='guard'){
  const g=view.zone.m.filter(a=>a.t==='guard'&&a.hp>0).sort((a,b)=>dist(p,a)-dist(p,b))[0];
  if(g){close();send('attack',g.id);return}
  const st=view.zone.m.filter(a=>a.t==='stone'&&a.hp>0).sort((a,b)=>p.zone===0?a.lv-b.lv:dist(p,a)-dist(p,b))[0];
  if(st){close();send('attack',st.id);notify('Muhafız uyandırmak için Yankı Taşına vur.');return}
 }
 const matches=view.zone.m.filter(a=>a.t===t);
 const m=matches.filter(a=>a.hp>0).sort((a,b)=>p.zone===0&&t==='stone'?a.lv-b.lv:dist(p,a)-dist(p,b))[0];
 if(!m){const wait=matches.length?Math.ceil(Math.min(...matches.map(a=>a.dead))):10,msg='Hedef yaklaşık '+wait+' saniye sonra geri dönecek.';if($('recent'))$('recent').textContent=msg;notify(msg);close();return}
 close();send('attack',m.id);
 if(p.zone===0&&t!=='mob')notify('1 • Beceri     5 • Can iksiri')
}
function jobActionLabel(job,st){
 if(job.type==='visit')return 'Konuma git';
 if(job.type==='route')return 'Git • '+(job.pts[st.n]?.[2]||'Durak');
 if(job.type==='fish')return Math.hypot(p.x-people[3][1],p.z-people[3][2])<=4?'Olta at':'Balıkçıya git';
 if(job.type==='mine')return Math.hypot(p.x-people[4][1],p.z-people[4][2])<=4?'Maden çıkar':'Ocağa git';
 if(job.type==='mob')return 'Avla • Yaban Domuzu';
 if(job.type==='stone')return 'Bul • Yankı Taşı';
 if(job.type==='guard')return 'Bul • Muhafız';
 if(job.type==='boss')return 'Bul • Bekçi';
 if(job.type==='skill')return job.slot===2||(job.slot===1&&p.c===3)?'Kullan • '+(job.slot+1)+'. Beceri':'Hedef bul ('+(job.slot+1)+')';
 if(job.type==='loot')return 'Ganimet bul';
 if(job.type==='buy')return 'Tüccarı aç';
 if(job.type==='grammar')return 'Talime başla';
 return 'Git'
}
function jobObjText(job,st){
 if(job.type==='route'&&st?.stage===1&&st.n<job.need)return 'Sıradaki durak: '+(job.pts[st.n]?.[2]||'');
 return job.obj
}
function jobGo(job,st){
 if(!job||!st||p.zone!==0||p.visit)return;
 if(job.type==='visit'){close();send('go',job.x,job.z);return notify(job.title+' • Konuma gidiliyor.')}
 if(job.type==='route'){const pt=job.pts[st.n];if(pt){close();send('go',pt[0],pt[1]);notify(job.title+' • '+pt[2]+' noktasına gidiliyor.')}return}
 if(job.type==='fish'){const a=people[3];close();if(Math.hypot(p.x-a[1],p.z-a[2])<=4)send('gather',3);else{send('go',a[1],a[2]);notify('Balıkçıya varınca F ile avlan.')}return}
 if(job.type==='mine'){const a=people[4];close();if(Math.hypot(p.x-a[1],p.z-a[2])<=4)send('gather',4);else{send('go',a[1],a[2]);notify('Ocağa varınca F ile cevher çıkar.')}return}
 if(job.type==='mob'||job.type==='stone'||job.type==='guard'||job.type==='boss')return seek(job.type);
 if(job.type==='skill'){
  if(job.slot===2||(job.slot===1&&p.c===3)){close();return send('skill',job.slot)}
  seek('mob');return notify((job.slot+1)+' tuşuyla becerini düşmana isabet ettir.')
 }
 if(job.type==='loot'){
  const drops=view.zone.drops.filter(a=>a.owner===p.id||a.life<30).sort((a,b)=>dist(a,p)-dist(b,p));
  if(drops[0]){close();if(dist(drops[0],p)<8)send('pick');else{send('go',drops[0].x,drops[0].z);notify('Ganimete yaklaşınca F ile topla.')}return}
  seek('mob');return notify('Düşman yenip düşen ganimeti F ile topla.')
 }
 if(job.type==='buy')return open('t');
 if(job.type==='grammar')return send('practice')
}
function edincikJobsHtml(){
 const list=Marmara.jobs,prog=p.jobs||[];
 const doneList=list.filter(j=>prog[j.index]?.stage===2);
 const activeList=list.filter(j=>prog[j.index]?.stage===1).sort((a,b)=>(prog[b.index].n>=b.need)-(prog[a.index].n>=a.need)||b.lv-a.lv||a.index-b.index);
 const availList=list.filter(j=>prog[j.index]?.stage===0&&p.lv>=j.lv).sort((a,b)=>b.lv-a.lv||a.index-b.index);
 const nextLv=list.find(j=>j.lv>p.lv)?.lv||0;
 const nextJobs=nextLv?list.filter(j=>j.lv===nextLv):[];
 let h='<div class="jobBox"><div class="jobHead"><div><h3>Edincik Hikâye Görevleri</h3><small>Derya’nın kıyı izi · '+doneList.length+'/'+list.length+' tamamlandı</small></div><div class="jobTabs">';
 h+=btn('↓ Ana görev · Haydar',()=>$('haydarMain')?.scrollIntoView({behavior:'smooth',block:'start'}));
 h+='<span class="'+(jobTab==='open'?'onTab':'')+'">'+btn((jobTab==='open'?'◆ ':'')+'Açık & Aktif ('+(activeList.length+availList.length)+')',()=>{jobTab='open';refresh()})+'</span>';
 h+='<span class="'+(jobTab==='done'?'onTab':'')+'">'+btn((jobTab==='done'?'◆ ':'')+'Tamamlanan ('+doneList.length+')',()=>{jobTab='done';refresh()})+'</span>';
 h+='</div></div>';
 if(jobTab==='done'){
  if(!doneList.length)h+='<p class="jobEmpty">Henüz tamamlanan Edincik görevi yok. Açık & Aktif sekmesinden görev kabul et.</p>';
  for(const j of doneList)h+='<div class="jobCard isDone"><div class="jobTop"><span class="jobLv">Sv. '+j.lv+'</span><strong>'+esc(j.title)+'</strong><span class="jobProg">✓ Bitti</span></div><p class="jobStory">'+esc(j.story)+'</p></div>';
 }else{
  const allOpen=[...activeList,...availList],cap=Math.max(activeList.length+2,6),shown=jobAll?allOpen:allOpen.slice(0,cap),hidden=allOpen.length-shown.length;
  if(!shown.length)h+='<p class="jobEmpty">'+(nextLv?'Bu seviyedeki tüm Edincik görevleri tamamlandı.':'Edincik’teki 20 hikâye görevinin tamamı bitti!')+'</p>';
  for(const j of shown){
   const st=prog[j.index]||{stage:0,n:0},ready=st.stage===1&&st.n>=j.need,rw=Marmara.jobReward(p,j);
   const rewardLine=(rw.xp?'+'+rw.xp+' TP · ':'')+'+'+rw.gold+' altın · +'+rw.ore+' cevher'+(rw.hp+rw.mp?' · +'+(rw.hp+rw.mp)+' iksir':'');
   const action=st.stage===0?btn('Kabul et',()=>send('jobTake',j.index)):ready?btn('Teslim et',()=>send('jobTurn',j.index)):btn(jobActionLabel(j,st),()=>jobGo(j,st));
   h+='<div class="jobCard '+(ready?'isReady':st.stage===1?'isActive':'')+'"><div class="jobTop"><span class="jobLv">Sv. '+j.lv+'</span><strong>'+esc(j.title)+'</strong><span class="jobProg">'+(ready?'✓ Hazır':st.stage===1?st.n+'/'+j.need:'Açık')+'</span></div><p class="jobStory">'+esc(j.story)+'</p><div class="jobFoot"><div class="jobMeta"><span>'+esc(jobObjText(j,st))+'</span><small>'+rewardLine+'</small></div><div class="jobAct'+(ready?' jobTurnBtn':'')+'">'+action+'</div></div></div>';
  }
  if(hidden>0)h+=btn('Diğer '+hidden+' açık görevi göster',()=>{jobAll=true;refresh()});
  else if(jobAll&&allOpen.length>cap)h+=btn('Listeyi daralt',()=>{jobAll=false;refresh()});
  if(nextLv)h+='<div class="jobNext"><strong>Sonraki açılış · Sv. '+nextLv+'</strong><span>'+nextJobs.map(j=>esc(j.title)).join(' · ')+'</span></div>';
 }
 return h+'</div>'
}
function trackAction(){
 if(p.visit||p.respawn)return '';
 const st=Marmara.questState(p),i=p.zone,q=p.quests[i],l=lands[i];
 if(st.main||st.map||st.hunt||st.jobs.length)return '<div class="trackAct"><button class="trackBtn readyBtn" data-track="claim">✓ Teslim et</button></div>';
 if(i===0&&Array.isArray(p.jobs)){
  const actJob=Marmara.jobs.find(j=>p.jobs[j.index]?.stage===1&&p.jobs[j.index].n<j.need);
  if(actJob)return '<div class="trackAct"><button class="trackBtn" data-track="job:'+actJob.index+'">▶ '+esc(jobActionLabel(actJob,p.jobs[actJob.index]))+'</button></div>';
  const openJob=Marmara.jobs.find(j=>p.jobs[j.index]?.stage===0&&p.lv>=j.lv);
  if(openJob)return '<div class="trackAct"><button class="trackBtn" data-track="open">✦ Görev seç [J]</button></div>';
 }
 if(p.taken[i]&&!q[3]){
  const miss=q[0]<5?['mob',l[2]]:q[1]<1?['stone','Yankı Taşı']:q[2]<1?['boss',l[3]]:null;
  if(miss)return '<div class="trackAct"><button class="trackBtn" data-track="seek:'+miss[0]+'">▶ '+esc(miss[1])+'</button></div>';
 }
 return ''
}
function trinkets(){
 let h='<h3>Kuyumcu</h3><p>Her kademe '+120*(p.zone+1)+' altın ve 1 cevher. Aksesuarlar doğrudan kuşanılır.</p>';
 return h+['Miğfer · +2 savunma','Çizme · +0,11 hız','Bileklik · +%0,6 kritik','Kolye · +12 can'].map((s,j)=>{
  let n=p.charms?.[j]||0;
  return row(s,btn('Kuşan · '+n+'/9',()=>send('trinket',j),n>=9||!p.ore||p.gold<120*(p.zone+1)))
 }).join('')
}

let tour=null,tourG;
$('winter').onclick=async()=>{
 if(started||tour)return;
 $('winter').disabled=$('play').disabled=true;$('winter').textContent='Meydan hazırlanıyor…';
 try{
 scene??=await sahne($('world'),$('labels'),pick);
 tourG=Marmara.world();tour=tourG.connect(Marmara.character('guest','Gezgin',choice,heroChoice));tourG.act(tour,['winter']);
 $('preview').hidden=false;$('start').hidden=true;keys={};move='0,0';prev=performance.now();
 requestAnimationFrame(explore)
 }catch(e){fail(e.message);console.error(e)}
 $('winter').disabled=$('play').disabled=false;$('winter').textContent='✧　Erdek Kış Meydanı'
};
$('back').onclick=()=>{tour=null;tourG=null;keys={};move='0,0';$('preview').hidden=true;$('start').hidden=false};
$('light').onclick=()=>scene.night();
function explore(t){
 if(!tour)return;
 const dt=Math.min(.12,(t-prev)/1000);prev=t;
 const a=Number(!!(keys.d||keys.arrowright))-Number(!!(keys.a||keys.arrowleft))||Dokun.x,b=Number(!!(keys.s||keys.arrowdown))-Number(!!(keys.w||keys.arrowup))||Dokun.z,co=Math.cos(scene.yaw),si=Math.sin(scene.yaw);
 const x=(a*co+b*si),z=(b*co-a*si);
 if(move!==x+','+z){move=x+','+z;tourG.act(tour,['walk',x,z])}
 tourG.tick(dt);const d=tourG.view(tour);d.zone={m:[],drops:[]};d.others=d.others.filter(a=>Math.abs(a.x)>2.3);scene.sync(d);scene.draw(dt);requestAnimationFrame(explore)
}
function fail(m){$('error').style.display='block';$('error').textContent=m;setTimeout(()=>$('error').style.display='none',5400)}
function choose(i){
 choice=i;$('heroes').innerHTML=roles.map((r,j)=>'<button class="'+(j===i?'selected':'')+'" style="--accent:'+r[2]+'" data-hero="'+j+'"><span>'+r[0]+'</span></button>').join('');
 $('desc').innerHTML='<h2>'+roles[i][0]+'</h2><p>'+roles[i][1]+'</p><small>'+roles[i][3]+'  ·  '+roles[i].slice(4,6).join('  ·  ')+'</small>'
}
choose(0);$('heroes').onclick=e=>{let b=e.target.closest('button');if(b)choose(+b.dataset.hero)};
let heroChoice=-1;if(window.KadroUI)KadroUI.bindLogin({get:()=>heroChoice,set:idx=>{heroChoice=idx},role:()=>roles[choice][0]});
const davet=/[#&]kod=(\d{6})\b/.exec(location.hash)?.[1]||'';let katilinca=davet;
$('connection').textContent=davet?'●  '+davet+' kodlu dünyaya katılacaksın':'✦  Arkadaşlarınla oyna: oyuna gir, Topluluk’u aç';
async function list(){
 $('saved').innerHTML='<small>KAYITLI KAHRAMANLAR</small>'+(saves.length?saves.map((a,j)=>'<button data-load="'+j+'">'+esc(a.name)+' · '+roles[a.c][0]+' · Sv. '+a.lv+'</button>').join(''):'<p>Bir kahraman seç, adını yaz ve Edincik’te yola çık.</p>')
}list().catch(e=>fail(e.message));
$('saved').onclick=e=>{if(e.target.dataset.load!=null)begin(saves[+e.target.dataset.load])};
$('enter').onsubmit=e=>{e.preventDefault();begin()};
const save=()=>{if(!p)return;if(p.id!==kimlik)return;try{saves=JSON.parse(localStorage.getItem(key)||'[]')}catch{} /* başka sekmenin kahramanı silinmesin */saves=[Ortak.sade(p),...saves.filter(a=>a.id!==p.id)];localStorage.setItem(key,JSON.stringify(saves))};
// Both scores are local recordings. Start on the player's first click, including file:// play.
const mix={voice:Number(localStorage.getItem('b105voice')??68),music:Number(localStorage.getItem('b105music')??38),fx:Number(localStorage.getItem('b105fx')??65)};
let tracks=[],bus,wind,metal,combatUntil=0,blend=0,nextStep=0,lastLv,done,previousDeath=false;
function levels(){
 const silent=localStorage.getItem('b105sessiz')||document.hidden||Akademi.active;
 if(silent||!mix.voice)window.speechSynthesis?.cancel();const m=silent?0:mix.music/100;
 tracks.forEach((track,i)=>track.volume=m*(i?blend:1-blend));
 if(bus)bus.gain.setTargetAtTime(silent?0:mix.fx/100,audio.currentTime,.02)
}
function initAudio(){
 if(tracks.length)return;
 tracks=['kiyi','cenk'].map(name=>{let a=new Audio('assets/'+name+'.mp3');a.loop=true;a.volume=0;a.play().catch(()=>{});return a});
 document.addEventListener('visibilitychange',levels);
 document.addEventListener('pointerdown',()=>{if(audio?.state==='suspended')audio.resume();for(const m of tracks)if(m.paused)m.play().catch(()=>{})});
 if(window.AudioContext){
  audio=new AudioContext();audio.decodeAudioData(Uint8Array.from(atob(cryData),c=>c.charCodeAt(0)).buffer).then(b=>shout=b).catch(()=>{});audio.resume().catch(()=>{});
  bus=audio.createGain();bus.connect(audio.createDynamicsCompressor()).connect(audio.destination);
  wind=audio.createBuffer(1,audio.sampleRate,audio.sampleRate);
  const b=wind.getChannelData(0);for(let i=0;i<b.length;i++)b[i]=Math.random()*2-1;
  audio.decodeAudioData(Uint8Array.from(atob(CIN),c=>c.charCodeAt(0)).buffer).then(b=>metal=b).catch(()=>{})
 }
 levels()
}
function sound(kind,power=1,delay=0){
 if(!bus||!mix.fx||localStorage.getItem('b105sessiz')||document.hidden)return;
 const t=audio.currentTime+delay;
 function layer(freq,end,len,gain,offset=0,noise=false){
  const when=t+offset,amp=audio.createGain(),env=amp.gain;
  env.setValueAtTime(.0001,when);env.exponentialRampToValueAtTime(gain*power,when+len*(noise?.28:.048));env.exponentialRampToValueAtTime(.0001,when+len);amp.connect(bus);
  const source=noise?audio.createBufferSource():audio.createOscillator();
  let tone=source;
  if(noise){source.buffer=wind;tone=audio.createBiquadFilter();tone.type='bandpass';tone.Q.value=.82;source.connect(tone)}
  tone.frequency.setValueAtTime(freq,when);tone.frequency.exponentialRampToValueAtTime(end,when+len);tone.connect(amp);source.start(when);source.stop(when+len)
 }
 function sample(at,len,rate,gain,offset=0){
  if(!metal)return;
  const src=audio.createBufferSource(),amp=audio.createGain(),start=t+offset;
  src.buffer=metal;src.playbackRate.value=rate;src.connect(amp).connect(bus);amp.gain.value=gain*power;
  amp.gain.setValueAtTime(gain*power,start+len/rate*.7);amp.gain.linearRampToValueAtTime(0,start+len/rate);src.start(start,at,len)
 }
 const r=.9+.2*Math.random();
 switch(kind){
  case 'step':layer(740*r,140,.128,.145,0,true);layer(105*r,57,.094,.073);break;
  case 'ride':for(let d of [0,.099]){layer(420,180,.094,.22,d,true);layer(150,60,.11,.16,d)}break;
  case 'slash':layer(370*r,3900,.38,.37,0,true);layer(850*r,145,.23,.29,.05,true);break;
  case 'hit':layer(157,38,.27,.46);layer(3180,290,.2,.44,0,true);sample(1.01,.57,.73*r,.21);break;
  case 'hurt':layer(118,27,.31,.31);layer(570,166,.195,.32,0,true);break;
  case 'death':layer(145,22,.97,.48);layer(1275,96,.9,.33,0,true);break;
  case 'skill':layer(221,1430,.61,.39,0,true);layer(122,44,.46,.32,.17);sample(3.29,1.46,.77,.42);break;
  case 'loot':sample(3.49,.88,1.3,.62);break;
  case 'pot':layer(390,1580,.34,.25,0,true);layer(320,768,.165,.095);break;
  case 'quest':sample(2.86,2.7,1.03,.65);layer(372,1860,.75,.18,0,true);break;
  case 'level':sample(.96,1.54,.63,.56);sample(3.35,2.21,1.08,.86,.28);layer(85,26,.7,.45);layer(260,2650,.85,.32,0,true);break;
 }
}
function mixFrame(dt){
 let now=performance.now(),fighting=now<combatUntil;
 let prev=blend;blend=Math.max(0,Math.min(1,blend+(fighting?1.12:-.42)*dt));
 if(prev!==blend)levels();
 if(p.run&&now>nextStep){sound(p.horse?'ride':'step');nextStep=now+(p.horse?360:292)}
}
const prizes=[];
let showing=false;
function announce(kind,title,detail){
 prizes.push({kind,title,detail});
 if(!showing)nextPrize()
}
function nextPrize(){
 showing=!!prizes.length;if(!showing)return;
 const {kind,title,detail}=prizes.shift(),el=document.createElement('div');
 el.className='prize '+kind;el.setAttribute('role','status');
 el.innerHTML='<small>✦　'+(kind==='quest'?'GÖREV TAMAMLANDI':'SEVİYE ATLADIN')+'　✦</small><strong>'+esc(title)+'</strong><span>'+esc(detail)+'</span>';
 $('hud').append(el);sound(kind);scene.celebrate(kind);
 setTimeout(()=>{el.remove();nextPrize()},2580)
}
function events(d){
 let now=performance.now();
 for(const f of d.fx){
  let self=f.owner===p.id,near=dist(f,p)<13;
  if(!near)continue;
  if(f.type==='slash'||f.type==='ring'){
   if(self&&f.foe){combatUntil=now+6800;exert(f.type==='ring')}else if(f.foe&&dist(f,p)<6)exert(false,true);
   sound(f.type==='slash'?'slash':'skill',self?.88:.38,.048);
   if(f.foe)sound('hit',self?.79:.34,f.travel||.23)
  }else if(self&&f.type==='text'&&String(f.val).startsWith('−')){sound('hurt');combatUntil=now+6800}
  else if(self&&['pot','loot'].includes(f.type))sound(f.type)
 }
 if(p.respawn&&!previousDeath)sound('death');previousDeath=!!p.respawn;
 if(done&&p.quests[p.zone][3]&&!done[p.zone]){
  if(mode==='j'&&$('panel').open)close();
  announce('quest',lands[p.zone][0]+' Yankısı','+'+350*(p.zone+1)+' altın   ·   +8 cevher')
 }
 if(lastLv&&p.lv>lastLv){
  const n=p.lv-lastLv;
  announce('level','Seviye '+p.lv,unlocks.find(u=>u[0]===p.lv)?.[1]||'+'+(n*2)+' özellik puanı   ·   +'+n+' beceri puanı')
 }
 lastLv=p.lv;done=p.quests.map(q=>q[3])
}
function sliders(){
 return '<h3>Ses düzeyleri</h3>'+['music','fx','voice'].map((k,i)=>'<label class="audioRow">'+(['Müzik','Efektler','Sesler'][i])+'<input type="range" min="0" max="100" data-channel="'+k+'" value="'+mix[k]+'"><output>%'+mix[k]+'</output></label>').join('')
}
$('content').addEventListener('input',e=>{
 const k=e.target.dataset.channel;if(!k)return;
 mix[k]=Number(e.target.value);localStorage.setItem('b105'+k,mix[k]);levels();e.target.nextElementSibling.textContent='%'+mix[k]
});
async function begin(old){
 if(started)return;started=true;$('play').textContent='Yükleniyor…';
 try{
 initAudio();
 scene??=await sahne($('world'),$('labels'),pick);
 p=old?Ortak.sade(old):Marmara.character('p'+Date.now(),$('name').value,choice,heroChoice);kimlik=p.id;G.connect(p);apply(G.view(p));save();
 $('start').hidden=true;$('hud').hidden=false;
 $('tools').innerHTML=Object.entries(names).map(([k,n])=>'<button data-menu="'+k+'">'+n+' <small>'+k.toUpperCase()+'</small></button>').join('');
 $('tools').onclick=e=>{document.body.classList.remove('menude');let b=e.target.closest('button');if(b)shortcut(b.dataset.menu)};
 $('menuAc').onclick=e=>{e.stopPropagation();document.body.classList.toggle('menude')};$('sohAc').onclick=()=>document.body.classList.toggle('sohbette');
 $('world').addEventListener('pointerdown',()=>document.body.classList.remove('menude','sohbette'));
 $('hot').innerHTML=['⚔','✦','✧','❈','✺','✚','◈','♞','✥'].map((s,j)=>'<button title="'+(['Saldırı',...roles[p.c].slice(4),'Can','Ruh','At','Etkileşim'][j])+'" style="--shade:'+(['#875526','#954229','#327494','#485ca2','#945ab0','#ba2c22','#2169c5','#835622','#476145'][j])+'" data-k="'+([' ',1,2,3,4,5,6,'b','f'][j])+'"><sup>'+(['␣',1,2,3,4,5,6,'B','F'][j])+'</sup>'+s+'<sub></sub></button>').join('');
 Dokun.bas($('hot'),b=>shortcut(b.dataset.k));
 $('talk').hidden=false;
 hud();notify(lands[p.zone][0]+(Dokun.ac?' • Menüden Görevler’i aç, hikâyeyi oku.':' • J ile hikâyeyi oku, O ile tuşları gör.'));
 setInterval(save,2400);if(katilinca){Ortak.katil(katilinca);katilinca='';history.replaceState(null,'',location.pathname+location.search)}
 requestAnimationFrame(frame)
 }catch(e){fail(e.message);console.error(e);started=false;$('play').textContent='Dünyaya gir'}
}
let journalStamp='',readyStamp='';
function updateJournal(){
 const i=p.zone,u=p.routes[i],q=p.quests[i],st=Marmara.questState(p);
 const jStamp=Array.isArray(p.jobs)?p.jobs.map(x=>x.stage+'.'+x.n).join(','):'';
 const stamp=[i,p.visit,p.taken[i],...q,u.stage,u.visited.join(),u.hunt,u.runs,p.lv,!!p.respawn,jStamp].join('|');
 if(stamp===journalStamp)return;
 const was=journalStamp;journalStamp=stamp;
 const ready=p.visit?'':[st.main?'Ana görev':'',st.map?'Keşif':'',st.hunt?'Av emri':'',st.jobs.length?st.jobs.length+' Edincik görevi':''].filter(Boolean).join(' · ');
 if(ready&&ready!==readyStamp)notify(ready+' teslim edilmeye hazır. J ile ödülünü al.');
 readyStamp=ready;
 if(was&&!p.respawn)save();
 if($('panel').open&&!p.test&&!p.feedback&&(mode==='j'||$('panel').classList.contains('testPane'))){
  const y=$('panel').scrollTop;refresh();$('panel').scrollTop=y
 }
}
function apply(d){
 view=d;p=d.p;last=d.last;
 scene.sync(liveScene(d));
 const side=p.routes.reduce((sum,a)=>sum+a.runs+(a.stage===2?1:0),0);
 if(seenSide!==''&&side>seenSide){if(mode==='j'&&$('panel').open)close();announce('quest',lands[p.zone][0],p.logs.at(-1))}
 seenSide=side;
 if(Array.isArray(p.jobs)){
  if(seenJobs){
   const fin=Marmara.jobs.find((j,idx)=>p.jobs[idx]?.stage===2&&seenJobs[idx]!==2);
   if(fin){if(mode==='j'&&$('panel').open)close();announce('quest',fin.title,p.logs.at(-1)||'Edincik görevi tamamlandı')}
  }
  seenJobs=p.jobs.map(x=>x.stage);
 }
 if(p.test&&p.test.key!==seenTest){
  seenTest=p.test.key;
  if(!$('panel').open&&!inMatch){if(!mode)mode='j';refresh();$('panel').showModal()}
 }
 events(d);
 let m=p.logs.at(-1);if(notice!==m&&(!m?.startsWith('[Özel] ')||sesli(m.slice(7)))){notice=m;notify(m)}
 updateJournal();mailWatch()
}
function notify(m){$('hint').textContent=m;timer=performance.now()+4200}
function send(...cmd){
 if(on()){cmd=Ortak.suz(cmd);if(!cmd)return}
 if(konuk()){const n=Ortak.yolla(cmd);if(cmd[0]!=='walk')onay=n;return}
 G.act(p,cmd);apply(G.view(p,last));if($('panel').open)refresh()
}
// Ortak dünya: panel, yalnızca gösterdiği şey değişince tazelenir; yazı yazarken dokunulmaz
let kimlik='',onay=0;
// Susturma ve şikâyet
let sus=new Set(JSON.parse(localStorage.getItem('b105sus')||'[]')),sikayet=null;
const sesli=m=>!sus.has(m.split(' › ')[0]),sustur=ad=>{if(sus.has(ad))sus.delete(ad);else sus.add(ad);localStorage.setItem('b105sus',JSON.stringify([...sus].slice(-80)))};
const nedenler=[['hakaret','Hakaret ya da küfür'],['zorbalik','Zorbalık ya da tehdit'],['kisisel','Kişisel bilgi istiyor ya da paylaşıyor'],['diger','Başka bir sorun']];
function sikayetBolum(){
 const q=sikayet;if(q.son)return '<div class="ortak"><h3>'+(q.son===1?'Şikâyetin iletildi':'Şikâyet gönderilemedi')+'</h3><p>'+esc(q.ad)+' susturuldu.'+(q.son===1?'':' Bize yazabilirsin: speakopat@gmail.com')+'</p>'+btn('Tamam',()=>{sikayet=null;refresh()})+'</div>';
 return '<div class="ortak"><h3>'+esc(q.ad)+' · Sorun ne?</h3>'+(q.git?'<p>Gönderiliyor…</p>':nedenler.map(([k,t])=>btn(t,async()=>{q.git=1;if(!sus.has(q.ad))sustur(q.ad);refresh();try{await Ortak.sikayet({neden:k,kim:q.ad,ben:p.name,mesaj:q.m});q.son=1}catch(e){console.warn(e);q.son=2}if(mode==='g'&&$('panel').open)refresh()})).join('')+btn('Vazgeç',()=>{sikayet=null;refresh()}))+'<p>Takma adlar ve bu kişinin son mesajları (en çok 5) Speakopat’a gönderilir. Kişiye haber verilmez, mesajları sana artık görünmez.</p></div>'
}
const kadro=()=>JSON.stringify([view.others.map(a=>[a.id,a.lv,a.dress,a.party,a.guild,a.duel]),view.market,p.spouse,p.party,p.guild,p.mail,OD.kisi]);
function tazele(){if($('panel').open&&(mode==='g'||mode==='r')&&document.activeElement?.tagName!=='INPUT'&&$('panel').dataset.roster!==kadro())refresh()}
Ortak.bagla({G,ben:()=>p,haber:notify,
 al(d,a){apply(d);if(onay&&a>=onay){onay=0;if($('panel').open)refresh()}else tazele()},
 kopar(q){commands=[];onay=0;p=Ortak.sade(q);G.connect(p);G.market.length=0;last=0;apply(G.view(p));save()},
 degis(){$('talk').hidden=false;document.body.classList.toggle('ortakta',on());if(OD.mod==='katil'&&G.active.has(p.id))G.leave(p);if($('panel').open&&(mode==='g'||mode==='r')&&document.activeElement?.id!=='kodYaz')refresh()}});
const adres=()=>location.origin+location.pathname+'#kod='+OD.pin;
function ortakBolum(){
 if(OD.mesgul)return '<div class="ortak"><h3>Ortak dünya</h3><p>Bağlanılıyor…</p></div>';
 if(OD.mod==='kur')return '<div class="ortak"><h3>Dünyan açık · '+OD.kisi+' kişi</h3><p>Arkadaşların Topluluk’ta bu kodu yazsın. Oyunu kapatırsan dünya da kapanır.</p><strong class="kod">'+OD.pin+'</strong>'+btn('Bağlantıyı kopyala',()=>navigator.clipboard.writeText(adres()).then(()=>notify('Bağlantı kopyalandı.'),()=>notify(adres())))+btn('Dünyayı kapat',()=>Ortak.ayril())+'</div>';
 if(OD.mod==='katil')return '<div class="ortak"><h3>'+OD.pin+' kodlu dünyadasın</h3><p>Kahramanın ve kazandıkların bu tarayıcıya kaydediliyor.</p>'+btn('Kendi dünyama dön',()=>Ortak.ayril())+'</div>';
 return '<div class="ortak"><h3>Arkadaşlarınla oyna</h3><p>Biriniz dünyayı açsın, diğerleri 6 haneli kodla katılsın. En çok 15 kişi. Herkes kendi kahramanıyla gelir.</p>'+btn('Dünyamı aç',()=>Ortak.kur())+'<form id="kodForm"><input id="kodYaz" inputmode="numeric" autocomplete="off" maxlength="7" placeholder="Dünya kodu" aria-label="Dünya kodu"><button>Katıl</button></form></div>'
}
$('content').addEventListener('submit',e=>{if(e.target.id!=='kodForm')return;e.preventDefault();const k=$('kodYaz').value;$('kodYaz').blur();Ortak.katil(k)});
function isMuted(){return !!localStorage.getItem('b105sessiz')}
let chosen='',tab='',lastMail='',shout,shoutAt=-1,voiced=0;
const cryData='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';
function exert(spell,other=false){
 if(!audio||!shout||!mix.voice||isMuted()||document.hidden||audio.currentTime<shoutAt)return;
 const idx=spell?3:(voiced++%3),src=audio.createBufferSource(),gain=audio.createGain();
 src.buffer=shout;src.playbackRate.value=[.94,1.07,.88,1.19][p.c]*(.97+Math.random()*.06);gain.gain.value=mix.voice*(other?.0012:.0052);
 src.connect(gain).connect(audio.destination);src.start(0,[.115,1.425,2.747,3.96][idx],[.5,.48,.456,.84][idx]);shoutAt=audio.currentTime+(other?.45:spell?.84:1.04)
}
function npcLine(j){
 if(!p||!mix.voice||isMuted()||document.hidden)return;
 const line=[p.quests[p.zone][3]?lands[p.zone][6]:lands[p.zone][5],'Ocağım hazır. Hangi silahı dövelim?','Hoş geldin yolcu. Taze iksirlerim var.','Rüzgâr kıyıya dönüyor. Oltanı şimdi at.','Burada iyi cevher çıkar.'][j];
 if(!line)return;
 const text=line.split(/(?<=[.!?]) /).slice(0,2).join(' ');
 notify(text);
 if(!window.speechSynthesis)return;
 const synth=window.speechSynthesis; synth.cancel();
 const u=new SpeechSynthesisUtterance(text);u.lang='tr-TR';const voices=synth.getVoices().filter(v=>/^tr/i.test(v.lang));
 if(voices.length)u.voice=voices[j%voices.length];u.pitch=[.92,.72,1.15,.84,.88][j];u.rate=.97;u.volume=mix.voice/100;synth.speak(u)
}
function inspectPlayer(id){
 if(!p||inMatch||tour||!view.others.some(a=>a.id===id))return;
 chosen=id;tab='';open('person')
}
function visitorPanel(){
 const a=view.others.find(b=>b.id===chosen);
 if(!a)return '<p>Oyuncu bölgeden ayrıldı.</p>';
 $('heading').textContent=a.name+' · Sv. '+a.lv;
 const ask=(kind)=>{send('ask',a.id,kind);close()};
 let h='<div class="person"><small>'+(a.bot?'BOT OYUNCU':'OYUNCU')+'　/　'+roles[a.c][0]+'　/　'+lands[a.zone][0]+'</small>';
 const friend=p.friends.includes(a.id),locked=Math.min(p.lv,a.lv)<15;
 if(tab==='pm'){
  h+='<h3>Özel mesaj</h3><div id="thread">'+thread(a)+'</div><form id="whisper"><input autocomplete="off" id="note" placeholder="Mesaj yaz…" maxlength="110" required><button>Gönder</button></form>';
 }else if(tab==='trade'){
  h+='<h3>Ticaret</h3>';
  if(!p.bag.length)h+='<p>Çantanda takas edilecek eşya yok. Tüccardan yedek ekipman alabilir veya ganimet toplayabilirsin.</p>'+btn('Tüccara git',()=>open('t'));
  else h+='<form id="offer"><select aria-label="Eşya" id="offerItem">'+p.bag.map((it,j)=>'<option value="'+j+'">'+item(it)+'</option>').join('')+'</select><label>İstenen altın <input id="price" type="number" min="0" max="1000000" value="50" required></label><button>Teklif gönder</button></form>';
 }else {
  h+='<div class="socialGrid">'+btn('Özel mesaj',()=>{tab='pm';refresh();$('note').focus()})+btn('Ticaret',()=>{tab='trade';refresh()},p.visit)+btn(friend?'✓ Arkadaşın':'Arkadaş ekle',()=>ask('friend'),friend||p.visit)+btn('Gruba davet',()=>ask('party'),p.visit||!!p.party&&p.party===a.party)+btn('PvP daveti'+(locked?' · Sv. 15':''),()=>ask('duel'),locked||a.zone!==p.zone||p.visit)+btn('Loncaya davet',()=>ask('guild'),!p.guild||p.visit)+'</div>';
  h+='<h3>Arena daveti</h3><div class="socialGrid">'+['quiz','quiz3','fight','fight3'].map(k=>btn(asks[k],()=>ask(k),p.visit||locked&&k.startsWith('fight'))).join('')+'</div>';
  if(p.lv>=30&&!p.spouse)h+=btn('Evlenme teklifi',()=>ask('marry'),a.lv<30||p.visit);
  if(a.bot)h+='<p>Botlar hazır yanıtlar kullanır. Gruplarına katıldıklarında sana avda yardım ederler.</p>';
  return h+'</div>'
 }
 return h+btn('← Oyuncu menüsü',()=>{tab='';refresh()})+'</div>'
}
function thread(a){if(sus.has(a.name))return '<p>Bu oyuncu susturuldu.</p>';return p.mail.filter(m=>m.startsWith(a.name+' → '+p.name+' · ')||m.startsWith(p.name+' → '+a.name+' · ')).map(m=>'<p>'+esc(m)+'</p>').join('')||'<p>İlk mesajı sen gönder.</p>'}
$('content').addEventListener('submit',e=>{
 if(e.target.id==='whisper'){e.preventDefault();const t=$('note').value.trim();if(!t)return;$('note').value='';send('letter',chosen,t);$('note')?.focus()}
 if(e.target.id==='offer'){e.preventDefault();send('ask',chosen,'trade',+$('offerItem').value,+$('price').value);close()}
});
function mailWatch(){
 if(!p.mail.length||lastMail===p.mail.at(-1))return;
 lastMail=p.mail.at(-1);
 if($('panel').open&&mode==='person'&&tab==='pm'&&$('thread')){
  const a=view.others.find(a=>a.id===chosen);if(a){$('thread').innerHTML=thread(a);$('thread').scrollTop=9999}
 }
}


function pick(id,x,z,context=false){
 if(context){if(id)inspectPlayer(id);return}
 if(tour){if(!id)tourG.act(tour,['go',x,z]);return}
 if(inMatch)return send('attack',id);
 if(!id)return send('go',x,z);
 if(id[0]==='n'){let j=+id[1];if(j>=3)npcLine(j);if(j<3)return open(['j','u','t'][j]);
 const a=people[j];if(Math.hypot(p.x-a[1],p.z-a[2])>4){send('go',a[1],a[2]);notify('Yaklaşınca F ile etkileş.')}else send('gather',j);return}
 if(id[0]==='d'){let a=view.zone.drops.find(a=>a.id===id);if(a&&dist(a,p)>7.5){send('go',a.x,a.z);return notify('Ganimete gidiliyor…')}return send('pick')}
 if(view.others.some(a=>a.id===id)&&p.duel!==id)return inspectPlayer(id);
 send('attack',id)
}
function interact(){
 const drops=view.zone.drops.filter(a=>a.owner===p.id||a.life<30).sort((a,b)=>dist(a,p)-dist(b,p));
 if(drops[0]&&dist(drops[0],p)<8)return send('pick');
 const n=people.map((a,i)=>[Math.hypot(a[1]-p.x,a[2]-p.z),i]).sort((a,b)=>a[0]-b[0])[0];
 if(n[0]<4.4)return pick('n'+n[1]);
 if(drops[0]&&dist(drops[0],p)<18){send('go',drops[0].x,drops[0].z);return notify('Ganimete gidiliyor, yaklaşınca F ile al.')}
 notify('Bir ganimete, kişiye veya kaynağa yaklaş.')
}
function shortcut(k){
 if(p.visit&&['r','t','g','u'].includes(k))return notify('Önce M ile bölgene dön.');if(inMatch&&k!==' '&&!(k>0&&k<=4))return;if(k==='v')return academy('Seferler');
 if(k==='h'){document.body.classList.toggle('temiz');return}
 if(Object.hasOwn(names,k))return open(k);if(k===' ')send('attack');if(k==='b')send('horse');if(k==='f')interact();if(k>0&&k<=4)send('skill',+k-1);if(k==='5'||k==='6')send('pot',+k-5)
}
onkeydown=e=>{
 if(tour){if(e.key==='Escape')$('back').click();else keys[e.key.toLowerCase()]=1;return}
 if(!p||$('panel').open||Akademi.active||window.KadroUI?.isOpen())return;
 if(e.target.tagName==='INPUT'){if(e.key==='Escape')e.target.blur();return}
 const k=e.code==='KeyI'?'i':e.key.toLowerCase();if(e.key==='Enter'){e.preventDefault();$('msg').focus();return}
 if(k===' ')e.preventDefault();if(k==='escape'){document.body.classList.remove('temiz','menude','sohbette');send('walk',0,0)}
 if(!e.repeat)shortcut(k);keys[k]=1
};
onkeyup=e=>{delete keys[e.key.toLowerCase()]};
onblur=()=>{keys={};if(p)send('walk',0,0)};addEventListener('pagehide',()=>{save();if(on())Ortak.ayril()});
$('talk').onsubmit=e=>{e.preventDefault();send('say',$('msg').value);$('msg').value='';$('msg').blur()};
let prev=0,uiTime=0;
function frame(t){
 if(Akademi.active){prev=t;requestAnimationFrame(frame);return}
 let dt=Math.min(.16,(t-prev)/1000);prev=t;let x=0,z=0;
 if(!$('panel').open&&!window.KadroUI?.isOpen()&&document.activeElement.tagName!=='INPUT'){
 let a=(keys.d||keys.arrowright||0)-(keys.a||keys.arrowleft||0)||Dokun.x,b=(keys.s||keys.arrowdown||0)-(keys.w||keys.arrowup||0)||Dokun.z,s=Math.sin(scene.yaw),c=Math.cos(scene.yaw);x=Math.round((a*c+b*s)*100)/100;z=Math.round((b*c-a*s)*100)/100}
 if(move!==x+','+z){move=x+','+z;send('walk',x,z)}
 if(!konuk()){if(!on())G.tick(dt);apply(G.view(p,last));if(on())tazele()}
 mixFrame(dt);scene.draw(dt);if(t-uiTime>110){hud();uiTime=t}
 requestAnimationFrame(frame)
}
const meter=(v,m,c)=>'<div class="meter"><i style="background:'+c+';width:'+Math.min(100,v/m*100)+'%"></i><span>'+Math.ceil(v)+' / '+m+'</span></div>';
const put=(id,html)=>{let e=$(id);if(e._v!==html){e.innerHTML=html;e._v=html}};
function tracking(){
 if(p.visit)return progress();
 const i=p.zone,r=p.routes[i],st=Marmara.questState(p);
 const rows=[];
 if(i===0&&Array.isArray(p.jobs)){
  const act=Marmara.jobs.filter(j=>p.jobs[j.index]?.stage===1).sort((a,b)=>(p.jobs[b.index].n>=b.need)-(p.jobs[a.index].n>=a.need)||a.index-b.index);
  for(const j of act.slice(0,2)){
   const s=p.jobs[j.index],ok=s.n>=j.need;
   rows.push(ok?'✓ '+esc(j.title):esc(j.title)+' · '+s.n+'/'+j.need);
  }
  if(act.length>2)rows.push('+'+(act.length-2)+' aktif görev daha');
  if(!act.length){
   const avail=Marmara.jobs.filter(j=>p.jobs[j.index]?.stage===0&&p.lv>=j.lv).length;
   if(avail)rows.push('✦ '+avail+' açık Edincik görevi');
  }
 }
 rows.push(st.main?'✓ Ana görev hazır':progress());
 if(r.stage===1)rows.push(st.map?'✓ Keşif hazır':'Keşif · '+r.visited.length+'/3');
 if(r.hunt>=0)rows.push(st.hunt?'✓ Av emri hazır':'Av emri · '+r.hunt+'/10');
 return rows.join('<br>')
}
function claimBar(){
 const st=Marmara.questState(p);
 let actions='';
 if(st.main)actions+=btn('Yankıyı kurtar',()=>send('turn'));
 if(st.map)actions+=btn('Raporu teslim et',()=>send('delivery'));
 if(st.hunt)actions+=btn('Emri teslim et',()=>send('bounty'));
 for(const idx of st.jobs||[])actions+=btn('Teslim et • '+Marmara.jobs[idx].title,()=>send('jobTurn',idx));
 return actions?'<div class="claimBar"><strong>✓ Teslime hazır</strong>'+actions+'<small>Ödül için son soruyu doğru yanıtla. Görevi buradan teslim edebilirsin.</small></div>':''
}
function progress(){
 const i=p.zone,q=p.quests[i],l=lands[i];return p.visit?'Ziyaretçi • M ile dön':!p.taken[i]?'Görevi al • '+l[4]:q[3]?'Yankı kurtarıldı  ◆':l[2]+'  '+q[0]+'/5<br>Yankı Taşı  '+q[1]+'/1<br>'+l[3]+'  '+q[2]+'/1'
}
function hud(){
 if(inMatch){let a=view.match.seats.find(u=>u.id===p.id);document.querySelectorAll('#hot sub').forEach((e,j)=>{e.textContent=j>0&&j<=4?Math.ceil(a.spells[j-1])||'':''});return}
 const s=stats(p),l=lands[p.zone];
 put('player','<b>'+esc(p.name)+' · '+p.lv+'</b> <small style="float:right">'+p.gold+' altın</small>'+meter(p.hp,s.hp,'#b82e24')+meter(p.mp,s.mp,'#2374bb')+meter(p.lv===99?xp(99):p.xp,xp(p.lv),'#9d7520'));
 put('region',l[0]+' · '+Math.round(p.x)+', '+Math.round(-p.z));$('track').classList.toggle('ready',!!readyStamp);
 put('track','<small>◆  '+l[1]+'</small><p>'+tracking()+'</p>'+trackAction()+'<small>'+(readyStamp?'Ödülünü al':'Görevleri aç')+'  [J]</small>');
 put('feed',[...p.logs.filter(m=>!m.startsWith('[Özel] ')||sesli(m.slice(7))).slice(-2),...view.chat.filter(sesli).slice(-3)].map(esc).join('<br>'));

 const e=view.zone.m.find(m=>m.id===p.target&&m.hp>0);
 put('target',p.respawn?'Köye dönüyorsun…':e?(e.t==='stone'?'Yankı Taşı':e.t==='guard'?'Muhafız':l[e.t==='boss'?3:2])+meter(e.hp,e.max,'#bd402a'):p.duel?'Düello başladı • Rakibine tıkla':p.buff?'Koruma • '+Math.ceil(p.buff)+' sn':'');
 let inv=p.invite;if(inv){let who=view.others.find(a=>a.id===inv.from);put('invite',esc(who?.name||'Oyuncu')+' • '+asks[inv.kind]+(inv.item?' '+item(inv.item)+' · '+inv.price+' altın':'')+' <button id="yes">Kabul</button> <button id="no">Reddet</button>');$('yes').onclick=()=>send('answer',true);$('no').onclick=()=>send('answer',false)}else put('invite','');
 if(performance.now()>timer)$('hint').textContent='';
 document.querySelectorAll('#hot sub').forEach((e,j)=>{e.textContent=[null,...p.cd.map((v,k)=>p.lv<[1,4,9,16][k]?'Sv.'+[1,4,9,16][k]:Math.ceil(v)||''),...p.pots,p.lv<25?'25':'',Math.ceil(p.gather)||''][j]||''});
 const r=$('radar').getContext('2d');r.fillStyle=['#485b38','#736348','#657347','#6b6743','#597650','#b59254','#947951','#334e36','#575248','#585873'][p.zone];r.fillRect(0,0,176,144);if(p.zone<5){r.fillStyle='#266584';r.fillRect(0,72+(10-p.z)*1.08,176,144)}
 r.strokeStyle='#f8e3af55';r.beginPath();r.moveTo(88-p.x*1.08,0);r.lineTo(88-p.x*1.08,144);r.stroke();
 function dot(x,z,c,w){r.fillStyle=c;r.beginPath();r.arc(88+(x-p.x)*1.08,72+(z-p.z)*1.08,w,0,Math.PI*2);r.fill()}
 A.spots.forEach(([x,z],j)=>dot(x,z,p.routes[p.zone].visited.includes(j)?'#5dffab':'#f1e2af',3.8));
 if(p.zone===0&&Array.isArray(p.jobs)){
  for(const j of Marmara.jobs){
   const st=p.jobs[j.index];if(!st||st.stage!==1||st.n>=j.need)continue;
   if(j.type==='visit')dot(j.x,j.z,'#8cffb8',4.2);
   else if(j.type==='route'&&j.pts[st.n])dot(j.pts[st.n][0],j.pts[st.n][1],'#8cffb8',4.2);
  }
 }
 for(const d of view.zone.drops)dot(d.x,d.z,'#ffe175',2.8);
 for(const a of people)dot(a[1],a[2],'#ffd363',2.7);
 for(const a of view.zone.m)if(a.hp>0)dot(a.x,a.z,a.t==='stone'?'#64faff':a.t==='boss'?'#ff47c5':'#ff7862',a.t==='mob'?2:4);
 for(const a of view.others)if(a.zone===p.zone)dot(a.x,a.z,'#7affe3',3);
 dot(p.x,p.z,'#171714',5);dot(p.x,p.z,'white',3.6)
}
$('track').onclick=e=>{
 const b=e.target.closest('[data-track]');
 if(!b)return open('j');
 e.stopPropagation();
 const act=b.dataset.track;
 if(act==='open')return open('j');
 if(act==='claim'){
  const st=Marmara.questState(p);
  if(st.jobs.length===1&&!st.main&&!st.map&&!st.hunt){mode='j';send('jobTurn',st.jobs[0]);return}
  if(st.main&&!st.jobs.length&&!st.map&&!st.hunt){mode='j';send('turn');return}
  return open('j');
 }
 if(act.startsWith('job:')){const idx=+act.slice(4),j=Marmara.jobs[idx];if(j&&p.jobs?.[idx]?.stage===1)return jobGo(j,p.jobs[idx]);return open('j')}
 if(act.startsWith('seek:'))return seek(act.slice(5));
};$('mapbox').onclick=()=>open('m');
function item(a){return lands[a.tier][0]+' '+(a.slot?'Zırhı':roles[p.c][3])+' +'+a.plus}
let handlers=[];
function btn(label,cb,disabled=false){let i=handlers.push(cb)-1;return '<button data-id="'+i+'" '+(disabled?'disabled':'')+'>'+label+'</button>'}
const row=(name,tail='')=>'<div class="row"><strong>'+name+'</strong>'+tail+'</div>';
$('content').onclick=e=>{if(e.target.dataset.id!=null)handlers[e.target.dataset.id]?.()};
function close(){ $('panel').close() }
function open(k){if(inMatch)return;if(p.visit&&['r','t','g','u'].includes(k))return notify('Önce M ile bölgene dön.');mode=k;keys={};if(['j','u','t'].includes(k)&&!p.visit)npcLine(['j','u','t'].indexOf(k));refresh();$('panel').showModal();$('panel').scrollTop=0}
function refresh(){
 handlers=[];let k=mode,i=p.zone,q=p.quests[i],l=lands[i],r=roles[p.c],s=stats(p),h='',gold='<p>'+p.gold+' altın  ·  '+p.ore+' cevher</p>';
 $('heading').textContent=names[k];
 if(!p.test&&!p.feedback){
 if(k==='r')h=arenas();
 if(k==='l')h=practice();
 }$('panel').className=(p.test||p.feedback)?'testPane':['m','i','r','l','j'].includes(k)?'wide':'';
 if(p.test||p.feedback){$('content').innerHTML=questions(k)+'<p>'+esc(p.test?'':p.logs.at(-1)||'')+'</p>';$('panel').scrollTop=0;return}
 if(k==='person')h=visitorPanel();
 if(k==='c'){h='<h2>'+esc(p.name)+' · '+r[0]+' · Sv. '+p.lv+'</h2>'+gold+'<p>Saldırı '+s.atk+' • Savunma '+Math.round(s.def)+' • Kritik %'+Math.round(s.crit*100)+'</p>'+(window.KadroUI?KadroUI.panelBlock(p.hero??-1,r[0],btn,idx=>{p.hero=idx;send('hero',idx);if($('panel').open&&mode==='c')refresh()}):'')+'<h3>Özellikler · '+p.points+' puan</h3>';
 h+='<p>Sonraki seviye • '+(p.lv===99?'En yüksek düzey':p.xp.toLocaleString('tr-TR')+' / '+xp(p.lv).toLocaleString('tr-TR')+' TP • kendi seviyende yaklaşık '+Math.ceil((xp(p.lv)-p.xp)/100)+' av kaldı.')+'</p>'+btn(p.companion?'Yoldaşı uğurla':'Yoldaş çağır • Sv. 5',()=>send('ally'),p.lv<5)+'<p>Bozkurt, yaratıklara verdiğin hasarı %12 artırır.</p>';
 ['Güç','Dayanıklılık','Çeviklik'].forEach((n,j)=>h+=row(n+' '+p.s[j],btn('+',()=>send('stat',j),!p.points)));
 h+='<h3>Seviye ödülleri</h3>'+unlocks.map(([lv,t])=>row((lv<=p.lv?'◆ ':'◇ ')+lv+' · '+t)).join('')
 }
 if(k==='k'){
 h='<h3>'+r[0]+' · '+p.sp+' puan</h3>';
 r.slice(4).forEach((n,j)=>{let lv=[1,4,9,16][j];h+=row((j+1)+' · '+n+' / '+p.ranks[j]+'<br><small>Sv. '+lv+' • '+[9,18,24,34][j]+' ruh • '+[3,7,16,14][j]+' sn</small>',btn('Geliştir',()=>send('rank',j),p.lv<lv||!p.sp||p.ranks[j]>=20))});
 h+='<p>'+r[1]+' Üçüncü beceri savunma ve hasarı geçici olarak artırır. Dördüncü beceri çevredeki düşmanları yavaşlatır.</p>'
 }
 if(k==='m'){
 let go=j=>{if(p.lv<min(j))return;send('travel',j);close()};
 h=(p.visit?btn('Bölgeme dön',()=>go(p.back)):btn('✧ Erdek Kış Meydanı • Her seviye',()=>{send('winter');close()}))+'<div id="atlas"><img src="assets/harita.webp" alt="Güney Marmara ve on bölge">'+lands.map((a,j)=>'<button title="'+a[0]+'" class="'+(p.zone===j?'here':'')+'" data-id="'+(handlers.push(()=>go(j))-1)+'" style="left:'+a[7]+'%;top:'+a[8]+'%"></button>').join('')+'</div><p>Seyahat için haritadaki ada tıkla. Bulunduğun bölgeyi seçersen meydana dönersin.</p>';
 lands.forEach((a,j)=>h+=btn(a[0]+' · '+min(j)+'–'+(j*10+9),()=>go(j),p.lv<min(j)))
 }
 if(k==='m'){
  let routes='<h3>'+l[0]+' · Bölge içi yollar</h3><p>2.112 × 2.112 birim　 ·　 Konum '+Math.round(p.x)+' / '+Math.round(-p.z)+'<br>Bir hedef seçince yürümeye başlarsın. Hareket tuşuyla veya çubukla rotayı kesebilirsin.</p>';
  if(!p.visit)h=routes+Marmara.waypoints(i).map(([x,z,name])=>btn(name+' · '+Math.round(Math.hypot(x-p.x,z-p.z))+' m',()=>{send('go',x,z);close()})).join('')+'<h3>Bölgeler arası seyahat</h3>'+h
 }
 if(k==='j'&&p.respawn){h='<p>Köye dönünce görevlerin burada görünecek.</p>'}else if(k==='j'&&p.visit){h='<h3>Erdek Kış Meydanı</h3><p>Bu alanda gezebilir ve ışıklandırmayı değiştirebilirsin. Av bölgesi 40. seviyede açılır.</p>'+btn('Bölgeme dön',()=>{send('travel',p.back);close()})}else if(k==='j'){
 const state=Marmara.questState(p);
 h=claimBar()+(i===0?edincikJobsHtml():'')+'<h3 id="haydarMain">'+l[0]+' · '+l[4]+'</h3><p>'+l[5]+'</p>'+progress()+'<p></p>';
 if(!p.taken[i])h+=btn('Görevi al',()=>send('takeQuest'))+'<p>Görevi aldığında av sayacı başlar. Ana ödül '+A.prize(p)+' TP.</p>';
 else if(!q[3]){
 const missing=[];
 for(const [t,name,j,count] of [['mob',l[2],0,5],['stone','Yankı Taşı',1,1],['boss',l[3],2,1]]){
  if(q[j]>=count)continue;
  missing.push((count-q[j])+' × '+name);
  h+=btn('Bul • '+name,()=>seek(t))
 }
 if(missing.length)h+='<p>Eksik hedefler · '+missing.join(' · ')+'</p>';
 if(i===0&&!state.complete)h+='<small>Bul ile otomatik saldırırsın. 1 ile becerini, 5 ile can iksirini kullan. Taşın muhafızları av sayılmaz.</small>';
 h+=row('Ödül · '+(350*(i+1))+' altın, 8 cevher ve '+A.prize(p)+' TP');
 if(i===9)h+='<p>Son çan için 99. seviye ve önceki dokuz yankı gerekli.</p>'
 }else h+='<p>'+l[6]+'</p>'+(i===9?'<h2>Bandırma 10.5 · On ses ve bir yarım nota</h2>':btn('Sonraki durak • '+lands[i+1][0]+' • Sv. '+min(i+1),()=>open('m')));
 h+='<p>Taş %75, %50 ve %25 canda muhafız çağırır. Ganimete yaklaş ve F ile al.</p>';
 for(let [j,n] of [[3,'Balıkçıya git'],[4,'Madene git']])h+=btn(n,()=>{send('go',people[j][1],people[j][2]);close();notify('Vardığında F tuşunu kullan.')});
 h+=extras(i);p.quests.forEach((a,j)=>{if(a[3]&&j!==i)h+=row(lands[j][0]+'<p>'+lands[j][6]+'</p>')})
 }

 if(k==='u'){
 h=gold+'<p>Her denemede bir İngilizce sorusu var. Doğru cevap yükseltme zarını açar. Başarısız denemede altın ve cevher harcanır. Eşyanın seviyesi korunur.</p>';
 p.gear.forEach((a,j)=>{let n=a.plus,g=70*(n+1)**2;h+=row(item(a),n===9?'En yüksek seviye':btn('+'+(n+1)+' yap • %'+[100,92,83,73,62,51,40,30,20][n]+' • '+g+' altın • '+(2+n)+' cevher',()=>send('forge',j),p.gold<g||p.ore<2+n))})
 }
 if(k==='t'){
 h=gold+'<h3>Düğün sandığı</h3><p>Satın aldığın kıyafeti çantadan giyebilirsin.</p>'+['smokin','gelinlik'].map((d,j)=>row(j?'İnci işlemeli gelinlik':'Siyah smokin',p.wardrobe?.includes(d)?btn('Çantaya git',()=>open('i')):btn((j?900:750)+' altın',()=>send('tailor',d),p.gold<(j?900:750)))).join('')+'<h3>Malzemeler</h3>';['5 can iksiri','5 ruh iksiri','Alyans',item({slot:0,tier:i,plus:0}),item({slot:1,tier:i,plus:0})].forEach((n,j)=>{let cost=[30,25,1200,230*(i+1),230*(i+1)][j];h+=row(n,btn(cost+' altın',()=>send('buy',j),p.gold<cost||j===2&&p.ring))})
 }
 if(k==='t')h+=trinkets();
 if(k==='i'){ 
 h=gold+'<h3>Kuşanılanlar</h3>'+p.gear.map(a=>row(item(a),btn('Demirci',()=>open('u')))).join('')+'<p>Can iksiri × '+p.pots[0]+' · Ruh iksiri × '+p.pots[1]+(p.ring?' · Alyans':'')+'</p><h3>Çanta · '+p.bag.length+'/30</h3>';
 const attire=(p.wardrobe||[]).map(d=>btn((p.dress===d?'Çıkar • ':'Giy • ')+(d==='smokin'?'Smokin':'Gelinlik'),()=>send('wear',p.dress===d?'':d))).join('');
 h='<div class="closet"><div><canvas id="model" width="660" height="660"></canvas><small>Sürükle · Döndür &nbsp; / &nbsp; Tekerlek · Yakınlaş</small></div><div><h3>Görünüm</h3><p>'+(p.dress==='smokin'?'Smokin':p.dress==='gelinlik'?'Gelinlik':'Savaş teçhizatı')+(p.spouse?' • Evlilik yüzüğü':'')+'</p>'+attire+btn('Tüccar',()=>open('t'))+'<p><small>Düğün kıyafeti silah ve zırhı örter. Ekipman bonusların korunur.</small></p></div></div>'+h;
 h+='<p>'+['Miğfer','Çizme','Bileklik','Kolye'].map((n,j)=>n+' '+(p.charms?.[j]||0)+'/9').join('　')+'</p>'+btn('Kuyumcu',()=>open('t'));
 if(!p.bag.length)h+='<p>Taşları kır, ganimete yaklaş ve F ile topla.</p>';
 p.bag.forEach((a,j)=>{h+=row(item(a),btn('Kuşan',()=>send('equip',j),p.lv<min(a.tier))+btn('Sat · '+65*(a.tier+1)*(a.plus+1),()=>send('sell',j))+(on()?btn('Pazara koy',()=>{let n=Number(prompt('Fiyat (altın)'));if(n>0)send('list',j,n)}):''))})
 }
 if(k==='g'){
 h='<p>Sv. 15 • İki tarafın onayıyla düello<br>Sv. 25 • B ile at çağırma<br>Sv. 30 • Evlilik ve eşe ışınlanma</p><p>Teklif edenin çantasında alyans bulunmalı. Biriniz smokin, diğeriniz gelinlik giyin. Tüccardan alıp çantadan kuşanabilirsiniz. İki tarafın da onayı gerekir.</p>';
 h=(sikayet?sikayetBolum():'')+ortakBolum()+h;
 {
 h+=p.party?btn('Gruptan ayrıl',()=>send('un','party')):'';
 h+=p.guild?btn(esc(p.guild)+' • Loncadan ayrıl',()=>send('un','guild')):btn('Lonca kur',()=>{let n=prompt('Lonca adı');if(n)send('guild',n)},p.lv<10);
 if(p.spouse)h+=btn('Eşime git',()=>{send('spouse');close()});
 h+='<p>Oyuncular • '+(view.others.filter(a=>!a.bot).length+1)+' kişi, '+view.others.filter(a=>a.bot).length+' bot. Menü için sağ tıkla veya uzun bas.</p>';
 view.others.forEach(a=>{if(a.bot){h+=row(esc(a.name)+' · Bot · Sv. '+a.lv+(p.friends.includes(a.id)?' · Arkadaş':'')+(a.party&&p.party===a.party?' · Grup':''),btn('Oyuncu menüsü',()=>inspectPlayer(a.id)));return}let buttons=btn('Oyuncu menüsü',()=>inspectPlayer(a.id));if(p.friends.includes(a.id))buttons+=btn('Özel mesaj',()=>{let m=prompt('Mesajın');if(m)send('letter',a.id,m)});
 for(let t of ['party','guild','duel','marry','trade',...p.friends.includes(a.id)?[]:['friend']]){
 buttons+=btn(asks[t],()=>{if(t==='trade'){if(!p.bag.length){alert('Önce çantana ekipman ekle.');return}
 const n=Number(prompt(p.bag.map((a,j)=>j+1+' • '+item(a)).join('\n')+'\nGöndereceğin eşya numarası'))-1;if(!p.bag[n])return;const cost=prompt('Karşılığında kaç altın istiyorsun?','0');if(cost!==null)send('ask',a.id,t,n,Number(cost))}else send('ask',a.id,t);close()},t==='duel'&&(p.lv<15||a.lv<15)||t==='marry'&&(p.lv<30||a.lv<30||!p.ring))}
 buttons+=btn(sus.has(a.name)?'Sesini aç':'Sustur',()=>{sustur(a.name);refresh()})+btn('Şikâyet et',()=>{sikayet={ad:a.name,m:[...view.chat,...p.mail.map(x=>x.replace(' → '+p.name+' · ',' › ').replace('[Grup] ',''))].filter(x=>x.startsWith(a.name+' › ')).slice(-5).map(x=>x.slice(a.name.length+3))};refresh();$('panel').scrollTop=0});
 h+=row(esc(a.name)+' • Sv. '+a.lv+' • '+lands[a.zone][0]+(a.dress?' • '+a.dress:'')+(p.party&&p.party===a.party?' • Grubunda':'')+(a.guild?' • '+esc(a.guild):''),buttons)});
 if(p.party)h+=btn('Grup mesajı',()=>{const m=prompt('Gruba yaz');if(m)send('split',m,'party')});
 h+='<h3>Posta</h3>'+p.mail.filter(x=>![...sus].some(s=>x.startsWith(s+' → ')||x.startsWith('[Grup] '+s+' › '))).map(x=>'<p>'+esc(x)+'</p>').join('');
 h+='<h3>Pazar • '+p.gold+' altın</h3><p>Çantandaki ekipmanı pazara koyabilirsin.</p>';
 for(let a of view.market)h+=row(item(a.it)+' • '+esc(a.name),btn(p.id===a.owner?'Geri al':'Al • '+a.price,()=>send('take',a.id)))
 }
 }
 if(k==='o'){
 h='<h3>Bandırma 10.5</h3><p>WASD veya yere tıklama ile yürü. Sağ fare ile kamerayı çevir, tekerlekle yakınlaş. Boşluk en yakın hedefi seçer. Düşmana tıkla ve otomatik saldır. Esc takibi keser.</p><p>1–4 beceriler, 5 can, 6 ruh, B at, F ganimet ve kaynaklar. J görevler, M seyahat, K beceriler, C özellikler, I çanta, G sosyal, T tüccar, U demirci.</p><p>Mini haritada sarı noktalar köylüler ve kaynaklar, kırmızılar düşmanlar, mavi kristaller ve pembe bölge lideridir.</p>';
 h+='<h3>Dokunmatik</h3><p>Solda yürüme çubuğu, sağda saldırı ve beceriler. Oyuncuya basılı tutarak menüsünü aç. Parmağını sürükleyince kamera döner, iki parmakla yakınlaşırsın. Yere ya da düşmana dokunman da yeter.</p>'+[['oto','Otomatik'],['acik','Açık'],['kapali','Kapalı']].map(([k,t])=>btn((Dokun.ayar===k?'◆ ':'')+t,()=>{Dokun.sec(k);refresh()})).join('')+(document.fullscreenEnabled?btn('Tam ekran',()=>Dokun.tam()):'')+'<p>R arena, L Akademi, V seferler. Haritadaki açık renkli üç işaret taşına J ile rota oluşturabilirsin.</p><h3>Görüntü</h3>'+['Ekonomik','Dengeli','Yüksek'].map((n,i)=>btn((scene.quality===i?'◆ ':'')+n,()=>{scene.setQuality(i);refresh()})).join('')+btn('Gün / gece',()=>scene.night());
 h+=btn(scene.cinema?'Kamera · Omuz':'Kamera · Klasik',()=>{scene.toggle();refresh()})+'<p>H ile arayüzü gizle veya göster. Oyuncuya sağ tıkla veya uzun bas. Enter ile genel sohbete yaz.</p>';
 h+=sliders()+btn(localStorage.getItem('b105sessiz')?'Sesi aç':'Sesi kapat',()=>{if(localStorage.getItem('b105sessiz'))localStorage.removeItem('b105sessiz');else localStorage.setItem('b105sessiz','1');levels();refresh()})+btn('Kamerayı sıfırla',()=>{scene.reset();close()})+btn('Kaydet ve çık',async()=>{save();if(on())Ortak.ayril();setTimeout(()=>location.reload(),350)})
 }
 const el=$('content');el.innerHTML=h+'<p id="recent"></p>';document.getElementById('recent').textContent=p.logs.at(-1)||'';if(mode==='g'||mode==='r')$('panel').dataset.roster=kadro();
}
})();
