(function(root,factory){const a=factory(typeof module==='object'&&module.exports?require('./deep-data.js'):root.SPKDEEPDATA);if(typeof module==='object'&&module.exports)module.exports=a;if(root)root.SPKDEEP=a;})(typeof window!=='undefined'?window:null,function(data){
'use strict';
const groups=['Verb to be','Tenses','Pronouns','Modals','Passive and causative','Adjectives and adverbs','Relative clauses','Conditionals and wishes','Conjunctions','Transitions and purpose','Gerunds and infinitives','Noun clauses and reported speech','Articles and quantifiers','Prepositions','Word order','Sentence analysis'];
const skillNames={reading:'Reading',cloze:'Cloze',completion:'Sentence completion',translation:'Translation',restatement:'Restatement',dialogue:'Dialogue',paragraph:'Paragraph completion',cohesion:'Cohesion',vocabulary:'Vocabulary',strategy:'Exam strategy',skills:'Language skills',ydt:'YDT focus',yds:'YDS focus'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function records(exam){
 const all=[...data.g.map((r,i)=>({r,id:'g-'+i,group:'g'+r[0],label:groups[+r[0]],kind:'grammar'})),
 ...data.s.map((r,i)=>({r,id:'s-'+i,group:'s'+r[0],label:skillNames[r[0]]||r[0],kind:'skills'})),
 ...data.special.filter(r=>r[0]===exam).map((r,i)=>({r,id:'x-'+i,group:'x'+exam,label:exam.toUpperCase()+' focus',kind:'exam'}))];
 return all.map((x,i)=>{
  const r=x.r,gram=x.kind==='grammar',same=y=>(y.kind==='grammar')===gram,rot=(a,n)=>{n%=a.length;return a.slice(n).concat(a.slice(0,n));};
  // Yakın konular önce gelir: çeldiriciler ilgisiz değil, gerçekten karıştırılan yapılardan seçilir.
  const near=all.filter(y=>y!==x&&same(y)&&y.group===x.group),far=all.filter(y=>y!==x&&same(y)&&y.group!==x.group);
  function choice(prompt,answer,alternatives,why,n){
   const opts=rot([answer,...new Set(alternatives.filter(v=>v&&v!==answer))].slice(0,4),n%4);
   return ['mc',prompt,opts,opts.indexOf(answer),why];
  }
  const pick=(k,n)=>[...rot(near.length?near:far,n).slice(0,2),...rot(far,n)].map(y=>y.r[k]),away=(k,n)=>rot(far,n).map(y=>y.r[k]);
  // Metne dayanan sorularda metin de sorunun içinde görünür.
  const main=gram||!/^(Which|What|How|Why|Who|Where)\b[^?]*\?$/.test(r[9])?r[9]:'“'+r[5]+'” '+r[9];
  const q=[choice(main,r[10],r.slice(11,14),r[2],i)],tam=!r[5].includes('___')&&r[0]!=='cohesion'; // boşluklu ya da fazladan cümleli metin çeviri sorusu olmaz
  if(tam)q.push(choice('Which English sentence matches this Turkish meaning? '+r[6],r[5],pick(5,i+2),r[5]+' = '+r[6],i+3),
   choice('Which Turkish meaning matches: '+r[5],r[6],pick(6,i+6),r[5]+' = '+r[6],i+2));
  if(gram)q.push(
   choice('Which sentence is correct?',r[8],[r[7],...pick(7,i)],'✗ '+r[7]+' → ✓ '+r[8]+' · '+r[3],i+1),
   choice('Which sentence has a mistake?',r[7],pick(5,i+1),'✗ '+r[7]+' → ✓ '+r[8]+' · '+r[3],i+2),
   choice('Which structure is used in this sentence? '+r[5],r[4],away(4,i+1),r[2],i),
   choice('Choose the example for the structure '+r[4]+'.',r[5],away(5,i+5),r[2],i+3));
  else if(/[çğıöşüİ]/.test(r[8])&&!/\.$/.test(r[8]))q.push(choice(r[1]+': hangisi doğru yaklaşım?',r[8],[r[7],...away(7,i)].filter(v=>/[çğıöşüİ]/.test(v)),r[3],i+1));
  const ek=x.kind==='exam'?'x-'+data.special.indexOf(r):x.id;
  for(const [n,e] of ((data.extra||{})[ek]||[]).entries())q.push(choice(e[0],e[1],e.slice(2,5),e[5],i+n*3+1));
  return {...x,title:r[1],rule:r[2],contrast:r[3],form:r[4],example:r[5],translation:r[6],wrong:r[7],fix:r[8],q};
 });
}
function attach(units){
 for(const exam of ['ydt','yds']){
  const u=units.find(x=>x.track===exam);if(!u)continue;
  for(const x of records(exam)){
   const id=exam+'-deep-'+x.id;if(u.topics.some(t=>t.id===id))continue;
   u.topics.push({id,lv:'C1',title:x.title,tr:x.label,rules:['<b>Açıklama</b> · '+esc(x.rule),'<b>Karşılaştırma</b> · '+esc(x.contrast)],
    form:[[x.title,x.form,x.example]],ex:[[x.example,x.translation],[x.fix,'Düzeltilmiş örnek']],q:x.q,deep:true});
  }
 }
}
function create({app,esc:escape,sayBtn}){
 const link=(name,h)=>'<a class="btn sm alt" href="#'+escape(h)+'">'+escape(name)+'</a>';
 function home(exam){
  const rows=records(exam||'ydt').filter(x=>exam||x.kind==='grammar'),gs=[...new Map(rows.map(x=>[x.group,x.label])).entries()];
  return '<a class="crumb" href="#learn">‹ Learn</a><h1>'+ (exam?exam.toUpperCase()+' Advanced Learn':'Grammar Library · Detailed lessons')+'</h1><p>Kuralları, örnekleri ve sık yapılan hataları konu konu çalış.</p><div class="grid">'+gs.map(([g,n])=>'<a class="card unit" href="#'+(exam?'exam-learn/'+exam:'deep-grammar')+'/group/'+g+'"><h3>'+escape(n)+'</h3><p>'+rows.filter(x=>x.group===g).length+' konu</p></a>').join('')+'</div>';
 }
 function route(){
  const h=location.hash.slice(1);let exam=null,tail='';
  if(h==='deep-grammar'||h.startsWith('deep-grammar/'))tail=h.slice('deep-grammar'.length);
  else {const m=h.match(/^exam-learn\/(ydt|yds)(.*)$/);if(!m)return false;exam=m[1];tail=m[2];}
  const base=exam?'exam-learn/'+exam:'deep-grammar',rows=records(exam||'ydt').filter(x=>exam||x.kind==='grammar');
  if(!tail)app.innerHTML=home(exam);
  else if(tail.startsWith('/group/')){
   const group=tail.slice(7),list=rows.filter(x=>x.group===group);
   app.innerHTML='<a class="crumb" href="#'+base+'">‹ All topics</a><h1>'+escape(list[0]?.label||'Topics')+'</h1><div class="grid">'+list.map(x=>'<a class="card unit" href="#'+base+'/lesson/'+x.id+'"><h3>'+escape(x.title)+'</h3><p>'+escape(x.rule)+'</p></a>').join('')+'</div>';
  }else if(tail.startsWith('/lesson/')){
   const x=rows.find(r=>r.id===tail.slice(8));if(!x)return false;
   const tid=(exam||'ydt')+'-deep-'+x.id;
   app.innerHTML='<a class="crumb" href="#'+base+'/group/'+x.group+'">‹ '+escape(x.label)+'</a><h1>'+escape(x.title)+'</h1>'+
    '<article class="qcard"><h2>Konu anlatımı</h2><p>'+escape(x.rule)+'</p><h2>Karşılaştırma</h2><p>'+escape(x.contrast)+'</p><h2>Yapı</h2><p><code>'+escape(x.form)+'</code></p></article>'+
    '<h2>Örnek</h2><p>'+escape(x.example)+' '+(sayBtn?sayBtn(x.example):'')+'</p><p class="muted">'+escape(x.translation)+'</p>'+
    '<h2>Sık yapılan hata</h2><p><s>'+escape(x.wrong)+'</s> → '+escape(x.fix)+'</p><div class="row sec">'+link('Alıştırma','q-bank:'+tid)+'</div>';
  }else return false;
  window.scrollTo(0,0);return true;
 }
 function supplement(unit){
  const map={0:[0],1:[1],2:[2],3:[3],4:[4],5:[5],6:[6],7:[7],8:[8],9:[9],10:[10],11:[11],12:[12],13:[1,7,13],14:[1,5,14],15:[4,6,7,9,10,11,15]};
  if(!unit||unit.track||!map[unit.n])return '';
  const rows=records('ydt').filter(x=>x.kind==='grammar'&&map[unit.n].includes(Number(x.r[0])));
  return '<section class="sec"><h2>Detaylı konu anlatımları</h2>'+rows.map(x=>
   '<details class="card sec"><summary><b>'+escape(x.title)+'</b></summary><p>'+escape(x.rule)+'</p><p>'+escape(x.contrast)+'</p>'+
   '<p><code>'+escape(x.form)+'</code></p><p>'+escape(x.example)+' · '+escape(x.translation)+'</p>'+
   '<p><s>'+escape(x.wrong)+'</s><br>✓ '+escape(x.fix)+'</p>'+link('Konu ve alıştırma','deep-grammar/lesson/'+x.id)+'</details>').join('')+'</section>';
 }
 function enhance(){if(location.hash!=='#learn'||app.querySelector('[data-deep-links]'))return;
  const title=app.querySelector('h1');if(title)title.insertAdjacentHTML('afterend','<div class="row sec" data-deep-links>'+link('Grammar Library · Detaylı anlatım','deep-grammar')+link('YDT Advanced Learn','exam-learn/ydt')+link('YDS Advanced Learn','exam-learn/yds')+'</div>');
 }
 return {route,enhance,supplement};
}
return {groups,records,attach,create};
});
