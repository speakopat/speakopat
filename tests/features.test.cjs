const {test}=require('node:test');
const assert=require('node:assert/strict');
const {boot}=require('./features-harness.cjs');
const tourney=require('../www/tournament-core.js');
const games=require('../www/speaking-games.js');
let apps={};
for(const lang of ['en','it'])test(lang+' grammar, speaking and trivia banks',()=>{
 const app=apps[lang]=boot(lang),{features:f,ctx}=app,exp=ctx.SPKEXP;
 for(const u of f.U)for(const t of u.topics){
  if(t.test)continue;
  if(u.track){assert.ok(t.q.length>=5,t.id);for(const q of t.q)assert.ok(q[0]==='mc'&&q[2][q[3]]!=null,t.id);continue;}
  if(u.foundation){assert.ok(t.q.length>=150,t.id);continue;}
  const bank=exp.grammarBank(t,f.GEN,lang,ctx.SPKITGRAM);
  assert.ok(bank.length>=(lang==='en'?60:30)&&bank.length<=400,t.id+' '+bank.length);if(lang==='en'){const b=exp.pickVaried(bank,10);assert.ok(new Set(b.map(exp.baseKey)).size>=9,t.id);}
  assert.equal(new Set(bank.map(q=>exp.norm(q[1]))).size,bank.length,t.id);assert.ok(!bank.some(q=>/^(Complete the (sentence|dialogue)|Choose the (correct form|best answer)|Check the|Work with a partner|Review the sentence|Completa la frase|Scegli la)[^\n]*\n/.test(q[1])),t.id+' kopya');
  for(const q of bank){
   assert.ok(['mc','gap'].includes(q[0]),t.id);
   assert.ok(Array.isArray(q[2])&&q[2].length,t.id);
   if(q[0]==='mc')assert.ok(Number.isInteger(q[3])&&q[3]>=0&&q[3]<q[2].length,t.id);
  }
 }
 const groups=new Map();
 for(const q of f.S){const k=q.u+'|'+q.t;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(q);}
 for(const [k,group] of groups){
  const bank=exp.speakingFor(group,lang);
  const eligible=lang==='it'&&group.some(q=>q.lv!=='Pre-A1');
  assert.equal(bank.length,eligible?400:0,k);
  assert.equal(new Set(bank.map(q=>exp.norm(q.q))).size,bank.length,k);
  assert.ok(bank.every(q=>q.lv!=='Pre-A1'),k);
 }
 const bank=f.triviaBank;
 assert.equal(bank.added,400);
 assert.ok(bank.groups.find(g=>g.id==='common').indexes.length>=400);
 for(const id of ['games','films','series','sports','football','literature','teen','anime','fashion']){
  const g=bank.groups.find(x=>x.id===id);assert.ok(g&&g.indexes.length>0,id);
  for(const i of g.indexes){const q=bank.rows[i];assert.equal(new Set([q[3],...q[4]]).size,4,id);assert.ok(!q[2].startsWith('['),id);}
 }
 for(const g of bank.groups)assert.equal(new Set(g.indexes.map(i=>exp.norm(bank.rows[i][2]))).size,g.indexes.length,g.id);
 if(lang==='en')for(const id of ['games','films','series','sports','football','literature','teen'])assert.equal(bank.groups.find(g=>g.id===id).indexes.length,400,id);
 const base=f.S[0],used=new Set(),one=exp.similar(base,lang,used,5),two=exp.similar(base,lang,used,5);
 assert.equal(one.length,5);assert.equal(two.length,5);assert.equal(new Set([...one,...two]).size,10);
});
test('single elimination advances every field size, including byes',()=>{
 for(let n=2;n<=16;n++){
  const names=Array.from({length:n},(_,i)=>'Player '+i),rounds=tourney.build(names);
  let played=0;
  while(!tourney.advance(rounds)){
   let next=null;
   for(let r=0;r<rounds.length&&!next;r++)for(let m=0;m<rounds[r].length;m++){
    const match=rounds[r][m];if(match.a&&match.b&&!match.w){next=[r,m,match.a];break;}
   }
   assert.ok(next,'stalled with '+n);
   assert.equal(tourney.complete(rounds,...next,[1,0]),true);
   assert.equal(tourney.complete(rounds,...next,[1,0]),false);
   assert.ok(++played<n);
  }
  assert.equal(played,n-1);
  assert.ok(names.includes(rounds.at(-1)[0].w));
 }
});
test('duel rounds include byes and repeat cycles when requested',()=>{
 for(let n=2;n<=16;n++){
  const names=Array.from({length:n},(_,i)=>'P'+i),cycle=n%2?n:n-1;
  const matches=games.roundRobin(names,cycle*2);
  assert.equal(matches.length,Math.floor(n/2)*cycle*2);
  for(let r=1;r<=cycle*2;r++){
   const players=matches.filter(m=>m.round===r).flatMap(m=>[m.a,m.b]);
   assert.equal(new Set(players).size,players.length);
  }
  const pairs=matches.filter(m=>m.round<=cycle).map(m=>[m.a,m.b].sort().join('|'));
  assert.equal(new Set(pairs).size,n*(n-1)/2);
 }
});
test('Taboo cards have four forbidden words in both languages',()=>{
 assert.ok(games.tabooWords.length>=30);
 for(const card of games.tabooWords){assert.ok(card[0]&&card[1]);assert.equal(card[2].split(',').length,4);assert.equal(card[3].split(',').length,4);}
});
test('grammar quiz and speaking controls render',()=>{
 const {features:f,document,ctx}=apps.en,t=f.U[0].topics.find(x=>!x.test);
 assert.match(f.topic(t.id),/10-question grammar practice/);
 assert.match(f.startQuiz('bank:'+t.id),/Question 1 of 10/);
 f.speakView('all');f.showSpeak(0);
 assert.match(document.getElementById('pcard').innerHTML,/Generate similar questions/);
 ctx.location.hash='#speaking-games';f.route();
 assert.match(document.getElementById('app').innerHTML,/Speaking team battle/);
 assert.match(document.getElementById('app').innerHTML,/Forbidden words/);
});


