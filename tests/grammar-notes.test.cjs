const test=require('node:test'),assert=require('node:assert/strict'),N=require('../www/grammar-notes.js');
test('ders ekleri: gerçek konular, düzgün biçim, derste yineleme yok',()=>{
 const {features:f}=require('./features-harness.cjs').boot('en'),T=new Map(f.U.flatMap(u=>u.topics.map(t=>[t.id,t])));
 for(const [id,n] of Object.entries(N.notes)){assert.ok(T.has(id),id);
  for(const r of n.rules){assert.doesNotMatch(r,/\*|undefined/,id);const st=[];for(const m of r.matchAll(/<(\/?)([bi])>/g)){if(!m[1])st.push(m[2]);else assert.equal(st.pop(),m[2],id+' '+r);}assert.equal(st.length,0,r);}
  for(const e of n.ex.concat(n.mist)){assert.equal(e.length,2,id+' '+e);assert.ok(e[0]&&e[1]);assert.notEqual(e[0],e[1],id);}
  for(const x of n.form)assert.equal(x.length,3,id+' '+x);}
 for(const u of f.U)if(!u.track&&!u.foundation)for(const t of u.topics)if(!t.test){
  assert.ok(t.rules.length>=3&&t.ex.length>=3&&(t.mist||[]).length>=2,`${u.id}:${t.id} ${t.rules.length}/${t.ex.length}/${(t.mist||[]).length}`);
  for(const l of [t.ex.map(e=>e[0]),t.mist.map(m=>m[0])])assert.equal(new Set(l).size,l.length,t.id);}
 const t=T.get('ps'),k=t.rules.length;N.attach(f.U);assert.equal(t.rules.length,k);
});
test('ders alıştırmaları: tek doğru seçenek, her konuda en az 14 farklı cümle',()=>{
 const {features:f,ctx}=require('./features-harness.cjs').boot('en'),X=ctx.SPKEXP;
 for(const u of f.U)if(!u.track&&!u.foundation)for(const t of u.topics)if(!t.test){
  for(const q of N.questions(t)){assert.ok(q[3]>=0&&q[2].length>=2&&new Set(q[2]).size===q[2].length,t.id+' '+q[1]);}
  const b=X.grammarBank(t,f.GEN,'en');assert.ok(new Set(b.map(X.baseKey)).size>=14,t.id);}
});
