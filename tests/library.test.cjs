const test=require('node:test'),assert=require('node:assert/strict'),L=require('../www/library-core.js');
test('balanced choices preserve answers and distribute positions',()=>{
 const qs=Array.from({length:40},(_,i)=>['mc','Q'+i,['right','a','b','c'],0,'why']);
 const out=L.balanceQuestions(qs);const counts=[0,0,0,0];
 out.forEach((q,i)=>{assert.equal(q[2][q[3]],'right');assert.equal(q[1],qs[i][1]);counts[q[3]]++;});
 assert.deepEqual(counts,[10,10,10,10]);assert.equal(qs[0][3],0);
});
test('non multiple choice remains unchanged',()=>{const q=['gap','fill',['word'],'why'];assert.equal(L.balanceQuestions([q])[0],q);});
test('all requested categories and language pairs exist',()=>{
 assert.equal(L.modes.length,7);for(const k of ['Türk Edebiyatı','İngiliz Edebiyatı','Karşılaştırmalı Destanlar','Mitler','Romanlar','Şiirler','Türk Tiyatro Tarihi','English Drama History','Comparative Drama'])assert.ok(L.lit[k]);
});
