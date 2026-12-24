(function(root,factory){
 const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKCATALOG=api;
})(typeof window!=='undefined'?window:null,function(){
 'use strict';
 function create(items,exp,lang){
  const groups=[],byKey=new Map();
  for(const item of items){
   const key=JSON.stringify([item.u,item.t]);let group=byKey.get(key);
   if(!group){group={id:groups.length,u:item.u,t:item.t,items:[],levels:new Map()};byKey.set(key,group);groups.push(group);}
   group.items.push(item);
  }
  for(const g of groups){
   const add=lv=>g.levels.set(lv,(g.levels.get(lv)||0)+1);
   g.items.forEach(x=>add(x.lv));
   const eligible=lang==='it'?g.items.filter(x=>x.lv!=='Pre-A1'):[];
   if(eligible.length)for(let n=0;n<400;n++)add(eligible[Math.floor(n/20)%eligible.length].lv);
  }
  const countGroup=(g,lv)=>lv==='all'?g.items.length+(lang==='it'&&g.items.some(x=>x.lv!=='Pre-A1')?400:0):(g.levels.get(lv)||0);
  const list=(unit='all',lv='all')=>groups.filter(g=>(unit==='all'||g.u===unit)&&countGroup(g,lv)>0);
  const count=(unit='all',lv='all')=>list(unit,lv).reduce((n,g)=>n+countGroup(g,lv),0);
  function rows(id,lv='all'){
   const g=groups[Number(id)];if(!g)return [];
   const all=g.items.concat(exp.speakingFor(g.items,lang));
   return lv==='all'?all:all.filter(x=>x.lv===lv);
  }
  return {list,count,countGroup,rows};
 }
 return {create};
});
