const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const M=require('../www/mistakes.js'),K=require('../www/streak.js'),{boot}=require('./features-harness.cjs');
const www=path.join(__dirname,'..','www'),q=['mc','She ___ tea.',['drink','drinks'],1,'he/she/it + s'],pad=n=>String(n).padStart(2,'0'),dk=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()),day=n=>{const d=new Date();return dk(new Date(d.getFullYear(),d.getMonth(),d.getDate()+n));};
test('yanlış soru listeye girer, üç ayrı günde doğru yapılınca çıkar',()=>{
 let r=M.record([],{q,t:'Present Simple'},false,'2026-12-24');assert.equal(r.out,'add');assert.equal(r.list[0].d,'2026-12-24');
 r=M.record(r.list,{q},true,'2026-12-24');assert.equal(r.out,'up');assert.equal(r.list[0].d,'2026-12-26');
 assert.equal(M.record(r.list,{q},true,'2026-12-25').out,'','günü gelmeden ilerlemez');
 r=M.record(r.list,{q},true,'2026-12-26');assert.equal(r.list[0].d,'2027-01-02');
 const wrong=M.record(r.list,{q},false,'2026-12-27').list[0];assert.deepEqual([wrong.b,wrong.n,wrong.d,wrong.t],[0,2,'2026-12-27','Present Simple']);
 r=M.record(r.list,{q},true,'2027-01-02');assert.equal(r.out,'learned');assert.equal(r.list.length,0);
});
test('aynı sorunun şıkları karışsa da tek kayıt kalır; bozuk soru ve bilinmeyen doğru eklenmez',()=>{
 const l=M.record([],{q},false,'2026-12-24').list;assert.equal(M.record(l,{q:['mc',q[1],['drinks','drink'],0,'x']},false,'2026-12-24').list.length,1);
 assert.equal(M.record([],{q:['mc','x',['a'],0]},false,'2026-12-24').out,'');assert.equal(M.record([],{q},true,'2026-12-24').out,'');
 let big=[];for(let i=0;i<M.MAX+5;i++)big=M.record(big,{q:['gap','Soru '+i,['a'],'']},false,'2026-12-24').list;assert.equal(big.length,M.MAX);
});
test('seri hedefi: ilerler, bugün bitmediyse bozulmaz, gün kaçınca bozulur, tamamlanır',()=>{
 const p={n:3,start:'2026-12-30'},met=(...a)=>k=>a.includes(k);
 assert.deepEqual([0,1].map(()=>K.pactState(p,met('2026-12-30'),'2026-12-31').broken),['','']);
 assert.equal(K.pactState(p,met('2026-12-30'),'2026-12-31').have,1);assert.equal(K.pactState(p,met('2026-12-30'),'2027-01-01').broken,'2026-12-31');
 const d=K.pactState(p,met('2026-12-30','2026-12-31','2027-01-01'),'2027-01-01');assert.ok(d.done&&!d.broken);
 assert.equal(K.longest(['2026-12-01','2026-12-02','2026-12-04','2026-12-05','2026-12-06'],()=>true),3);
});
test('hatırlatma yalnızca açıkken, saati gelince, hedef bitmediyse ve günde bir kez çalışır',()=>{
 const r={on:true,time:'19:00'},at=h=>new Date(2026,11,24,h,5);
 assert.ok(K.isDue(r,false,'',at(19)));assert.ok(!K.isDue(r,false,'',at(18)));assert.ok(!K.isDue(r,true,'',at(20)));assert.ok(!K.isDue(r,false,'2026-12-24',at(20)));assert.ok(!K.isDue({...r,on:false},false,'',at(20)));
});
test('uygulama bildirimleri: hedef bittiyse bugün atlanır, saat geçtiyse yarından başlar',()=>{
 const r={on:true,time:'19:00'},n=new Date(2026,11,24,10,0),a=K.plan(r,false,4,20,50,n);assert.equal(a.length,7);assert.equal(a[0].schedule.at.getHours(),19);assert.match(a[0].title,/4 günlük/);assert.match(a[0].body,/20 XP/);
 const b=K.plan(r,true,5,0,50,n);assert.equal(b.length,6);assert.equal(b[0].schedule.at.getDate(),25);assert.match(b[0].body,/50 XP/);assert.equal(K.plan(r,false,4,20,50,new Date(2026,11,24,20,0)).length,6);assert.equal(K.plan({on:false},false,1,1,50,n).length,0);
});
test('takvim dosyası geçerli ve her gün tekrarlanır',()=>{
 const s=K.ics('19:30',14,new Date(2026,11,24,20,0));assert.match(s,/DTSTART:20261225T193000\r\n/);assert.match(s,/RRULE:FREQ=DAILY;COUNT=14\r\n/);assert.equal(s.split('BEGIN:').length,s.split('END:').length);assert.ok(s.split('\r\n').every(l=>Buffer.byteLength(l)<=75),'satırlar 75 baytı geçmemeli');
});
test('sitede: yanlış cevap listeye düşer, tekrar sınavı açılır, konu puanı değişmez',()=>{
 const {features:F}=boot('en');F.startQuiz('random');const n=F.getQuiz().pool.length;F.answer(false,'why','x');F.getQuiz().i=1;F.answer(true,'why','x');assert.equal(F.mist.all().length,1);
 const html=F.startQuiz('miss');assert.match(html,/My mistakes/);assert.equal(F.getQuiz().pool.length,1);F.answer(true,'w','x');F.getQuiz().i=1;assert.match(F.quizEnd(),/#mistakes/);assert.equal(F.store.get('scores',{}).miss,undefined);assert.equal(F.mist.all()[0].b,1);assert.ok(n>1);
 assert.match(F.startQuiz('miss'),/Bugünlük tekrar bitti/);
});
test('sitede: hedef yükseltilince geçmiş seri korunur, seri hedefi tamamlanınca kaydedilir',()=>{
 const {features:F,document:D}=boot('en'),mk=D.createElement;D.createElement=()=>({...mk(),querySelector:()=>({focus(){}})});F.store.set('daily',{goal:50,days:{[day(-2)]:60,[day(-1)]:55},hit:{[day(-2)]:1,[day(-1)]:1}});F.store.set('pact',{n:3,start:day(-2)});assert.equal(F.streak(),2);
 F.store.set('daily',{...F.daily(),goal:100});assert.equal(F.streak(),2);F.addXP(100);assert.equal(F.streak(),3);assert.equal(F.store.get('pact',1),null);assert.equal(F.store.get('pacts',[])[0].n,3);
});
test('dosyalar sayfada ve önbellekte; servis çalışanı durumu yalnız cihazda okur',()=>{
 const sw=fs.readFileSync(path.join(www,'sw.js'),'utf8'),html=fs.readFileSync(path.join(www,'index.html'),'utf8');for(const f of ['mistakes.js','streak.js']){assert.ok(sw.includes("'"+f+"'"));assert.ok(html.indexOf(f)>0&&html.indexOf(f)<html.indexOf('"app.js"'));}
 assert.doesNotMatch(fs.readFileSync(path.join(www,'streak.js'),'utf8')+fs.readFileSync(path.join(www,'mistakes.js'),'utf8'),/fetch\(|XMLHttp/);
});
test('servis çalışanı hatırlatmayı doğru günde ve bir kez gösterir',async()=>{
 const H={},shown=[],db={};const req=(v)=>{const r={result:v};queueMicrotask(()=>r.onsuccess?.());return r;};
 const idb={open:()=>req({transaction:()=>({objectStore:()=>({get:k=>req(db[k]),put:(v,k)=>{db[k]=v;return req();}})}),close(){}})};
 const ctx={self:{addEventListener:(k,f)=>H[k]=f,registration:{scope:'https://x/',showNotification:async(t,o)=>shown.push([t,o])},clients:{}},caches:{},location:{origin:'x'},indexedDB:idb,URL,Date,Promise,queueMicrotask};vm.runInNewContext(fs.readFileSync(path.join(www,'sw.js'),'utf8'),ctx);
 const run=async()=>{let p;H.periodicsync({tag:'spk-streak',waitUntil:x=>p=x});await p;};
 const s={on:true,time:'00:00',goal:50,xp:30,met:'',day:dk(new Date()),streak:4,sent:''};
 await run();assert.equal(shown.length,0);db.remind={...s,met:dk(new Date())};await run();assert.equal(shown.length,0);db.remind={...s};await run();await run();assert.equal(shown.length,1);assert.match(shown[0][0],/4 günlük/);assert.match(shown[0][1].body,/20 XP/);
 db.remind={...s,day:day(-3),met:day(-3)};await run();assert.match(shown[1][0],/yeni bir seri/);
});
