const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'..','www');
function boot(lang){
 const elements=new Map(),storage=new Map(),listeners={};
 function element(id=''){return {id,innerHTML:'',textContent:'',value:'60',style:{},dataset:{},classList:{add(){},remove(){},toggle(){}},querySelectorAll(){return []},querySelector(){return null},setAttribute(){},addEventListener(){},appendChild(){},insertAdjacentHTML(){},remove(){},focus(){},contains(){return true}}}
 const document={createTreeWalker(){return {nextNode(){return null}}},body:element(),head:element(),documentElement:element(),getElementById(id){if(!elements.has(id))elements.set(id,element(id));return elements.get(id)},createElement(){return element()},querySelector(){return element()},querySelectorAll(){return []},addEventListener(k,f){(listeners[k]||=[]).push(f)}};
 const ctx={document,console,location:{hash:''},navigator:{},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},SPKLANG:lang,NodeFilter:{SHOW_TEXT:4},MutationObserver:class {observe(){} disconnect(){}},
 cancelAnimationFrame(){},requestAnimationFrame:()=>0,setTimeout:()=>0,clearTimeout(){},setInterval:()=>1,clearInterval(){},addEventListener(){},scrollTo(){},Date,Math:Object.create(Math)};
 ctx.SPKWORDTOOLS={install(){}};ctx.window=ctx;vm.createContext(ctx);
 const run=(file)=>vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),ctx,{filename:file});
 run(lang==='it'?'data-it.js':'data.js');if(lang!=='it')run('packs.js');
 for(const f of ['bastan-sona-basics.js','bastan-sona.js','writing-course-1.js','writing-course-2.js','writing-course-3.js','writing-samples-1.js','writing-samples-2.js','writing-samples-3.js','writing-course.js','lgs-1.js','lgs-2.js','lgs-3.js','lgs.js','exam-bank.js','exam-builder.js','drama-plots.js','drama-maker.js','activities-mun.js','activities-data.js','school-activities.js','worksheet-data.js','worksheet-maker.js','worksheet-ui.js','speaking-bank-1.js','speaking-bank-2.js','speaking-bank-3.js','speaking-bank.js','question-elim.js','mistakes.js','streak.js','learn-next.js','library-core.js','literature-catalog-ui.js','literature-extra.js','trivia-open.js','trivia-extra-open.js','football-content.js','trivia-facts.js','trivia-extra.js','trivia-content.js','italian-grammar.js','grammar-extra.js','question-expansion.js','tournament-core.js','roster-builder.js','speaking-games.js','multi-practice.js','multi-sources.js','multi-practice-ui.js','speaking-catalog.js','speaking-prea1.js','journey-data.js','journey-topics.js','speech-feedback.js','speech-input.js','journey.js','journey-duo.js','grammar-map.js','grammar-curriculum.js','grammar-guide.js','phrasal-data.js','phrasal.js','avatars.js','classopat-core.js','classopat-ui.js','drama-originals.js','game-studio.js','studio-sources.js','game-studio-ui.js','common-phrases.js','translate-widget.js','phrase-ui.js','question-quality.js','vocab-hints.js','full-drama.js','drama-extra.js','reading-more.js','reading-paired.js','reading-interest.js','deep-data.js','deep-library.js','ataturk-data.js','ataturk-learning.js','wheel-sound.js','creator-ideas.js','creator-variants.js','creator-generator-ui.js','creator-ui.js','verb-to-be.js','advanced-exams.js','advanced-questions.js','creator-sources-ui.js'])run(f);
 let app=fs.readFileSync(path.join(root,'app.js'),'utf8');
 const end=app.indexOf('Object.assign(window.SPKAPP,{addXP,route');
 if(end<0)throw Error('Missing app test boundary');
 app=app.slice(0,end)+'globalThis.__features={U,LU,S,W,V,vQs,vSpell,vSent,SPK,GEN,topicById,topic,startQuiz,showSpeak,speakView,practiceMenu,spCatalog,getQuiz:()=>Q,answer,daily,streak,addXP,mist,seri,store,quizEnd,route,SP,DU,SPKEXP,triviaBank,studio,TRN,tBuild,tAdvance,tDone};\n}';
 vm.runInContext(app,ctx,{filename:'app.js'});
 return {ctx,features:ctx.__features,document,listeners};
}
module.exports={boot};
