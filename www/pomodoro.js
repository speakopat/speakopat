/* Pomodoro (#pomodoro): süreleri, tur sayısı, sesi, rengi ve otomatik geçişi ayarlanabilen odak sayacı.
   Sayaç bitiş saatine göre çalışır; başka sayfaya geçince, sayfa yenilenince ya da sekme arkadayken şaşmaz. Her şey bu cihazda kalır. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKPOMO=api;})(typeof window!=='undefined'?window:null,function(){
'use strict';
const DEF={focus:25,short:5,long:15,rounds:4,autoBreak:true,autoFocus:false,sound:'bell',vol:.7,tick:false,goal:8,color:'coral',keep:true,amb:[],ambVol:.5,ambFocus:true};
const PRESETS=[{n:'Klasik',focus:25,short:5,long:15,rounds:4},{n:'Uzun odak',focus:50,short:10,long:20,rounds:3},{n:'Kısa odak',focus:15,short:3,long:10,rounds:4},{n:'Ders saati',focus:40,short:10,long:20,rounds:2}];
const LIMIT={focus:[1,180],short:[1,60],long:[1,90],rounds:[1,12],goal:[1,24]},NAME={focus:'Odak',short:'Kısa mola',long:'Uzun mola'};
const COLORS={coral:'#cf3239',blue:'#2f6bff',green:'#128a57',purple:'#7c3aed',orange:'#d9590b',ink:'#3b3a6b'};
const SOUNDS={bell:['Zil',[[880,0,1.3,'sine',.5],[1760,0,.8,'sine',.2],[880,.7,1.3,'sine',.5]]],marimba:['Marimba',[[523,0,.3,'sine',.5],[659,.18,.3,'sine',.5],[784,.36,.5,'sine',.5]]],digital:['Dijital',[[1175,0,.12,'square',.18],[1175,.2,.12,'square',.18],[1175,.4,.12,'square',.18]]],soft:['Yumuşak',[[392,0,1,'sine',.45],[494,.3,1.2,'sine',.4]]],none:['Sessiz',[]]};
const GRACE=60e3,pad=n=>String(n).padStart(2,'0'),dkey=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const clamp=(k,v)=>{const [a,b]=LIMIT[k],n=Math.round(+v);return Number.isFinite(n)?Math.min(b,Math.max(a,n)):DEF[k];};
function clean(s){const o={...DEF,...(s&&typeof s==='object'?s:{})};for(const k in LIMIT)o[k]=clamp(k,o[k]);o.vol=Math.min(1,Math.max(0,+o.vol||0));if(!SOUNDS[o.sound])o.sound=DEF.sound;if(!COLORS[o.color])o.color=DEF.color;o.ambVol=Math.min(1,Math.max(0,Number.isFinite(+o.ambVol)?+o.ambVol:DEF.ambVol));o.amb=(Array.isArray(o.amb)?o.amb:[]).filter((x,i,l)=>typeof x==='string'&&l.indexOf(x)===i).slice(0,3);for(const k of ['autoBreak','autoFocus','tick','keep','ambFocus'])o[k]=!!o[k];return o;}
const lengthOf=(set,phase)=>set[phase]*60e3;
const fresh=(set,phase='focus',round=1)=>({phase,round,total:lengthOf(set,phase),left:lengthOf(set,phase),end:0});
const leftOf=(run,now)=>run.end?Math.max(0,run.end-now):run.left;
/** Biten aşamadan sonraki aşama. Uzun moladan sonra turlar baştan başlar. */
function next(run,set){return run.phase==='focus'?fresh(set,run.round>=set.rounds?'long':'short',run.round):fresh(set,'focus',run.phase==='long'?1:run.round%set.rounds+1);}
/** Süre dolduysa sonraki aşamaya geçer. Bilgisayar uyumuş ya da sayfa kapanmışsa sonraki aşama kendiliğinden başlamaz; boşuna odak yazılmaz. */
function settle(run,set,now){if(!run.end||now<run.end)return {run,done:null};const n=next(run,set),auto=run.phase==='focus'?set.autoBreak:set.autoFocus,late=now-run.end>GRACE;
 return {run:auto&&!late?{...n,end:run.end+n.total}:n,done:{phase:run.phase,min:Math.round(run.total/60e3),at:run.end,late}};}