test('classroom games complete through their controls',()=>{
 const {features:f,ctx,document,listeners}=apps.en;
 const click=listeners.click.find(x=>x.name==='click'),submit=listeners.submit.find(x=>x.name==='submit');
 const action=id=>click({target:{closest:s=>s==='[data-sg]'?{dataset:{sg:id}}:null},preventDefault(){}});
 const send=id=>submit({target:{id},preventDefault(){}});
 const set=(id,v)=>{document.getElementById(id).value=String(v)};
 const html=()=>document.getElementById('app').innerHTML;
 ctx.location.hash='#speaking-games';f.route();
 function setup(mode,names){
  action('setup:'+mode);set('sg-names',names);set('sg-topic','all');set('sg-level','all');set('sg-secs',60);set('sg-rounds',2);send('sg-setup');
 }
 function score(n){
  action('judge');for(const k of ['fluency','vocab','clarity'])set('sg-'+k,n);send('sg-judge');
 }
 setup('duel','Ada\nBen\nCem');action('duelnext');
 score(3);score(2);assert.match(html(),/Turn complete/);action('next');assert.match(html(),/Next match/);
 setup('tournament','Ada\nBen\nCem');action('match:0:0');score(2);score(2);
 assert.match(html(),/Tie break/);action('winner:0');action('next');
 assert.match(html(),/Start match/);
 action('match:1:0');score(3);score(1);action('next');assert.match(html(),/Game complete/);
 setup('team','Red | Ada, Ben\nBlue | Cem, Deniz');action('teamnext');score(3);action('next');
 assert.match(html(),/Next team turn/);
 setup('taboo','Red | Ada, Ben\nBlue | Cem, Deniz');action('teamnext');action('show');action('timer');action('correct');action('tabooend');action('next');
 assert.match(html(),/Next team turn/);action('teamnext');assert.match(html(),/Blue/);
});

test('multiple topic selection mixes only checked topics and persists',()=>{
 const {features:f,ctx,document,listeners}=apps.en;
 const topics=f.U.flatMap(u=>u.topics).filter(t=>!t.test).slice(0,3);
 const keys=topics.map(t=>ctx.SPKMULTI.topicKey(f.U.find(u=>u.topics.includes(t)).id,t.id));
 const change=listeners.change.find(x=>x.name==='change');
 const click=listeners.click.find(x=>x.name==='multiClick');
 const submit=listeners.submit.find(x=>x.name==='multiSubmit');
 const menu=f.practiceMenu();assert.match(menu,/Practice multiple topics/);
 assert.ok(menu.indexOf('id="multi-practice"')>menu.indexOf('Bir Ã¼nite ya da konu seÃ§.'));
 assert.ok(menu.indexOf('id="multi-practice"')<menu.indexOf('Endless practice'));
 for(const key of keys.slice(0,2))change({target:{dataset:{mpTopic:key},checked:true}});
 change({target:{id:'mp-count',value:'20',dataset:{}}});
 assert.equal(document.getElementById('mp-start').disabled,false);
 assert.deepEqual(JSON.parse(ctx.localStorage.getItem('spk.multiPractice')).ids,Array.from(keys.slice(0,2)));
 submit({target:{id:'multi-practice-form'},preventDefault(){}});
 assert.equal(ctx.location.hash.replace(/^#/,''),'q-custom');
 f.startQuiz('custom');
 const quiz=f.getQuiz();assert.equal(quiz.pool.length,20);
 assert.deepEqual(new Set(quiz.pool.map(x=>x.tid)),new Set(topics.slice(0,2).map(t=>t.id)));
 assert.equal(quiz.pool.filter(x=>x.tid===topics[0].id).length,10);
 click({target:{closest:()=>({dataset:{mpAction:'clear'}})},preventDefault(){}});
 assert.equal(document.getElementById('mp-start').disabled,true);
});
test('topic sampling handles duplicates, short banks and empty selections',()=>{
 const {selectQuestions}=require('../www/multi-practice.js');
 const topics=[{id:'a'},{id:'b'},{id:'empty'}];
 const banks={a:[['mc',' Same  question '],['mc','A']],b:[['mc','same question'],['mc','B']],empty:[]};
 const result=selectQuestions(topics,50,id=>banks[id],()=>0.5);
 assert.equal(result.length,3);
 assert.equal(selectQuestions([],10,()=>[]).length,0);
});

test('speaking catalog counts match browsable questions, including Cambridge style',()=>{
 for(const lang of ['en','it']){
  const {features:f}=apps[lang];
  const cat=f.spCatalog;
  for(const unit of ['all','gen']){
   for(const level of ['all','Pre-A1','A1','A2','B1','B2','C1','C2']){
    const groups=cat.list(unit,level);
    let actual=0;
    for(const g of groups)actual+=cat.rows(g.id,level).length;
    assert.equal(cat.count(unit,level),actual,lang+' '+unit+' '+level);
   }
  }
  const cambridge=cat.list('gen','all');
  assert.ok(cambridge.length>0);
  for(const g of cambridge)assert.equal(cat.rows(g.id,'all').length,g.items.length+(lang==='it'&&g.items.some(x=>x.lv!=='Pre-A1')?400:0));
  const html=f.speakView('gen');
  assert.match(html,lang==='it'?/Sfoglia le domande/:/Browse speaking questions/);
  assert.match(html,/data-sp-use=/);
 }
});
