/* Shadowing pratiği (#shadowing, #shadow/<id>): dinle, cümle cümle tekrar et, sonra konuşmayla aynı anda söyle.
   Metin biçimi (shadowing-data.js):  # seviye   @ kimlik|English title|Türkçe başlık|tür   F: ses odağı
   Satır: "A> I *love* it, / but… = Türkçesi"   *vurgulu sözcük*   " / " nefes yeri   "A> " konuşan (isteğe bağlı) */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKSHADOW=api;})(typeof window!=='undefined'?window:null,function(){
'use strict';
const SPEEDS=[.6,.75,.85,1,1.15],LOOPS=[1,2,3,5,0],MODES=['listen','echo','shadow'];
// ---------- metin
function lineOf(en,tr,who){
 const words=[];
 for(let w of en.split(/\s+/)){if(!w)continue;if(w==='/'){if(words.length)words.at(-1).p=true;continue;}const m=w.match(/^([^*]*)\*([^*]+)\*(.*)$/);words.push(m?{t:m[1]+m[2]+m[3],s:true}:{t:w.replaceAll('*','')});}
 return {who:who||'',tr:tr||'',words,text:words.map(w=>w.t).join(' ')};
}
function parse(text){
 const levels=[];let L=null,t=null;
 text.split('\n').forEach((raw,n)=>{
  const s=raw.trim();if(!s)return;const fail=()=>{throw Error('Shadowing, satır '+(n+1)+': '+s.slice(0,80));};
  if(s.startsWith('# ')){L={id:s.slice(2).trim(),texts:[]};levels.push(L);t=null;return;}
  if(s.startsWith('@ ')){const [id,en,tr,kind]=s.slice(2).split('|').map(x=>x.trim());if(!L||!kind)fail();t={id,en,tr,kind,level:L.id,focus:'',lines:[]};L.texts.push(t);return;}
  if(!t)fail();if(s.startsWith('F: ')){t.focus=s.slice(3);return;}
  const i=s.lastIndexOf(' = ');if(i<0)fail();let en=s.slice(0,i),who='';const m=en.match(/^([A-Z])> /);if(m){who=m[1];en=en.slice(3);}
  t.lines.push(lineOf(en,s.slice(i+3),who));
 });
 return levels;
}
/** Kullanıcının kendi metni: cümlelere böler, çok uzun cümleyi virgülden ayırır */
function own(text){
 const out=[],abbr=/(?:\b(?:Mr|Mrs|Ms|Dr|St|vs|etc|e\.g|i\.e)\.)$/;
 for(const row of String(text||'').replace(/[*]/g,'').split(/\n+/)){let cur='';
  for(const w of row.trim().split(/\s+/)){if(!w)continue;cur+=(cur?' ':'')+w;const n=cur.split(' ').length;if((/[.!?…]["'”’)]*$/.test(w)&&!abbr.test(w))||(n>=14&&/[,;:]$/.test(w))||n>=26){out.push(cur);cur='';}}
  if(cur)out.push(cur);}
 return out.slice(0,60).map(x=>lineOf(x.replace(/ \/ /g,' '),''));
}
// ---------- söyleneni metinle karşılaştırma: yazım değil, sözcük ölçülür
const NUM='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '),TEN={twenty:20,thirty:30,forty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90};
const SHORT={"i'm":'i am',"won't":'will not',"can't":'can not',cannot:'can not',"let's":'let us',"shan't":'shall not',gonna:'going to',wanna:'want to',ok:'okay',mum:'mom',"'cause":'because'};
function norm(t){
 let l=String(t||'').toLowerCase().replace(/[’‘`]/g,"'").replace(/[-–—:]/g,' ').replace(/[^\p{L}\p{N}' ]/gu,' ').split(/\s+/).map(w=>w.replace(/^'+|'+$/g,'')).filter(Boolean);
 l=l.flatMap(w=>(SHORT[w]||w.replace(/^(\w+)n't$/,'$1 not').replace(/^(\w+)'re$/,'$1 are').replace(/^(\w+)'ve$/,'$1 have').replace(/^(\w+)'ll$/,'$1 will').replace(/^(\w+)'d$/,'$1 would').replace(/^(it|that|there|here|what|who|where|he|she|how)'s$/,'$1 is')).split(' '));
 const out=[];for(let i=0;i<l.length;i++){const a=NUM.indexOf(l[i]);if(a>=0){out.push(String(a));continue;}if(TEN[l[i]]){const b=NUM.indexOf(l[i+1]);if(b>0&&b<10){out.push(String(TEN[l[i]]+b));i++;}else out.push(String(TEN[l[i]]));continue;}out.push(l[i]);}
 return out;
}
function lev(a,b){let p=Array.from({length:b.length+1},(_,j)=>j);for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c;}return p[b.length];}
const close=(a,b)=>a===b?1:Math.max(0,1-lev(a,b)/Math.max(a.length,b.length));
/** words: gösterilen sözcükler. Dönen marks her sözcük için 2 doğru, 1 yakın, 0 duyulmadı */
function score(line,heard){
 const parts=[];line.words.forEach((w,k)=>norm(w.t).forEach(x=>parts.push([x,k])));
 // iki sözcüklük sayılar ("twenty five") tek parça olur: eşleştirmeyi bütün cümlede yap
 const whole=norm(line.text);if(whole.length!==parts.length){parts.length=0;let k=0;const own=line.words.map(w=>norm(w.t));for(const x of whole){while(k<own.length-1&&!own[k].length)k++;parts.push([x,k]);if(own[k][0]===x||own[k].at(-1)===x||own[k].length<2)k=Math.min(k+(TEN[line.words[k].t.toLowerCase().replace(/\W/g,'')]&&!own[k].includes(x)?2:1),own.length-1);}}
 const h=norm(heard),n=parts.length,m=h.length,d=Array.from({length:n+1},()=>Array(m+1).fill(0));
 for(let i=1;i<=n;i++)for(let j=1;j<=m;j++){const c=close(parts[i-1][0],h[j-1]);d[i][j]=Math.max(d[i-1][j],d[i][j-1],d[i-1][j-1]+(c>=.5?c:0));}
 const got=Array(n).fill(0);let i=n,j=m;while(i&&j){const c=close(parts[i-1][0],h[j-1]);if(c>=.5&&Math.abs(d[i][j]-d[i-1][j-1]-c)<1e-9){got[i-1]=c;i--;j--;}else if(d[i][j]===d[i-1][j])i--;else j--;}
 const marks=line.words.map((_,k)=>{const l=got.filter((_,q)=>parts[q][1]===k);if(!l.length)return 2;const a=l.reduce((x,y)=>x+y,0)/l.length;return a>=.95?2:a>=.5?1:0;});
 return {marks,pct:n&&m?Math.round(got.reduce((a,x)=>a+(x>=.95?1:x*.6),0)/n*100):0};
}
/** Okunacak metin ve her sözcüğün bu metindeki yeri. Yavaş hızda nefes yerlerine virgül konur, ses orada durur. */
function spoken(line,rate){
 let t='';const at=[];for(const [k,w] of line.words.entries()){at.push(t.length);t+=w.t+(w.p&&rate<=.75&&/[\p{L}\p{N}]$/u.test(w.t)?',':'')+(k<line.words.length-1?' ':'');}
 return {t,word:c=>{let k=0;while(k<at.length-1&&at[k+1]<=c)k++;return k;}};
}
/** Günün metni: tarih aynıysa herkeste aynı */
const daily=(list,day)=>{let h=7;for(const c of day)h=(h*31+c.charCodeAt(0))>>>0;return list[h%list.length];};

function create({app,esc,store,addXP,notify,doneSound,answerSound,text,today}){
 const W=window,$=id=>document.getElementById(id),K='shadowing-v1',KO='shadowing-own';let levels=null,P=null,no=0,timer=0,rec=null,recUrl='',lvl='all';
 const load=()=>levels||(levels=parse(text)),all=()=>load().flatMap(l=>l.texts),prog=()=>store.get(K,{})||{},save=o=>store.set(K,{...prog(),...o});
 const lv=x=>x==='own'?'<span class="lv">Kendi metnin</span>':'<span class="lv lv-'+x.replace('-','')+'">'+x+'</span>',day=()=>today?today():new Date().toISOString().slice(0,10);
 const set=()=>({mode:'echo',rate:.85,loop:1,tr:false,hide:false,mic:false,voice:'',...(prog().set||{})});
 const canTalk=()=>!!W.speechSynthesis&&!!W.SpeechSynthesisUtterance,canMic=()=>!!W.SPKPRON?.supported?.();
 // ---------- sesler
 const RANK=v=>(/natural|neural|enhanced|premium/i.test(v.name)?4:0)+(/google|siri/i.test(v.name)?2:0)+(/en[-_]GB/i.test(v.lang)?1:0);
 const voices=()=>{try{return W.speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)).sort((a,b)=>RANK(b)-RANK(a));}catch{return [];}};
 function voiceFor(who){const l=voices();if(!l.length)return null;const a=l.find(v=>v.voiceURI===P.set.voice)||l[0];if(who!=='B')return a;return l.find(v=>v!==a&&v.name!==a.name&&v.lang===a.lang)||l.find(v=>v.name!==a.name)||a;}
 // ---------- çalma
 function hush(){no++;clearTimeout(timer);try{W.speechSynthesis?.cancel();}catch{}}
 function stop(){hush();if(rec){const r=rec;rec=null;try{r.off=true;r.m.stop();}catch{}}if(P){P.on=false;P.say=-1;P.turn=false;P.hear=false;}}
 function utter(i,then){
  const my=++no,l=P.t.lines[i],s=spoken(l,P.set.rate),u=new W.SpeechSynthesisUtterance(s.t),v=voiceFor(l.who),t0=Date.now();let bitti=false;
  const end=()=>{if(bitti||my!==no)return;bitti=true;clearTimeout(timer);light(-1);then(Math.max(500,Date.now()-t0));};
  if(v){u.voice=v;u.lang=v.lang;}else u.lang='en-GB';u.rate=P.set.rate;if(l.who==='B'&&(!v||v===voiceFor('A')))u.pitch=1.25;
  u.onboundary=e=>{if(my===no&&(!e.name||e.name==='word'))light(i,s.word(e.charIndex));};u.onend=end;u.onerror=e=>{if(my!==no)return;if(e.error==='not-allowed'||/unavailable|failed/.test(e.error||'')){P.on=false;draw();notify('Ses çalınamadı. Cihazında İngilizce okuma sesi olduğundan emin ol.',1);}else end();};
  P.say=i;P.turn=false;mark();try{W.speechSynthesis.speak(u);}catch{end();}
  // bazı tarayıcılar "bitti" demeyi unutur: süre çok aşılırsa kendimiz geçeriz
  timer=setTimeout(end,4000+s.t.length*150/P.set.rate);
 }
 const lineLoops=()=>P.set.loop||Infinity;
 function play(i){
  if(!canTalk())return notify('Bu tarayıcı sesli okumayı desteklemiyor. Chrome, Edge ya da Safari ile dene.',1);
  hush();P.on=true;P.i=i;P.n=P.n0===i?P.n:0;P.n0=i;tick();
 }
 function next(){
  const last=P.b??P.t.lines.length-1;P.n++;if(P.n<lineLoops())return tick();
  P.n=0;if(P.i<last){P.i++;P.n0=P.i;return tick();}
  if(P.a!=null){P.i=P.a;P.n0=P.i;return tick();}
  P.on=false;P.say=-1;round();
 }
 function tick(){
  if(!P?.on)return;const i=P.i,m=P.set.mode;
  utter(i,ms=>{
   if(m!=='echo'){timer=setTimeout(()=>P?.on&&next(),m==='shadow'?260:420);return;}
   P.say=-1;P.turn=true;mark();
   if(P.set.mic&&canMic())return check(i,true);
   const w=Math.round(Math.max(1300,ms*1.25+500)),b=$('shbar');if(b){b.style.transition='none';b.style.transform='scaleX(1)';void b.offsetWidth;b.style.transition='transform '+w+'ms linear';b.style.transform='scaleX(0)';}
   timer=setTimeout(()=>{if(!P?.on)return;P.turn=false;next();},w);
  });
 }
 function round(){
  const p=prog(),d=p.done||{},q=d[P.t.id]||{n:0},ilk=q.day!==day();P.fin=true;
  if(P.t.id!=='own'){d[P.t.id]={...q,n:q.n+1,day:day(),[P.set.mode]:1};save({done:d});}
  if(P.set.mode!=='listen'&&ilk&&P.t.id!=='own'){addXP(10);notify('Shadowing turu tamamlandı (+10 XP)');}doneSound?.();draw();
 }
 // ---------- mikrofon
 async function check(i,auto){
  const my=auto?no:(stop(),no);P.hear=true;P.i=i;mark();let bad='';
  try{const l=P.t.lines[i],a=await W.SPKPRON.listen();if(my!==no||!P)return;let en={pct:0,marks:l.words.map(()=>0),heard:''};for(const x of a){const r=score(l,x.t);if(r.pct>en.pct||!en.heard)en={...r,heard:x.t};}
   if(a.length)P.res[i]=en;else bad='Sesini duyamadım. Mikrofona biraz daha yakın söyle.';if(!auto&&a.length)answerSound?.(en.pct>=70);}
  catch(e){if(my!==no||!P)return;bad=W.SPKSPEECHINPUT?.message?.(e)||'Mikrofon kullanılamadı.';if(!/no-speech|timeout/.test(String(e))){P.set.mic=false;keep();}}
  P.hear=false;P.turn=false;if(bad)P.res[i]={bad};draw();if(auto&&P.on)timer=setTimeout(()=>P?.on&&next(),bad?700:1300);
 }
 async function record(){
  if(rec){rec.m.stop();return;}
  try{const st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:true}}),m=new MediaRecorder(st),c=[],r={m};rec=r;m.ondataavailable=e=>c.push(e.data);
   m.onstop=()=>{st.getTracks().forEach(t=>t.stop());if(rec===r)rec=null;if(r.off)return;if(recUrl)URL.revokeObjectURL(recUrl);recUrl=URL.createObjectURL(new Blob(c,{type:m.mimeType}));if(P){hush();P.on=false;P.say=-1;draw();}};
   m.start();P.set.mode='shadow';P.a=P.b=null;draw();play(0);
  }catch{rec=null;notify('Kayıt için mikrofon izni gerekli.',1);}
 }
 // ---------- ekran
 const keep=()=>save({set:P.set});
 function light(i,k){for(const e of app.querySelectorAll('.sh-w.on'))e.classList.remove('on');if(i>=0)app.querySelector('.sh-l[data-i="'+i+'"] .sh-w[data-k="'+k+'"]')?.classList.add('on');}
 const stateText=()=>P.hear?'🎤 Seni dinliyorum, şimdi söyle':P.turn?'🗣️ Sıra sende: tekrar et':P.say>=0?(P.set.mode==='shadow'?'🎧 Dinlerken aynı anda söyle':'🔊 Dinle'):P.on?'…':P.fin?'✓ Tur bitti':'Hazır';
 function mark(){
  for(const e of app.querySelectorAll('.sh-l')){const i=+e.dataset.i,on=i===P.i&&(P.on||P.hear);e.classList.toggle('now',on);e.classList.toggle('turn',on&&(P.turn||P.hear));if(on&&!P.gor)e.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});}
  const s=$('shst');if(s)s.textContent=stateText();const n=$('shn');if(n)n.textContent=(P.i+1)+' / '+P.t.lines.length+(P.on&&P.set.loop!==1?' · '+(P.n+1)+(P.set.loop?'/'+P.set.loop:'')+'. tekrar':'');const b=$('shplay');if(b)b.textContent=P.on?'⏸ Durdur':'▶ Başlat';$('shbox')?.classList.toggle('turn',P.turn&&!P.hear);
 }
 const seg=(name,label,list,cur)=>'<div class="sh-seg" role="radiogroup" aria-label="'+label+'"><b>'+label+'</b>'+list.map(([v,t])=>'<button type="button" role="radio" aria-checked="'+(v===cur)+'" data-sh="'+name+'" data-v="'+v+'">'+t+'</button>').join('')+'</div>';
 const HOW={listen:'Metne bakarak yalnızca dinle. Vurgulu sözcükleri ve nefes yerlerini fark et.',echo:'Cümleyi dinle, ses bitince hemen tekrar et. Aynı hızı ve aynı ezgiyi taklit et.',shadow:'Kulaklık tak. Konuşmanın yarım saniye arkasından, durmadan, onunla birlikte söyle.'};
 const line=(l,i)=>{const r=P.res[i],m=r?.marks,sel=P.a!=null&&i>=P.a&&i<=P.b;return '<li class="sh-l'+(sel?' ab':'')+'" data-i="'+i+'">'+(l.who?'<span class="sh-who w'+l.who+'">'+l.who+'</span>':'<span class="sh-no">'+(i+1)+'</span>')+
  '<div class="sh-t"><button type="button" class="sh-say" data-sh="line" data-v="'+i+'" lang="en" aria-label="'+esc('Dinle: '+l.text)+'">'+l.words.map((w,k)=>'<span class="sh-w'+(w.s?' st':'')+(m?' m'+m[k]:'')+'" data-k="'+k+'">'+esc(w.t)+'</span>'+(w.p?'<i class="sh-p" aria-hidden="true">/</i>':'')).join(' ')+'</button>'+
  (P.set.tr&&l.tr?'<p class="sh-tr">'+esc(l.tr)+'</p>':'')+(r?r.bad?'<p class="sh-r">'+esc(r.bad)+'</p>':'<p class="sh-r"><b class="'+(r.pct>=85?'ok':r.pct>=60?'mid':'no')+'">'+r.pct+'%</b> Duyulan: <span lang="en">'+esc(r.heard)+'</span></p>':'')+'</div>'+
  '<div class="sh-a">'+(canMic()?'<button type="button" data-sh="mic" data-v="'+i+'" aria-label="Bu cümleyi söyle ve kontrol et" title="Söyle ve kontrol et">🎤</button>':'')+'<button type="button" data-sh="loop1" data-v="'+i+'" aria-pressed="'+(P.a===i&&P.b===i)+'" aria-label="Bu cümleyi sürekli tekrarla" title="Sürekli tekrarla">🔁</button></div></li>';};
 function draw(){
  if(!P)return;const t=P.t,s=P.set,vs=voices(),r=P.res.filter(x=>x?.marks),avg=r.length?Math.round(r.reduce((a,x)=>a+x.pct,0)/r.length):0,y=W.scrollY||0;
  app.innerHTML='<div class="sh'+(s.hide?' hide':'')+'"><a class="crumb" href="#shadowing">‹ Shadowing</a><h1 lang="en">'+esc(t.en)+' '+lv(t.level)+'</h1><p class="muted">'+esc(t.tr)+(t.kind?' · '+esc(t.kind):'')+'</p>'+
   '<section class="qcard sh-set" aria-label="Ayarlar">'+
   seg('mode','Çalışma',[['listen','1 Dinle'],['echo','2 Tekrar et'],['shadow','3 Birlikte söyle']],s.mode)+'<p class="sh-how">'+HOW[s.mode]+'</p>'+
   seg('rate','Hız',SPEEDS.map(x=>[x,x+'×']),s.rate)+seg('loop','Her cümle',LOOPS.map(x=>[x,x?x+' kez':'∞']),s.loop)+
   '<div class="sh-opt"><label><input type="checkbox" data-sho="tr"'+(s.tr?' checked':'')+(t.id==='own'?' disabled':'')+'> Türkçesi</label><label><input type="checkbox" data-sho="hide"'+(s.hide?' checked':'')+'> Metni gizle</label>'+(canMic()?'<label><input type="checkbox" data-sho="mic"'+(s.mic?' checked':'')+'> Tekrarda mikrofonla kontrol et</label>':'')+(vs.length>1?'<label>Ses <select data-sho="voice">'+vs.slice(0,30).map(v=>'<option value="'+esc(v.voiceURI)+'"'+(v.voiceURI===s.voice?' selected':'')+'>'+esc(v.name.replace(/^(Microsoft|Google) /,'').slice(0,34))+' · '+esc(v.lang)+'</option>').join('')+'</select></label>':'')+'</div></section>'+
   (P.fin?'<div class="qcard sh-fin"><b>'+(s.mode==='listen'?'Dinledin. Şimdi "Tekrar et" ile dene.':s.mode==='echo'?'Güzel! Şimdi "Birlikte söyle" ile konuşmanın içine gir.':'Harika! Bir de metni gizleyip ya da hızı artırıp dene.')+'</b>'+(r.length?' Kontrol edilen '+r.length+' cümlede ortalama %'+avg+'.':'')+(s.mode!=='shadow'?' <button class="btn sm" data-sh="mode" data-v="'+(s.mode==='listen'?'echo':'shadow')+'">Sonraki adım</button>':'')+'</div>':'')+
   (t.focus?'<p class="sh-f"><b>Ses odağı</b> '+esc(t.focus)+'</p>':'')+
   '<p class="muted sh-key"><span class="sh-w st">Kalın</span> sözcük vurgulu, <i class="sh-p">/</i> nefes yeri. Bir cümleye dokununca oradan çalar. Klavye: boşluk başlat/durdur, ← → cümle, R tekrar.</p><ol class="sh-ls">'+t.lines.map(line).join('')+'</ol>'+
   (canMic()?'<p class="muted">Yüzde, duyulan sözcüklerin metinle ne kadar eşleştiğini gösterir; aksan puanı değildir. Ses tanımayı tarayıcın ya da telefonun yapar.</p>':'<p class="muted">Bu tarayıcıda konuşma kontrolü yok. Kendini kaydedip dinleyebilirsin; kontrol için Chrome, Edge ya da Safari aç.</p>')+
   '<section id="shbox" class="sh-box" aria-label="Çalma düğmeleri"><div class="sh-top"><b id="shst" role="status"></b><span id="shn"></span></div><div class="sh-bar"><i id="shbar"></i></div>'+
   '<div class="row sh-ctl"><button class="btn sm alt" data-sh="prev" aria-label="Önceki cümle">⏮</button><button class="btn" id="shplay" data-sh="play"></button><button class="btn sm alt" data-sh="next" aria-label="Sonraki cümle">⏭</button><button class="btn sm alt" data-sh="top">↺ Baştan</button>'+(W.MediaRecorder?'<button class="btn sm alt'+(rec?' rec':'')+'" data-sh="rec" title="Birlikte söylerken kendini kaydet ve dinle">'+(rec?'⏹ Bitir':'⏺ Kaydet')+'</button>':'')+'</div>'+
   (recUrl&&!rec?'<div class="sh-rec"><b>Senin kaydın</b><audio controls src="'+recUrl+'"></audio><small>Yalnızca bu sayfada durur, hiçbir yere gönderilmez.</small></div>':'')+'</section></div>';
  mark();if(P.kay!==false)scrollTo(0,y);
 }
 const card=t=>{const d=prog().done?.[t.id];return '<a class="card unit" href="#shadow/'+t.id+'"><span class="n">'+lv(t.level)+' · '+esc(t.kind)+(d?' · ✓ '+d.n+' tur':'')+'</span><h3 lang="en">'+esc(t.en)+'</h3><p>'+esc(t.tr)+' · '+t.lines.length+' cümle</p></a>';};
 function home(){
  const l=all(),d=daily(l,day()),done=prog().done||{},o=store.get(KO,'')||'';
  return '<div class="sh">'+(W.SPKMODEBAR?W.SPKMODEBAR('shadowing'):'')+'<h1>Shadowing</h1><p>Bir konuşmayı gölge gibi izle: dinle, hemen ardından ya da aynı anda söyle. Akıcılık, vurgu ve ezgi böyle yerleşir. Günde 10 dakika yeter.</p>'+
   '<ol class="sh-steps"><li><b>Dinle</b> Metne bak, vurguyu ve durakları fark et.</li><li><b>Tekrar et</b> Her cümleden sonra sıra sende.</li><li><b>Birlikte söyle</b> Durmadan, yarım saniye arkadan.</li></ol>'+
   '<div class="qcard sh-day"><div><b>Bugünün konuşması</b><h2 lang="en">'+esc(d.en)+' '+lv(d.level)+'</h2><p>'+esc(d.tr)+'</p></div><a class="btn" href="#shadow/'+d.id+'">Başla</a></div>'+
   '<p class="muted">'+Object.keys(done).filter(k=>l.some(t=>t.id===k)).length+' / '+l.length+' konuşma çalışıldı</p>'+seg('lvl','Seviye',[['all','Hepsi'],...load().map(x=>[x.id,x.id])],lvl)+
   '<div class="grid sec">'+l.filter(t=>lvl==='all'||t.level===lvl).map(card).join('')+'</div>'+
   '<details class="qcard sec"'+(o?' open':'')+'><summary><b>Kendi metninle çalış</b></summary><p class="muted">Ders kitabından bir paragraf, sunum metnin ya da kendi yazdığın bir konuşma. Yalnızca bu cihazda kalır.</p><textarea id="shown" rows="5" maxlength="4000" lang="en" aria-label="Kendi metnin" placeholder="Paste or write an English text here.">'+esc(o)+'</textarea><div class="row"><button class="btn" data-sh="own">Bu metinle başla</button></div></details></div>';
 }
 function open(t){stop();if(recUrl){URL.revokeObjectURL(recUrl);recUrl='';}P={t,set:set(),i:0,n:0,n0:0,a:null,b:null,on:false,say:-1,turn:false,hear:false,fin:false,res:[]};if(P.set.hide){P.set.hide=false;}}
 let shown='';
 function route(){
  const h=decodeURIComponent((location.hash||'').slice(1));if(h!=='shadowing'&&!h.startsWith('shadow/')){if(P||shown){stop();P=null;shown='';}return false;}
  if(h==='shadowing'){stop();P=null;app.innerHTML=home();}
  else{const id=h.slice(7);if(!P||P.t.id!==id||id==='own'&&shown!==h){let t=all().find(x=>x.id===id);if(id==='own'){const l=own(store.get(KO,''));t=l.length?{id:'own',en:'My text',tr:'Kendi metnin',kind:'',level:'own',focus:'',lines:l}:null;}if(!t){location.hash='shadowing';return true;}open(t);}draw();}
  if(shown!==h){shown=h;scrollTo(0,0);}document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t==='speak'));return true;
 }
 if(typeof document!=='undefined'){
  const go=i=>{const n=P.t.lines.length;P.a=P.b=null;P.fin=false;i=Math.max(0,Math.min(n-1,i));P.n=0;P.n0=i;if(P.on){play(i);}else{P.i=i;}draw();};
  document.addEventListener('click',e=>{
   const b=e.target.closest?.('[data-sh]');if(!b)return;const k=b.dataset.sh,v=b.dataset.v;
   if(k==='lvl'){lvl=v;const y=W.scrollY||0;app.innerHTML=home();scrollTo(0,y);return;}
   if(k==='own'){const x=$('shown').value.trim();if(!own(x).length)return notify('Önce İngilizce bir metin yaz.',1);store.set(KO,x);shown='';location.hash='shadow/own';return;}
   if(!P)return;
   if(k==='play'){if(P.on||P.hear){stop();draw();}else{const bas=P.fin;P.fin=false;P.on=true;draw();play(bas?(P.a??0):P.i);}}
   else if(k==='line'){P.a=P.b=null;P.fin=false;P.n0=-1;const i=+v;P.on=true;P.i=i;draw();play(i);}
   else if(k==='loop1'){const i=+v;if(P.a===i&&P.b===i){P.a=P.b=null;stop();draw();return;}P.a=P.b=i;P.fin=false;P.on=true;P.i=i;draw();play(i);}
   else if(k==='prev')go(P.i-1);else if(k==='next')go(P.i+1);else if(k==='top'){P.res=[];go(0);}
   else if(k==='mic'){if(P.hear)return;check(+v,false);}
   else if(k==='rec')record();
   else if(k==='mode'||k==='rate'||k==='loop'){const on=P.on;P.set[k]=k==='mode'?v:+v;keep();P.fin=false;if(k==='mode'&&!on){P.i=0;P.a=P.b=null;}draw();if(on)play(P.i);}
  });
  document.addEventListener('change',e=>{const k=e.target.dataset?.sho;if(!k||!P)return;P.set[k]=k==='voice'?e.target.value:e.target.checked;keep();const on=P.on;if(k==='voice'&&on)play(P.i);else if(k!=='voice')draw();});
  document.addEventListener('keydown',e=>{if(!P||e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT|AUDIO)$/.test(e.target.tagName))return;const f={' ':()=>app.querySelector('[data-sh=play]')?.click(),ArrowLeft:()=>go(P.i-1),ArrowRight:()=>go(P.i+1),r:()=>{P.n0=-1;P.on=true;play(P.i);},R:()=>{P.n0=-1;P.on=true;play(P.i);}}[e.key];if(!f||(e.key===' '&&e.target.closest('button,a')))return;e.preventDefault();f();});
  try{W.speechSynthesis?.addEventListener?.('voiceschanged',()=>{if(P&&!P.on&&!P.hear)draw();});}catch{}
  W.addEventListener('hashchange',()=>{const h=(location.hash||'').slice(1);if(P&&!h.startsWith('shadow/'))stop();});W.addEventListener('pagehide',()=>P&&stop());
 }
 return {route,levels:load,button:'<a class="btn sm" href="#shadowing">🗣️ Shadowing</a>',state:()=>P};
}
return {parse,own,norm,score,spoken,daily,lineOf,create,MODES};
});
