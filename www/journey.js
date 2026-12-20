(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKJOURNEY=api;})(typeof window!=='undefined'?window:null,function(){
'use strict';
const levels=['Pre-A1','A1','A2','B1','B2','C1','C2'];
const lessonTypes=['words','listen','build','speak','checkpoint'];
const labels={words:'Kelimeler',listen:'Dinleme',build:'Cümle kurma',speak:'Konuşma',checkpoint:'Ünite sınavı'};
const norm=s=>String(s||'').toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
function shuffle(a,random=Math.random){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function parse(source){
 const sections=levels.map(level=>({level,units:[]}));let unit;
 for(const line of source.trim().split('\n')){
  if(line[0]==='@'){
   const [level,tr,en,it,grammarEn,grammarIt]=line.slice(1).split('|');
   const section=sections.find(s=>s.level===level);if(!section)throw Error('Unknown level '+level);
   unit={id:section.units.length,title:{tr,en,it},grammar:{en:grammarEn,it:grammarIt},pairs:[]};section.units.push(unit);
  }else if(line){const [en,it,tr]=line.split('|');if(!unit||!en||!it||!tr)throw Error('Invalid journey pair');unit.pairs.push({en,it,tr});}
 }
 return sections;
}
const key=(s,u,l)=>[s,u,l].join('/');
function initial(){return {done:[],admitted:[0],mistakes:[],xp:0,focus:0};}
function cleanProgress(p){
 const base=initial();if(!p||typeof p!=='object')return base;
 return {done:Array.isArray(p.done)?[...new Set(p.done.filter(x=>typeof x==='string'))]:[],
 admitted:[...new Set([0,...(Array.isArray(p.admitted)?p.admitted.filter(x=>Number.isInteger(x)&&x>=0&&x<levels.length):[])])],
 mistakes:Array.isArray(p.mistakes)?p.mistakes.filter(x=>typeof x==='string'):[],xp:Number.isFinite(p.xp)?Math.max(0,p.xp):0,focus:Number.isInteger(p.focus)&&p.focus>=0&&p.focus<levels.length?p.focus:0};
}
function accessible(p,s,u,l,sections){
 if(!p.admitted.includes(s)||!sections[s]?.units[u]||l<0||l>=lessonTypes.length)return false;
 const pos=u*lessonTypes.length+l;
 for(let i=0;i<pos;i++)if(!p.done.includes(key(s,Math.floor(i/lessonTypes.length),i%lessonTypes.length)))return false;
 return true;
}
function complete(p,s,u,l,sections){
 if(!accessible(p,s,u,l,sections))return false;
 const k=key(s,u,l);if(p.done.includes(k))return false;
 p.done.push(k);p.xp+=10;p.focus=s;
 if(u===sections[s].units.length-1&&l===lessonTypes.length-1&&s+1<sections.length)p.admitted=[...new Set([...p.admitted,s+1])];
 return true;
}
function makeQuestion(pair,lang,type,all,ref,random=Math.random){
 const target=pair[lang],translation=pair.tr;
 const words=target.split(/\s+/);
 if(type==='build'&&words.length<3)type='words';
 if(type==='build')return {type,ref,target,translation,tiles:shuffle(words.map((text,i)=>({text,i})),random)};
 if(type==='speak')return {type,ref,target,translation};
 const wrong=[...new Set(all.map(p=>p.tr).filter(t=>norm(t)!==norm(translation)))];
 const options=shuffle([translation,...shuffle(wrong,random).slice(0,3)],random);
 return {type:type==='listen'?'listen':'words',ref,target,translation,options};
}
function session(sections,lang,s,u,l,random=Math.random){
 const unit=sections[s]?.units[u];if(!unit)return null;
 const kind=lessonTypes[l];if(!kind)return null;
 const pairs=shuffle(unit.pairs.map((p,i)=>({p,ref:key(s,u,i)})),random).slice(0,5);
 const all=sections.flatMap(s=>s.units.flatMap(u=>u.pairs));
 return {s,u,l,kind,i:0,score:0,answered:false,tiles:[],questions:pairs.map(({p,ref},i)=>makeQuestion(p,lang,kind==='checkpoint'?['words','listen','build','speak','words'][i]:kind,all,ref,random))};
}
function placement(sections,lang,s,random=Math.random){
 if(s<1||s>=sections.length)return null;
 const prev=sections[s-1],pairs=prev.units.flatMap((u,ui)=>u.pairs.map((p,pi)=>({p,ref:key(s-1,ui,pi)})));
 const all=sections.flatMap(s=>s.units.flatMap(u=>u.pairs));
 return {placement:true,s,i:0,score:0,answered:false,questions:shuffle(pairs,random).slice(0,5).map(({p,ref})=>makeQuestion(p,lang,'words',all,ref,random))};
}
function create({app,store,esc,lang,speak,addXP,sections,startSound,questionSound,answerSound}){
 const storageKey='journey-v1-'+lang;
 let p=cleanProgress(store.get(storageKey,null)),active=null,activePath='',recognizer=null;
 const save=()=>store.set(storageKey,p);
 const go=path=>{location.hash='#journey'+(path?'/'+path:'');};
 const link=(label,path,cls='btn alt')=>'<a class="'+cls+'" href="#journey'+(path?'/'+path:'')+'">'+esc(label)+'</a>';
 const unitTitle=u=>u.title[lang];
 const count=s=>p.done.filter(k=>k.startsWith(s+'/')).length;
 const total=s=>sections[s].units.length*lessonTypes.length;
 const current=()=>{for(const s of [p.focus,...sections.map((_,i)=>i).filter(i=>i!==p.focus)])if(p.admitted.includes(s))for(let u=0;u<sections[s].units.length;u++)for(let l=0;l<lessonTypes.length;l++)if(accessible(p,s,u,l,sections)&&!p.done.includes(key(s,u,l)))return 'lesson/'+key(s,u,l);return '';};
 function sectionMenu(s){
  return '<div class="j-sections">'+sections.map((sec,i)=>'<a class="j-section '+(i===s?'selected':'')+'" href="#journey/section/'+i+'"><b>'+esc(sec.level)+'</b><span>'+count(i)+' / '+total(i)+(p.admitted.includes(i)?'':' · Kilitli')+'</span></a>').join('')+'</div>';
 }
 function home(s){
  const sec=sections[s],next=current();
  return '<div class="j-wrap"><h1>🧭 Journey</h1><p class="muted">Bölümler, üniteler ve kısa derslerle '+(lang==='it'?'İtalyanca':'İngilizce')+' öğren.</p>'+
   '<div class="j-summary"><b>'+p.done.length+' ders tamamlandı</b><span>⭐ '+p.xp+' Journey XP</span></div>'+
   (next?link('Öğrenmeye devam et',next,'btn'):'<p>Yol tamamlandı!</p>')+' '+link('Hata tekrarı','review')+
   '<h2>Bölümler</h2>'+sectionMenu(s)+'<h2>Bölüm '+(s+1)+' · '+esc(sec.level)+'</h2>'+
   (!p.admitted.includes(s)?'<p>Bu bölüm kilitli. Önceki bölümü tamamla veya seviye testini geç.</p>'+link('Seviye testi','place/'+s,'btn'):'')+
   sec.units.map((u,i)=>'<article class="j-unit"><h3>Ünite '+(i+1)+' · '+esc(unitTitle(u))+'</h3><p>'+esc(u.grammar[lang])+'</p>'+
    link('Üniteyi aç','unit/'+s+'/'+i,'btn sm')+'</article>').join('')+'</div>';
 }
 function unitView(s,u){
  const unit=sections[s]?.units[u];if(!unit)return home(0);
  return '<div class="j-wrap">'+link('Bölüme dön','section/'+s)+' <h1>Ünite '+(u+1)+' · '+esc(unitTitle(unit))+'</h1>'+
   '<p class="muted">'+esc(unit.grammar[lang])+'</p>'+link('Ünite rehberi','guide/'+s+'/'+u,'btn sm')+
   '<div class="j-path">'+lessonTypes.map((type,l)=>{
    const done=p.done.includes(key(s,u,l)),open=accessible(p,s,u,l,sections);
    return open?link((done?'✓ ':'▶ ')+labels[type],'lesson/'+key(s,u,l),'j-node '+(done?'done':'')):'<div class="j-node locked">🔒 '+labels[type]+'</div>';
   }).join('')+'</div></div>';
 }
 function guide(s,u){
  const unit=sections[s]?.units[u];if(!unit)return home(0);
  return '<div class="j-wrap">'+link('Üniteye dön','unit/'+s+'/'+u)+'<h1>Ünite rehberi · '+esc(unitTitle(unit))+'</h1><p>'+esc(unit.grammar[lang])+'</p>'+
   unit.pairs.map((x,i)=>'<div class="j-pair"><b>'+esc(x[lang])+'</b><span>'+esc(x.tr)+'</span><button class="btn sm alt" data-j-audio="guide" data-j-index="'+i+'" data-j-s="'+s+'" data-j-u="'+u+'">🔊</button></div>').join('')+'</div>';
 }
 function review(){
  const refs=p.mistakes.filter(k=>{const [s,u,i]=k.split('/').map(Number);return !!sections[s]?.units[u]?.pairs[i];}).slice(-5);
  if(!refs.length)return null;
  const all=sections.flatMap(s=>s.units.flatMap(u=>u.pairs));
  return {review:true,i:0,score:0,answered:false,questions:refs.map(ref=>{const [s,u,i]=ref.split('/').map(Number);return makeQuestion(sections[s].units[u].pairs[i],lang,'words',all,ref);})};
 }
 function lesson(){
  if(!active)return '<p>Tekrar edilecek hata yok.</p>'+link('Journey’ye dön','');
  if(active.i>=active.questions.length){
   const pass=active.placement?active.score>=4:active.review?true:active.score>=4;
   return '<div class="j-wrap"><h1>'+(pass?'Ders tamamlandı':'Biraz daha pratik')+'</h1><p>'+active.score+' / '+active.questions.length+' doğru</p>'+
    (pass&&active.placement?link('Bölüme git','section/'+active.s,'btn'):pass&&!active.review?link('Üniteye dön','unit/'+active.s+'/'+active.u,'btn'):'')+
    (!pass?'<button class="btn" data-j-action="retry">Tekrar dene</button>':'')+' '+link('Journey’ye dön','')+'</div>';
  }
  const q=active.questions[active.i];
  let body='';
  if(q.type==='words'||q.type==='listen'){
   body=(q.type==='listen'?'<p>Sesi dinle ve doğru anlamı seç.</p><button class="btn" data-j-action="audio">🔊 Dinle</button>':'<p>Bu ifadenin Türkçe anlamını seç.</p><h2>'+esc(q.target)+'</h2>')+
    '<div class="j-options">'+q.options.map((x,i)=>'<button class="btn alt" data-j-option="'+i+'" '+(active.answered?'disabled':'')+'>'+esc(x)+'</button>').join('')+'</div>';
  }else if(q.type==='build'){
   body='<p>Türkçe cümleyi hedef dilde kur.</p><h2>'+esc(q.translation)+'</h2><div class="j-tiles">'+q.tiles.map((x,i)=>'<button class="btn alt" data-j-tile="'+i+'" '+(active.tiles.includes(i)||active.answered?'disabled':'')+'>'+esc(x.text)+'</button>').join('')+'</div>'+
    '<p class="j-built">'+esc(active.tiles.map(i=>q.tiles[i].text).join(' ')||'Kelimeleri seç')+'</p>'+
    '<button class="btn sm alt" data-j-action="clear" '+(active.answered?'disabled':'')+'>Temizle</button> <button class="btn" data-j-action="check" '+(active.answered||!active.tiles.length?'disabled':'')+'>Kontrol et</button>';
  }else{
   body='<p>Dinle ve cümleyi sesli söyle.</p><h2>'+esc(q.target)+'</h2><p>'+esc(q.translation)+'</p>'+
    '<button class="btn alt" data-j-action="audio">🔊 Dinle</button> '+
    (window.SpeechRecognition||window.webkitSpeechRecognition?'<button class="btn alt" data-j-action="mic" '+(active.answered?'disabled':'')+'>🎤 Söyle</button> ':'')+
    '<button class="btn" data-j-action="self" '+(active.answered?'disabled':'')+'>Söyledim</button><p id="j-mic-status" class="muted"></p>';
  }
  return '<div class="j-wrap"><div class="j-summary"><b>'+(active.placement?'Seviye testi':active.review?'Hata tekrarı':labels[lessonTypes[active.l]])+'</b><span>'+(active.i+1)+' / '+active.questions.length+'</span></div>'+
   '<progress max="'+active.questions.length+'" value="'+(active.i+(active.answered?1:0))+'"></progress><div class="j-question">'+body+'</div>'+
   (active.answered?'<div class="j-feedback" role="status"><b>'+(active.ok?'Doğru!':'Tekrar gözden geçir.')+'</b><p>'+esc(q.target)+' · '+esc(q.translation)+'</p><button class="btn" data-j-action="next">Devam</button></div>':'')+
   '<p>'+link('Dersi kapat','')+'</p></div>';
 }
 function stopMic(){if(recognizer){try{recognizer.abort();}catch{}recognizer=null;}}
 function paint(){
  const parts=location.hash.slice(1).split('/'),mode=parts[1]||'',s=Number(parts[2]||0),u=Number(parts[3]||0),l=Number(parts[4]||0);
  if(mode==='lesson'&&active){app.innerHTML=lesson();return;}
  if(mode==='place'&&active){app.innerHTML=lesson();return;}
  if(mode==='review'&&active){app.innerHTML=lesson();return;}
  app.innerHTML=mode==='unit'?unitView(s,u):mode==='guide'?guide(s,u):home(mode==='section'&&sections[s]?s:p.focus);
 }
 function route(){
  const hash=location.hash.slice(1);if(hash!=='journey'&&!hash.startsWith('journey/'))return false;
  if(activePath!==hash){
   stopMic();active=null;activePath=hash;
   const [,mode,ss,uu,ll]=hash.split('/'),s=Number(ss),u=Number(uu),l=Number(ll);
   if(mode==='lesson'&&accessible(p,s,u,l,sections))active=session(sections,lang,s,u,l);
   if(mode==='place'&&Number.isInteger(s)&&s>0&&s<sections.length&&!p.admitted.includes(s))active=placement(sections,lang,s);
   if(mode==='review')active=review();
   if(active)startSound?.();
  }
  paint();
  if(location.hash==='#journey/review'&&!active)app.innerHTML=home(0)+'<p>Henüz tekrar edilecek hata yok.</p>';
  document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t==='journey'));
  window.scrollTo(0,0);return true;
 }
 function answer(ok){
  if(!active||active.answered||!active.questions[active.i])return;
  const q=active.questions[active.i];active.answered=true;active.ok=ok;if(ok)active.score++;
  if(!active.placement){p.mistakes=p.mistakes.filter(k=>k!==q.ref);if(!ok)p.mistakes.push(q.ref);p.mistakes=p.mistakes.slice(-100);save();}
  stopMic();answerSound?.(ok);paint();
 }
 function click(e){
  if(!location.hash.startsWith('#journey'))return;
  const b=e.target.closest('[data-j-action],[data-j-option],[data-j-tile],[data-j-audio]');if(!b)return;
  if(b.dataset.jAudio==='guide'){speak(sections[+b.dataset.jS].units[+b.dataset.jU].pairs[+b.dataset.jIndex][lang]);return;}
  if(!active)return;
  const q=active.questions[active.i];
  if(b.dataset.jOption!==undefined&&q){answer(q.options[+b.dataset.jOption]===q.translation);return;}
  if(b.dataset.jTile!==undefined&&q&&!active.answered){const i=+b.dataset.jTile;if(!active.tiles.includes(i))active.tiles.push(i);paint();return;}
  switch(b.dataset.jAction){
   case 'audio':if(q)speak(q.target);break;
   case 'clear':active.tiles=[];paint();break;
   case 'check':if(q)answer(norm(active.tiles.map(i=>q.tiles[i].text).join(' '))===norm(q.target));break;
   case 'self':answer(true);break;
   case 'mic':{
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR||!q)break;
    stopMic();recognizer=new SR();recognizer.lang=lang==='it'?'it-IT':'en-GB';recognizer.interimResults=false;
    const status=document.getElementById('j-mic-status');if(status)status.textContent='Dinleniyor…';
    recognizer.onresult=ev=>{const text=ev.results[0][0].transcript;if(norm(text)===norm(q.target))answer(true);else if(status)status.textContent='Algılanan: '+text+' · Yeniden dene veya Söyledim seç.';};
    recognizer.onerror=()=>{if(status)status.textContent='Mikrofon kullanılamıyor. Söyledim seçeneğini kullanabilirsin.';};
    try{recognizer.start();}catch{if(status)status.textContent='Mikrofon açılamadı.';}break;
   }
   case 'next':
    active.i++;active.answered=false;active.tiles=[];if(active.i<active.questions.length)questionSound?.();
    if(active.i===active.questions.length){
     if(active.placement&&active.score>=4){p.admitted=[...new Set([...p.admitted,active.s])];p.focus=active.s;save();}
     else if(!active.placement&&!active.review&&active.score>=4&&complete(p,active.s,active.u,active.l,sections)){save();addXP?.(10);}
    }
    paint();break;
   case 'retry':activePath='';route();break;
  }
 }
 document.addEventListener('click',click);
 window.addEventListener('hashchange',()=>{if(!location.hash.startsWith('#journey')){stopMic();active=null;activePath='';}});
 return {route};
}
return {levels,lessonTypes,labels,norm,shuffle,parse,key,initial,cleanProgress,accessible,complete,makeQuestion,session,placement,create};
});