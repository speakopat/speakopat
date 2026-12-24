const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const www=path.join(__dirname,'..','www'),A=require('../www/lgs.js'),{boot}=require('./features-harness.cjs');
const d=A.parse([1,2,3].map(i=>require(`../www/lgs-${i}.js`)).join('\n')),all=[...d.units.flatMap(u=>[...u.practice,...u.test,...u.reads.flatMap(r=>r.qs)]),...d.exams.flatMap(e=>e.items)];
test('on ünite eksiksiz: kelime, anlatım, iki metin, alıştırma ve 10 soruluk test',()=>{
 assert.deepEqual(d.units.map(u=>u.en),['Friendship','Teen Life','In the Kitchen','On the Phone','The Internet','Adventures','Tourism','Chores','Science','Natural Forces']);
 for(const u of d.units){const w=u.words.flatMap(g=>g.list);assert.ok(w.length>=25,u.en);assert.equal(new Set(w.map(x=>x[0])).size,w.length,u.en+' tekrar eden kelime');
  assert.equal(u.goals.length,3);assert.ok(u.tip);assert.ok(u.learn.filter(b=>b.t==='ex').length>=9&&u.learn.filter(b=>b.t==='x').length===3,u.en);
  assert.deepEqual(u.reads.map(r=>[r.k,r.qs.length]),[['D',3],['R',4]]);assert.equal(u.test.length,10);assert.ok(['Q','O','B'].every(k=>u.practice.filter(q=>q.k===k).length>=3));}
 assert.equal(d.exams.length,3);for(const e of d.exams)assert.deepEqual(e.items.map(q=>q.u),[1,2,3,4,5,6,7,8,9,10]);assert.ok(d.tips.length>=6);
});
test('sorular tutarlı: dört farklı şık, açıklama, görsel ve benzersiz kimlik',()=>{
 assert.equal(new Set(all.map(q=>q.id)).size,all.length);let long=0,n=0;
 for(const q of all){if(q.k!=='Q')continue;assert.ok(q.opts.length===4,q.id);assert.equal(new Set(q.opts.map(A.norm)).size,4,q.id);assert.ok(q.why.length>8,q.id);assert.doesNotMatch(q.why,/\b[A-D] şıkkı/,q.id);n++;if(q.opts.slice(1).every(o=>o.length<q.opts[0].length))long++;
  for(const x of q.st||[])if(x.t==='#')assert.equal(x.c.length,q.st.find(y=>y.t==='#').c.length,q.id+' tablo');if(q.st)assert.ok(q.st.length,q.id);}
 assert.ok(long/n<.42,'doğru cevap uzunluğundan belli oluyor: '+long+'/'+n);
 for(const q of all)if(q.k==='O')assert.ok(new Set(q.items).size>=3,q.id);
});
test('net hesabı ve kelime testi',()=>{
 assert.equal(A.net(10,0),10);assert.equal(A.net(6,3),5);assert.equal(A.net(0,3),0);assert.equal(A.net(7,1),6.67);
 for(const u of d.units)for(let t=0;t<5;t++)for(const q of A.wordQuiz(u)){assert.equal(q.opts.length,4);assert.equal(new Set(q.opts).size,4);}
});
test('Learn içinden açılır, bütün sayfalar çizilir, İtalyanca sürümde yoktur, çevrimdışı saklanır',()=>{
 const {features,ctx}=boot('en'),html=()=>ctx.document.getElementById('app').innerHTML,go=h=>{ctx.location.hash='#'+h;features.route();return html();};
 assert.match(go('learn'),/href="#lgs"/);assert.match(go('lgs'),/0 \/ 50 adım/);assert.match(go('lgs-tips'),/taktik/i);
 for(const u of d.units)for(const k of ['unit','words','learn','read','wordquiz','readquiz','practice','test']){const h=go('lgs-'+k+'/'+u.n);assert.match(h,/<h1>/);assert.doesNotMatch(h,/undefined|\[object/,k+u.n);}
 for(const e of d.exams)assert.match(go('lgs-exam/'+e.n),/lgtime/);assert.match(go('lgs-mix'),/Soru 1 \/ 10/);assert.match(go('lgs-wrong'),/yanlışın yok/);assert.match(go('lgs-unit/99'),/LGS İngilizce/);
 const it=boot('it');it.ctx.location.hash='#learn';it.features.route();assert.doesNotMatch(it.ctx.document.getElementById('app').innerHTML,/#lgs/);
 const sw=fs.readFileSync(path.join(www,'sw.js'),'utf8'),ix=fs.readFileSync(path.join(www,'index.html'),'utf8');for(const f of ['lgs.js','lgs-1.js','lgs-2.js','lgs-3.js']){assert.ok(sw.includes("'"+f+"'"),f);assert.ok(ix.includes('src="'+f+'"'),f);}
});
