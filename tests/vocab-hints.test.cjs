const test=require('node:test'),assert=require('node:assert/strict');
const H=require('../www/vocab-hints.js');
const {boot}=require('./features-harness.cjs');
test('same-initial vocabulary choices are distinct and never give away the answer',()=>{
 const idx=H.index(['apple','apricot','animal','answer','book']);
 const options=H.choices('Apple',idx,()=>0.5);
 assert.equal(options.length,4);assert.equal(new Set(options).size,4);
 assert.ok(options.every(w=>H.initial(w)==='a'));assert.ok(options.includes('apple'));
 assert.equal(H.choices('xylophone',idx),null);
});
test('spelling options retain the hint and exclude known alternative words',()=>{
 const idx=H.index(['receive','recipe','receivee']);
 const options=H.spelling('receive',idx,()=>0.42);
 assert.ok(options.length>=3);assert.equal(new Set(options).size,options.length);
 assert.ok(options.every(w=>H.initial(w)==='r'));assert.ok(options.includes('receive'));
 assert.ok(!options.includes('receivee'));assert.match(H.hint('Complete: ___','receive'),/First letter: r/);
});
for(const lang of ['en','it'])test(lang+' vocabulary and spelling questions use matching initials',()=>{
 const f=boot(lang).features;
 for(const make of [f.vQs,f.vSpell,f.vSent]){
  let count=0;
  for(const level of f.V.slice(0,3))for(const set of level.sets.slice(0,3))for(const q of make(set)){
   count++;assert.equal(q[0],'mc');assert.ok(q[2][q[3]]);
   assert.equal(new Set(q[2]).size,q[2].length);
   assert.ok(q[2].every(w=>H.initial(w)===H.initial(q[2][q[3]])));
   assert.match(q[1],/First letter:|Prima lettera:/);
  }
  assert.ok(count>0);
 }
});
