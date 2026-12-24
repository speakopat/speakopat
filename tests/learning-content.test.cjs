const {test}=require('node:test'),assert=require('node:assert/strict');
const reading=require('../www/reading-interest.js'),history=require('../www/ataturk-data.js'),deep=require('../www/deep-library.js'),speech=require('../www/speech-input.js');
test('Interest reading covers eight topics in both languages with valid options and sources',()=>{
 for(const lang of ['en','it']){
  const rs=reading.build(lang);assert.equal(rs.length,48);assert.equal(new Set(rs.map(r=>r.id)).size,48);
  assert.equal(new Set(rs.map(r=>r.topic)).size,8);
  for(const r of rs){assert.ok(r.text&&r.gl.length&&r.q.length===3);if(!r.fictional)assert.match(r.source,/^https:\/\//);
   for(const q of r.q){assert.equal(q[2].length,4,r.id);assert.equal(new Set(q[2]).size,4,r.id);assert.ok(q[3]>=0&&q[3]<4,r.id);}}
 }
});
test('Understanding Atatürk is chronological and every lesson has source and practice',()=>{
 assert.equal(history.lessons.length,28);assert.equal(history.lessons[0].period,'1881');assert.match(history.lessons.at(-1).period,/1938/);
 for(const l of history.lessons){assert.equal(l.paragraphs.length,2);assert.match(l.source,/^https:\/\//);
  const qs=history.questions(l);assert.equal(qs.length,3);
  for(const q of qs){assert.equal(new Set(q.options).size,4,l.title);assert.ok(q.correct>=0&&q.correct<4,l.title);}}
});
test('Separate exam libraries attach idempotently with at least five valid questions per topic',()=>{
 const units=[{track:'ydt',topics:[]},{track:'yds',topics:[]}];deep.attach(units);deep.attach(units);
 for(const u of units){assert.equal(u.topics.length,56);assert.equal(new Set(u.topics.map(t=>t.id)).size,56);
  for(const t of u.topics){assert.ok(t.q.length>=5,t.id+' '+t.q.length);assert.equal(new Set(t.q.map(q=>q[1]+q[2][q[3]])).size,t.q.length,t.id);assert.ok(t.q.every(q=>q[4]),t.id);for(const q of t.q){assert.equal(q[0],'mc');assert.equal(q[2].length,4,t.id);assert.equal(new Set(q[2]).size,4,t.id);assert.ok(q[3]>=0&&q[3]<4,t.id);}}}
});
test('Speech input accepts interim results and surfaces permission failures',async()=>{
 class Interim{start(){queueMicrotask(()=>{const r=[{transcript:'hello',confidence:0}];r.isFinal=false;this.onresult({results:[r]});this.onend();});}abort(){}}
 assert.deepEqual(await speech.listen(Interim,'en-GB',null),[{t:'hello',c:0}]);
 class Denied{start(){queueMicrotask(()=>this.onerror({error:'not-allowed'}));}abort(){}}
 await assert.rejects(speech.listen(Denied,'en-GB',null),e=>e==='not-allowed');
 assert.match(speech.message('network'),/bağlanılamadı/);
});
