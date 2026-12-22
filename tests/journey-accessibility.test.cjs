const {test}=require('node:test'),assert=require('node:assert/strict');
const journey=require('../www/journey'),speech=require('../www/speech-feedback');
function setup(lesson){
 const events={},app={innerHTML:''},pairs=Array.from({length:12},(_,i)=>({en:'I have item '+i,it:'Ho oggetto '+i,tr:'Nesne '+i}));
 const sections=[{level:'Pre-A1',part:0,units:[{title:{tr:'Intro'},pairs}]}];
 const progress={...journey.initial(),done:Array.from({length:lesson},(_,i)=>'0/0/'+i)};
 const old={window:global.window,document:global.document,location:global.location};
 global.window={scrollTo(){},addEventListener(){}};
 global.location={hash:'#journey/lesson/0/0/'+lesson};
 global.document={querySelectorAll:()=>[],getElementById:()=>({checked:true}),addEventListener:(k,f)=>{events[k]=f;}};
 const api=journey.create({app,sections,lang:'en',store:{get:(k,d)=>k==='journey-v2-en'?progress:d,set(){}},esc:String,speak(){}});
 api.route();
 const click=dataset=>events.click({target:{closest:()=>({dataset})}});
 const skipped=()=>events['spk-speech-result']({target:{closest:()=>true},detail:{skipped:true}});
 const restore=()=>{for(const [k,v] of Object.entries(old))global[k]=v;};
 return {app,click,skipped,restore};
}
test('Listening replacement is immediate, answerable, and remembered when requested',()=>{
 const t=setup(1);try{
  assert.match(t.app.innerHTML,/Listening yapamıyorum/);
  t.click({jAction:'replace'});
  assert.match(t.app.innerHTML,/data-j-option/);assert.doesNotMatch(t.app.innerHTML,/data-j-action="audio"/);
  assert.doesNotMatch(t.app.innerHTML,/Doğru!/);
  t.click({jOption:'0'});t.click({jAction:'next'});
  assert.match(t.app.innerHTML,/data-j-option/);assert.doesNotMatch(t.app.innerHTML,/data-j-action="audio"/);
 }finally{t.restore();}
});
test('Speaking fallback remains a scored exercise and hides skip',()=>{
 const t=setup(3);try{
  assert.match(t.app.innerHTML,/Speaking yapamıyorum/);
  t.skipped();
  assert.match(t.app.innerHTML,/data-j-tile|data-j-option/);
  assert.doesNotMatch(t.app.innerHTML,/Atlandı|data-j-action="self"/);
  assert.doesNotMatch(speech.widget('Hello','read',{hideSkip:true}),/data-speech="skip"/);
  assert.match(speech.widget('Hello','read'),/data-speech="skip"/);
 }finally{t.restore();}
});