const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const www=path.join(__dirname,'..','www'),B=require('../www/speaking-bank.js'),E=require('../www/question-elim.js'),{boot}=require('./features-harness.cjs');
const R=B.rows(),G=new Map();for(const x of R){const k=x.u+'~'+x.t;(G.get(k)||G.set(k,[]).get(k)).push(x);}
test('soru bankası: her seviyede bol ve gerçekten farklı soru var',()=>{
 const n={},own={};for(const x of R){n[x.lv]=(n[x.lv]||0)+1;if(x.src==='sp')own[x.lv]=(own[x.lv]||0)+1;}
 for(const lv of B.LV){assert.ok(own[lv]>=190,lv+' '+own[lv]);assert.ok(n[lv]>=200,lv);}
 assert.ok(new Set(R.map(x=>x.q)).size>=4100);
 for(const [k,l] of G){assert.ok(l.length>=5,k);assert.equal(new Set(l.map(x=>x.q.toLowerCase())).size,l.length,k+' tekrar');}
 for(const x of R){assert.ok(B.LV.includes(x.lv),x.lv+' '+x.q);assert.doesNotMatch(x.q,/\{|\}|  |undefined|answer this\.|In a (class|speaking|partner)/);assert.match(x.q,/^["A-Z]/,x.q);assert.match(x.q,/[.?!"]$/,x.q);}
});
test('sorular seviyesinin dilinde kalır',()=>{
 const max={'Pre-A1':10,A1:15,A2:21,B1:26,B2:27,C1:28,C2:30},no={'Pre-A1':/\b(why|did|was|were|because|would|will|if|describe|should|could|going to|than)\b/i,A1:/\b(did|was|were|will|could|should|ever|yesterday|last (week|year|summer|weekend)|to what extent|society|government)\b/i,A2:/\b(have you ever|to what extent|society|governments?|had (been|done)|used to|ethical|whom|whose)\b/i,B1:/\b(to what extent|ethical|moral|justif|democracy|evaluate|assess|had you been|were you to)\b/i};
 const len={};for(const x of R){const w=x.q.split(/\s+/).length;assert.ok(w<=max[x.lv],x.lv+' uzun: '+x.q);if(no[x.lv])assert.doesNotMatch(x.q,no[x.lv],x.lv);if(x.src==='sp')(len[x.lv]||=[]).push(w);}
 const avg=B.LV.map(l=>len[l].reduce((a,b)=>a+b)/len[l].length);for(let i=1;i<4;i++)assert.ok(avg[i]>avg[i-1],avg.join(' '));
 const lv=new Map();for(const x of R){const k=x.q.toLowerCase();assert.ok(!lv.has(k)||lv.get(k)===x.lv,'iki seviyede: '+x.q);lv.set(k,x.lv);}
 for(const l of B.LV)assert.equal(B.HINT[l].length,2);
});
test('eski konu adlarıyla kayıtlı seçimler çalışır, benzer sorular aynı seviyeden gelir',()=>{
 for(const k in B.OLD){assert.ok(!G.has(k),k);assert.ok(G.has(B.OLD[k]),B.OLD[k]);assert.equal(B.alias('s:'+k),'s:'+B.OLD[k]);}
 assert.equal(B.alias('all'),'all');const {ctx}=boot('en');assert.equal(ctx.SPKMULTISOURCES.unpack('s:gen~Pets')[0],'s:gen~Animals');
 const item=R.find(x=>x.t==='Food'&&x.lv==='B1'),used=new Set([item.q.toLowerCase()]),a=B.similar(R,item,used,5),b=B.similar(R,item,used,5);assert.equal(new Set([...a,...b]).size,10);for(const q of [...a,...b])assert.ok(R.some(x=>x.q===q&&x.lv==='B1'));
});
test('soruyu ele: elenen soru gelmez, geri alınır, aynı sorunun sarmalanmış hâli de gelmez',()=>{
 const m={},store={get:(k,d)=>k in m?JSON.parse(m[k]):d,set:(k,v)=>{m[k]=JSON.stringify(v);}},mk=()=>E.create({store,esc:x=>x}),e=mk(),L=['One?','Two?','Three?'];
 assert.equal(e.free(L).length,3);e.add('two? ');assert.deepEqual(e.free(L),['One?','Three?']);assert.equal(e.count(L),1);assert.match(e.status(L),/<b>1<\/b>/);assert.equal(mk().has('Two?'),true);e.remove('Two?');assert.equal(e.status(L),'');
 assert.equal(new Set(R.map(x=>E.key(x.q))).size,new Set(R.map(x=>x.q.toLowerCase())).size);
 for(const lang of ['en','it']){const {features:f,ctx,document}=boot(lang),x=ctx,q0=()=>JSON.parse(ctx.localStorage.getItem('spk.elim')||'[]');f.SP.u='gen';f.SP.lv='A1';f.speakView();
  const pool=f.S.filter(s=>s.u==='gen'&&s.lv==='A1'),keep=pool[0],el=E.create({store:{get:(k,d)=>{const v=ctx.localStorage.getItem('spk.'+k);return v?JSON.parse(v):d;},set(){}},esc:s=>s});
  ctx.localStorage.setItem('spk.elim',JSON.stringify([...new Set(pool.filter(s=>s.q!==keep.q).map(s=>E.key(s.q)))]));
  const again=boot(lang);again.ctx.localStorage.setItem('spk.elim',ctx.localStorage.getItem('spk.elim'));const g=again.features;g.SP.u='gen';g.SP.lv='A1';assert.match(g.speakView(),/data-elim="reset"/);assert.equal(g.SP.segs.length,1,lang);
  for(let i=0;i<25;i++){g.showSpeak(0);const h=again.document.getElementById('pcard').innerHTML;assert.ok(h.includes(keep.q.replace(/'/g,'&#39;'))||h.includes(keep.q)||h.includes(keep.q.replace(/"/g,'&quot;')),lang+' '+h.slice(0,200));assert.match(h,/id="elimbox"/);}
 }
});
test('dosyalar çevrimdışı listede, eski liste kaldırıldı',()=>{
 const sw=fs.readFileSync(path.join(www,'sw.js'),'utf8'),ix=fs.readFileSync(path.join(www,'index.html'),'utf8');for(const f of ['question-elim.js','speaking-bank.js','speaking-bank-1.js','speaking-bank-2.js','speaking-bank-3.js']){assert.ok(sw.includes("'"+f+"'"));assert.ok(ix.includes('src="'+f+'"'));}
 assert.ok(!/"spk":\[\[/.test(fs.readFileSync(path.join(www,'data.js'),'utf8')));
});
