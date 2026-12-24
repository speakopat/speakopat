/* Speak soru bankası: speaking-bank-1..3.js metinlerini okur, konu sözcüklerinden seviyeye uygun çeşitlemeler üretir. Yalnızca İngilizce içerik. */
(function(root,factory){const node=typeof module==='object'&&module.exports,api=factory(node?[1,2,3].map(n=>require('./speaking-bank-'+n+'.js')):root.SPKBANKTXT||[]);if(node)module.exports=api;if(root)root.SPKBANK=api;})(typeof window!=='undefined'?window:null,function(texts){
'use strict';
const LV=['Pre-A1','A1','A2','B1','B2','C1','C2'];
/* n: günlük şeyler, d: tartışmalı konular, p: sorunlar. Kalıplar tekil/çoğul ve -ing adlarının hepsiyle doğru cümle kurar. */
const FRAMES={
 n:[['A1','Do you like {x}? Say one more thing.'],['A2','What do you like about {x}? What don\'t you like?'],['A2','Who do you know that likes {x}? Talk about this person.'],['B1','What are the good and bad sides of {x}?'],['B1','Why do some people love {x} while others don\'t?'],['B1','How has your opinion of {x} changed since you were younger?'],['B1','Can you imagine a year without {x}? What would be different?']],
 d:[['B2','Do the advantages of {x} outweigh the disadvantages? Explain.'],['B2','How might people\'s attitude to {x} change over the next twenty years?'],['C1','What do people often misunderstand about {x}?'],['C1','Who gains and who loses from {x}?'],['C2','What would a thoughtful critic of {x} say, and how would you answer?'],['C2','What does our attitude to {x} reveal about our values?']],
 p:[['B2','What are the main causes of {x}, and what can young people do about it?'],['B2','Why do many people prefer not to talk about {x}?'],['C1','Who should take the lead in dealing with {x}: individuals, companies or governments?'],['C1','Why is it so difficult to find a lasting solution to {x}?'],['C2','Is {x} a problem to be solved or a condition to be managed? Justify your view.']]
};
/* Eski konu adları: kayıtlı ödev ve oyun seçimleri çalışmaya devam eder. */
const OLD={'gen~Opinions':'gen~Opinion','gen~Routines':'gen~Daily life','gen~Sports':'gen~Sport','gen~Holidays':'gen~Travel','gen~Pets':'gen~Animals','gen~Birthdays':'gen~Celebrations','gen~Nature':'gen~Environment','gen~Cities':'gen~Town','gen~Cambridge: personal':'gen~Interview','gen~Cambridge: opinion':'gen~Opinion','gen~Cambridge: discussion':'gen~Discussion','gen~Cambridge: describe':'gen~Describe','u5~Comparison':'u5~Adjectives & Comparison','u6~Relative Clauses':'u6~Relative clauses','u7~Conditionals & Wish':'u7~Conditionals','u8~Conjunctions 1':'u8~Cause, effect & paired conjunctions','u9~Conjunctions 2':'u9~Contrast, purpose & condition','u10~Gerunds & Infinitives':'u10~Gerunds & infinitives','u11~Reported Speech':'u11~Reported speech','u12~Determiners & Tags':'u12~Quantifiers & tags'};
const HINT={'Pre-A1':['One word or a short sentence is enough.','5 sn'],A1:['Say one or two short sentences.','10-15 sn'],A2:['Say two or three sentences and give one reason with "because".','20-30 sn'],B1:['Give your answer, a reason and an example from your life.','45 sn'],B2:['Give your opinion, two reasons and an example, then sum up.','60 sn'],C1:['Take a clear position, look at the other side and draw a conclusion.','90 sn'],C2:['Question the question itself, weigh the views and defend a precise position.','2 dk']};
function parse(){
 const out=[];let u='',t='';
 for(const line of texts.join('\n').split('\n')){
  if(!line)continue;
  if(line.startsWith('# ')){[u,t]=line.slice(2).split('|');continue;}
  const i=line.indexOf(' '),k=line.slice(0,i),list=line.slice(i+1).split('~');
  if(FRAMES[k])for(const [lv,f] of FRAMES[k])for(const x of list)out.push({u,t,q:f.replace('{x}',x),lv,src:'var'});
  else for(const q of list)out.push({u,t,q,lv:k,src:'sp'});
 }
 return out;
}
let all=null;const rows=()=>(all||(all=parse())).map(x=>({...x}));
function apply(items){items.splice(0,items.length,...rows());return items;}
const alias=v=>typeof v==='string'&&v.startsWith('s:')&&OLD[v.slice(2)]?'s:'+OLD[v.slice(2)]:v;
const norm=s=>String(s).toLowerCase().replace(/\s+/g,' ').trim();
/* Aynı konu ve seviyeden, tükenirse aynı seviyenin öteki konularından gerçek sorular */
function similar(items,item,used,count=5,random=Math.random){
 const free=items.filter(x=>x.lv===item.lv&&!used.has(norm(x.q))),mix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;},out=[];
 for(const x of [...mix(free.filter(x=>x.u===item.u&&x.t===item.t)),...mix(free.filter(x=>x.u===item.u&&x.t!==item.t))]){const k=norm(x.q);if(used.has(k))continue;used.add(k);out.push(x.q);if(out.length===count)break;}
 return out;
}
return {LV,OLD,HINT,rows,apply,alias,similar};
});
