const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),vm=require('node:vm');
const www=path.join(__dirname,'../www'),read=f=>fs.readFileSync(path.join(www,f),'utf8'),{adlar,kopru,KOPRU}=require('../scripts/strip-mobile.cjs');
test('Play paketinde iki oyunun adı değişir, adresler ve site aynı kalır',()=>{
 const d=fs.mkdtempSync(path.join(os.tmpdir(),'spkplay'));try{
  for(const f of ['doga-run.js','speako-guys/index.html','speakoblox/index.html']){fs.mkdirSync(path.dirname(path.join(d,f)),{recursive:true});fs.copyFileSync(path.join(www,f),path.join(d,f));}
  assert.ok(adlar(d)>=10);for(const f of ['doga-run.js','speako-guys/index.html','speakoblox/index.html'])assert.doesNotMatch(fs.readFileSync(path.join(d,f),'utf8'),/Speakoblox|SPEAKOBLOX|Speako Guys|SPEAKO GUYS|>BLOX<|>GUYS</,f);
  const w={};vm.runInNewContext(fs.readFileSync(path.join(d,'doga-run.js'),'utf8'),{window:w,document:{getElementById:()=>null},location:{},Object,Error});const h=w.SPKDOGA.view('speakoblox');assert.match(h,/href="#speakoblox"[^>]*>Speako Blocks</);assert.match(h,/href="#speako-guys"[^>]*>Speako Runners</);assert.match(h,/src="speakoblox\/index\.html"/);
  assert.equal(kopru(d),2);assert.equal(kopru(d),0);assert.ok(fs.readFileSync(path.join(d,'speakoblox/index.html'),'utf8').indexOf(KOPRU)<fs.readFileSync(path.join(d,'speakoblox/index.html'),'utf8').indexOf('<script type="module">'));
 }finally{fs.rmSync(d,{recursive:true,force:true});}
 assert.match(read('doga-run.js'),/Speakoblox/);
});
test('konuşan bütün oyunlar telefon sesi köprüsünü alabilir',()=>{for(const g of fs.readdirSync(www).filter(d=>fs.existsSync(path.join(www,d,'index.html')))){const s=read(g+'/index.html');if(s.includes('SpeechSynthesisUtterance'))assert.match(s,/<head[^>]*>/i,g);}});
const kur=()=>{const cagri=[];let dinle;const p={addListener:async(a,f)=>{dinle=f;},voices:async()=>({voices:[{name:'en-gb-x-a-local',lang:'en-GB',network:false},{name:'tr-tr-x-b-local',lang:'tr-TR',network:false}]}),speak:async o=>{cagri.push(o);},stop:async()=>{cagri.push('dur');}};
 const w={Capacitor:{isNativePlatform:()=>true}};vm.runInNewContext(read('mobile-tts.js').replace("import('./vendor/capacitor-core.js')",'cekirdek()'),{window:w,cekirdek:async()=>({registerPlugin:()=>p}),setTimeout,console,Object,String,Promise});return {w,cagri,olay:e=>dinle(e)};};
const bekle=()=>new Promise(r=>setTimeout(r,15));
test('telefon sesi tarayıcı sesi gibi sırayla okur',async()=>{
 const {w,cagri,olay}=kur(),l=[];await bekle();assert.deepEqual(Array.from(w.speechSynthesis.getVoices(),v=>v.lang),['en-GB','tr-TR']);
 const soz=(t,v)=>{const u=new w.SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=.9;if(v)u.voice=v;for(const k of ['start','end','error'])u['on'+k]=e=>l.push(t+':'+k+(e.error?'/'+e.error:''));w.speechSynthesis.speak(u);return u;};
 soz('Bir');soz('İki',w.speechSynthesis.getVoices()[1]);await bekle();assert.equal(cagri.length,1);assert.deepEqual([cagri[0].text,cagri[0].lang,cagri[0].rate],['Bir','en-GB',.9]);assert.equal(w.speechSynthesis.speaking,true);
 olay({type:'start',id:cagri[0].id});olay({type:'end',id:cagri[0].id});await bekle();assert.deepEqual([cagri[1].text,cagri[1].lang,cagri[1].voice],['İki','tr-TR','tr-tr-x-b-local']);
 w.speechSynthesis.cancel();await bekle();assert.equal(cagri[2],'dur');olay({type:'end',id:cagri[1].id});assert.deepEqual(l,['Bir:start','Bir:end','İki:error/canceled']);assert.equal(w.speechSynthesis.speaking,false);
});
test('iptalden hemen sonra yeni söz okunur',async()=>{const {w,cagri}=kur();await bekle();w.speechSynthesis.speak(new w.SpeechSynthesisUtterance('eski'));await bekle();w.speechSynthesis.cancel();w.speechSynthesis.speak(new w.SpeechSynthesisUtterance('yeni'));await bekle();assert.equal(cagri.at(-1).text,'yeni');});
test('web sayfasında ve sesi olan cihazda hiçbir şey değişmez',()=>{for(const w of [{},{Capacitor:{isNativePlatform:()=>false}},{speechSynthesis:1,Capacitor:{isNativePlatform:()=>true}}]){const once=w.speechSynthesis;vm.runInNewContext(read('mobile-tts.js'),{window:w});assert.equal(w.speechSynthesis,once);}});
test('mağaza paketinde reklam düğmesi çıkmaz, sitede çıkar',()=>{
 const dene=cap=>{let n=0;const el=()=>({setAttribute(){},appendChild(){},dataset:{},classList:{add(){},remove(){}}}),doc={querySelector:()=>({querySelector:()=>({appendChild:()=>n++})}),createElement:el,body:{appendChild(){},classList:{add(){},remove(){}}},head:{appendChild(){}},addEventListener(){}};const w={addEventListener(){},Capacitor:cap,SPK_ADS_CONFIG:{}};vm.runInNewContext(read('ads-ui.js'),{window:w,document:doc,sessionStorage:{getItem:()=>null},location:{hash:''},console});return n;};
 assert.equal(dene(undefined),1);assert.equal(dene({isNativePlatform:()=>true,isPluginAvailable:()=>false}),0);
});
test('sınav adlarının geçtiği sayfalarda bağımsızlık notu var',()=>assert.ok(read('app.js').split('${MARKANOT}').length-1>=4));
test('Android eklentisi kayıtlı',()=>{const a=path.join(__dirname,'../android/app/src/main');assert.match(fs.readFileSync(path.join(a,'java/app/speakopat/english/MainActivity.java'),'utf8'),/registerPlugin\(SpkTtsPlugin\.class\)/);assert.match(fs.readFileSync(path.join(a,'AndroidManifest.xml'),'utf8'),/TTS_SERVICE/);assert.ok(read('index.html').indexOf('mobile-tts.js')<read('index.html').indexOf('mobile-speech.js'));});
