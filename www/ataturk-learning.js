(function(root,factory){const a=factory(typeof module==='object'&&module.exports?require('./ataturk-data.js'):root.SPKATATURKDATA);if(typeof module==='object'&&module.exports)module.exports=a;if(root)root.SPKATATURK=a;})(typeof window!=='undefined'?window:null,function(data){
'use strict';
function create({app,esc,refresh,store,startSound,questionSound,answerSound,doneSound}){
 const key='ataturk-learning-v1';let run=null;
 const read=()=>{try{return store.get(key,{})||{};}catch(e){return {};}};
 const save=p=>store.set(key,p);
 const link=(label,hash,cls='alt')=>'<a class="btn sm '+cls+'" href="#'+esc(hash)+'">'+esc(label)+'</a>';
 const lesson=id=>data.lessons.find(l=>String(l.id)===String(id));
 function home(){
  const progress=read(),done=data.lessons.filter(l=>progress[l.id]).length;
  return '<a class="crumb" href="#learn">‹ Learn</a><h1>Understanding Atatürk</h1><p>Explore Mustafa Kemal Atatürk’s life and the history of the Turkish Republic through English reading and practice.</p>'+
  '<div class="qcard"><b>Learning journey · '+done+' / '+data.lessons.length+' lessons completed</b><div class="bar"><i style="width:'+Math.round(done/data.lessons.length*100)+'%"></i></div></div>'+
  '<div class="grid sec">'+data.lessons.map(l=>'<a class="card unit" href="#ataturk-lesson/'+l.id+'"><span class="n">Lesson '+(l.id+1)+' · '+esc(l.period)+'</span><h3>'+esc(l.title)+'</h3><p>'+(progress[l.id]?'✓ Practice completed':'Read and practise')+'</p></a>').join('')+'</div>';
 }
 function view(l){
  return '<a class="crumb" href="#understanding-ataturk">‹ Understanding Atatürk</a><h1>'+esc(l.title)+'</h1><p class="muted">Lesson '+(l.id+1)+' · '+esc(l.period)+'</p>'+
   '<article class="qcard">'+l.paragraphs.map(p=>'<p>'+esc(p)+'</p>').join('')+'</article>'+
   '<h2>Vocabulary</h2><p><b>'+esc(l.word)+'</b> · '+esc(l.definition)+'</p>'+
   '<p><a href="'+esc(l.source)+'" target="_blank" rel="noopener noreferrer">Historical source ↗</a></p>'+
   '<div class="row sec">'+link('Start practice','ataturk-practice/'+l.id,'')+
   (l.id+1<data.lessons.length?link('Next lesson','ataturk-lesson/'+(l.id+1)):'')+'</div>';
 }
 function practice(l){
  if(!run||run.id!==l.id){run={id:l.id,i:0,score:0,answer:null,qs:data.questions(l).map(q=>{const b=(typeof window!=='undefined'?window.SPKLIB:require('./library-core.js')).shuffleQuestion(['mc',q.q,q.options,q.correct]);return {...q,options:b[2],correct:b[3]};})};startSound?.();}
  if(run.i>=run.qs.length)return '<a class="crumb" href="#understanding-ataturk">‹ Understanding Atatürk</a><h1>Practice complete</h1><p>'+run.score+' / '+run.qs.length+' correct</p>'+
   '<button class="btn" data-ataturk="restart">Try again</button> '+(l.id+1<data.lessons.length?link('Next lesson','ataturk-lesson/'+(l.id+1)):'')+' '+link('All lessons','understanding-ataturk');
  const q=run.qs[run.i],answered=run.answer!==null;
  return '<a class="crumb" href="#ataturk-lesson/'+l.id+'">‹ Read lesson</a><h1>Practice · '+esc(l.title)+'</h1><p class="muted">Question '+(run.i+1)+' / '+run.qs.length+'</p>'+
   '<div class="qcard"><h2>'+esc(q.q)+'</h2><div class="opts">'+q.options.map((o,i)=>'<button class="opt" data-ataturk="answer" data-index="'+i+'" '+(answered?'disabled':'')+'>'+esc(o)+'</button>').join('')+'</div>'+
   (answered?'<p role="status">'+(run.answer===q.correct?'Correct. ':'Try to remember. ')+esc(q.explanation)+'</p><button class="btn" data-ataturk="next">Continue</button>':'')+'</div>';
 }
 function route(){
  const h=location.hash.slice(1);let html;
  if(h==='understanding-ataturk'){run=null;html=home();}
  else {const m=h.match(/^ataturk-(lesson|practice)\/(\d+)$/);if(!m)return false;const l=lesson(m[2]);if(!l)return false;
   if(m[1]==='lesson'){run=null;html=view(l);}else html=practice(l);}
  app.innerHTML=html;window.scrollTo(0,0);return true;
 }
 function enhance(){
  if(location.hash!=='#learn'||app.querySelector('[data-ataturk-link]'))return;
  const title=app.querySelector('h1');if(title)title.insertAdjacentHTML('afterend','<div class="row sec" data-ataturk-link>'+link('Understanding Atatürk','understanding-ataturk','')+'</div>');
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-ataturk]');if(!b||!run)return;
  if(b.dataset.ataturk==='answer'&&run.answer===null){run.answer=Number(b.dataset.index);if(run.answer===run.qs[run.i].correct)run.score++;answerSound?.(run.answer===run.qs[run.i].correct);}
  else if(b.dataset.ataturk==='next'&&run.answer!==null){run.i++;run.answer=null;if(run.i===run.qs.length){const p=read();p[run.id]=true;save(p);doneSound?.();}else questionSound?.();}
  else if(b.dataset.ataturk==='restart')run=null;else return;
  refresh();
 });
 return {route,enhance};
}
return {create,lessons:data.lessons,questions:data.questions};
});
