const test=require('node:test'),assert=require('node:assert/strict');
const data=require('../www/bastan-sona-data.json'),course=require('../www/bastan-sona.js'),basics=require('../www/bastan-sona-basics.js'),{boot}=require('./features-harness.cjs');
const {features}=boot('en');
test('all 233 source documents occur once in 30 ordered sections',()=>{
 assert.equal(data.sourceCount,233);assert.equal(data.lessons.length,233);assert.equal(data.groups.length,30);
 assert.equal(course.valid(data),true);const ordered=course.ordered(data);
 assert.equal(new Set(ordered.map(l=>l.id)).size,233);
 for(const g of data.groups)for(const id of g.lessons){const l=data.lessons.find(x=>x.id===id);assert.equal(l.group,g.id);assert.ok(l.text.trim());}
 assert.equal(data.lessons.filter(l=>l.duplicateOf!==undefined).length,21);
});
test('every lesson and section has valid practice questions',()=>{
 for(const g of data.groups){
  const qs=course.rows(data,g,null,features.U,basics);assert.ok(qs.length>=5,'section '+g.id);
  for(const id of g.lessons){const l=data.lessons.find(x=>x.id===id),rows=course.rows(data,g,l,features.U,basics);assert.ok(rows.length,'lesson '+id);
   for(const q of rows){assert.equal(q[0],'mc');assert.ok(q[3]>=0&&q[3]<q[2].length);assert.equal(new Set(q[2]).size,q[2].length);}
  }
 }
});
test('lesson text turns lost PDF symbols into visible lists without losing words',()=>{
 const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),h=course.format('Konu\n\uf076 Bir\n- Alt\n\uf0fc Tamam\n1. İlk\nNot: Dikkat <b>\nE.g: I am here.',esc);
 assert.match(h,/<h2>Konu<\/h2><ul class="bsl"><li class="dot"><span>Bir/);assert.match(h,/<li class="dot alt"><span>Alt/);assert.match(h,/<li class="ok">/);assert.match(h,/<b class="no">1<\/b><span>İlk/);assert.match(h,/class="bnote">Not: Dikkat &#60;b&#62;/);assert.match(h,/class="bex"><b>Örnek<\/b> I am here\./);
 let li=0;for(const l of data.lessons){const html=course.format(l.text,esc,l.type==='pdf');assert.doesNotMatch(html,/[\ue000-\uf8ff]/,'ders '+l.id);assert.equal((html.match(/<ul/g)||[]).length,(html.match(/<\/ul>/g)||[]).length);li+=(html.match(/<li/g)||[]).length;
  const words=s=>new Set(s.toLowerCase().match(/[a-zçğıöşü]{3,}/g)||[]),got=words(course.blocks(l.text,l.type==='pdf').map(b=>b.x).join('\n'));for(const w of words(course.clean(l.text)))assert.ok(got.has(w)||/^(örn|example)/.test(w),'ders '+l.id+' kelime '+w);}
 assert.ok(li>4500,'madde '+li);
});
test('course routes render after loading, including individual lessons and practice',async()=>{
 const app={innerHTML:''},state=new Map(),store={get:(k,d)=>state.get(k)||d,set:(k,v)=>state.set(k,v)};
 const previous={window:global.window,location:global.location,fetch:global.fetch};
 global.window={SPKBASICS:basics,SPKLIB:require('../www/library-core.js'),scrollTo(){}};
 global.location={hash:'#bastan-sona'};global.fetch=async()=>({ok:true,json:async()=>data});
 try{
  let c;const refresh=()=>c.route();c=course.create({app,esc:s=>String(s),units:features.U,store,refresh});
  assert.equal(c.route(),true);await new Promise(r=>setImmediate(r));assert.match(app.innerHTML,/Baştan Sona/);
  location.hash='#bastan-sona-unit/0';c.route();assert.match(app.innerHTML,/Bölüm pratiği/);
  location.hash='#bastan-sona-lesson/'+data.groups[0].lessons[0];c.route();assert.match(app.innerHTML,/Ders pratiği/);
  location.hash='#bastan-sona-practice/lesson/'+data.groups[0].lessons[0];c.route();assert.match(app.innerHTML,/Soru 1/);
 }finally{Object.assign(global,previous);}
});
