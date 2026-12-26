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
const activities={trinket:'Kuyumcu',takeQuest:'Görevi al',turn:'Yankıyı kurtar',scout:'Haritacıya yardım et',delivery:'Raporu teslim et',contract:'Av emrini al',bounty:'Av emrini teslim et',forge:'Örs başında',practice:'Gramer talimi',review:'Yanlışlarım'};
let seenTest=0,lastRoom=0,seenSide='',inMatch=false,quizStamp='',lastFx=0;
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
$('panel').addEventListener('close',()=>{if(p&&(p.test||p.feedback))send('cancel')});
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
 for(const u of view.others)h+=row(esc(u.name)+' · '+u.lv,['quiz','quiz3','fight','fight3'].map(k=>btn(asks[k],()=>{send('ask',u.id,k);close()},k.startsWith('fight')&&Math.min(p.lv,u.lv)<15)).join(''));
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
 if(effects.length){sound('slash',.6);sound('hit',.61,.21);combatUntil=performance.now()+4900}
 return {p:add(mine),others:r.seats.filter(a=>a!==mine).map(add),zone:{m:[],drops:[]},fx:effects,arena:true}
}
function questions(k){
 const t=p.test||p.feedback;if(!t)return '';
 const response=p.test?null:p.feedback;
 $('heading').textContent=activities[t.op];
 let h=questionBody(t,response);
 if(!response)return h+'<p>Devam etmek için doğru yanıtı seç. Yanlış cevapta malzeme harcanmaz.</p>';
 if(!response.ok)h+=btn('Yeni soruyla tekrar dene',()=>send(t.op,t.slot));
 if(t.op==='practice'||t.op==='review')h+=btn('Sonraki soru',()=>send(t.op==='review'&&p.study.wrong.length?'review':'practice'));
 return h+btn('Geri dön',()=>send('cancel'))
}
function extras(i){
 const u=p.routes[i],names=A.landmarks[i];
 let h='<h3>Haritacının izinde</h3><p>Üç işaret taşını ziyaret et. Ödül '+190*(i+1)+' altın, 4 cevher ve '+A.prize(p,'delivery')+' TP.</p>';
 if(!u.stage)h+=btn('Keşif görevini al',()=>send('scout'));
 else if(u.stage===1)h+=names.map((n,j)=>btn((u.visited.includes(j)?'✓ ':'')+n,()=>{send('go',...A.spots[j]);close()})).join('')+row(u.visited.length+'/3 iz',btn('Raporu teslim et',()=>send('delivery'),u.visited.length!==3));
 else h+='<p>✓ Üç işaret de defterde.</p>';
 h+='<h3>Av emri · '+u.runs+' kez tamamlandı</h3><p>10 normal yaratık • '+80*(i+1)+' altın, 2 cevher ve '+A.prize(p,'bounty')+' TP.</p>';
 h+=u.hunt<0?btn('Av emrini al',()=>send('contract')):row(u.hunt+'/10',btn('Avla',()=>seek('mob'))+btn('Emri teslim et',()=>send('bounty'),u.hunt<10));
 return h
}
function seek(t){
 let m=view.zone.m.filter(a=>a.t===t&&a.hp>0).sort((a,b)=>dist(p,a)-dist(p,b))[0];close();if(m)send('attack',m.id);else notify('Yeniden doğmasını bekle.')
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
 tourG=Marmara.world();tour=tourG.connect(Marmara.character('guest','Gezgin',choice));tourG.act(tour,['winter']);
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
 tourG.tick(dt);const d=tourG.view(tour);d.zone={m:[],drops:[]};scene.sync(d);scene.draw(dt);requestAnimationFrame(explore)
}
function fail(m){$('error').style.display='block';$('error').textContent=m;setTimeout(()=>$('error').style.display='none',5400)}
function choose(i){
 choice=i;$('heroes').innerHTML=roles.map((r,j)=>'<button class="'+(j===i?'selected':'')+'" style="--accent:'+r[2]+'" data-hero="'+j+'"><span>'+r[0]+'</span></button>').join('');
 $('desc').innerHTML='<h2>'+roles[i][0]+'</h2><p>'+roles[i][1]+'</p><small>'+roles[i][3]+'  ·  '+roles[i].slice(4,6).join('  ·  ')+'</small>'
}
choose(0);$('heroes').onclick=e=>{let b=e.target.closest('button');if(b)choose(+b.dataset.hero)};
const davet=/[#&]kod=(\d{6})\b/.exec(location.hash)?.[1]||'';let katilinca=davet;
$('connection').textContent=davet?'●  '+davet+' kodlu dünyaya katılacaksın':'✦  Arkadaşlarınla oyna: oyuna gir, Topluluk’u aç';
async function list(){
 $('saved').innerHTML='<small>KAYITLI KAHRAMANLAR</small>'+(saves.length?saves.map((a,j)=>'<button data-load="'+j+'">'+esc(a.name)+' · '+roles[a.c][0]+' · Sv. '+a.lv+'</button>').join(''):'<p>Bir kahraman seç, adını yaz ve Edincik’te yola çık.</p>')
}list().catch(e=>fail(e.message));
$('saved').onclick=e=>{if(e.target.dataset.load!=null)begin(saves[+e.target.dataset.load])};
$('enter').onsubmit=e=>{e.preventDefault();begin()};
const save=()=>{if(!p)return;if(p.id!==kimlik)return;try{saves=JSON.parse(localStorage.getItem(key)||'[]')}catch{} /* başka sekmenin kahramanı silinmesin */saves=[Ortak.sade(p),...saves.filter(a=>a.id!==p.id)];localStorage.setItem(key,JSON.stringify(saves))};
// Both scores are local recordings. Start on the player's first click, including file:// play.
const mix={music:Number(localStorage.getItem('b105music')??38),fx:Number(localStorage.getItem('b105fx')??65)};
let tracks=[],bus,wind,metal,combatUntil=0,blend=0,nextStep=0,lastLv,done,previousDeath=false;
function levels(){
 const silent=localStorage.getItem('b105sessiz')||document.hidden||Akademi.active;
 const m=silent?0:mix.music/100;
 tracks.forEach((track,i)=>track.volume=m*(i?blend:1-blend));
 if(bus)bus.gain.setTargetAtTime(silent?0:mix.fx/100,audio.currentTime,.02)
}
function initAudio(){
 if(tracks.length)return;
 tracks=['kiyi','cenk'].map(name=>{let a=new Audio('assets/'+name+'.mp3');a.loop=true;a.volume=0;a.play().catch(()=>{});return a});
 document.addEventListener('visibilitychange',levels);
 document.addEventListener('pointerdown',()=>{if(audio?.state==='suspended')audio.resume();for(const m of tracks)if(m.paused)m.play().catch(()=>{})});
 if(window.AudioContext){
  audio=new AudioContext();audio.resume().catch(()=>{});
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
   if(self&&f.foe)combatUntil=now+6800;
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
 return '<h3>Ses düzeyleri</h3>'+['music','fx'].map((k,i)=>'<label class="audioRow">'+(i?'Efektler':'Müzik')+'<input type="range" min="0" max="100" data-channel="'+k+'" value="'+mix[k]+'"><output>%'+mix[k]+'</output></label>').join('')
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
 p=old?Ortak.sade(old):Marmara.character('p'+Date.now(),$('name').value,choice);kimlik=p.id;G.connect(p);apply(G.view(p));save();
 $('start').hidden=true;$('hud').hidden=false;
 $('tools').innerHTML=Object.entries(names).map(([k,n])=>'<button data-menu="'+k+'">'+n+' <small>'+k.toUpperCase()+'</small></button>').join('');
 $('tools').onclick=e=>{document.body.classList.remove('menude');let b=e.target.closest('button');if(b)shortcut(b.dataset.menu)};
 $('menuAc').onclick=e=>{e.stopPropagation();document.body.classList.toggle('menude')};$('sohAc').onclick=()=>document.body.classList.toggle('sohbette');
 $('world').addEventListener('pointerdown',()=>document.body.classList.remove('menude','sohbette'));
 $('hot').innerHTML=['⚔','✦','✧','❈','✺','✚','◈','♞','✥'].map((s,j)=>'<button title="'+(['Saldırı',...roles[p.c].slice(4),'Can','Ruh','At','Etkileşim'][j])+'" style="--shade:'+(['#875526','#954229','#327494','#485ca2','#945ab0','#ba2c22','#2169c5','#835622','#476145'][j])+'" data-k="'+([' ',1,2,3,4,5,6,'b','f'][j])+'"><sup>'+(['␣',1,2,3,4,5,6,'B','F'][j])+'</sup>'+s+'<sub></sub></button>').join('');
 Dokun.bas($('hot'),b=>shortcut(b.dataset.k));
 $('talk').hidden=true;
 hud();notify(lands[p.zone][0]+(Dokun.ac?' • Menüden Görevler’i aç, hikâyeyi oku.':' • J ile hikâyeyi oku, O ile tuşları gör.'));
 setInterval(save,2400);if(katilinca){Ortak.katil(katilinca);katilinca='';history.replaceState(null,'',location.pathname+location.search)}
 requestAnimationFrame(frame)
 }catch(e){fail(e.message);console.error(e);started=false;$('play').textContent='Dünyaya gir'}
}
function apply(d){
 view=d;p=d.p;last=d.last;
 scene.sync(liveScene(d));
 const side=p.routes.reduce((sum,a)=>sum+a.runs+(a.stage===2?1:0),0);
 if(seenSide!==''&&side>seenSide){if(mode==='j'&&$('panel').open)close();announce('quest',lands[p.zone][0],p.logs.at(-1))}
 seenSide=side;
 events(d);
 let m=p.logs.at(-1);if(notice!==m){notice=m;notify(m)}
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
 degis(){$('talk').hidden=!on();document.body.classList.toggle('ortakta',on());if(OD.mod==='katil'&&G.active.has(p.id))G.leave(p);if($('panel').open&&(mode==='g'||mode==='r')&&document.activeElement?.id!=='kodYaz')refresh()}});
