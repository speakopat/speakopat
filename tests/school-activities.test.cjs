const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const www=path.join(__dirname,'..','www'),A=require('../www/school-activities.js'),{boot}=require('./features-harness.cjs'),esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const ok=(id,o)=>{const c=A.check(id,{...A.blank(A.get(id)),...o});assert.ok(!c.error,id+': '+c.error);return c.value;};
const bad=/undefined|NaN|\[object|\{\w+\}|null|\.\.\.\.|\?\.|\. \.|[^|\s]  \S| $/m;
function sweep(id,o,seed='s'){const v=ok(id,o),g=A.generate(id,v,seed);assert.ok(g.title&&g.text.length>700,id);assert.doesNotMatch(g.text,bad,id+' '+JSON.stringify(o));assert.deepEqual(A.generate(id,v,seed),g);return g.text;}
test('on iki etkinliğin rehberi ve kendi generatorı var',()=>{
 assert.equal(A.ACT.length,12);assert.equal(new Set(A.ACT.map(a=>a.id)).size,12);
 for(const a of A.ACT){assert.ok(a.f.length&&typeof a.make==='function');assert.ok(a.guide.length>700,a.id);assert.match(a.guide,/Kullanışlı cümleler/);sweep(a.id,{});assert.ok(new Set(['a1','b2','c3','d4','e5'].map(k=>A.generate(a.id,ok(a.id),k).text)).size>1,a.id+' her seferinde aynı');}
});
test('MUN: bütün konu, komite ve ülkelerde ülke listesi tam, seçilen ülke listede, tasarı kurala uygun',()=>{
 assert.equal(A.COUNTRIES.length,48);assert.equal(new Set(A.COUNTRIES.map(c=>c.en)).size,48);let i=0;
 for(const t of A.TOPICS)for(const com of ['auto','UNSC','GA'])for(const level of ['A2','B1']){const c=A.COUNTRIES[i++%48],size=4+i%41,x=sweep('mun',{topic:i%2?t.en:t.tr,com,country:c.en,size,level},'q'+i),l=x.split('# Countries\n')[1].split('\n#')[0].split('\n').slice(1).map(r=>r.split(' | ')[1]);assert.equal(l.length,size);assert.equal(new Set(l).size,size);assert.ok(l.includes(c.en));assert.match(x,/1\. \*[A-Z]\w+\*.+;\n1\. .+;\n1\. .+;\n1\. .+\.\n# Oturum/);assert.ok(x.includes(t.b));}
 const u=sweep('mun',{com:'UNSC',size:15,country:'auto'});for(const p of ['United States','United Kingdom','France','China','Russia'])assert.ok(u.includes('| '+p+' |'));assert.match(u,/9 of 15/);
 const n=sweep('mun',{names:'Elif\nCan\nMina\nelif\nEfe\nAda'});assert.match(n,/\| Delegations \| 5/);assert.match(n,/\| Elif \| /);sweep('mun',{topic:'School buses in small towns'});
});
test('öteki generatorlar bütün seçeneklerde eksiksiz metin verir',()=>{
 for(const m of A.MOTIONS){assert.equal(m.pro.length,3);assert.equal(m.con.length,3);for(const a of [...m.pro,...m.con])assert.equal(a.length,2,m.en);for(const team of ['2','3','4'])sweep('debate',{topic:m.en,team,level:team==='2'?'A2':'B1'});}sweep('debate',{topic:'Schools should have a four-day week',names:'A\nB\nC'});
 for(const kind of ['inspire','inform','persuade'])for(const t of A.get('speech').f[0].tr)for(const level of ['A2','B1'])sweep('speech',{topic:t.en,kind,level,name:'Elif'});sweep('speech',{topic:'My first day at school'});
 for(const lev of ['easy','mid','hard','mixed'])for(const count of [6,10,24,60]){const x=sweep('spelling',{lev,count}),n=(x.match(/^\| \d+ \|/gm)||[]).length;assert.equal(n,Math.min(count,lev==='mixed'?90:30)+3,lev+count);assert.doesNotMatch(x.split('# Practice')[0],/___/);}
 for(const k in A.SPELL)for(const w of A.SPELL[k])assert.match(w.ex,/___/,w.w);
 for(const q of A.QUIZ){assert.equal(q.q.length,10,q.en);for(const x of q.q)assert.equal(x.length,2);}for(const per of ['4','6','8','10'])sweep('quiz',{cats:['0','1','2','3','4','5'],per});sweep('quiz',{cats:['2'],names:'Lions\nTigers'});
 A.CASES.forEach((c,i)=>{assert.equal(c.w.filter(w=>w[0]==='P').length,2);assert.equal(c.w.filter(w=>w[0]==='D').length,2);assert.equal(c.e.length,3);sweep('trial',{case:String(i),names:'A\nB\nC\nD\nE\nF\nG\nH\nI\nJ\nK\nL'});});
 for(const q of Object.keys(A.get('science').f[0].o))for(const weeks of ['1','2','3'])sweep('science',{q,weeks,names:'Can\nEla'});
 for(const meet of ['3','4','6','8'])for(const kind of ['story','fact']){const x=sweep('book',{title:'Çalıkuşu',meet,kind,pages:301});assert.ok(x.includes('-301'));}
 for(const kind of ['event','problem','person','sport'])sweep('news',{kind,topic:'the book fair',names:'A\nB\nC\nD\nE\nF'});
 for(const n of [4,5,6,7,8]){const x=sweep('hunt',{places:['0','1','2','3','4','5','6','7'].slice(0,n)}),w=x.match(/Secret word \| (\w+)/)[1],l=x.split('*Letters*\n')[1].split('\n# ')[0].split('\n').slice(1).map(r=>r.split(' | ').pop());assert.equal(w.length,n);assert.equal(l.sort().join(''),w.split('').sort().join(''));}
 for(const t of A.get('pitch').f[0].tr)sweep('pitch',{topic:t.en,units:250});sweep('pitch',{topic:'a pen that corrects spelling'});
 const x=sweep('talent',{acts:'Elif - şarkı\nCan - şarkı\nMina: dans\nAda - gitar\nBora - top sektirme\nEce\nLale - şiir\nOnur - stand up\nSu - tiyatro',start:'23:30'});assert.match(x,/Break/);assert.match(x,/\| 00:/);assert.match(x,/Special act \| Ece/);const kinds=x.split('# Programme\n')[1].split('\n').map(r=>r.split(' | ')[1]);assert.ok(!kinds.some((k,i)=>k==='Song'&&kinds[i+1]==='Song'));
});
test('form denetimi ve güvenli çizim',()=>{
 const e=(id,o)=>A.check(id,{...A.blank(A.get(id)),...o}).error;
 assert.match(e('mun',{topic:''}),/boş/);assert.match(e('mun',{topic:'okul servisleri çok'}),/İngilizce/);assert.match(e('mun',{size:2}),/arasında/);assert.match(e('mun',{size:''}),/arasında/);assert.match(e('quiz',{cats:[]}),/En az/);assert.match(e('hunt',{places:['0']}),/4 tane/);assert.match(e('hunt',{places:['0','1','2','3','4','5','6','7','8']}),/En çok/);assert.match(e('talent',{acts:'Elif'}),/iki gösteri/);assert.match(e('book',{title:' '}),/boş/);
 assert.equal(ok('mun',{topic:'temiz suya erişim'}).topic,'Access to clean water');assert.doesNotMatch(ok('book',{title:'<img src=x>|a'}).title,/[<>|]/);
 const h=A.render('# A <b>\n- *x* <i>\n1. one\n1. two\n> say\n| K | v\n| L | \n\n| A | B | C\n| 1 | | 3\nend',esc);assert.doesNotMatch(h,/<i>|A <b>/);assert.match(h,/<li><b>x<\/b> &lt;i&gt;<\/li>/);assert.match(h,/<ol><li>one<\/li><li>two<\/li><\/ol>/);assert.match(h,/class="act-t kv"/);assert.match(h,/<tr><th>L<\/th><td><\/td><\/tr>/);assert.match(h,/<td>1<\/td><td><\/td><td>3<\/td>/);assert.equal((h.match(/<table/g)||[]).length,2);
});
test('sayfalar açılır, menüde ayrı bölüm var, dosyalar çevrimdışı saklanır',()=>{
 const {features,ctx}=boot('en'),go=h=>{ctx.location.hash='#'+h;features.route();return ctx.document.getElementById('app').innerHTML;};
 const home=go('activities');for(const a of A.ACT){assert.ok(home.includes('#activities/'+a.id));const p=go('activities/'+a.id);assert.match(p,/id="actform"/);assert.match(p,/Nasıl yapılır|MUN nedir|nasıl yapılır/);}
 assert.match(go('activities/yok'),/School Activities<\/h1>/);assert.match(go('activities/mun/abc'),/id="actform"/);
 const ix=fs.readFileSync(path.join(www,'index.html'),'utf8'),sw=fs.readFileSync(path.join(www,'sw.js'),'utf8');assert.match(ix,/href="#activities" data-t="activities"/);for(const f of ['school-activities.js','activities-mun.js','activities-data.js']){assert.ok(sw.includes("'"+f+"'"));assert.ok(ix.includes('src="'+f+'"'));}
});
