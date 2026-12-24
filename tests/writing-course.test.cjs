const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const www=path.join(__dirname,'..','www'),A=require('../www/writing-course.js'),{boot}=require('./features-harness.cjs');
const texts=[1,2,3].map(i=>require(`../www/writing-course-${i}.js`)),fixed=require('../www/writing-samples-1.js'),packs=[2,3].map(i=>require(`../www/writing-samples-${i}.js`));
const levels=A.parse(texts.join('\n')),lessons=levels.flatMap(l=>l.lessons);
test('course runs from Pre-A1 to C2 and every lesson is complete',()=>{
 assert.deepEqual(levels.map(l=>l.id),['Pre-A1','A1','A2','B1','B2','C1','C2']);assert.ok(lessons.length>=47);assert.equal(new Set(lessons.map(l=>l.id)).size,lessons.length);
 for(const l of lessons){
  assert.ok(l.body.some(b=>b.t==='p')&&l.body.filter(b=>b.t==='ex').length>=2,l.id+' anlatım');assert.ok(l.model.parts.length>=3,l.id+' örnek');assert.ok(l.wrong.length>=2&&l.check.length>=2,l.id);
  assert.ok(l.ex.length>=5&&['Q','O','F'].every(k=>l.ex.some(e=>e.k===k)),l.id+' alıştırma');
  for(const e of l.ex){if(e.k==='Q')assert.equal(new Set(e.opts).size,e.opts.length,l.id+' '+e.q);if(e.k==='O')assert.ok(new Set(e.items).size>=3,l.id);if(e.k==='F'){assert.equal(A.grade(e,e.ok[0]),'ok');assert.notEqual(A.grade(e,e.given),'ok',l.id+': verilen cümle zaten doğru sayılıyor');}}
  assert.doesNotThrow(()=>A.check('I am here.',l.task),l.id);
 }
});
test('writing check finds simple form errors and accepts a clean text',()=>{
 const task={min:5,max:40,rules:['cap','end','link:1','formal','need:because']},bad=A.check("my dog is nice. i don't like stuff",task),ok=A.check('I walk every day because it is healthy. However, Dr. Kaya prefers to swim at 7 p.m. on Mondays.',task);
 assert.ok(bad.filter(x=>!x.ok).length>=4);assert.deepEqual(ok.filter(x=>!x.ok),[]);
 assert.equal(A.check("Hi Tom,\n\nHow are you? I am fine.\n\nLove,\n\nAda",{min:3,max:30,rules:['cap','end','need:?']}).every(x=>x.ok),true);
 assert.equal(A.grade({ok:['It is Monday.']},'it is monday'),'near');assert.equal(A.grade({ok:["It's cold."]},'It’s  cold.'),'ok');
});
test('every writing topic on the site gets a sample of the right length, and another version differs',()=>{
 const {features,ctx}=boot('en'),W=features.W,s=A.sampler(fixed,packs);assert.ok(W.length>5000);
 for(const w of W){
  const a=s.make(w,0),b=s.make(w,1);assert.ok(a,'örnek yok: '+w.p);assert.notEqual(a.text,b.text,w.p);assert.doesNotMatch(a.text+b.text,/[[\]{}|]|undefined|\s{3}|[a-z]\.\s*\.(?!\.)/,w.p);
  const m=w.w.match(/(\d+)-(\d+)/);if(!/sent/.test(w.w)&&!/, answer this\. /.test(w.p))for(const x of [a,b])assert.ok(x.words>=+m[1]&&x.words<=+m[2]*1.03+1,w.w+' ≠ '+x.words+': '+w.p);
  assert.doesNotMatch(w.p,/ a app\b|(Homework|Fast food) do /);
 }
 for(const ty of new Set(W.map(w=>w.ty)))for(const w of W.filter(x=>x.ty===ty)){const id=A.LESSON[ty]?.[w.lv]||A.LESSON[ty]?.x;assert.ok(lessons.some(l=>l.id===id),ty+' '+w.lv);}
 assert.equal(s.make({lv:'B1',p:'Bilinmeyen konu'}),null);
 const mail=s.make({lv:'B1',p:'In a speaking exam, answer this. Your English friend wants to start reading. Write an email with advice. Give one example.'}).parts.map(x=>x[0]);assert.ok(mail.indexOf('Ek görev')>0&&mail.indexOf('Ek görev')<mail.indexOf('İmza'));
 // hem Learn'de hem Writing'de bağlantı var, seçilen konu yeniden açılışta değişmiyor
 ctx.location.hash='#learn';features.route();assert.match(ctx.document.getElementById('app').innerHTML,/#writing-course/);
 const w=W.find(x=>/words$/.test(x.w)&&/^u\d/.test(x.u))||W.find(x=>/words$/.test(x.w));ctx.localStorage.setItem('spk.draft',JSON.stringify({p:3,t:'x',w}));ctx.location.hash='#write';features.route();const html=ctx.document.getElementById('app').innerHTML;
 assert.ok(html.includes(w.p.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')));assert.match(html,/Generate writing/);assert.doesNotMatch(html,/words words/);assert.match(html,/id="wsample"/);
 for(const h of ['writing-course','writing-level/b2',...lessons.map(l=>'writing-lesson/'+l.id)]){ctx.location.hash='#'+h;features.route();assert.match(ctx.document.getElementById('app').innerHTML,/<h1>/,h);}
});
test('Italian mode keeps its own writing page and new files are cached for offline use',()=>{
 const {features,ctx}=boot('it');ctx.location.hash='#write';features.route();assert.doesNotMatch(ctx.document.getElementById('app').innerHTML,/Generate writing/);
 const sw=fs.readFileSync(path.join(www,'sw.js'),'utf8'),html=fs.readFileSync(path.join(www,'index.html'),'utf8');
 for(const f of fs.readdirSync(www).filter(x=>/^writing-.*\.js$/.test(x))){assert.ok(sw.includes("'"+f+"'"),f);assert.ok(html.includes('src="'+f+'"'),f);}
});
test('late sign-in state does not redraw the writing and speaking wheels',()=>{
 const m=fs.readFileSync(path.join(www,'cloud.js'),'utf8').match(/if \(!(\/\^#\(write.*?\/)\.test\(location\.hash\)\) A\.route\(\);/);assert.ok(m);const r=new RegExp(m[1].slice(1,-1));
 for(const h of ['#write','#writing-course','#writing-lesson/b1','#speak','#speak-u1'])assert.ok(r.test(h),h);
 for(const h of ['','#class','#live','#teacher','#home','#progress','#speakoblox'])assert.ok(!r.test(h),h);
});
