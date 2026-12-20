(function(root,factory){const a=factory();if(typeof module==='object'&&module.exports)module.exports=a;if(root)root.SPKCLASSOPATUI=a;})(typeof window!=='undefined'?window:null,function(){
 'use strict';
 function create({app,esc,store,route,C}){
  const key='classopat-v1',saved=store.get(key,null);
  let data=saved?.boards?.length?saved:{boards:C.defaults.map(n=>C.board(n)),active:null};
  if(!data.active)data.active=data.boards[0].id;
  for(const x of data.boards){x.teams||=[];x.seats||=[];x.seatCols||=4;x.goal||=50;}
  let familyList=[],familyMessages=[],familyUid='';
  let tab='class',picked='',groupList=null,timer={left:60,end:0},audio=null,stream=null,raf=0,ctx=null,musicUrl=null,msg='',rev=new Map();
  const save=()=>store.set(key,data),b=()=>data.boards.find(x=>x.id===data.active)||data.boards[0];
  let feedbackTimer=0,feedbackAudio=null;
  function pointFeedback(name,amount){
   if(!amount)return;
   const positive=amount>0;
   let toast=document.getElementById('co-feedback');
   if(!toast){toast=document.createElement('div');toast.id='co-feedback';toast.setAttribute('role','status');toast.setAttribute('aria-live','polite');document.body.appendChild(toast);}
   toast.className='co-feedback '+(positive?'positive':'negative');
   toast.textContent=(positive?'✦ ':'− ')+name+' · '+(positive?'+':'')+amount+' puan';
   clearTimeout(feedbackTimer);feedbackTimer=setTimeout(()=>toast.remove(),2200);
   if(!store.get('co-point-sound',true))return;
   try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;feedbackAudio||=new AC();const c=feedbackAudio;if(c.state==='suspended')c.resume().catch(()=>{});
    const notes=positive?[523.25,659.25,783.99]:[392,293.66];
    notes.forEach((hz,i)=>{const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+i*.085;o.type='sine';o.frequency.value=hz;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.10,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+.17);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.18);});
   }catch(e){}
  }
  function awardPoint(x,id,amount,reason){const ok=C.award(x,id,amount,reason);if(ok&&reason!=='Sınıf puanı'&&reason!=='Sıfırlama')pointFeedback(x.students.find(s=>s.id===id)?.name||'Öğrenci',amount);return ok;}

  const cloud=()=>window.SPKCLASSOPATCLOUD;
  const button=(label,action,extra='',cls='alt')=>'<button type="button" class="btn sm '+cls+'" data-co="'+action+'" '+extra+'>'+label+'</button>';
  const tabs=[['class','👥 Sınıf'],['attendance','📋 Yoklama'],['random','🎲 Rastgele'],['groups','🧩 Gruplar'],['teams','🏆 Takımlar'],['seats','🪑 Oturma düzeni'],['timer','⏱️ Zamanlayıcı'],['noise','🎙️ Ses seviyesi'],['board','📌 Tahta'],['music','🎵 Müzik'],['reports','📊 Raporlar'],['story','📰 Sınıf hikâyesi'],['family','👪 Aileler'],['settings','⚙️ Ayarlar']];
  const field=(id,label,ph='',type='text')=>'<label>'+label+' <input class="namein" id="'+id+'" type="'+type+'" placeholder="'+esc(ph)+'" maxlength="100"></label>';
  const icon=s=>window.SPKAVATAR?SPKAVATAR.html(s.avatar,s.name,48):'';
  const notice=()=>msg?'<p role="status" class="muted">'+esc(msg)+'</p>':'';
  function classView(){const x=b(),sel=x.students.find(s=>s.id===picked);
   return '<div class="qcard"><b>Sınıf hedefi</b> · '+x.students.reduce((n,s)=>n+Math.max(0,s.points),0)+' / '+x.goal+'<div class="bar"><i style="width:'+Math.min(100,x.students.reduce((n,s)=>n+Math.max(0,s.points),0)/x.goal*100)+'%"></i></div></div><div class="row"><h2>Öğrenciler · '+x.students.length+'</h2>'+button('Son puanı geri al','undo')+'</div>'+
    '<form id="co-add" class="row">'+field('co-name','Öğrenci adı','Ad veya takma ad')+'<button class="btn sm">Ekle</button></form>'+
    '<div class="row sec"><b>Bireysel puanlar</b>'+x.skills.map(([n,v],i)=>button(esc(n)+' '+(v>0?'+':'')+v,'skill','data-i="'+i+'"')).join('')+'</div>'+
    '<p class="muted">'+(sel?'Seçili öğrenci · '+esc(sel.name):'Puan vermek için bir öğrenci kartı seç.')+'</p>'+
    '<div class="grid">'+x.students.map(s=>'<div class="card" style="border:2px solid '+(s.id===picked?'var(--blue)':'var(--line)')+'"><div class="row">'+icon(s)+'<b>'+esc(s.name)+'</b><span class="chip">'+s.points+' puan</span></div><div class="row sec">'+
     button(s.id===picked?'Seçili':'Seç','pick','data-id="'+esc(s.id)+'"')+button('+1','plus','data-id="'+esc(s.id)+'"')+button('−1','minus','data-id="'+esc(s.id)+'"')+
     button('Sil','remove','data-id="'+esc(s.id)+'"')+'</div><div class="row">'+x.skills.map(([n,v],i)=>button(esc(n)+' '+(v>0?'+':'')+v,'award-skill','data-id="'+esc(s.id)+'" data-i="'+i+'"')).join('')+'</div></div>').join('')+'</div>'+
    (sel?'<form id="co-points" class="row">'+field('co-amount','Puan değişimi (+/−)','2','number')+field('co-reason','Neden','Katılım')+'<button class="btn sm">Uygula</button></form>':'')+
    '<div class="row sec">'+button('Sınıfa +1','allplus')+button('Sınıfa −1','allminus')+'</div>'+
    (cloud()?'<div class="row sec">'+button('Okul sınıfını yükle','load')+button('Okula kaydet','push')+button('Onaylı öğrencileri getir','import')+'</div>':'');
  }
  function attendance(){const x=b(),day=C.today();return '<h2>Yoklama · '+day+'</h2>'+button('Herkes burada','presentall')+
   x.students.map(s=>'<div class="row sec"><b>'+esc(s.name)+'</b>'+['present','late','absent'].map((v,i)=>button(['Geldi','Geç','Yok'][i],'att','data-id="'+esc(s.id)+'" data-v="'+v+'"',x.attendance[day]?.[s.id]===v?'':'alt')).join('')+'</div>').join('');}
  function randomView(){const x=b(),s=x.students.find(t=>t.id===picked);return '<h2>Rastgele öğrenci</h2><p class="muted">Yok öğrenciler ve bu turda seçilenler atlanır.</p>'+
   '<div class="qcard" style="text-align:center;font-size:2rem">'+(s?esc(s.name):'🎲')+'</div><div class="row sec">'+button('Öğrenci seç','draw','','')+button('Çekilişi sıfırla','drawreset')+'</div>';}
  function groupView(){const x=b();return '<h2>Grup oluşturucu</h2><label>Grup büyüklüğü <select id="co-size">'+[2,3,4,5,6,7,8,9,10,12].map(n=>'<option '+(n===3?'selected':'')+'>'+n+'</option>').join('')+'</select></label> '+
   button('Grupları oluştur','groups','','')+'<div class="grid sec">'+(groupList||[]).map((g,i)=>'<div class="card"><h3>Grup '+(i+1)+'</h3>'+g.map(s=>esc(s.name)).join('<br>')+'</div>').join('')+'</div>'+
   '<details class="sec"><summary>Ayrı tutulacak öğrenciler</summary><form id="co-avoid" class="row">'+[1,2].map(n=>'<select id="co-av'+n+'">'+x.students.map(s=>'<option value="'+esc(s.id)+'">'+esc(s.name)+'</option>').join('')+'</select>').join('')+'<button class="btn sm">Kural ekle</button></form>'+
    x.avoid.map((p,i)=>'<p>'+esc(p.map(id=>x.students.find(s=>s.id===id)?.name||'?').join(' / '))+' '+button('Kaldır','unavoid','data-i="'+i+'"')+'</p>').join('')+'</details>';}
  function teamsView(){const x=b();return '<h2>Sınıf takımları</h2><form id="co-teamform" style="display:grid;gap:8px">'+field('co-teamname','Takım adı')+
   '<div class="row">'+x.students.map(s=>'<label><input type="checkbox" name="co-team-member" value="'+esc(s.id)+'"> '+esc(s.name)+'</label>').join('')+'</div><button class="btn sm">Takım oluştur</button></form>'+
   '<div class="grid sec">'+x.teams.map((t,i)=>'<div class="card"><h3>'+esc(t.name)+'</h3><p>'+t.members.map(id=>esc(x.students.find(s=>s.id===id)?.name||'')).filter(Boolean).join(' · ')+'</p><b>'+t.points+' puan</b><div class="row">'+
   button('+1 takım','teamplus','data-i="'+i+'"')+button('−1 takım','teamminus','data-i="'+i+'"')+button('Sil','teamdel','data-i="'+i+'"')+'</div></div>').join('')+'</div>';}
  function seatsView(){const x=b(),ids=[...new Set([...x.seats,...x.students.map(s=>s.id)])].filter(id=>x.students.some(s=>s.id===id));
   return '<h2>Oturma düzeni</h2><label>Sütun <select id="co-cols">'+[2,3,4,5,6].map(n=>'<option '+(x.seatCols===n?'selected':'')+'>'+n+'</option>').join('')+'</select></label>'+
   '<div class="qcard sec" style="text-align:center">TAHTA</div><div style="display:grid;grid-template-columns:repeat('+x.seatCols+',minmax(0,1fr));gap:8px">'+ids.map((id,i)=>'<div class="card">'+esc(x.students.find(s=>s.id===id).name)+'<div class="row">'+button('←','seatmove','data-i="'+i+'" data-d="-1"')+button('→','seatmove','data-i="'+i+'" data-d="1"')+'</div></div>').join('')+'</div>';}
  function timerView(){return '<h2>Görsel zamanlayıcı</h2><div class="qcard" style="text-align:center"><div id="co-clock" style="font-size:clamp(3rem,12vw,8rem);font-weight:800">'+clock(timer.left)+'</div><div class="bar"><i id="co-progress" style="width:100%"></i></div></div>'+
   '<div class="row sec">'+[15,30,60,180,300,600].map(n=>button(n<60?n+' sn':n/60+' dk','time','data-n="'+n+'"')).join('')+'</div><div class="row">'+button('Başlat','timerstart','','')+button('Duraklat','timerpause')+button('+10 sn','timeradd')+button('Sıfırla','timerreset')+'</div>';}
  function clock(n){n=Math.max(0,Math.ceil(n));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0');}
  function noiseView(){return '<h2>Ses seviyesi</h2><p class="muted">Mikrofon yalnızca anlık ses düzeyini ölçer. Ses kaydedilmez veya gönderilmez.</p><div class="qcard"><div class="bar" style="height:30px"><i id="co-noisebar" style="width:0%;background:var(--ok)"></i></div><p id="co-noiseval">Kapalı</p></div>'+
   '<div class="row">'+button('Mikrofonu aç','mic','','')+button('Durdur','micstop')+'</div><label>Hassasiyet <input id="co-sensitivity" type="range" min="1" max="10" value="5"></label>';}
  function stopMic(){cancelAnimationFrame(raf);stream?.getTracks().forEach(t=>t.stop());stream=null;if(ctx){ctx.close().catch(()=>{});ctx=null;}}
  async function mic(){stopMic();try{if(!navigator.mediaDevices?.getUserMedia)throw Error('Mikrofon için HTTPS gerekir.');stream=await navigator.mediaDevices.getUserMedia({audio:true});ctx=new AudioContext();const analyser=ctx.createAnalyser();analyser.fftSize=256;ctx.createMediaStreamSource(stream).connect(analyser);const buf=new Uint8Array(analyser.fftSize);
    const tick=()=>{if(!stream)return;analyser.getByteTimeDomainData(buf);const rms=Math.sqrt(buf.reduce((a,v)=>a+(v-128)**2,0)/buf.length),n=Math.min(100,Math.round(rms*(+document.getElementById('co-sensitivity')?.value||5)*1.5)),bar=document.getElementById('co-noisebar'),val=document.getElementById('co-noiseval');if(bar){bar.style.width=n+'%';bar.style.background=n>75?'var(--bad)':n>45?'var(--sun)':'var(--ok)';}if(val)val.textContent=n+'%';raf=requestAnimationFrame(tick);};tick();
   }catch(e){stopMic();msg='Mikrofon açılamadı: '+e.message;refresh();}}
  function boardView(){const x=b();return '<h2>Günlük sınıf tahtası</h2><form id="co-boardform" style="display:grid;gap:10px"><label>Bugün<textarea id="co-today" rows="3">'+esc(x.todayText)+'</textarea></label>'+
   '<label>Yönergeler, her satıra bir tane<textarea id="co-directions" rows="4">'+esc(x.directions.join('\n'))+'</textarea></label>'+
   '<label>Think–Pair–Share sorusu<textarea id="co-prompt" rows="2">'+esc(x.prompt)+'</textarea></label><button class="btn sm">Kaydet</button></form>'+
   '<div class="qcard sec"><h2>Today</h2><p style="white-space:pre-wrap">'+esc(x.todayText||'—')+'</p><h3>Directions</h3><ol>'+x.directions.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol>'+
   '<h3>Think · Pair · Share</h3><p>'+esc(x.prompt||'—')+'</p><div class="row">'+['Think','Pair','Share'].map(t=>button(t+' · 60 sn','time','data-n="60"')).join('')+'</div></div>';}
  function musicView(){return '<h2>Sınıf müziği</h2><p class="muted">Kendi ses dosyanı seç. Dosya cihazında kalır.</p><input type="file" id="co-music" accept="audio/*"><p><audio id="co-audio" controls></audio></p>';}
  function reports(){const x=b();return '<h2>Puan ve yoklama raporu</h2><div class="row">'+button('CSV indir','csv')+button('Puanları sıfırla','resetpoints')+'</div>'+
   x.students.map(s=>'<p>'+esc(s.name)+' · '+s.points+' puan</p>').join('')+'<h3>İşlem geçmişi</h3>'+x.history.slice(0,50).map(h=>'<p>'+esc(x.students.find(s=>s.id===h.sid)?.name||'Öğrenci')+' · '+(h.amount>0?'+':'')+h.amount+' · '+esc(h.reason)+' · '+esc(h.at.slice(0,10))+'</p>').join('');}
  function story(){const x=b();return '<h2>Sınıf hikâyesi</h2><p class="muted">Okul hesabına kaydedilen hikâyeler öğretmen yönetiminde tutulur.</p><form id="co-post"><textarea id="co-posttext" required rows="4" maxlength="1500" placeholder="Sınıf duyurusu yaz"></textarea><button class="btn sm">Ekle</button></form>'+
   x.posts.map(p=>'<div class="qcard sec"><small>'+esc(p.at.slice(0,10))+'</small><p style="white-space:pre-wrap">'+esc(p.text)+'</p>'+(cloud()?button(p.published?'Yayından kaldır':'Sınıfa yayınla',p.published?'unpublish':'publish','data-id="'+esc(p.id)+'"'):'')+button('Sil','delpost','data-id="'+esc(p.id)+'"')+'</div>').join('');}
  function familyView(){const x=b(),f=familyList.find(v=>v.uid===familyUid);
   return '<h2>Aile hesapları ve mesajlar</h2><p class="muted">Öğretmen hesabıyla okul sınıfına bağlı öğrenciler için aile hesabı oluştur. Aileler yalnızca kendi çocuklarının paylaşılan raporunu ve sınıf hikâyesini görür.</p>'+
    (cloud()?'<form id="co-familycreate" style="display:grid;gap:8px;max-width:500px"><label>Öğrenci <select id="co-fstudent">'+x.students.map(s=>'<option value="'+esc(s.id)+'">'+esc(s.name)+'</option>').join('')+'</select></label>'+
    field('co-femail','Aile e-postası','','email')+'<label>Geçici parola <input id="co-fpass" class="namein" type="password" minlength="8" autocomplete="new-password" required></label><button class="btn sm">Aile hesabı oluştur</button></form>'+
    '<div class="row sec">'+button('Aileleri yükle','families','','')+'</div>'+
    '<div class="row">'+familyList.map(v=>button(esc(v.studentName),'familyselect','data-id="'+esc(v.uid)+'"',v.uid===familyUid?'':'alt')).join('')+'</div>'+
    (f?'<h3>'+esc(f.studentName)+'</h3><div class="row">'+button('Çocuk raporunu paylaş','familyreport','','')+'</div>'+
     familyMessages.map(m=>'<p><b>'+(m.teacher?'Öğretmen':'Aile')+'</b> · '+esc(m.text)+'</p>').join('')+
     '<form id="co-familymsg" class="row">'+field('co-ftext','Mesaj')+'<button class="btn sm">Gönder</button></form>':''):'<p>Öğretmen hesabıyla giriş yaparak okul özelliklerini aç.</p>');}
  async function schoolId(x){const id=x.cloudId||cloud()?.find(x.name)?.id;if(!id)throw Error('Önce okul sınıfını bağla.');return id;}
  function settings(){const x=b();return '<label><input type="checkbox" id="co-sound" '+(store.get('co-point-sound',true)?'checked':'')+'> Puan ses efektleri</label>'+'<form id="co-goal" class="row">'+field('co-goalval','Sınıf hedefi',String(x.goal),'number')+'<button class="btn sm">Hedefi kaydet</button></form><h2>Özel beceriler</h2><form id="co-skillform" class="row">'+field('co-skillname','Beceri adı')+field('co-skillvalue','Puan (+/−)','1','number')+'<button class="btn sm">Ekle</button></form>'+
   x.skills.map(([n,v],i)=>'<form id="co-editskill-'+i+'" data-skill-index="'+i+'" class="row"><label>Beceri <input class="namein" name="skillname" value="'+esc(n)+'" maxlength="80"></label><label>Puan <input class="namein" name="skillvalue" type="number" value="'+v+'" min="-100" max="100"></label><button class="btn sm">Kaydet</button>'+button('Sil','delskill','data-i="'+i+'"')+'</form>').join('')+
   '<h2>Yeni sınıf</h2><form id="co-new" class="row">'+field('co-newname','Sınıf adı','12/A')+'<button class="btn sm">Bu cihaza ekle</button></form>'+
   (cloud()?'<form id="co-school" class="row">'+field('co-schoolname','Okul sınıfı adı','12/A')+'<button class="btn sm">Okul sınıfı oluştur</button></form>':'');}
  const views={class:classView,attendance,random:randomView,groups:groupView,teams:teamsView,seats:seatsView,timer:timerView,noise:noiseView,board:boardView,music:musicView,reports,story,family:familyView,settings};
  function render(){const x=b();return '<a class="crumb" href="#teacher">‹ Teacher</a><h1>Classopat</h1><p class="muted">Sınıf yönetimi · puanlar, yoklama ve akıllı tahta araçları</p>'+
   '<div class="qcard"><label>Sınıf <select id="co-class">'+data.boards.map(c=>'<option value="'+esc(c.id)+'" '+(c.id===x.id?'selected':'')+'>'+esc(c.name)+'</option>').join('')+'</select></label> '+button('Sınıf ekle','settings')+'</div>'+
   '<div class="row sec">'+tabs.map(([id,label])=>button(label,'tab','data-tab="'+id+'"',id===tab?'':'alt')).join('')+'</div>'+notice()+'<section class="sec">'+views[tab]()+'</section>';}
  function refresh(){const el=document.getElementById('co-body');if(el)el.innerHTML=render();}
  function routeCo(){if(location.hash!=='#classopat'){stopMic();if(audio){audio.pause();audio=null;}if(musicUrl){URL.revokeObjectURL(musicUrl);musicUrl=null;}return false;}
   app.innerHTML='<div id="co-body">'+render()+'</div>';return true;}
  function changed(){save();refresh();}
  function addClass(name,cloudId){const x=C.board(name);x.cloudId=cloudId||null;data.boards.push(x);data.active=x.id;picked='';tab='class';msg='Sınıf eklendi.';changed();}
  document.addEventListener('change',e=>{const t=e.target;if(t.id==='co-class'){data.active=t.value;picked='';groupList=null;familyList=[];familyUid='';familyMessages=[];msg='';changed();}
   if(t.id==='co-sound'){store.set('co-point-sound',t.checked);return;}
   if(t.id==='co-cols'){b().seatCols=+t.value;changed();}
   if(t.id==='co-music'&&t.files[0]){if(musicUrl)URL.revokeObjectURL(musicUrl);musicUrl=URL.createObjectURL(t.files[0]);audio=document.getElementById('co-audio');audio.src=musicUrl;audio.play().catch(()=>{});}});
  document.addEventListener('click',async e=>{
   const el=e.target.closest?.('[data-co]');if(!el)return;const d=el.dataset,x=b();msg='';
   if(d.co==='tab'||d.co==='settings'){if(tab==='noise')stopMic();tab=d.tab||'settings';refresh();return;}
   if(d.co==='families'||d.co==='familyselect'||d.co==='familyreport'){
    try{const cls=await schoolId(x);
     if(d.co==='families'){familyList=await cloud().families(cls);familyUid='';familyMessages=[];}
     if(d.co==='familyselect'){familyUid=d.id;familyMessages=await cloud().familyMessages(d.id);}
     if(d.co==='familyreport'){const f=familyList.find(v=>v.uid===familyUid),s=x.students.find(v=>v.id===f?.studentId||v.uid&&v.uid===f?.studentId);
      if(!s)throw Error('Öğrenci bu panoda bulunamadı.');await cloud().familyReport(f.uid,s,x.attendance[C.today()]?.[s.id]);msg='Çocuk raporu paylaşıldı.';}
    }catch(err){msg=err.message;}
   }
   if(d.co==='teamplus'||d.co==='teamminus'){const team=x.teams[+d.i],v=d.co==='teamplus'?1:-1;if(team){team.points+=v;pointFeedback(team.name||'Takım',v);}}
   if(d.co==='teamdel'&&confirm('Takım silinsin mi?'))x.teams.splice(+d.i,1);
   if(d.co==='seatmove'){x.seats=[...new Set([...x.seats,...x.students.map(s=>s.id)])].filter(id=>x.students.some(s=>s.id===id));const i=+d.i,j=i+(+d.d);if(j>=0&&j<x.seats.length)[x.seats[i],x.seats[j]]=[x.seats[j],x.seats[i]];}
   if(d.co==='pick')picked=d.id;
   if(d.co==='plus'||d.co==='minus'){picked=d.id;awardPoint(x,d.id,d.co==='plus'?1:-1,'Quick point');}
   if(d.co==='award-skill'){const skill=x.skills[+d.i];if(skill){picked=d.id;awardPoint(x,d.id,skill[1],skill[0]);}}
   if(d.co==='skill'){if(!x.students.some(s=>s.id===picked))msg='Önce bir öğrenci seç.';else if(x.skills[+d.i]){const [n,v]=x.skills[+d.i];awardPoint(x,picked,v,n);}}
   if(d.co==='undo'){const h=x.history[0];if(!C.undo(x))msg='Geri alınacak işlem yok.';else if(h)pointFeedback(x.students.find(s=>s.id===h.sid)?.name||'Öğrenci',-h.amount);}
   if(d.co==='remove'&&confirm('Öğrenci bu sınıf panosundan silinsin mi?')){x.students=x.students.filter(s=>s.id!==d.id);x.drawn=x.drawn.filter(i=>i!==d.id);x.avoid=x.avoid.filter(p=>!p.includes(d.id));x.history=x.history.filter(h=>h.sid!==d.id);Object.values(x.attendance).forEach(a=>delete a[d.id]);if(picked===d.id)picked='';}
   if(d.co==='allplus'||d.co==='allminus'){x.students.forEach(s=>awardPoint(x,s.id,d.co==='allplus'?1:-1,'Sınıf puanı'));if(x.students.length)pointFeedback('Tüm sınıf',d.co==='allplus'?1:-1);}
   if(d.co==='att'){const day=C.today();(x.attendance[day]||={})[d.id]=d.v;}
   if(d.co==='presentall'){const day=C.today();x.attendance[day]={};x.students.forEach(s=>x.attendance[day][s.id]='present');}
   if(d.co==='draw'){const s=C.draw(x);picked=s?.id||'';if(!s)msg='Seçilebilecek öğrenci yok.';}
   if(d.co==='drawreset'){x.drawn=[];picked='';}
   if(d.co==='groups'){groupList=C.groups(x,+document.getElementById('co-size').value);if(!groupList)msg='Ayrı tutma kurallarıyla gruplar oluşturulamadı.';}
   if(d.co==='unavoid')x.avoid.splice(+d.i,1);
   if(d.co==='time'){timer.left=+d.n;timer.end=0;tab='timer';}
   if(d.co==='timerstart')timer.end=Date.now()+timer.left*1000;
   if(d.co==='timerpause'){if(timer.end)timer.left=Math.max(0,(timer.end-Date.now())/1000);timer.end=0;}
   if(d.co==='timeradd'){timer.left+=10;if(timer.end)timer.end+=10000;}
   if(d.co==='timerreset'){timer.end=0;timer.left=60;}
   if(d.co==='mic'){await mic();return;}if(d.co==='micstop')stopMic();
   if(d.co==='resetpoints'&&confirm('Tüm öğrenci puanları sıfırlansın mı?')){x.students.forEach(s=>{if(s.points)awardPoint(x,s.id,-Math.max(-100,Math.min(100,s.points)),'Sıfırlama');});if(x.students.some(s=>s.points))msg='100 üzerindeki puanları sıfırlamak için işlemi tekrarla.';}
   if(d.co==='publish'||d.co==='unpublish'){
    try{const cls=x.cloudId||cloud()?.find(x.name)?.id,post=x.posts.find(p=>p.id===d.id);if(!cls||!post)throw Error('Önce okul sınıfını bağla.');
     if(d.co==='publish'){await cloud().publish(cls,post);post.published=true;}else{await cloud().unpublish(cls,post.id);post.published=false;}msg='Sınıf hikâyesi güncellendi.';
    }catch(err){msg=err.message;}
   }
   if(d.co==='delpost')x.posts=x.posts.filter(p=>p.id!==d.id);
   if(d.co==='delskill')x.skills.splice(+d.i,1);
   if(d.co==='csv'){const url=URL.createObjectURL(new Blob(['\ufeff'+C.report(x)],{type:'text/csv;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download='classopat-'+C.today()+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
   if(['load','push','import'].includes(d.co)){
    try{const api=cloud();if(!api)throw Error('Öğretmen hesabıyla giriş yap.');const cls=x.cloudId||api.find(x.name)?.id;if(!cls)throw Error('Bu sınıf okul hesabına bağlı değil.');x.cloudId=cls;
     if(d.co==='load'){if(!confirm('Bu cihazdaki sınıf verileri okul kaydıyla değiştirilsin mi?'))return;const r=await api.getBoard(cls);if(r.board){const keep=x.id;Object.assign(x,r.board,{id:keep,cloudId:cls});}rev.set(cls,r.rev);msg='Okul kaydı yüklendi.';}
     if(d.co==='push'){if(!rev.has(cls))throw Error('Önce okul kaydını yükle.');const next=await api.putBoard(cls,x,rev.get(cls));rev.set(cls,next);msg='Okula kaydedildi.';}
     if(d.co==='import'){const roster=await api.roster(cls);for(const s of roster){if(!x.students.some(t=>t.uid===s.uid)){const n=C.student(s.name,s.uid);n.avatar=s.avatar||'';x.students.push(n);}}msg='Onaylı öğrenciler eklendi.';}
    }catch(err){msg=err.message||String(err);}
   }
   changed();
  });
  document.addEventListener('submit',async e=>{
   const f=e.target;if(!f.id?.startsWith('co-'))return;e.preventDefault();const x=b();msg='';
   const val=id=>document.getElementById(id)?.value||'';
   if(f.id==='co-familycreate'){try{const cls=await schoolId(x),student=x.students.find(s=>s.id===val('co-fstudent'));if(!student)throw Error('Öğrenci seç.');
    await cloud().createFamily(cls,student,val('co-femail'),val('co-fpass'));familyList=await cloud().families(cls);msg='Aile hesabı oluşturuldu. Parolayı aileyle güvenli biçimde paylaş.';
   }catch(err){msg=err.code||err.message;}}
   if(f.id==='co-familymsg'){try{if(!familyUid)throw Error('Aile seç.');await cloud().familyMessage(familyUid,val('co-ftext'));familyMessages=await cloud().familyMessages(familyUid);msg='Mesaj gönderildi.';}catch(err){msg=err.message;}}
   if(f.id==='co-teamform'){const name=C.clean(val('co-teamname')),members=[...f.querySelectorAll('[name=co-team-member]:checked')].map(t=>t.value);
    if(name&&members.length)x.teams.push({name,members,points:0});else msg='Takım adı ve en az bir öğrenci seç.';}
   if(f.id==='co-add'){const n=C.clean(val('co-name'));if(n&&!x.students.some(s=>s.name.toLowerCase()===n.toLowerCase()))x.students.push(C.student(n));else msg='Farklı bir öğrenci adı gir.';}
   if(f.id==='co-points'){if(!awardPoint(x,picked,+val('co-amount'),val('co-reason')||'Özel puan'))msg='−100 ile 100 arasında sıfırdan farklı tam sayı gir.';}
   if(f.id==='co-new'){const n=C.clean(val('co-newname'));if(n&&!data.boards.some(z=>z.name.toLowerCase()===n.toLowerCase())){addClass(n);return;}msg='Farklı bir sınıf adı gir.';}
   if(f.id==='co-school'){try{const n=C.clean(val('co-schoolname'));if(!n)throw Error('Sınıf adı gerekli.');const r=await cloud().createClass(n);addClass(n,r.id);msg='Sınıf kodu · '+r.code;}catch(err){msg=err.message;}}
   if(f.id==='co-goal'){const n=+val('co-goalval');if(Number.isInteger(n)&&n>0&&n<=100000)x.goal=n;else msg='Geçerli hedef gir.';}
   if(f.id.startsWith('co-editskill-')){const n=C.clean(f.elements.skillname.value),v=Number(f.elements.skillvalue.value),i=Number(f.dataset.skillIndex);if(x.skills[i]&&n&&Number.isInteger(v)&&v&&Math.abs(v)<=100)x.skills[i]=[n,v];else msg='Geçerli beceri adı ve puan gir.';}
   if(f.id==='co-skillform'){const n=C.clean(val('co-skillname')),v=+val('co-skillvalue');if(n&&Number.isInteger(v)&&v&&Math.abs(v)<=100)x.skills.push([n,v]);else msg='Geçerli beceri adı ve puan gir.';}
   if(f.id==='co-avoid'){const a=val('co-av1'),c=val('co-av2');if(a&&c&&a!==c)x.avoid.push([a,c]);else msg='İki farklı öğrenci seç.';}
   if(f.id==='co-boardform'){x.todayText=val('co-today').slice(0,2000);x.directions=val('co-directions').split('\n').map(t=>C.clean(t,200)).filter(Boolean).slice(0,30);x.prompt=val('co-prompt').slice(0,500);}
   if(f.id==='co-post'){const text=C.clean(val('co-posttext'),1500);if(text)x.posts.unshift({id:C.id(),text,at:new Date().toISOString()});}
   changed();
  });
  setInterval(()=>{if(!timer.end)return;timer.left=Math.max(0,(timer.end-Date.now())/1000);if(!timer.left)timer.end=0;const c=document.getElementById('co-clock');if(c)c.textContent=clock(timer.left);},200);
  return {route:routeCo};
 }
 return {create};
});
