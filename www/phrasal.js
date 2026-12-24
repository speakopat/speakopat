(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKPHRASAL=api;})(typeof window!=='undefined'?window:null,function(){
'use strict';
const levels=['A1','A2','B1','B2','C1','C2'];
const patterns={S:'Ayrılabilir',I:'Ayrılmaz veya nesnesiz'};
function parse(source){
 const rows=[];let lv='';
 for(const line of source.trim().split('\n')){
  if(line[0]==='@'){lv=line.slice(1);continue;}
  const [verb,tr,pattern,example,translation]=line.split('|');
  if(!levels.includes(lv)||!patterns[pattern]||!translation)throw Error('Invalid phrasal verb: '+line);
  rows.push({id:rows.length,lv,verb,tr,pattern,example,translation});
 }
 return rows;
}
function quiz(rows,level,random=Math.random){
 const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
 const pool=rows.filter(x=>level==='all'||x.lv===level);
 return shuffle(pool).slice(0,10).map(x=>{
  const wrong=[...new Set(rows.filter(y=>y.tr!==x.tr).map(y=>y.tr))];
  return {id:x.id,options:shuffle([x.tr,...shuffle(wrong).slice(0,3)])};
 });
}
function create({app,esc,speak,rows,startSound,questionSound,answerSound}){
 let level='all',query='',session=null,path='';
 const link=(t,p,cls='btn alt')=>'<a class="'+cls+'" href="#phrasal'+(p?'/'+p:'')+'">'+esc(t)+'</a>';
 function home(){
  return '<a class="crumb" href="#vocab">‹ Vocabulary</a><h1>Phrasal verbs</h1><p class="muted">Seviyeye göre anlamları ve örnekleri öğren. Ayrılabilir yapılarda zamir araya gelir: turn it off.</p>'+
   '<div class="row sec"><label>Seviye <select id="pv-level">'+['all',...levels].map(l=>'<option value="'+l+'" '+(l===level?'selected':'')+'>'+l+'</option>').join('')+'</select></label>'+
   '<input id="pv-search" placeholder="Fiil veya anlam ara" value="'+esc(query)+'">'+link('Alıştırma','quiz/'+level,'btn')+'</div><div id="pv-list" class="grid">'+
   rows.map(r=>'<article class="card pv-card" data-pv-id="'+r.id+'"><span class="chip">'+r.lv+' · '+patterns[r.pattern]+'</span><h3>'+esc(r.verb)+'</h3><b>'+esc(r.tr)+'</b><p>'+esc(r.example)+' <button class="btn sm alt" data-pv-say="'+r.id+'">🔊</button></p><p class="muted">'+esc(r.translation)+'</p></article>').join('')+'</div><p id="pv-empty" hidden>Sonuç bulunamadı.</p>';
 }
 function filter(){
  let n=0;for(const el of document.querySelectorAll('[data-pv-id]')){
   const r=rows[+el.dataset.pvId],q=query.toLocaleLowerCase();
   el.hidden=!((level==='all'||r.lv===level)&&[r.verb,r.tr,r.example].some(x=>x.toLocaleLowerCase().includes(q)));if(!el.hidden)n++;
  }
  const empty=document.getElementById('pv-empty');if(empty)empty.hidden=!!n;
 }
 function renderQuiz(){
  if(!session)return home();
  if(session.i>=session.items.length)return '<h1>Phrasal verbs · Sonuç</h1><p>'+session.score+' / '+session.items.length+' doğru</p>'+
   '<button class="btn" data-pv-retry>Tekrar dene</button>'+' '+link('Listeye dön','');
  const item=session.items[session.i],r=rows[item.id];
  return '<div class="j-summary"><h1 style="font-size:inherit;margin:0">Phrasal verbs</h1><span>'+ (session.i+1)+' / '+session.items.length+'</span></div><h2>'+esc(r.verb)+'</h2><p>'+esc(r.example)+' <button class="btn sm alt" data-pv-say="'+r.id+'">🔊</button></p><p>Bu kullanımın anlamı nedir?</p>'+
   '<div class="j-options">'+item.options.map((o,i)=>'<button class="btn alt" data-pv-answer="'+i+'" '+(session.answered?'disabled':'')+'>'+esc(o)+'</button>').join('')+'</div>'+
   (session.answered?'<div class="j-feedback"><b>'+(session.ok?'Doğru!':'Doğru yanıt: '+esc(r.tr))+'</b><p>'+esc(r.translation)+'</p><button class="btn" data-pv-next>Devam</button></div>':'')+
   '<p>'+link('Listeye dön','')+'</p>';
 }
 function route(){
  const h=location.hash.slice(1);if(h!=='phrasal'&&!h.startsWith('phrasal/'))return false;
  if(path!==h){path=h;session=null;const [,mode,lv]=h.split('/');if(mode==='quiz'&&['all',...levels].includes(lv)){session={level:lv,items:quiz(rows,lv),i:0,score:0,answered:false};startSound?.();}}
  app.innerHTML=session?renderQuiz():home();if(!session)filter();
  document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t==='vocab'));window.scrollTo(0,0);return true;
 }
 document.addEventListener('input',e=>{if(e.target.id==='pv-search'){query=e.target.value;filter();}});
 document.addEventListener('change',e=>{
  if(e.target.id!=='pv-level')return;level=e.target.value;
  const a=[...app.querySelectorAll('a')].find(x=>x.textContent==='Alıştırma');if(a)a.href='#phrasal/quiz/'+level;filter();
 });
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-pv-say],[data-pv-answer],[data-pv-next],[data-pv-retry]');if(!b||!location.hash.startsWith('#phrasal'))return;
  if(b.dataset.pvSay!==undefined){speak(rows[+b.dataset.pvSay].example);return;}
  if(!session)return;
  if(b.hasAttribute('data-pv-retry')){const level=session.level;session={level,items:quiz(rows,level),i:0,score:0,answered:false};app.innerHTML=renderQuiz();return;}
  if(b.dataset.pvAnswer!==undefined&&!session.answered){
   const q=session.items[session.i];session.ok=q.options[+b.dataset.pvAnswer]===rows[q.id].tr;session.answered=true;if(session.ok)session.score++;answerSound?.(session.ok);app.innerHTML=renderQuiz();return;
  }
  if(b.hasAttribute('data-pv-next')&&session.answered){session.i++;session.answered=false;if(session.i<session.items.length)questionSound?.();app.innerHTML=renderQuiz();}
 });
 window.addEventListener('hashchange',()=>{if(!location.hash.startsWith('#phrasal')){path='';session=null;}});
 return {route};
}
return {levels,patterns,parse,quiz,create};
});