const test=require('node:test'),assert=require('node:assert/strict'),X=require('../www/grammar-extra.js');
test('konu cümleleri: her konu gerçek, cevap yanlışlar arasında değil, görevler tutarlı',()=>{
 const {features:f,ctx}=require('./features-harness.cjs').boot('en'),ids=new Set(f.U.flatMap(u=>u.topics.map(t=>t.id)));
 for(const [id,l] of Object.entries(X.topics)){assert.ok(ids.has(id),id);assert.ok(l.length>=4,id);for(const it of l){assert.equal(it.s.split('___').length,2,it.s);assert.equal(new Set([it.a,...it.w]).size,4,it.s);assert.ok(it.why);}
  for(const q of X.make(id)){if(q[0]==='mc'){assert.ok(q[3]>=0,q[1]);assert.equal(new Set(q[2]).size,q[2].length,q[1]);}assert.doesNotMatch(q[1],/undefined|___.*___/);}
  for(const it of l){const k=new Set(X.make(id).map(ctx.SPKEXP.baseKey));assert.ok(k.size<=l.length+2,id+' '+[...k].join(' | '));}}
});
