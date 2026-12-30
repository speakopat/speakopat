const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const www=path.resolve(__dirname,'..','www'),read=f=>fs.readFileSync(path.join(www,f),'utf8');
test('Orman Run is reachable from desktop and mobile menus and cached for offline use',()=>{
 const html=read('index.html');assert.equal(html.split('href="#doga-run"').length-1,2);
 assert.ok(html.indexOf('doga-run.js')<html.indexOf('"app.js"'));
 const sw=read('sw.js');for(const f of ['doga-run.js','doga-run/index.html','doga-kafa/index.html','doga-fighter/index.html','doga-stars/index.html','doga-rpg/index.html','doga-kart/index.html','doga-tabu/index.html','doga-renk/index.html','doga-krallik/index.html','harbour-masters/index.html','minute-90/index.html','grammar-striker/index.html','tower-tussle/index.html','bordo2/index.html','orman-mun/index.html','orman-munazara/index.html','doga-lore/index.html','okulunu-kur/index.html','speako-guys/index.html','speakoblox/index.html','bandirma-futbol/index.html','bandirma-basketbol/index.html','bandirma-voleybol/index.html','bandirma-tenis/index.html','bandirma-masa-tenisi/index.html','boya-baskini/index.html','uc-koridor/index.html','doga-intro/index.html','maze-core.js','maze.js']){assert.ok(sw.includes("'"+f+"'"));assert.ok(fs.existsSync(path.join(www,f)));}
});
test('Orman Run offers the APK on the web but not inside the store app',()=>{
 const apk=path.join(www,'doga-run/Orman-10.5-Run.apk');assert.equal(fs.readFileSync(apk).subarray(0,2).toString(),'PK');
 const page=w=>{vm.runInNewContext(read('doga-run.js'),{window:w,document:{},location:{}});return w.SPKDOGA.view();};
 assert.match(page({}),/href="doga-run\/Orman-10\.5-Run\.apk" download/);
 assert.doesNotMatch(page({Capacitor:{isNativePlatform:()=>true}}),/\.apk/);
 assert.match(JSON.parse(fs.readFileSync(path.resolve(www,'../package.json'),'utf8')).scripts['mobile:sync'],/strip-mobile/);
});
test('Orman Run bridge reports sign-in state and writes only to the race room',async()=>{
 const calls=[],fb={db:{},doc:(db,...p)=>p.join('/'),collection:(db,...p)=>p.join('/'),getDoc:async()=>({exists:()=>false}),setDoc:async(r,d)=>calls.push([r,d]),deleteDoc:async r=>calls.push([r]),serverTimestamp:()=>'now'};
 let c={};const w={DOGA_CTX:()=>c};vm.runInNewContext(read('doga-run.js'),{window:w,document:{getElementById:()=>null},location:{},Object,Error});
 assert.equal(w.DOGA_NET.state(),'wait');c={authReady:true};assert.equal(w.DOGA_NET.state(),'login');assert.throws(()=>w.DOGA_NET.transport(),/giriş/);
 c={fb,me:{uid:'u1'},authReady:true,name:'Ali'};assert.equal(w.DOGA_NET.state(),'ok');
 {const eski=c;let n=0;c={fb:{db:'site'},authReady:true,misafir:async()=>{n++;return {fb:{...fb,db:'misafir'},me:{uid:'g1'}};}};assert.equal(w.DOGA_NET.state(),'login');await w.DOGA_NET.misafir();await w.DOGA_NET.misafir();assert.equal(n,1);assert.equal(w.DOGA_NET.state(),'ok');assert.equal(w.DOGA_NET.uye(),false);assert.equal(w.DOGA_NET.name(),'');assert.equal(w.DOGA_NET.signal().uid,'g1');assert.throws(()=>w.DOGA_NET.board(),/giriş/,'guests have no leaderboard row');c=eski;assert.equal(w.DOGA_NET.uye(),true);assert.equal(w.DOGA_NET.signal().uid,'u1');}
 const t=w.DOGA_NET.transport();const board=[];await t.create('123456',{host:'u1',board});assert.notEqual(calls[0][1].board,board,'iframe objects must be copied');assert.notEqual(Object.getPrototypeOf(calls[0][1].board),Array.prototype);await t.close('123456',['u1','u2']);
 assert.deepEqual(calls.map(x=>x[0]),['raceRooms/123456','raceRooms/123456/players/u1','raceRooms/123456/players/u2','raceRooms/123456']);assert.equal(calls[0][1].createdAt,'now');
});
test('Orman tab switches between the two games',()=>{
 const w={},doc={getElementById:()=>({dataset:{game:'doga-kafa'}})};vm.runInNewContext(read('doga-run.js'),{window:w,document:doc,location:{}});
 assert.match(w.SPKDOGA.view('doga-kafa'),/src="doga-kafa\/index\.html"/);assert.match(w.SPKDOGA.view('doga-run'),/src="doga-run\/index\.html"/);assert.match(w.SPKDOGA.view('doga-kafa'),/\.apk/);
 assert.equal(w.SPKDOGA.open('doga-kafa'),true);assert.equal(w.SPKDOGA.open('doga-run'),false);
});
test('Leaderboard and head soccer bridges write only their own documents',async()=>{
 const calls=[],fb={db:{},doc:(db,...p)=>p.join('/'),getDoc:async()=>({exists:()=>false}),setDoc:async(r,d)=>calls.push([r,d]),updateDoc:async(r,d)=>calls.push([r,d]),deleteDoc:async r=>calls.push([r]),serverTimestamp:()=>'now'};
 const w={DOGA_CTX:()=>({fb,me:{uid:'u1'},authReady:true})};vm.runInNewContext(read('doga-run.js'),{window:w,document:{},location:{},Object,Error});
 const b=w.DOGA_NET.board();assert.equal(await b.mine(),null);await b.save({name:'Ada',char:0,best:5});await b.win('u2_u1',9);const s=w.DOGA_NET.signal();await s.create('123456',{hostName:'Ada',offer:'x'});await s.answer('654321',{guestName:'Ada',answer:'y'});await s.remove('123456');await s.peers.join('123456',{name:'Can',offer:'z'});await s.peers.answer('123456','u2','k');await s.peers.drop('123456','u2');
 assert.deepEqual(calls.map(c=>c[0]),['raceScores/u1','raceDuels/u2_u1','kafaRooms/123456','kafaRooms/654321','kafaRooms/123456','kafaRooms/123456/peers/u1','kafaRooms/123456/peers/u2','kafaRooms/123456/peers/u2']);assert.equal(calls[2][1].host,'u1');assert.equal(calls[3][1].guest,'u1');
});
test('Cinematic intro plays once per visit and then loads the game',()=>{
 const st={},on={},made=[],frame={dataset:{game:'doga-kart',intro:'1',src:'doga-kart/index.html'},addEventListener(){},removeAttribute(){delete this.dataset.src;},parentNode:{classList:{toggle(){}}}},btn=()=>({}),cls={add(){},remove(){},toggle(){}};
 const els={dogaFrame:frame,dogaFull:btn(),dogaExit:btn(),dogaIntroBtn:btn()},doc={getElementById:i=>els[i]||null,createElement:()=>{const e={remove(){this.gone=true;},contentWindow:{focus(){}}};made.push(e);return e;},documentElement:{classList:cls},body:{append(){}}};
 const sessionStorage={getItem:k=>st[k]||null,setItem:(k,v)=>{st[k]=v;}},w={sessionStorage,addEventListener:(k,f)=>{(on[k]??=[]).push(f);},removeEventListener(){}};
 vm.runInNewContext(read('doga-run.js'),{window:w,document:doc,location:{},sessionStorage,setTimeout:()=>1,clearTimeout(){}});
 assert.match(w.SPKDOGA.view('doga-kart'),/data-intro="1" data-src="doga-kart\/index\.html"/);w.SPKDOGA.mount();
 assert.equal(made[0].src,'doga-intro/index.html');assert.equal(frame.src,undefined);
 on.message.forEach(f=>f({source:{},data:{dogaIntro:'bitti'}}));assert.equal(frame.src,undefined,'only the intro frame may end it');
 on.message.forEach(f=>f({source:made[0].contentWindow,data:{dogaIntro:'bitti'}}));assert.equal(frame.src,'doga-kart/index.html');assert.ok(made[0].gone);
 assert.match(w.SPKDOGA.view('doga-run'),/data-src="doga-run\/index\.html"/);assert.doesNotMatch(w.SPKDOGA.view('doga-run'),/data-intro/);
});
test('iPad and iPhone never use Safari full screen, the page-filling mode opens instead',async()=>{
 for(const own of [true,false]){
  let native=0,fills=[];const cls={add(){},remove(){},toggle(){}},frame={dataset:{game:'doga-run'},addEventListener(){},requestFullscreen(){native++;return Promise.resolve();},parentNode:{classList:{toggle:(k,v)=>fills.push([k,v])}}},els={dogaFrame:frame,dogaFull:{},dogaExit:{},dogaIntroBtn:{}};
  const w={SPKOWNFULL:own,addEventListener(){},scrollTo(){}};vm.runInNewContext(read('doga-run.js'),{window:w,document:{getElementById:i=>els[i]||null,documentElement:{classList:cls}},location:{},setTimeout:()=>1,clearTimeout(){}});
  w.SPKDOGA.mount();els.dogaFull.onclick();await null;assert.equal(native,own?0:1);assert.deepEqual(fills,own?[['dogamax',true]]:[]);if(own){els.dogaExit.onclick();assert.deepEqual(fills.at(-1),['dogamax',false]);}
 }
 for(const f of ['maze.js','pomodoro.js','teacher-resources.js','grammar-verse-arcade.js','doga-run.js'])assert.match(read(f),/SPKOWNFULL/,f);
 const flag=(ua,platform,maxTouchPoints)=>{const w={};vm.runInNewContext(/window\.SPKOWNFULL=[^;]+;/.exec(read('index.html'))[0],{window:w,navigator:{userAgent:ua,platform,maxTouchPoints}});return w.SPKOWNFULL;};
 assert.equal(flag('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari','MacIntel',5),true,'iPad');assert.equal(flag('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari','MacIntel',0),false,'Mac');assert.equal(flag('Mozilla/5.0 (iPhone; CPU iPhone OS 18_5)','iPhone',5),true);assert.equal(flag('Mozilla/5.0 (Linux; Android 15)','Linux armv8',5),false);assert.equal(flag('Mozilla/5.0 (Windows NT 10.0)','Win32',10),false,'smart board');
});
test('game pages keep valid shader code and the current school name',()=>{
 for(const d of fs.readdirSync(www,{withFileTypes:true}).filter(d=>d.isDirectory()))for(const f of fs.readdirSync(path.join(www,d.name)).filter(f=>f.endsWith('.html'))){
  const s=fs.readFileSync(path.join(www,d.name,f),'utf8');if(!/WebGLRenderer|gl_FragColor/.test(s))continue;
  assert.doesNotMatch(s,/#eli(?!f)/,d.name+'/'+f);assert.doesNotMatch(s,/Bo(?:ğ|\\u011F)a (?:Koleji|College|Coin|Stars|10\.5)|BO(?:Ğ|\\u011E)A(?: KOLEJ|"|<)/i,d.name+'/'+f);
 }
});
test('paylaşılan okul bağlantısı Okulunu Kur sayfasını kodla açar',()=>{
 const w={};vm.runInNewContext(read('doga-run.js'),{window:w,document:{getElementById:()=>null},location:{},Object,Error});const D=w.SPKDOGA;
 assert.equal(D.has('okulunu-kur/ABdZ9cLPF_-x'),true);assert.match(D.view('okulunu-kur/ABdZ9cLPF_-x'),/src="okulunu-kur\/index\.html#okul=ABdZ9cLPF_-x"/);
 const kotu=D.view('okulunu-kur/A"><img src=x onerror=1>');assert.ok(!/<img src=x/.test(kotu));assert.match(kotu,/#okul=Aimgsrcxonerror1"/);
 assert.match(D.view('okulunu-kur/%%%'),/#okul=x"/);assert.equal(D.has('doga-run/ABCDEFGH'),false);
});
test('MUN etkinliğinden oyuna geçilir',()=>{const fs=require('node:fs'),p=require('node:path').join(__dirname,'../www/');assert.match(fs.readFileSync(p+'school-activities.js','utf8'),/oyun:\['orman-mun'/);assert.match(fs.readFileSync(p+'doga-run.js','utf8'),/'orman-mun':\['🌍 Orman MUN','orman-mun\/index\.html'/);});
test('Münazara etkinliğinden oyuna geçilir',()=>{assert.match(read('school-activities.js'),/oyun:\['orman-munazara'/);assert.match(read('doga-run.js'),/'orman-munazara':\['🗣️ Münazara','orman-munazara\/index\.html'/);});
test('Kapıdağ 2 sekme çubuğundan gizlenir ama doğrudan bağlantı ve oda koduyla açılır',()=>{
 const w={};vm.runInNewContext(read('doga-run.js'),{window:w,document:{getElementById:()=>null},location:{},Object,Error});const D=w.SPKDOGA;
 assert.doesNotMatch(D.view(),/href="#kapidag-2"/);
 assert.match(D.view('kapidag-2'),/<a href="#kapidag-2" aria-current="page">/);
 assert.equal(D.has('kapidag-2/123456'),true);assert.equal(D.has('bordo2'),true);
 assert.match(D.view('kapidag-2/123456'),/data-src="bordo2\/index\.html#oda=123456"/);
 w.Capacitor={isNativePlatform:()=>true};
 assert.match(D.view(),/href="#kapidag-2"/);
});

test('Liman AVM translations stay on individual lines and cannot recursively grow labels',()=>{
 const lines=read('doga-run/index.html').split(/\r?\n/).filter(line=>/AVM.*\|.*AVM/.test(line)&&line.length<400);
 assert.equal(lines.length,8);
 for(const line of lines){
  assert.equal(line.split('|').length,2);
  assert.doesNotMatch(line,/\\[rn]/);
  assert.equal(line.trim(),line);
 }
});
