(function(root,factory){const api=factory(typeof module==='object'&&module.exports?require('./journey-topics.js'):root.SPKJOURNEYTOPICS);if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKJOURNEY=api;})(typeof window!=='undefined'?window:null,function(topics){
'use strict';
const exampleNames=['Ada','Ece','Mert','Deniz','Lina','Leo','Maya','Nina','Emre','Sara','Can','Elif','Luca','Zeynep','Arda','Mina','Noah','Sofia','Amir','Ivy','Derya','Alex','Giulia','Yusuf','Omar','Lia','Eren','Mia','Selin','Kerem','Aylin','Eli'];
const levels=['Pre-A1','A1','A2','B1','B2','C1','C2'];
const QUESTION_COUNT=10,PASS_SCORE=8,sectionCount=10;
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
 const extra=topics.build(),out=[];
 for(const sec of sections){
  const thematic=extra.find(x=>x.level===sec.level).units;
  const plan=topics.plans.find(x=>x[0]===sec.level);
  const total=plan[2].reduce((a,b)=>a+b,0),units=sec.units.slice();
  for(let n=0;units.length<total;n++){
   const base=thematic[n%thematic.length],lens=topics.lenses[Math.floor(n/thematic.length)%topics.lenses.length];
   const title=Object.fromEntries(['tr','en','it'].map((lang,i)=>[lang,base.title[lang]+' · '+lens[i]]));
   units.push({...topics.contextualise(base,lens),title,focusSkill:lens,grammar:{en:base.grammar.en+' · '+lens[1],it:base.grammar.it+' · '+lens[2]}});
  }
  let offset=0;
  for(let part=0;part<plan[2].length;part++){
   const count=plan[2][part],slice=units.slice(offset,offset+count);offset+=count;
   out.push({level:sec.level,part,id:out.length,units:slice.map((u,id)=>({...u,id}))});
  }
 }
 for(const sec of out)for(const u of sec.units)u.pairs=u.pairs.map((p,i)=>{const name=exampleNames[(sec.id*13+u.id*7+i*5)%exampleNames.length];return Object.fromEntries(Object.entries(p).map(([k,v])=>[k,v.replace(/\bOzan\b/g,name)]));});
 const intro=out[0].units[0];
 for(const [i,name] of exampleNames.entries()){
  intro.pairs.push({en:'My name is '+name+'.',it:'Mi chiamo '+name+'.',tr:'Benim adım '+name+'.'});
  if(i%2===0)intro.pairs.push({en:'Hello, I am '+name+'.',it:'Ciao, sono '+name+'.',tr:'Merhaba, ben '+name+'.'});
 }
 return out;
}
const key=(s,u,l)=>[s,u,l].join('/');
function initial(){return {done:[],admitted:[0],mistakes:[],reviews:[],skipped:[],xp:0,focus:0};}
function cleanProgress(p){
 const base=initial();if(!p||typeof p!=='object')return base;
 return {done:Array.isArray(p.done)?[...new Set(p.done.filter(x=>typeof x==='string'))]:[],
 admitted:[...new Set([0,...(Array.isArray(p.admitted)?p.admitted.filter(x=>Number.isInteger(x)&&x>=0&&x<sectionCount):[])])],
 daily:typeof p.daily==='string'?p.daily:'',reviews:Array.isArray(p.reviews)?p.reviews.filter(x=>Number.isInteger(x)&&x>=0&&x<sectionCount):[],skipped:Array.isArray(p.skipped)?p.skipped.filter(x=>typeof x==='string'):[],mistakes:Array.isArray(p.mistakes)?p.mistakes.filter(x=>typeof x==='string'):[],xp:Number.isFinite(p.xp)?Math.max(0,p.xp):0,focus:Number.isInteger(p.focus)&&p.focus>=0&&p.focus<sectionCount?p.focus:0};
}
function accessible(p,s,u,l,sections){
 if(!p.admitted.includes(s)||!sections[s]?.units[u]||l<0||l>=lessonTypes.length)return false;
 const pos=u*lessonTypes.length+l;
 for(let i=0;i<pos;i++)if(!p.done.includes(key(s,Math.floor(i/lessonTypes.length),i%lessonTypes.length)))return false;
 return true;
}
function complete(p,s,u,l,sections,award=true){
 if(!accessible(p,s,u,l,sections))return false;
 const k=key(s,u,l);if(p.done.includes(k))return false;
 p.done.push(k);if(award)p.xp+=10;p.focus=s;
 if(u===sections[s].units.length-1&&l===lessonTypes.length-1&&s+1<sections.length)p.admitted=[...new Set([...p.admitted,s+1])];
 return true;
}
function makeQuestion(pair,lang,type,all,ref,random=Math.random){
 const transLang=lang==='tr'?'en':'tr';
 const target=pair[lang],translation=pair[transLang];
 const words=target.split(/\s+/);
 if(type==='build'&&words.length<3)type='words';
 if(type==='build')return {type,ref,target,translation,tiles:shuffle(words.map((text,i)=>({text,i})),random)};
 if(type==='speak')return {type,ref,target,translation};
 const wrong=[],seen=new Set([norm(translation)]),start=Math.floor(random()*all.length);
 // Sample a small pool of distractors instead of shuffling the entire course.
 for(let n=0;n<all.length&&wrong.length<12;n++){
  const t=all[(start+n*97)%all.length][transLang],k=norm(t);
  if(!seen.has(k)){seen.add(k);wrong.push(t);}
 }
 if(wrong.length<3)for(const p of all){const k=norm(p[transLang]);if(!seen.has(k)){seen.add(k);wrong.push(p[transLang]);}if(wrong.length>=3)break;}
 const options=shuffle([translation,...shuffle(wrong,random).slice(0,3)],random);
 return {type:type==='listen'?'listen':'words',ref,target,translation,options};
}
function session(sections,lang,s,u,l,random=Math.random){
 const unit=sections[s]?.units[u];if(!unit)return null;
 const kind=lessonTypes[l];if(!kind)return null;
 const pairs=shuffle(unit.pairs.map((p,i)=>({p,ref:key(s,u,i)})),random).slice(0,QUESTION_COUNT);
 const all=sections[s].units.flatMap(u=>u.pairs);
 return {s,u,l,kind,i:0,score:0,answered:false,tiles:[],questions:pairs.map(({p,ref},i)=>makeQuestion(p,lang,kind==='checkpoint'?['words','listen','build','speak','words'][i%5]:kind,all,ref,random))};
}
function placement(sections,lang,s,random=Math.random){
 if(s<1||s>=sections.length)return null;
 const pool=sections.slice(0,s).flatMap((sec,si)=>sec.units.flatMap((u,ui)=>u.pairs.map((p,pi)=>({p,ref:key(si,ui,pi),si}))));
 const recent=shuffle(pool.filter(x=>x.si===s-1),random).slice(0,s===1?10:6);
 const earlier=shuffle(pool.filter(x=>x.si!==s-1),random).slice(0,QUESTION_COUNT-recent.length);
 const all=sections[s-1].units.flatMap(u=>u.pairs);
 return {placement:true,s,i:0,score:0,answered:false,tiles:[],questions:shuffle([...recent,...earlier],random).map(({p,ref},i)=>makeQuestion(p,lang,['words','listen','build','words','speak'][i%5],all,ref,random))};
}
function refreshSession(sections,lang,s,random=Math.random,progress=null){
 if(!sections[s])return null;
 const all=sections[s].units.flatMap(u=>u.pairs),done=new Set(progress?.done||[]);
 const pool=sections.slice(0,s+1).flatMap((sec,si)=>sec.units.flatMap((u,ui)=>
  (!progress||lessonTypes.some((_,li)=>done.has(key(si,ui,li))))?u.pairs.map((p,pi)=>({p,ref:key(si,ui,pi),si})):[]));
 // A new learner can preview the first unit until there is completed material.
 if(!pool.length)sections[0].units[0].pairs.forEach((p,i)=>pool.push({p,ref:key(0,0,i),si:0}));
 const recent=shuffle(pool.filter(x=>x.si===s),random).slice(0,s===0?10:6);
 const chosen=new Set(recent.map(x=>x.ref));
 const rest=shuffle(pool.filter(x=>!chosen.has(x.ref)),random).slice(0,QUESTION_COUNT-recent.length);
 return {refresh:true,s,i:0,score:0,answered:false,tiles:[],questions:shuffle([...recent,...rest],random).map(({p,ref},i)=>makeQuestion(p,lang,['words','listen','build','speak','words'][i%5],all,ref,random))};
}
function create({app,store,esc,lang,speak,addXP,track,sections,startSound,questionSound,answerSound,doneSound}){
 const storageKey='journey-v2-'+lang;
 function migrate(old){
  if(!old)return initial();
  const starts=[0,1,3,4,6,8,9];
  const remap=k=>{const [s,u,l]=k.split('/').map(Number);return key(starts[s],u,l);};
  return cleanProgress({...old,done:(old.done||[]).map(remap),mistakes:(old.mistakes||[]).map(remap),admitted:(old.admitted||[0]).map(s=>starts[s]),focus:starts[old.focus||0]||0});
 }
 let p=cleanProgress(store.get(storageKey,null)||migrate(store.get('journey-v1-'+lang,null))),active=null,activePath='',recognizer=null;
 const save=()=>store.set(storageKey,p);
 const go=path=>{location.hash='#journey'+(path?'/'+path:'');};
 const link=(label,path,cls='btn alt')=>'<a class="'+cls+'" href="#journey'+(path?'/'+path:'')+'">'+esc(label)+'</a>';
 const transLang=lang==='tr'?'en':'tr',enUI=lang==='tr';
 const uiLabels=enUI?{words:'Words',listen:'Listening',build:'Build sentences',speak:'Speaking',checkpoint:'Unit checkpoint'}:labels;
 const unitTitle=u=>enUI?u.title.en+' ('+u.title.tr+')':u.title[lang];
 const unitGram=u=>enUI?(u.grammar.tr||u.grammar.en):u.grammar[lang];
 const count=s=>p.done.filter(k=>k.startsWith(s+'/')).length;
 const total=s=>sections[s].units.length*lessonTypes.length;
 const current=()=>{
  const done=new Set(p.done);
  for(const s of [p.focus,...sections.map((_,i)=>i).filter(i=>i!==p.focus)])if(p.admitted.includes(s))
   for(let u=0;u<sections[s].units.length;u++)for(let l=0;l<lessonTypes.length;l++)
    if(!done.has(key(s,u,l)))return 'lesson/'+key(s,u,l);
  return '';
 };
 function sectionMenu(s){
  return '<div class="j-sections">'+sections.map((sec,i)=>'<a class="j-section '+(i===s?'selected':'')+'" href="#journey/section/'+i+'"><b>'+esc(sec.level)+' · '+(sec.part+1)+'</b><span>'+count(i)+' / '+total(i)+(p.admitted.includes(i)?'':' · Kilitli')+'</span></a>').join('')+'</div>';
 }
 function home(s,page=0){
  const sec=sections[s],next=current();
  return '<div class="j-wrap"><h1>🧭 Journey</h1><p class="muted">'+(enUI?'Learn Turkish step by step with 10 sections, units, and bite-sized lessons (in English).':'Bölümler, üniteler ve kısa derslerle '+(lang==='it'?'İtalyanca':'İngilizce')+' öğren.')+'</p>'+
   '<div class="j-summary"><b>'+p.done.length+(enUI?' lessons completed':' ders tamamlandı')+'</b><span>⭐ '+p.xp+' Journey XP</span></div>'+
   '<div class="row jd-actions"><a class="btn alt" href="#jduo">👥 Two Player</a><a class="btn alt" href="#jlive">📱 Live Code</a></div>'+
   (next?link(enUI?'Continue learning':'Öğrenmeye devam et',next,'btn'):'<p>'+(enUI?'Journey complete!':'Yol tamamlandı!')+'</p>')+' '+link(enUI?'Review mistakes':'Hata tekrarı','review')+' '+link('Daily Refresh','daily')+
   '<h2>'+(enUI?'Sections':'Bölümler')+'</h2>'+sectionMenu(s)+'<h2>'+(enUI?'Section ':'Bölüm ')+(s+1)+' · '+esc(sec.level)+' · '+(sec.part+1)+'</h2>'+
   (!p.admitted.includes(s)?'<p>'+(enUI?'This section is locked. Complete the previous section or pass the placement test.':'Bu bölüm kilitli. Önceki bölümü tamamla veya seviye testini geç.')+'</p>'+link(enUI?'Placement test':'Seviye testi','place/'+s,'btn'):'')+
   (p.admitted.includes(s)?link(enUI?'Section refresh':'Bölüm tekrarı','refresh/'+s,'btn alt'):'')+
   sec.units.slice(page*24,page*24+24).map((u,j)=>'<article class="j-unit"><h3>'+(enUI?'Unit ':'Ünite ')+(page*24+j+1)+' · '+esc(unitTitle(u))+'</h3><p>'+esc(unitGram(u))+'</p>'+
    link(enUI?'Open unit':'Üniteyi aç','unit/'+s+'/'+(page*24+j),'btn sm')+'</article>').join('')+
   '<div class="row">'+(page>0?link(enUI?'Previous page':'Önceki sayfa','section/'+s+'/'+(page-1)):'')+
   ((page+1)*24<sec.units.length?link(enUI?'Next page':'Sonraki sayfa','section/'+s+'/'+(page+1)):'')+'</div></div>';
 }
 function unitView(s,u){
  const unit=sections[s]?.units[u];if(!unit)return home(0);
  return '<div class="j-wrap">'+link(enUI?'Back to section':'Bölüme dön','section/'+s)+' <h1>'+(enUI?'Unit ':'Ünite ')+(u+1)+' · '+esc(unitTitle(unit))+'</h1>'+
   '<p class="muted">'+esc(unitGram(unit))+'</p>'+link(enUI?'Unit guide':'Ünite rehberi','guide/'+s+'/'+u,'btn sm')+
   '<div class="j-path">'+lessonTypes.map((type,l)=>{
    const done=p.done.includes(key(s,u,l)),open=accessible(p,s,u,l,sections);
    return open?link((done?'✓ ':'▶ ')+uiLabels[type],'lesson/'+key(s,u,l),'j-node '+(done?'done':'')):'<div class="j-node locked">🔒 '+uiLabels[type]+'</div>';
   }).join('')+'</div></div>';
 }
 function guide(s,u){
  const unit=sections[s]?.units[u];if(!unit)return home(0);
  return '<div class="j-wrap">'+link(enUI?'Back to unit':'Üniteye dön','unit/'+s+'/'+u)+'<h1>'+(enUI?'Unit guide · ':'Ünite rehberi · ')+esc(unitTitle(unit))+'</h1><p>'+esc(unitGram(unit))+'</p>'+
   (unit.notes&&unit.notes[lang]?'<section class="qcard"><h2>'+(enUI?'How it works':'Nasıl kullanılır?')+'</h2><p>'+esc(unit.notes[lang])+'</p></section>':'')+
   unit.pairs.map((x,i)=>'<div class="j-pair"><b>'+esc(x[lang])+'</b><span>'+esc(x[transLang])+'</span><button class="btn sm alt" data-j-audio="guide" data-j-index="'+i+'" data-j-s="'+s+'" data-j-u="'+u+'">🔊</button></div>').join('')+'</div>';
 }
 function review(){
  const refs=p.mistakes.filter(k=>{const [s,u,i]=k.split('/').map(Number);return !!sections[s]?.units[u]?.pairs[i];}).slice(-QUESTION_COUNT);
  if(!refs.length)return null;
  const all=sections.flatMap(s=>s.units.flatMap(u=>u.pairs));
  return {review:true,i:0,score:0,answered:false,questions:refs.map(ref=>{const [s,u,i]=ref.split('/').map(Number);return makeQuestion(sections[s].units[u].pairs[i],lang,'words',all,ref);})};
 }
 function replaceText(kind,remember){
  if(!active||active.answered)return;
  const q=active.questions[active.i];if(!q||!['listen','speak'].includes(q.type))return;
  if(remember){active.textKinds=[...new Set([...(active.textKinds||[]),kind])];}
  const pair={[lang]:q.target,[transLang]:q.translation};
  const all=sections.flatMap(s=>s.units.flatMap(u=>u.pairs));
  active.questions[active.i]=makeQuestion(pair,lang,kind==='speak'?'build':'words',all,q.ref);
  stopMic();active.tiles=[];
 }
 function lesson(){
  if(!active)return '<p>Tekrar edilecek hata yok.</p>'+link('Journey’ye dön','');
  if(active.i>=active.questions.length){
   const pass=active.review?true:active.placement||active.refresh||active.daily?active.score>=PASS_SCORE:active.score>=Math.ceil((active.attempted||0)*0.8);
   const next=active.s!==undefined&&active.s+1<sections.length?link('Sonraki bölümü aç','section/'+(active.s+1),'btn'):'';

   return '<div class="j-wrap"><h1>'+(pass?'Ders tamamlandı':'Biraz daha pratik')+'</h1><p>'+active.score+' / '+active.questions.length+' doğru</p>'+
    (pass&&active.placement?link('Bölüme git','section/'+active.s,'btn'):pass&&active.refresh?next:pass&&active.daily?'':pass&&!active.review?link('Üniteye dön','unit/'+active.s+'/'+active.u,'btn'):'')+
    (pass&&active.skips?'<p>'+active.skips+' soru atlandı. Atlanan sorular puana dahil edilmedi.</p>':'')+
    (!pass?'<button class="btn" data-j-action="retry">Tekrar dene</button>':'')+' '+link('Journey’ye dön','')+'</div>';
  }
  let q=active.questions[active.i];
  if(active.textKinds?.includes(q.type)){replaceText(q.type,false);q=active.questions[active.i];}
  let body='';
  if(q.type==='words'||q.type==='listen'){
   body=(q.type==='listen'?'<p>'+(enUI?'Listen and choose the English meaning.':'Sesi dinle ve doğru anlamı seç.')+'</p><button class="btn" data-j-action="audio">🔊 '+(enUI?'Listen':'Dinle')+'</button>':'<p>'+(enUI?'Choose the English meaning of this Turkish phrase.':'Bu ifadenin Türkçe anlamını seç.')+'</p><h2>'+esc(q.target)+'</h2>')+
    '<div class="j-options">'+q.options.map((x,i)=>'<button class="btn alt" data-j-option="'+i+'" '+(active.answered?'disabled':'')+'>'+esc(x)+'</button>').join('')+'</div>';
  }else if(q.type==='build'){
   body='<p>'+(enUI?'Build the Turkish sentence.':'Türkçe cümleyi hedef dilde kur.')+'</p><h2>'+esc(q.translation)+'</h2><div class="j-tiles">'+q.tiles.map((x,i)=>'<button class="btn alt" data-j-tile="'+i+'" '+(active.tiles.includes(i)||active.answered?'disabled':'')+'>'+esc(x.text)+'</button>').join('')+'</div>'+
    '<p class="j-built">'+esc(active.tiles.map(i=>q.tiles[i].text).join(' ')||(enUI?'Tap words to build':'Kelimeleri seç'))+'</p>'+
    '<button class="btn sm alt" data-j-action="clear" '+(active.answered?'disabled':'')+'>'+(enUI?'Clear':'Temizle')+'</button> <button class="btn" data-j-action="check" '+(active.answered||!active.tiles.length?'disabled':'')+'>'+(enUI?'Check':'Kontrol et')+'</button>';
  }else{
   body='<p>'+(enUI?'Listen and say the Turkish sentence aloud.':'Dinle ve cümleyi sesli söyle.')+'</p><h2>'+esc(q.target)+'</h2><p>'+esc(q.translation)+'</p>'+
    '<button class="btn alt" data-j-action="audio">🔊 '+(enUI?'Listen':'Dinle')+'</button> '+
    (window.SPKSPEECH?window.SPKSPEECH.widget(q.target,'read',{hideSkip:true}):'')+
    '<button class="btn" data-j-action="self" '+(active.answered?'disabled':'')+'>'+(enUI?'I said it':'Söyledim')+'</button><p id="j-mic-status" class="muted"></p>';
  }
  return '<div class="j-wrap"><div class="j-summary"><b>'+(active.placement?(enUI?'Placement test':'Seviye testi'):active.daily?'Daily Refresh':active.refresh?(enUI?'Section refresh':'Bölüm tekrarı'):active.review?(enUI?'Mistake review':'Hata tekrarı'):uiLabels[lessonTypes[active.l]])+'</b><span>'+(active.i+1)+' / '+active.questions.length+'</span></div>'+
   '<progress max="'+active.questions.length+'" value="'+(active.i+(active.answered?1:0))+'"></progress><div class="j-question">'+body+'</div>'+
   (active.answered?'<div class="j-feedback" role="status"><b>'+(active.skippedCurrent?'Atlandı':active.ok?'Doğru!':'Tekrar gözden geçir.')+'</b>'+(active.speechHtml||'')+'<p>'+esc(q.target)+' · '+esc(q.translation)+'</p><button class="btn" data-j-action="next">Devam</button></div>':'')+
   '<p>'+(!active.answered&&(q.type==='listen'||q.type==='speak')?
    '<button class="btn alt" data-j-action="replace">'+(q.type==='speak'?'Speaking yapam\u0131yorum':'Listening yapam\u0131yorum')+'</button> '+
    '<label class="j-fallback"><input type="checkbox" id="j-remember"> Bu ders boyunca bu t\u00fcr\u00fc metinle \u00e7\u00f6z</label> ':'')+link('Dersi kapat','')+'</p></div>';
 }
 function stopMic(){if(recognizer){try{recognizer.abort();}catch{}recognizer=null;}}
 function paint(){
  const parts=location.hash.slice(1).split('/'),mode=parts[1]||'',s=Number(parts[2]||0),u=Number(parts[3]||0),l=Number(parts[4]||0);
  if(mode==='lesson'&&active){app.innerHTML=lesson();return;}
  if(mode==='place'&&active){app.innerHTML=lesson();return;}
  if((mode==='refresh'||mode==='daily')&&active){app.innerHTML=lesson();return;}
  if(mode==='review'&&active){app.innerHTML=lesson();return;}
  app.innerHTML=mode==='unit'?unitView(s,u):mode==='guide'?guide(s,u):home(mode==='section'&&sections[s]?s:p.focus,mode==='section'?Math.max(0,Math.min(Number(parts[3])||0,Math.ceil((sections[s]?.units.length||1)/24)-1)):0);
 }
 function route(){
  const hash=location.hash.slice(1);if(hash!=='journey'&&!hash.startsWith('journey/'))return false;
  if(activePath!==hash){
   stopMic();active=null;activePath=hash;
   const [,mode,ss,uu,ll]=hash.split('/'),s=Number(ss),u=Number(uu),l=Number(ll);
   if(mode==='lesson'&&accessible(p,s,u,l,sections))active=session(sections,lang,s,u,l);
   if(mode==='place'&&Number.isInteger(s)&&s>0&&s<sections.length&&!p.admitted.includes(s))active=placement(sections,lang,s);
   if(mode==='review')active=review();
   if(mode==='refresh'&&Number.isInteger(s)&&p.admitted.includes(s))active=refreshSession(sections,lang,s,Math.random,p);
   if(mode==='daily'){active=refreshSession(sections,lang,p.focus,Math.random,p);if(active){active.daily=true;active.refresh=false;}}

   if(active)startSound?.();
  }
  paint();
  if((location.hash==='#journey/review'||location.hash==='#journey/daily'&&!active)&&!active)app.innerHTML=home(0)+'<p>Henüz tekrar edilecek hata yok.</p>';
  document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t==='journey'));
  window.scrollTo(0,0);return true;
 }
 function answer(ok){
  if(!active||active.answered||!active.questions[active.i])return;
  active.attempted=(active.attempted||0)+1;
  const q=active.questions[active.i];active.answered=true;active.ok=ok;if(ok)active.score++;
  if(!active.placement){p.mistakes=p.mistakes.filter(k=>k!==q.ref);if(!ok)p.mistakes.push(q.ref);p.mistakes=p.mistakes.slice(-100);save();}
  const [rs,ru]=String(q.ref||'').split('/').map(Number),unit=sections[rs]?.units[ru];if(unit)track?.('Journey: '+unitTitle(unit),ok,q.translation||q.target,q.target);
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
    stopMic();recognizer=new SR();recognizer.lang=lang==='it'?'it-IT':lang==='tr'?'tr-TR':'en-GB';recognizer.interimResults=false;
    const status=document.getElementById('j-mic-status');if(status)status.textContent='Dinleniyor…';
    recognizer.onresult=ev=>{const text=ev.results[0][0].transcript;if(norm(text)===norm(q.target))answer(true);else if(status)status.textContent='Algılanan: '+text+' · Yeniden dene veya Söyledim seç.';};
    recognizer.onerror=()=>{if(status)status.textContent='Mikrofon kullanılamıyor. Söyledim seçeneğini kullanabilirsin.';};
    try{recognizer.start();}catch{if(status)status.textContent='Mikrofon açılamadı.';}break;
   }
   case 'replace':if(q&&(q.type==='listen'||q.type==='speak')){const remember=!!document.getElementById('j-remember')?.checked;replaceText(q.type,remember);paint();}break;
   case 'skip':
    if(active.answered||!q)break;
    active.answered=true;active.ok=false;active.skips=(active.skips||0)+1;active.skippedCurrent=true;stopMic();paint();break;
   case 'next':
    active.i++;active.answered=false;active.showAlternatives=false;active.speechHtml='';active.skippedCurrent=false;active.tiles=[];if(active.i<active.questions.length)questionSound?.();
    if(active.i===active.questions.length){
     if(active.placement&&active.score>=PASS_SCORE){p.admitted=[...new Set([...p.admitted,active.s])];p.focus=active.s;save();}
     else if(active.refresh&&active.score>=PASS_SCORE){if(!p.reviews.includes(active.s)){p.reviews.push(active.s);save();addXP?.(10);}}
     else if(active.daily&&active.score>=PASS_SCORE){
      const day=new Date().toLocaleDateString('en-CA');
      if(p.daily!==day){p.daily=day;save();addXP?.(10);}
     }
     else if(!active.placement&&!active.review&&!active.refresh&&!active.daily){
      const attempted=active.attempted||0,pass=active.score>=Math.ceil(attempted*0.8);
      if(pass&&complete(p,active.s,active.u,active.l,sections,attempted>0)){
       if(active.skips)p.skipped.push(key(active.s,active.u,active.l));
       save();if(attempted)addXP?.(10);
      }
     }
     doneSound?.();
    }
    paint();break;
   case 'retry':activePath='';route();break;
  }
 }
 document.addEventListener('spk-speech-result',e=>{
  if(!active||!e.target.closest('.j-question')||active.answered)return;
  if(e.detail.skipped){const q=active.questions[active.i];if(q?.type==='speak'){replaceText('speak',false);paint();}return;}
  active.speechHtml=e.target.querySelector('.speech-result')?.innerHTML||'';
  answer(e.detail.pct>=70);
 });
 document.addEventListener('click',click);
 window.addEventListener('hashchange',()=>{if(!location.hash.startsWith('#journey')){stopMic();active=null;activePath='';}});
 return {route};
}
return {levels,QUESTION_COUNT,PASS_SCORE,sectionCount,refreshSession,lessonTypes,labels,norm,shuffle,parse,key,initial,cleanProgress,accessible,complete,makeQuestion,session,placement,create};
});