(function(root,factory){
 const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKMULTIUI=api;
})(typeof window!=='undefined'?window:null,function(){
 'use strict';
 function create({units,esc,store,lang,route}){
  const it=lang==='it',tr=(en,italian)=>it?italian:en;
  const groups=units.map(u=>({id:u.id,title:u.title,topics:u.topics.filter(t=>!t.test).map(t=>({...t,key:u.id+'/'+t.id}))})).filter(u=>u.topics.length);
  const all=new Set(groups.flatMap(u=>u.topics.map(t=>t.key)));
  const read=()=>{const saved=store.get('multiPractice',{});return {ids:new Set((Array.isArray(saved.ids)?saved.ids:[]).filter(id=>all.has(id))),count:[10,20,30,50].includes(saved.count)?saved.count:10};};
  let selection=read();
  function save(){store.set('multiPractice',{ids:[...selection.ids],count:selection.count});}
  function render(){
   const title=tr('Practice multiple topics','Esercitati su più argomenti');
   const groupsHtml=groups.map((u,i)=>{
    const checked=u.topics.every(t=>selection.ids.has(t.key));
    return '<details class="mp-group" style="margin:.6rem 0" '+(i===0?'open':'')+'><summary>'+esc(u.title)+'</summary>'+
     '<label><input type="checkbox" data-mp-group="'+esc(u.id)+'" '+(checked?'checked':'')+'> '+tr('Select unit','Seleziona unità')+'</label>'+
     '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:.4rem;margin:.6rem 0">'+
     u.topics.map(t=>'<label style="display:flex;gap:.45rem;align-items:center"><input type="checkbox" data-mp-topic="'+esc(t.key)+'" '+(selection.ids.has(t.key)?'checked':'')+'> '+esc(t.title)+'</label>').join('')+'</div></details>';
   }).join('');
   return '<section class="card sec" id="multi-practice"><h2>'+title+'</h2><p class="muted">'+
    tr('Tick one or more topics. Questions will be mixed from your selection.','Seleziona uno o più argomenti. Le domande saranno mescolate dalla selezione.')+
    '</p><form id="multi-practice-form"><div class="row"><button type="button" class="btn sm alt" data-mp-action="all">'+tr('Select all','Seleziona tutto')+
    '</button><button type="button" class="btn sm alt" data-mp-action="clear">'+tr('Clear','Deseleziona')+'</button></div>'+
    groupsHtml+'<div class="row sec"><label>'+tr('Questions','Domande')+' <select id="mp-count">'+
    [10,20,30,50].map(n=>'<option '+(n===selection.count?'selected':'')+'>'+n+'</option>').join('')+
    '</select></label><span id="mp-selected" aria-live="polite">'+selection.ids.size+' '+tr('topics selected','argomenti selezionati')+
    '</span><button class="btn" id="mp-start" '+(selection.ids.size?'':'disabled')+'>'+tr('Start mixed practice','Inizia esercitazione mista')+'</button></div></form></section>';
  }
  function sync(){
   const form=document.getElementById('multi-practice-form');if(!form)return;
   form.querySelectorAll('[data-mp-topic]').forEach(el=>{el.checked=selection.ids.has(el.dataset.mpTopic);});
   form.querySelectorAll('[data-mp-group]').forEach(el=>{
    const u=groups.find(x=>x.id===el.dataset.mpGroup);if(!u)return;
    const n=u.topics.filter(t=>selection.ids.has(t.key)).length;
    el.checked=n===u.topics.length;el.indeterminate=n>0&&n<u.topics.length;
   });
   document.getElementById('mp-selected').textContent=selection.ids.size+' '+tr('topics selected','argomenti selezionati');
   document.getElementById('mp-start').disabled=!selection.ids.size;
  }
  function change(e){
   const el=e.target;
   if(el.id==='mp-count'){selection.count=Number(el.value);save();return;}
   if(el.dataset.mpTopic!==undefined){
    if(all.has(el.dataset.mpTopic)){if(el.checked)selection.ids.add(el.dataset.mpTopic);else selection.ids.delete(el.dataset.mpTopic);}
   }else if(el.dataset.mpGroup!==undefined){
    const u=groups.find(x=>x.id===el.dataset.mpGroup);if(!u)return;
    u.topics.forEach(t=>{if(el.checked)selection.ids.add(t.key);else selection.ids.delete(t.key);});
   }else return;
   save();sync();
  }
  function multiClick(e){
   const el=e.target.closest&&e.target.closest('[data-mp-action]');if(!el)return;
   e.preventDefault();selection.ids=el.dataset.mpAction==='all'?new Set(all):new Set();save();sync();
  }
  function multiSubmit(e){
   if(e.target.id!=='multi-practice-form')return;e.preventDefault();if(!selection.ids.size)return;
   save();if(location.hash==='#q-custom')route();else location.hash='q-custom';
  }
  document.addEventListener('change',change);document.addEventListener('click',multiClick);document.addEventListener('submit',multiSubmit);
  function config(){return {ids:[...selection.ids],count:selection.count};}
  function refresh(){sync();}
  return {render,config,refresh};
 }
 return {create};
});
