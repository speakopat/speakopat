const test=require('node:test'),assert=require('node:assert/strict');
const next=require('../www/learn-next.js');
const {boot}=require('./features-harness.cjs');
test('Learn follows displayed unit order, skipping unit tests and respecting tracks',()=>{
 const {features:{U,LU}}=boot('en');
 const be=U.find(u=>u.foundation),u1=U.find(u=>u.id==='u1');
 assert.equal(next.next(U,LU,be.topics.at(-1).id).topic.id,u1.topics[0].id);
 const last=u1.topics.filter(t=>!t.test).at(-1);
 assert.equal(next.next(U,LU,last.id).unit.id,'u2');
 assert.equal(next.next(U,LU,'test-u1'),null);
 const ydt=U.find(u=>u.track==='ydt');
 assert.equal(next.next(U,LU,ydt.topics.at(-1).id),null);
 const el=LU.find(u=>u.id==='el01');
 assert.equal(next.next(U,LU,el.topics.at(-1).id).unit.id,'el02');
 const tr=LU.find(u=>u.id==='tr14');
 assert.equal(next.next(U,LU,tr.topics.at(-1).id),null);
 assert.equal(next.next(U,LU,'g:mix'),null);
});
test('Topic practice results link to the next Learn lesson, including bank quizzes',()=>{
 const {features:f}=boot('en');
 const t=f.U.find(u=>u.id==='u1').topics[0];
 for(const key of [t.id,'bank:'+t.id]){
  f.startQuiz(key);const q=f.getQuiz();q.res=q.pool.map(()=>true);
  const html=f.quizEnd();assert.match(html,/data-learn-next/);
  assert.ok(html.includes('href="#t-'+next.next(f.U,f.LU,t.id).topic.id+'"'));
 }
 f.startQuiz('g:mix');const q=f.getQuiz();q.res=q.pool.map(()=>true);
 assert.doesNotMatch(f.quizEnd(),/data-learn-next/);
});