const clock=ms=>{const s=Math.ceil(ms/1000);return (s>=3600?Math.floor(s/3600)+':'+pad(Math.floor(s/60)%60):pad(Math.floor(s/60)))+':'+pad(s%60);};
function addLog(log,done){if(done.phase!=='focus')return log;const k=dkey(new Date(done.at)),x=log[k]||{n:0,min:0},o={...log,[k]:{n:x.n+1,min:x.min+done.min}},keys=Object.keys(o).sort();while(keys.length>120)delete o[keys.shift()];return o;}
function week(log,now){return Array.from({length:7},(_,i)=>{const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()-6+i),x=log[dkey(d)]||{n:0,min:0};return {d,n:x.n,min:x.min};});}
const dur=m=>m<60?m+' dk':Math.floor(m/60)+' sa'+(m%60?' '+m%60+' dk':'');

/** Arka plan sesi şu an çalmalı mı? Sayaç çalışırken çalar; istenirse molada susar. */
const ambOn=(run,set)=>!!run.end&&set.amb.length>0&&set.ambVol>0&&(run.phase==='focus'||!set.ambFocus);

function create({store,esc,notify=()=>{},todo=null,amb=null,app,win=typeof window!=='undefined'?window:{}}){
 const doc=win.document,$=id=>doc.getElementById(id),set=()=>clean(store.get('pomo',{})),log=()=>store.get('pomolog',{}),mine=()=>store.get('pomopre',[]);
 let run=null,ac=null,open=false,title='',lock=null,lastTick=0,dene=0,sus=false;
 const sesler=amb?.create({ctx:audio,durum:()=>ambYaz()});
 const load=()=>{const r=store.get('pomorun',null);run=r&&NAME[r.phase]&&r.total>0?r:fresh(set());return run;},save=()=>store.set('pomorun',run);
 const here=()=>win.location.hash==='#pomodoro',task=()=>run.task||null;
 function audio(){try{ac=ac||new (win.AudioContext||win.webkitAudioContext)();if(ac.state==='suspended')ac.resume();}catch{}return ac;}
 function play(id,vol){const c=audio(),s=SOUNDS[id];if(!c||!s)return;const t0=c.currentTime+.02;for(const [f,at,len,type,g] of s[1]){const o=c.createOscillator(),v=c.createGain();o.type=type;o.frequency.value=f;v.gain.setValueAtTime(.0001,t0+at);v.gain.exponentialRampToValueAtTime(Math.max(.0002,g*vol),t0+at+.015);v.gain.exponentialRampToValueAtTime(.0001,t0+at+len);o.connect(v).connect(c.destination);o.start(t0+at);o.stop(t0+at+len+.05);}}
 /** Arka plan sesini sayaca uydurur. dene: sayaç dururken seçilen sesi birkaç saniye dinletir. */
 function ortam(){if(!sesler)return;const s=set(),cal=!sus&&(ambOn(run,s)||(Date.now()<dene&&s.amb.length>0));sesler.ayarla(cal?s.amb:[],s.ambVol);}
 function ambYaz(){const e=$('pomoamb');if(!e||!sesler)return;const s=set(),y=sesler.yuklenen().length,c=sesler.calan().length;e.textContent=!s.amb.length?'Bir ses seç. En çok üç sesi birlikte çalabilirsin.':y?'Ses hazırlanıyor…':sus?'Ses kapalı.':c?(run.end?'Çalıyor.':'Kısa bir deneme çalıyor. Sayaç başlayınca sürekli çalar.'):run.end&&run.phase!=='focus'&&s.ambFocus?'Molada susuyor, odakta yeniden başlar.':'Sayaç başlayınca çalar.';const b=$('pomosus');if(b){b.hidden=!s.amb.length;b.textContent=sus?'🔇 Sesi aç':'🔊 Sesi kapat';b.setAttribute('aria-pressed',String(sus));}}
 function tock(vol){const c=ac;if(!c||c.state!=='running')return;const o=c.createOscillator(),v=c.createGain();o.frequency.value=1900;v.gain.setValueAtTime(.05*vol,c.currentTime);v.gain.exponentialRampToValueAtTime(.0001,c.currentTime+.03);o.connect(v).connect(c.destination);o.start();o.stop(c.currentTime+.04);}
 const set1=(k,v)=>{const s=clean({...set(),[k]:v});store.set('pomo',s);if(!run.end&&k===run.phase&&run.left===run.total){run={...run,total:lengthOf(s,k),left:lengthOf(s,k)};save();}return s;};
 function use(p){store.set('pomo',clean({...set(),focus:p.focus,short:p.short,long:p.long,rounds:p.rounds}));run={...fresh(set()),task:task()};save();plan();draw();}
 function plan(){todo?.pomo?.(run.end?{at:run.end,title:run.phase==='focus'?'🍅 Odak süresi bitti':'🍅 Mola bitti',body:run.phase==='focus'?'Mola zamanı.':'Yeni tura hazır mısın?'}:null);}
 function start(){audio();if(run.left<=0)run={...fresh(set(),run.phase,run.round),task:task()};run.end=Date.now()+run.left;sus=false;save();plan();awake();ortam();paint();draw();}
 function pause(){run={...run,left:leftOf(run,Date.now()),end:0};save();plan();awake();draw();}
 function skip(){const on=!!run.end;run={...next(run,set()),task:task()};if(on)run.end=Date.now()+run.total;save();plan();draw();}
 function reset(){run={...fresh(set()),task:task()};save();plan();awake();draw();}
 function more(){run=run.end?{...run,end:run.end+5*60e3,total:run.total+5*60e3}:{...run,left:run.left+5*60e3,total:run.total+5*60e3};save();plan();paint();}
 async function awake(){try{if(run.end&&open&&set().keep&&!lock)lock=await win.navigator?.wakeLock?.request('screen');else if((!run.end||!open)&&lock){await lock.release();lock=null;}}catch{lock=null;}}
 function finish(done){const s=set(),t=task(),after=run;store.set('pomolog',addLog(log(),done));
  if(!done.late){play(s.sound,s.vol);const focus=done.phase==='focus',text=focus?'🍅 Odak süresi bitti':'🍅 Mola bitti',body=focus?(after.phase==='long'?'Uzun mola: ':'Mola: ')+set()[after.phase]+' dakika.':'Yeni tura hazır mısın?';todo?.show?todo.show(text,body,'spk-pomo','pomodoro').catch(()=>{}):notify(text+' · '+body);}
  if(t)run.task=t;}
 function tick(){if(!run)return;const now=Date.now(),s=set(),r=settle(run,s,now);if(r.done){const t=run.task;run={...r.run,...(t?{task:t}:{})};save();finish(r.done);save();plan();awake();draw();}
  if(run.end&&s.tick&&run.phase==='focus'&&Math.floor(now/1000)!==lastTick){lastTick=Math.floor(now/1000);tock(s.vol);}ortam();paint();}
 function paint(){const left=leftOf(run,Date.now()),c=clock(left),el=$('pomotime');if(el){el.textContent=c;$('pomoring').style.strokeDashoffset=String(691*(1-left/run.total));}
  let chip=$('pomochip');const show=run.end&&!here();if(show){if(!chip){chip=doc.createElement('a');chip.id='pomochip';chip.href='#pomodoro';doc.body.appendChild(chip);}chip.style.setProperty('--pc',COLORS[set().color]);chip.textContent=(run.phase==='focus'?'🍅 ':'☕ ')+c;chip.setAttribute('aria-label','Pomodoro, '+NAME[run.phase]);}else chip?.remove();
  if(run.end&&here()){if(!title)title=doc.title;doc.title=c+' · '+NAME[run.phase];}else if(title){doc.title=title;title='';}}
 const num=(k,l,u)=>'<label class="pomo-n">'+l+'<span><input type="number" inputmode="numeric" data-pomo-set="'+k+'" min="'+LIMIT[k][0]+'" max="'+LIMIT[k][1]+'" value="'+set()[k]+'"> '+u+'</span></label>',chk=(k,l)=>'<label class="pomo-c"><input type="checkbox" data-pomo-set="'+k+'"'+(set()[k]?' checked':'')+'> '+l+'</label>';
 function view(){const s=set(),on=!!run.end,left=leftOf(run,Date.now()),t=task(),l=log(),w=week(l,new Date()),d=w[6],max=Math.max(s.goal,...w.map(x=>x.n),1),tasks=(todo?.tasks?.()||[]).slice(0,30),same=p=>['focus','short','long','rounds'].every(k=>p[k]===s[k]);
  const dots=Array.from({length:s.rounds},(_,i)=>'<i class="'+(i+1<run.round||(i+1===run.round&&run.phase!=='focus')?'ok':i+1===run.round?'now':'')+'"></i>').join('');
  return '<h1>Pomodoro</h1><p class="muted">Bir süre yalnızca tek işe odaklan, sonra kısa bir mola ver. Süreleri kendine göre ayarla.</p>'
  +'<div class="pomo'+(run.phase==='focus'?'':' rest')+'" id="pomobox" style="--pc:'+COLORS[s.color]+'"><div class="pomo-main"><div class="pomo-tabs" role="group" aria-label="Aşama">'+Object.entries(NAME).map(([k,n])=>'<button data-pomo="phase" data-k="'+k+'" class="'+(run.phase===k?'on':'')+'" aria-pressed="'+(run.phase===k)+'">'+n+'</button>').join('')+'</div>'
  +'<div class="pomo-clock"><svg viewBox="0 0 240 240" aria-hidden="true"><circle cx="120" cy="120" r="110"/><circle id="pomoring" cx="120" cy="120" r="110" transform="rotate(-90 120 120)" stroke-dasharray="691" style="stroke-dashoffset:'+691*(1-left/run.total)+'"/></svg><div><b id="pomotime" role="timer">'+clock(left)+'</b><small>'+NAME[run.phase]+' · '+run.round+'/'+s.rounds+'. tur</small><span class="pomo-dots">'+dots+'</span></div></div>'
  +(t?'<p class="pomo-task">🎯 <b>'+esc(t.text)+'</b></p>':'')
  +'<div class="pomo-row"><button class="btn" data-pomo="'+(on?'pause':'start')+'" id="pomogo">'+(on?'⏸ Duraklat':run.left<run.total?'▶ Devam et':'▶ Başlat')+'</button><button class="btn alt" data-pomo="skip">⏭ Geç</button><button class="btn alt" data-pomo="more">+5 dk</button><button class="btn alt" data-pomo="reset">↺ Baştan</button>'+(amb?'<button class="btn alt" data-pomo="sus" id="pomosus" hidden></button>':'')+'<button class="btn alt" data-pomo="full" id="pomofull">⛶ Tam ekran</button></div></div></div>'
  +(amb?'<section class="qcard sec"><h2>Arka plan sesi</h2><div class="pomo-amb" role="group" aria-label="Arka plan sesleri">'+Object.entries(amb.SESLER).map(([k,x])=>'<button data-pomo="amb" data-k="'+k+'" class="'+(s.amb.includes(k)?'on':'')+'" aria-pressed="'+s.amb.includes(k)+'"><i aria-hidden="true">'+x[0]+'</i>'+x[1]+'</button>').join('')+'</div><p class="muted" id="pomoamb" role="status"></p><div class="pomo-set"><label class="pomo-n">Arka plan sesi düzeyi<span><input type="range" min="0" max="1" step="0.05" value="'+s.ambVol+'" data-pomo-set="ambVol"></span></label>'+chk('ambFocus','Molada sussun')+'</div></section>':'')
  +'<div class="pomo-cols"><section class="qcard"><h2>Ne üzerinde çalışıyorsun?</h2>'+(t?'<p><b>'+esc(t.text)+'</b></p><div class="row">'+(t.id?'<button class="btn sm" data-pomo="taskdone">✓ Bitti</button>':'')+'<button class="btn sm alt" data-pomo="taskoff">Değiştir</button></div>'
   :'<form id="pomotask" class="row"><input class="namein" name="t" maxlength="140" placeholder="Örneğin: Unit 3 kelimeleri" aria-label="Çalışacağın iş" required><button class="btn sm">Seç</button><label class="pomo-c"><input type="checkbox" name="todo"> To-do list\'e de ekle</label></form>'+(tasks.length?'<p class="muted" style="margin:12px 0 4px">To-do list\'inden seç:</p><div class="pomo-tasks">'+tasks.map(x=>'<button data-pomo="task" data-id="'+esc(x.id)+'">'+esc(x.text)+'</button>').join('')+'</div>':'<p class="muted">Görevlerin <a href="#todo">To-do list</a>\'e eklenince burada da çıkar.</p>'))+'</section>'
  +'<section class="qcard"><h2>Bugün</h2><p class="stat" style="margin:0">'+d.n+' / '+s.goal+' tur</p><p class="muted" style="margin:0 0 8px">'+(d.min?dur(d.min)+' odaklandın.':'Henüz tamamlanan tur yok.')+(d.n>=s.goal?' Günlük hedefin tamam 🎉':'')+'</p><div class="pomo-week" role="img" aria-label="Son 7 gün: '+w.map(x=>x.n).join(', ')+' tur">'+w.map(x=>'<span title="'+x.n+' tur, '+dur(x.min)+'"><em>'+(x.n||'')+'</em><i style="height:'+Math.round(x.n/max*100)+'%"></i><small>'+x.d.toLocaleDateString('tr-TR',{weekday:'short'})+'</small></span>').join('')+'</div></section></div>'
  +'<section class="qcard sec"><h2>Ayarlar</h2><div class="row" role="group" aria-label="Hazır süreler">'+PRESETS.map((p,i)=>'<button class="btn sm'+(same(p)?'':' alt')+'" data-pomo="preset" data-i="'+i+'">'+p.n+' '+p.focus+'/'+p.short+'</button>').join('')+mine().map((p,i)=>'<span class="pomo-mine"><button class="btn sm'+(same(p)?'':' alt')+'" data-pomo="mine" data-i="'+i+'">'+esc(p.n)+' '+p.focus+'/'+p.short+'</button><button class="pomo-x" data-pomo="unmine" data-i="'+i+'" aria-label="'+esc(p.n)+' ayarını sil">×</button></span>').join('')+'</div>'
  +'<div class="pomo-set">'+num('focus','Odak','dk')+num('short','Kısa mola','dk')+num('long','Uzun mola','dk')+num('rounds','Uzun moladan önce','tur')+num('goal','Günlük hedef','tur')
  +'<label class="pomo-n">Bitiş sesi<span><select data-pomo-set="sound">'+Object.entries(SOUNDS).map(([k,x])=>'<option value="'+k+'"'+(k===s.sound?' selected':'')+'>'+x[0]+'</option>').join('')+'</select></span></label><label class="pomo-n">Ses düzeyi<span><input type="range" min="0" max="1" step="0.05" value="'+s.vol+'" data-pomo-set="vol"></span></label></div>'
  +'<div class="pomo-set">'+chk('autoBreak','Molayı kendiliğinden başlat')+chk('autoFocus','Molada süre bitince odağı kendiliğinden başlat')+chk('tick','Odakta saat tıkırtısı')+chk('keep','Tam ekranda ekran kapanmasın')+'</div>'
  +'<div class="row" role="group" aria-label="Renk">'+Object.entries(COLORS).map(([k,c])=>'<button class="pomo-col'+(k===s.color?' on':'')+'" style="background:'+c+'" data-pomo="color" data-k="'+k+'" aria-label="Renk: '+k+'" aria-pressed="'+(k===s.color)+'"></button>').join('')+'</div>'
  +'<form id="pomosave" class="row" style="margin-top:12px"><input class="namein" name="n" maxlength="24" placeholder="Bu ayarlara ad ver" aria-label="Ayar adı" required><button class="btn sm alt">Kendi ayarım olarak kaydet</button><button type="button" class="btn sm alt" data-pomo="perm">🔔 Bildirimlere izin ver</button></form></section>';}
 function draw(){if(!here()||!open)return;const full=doc.querySelector('.pomo.full'),y=win.scrollY;app.innerHTML=view();if(full)big(true);win.scrollTo(0,y);bind();paint();ambYaz();}
 function big(on){const b=$('pomobox');if(!b)return;b.classList.toggle('full',on);$('pomofull').textContent=on?'✕ Küçült':'⛶ Tam ekran';doc.body.classList.toggle('pomo-lock',on);}
 async function full(){const on=!$('pomobox').classList.contains('full');big(on);try{if(on){if(!win.SPKOWNFULL)await doc.documentElement.requestFullscreen?.();}else if(doc.fullscreenElement)await doc.exitFullscreen();}catch{}awake();}
 function bind(){const f=$('pomotask'),v=$('pomosave');if(f)f.onsubmit=e=>{e.preventDefault();const t=f.t.value.trim();if(!t)return;if(f.todo.checked)todo?.command({t:'add',text:t});run.task={text:t};save();draw();};
  v.onsubmit=e=>{e.preventDefault();const s=set(),n=v.n.value.trim();if(!n)return;store.set('pomopre',[...mine().filter(p=>p.n!==n),{n,focus:s.focus,short:s.short,long:s.long,rounds:s.rounds}].slice(-8));notify(n+' kaydedildi');draw();};}
 function click(e){const b=e.target.closest?.('[data-pomo]');if(!b)return;const a=b.dataset.pomo;
  if(a==='start')start();else if(a==='pause')pause();else if(a==='skip')skip();else if(a==='more')more();else if(a==='reset')reset();else if(a==='full')full();
  else if(a==='phase'){if(b.dataset.k!==run.phase){run={...fresh(set(),b.dataset.k,run.round),task:task()};save();plan();draw();}}
  else if(a==='preset')use(PRESETS[+b.dataset.i]);else if(a==='mine')use(mine()[+b.dataset.i]);else if(a==='unmine'){store.set('pomopre',mine().filter((_,i)=>i!==+b.dataset.i));draw();}
  else if(a==='amb'){const k=b.dataset.k,l=set().amb,v=l.includes(k);if(!v&&l.length>2)return notify('En çok üç ses seçebilirsin');set1('amb',v?l.filter(x=>x!==k):[...l,k]);sus=false;if(!run.end){dene=v?dene:Date.now()+9000;}ortam();draw();doc.querySelector('[data-pomo=amb][data-k="'+k+'"]')?.focus({preventScroll:true});}
  else if(a==='sus'){sus=!sus;audio();ortam();ambYaz();}
  else if(a==='color'){set1('color',b.dataset.k);draw();}
  else if(a==='task'){const t=todo.tasks().find(x=>x.id===b.dataset.id);if(t){run.task={id:t.id,text:t.text};save();draw();}}
  else if(a==='taskoff'){delete run.task;save();draw();}
  else if(a==='taskdone'){todo?.command({t:'done',id:task().id});delete run.task;save();notify('Görev tamamlandı ✓');draw();}
  else if(a==='perm')Promise.resolve(todo?.ask?.()).then(ok=>notify(ok?'Süre bitince bildirim gelecek':'Bildirimler kapalı. Tarayıcının site ayarlarından izin verebilirsin.'));}
 function change(e){const k=e.target.dataset?.pomoSet;if(!k)return;const s=set1(k,e.target.type==='checkbox'?e.target.checked:e.target.value);if(k==='sound'||k==='vol')play(s.sound,s.vol);if(k.startsWith('amb')){if(k==='ambVol'){sus=false;if(!run.end)dene=Date.now()+9000;}ortam();}awake();draw();}
 function route(){if(!here()){if(open){open=false;doc.body.classList.remove('pomo-lock');if(doc.fullscreenElement)doc.exitFullscreen?.().catch(()=>{});awake();}paint();return false;}
  if(open&&$('pomobox'))return true;open=true;app.innerHTML=view();doc.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t==='pomodoro'));win.scrollTo(0,0);bind();paint();ambYaz();return true;}
 load();
 function begin(){app.addEventListener('click',click);app.addEventListener('change',change);app.addEventListener('input',e=>{if(e.target.dataset?.pomoSet==='ambVol'){store.set('pomo',clean({...set(),ambVol:e.target.value}));ortam();}});doc.addEventListener('pointerdown',()=>{if(run.end&&set().amb.length)audio();});doc.addEventListener('fullscreenchange',()=>{if(!doc.fullscreenElement&&$('pomobox')?.classList.contains('full'))big(false);awake();});
  win.addEventListener('storage',e=>{if(e.key==='spk.pomorun'&&e.newValue){load();draw();paint();}});win.addEventListener('spk-todo',()=>{if(!app.contains(doc.activeElement)||doc.activeElement.tagName!=='INPUT')draw();});doc.addEventListener('visibilitychange',()=>{lock=null;awake();tick();});win.setInterval(tick,500);tick();}
 return {route,begin,tick,start,pause,skip,reset,use,state:()=>run,settings:set,log};
}
return {create,ambOn,settle,next,fresh,clean,clock,addLog,week,leftOf,PRESETS,DEF,SOUNDS};
});
