const {test}=require('node:test'),assert=require('node:assert/strict');
const j=require('../www/journey'),data=require('../www/journey-data'),topics=require('../www/journey-topics');
const g=require('../www/grammar-guide'),map=require('../www/grammar-map'),curr=require('../www/grammar-curriculum');
const speech=require('../www/speech-feedback'),{boot}=require('./features-harness.cjs');
const sections=j.parse(data);
test('Journey follows 8 core sections plus C1 and C2',()=>{
 assert.deepEqual(sections.map(s=>s.units.length),[10,30,30,60,255,260,180,180,180,180]);
 assert.equal(sections.slice(0,8).reduce((n,s)=>n+s.units.length,0),1005);
 assert.equal(sections.reduce((n,s)=>n+s.units.length,0),1365);
 for(const s of sections){assert.equal(new Set(s.units.map(u=>u.title.tr)).size,s.units.length);
  for(const u of s.units){assert.ok(u.pairs.length>=10);for(const p of u.pairs)assert.ok(p.en&&p.it&&p.tr);}
 }
});
test('Lessons, placement and refresh have ten questions in both languages',()=>{
 for(const lang of ['en','it'])for(let s=0;s<sections.length;s++){
  for(const l of [0,1,2,3,4]){
   const a=j.session(sections,lang,s,0,l,()=>0.41);assert.equal(a.questions.length,10);
   assert.equal(new Set(a.questions.map(q=>q.ref)).size,10);
   for(const q of a.questions){assert.ok(q.target&&q.translation);if(q.options){assert.equal(new Set(q.options).size,4);assert.ok(q.options.includes(q.translation));}}
  }
  assert.equal(j.refreshSession(sections,lang,s).questions.length,10);
  if(s)assert.equal(j.placement(sections,lang,s).questions.length,10);
 }
});
test('Progress unlocks sequentially and skipped lessons do not earn XP',()=>{
 const p=j.initial();assert.equal(j.accessible(p,0,0,1,sections),false);
 assert.equal(j.complete(p,0,0,1,sections),false);
 assert.equal(j.complete(p,0,0,0,sections,false),true);assert.equal(p.xp,0);
 assert.equal(j.complete(p,0,0,0,sections),false);
 for(let u=0;u<sections[0].units.length;u++)for(let l=0;l<5;l++)j.complete(p,0,u,l,sections);
 assert.ok(p.admitted.includes(1));assert.equal(p.xp,490);
 assert.equal(j.accessible(p,1,0,0,sections),true);
});
test('Grammar libraries have 0–15 units in all three stages',()=>{
 for(const lang of ['en','it']){
  const {features}=boot(lang);const c=g.build(map,features.U,lang);
  assert.ok(c.entries.length>40);
  if(lang==='en'){
   const groups=curr.trim().split('@').slice(1);
   assert.equal(groups.length,3);
   for(const group of groups){const [, ...rows]=group.trim().split('\n');
    assert.deepEqual(rows.map(r=>+r.split('|')[0]),Array.from({length:16},(_,i)=>i));
    for(const row of rows)assert.ok(row.split('|').length===9);
   }
  }
 }
});
test('Speech feedback aligns words and reports possible IPA contrasts',()=>{
 const dict={thin:'θ ɪ n',sin:'s ɪ n',ship:'ʃ ɪ p',sheep:'ʃ i p'};
 assert.equal(speech.rating(80),4);
 const [d]=speech.differences('thin ship','sin ship',w=>dict[w]||'');
 assert.deepEqual(d.contrast,['θ','s']);assert.equal(d.ipa,'θ ɪ n');
 assert.equal(speech.differences('ship','ship',w=>dict[w]||'').length,0);
 assert.equal(speech.italianApprox('ciao'),'tʃ a o');
 assert.match(speech.widget('test','read'),/Atla/);
 assert.ok(!speech.feedback([{word:'<script>',ipa:'x',heard:null}]).includes('<script>'));
});