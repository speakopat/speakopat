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
