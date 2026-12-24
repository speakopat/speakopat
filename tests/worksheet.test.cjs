const test=require('node:test'),assert=require('node:assert/strict'),W=require('../www/worksheet-maker.js'),U=require('../www/worksheet-ui.js'),{boot}=require('./features-harness.cjs');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'),BAD=/undefined|NaN|\[object|\{p\}|null|\s{2}| [.?!,]|\.\./;
test('içerik: 54 konu, her cümlede bir doğru ve iki farklı yanlış, her konuda soru',()=>{
 assert.equal(W.TOPICS.length,54);assert.equal(new Set(W.TOPICS.map(t=>t.id)).size,54);
 for(const t of W.TOPICS){assert.ok(W.LEVELS.includes(t.lv),t.id);assert.ok(t.R.length&&t.Q.length&&t.W,t.id);assert.match(t.id,/^[a-z0-9]+$/);if(t.tense)assert.ok(t.T&&t.F.length>=4,t.id);else assert.ok(t.S.length>=8,t.id+t.S.length);
  for(const s of t.S){assert.equal(s.w.length,2);assert.equal(new Set([s.a[0],...s.w].map(x=>x.toLowerCase())).size,3,t.id+W.full(s));assert.doesNotMatch(W.full(s).replace(/^"[^"]+" /,''),BAD,W.full(s));}
  assert.ok(t.S.every(s=>s.hint)||t.S.some(s=>s.hint)||t.box,t.id+' boşluk doldurmada ne yazılacağı belli değil');}
});
test('zaman motoru: özne-yüklem uyumu, yanlışlar gerçekten farklı, soru ve olumsuz tutarlı',()=>{
 for(const id of Object.keys(W.TN)){const r=W.random('t'+id);for(let i=0;i<400;i++){const type=['pos','neg','q'][i%3],x=W.build(id,r,type),s=W.full(x);assert.doesNotMatch(s,BAD,s);assert.match(s,type==='q'?/^[A-Z].*\?$/:/^[A-Z].*\.$/);
   for(const w of x.w){assert.ok(!x.a.includes(w),s+' = '+w);}
   if(x.p==='she'||x.p==='he')assert.doesNotMatch(s.replace(/^(Did|Will|Had|Does) .*/,''),/\b(he|she|Elif|Mert|sister|brother|coach|Zeynep|Baran|Suna|Aslan) (are|have|were|don't|haven't|aren't|weren't)\b/i,s);
   if(x.p==='they'||x.p==='we'||x.p==='you')assert.doesNotMatch(s,/\b(They|We|You|students|parents|Kaan|cousins|twins) (is|has|was|doesn't|hasn't|isn't|wasn't)\b/i,s);}}
 for(const v of W.VERBS)for(const k of ['b','v2','v3','ing','s','o'])assert.ok(v[k],v.b+k);
 assert.deepEqual(['watch','do','fly','study','play'].map(b=>W.VERBS.find(v=>v.b===b).s),['watches','does','flies','studies','plays']);
});
const {features:F}=boot('en'),T=new Map(F.U.flatMap(u=>u.topics).map(t=>[t.id,t])),extra=t=>t.site.flatMap(s=>T.get(s)?.q||[]),ALL=Object.keys(W.ACTS).map(k=>[k,W.ACTS[k].n]);
function verify(s,tag){const h=U.paper(s,esc,{});assert.doesNotMatch(h,/undefined|NaN|\[object|null/,tag);
 for(const x of s.secs){if(x.items)for(const i of x.items){assert.ok(i.q&&i.a?.[0]!==undefined,tag+x.k);if(x.k==='mc'){assert.equal(i.o[i.c],i.a[0]);assert.ok(i.o.length>=2&&new Set(i.o).size===i.o.length,tag+i.o);}
   if(x.k==='error')assert.ok(!i.a.some(a=>W.norm(a)===W.norm(i.q)),tag+' yanlış yok: '+i.q);if(x.k==='gap'&&!/____/.test(i.q))assert.fail(i.q);
   if(x.k==='order')assert.deepEqual(i.q.split(' / ').slice(0,-1).map(w=>w.toLowerCase()).sort(),i.a[0].slice(0,-1).split(' ').map(w=>w.toLowerCase()).sort());}
  if(x.items){const q=x.items.map(i=>i.q);assert.equal(new Set(q).size,q.length,tag+x.k+' tekrar');}
  if(x.left){assert.equal(new Set(x.left).size,x.left.length);assert.equal(new Set(x.right).size,x.right.length,tag+x.right);assert.equal(new Set(x.key).size,x.key.length);}
  if(x.bingo)for(const b of x.bingo){assert.equal(b.length,x.size**2);assert.equal(new Set(b).size,b.length);assert.ok(b.every(c=>x.call.some(y=>y[1]===c)));}
  if(x.board)assert.equal(x.board.length,22);if(x.grid)for(const w of x.words)assert.ok(x.grid.length>=w.length);}
 return h;}
test('her konu tek başına ve ikili karışık: bütün bölümler dolu, cevaplı ve tekrarsız',()=>{
 const l=W.TOPICS;l.forEach((t,i)=>{const s=W.make([t],ALL,'s'+i,extra);verify(s,t.id+' ');const ks=s.secs.map(x=>x.k);for(const k of ['rule','mc','error','order','speak','board','auction','dict'])assert.ok(ks.includes(k),t.id+' '+k);const g=s.secs.find(x=>x.k==='gap');assert.ok(g&&g.items.length>=5,t.id+' boşluk '+g?.items.length);
  const u=l[(i*7+3)%l.length];if(u!==t){const m=W.make([t,u],ALL,'m'+i,extra);verify(m,t.id+'+'+u.id+' ');const so=m.secs.find(x=>x.k==='sort');assert.ok(so&&new Set(so.items.map(x=>x.a[0])).size===2);}});
});
test('aynı kod aynı kâğıdı verir, tohum değişince kâğıt değişir, bozuk kod açılmaz',()=>{
 const c=W.readCode('ps+pc/gap8,mc6,rule/abc12');assert.deepEqual(c.acts,[['gap',8],['mc',6],['rule',0]]);const f=s=>JSON.stringify(W.make(c.topics,c.acts,s,extra));assert.equal(f('abc12'),f('abc12'));assert.notEqual(f('abc12'),f('abc13'));
 for(const b of ['','ps','ps/gap8','xx/gap8/abc','ps/zzz/abc','ps/gap8/<b>','ps/gap8/abc/coz'])assert.equal(W.readCode(b),null,b);assert.equal(W.readCode('ps/gap99/abc').acts[0][1],30);assert.equal(W.makeCode(['ps','pc'],[['gap',8],['rule',0]],'k'),'ps+pc/gap8,rule/k');
});
test('karışan zamanlarda ipucunda zamanın adı yazar, kısa cevap eşleştirmesi tek anlamlıdır',()=>{
 const g=W.make([W.get('past'),W.get('pp')],[['gap',20]],'q').secs[0].items.map(i=>i.q);assert.ok(g.every(q=>/–|Past|Present/.test(q)||/\)/.test(q)));assert.ok(g.some(q=>/– Present Perfect\)/.test(q)));
 for(let i=0;i<60;i++){const s=W.make([W.get('pc'),W.get('ps')],[['match',8]],'z'+i).secs[0],k=s.right.map(r=>r.replace(/^(Yes|No), /,'').replace(/n't| not/,'').replace(/\bwo\b/,'will').replace(/\./,''));assert.equal(new Set(k).size,k.length,k.join());}
 assert.ok(W.right({a:["isn't playing",'is not playing']},' Isn’t  playing '));assert.ok(!W.right({a:['plays']},'play'));
});
test('kelime listeleri: bütün listelerden kâğıt çıkar',()=>{
 let n=0;const few=[];for(const L of F.V)for(const s of L.sets){const t=W.wordTopic('v.'+s.id,s.title,L.lv,s.w);if(t.words.length<6)continue;const w=W.make([t],[...ALL],'w'+s.id);verify(w,s.id+' ');const m=w.secs.find(x=>x.k==='match');assert.ok(m&&m.left.length>=5,s.id);if(!w.secs.some(x=>x.k==='gap'&&x.items.length>=3))few.push(s.id);assert.ok(!w.secs.some(x=>['error','trans','speak'].includes(x.k)));assert.ok(W.readCode('v.'+s.id+'/gap8/abc',()=>t),s.id);n++;}assert.ok(n>100);assert.ok(few.length<n*.2,few.length+'/'+n+' '+few);
});
test('sayfalar açılır, menüde ve çevrimdışı listede var',()=>{
 const {features,ctx}=boot('en'),fs=require('node:fs'),go=h=>{ctx.location.hash='#'+h;features.route();return ctx.document.getElementById('app').innerHTML;};
 const h=go('worksheets');for(const x of ['id="wsform"','Present Simple','Çoktan seçmeli','Zero and first conditional'])assert.ok(h.includes(x),x);
 const p=go('worksheets/ps+pc/gap8,mc6,speak6/abc12');assert.match(p,/id="wspaper"/);assert.match(p,/Answer key/);assert.match(p,/worksheets-solve/);assert.doesNotMatch(go('worksheets-solve/ps+pc/gap8,mc6,speak6/abc12'),/Speaking cards|Answer key/);assert.match(go('worksheets/yok/gap8/abc'),/id="wsform"/);assert.match(go('worksheets/passive'),/data-v="passive"/);
 const ix=fs.readFileSync(__dirname+'/../www/index.html','utf8'),sw=fs.readFileSync(__dirname+'/../www/sw.js','utf8');for(const f of ['worksheet-data.js','worksheet-maker.js','worksheet-ui.js'])assert.ok(ix.includes(f)&&sw.includes(f));assert.match(ix,/href="#worksheets"/);
});