const adres=()=>location.origin+location.pathname+'#kod='+OD.pin;
function ortakBolum(){
 if(OD.mesgul)return '<div class="ortak"><h3>Ortak dünya</h3><p>Bağlanılıyor…</p></div>';
 if(OD.mod==='kur')return '<div class="ortak"><h3>Dünyan açık · '+OD.kisi+' kişi</h3><p>Arkadaşların Topluluk’ta bu kodu yazsın. Oyunu kapatırsan dünya da kapanır.</p><strong class="kod">'+OD.pin+'</strong>'+btn('Bağlantıyı kopyala',()=>navigator.clipboard.writeText(adres()).then(()=>notify('Bağlantı kopyalandı.'),()=>notify(adres())))+btn('Dünyayı kapat',()=>Ortak.ayril())+'</div>';
 if(OD.mod==='katil')return '<div class="ortak"><h3>'+OD.pin+' kodlu dünyadasın</h3><p>Kahramanın ve kazandıkların bu tarayıcıya kaydediliyor.</p>'+btn('Kendi dünyama dön',()=>Ortak.ayril())+'</div>';
 return '<div class="ortak"><h3>Arkadaşlarınla oyna</h3><p>Biriniz dünyayı açsın, diğerleri 6 haneli kodla katılsın. En çok 8 kişi. Herkes kendi kahramanıyla gelir.</p>'+btn('Dünyamı aç',()=>Ortak.kur())+'<form id="kodForm"><input id="kodYaz" inputmode="numeric" autocomplete="off" maxlength="7" placeholder="Dünya kodu" aria-label="Dünya kodu"><button>Katıl</button></form></div>'
}
$('content').addEventListener('submit',e=>{if(e.target.id!=='kodForm')return;e.preventDefault();const k=$('kodYaz').value;$('kodYaz').blur();Ortak.katil(k)});
function pick(id,x,z){
 if(tour){if(!id)tourG.act(tour,['go',x,z]);return}
 if(inMatch)return send('attack',id);
 if(!id)return send('go',x,z);
 if(id[0]==='n'){let j=+id[1];if(j<3)return open(['j','u','t'][j]);
 const a=people[j];if(Math.hypot(p.x-a[1],p.z-a[2])>4){send('go',a[1],a[2]);notify('Yaklaşınca F ile etkileş.')}else send('gather',j);return}
 if(id[0]==='d'){let a=view.zone.drops.find(a=>a.id===id);if(a&&dist(a,p)>5)return send('go',a.x,a.z);return send('pick')}
 if(id[0]==='p'&&p.duel!==id)return open('g');
 send('attack',id)
}
function interact(){
 if(view.zone.drops.some(a=>dist(a,p)<6))return send('pick');
 const n=people.map ((a,i)=>[Math.hypot(a[1]-p.x,a[2]-p.z),i]).sort((a,b)=>a[0]-b[0])[0];if(n[0]<4.4)return pick('n'+n[1]);notify('Bir ganimete, kişiye veya kaynağa yaklaş.')
}
function shortcut(k){
 if(p.visit&&['r','t','g','u'].includes(k))return notify('Önce M ile bölgene dön.');if(inMatch&&k!==' '&&!(k>0&&k<=4))return;if(k==='v')return academy('Seferler');
 if(Object.hasOwn(names,k))return open(k);if(k===' ')send('attack');if(k==='b')send('horse');if(k==='f')interact();if(k>0&&k<=4)send('skill',+k-1);if(k==='5'||k==='6')send('pot',+k-5)
}
onkeydown=e=>{
 if(tour){if(e.key==='Escape')$('back').click();else keys[e.key.toLowerCase()]=1;return}
 if(!p||$('panel').open||Akademi.active)return;
 if(e.target.tagName==='INPUT'){if(e.key==='Escape')e.target.blur();return}
 const k=e.code==='KeyI'?'i':e.key.toLowerCase();if(e.key==='Enter'&&on()){e.preventDefault();$('msg').focus();return}
 if(k===' ')e.preventDefault();if(k==='escape')send('walk',0,0);
 if(!e.repeat)shortcut(k);keys[k]=1
};
onkeyup=e=>{delete keys[e.key.toLowerCase()]};
onblur=()=>{keys={};if(p)send('walk',0,0)};addEventListener('pagehide',()=>{save();if(on())Ortak.ayril()});
$('talk').onsubmit=e=>{e.preventDefault();send('say',$('msg').value);$('msg').value='';$('msg').blur()};
let prev=0,uiTime=0;
function frame(t){
 if(Akademi.active){prev=t;requestAnimationFrame(frame);return}
 let dt=Math.min(.16,(t-prev)/1000);prev=t;let x=0,z=0;
 if(!$('panel').open&&document.activeElement.tagName!=='INPUT'){
 let a=(keys.d||keys.arrowright||0)-(keys.a||keys.arrowleft||0)||Dokun.x,b=(keys.s||keys.arrowdown||0)-(keys.w||keys.arrowup||0)||Dokun.z,s=Math.sin(scene.yaw),c=Math.cos(scene.yaw);x=Math.round((a*c+b*s)*100)/100;z=Math.round((b*c-a*s)*100)/100}
 if(move!==x+','+z){move=x+','+z;send('walk',x,z)}
 if(!konuk()){if(!on())G.tick(dt);apply(G.view(p,last));if(on())tazele()}
 mixFrame(dt);scene.draw(dt);if(t-uiTime>110){hud();uiTime=t}
 requestAnimationFrame(frame)
}
const meter=(v,m,c)=>'<div class="meter"><i style="background:'+c+';width:'+Math.min(100,v/m*100)+'%"></i><span>'+Math.ceil(v)+' / '+m+'</span></div>';
const put=(id,html)=>{let e=$(id);if(e._v!==html){e.innerHTML=html;e._v=html}};
function progress(){
 const i=p.zone,q=p.quests[i],l=lands[i];return p.visit?'Ziyaretçi • M ile dön':!p.taken[i]?'Görevi al • '+l[4]:q[3]?'Yankı kurtarıldı  ◆':l[2]+'  '+q[0]+'/5<br>Yankı Taşı  '+q[1]+'/1<br>'+l[3]+'  '+q[2]+'/1'
}
function hud(){
 if(inMatch){let a=view.match.seats.find(u=>u.id===p.id);document.querySelectorAll('#hot sub').forEach((e,j)=>{e.textContent=j>0&&j<=4?Math.ceil(a.spells[j-1])||'':''});return}
 const s=stats(p),l=lands[p.zone];
 put('player','<b>'+esc(p.name)+' · '+p.lv+'</b> <small style="float:right">'+p.gold+' altın</small>'+meter(p.hp,s.hp,'#b82e24')+meter(p.mp,s.mp,'#2374bb')+meter(p.lv===99?xp(99):p.xp,xp(p.lv),'#9d7520'));
 put('region',l[0]+'  ·  M');put('track','<small>◆  '+l[1]+'</small><p>'+progress()+'</p><small>Görevleri aç  [J]</small>');
 put('feed',[...p.logs.slice(-2),...view.chat.filter(sesli).slice(-3)].map(esc).join('<br>'));
 const e=view.zone.m.find(m=>m.id===p.target&&m.hp>0);
 put('target',p.respawn?'Köye dönüyorsun…':e?(e.t==='stone'?'Yankı Taşı':e.t==='guard'?'Muhafız':l[e.t==='boss'?3:2])+meter(e.hp,e.max,'#bd402a'):p.duel?'Düello başladı • Rakibine tıkla':p.buff?'Koruma • '+Math.ceil(p.buff)+' sn':'');
 let inv=p.invite;if(inv){let who=view.others.find(a=>a.id===inv.from);put('invite',esc(who?.name||'Oyuncu')+' • '+asks[inv.kind]+(inv.item?' '+item(inv.item)+' · '+inv.price+' altın':'')+' <button id="yes">Kabul</button> <button id="no">Reddet</button>');$('yes').onclick=()=>send('answer',true);$('no').onclick=()=>send('answer',false)}else put('invite','');
 if(performance.now()>timer)$('hint').textContent='';
 document.querySelectorAll('#hot sub').forEach((e,j)=>{e.textContent=[null,...p.cd.map((v,k)=>p.lv<[1,4,9,16][k]?'Sv.'+[1,4,9,16][k]:Math.ceil(v)||''),...p.pots,p.lv<25?'25':'',Math.ceil(p.gather)||''][j]||''});
 const r=$('radar').getContext('2d');r.fillStyle=['#485b38','#736348','#657347','#6b6743','#597650','#b59254','#947951','#334e36','#575248','#585873'][p.zone];r.fillRect(0,0,176,144);if(p.zone<5){r.fillStyle='#266584';r.fillRect(0,132,176,12)}
 function dot(x,z,c,w){r.fillStyle=c;r.beginPath();r.arc(88+x*1.52,116+z*1.55,w,0,Math.PI*2);r.fill()}
 A.spots.forEach(([x,z],j)=>dot(x,z,p.routes[p.zone].visited.includes(j)?'#5dffab':'#f1e2af',3.8));
 for(const a of people)dot(a[1],a[2],'#ffd363',2.7);
 for(const a of view.zone.m)if(a.hp>0)dot(a.x,a.z,a.t==='stone'?'#64faff':a.t==='boss'?'#ff47c5':'#ff7862',a.t==='mob'?2:4);
 for(const a of view.others)if(a.zone===p.zone)dot(a.x,a.z,'#7affe3',3);
 dot(p.x,p.z,'#171714',5);dot(p.x,p.z,'white',3.6)
}
$('track').onclick=()=>open('j');$('mapbox').onclick=()=>open('m');
function item(a){return lands[a.tier][0]+' '+(a.slot?'Zırhı':roles[p.c][3])+' +'+a.plus}
let handlers=[];
function btn(label,cb,disabled=false){let i=handlers.push(cb)-1;return '<button data-id="'+i+'" '+(disabled?'disabled':'')+'>'+label+'</button>'}
const row=(name,tail='')=>'<div class="row"><strong>'+name+'</strong>'+tail+'</div>';
$('content').onclick=e=>{if(e.target.dataset.id!=null)handlers[e.target.dataset.id]?.()};
function close(){ $('panel').close() }
function open(k){if(inMatch)return;if(p.visit&&['r','t','g','u'].includes(k))return notify('Önce M ile bölgene dön.');mode=k;keys={};refresh();$('panel').showModal();$('panel').scrollTop=0}
function refresh(){
 handlers=[];let k=mode,i=p.zone,q=p.quests[i],l=lands[i],r=roles[p.c],s=stats(p),h='',gold='<p>'+p.gold+' altın  ·  '+p.ore+' cevher</p>';
 $('heading').textContent=names[k];
 if(!p.test&&!p.feedback){
 if(k==='r')h=arenas();
 if(k==='l')h=practice();
 }$('panel').className=(p.test||p.feedback)?'testPane':['m','i','r','l','j'].includes(k)?'wide':'';
 if(p.test||p.feedback){$('content').innerHTML=questions(k)+'<p>'+esc(p.test?'':p.logs.at(-1)||'')+'</p>';$('panel').scrollTop=0;return}
 if(k==='c'){
 h='<h2>'+esc(p.name)+' · '+r[0]+' · Sv. '+p.lv+'</h2>'+gold+'<p>Saldırı '+s.atk+' • Savunma '+Math.round(s.def)+' • Kritik %'+Math.round(s.crit*100)+'</p><h3>Özellikler · '+p.points+' puan</h3>';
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
 if(k==='j'&&p.visit){h='<h3>Erdek Kış Meydanı</h3><p>Bu alanda gezebilir ve ışıklandırmayı değiştirebilirsin. Av bölgesi 40. seviyede açılır.</p>'+btn('Bölgeme dön',()=>{send('travel',p.back);close()})}else if(k==='j'){
 h='<h3>'+l[0]+' · '+l[4]+'</h3><p>'+l[5]+'</p>'+progress()+'<p></p>';
 if(!p.taken[i])h+=btn('Görevi al',()=>send('takeQuest'))+'<p>Görevi aldığında av sayacı başlar. Ana ödül '+A.prize(p)+' TP.</p>';
 else if(!q[3]){
 for(let [t,name] of [['mob',l[2]],['stone','Yankı Taşı'],['boss',l[3]]])h+=btn('Bul • '+name,()=>{let m=view.zone.m.filter(a=>a.t===t&&a.hp>0).sort((a,b)=>dist(p,a)-dist(p,b))[0];close();if(m)send('attack',m.id);else notify('Yeniden doğmasını bekle.')});
 h+=row('Ödül · '+(350*(i+1))+' altın, 8 cevher ve '+A.prize(p)+' TP',btn('Yankıyı kurtar',()=>send('turn'),q[0]<5||!q[1]||!q[2]));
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
 if(!on())h+='<p>Grup, takas, lonca, düello, pazar ve evlilik ortak dünyada açılır.</p>';
 else{
 h+=p.party?btn('Gruptan ayrıl',()=>send('un','party')):'';
 h+=p.guild?btn(esc(p.guild)+' • Loncadan ayrıl',()=>send('un','guild')):btn('Lonca kur',()=>{let n=prompt('Lonca adı');if(n)send('guild',n)},p.lv<10);
 if(p.spouse)h+=btn('Eşime git',()=>{send('spouse');close()});
 h+='<p>Dünyadaki oyuncular • '+(view.others.length+1)+'</p>';
 view.others.forEach(a=>{let buttons='';if(p.friends.includes(a.id))buttons+=btn('Özel mesaj',()=>{let m=prompt('Mesajın');if(m)send('letter',a.id,m)});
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
 h+='<h3>Dokunmatik</h3><p>Solda yürüme çubuğu, sağda saldırı ve beceriler. Parmağını sürükleyince kamera döner, iki parmakla yakınlaşırsın. Yere ya da düşmana dokunman da yeter.</p>'+[['oto','Otomatik'],['acik','Açık'],['kapali','Kapalı']].map(([k,t])=>btn((Dokun.ayar===k?'◆ ':'')+t,()=>{Dokun.sec(k);refresh()})).join('')+(document.fullscreenEnabled?btn('Tam ekran',()=>Dokun.tam()):'')+'<p>R arena, L Akademi, V seferler. Haritadaki açık renkli üç işaret taşına J ile rota oluşturabilirsin.</p><h3>Görüntü</h3>'+['Ekonomik','Dengeli','Yüksek'].map((n,i)=>btn((scene.quality===i?'◆ ':'')+n,()=>{scene.setQuality(i);refresh()})).join('')+btn('Gün / gece',()=>scene.night());
 h+=sliders()+btn(localStorage.getItem('b105sessiz')?'Sesi aç':'Sesi kapat',()=>{if(localStorage.getItem('b105sessiz'))localStorage.removeItem('b105sessiz');else localStorage.setItem('b105sessiz','1');levels();refresh()})+btn('Kamerayı sıfırla',()=>{scene.reset();close()})+btn('Kaydet ve çık',async()=>{save();if(on())Ortak.ayril();setTimeout(()=>location.reload(),350)})
 }
 const el=$('content');el.innerHTML=h+'<p id="recent"></p>';document.getElementById('recent').textContent=p.logs.at(-1)||'';if(mode==='g'||mode==='r')$('panel').dataset.roster=kadro();
}
})();
