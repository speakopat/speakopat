const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const www=path.join(__dirname,'..','www'),A=require('../www/exam-builder.js'),L=require('../www/lgs.js'),{boot}=require('./features-harness.cjs');
const bank=A.parseBank(require('../www/exam-bank.js')),lgs=A.lgsBank(L.parse([1,2,3].map(i=>require(`../www/lgs-${i}.js`)).join('\n'))),B=t=>t==='lgs'?lgs:bank;
test('soru bankası tam bir YDT ve YDS sınavına yeter, her sorunun beş farklı şıkkı var',()=>{
 const n=k=>bank[k].flat().length;for(const t of ['ydt','yds']){assert.equal(Object.values(A.TYPES[t].plan).reduce((a,b)=>a+b),80);for(const [k,v] of Object.entries(A.TYPES[t].plan))assert.ok(n(k)>=v,t+' '+k+' '+n(k));}
 let long=0,all=0;const seen=new Set();for(const g of Object.values(bank).flat())for(const q of g){assert.equal(new Set(q.opts.map(L.norm)).size,5,q.id+' '+q.q);assert.ok(q.why.length>8);assert.ok(!seen.has(q.id));seen.add(q.id);all++;if(q.opts.slice(1).every(o=>o.length<q.opts[0].length))long++;
  if(q.sec==='irr')assert.ok(q.opts.every(o=>/^[IV]+$/.test(o))&&g.st[0].x.includes('('+q.opts[0]+')'));if(['voc','gram','comp'].includes(q.sec))assert.ok(q.q.includes('___'),q.q);}
 assert.ok(long/all<.42,long+'/'+all);assert.equal(lgs[1].flat().length+lgs[10].flat().length,26);
});
test('aynı kod aynı sınavı üretir, sayı ve bölümler tutar, yinelenen soru olmaz',()=>{
 for(const type of Object.keys(A.TYPES))for(const count of A.TYPES[type].counts){const c={type,count,secs:A.keysOf(type),seed:'ab3k9'},code=A.makeCode(c);assert.deepEqual(A.readCode(code),c);
  const x=A.build(c,B(type)),y=A.build(A.readCode(code),B(type));assert.deepEqual(x,y);assert.equal(x.length,count,code);assert.equal(new Set(x.map(q=>q.id)).size,count);
  for(const q of x){assert.deepEqual(q.ord.slice().sort(),q.opts.map((_,i)=>i));if(q.sec==='irr')assert.deepEqual(q.ord.map(i=>q.opts[i]),['I','II','III','IV','V']);}
  if(count===80)for(const [k,v] of Object.entries(A.TYPES[type].plan))assert.equal(x.filter(q=>q.sec===k).length,v,type+k);
  assert.notDeepEqual(A.build({...c,seed:'zz9x2'},B(type)).map(q=>q.id+q.ord),x.map(q=>q.id+q.ord));}
 const few=A.build({type:'yds',count:80,secs:['cloze'],seed:'abc'},bank);assert.equal(few.length,20);assert.ok(few.every(q=>q.sec==='cloze'));
 const u=A.build({type:'lgs',count:20,secs:['3','4'],seed:'abc'},lgs);assert.ok(u.every(q=>q.u===3||q.u===4));assert.equal(u.length,20);
});
test('bozuk kodlar reddedilir',()=>{for(const x of ['','lgs','lgs.11.a.abc','yds.80.zzzz.abc','yds.80.0.abc','abc.10.1.abc','lgs.10.rr.<b>','lgs.10.1.a'])assert.equal(A.readCode(x),null,x);});
test('sayfalar açılır, kâğıtta cevap anahtarı gizlidir, İtalyancada yoktur, dosyalar çevrimdışı saklanır',()=>{
 const {features,ctx}=boot('en'),go=h=>{ctx.location.hash='#'+h;features.route();return ctx.document.getElementById('app').innerHTML;};
 assert.match(go('learn'),/href="#exam"/);assert.match(go('exam'),/osym\.gov\.tr/);assert.match(go('exam/yds'),/80 soru, 180/);
 for(const t of ['lgs','ydt','yds']){const code=A.makeCode({type:t,count:10,secs:A.keysOf(t),seed:'k3f9a'}),h=go('exam/'+code);assert.match(h,/ex-paper/);assert.match(h,/id="exkeybox" hidden/);assert.doesNotMatch(h,/undefined|\[object/);const s=go('exam-solve/'+code);assert.match(s,/Soru 1 \/ 10/);assert.doesNotMatch(s,/undefined/);}
 const it=boot('it');it.ctx.location.hash='#learn';it.features.route();assert.doesNotMatch(it.ctx.document.getElementById('app').innerHTML,/#exam/);
 for(const f of ['exam-builder.js','exam-bank.js']){assert.ok(fs.readFileSync(path.join(www,'sw.js'),'utf8').includes("'"+f+"'"));assert.ok(fs.readFileSync(path.join(www,'index.html'),'utf8').includes('src="'+f+'"'));}
});
