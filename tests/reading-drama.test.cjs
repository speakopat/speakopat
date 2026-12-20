const {test}=require('node:test'),assert=require('node:assert/strict');
const reading=require('../www/reading-more.js'),extra=require('../www/drama-extra.js').plays,original=require('../www/full-drama.js').plays;
for(const [lang,count] of [['en',54],['it',12]])test(lang+' original reading passages and answers',()=>{
 const rows=reading.build(lang);
 assert.equal(rows.length,count);assert.equal(new Set(rows.map(r=>r.id)).size,count);
 assert.deepEqual([...new Set(rows.map(r=>r.lv))],['Pre-A1','A1','A2','B1','B2','C1','C2']);
 for(const r of rows){
  assert.ok(r.fictional&&r.text.split(/\s+/).length>=15&&r.talk.length&&r.gl.length===2);
  assert.equal(r.q.length,4);
  for(const q of r.q){assert.ok(q[1]);if(q[0]==='mc'){assert.equal(new Set(q[2]).size,3);assert.equal(q[3],0);}else{assert.equal(q[0],'tf');assert.equal(typeof q[2],'boolean');assert.ok(q[3]);}}
 }
});
test('new full plays have unique IDs, complete acts, scenes and stage directions',()=>{
 assert.equal(extra.length,18);assert.equal(new Set([...original,...extra].map(p=>p.id)).size,original.length+extra.length);
 const kinds=new Set(extra.map(p=>p.kind));assert.equal(kinds.size,6);
 for(const k of kinds)assert.equal(extra.filter(p=>p.kind===k).length,3);
 for(const p of extra){assert.ok(p.acts.length>=2);for(const a of p.acts){assert.equal(a.scenes.length,2);for(const s of a.scenes){assert.ok(s.direction&&s.lines.length>=5);assert.ok(s.lines.every(([role,line])=>p.roles.includes(role)&&line));}}}
});