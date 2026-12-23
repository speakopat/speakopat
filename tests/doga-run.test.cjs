const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const www=path.resolve(__dirname,'..','www'),read=f=>fs.readFileSync(path.join(www,f),'utf8');
test('Doğa Run is reachable from desktop and mobile menus and cached for offline use',()=>{
 const html=read('index.html');assert.equal(html.split('href="#doga-run"').length-1,2);
 assert.ok(html.indexOf('doga-run.js')<html.indexOf('"app.js"'));
 const sw=read('sw.js');for(const f of ['doga-run.js','doga-run/index.html']){assert.ok(sw.includes("'"+f+"'"));assert.ok(fs.existsSync(path.join(www,f)));}
});
test('Doğa Run offers the APK on the web but not inside the store app',()=>{
 const apk=path.join(www,'doga-run/Doga-10.5-Run.apk');assert.equal(fs.readFileSync(apk).subarray(0,2).toString(),'PK');
 const page=w=>{vm.runInNewContext(read('doga-run.js'),{window:w,document:{},location:{}});return w.SPKDOGA.view();};
 assert.match(page({}),/href="doga-run\/Doga-10\.5-Run\.apk" download/);
 assert.doesNotMatch(page({Capacitor:{isNativePlatform:()=>true}}),/\.apk/);
 assert.match(JSON.parse(fs.readFileSync(path.resolve(www,'../package.json'),'utf8')).scripts['mobile:sync'],/strip-mobile/);
});
test('Doğa Run bridge reports sign-in state and writes only to the race room',async()=>{
 const calls=[],fb={db:{},doc:(db,...p)=>p.join('/'),collection:(db,...p)=>p.join('/'),getDoc:async()=>({exists:()=>false}),setDoc:async(r,d)=>calls.push([r,d]),deleteDoc:async r=>calls.push([r]),serverTimestamp:()=>'now'};
 let c={};const w={DOGA_CTX:()=>c};vm.runInNewContext(read('doga-run.js'),{window:w,document:{getElementById:()=>null},location:{},Object,Error});
 assert.equal(w.DOGA_NET.state(),'wait');c={authReady:true};assert.equal(w.DOGA_NET.state(),'login');assert.throws(()=>w.DOGA_NET.transport(),/giriş/);
 c={fb,me:{uid:'u1'},authReady:true,name:'Ali'};assert.equal(w.DOGA_NET.state(),'ok');
 const t=w.DOGA_NET.transport();const board=[];await t.create('123456',{host:'u1',board});assert.notEqual(calls[0][1].board,board,'iframe objects must be copied');assert.notEqual(Object.getPrototypeOf(calls[0][1].board),Array.prototype);await t.close('123456',['u1','u2']);
 assert.deepEqual(calls.map(x=>x[0]),['raceRooms/123456','raceRooms/123456/players/u1','raceRooms/123456/players/u2','raceRooms/123456']);assert.equal(calls[0][1].createdAt,'now');
});
