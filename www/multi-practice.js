(function(root,factory){
 const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKMULTI=api;
})(typeof window!=='undefined'?window:null,function(){
 'use strict';
 function shuffle(items,random){
  const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;
 }
 function selectQuestions(topics,count,getBank,random=Math.random,arrange=shuffle){
  const active=shuffle(topics,random).map(t=>({id:t.id,questions:null,index:0}));
  const out=[],seen=new Set();
  while(active.length&&out.length<count){
   for(let i=0;i<active.length&&out.length<count;){
    const entry=active[i];
    if(!entry.questions)entry.questions=arrange(getBank(entry.id)||[],random);
    let q;
    while(entry.index<entry.questions.length){
     const candidate=entry.questions[entry.index++];
     if(!Array.isArray(candidate)||!candidate[1])continue;
     const key=String(candidate[1]).toLowerCase().replace(/\s+/g,' ').trim();
     if(!seen.has(key)){seen.add(key);q=candidate;break;}
    }
    if(q)out.push({q,tid:entry.id});
    if(entry.index>=entry.questions.length)active.splice(i,1);else i++;
   }
  }
  return out;
 }
 const topicKey=(unitId,topicId)=>unitId+'/'+topicId;
 return {shuffle,selectQuestions,topicKey};
});
