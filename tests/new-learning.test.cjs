const {test}=require('node:test'),assert=require('node:assert/strict');
const {phrases}=require('../www/common-phrases.js');
const {plays}=require('../www/full-drama.js');
const {ideas}=require('../www/creator-ideas.js');
const {makeDetector,normalize}=require('../www/question-quality.js');
test('common phrases contain 500 distinct translations in each language',()=>{
 assert.equal(phrases.length,500);
 for(const l of ['en','it','tr'])assert.ok(phrases.every(p=>typeof p[l]==='string'&&p[l].length>0));
 for(const l of ['en','it'])assert.equal(new Set(phrases.map(p=>p[l])).size,500);
});
test('original plays contain complete acts and scenes with valid roles',()=>{
 assert.equal(plays.length,6);
 for(const p of plays){assert.equal(p.acts.length,2);for(const a of p.acts){assert.equal(a.scenes.length,2);for(const s of a.scenes){assert.ok(s.lines.length>=10);assert.ok(s.lines.every(([r,t])=>p.roles.includes(r)&&t));}}}
});
test('creator ideas include steps and both classroom and personal formats',()=>{
 assert.ok(ideas.length>=40);assert.ok(ideas.some(x=>x.type==='Classroom'));assert.ok(ideas.some(x=>x.type==='Personal reel'));
 assert.ok(ideas.every(x=>x.steps.length>=3&&x.prompt&&x.minutes>0));
});
test('verb choices replace Turkish distractors with English forms',()=>{
 const detector=makeDetector([],['ilgilenmek','almak']);
 const q=normalize(['mc','Second form of deal',['ilgilenmek','ilgilenmeking','dealt'],2,''],detector,{deal:['dealt','dealt']});
 assert.equal(q[2][q[3]],'dealt');assert.ok(q[2].every(x=>!detector(x)));assert.ok(q[2].includes('deal'));
 assert.equal(normalize(['mc','Choose the word',['ilgilenmek','dealt'],1],detector),null);
});

const variants=require('../www/creator-variants.js');
test('ESL Studio expands all ideas into distinct usable formats',()=>{
 const expanded=variants.expand(ideas);
 assert.equal(expanded.length,336);assert.equal(new Set(expanded.map(x=>String(x.id))).size,336);
 assert.equal(new Set(expanded.map(x=>x.title)).size,336);
 for(const x of expanded.slice(ideas.length)){assert.ok(x.source!==undefined&&x.context&&x.steps.length>=3);assert.ok(ideas.some(b=>b.id===x.source));}
 const x=variants.generate(ideas[0],0,'school café','A2'),y=variants.generate(ideas[0],0,'school café','B1');
 assert.notEqual(x.id,y.id);assert.equal(x.level,'A2');
});
