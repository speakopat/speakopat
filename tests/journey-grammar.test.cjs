const {test}=require('node:test');
const assert=require('node:assert/strict');
const j=require('../www/journey'),data=require('../www/journey-data');
const g=require('../www/grammar-guide'),map=require('../www/grammar-map');
const p=require('../www/phrasal'),pv=require('../www/phrasal-data');
const pre=require('../www/speaking-prea1'),exp=require('../www/question-expansion');
const {boot}=require('./features-harness.cjs');
const sections=j.parse(data);
test('Journey has complete parallel sections and varied lesson types',()=>{
 assert.deepEqual(sections.map(s=>s.level),['Pre-A1','A1','A2','B1','B2','C1','C2']);
 for(const s of sections){assert.equal(s.units.length,3);for(const u of s.units){
  assert.equal(u.pairs.length,6);assert.ok(u.grammar.en&&u.grammar.it);
  for(const pair of u.pairs)assert.ok(pair.en&&pair.it&&pair.tr);
  for(const lang of ['en','it'])for(let l=0;l<5;l++){
   const session=j.session(sections,lang,sections.indexOf(s),u.id,l,()=>0.41);
   assert.equal(session.questions.length,5);
   for(const q of session.questions){assert.ok(q.target&&q.translation);if(q.options){assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert.ok(q.options.includes(q.translation));}}
  }
 }}
});
test('Journey unlocks sequentially, awards once and preserves placement',()=>{
 const state=j.initial();assert.equal(j.accessible(state,0,0,1,sections),false);
 assert.equal(j.complete(state,0,0,1,sections),false);
 for(let u=0;u<3;u++)for(let l=0;l<5;l++)assert.equal(j.complete(state,0,u,l,sections),true);
 assert.equal(state.xp,150);assert.ok(state.admitted.includes(1));
 assert.equal(j.complete(state,0,0,0,sections),false);assert.equal(state.xp,150);
 assert.equal(j.accessible(state,1,0,0,sections),true);
 assert.equal(j.placement(sections,'it',2).questions.length,5);
 assert.equal(j.placement(sections,'en',0),null);
 assert.deepEqual(j.cleanProgress(null),j.initial());
});
test('Detailed grammar has twelve English units and all three stages in both languages',()=>{
 for(const lang of ['en','it']){
  const {features}=boot(lang),c=g.build(map,features.U,lang);
  assert.equal(new Set(c.entries.map(e=>e.id)).size,c.entries.length);
  for(const stage of g.stages)assert.ok(c.entries.some(e=>g.stage(e.lv)===stage));
  for(const e of c.entries){assert.ok(e.t.rules?.length,e.id);assert.ok(e.t.ex?.length,e.id);assert.ok(e.t.q?.length,e.id);}
  if(lang==='en'){assert.equal(c.books.length,12);assert.ok(c.books.every(b=>b.entries.length>=7));assert.ok(c.entries.some(e=>e.title==='Verb to be: sorular'));}
 }
});
test('Phrasal verbs offer examples and usable quizzes at all levels',()=>{
 const rows=p.parse(pv);assert.ok(rows.length>=80);
 assert.equal(new Set(rows.map(x=>x.id)).size,rows.length);
 for(const lv of p.levels){
  assert.ok(rows.some(x=>x.lv===lv));
  for(const q of p.quiz(rows,lv,()=>0.42)){
   assert.equal(new Set(q.options).size,4);
   assert.ok(q.options.includes(rows[q.id].tr));assert.ok(rows[q.id].example&&rows[q.id].translation);
  }
 }
});
test('Pre-A1 speaking uses curated prompts without advanced generated variants',()=>{
 for(const lang of ['en','it']){
  const topics=pre.rows(lang),items=[];pre.apply(items,lang);
  assert.ok(topics.length>=15);assert.equal(items.length,topics.length*8);
  for(const t of topics)assert.equal(exp.speakingFor(items.filter(x=>x.t===t.t),lang).length,0);
  const seen=new Set();const first=pre.similar(topics[0].t,lang,seen,3),second=pre.similar(topics[0].t,lang,seen,3);
  assert.equal(new Set([...first,...second]).size,6);
 }
});