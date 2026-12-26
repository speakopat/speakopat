const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const www=path.join(__dirname,'..','www'),S=require('../www/shadowing.js'),text=require('../www/shadowing-data.js'),{boot}=require('./features-harness.cjs');
const levels=S.parse(text),all=levels.flatMap(l=>l.texts);
test('every level has several complete talks with stress, breathing places and Turkish',()=>{
 assert.deepEqual(levels.map(l=>l.id),['Pre-A1','A1','A2','B1','B2','C1','C2']);assert.ok(all.length>=35);assert.equal(new Set(all.map(t=>t.id)).size,all.length);
 for(const l of levels)assert.ok(l.texts.length>=4,l.id);
 for(const t of all){assert.ok(t.lines.length>=6&&t.focus&&t.tr&&t.kind,t.id);assert.ok(t.lines.some(l=>l.words.some(w=>w.p))||t.level==='Pre-A1',t.id+' nefes yeri');
  for(const l of t.lines){assert.ok(l.tr.length>2&&l.words.some(w=>w.s),t.id+': '+l.text);assert.doesNotMatch(l.text,/[*/|=]|\s{2}/,t.id);assert.ok(l.words.length<=28,t.id+' çok uzun: '+l.text);assert.match(l.text,/[.!?:"]$/,l.text);}
  const who=new Set(t.lines.map(l=>l.who));assert.ok(who.size===1||(who.size===2&&!who.has('')),t.id);}
});
test('score compares words, not spelling: numbers, short forms and missing words',()=>{
 for(const t of all)for(const l of t.lines)assert.deepEqual(S.score(l,l.text),{marks:l.words.map(()=>2),pct:100},l.text);
 const s=(a,b)=>S.score(S.lineOf(a),b);
 assert.equal(s("I'm *twenty* five years old.",'i am 25 years old').pct,100);assert.equal(s('I get up at *seven*.','I get up at 7').pct,100);assert.equal(s("It isn't working.",'it is not working').pct,100);
 const m=s('She takes her bag','she take bag');assert.deepEqual(m.marks,[2,1,0,2]);assert.ok(m.pct>50&&m.pct<80);assert.deepEqual(s('Hello there',''),{marks:[0,0],pct:0});assert.ok(s('I like green apples','the weather is cold today').pct<30);
});
test('slow speech pauses at breathing places and words keep their position',()=>{
 const l=S.lineOf('I have *breakfast* / with my family.'),a=S.spoken(l,.6),b=S.spoken(l,1);assert.equal(a.t,'I have breakfast, with my family.');assert.equal(b.t,'I have breakfast with my family.');assert.equal(a.word(a.t.indexOf('with')),3);assert.equal(b.word(0),0);assert.equal(b.word(b.t.length),5);
});
test('own text is cut into sayable sentences and the daily talk is stable',()=>{
 const l=S.own('Hello. My name is Dr. Kaya!\nHow are you?\n\n'+'word '.repeat(60));assert.deepEqual(l.slice(0,3).map(x=>x.text),['Hello.','My name is Dr. Kaya!','How are you?']);assert.ok(l.every(x=>x.words.length<=26));assert.equal(S.own('  \n ').length,0);
 assert.equal(S.daily(all,'2026-12-26'),S.daily(all,'2026-12-26'));assert.ok(new Set(Array.from({length:30},(_,i)=>S.daily(all,'2026-11-'+i).id)).size>12);
});
test('shadowing opens from Speak and is part of the offline package',()=>{
 const {ctx,features,document}=boot('en');assert.match(features.speakView('all'),/href="#shadowing"/);
 const app=document.getElementById('app');ctx.location.hash='#shadowing';features.route();assert.match(app.innerHTML,/Bugünün konuşması/);assert.equal((app.innerHTML.match(/href="#shadow\//g)||[]).length,all.length+1);
 ctx.location.hash='#shadow/ferry';features.route();assert.match(app.innerHTML,/The Last Ferry/);assert.match(app.innerHTML,/Birlikte söyle/);
 const sw=fs.readFileSync(path.join(www,'sw.js'),'utf8'),html=fs.readFileSync(path.join(www,'index.html'),'utf8');for(const f of ['shadowing.js','shadowing-data.js']){assert.ok(sw.includes("'"+f+"'"));assert.ok(html.indexOf(f)>0&&html.indexOf(f)<html.indexOf('src="app.js'));}
 assert.doesNotMatch(boot('it').features.speakView('all'),/shadowing/);
});
