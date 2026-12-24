const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const www=path.join(__dirname,'..','www'),D=require('../www/drama-maker.js'),plots=D.parsePlots(require('../www/drama-plots.js')),{boot}=require('./features-harness.cjs');
const names=['Elif','Can','Mina','Efe','Ada','Sam'],T=Object.keys(D.TRAITS),input=(o,n=3)=>({topic:'climate change',place:'the beach',thing:'old key',genre:'comedy',level:'A2',size:'mid',focus:'none',cast:names.slice(0,n).map((x,i)=>({n:x,t:T[i]})),...o});
test('her türde iki hikâye var ve sahneler tam',()=>{for(const g of Object.keys(D.GENRES))assert.equal(plots.filter(p=>p.genre===g).length,2);for(const p of plots)assert.deepEqual(p.beats.map(b=>b.k),['open','problem','try','+','turn','end']);for(const t of T)assert.equal(D.SAY[t].split('|').length,5,t);});
test('bütün seçeneklerde boşluksuz, herkesin konuştuğu bir metin çıkar',()=>{
 let k=0;for(const genre of Object.keys(D.GENRES))for(const level of Object.keys(D.LEVELS))for(const size of Object.keys(D.SIZES))for(let n=2;n<=6;n++)for(const seed of ['a','b','c','d']){
  const focus=Object.keys(D.FOCUS)[k%8],v=D.check(input({genre,level,size,focus,topic:D.TOPICS[k%D.TOPICS.length],place:D.PLACES[k%D.PLACES.length]},n)).value;k++;const w=D.write(v,seed,plots),s=D.parseText(w.text),id=[genre,level,size,n,seed].join();
  assert.doesNotMatch(w.text+w.title,/[{}]|undefined|\/\/|\|/,id);assert.equal(s.length,size==='long'?7:6,id);assert.ok(w.text.includes(v.topic));assert.deepEqual(D.write(v,seed,plots),w);
  const who=new Set(s.flatMap(x=>x.lines.map(l=>l[0])));for(const c of v.cast)assert.ok(who.has(c.n),id+' '+c.n);assert.equal(who.size,n+1,id);
  for(const x of s){assert.equal(x.lines[0][0],'—');assert.ok(x.lines.length>=(x.title==='Alone'?2:4),id+x.title);for(let i=2;i<x.lines.length;i++)assert.notEqual(x.lines[i][0],x.lines[i-1][0],id+x.title);}
 }
 const len=z=>D.write(D.check(input({size:z})).value,'q',plots).text.length;assert.ok(len('short')<len('mid')&&len('mid')<len('long'));
});
test('form denetimi: Türkçe konu çevrilir, eksik ve aynı adlar açıklanır, işaretler temizlenir',()=>{
 assert.equal(D.check(input({topic:'İklim değişikliği'})).value.topic,'climate change');assert.equal(D.check(input({thing:'The magic lamp'})).value.thing,'magic lamp');assert.match(D.check(input({topic:'sınıf kuralları şöyle'})).error,/İngilizce/);assert.match(D.check(input({},1)).error,/iki karakter/);assert.match(D.check(input({cast:[{n:'Can'},{n:'can'}]})).error,/iki kez/);assert.match(D.check(input({topic:' '})).error,/boş/);
 const v=D.check(input({topic:'<b>x</b>',cast:[{n:'A: {B}|',t:'?'},{n:'Can',t:'shy'}]})).value;assert.doesNotMatch(v.topic+v.cast[0].n,/[<>{}|:]/);
 assert.equal(D.where('beach'),'at the beach');assert.equal(D.where('a small island'),'on a small island');assert.equal(D.where('The museum'),'in the museum');assert.equal(D.where('Bandırma'),'in Bandırma');
});
test('düzenlenen metin doğru okunur',()=>{const s=D.parseText('Can: Hi: there!\n# Two\n(They walk.)\nMina: One\ntwo three\n\nplain');assert.equal(s.length,2);assert.deepEqual(s[0].lines,[['Can','Hi: there!']]);assert.deepEqual(s[1].lines,[['—','They walk.'],['Mina','One two three plain']]);assert.deepEqual(D.parseText(''),[]);});
test('sayfalar açılır, sahne rol seçimiyle okunur, İtalyancada yoktur, dosyalar çevrimdışı saklanır',()=>{
 const {features,ctx}=boot('en'),go=h=>{ctx.location.hash='#'+h;features.route();return ctx.document.getElementById('app').innerHTML;};
 assert.match(go('drama'),/href="#drama-maker"/);assert.match(go('drama-maker'),/id="dmform"/);assert.match(go('drama-maker/yok1'),/id="dmform"/);
 const app=fs.readFileSync(path.join(www,'app.js'),'utf8');assert.match(app,/SPKMYDRAMA\?\.scene\(id\)/);
 const it=boot('it');it.ctx.location.hash='#drama';it.features.route();assert.doesNotMatch(it.ctx.document.getElementById('app').innerHTML,/#drama-maker/);
 for(const f of ['drama-maker.js','drama-plots.js']){assert.ok(fs.readFileSync(path.join(www,'sw.js'),'utf8').includes("'"+f+"'"));assert.ok(fs.readFileSync(path.join(www,'index.html'),'utf8').includes('src="'+f+'"'));}
});
