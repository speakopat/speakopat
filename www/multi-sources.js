(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKMULTISOURCES=api;})(typeof window!=='undefined'?window:null,function(){
'use strict';
const prefix='multi:';
const alias=v=>(typeof window!=='undefined'&&window.SPKBANK?window.SPKBANK.alias(v):v); // adı değişen konuşma konuları
function unpack(value){
 if(typeof value!=='string'||!value.startsWith(prefix))return [alias(value)];
 try{const a=JSON.parse(decodeURIComponent(value.slice(prefix.length)));return Array.isArray(a)&&a.length?[...new Set(a.filter(x=>typeof x==='string').map(alias))]:[];}catch{return [];}
}
function pack(values){const a=[...new Set(values.filter(x=>typeof x==='string'&&x))];return a.length===1?a[0]:prefix+encodeURIComponent(JSON.stringify(a));}
function includes(value,item){const a=unpack(value);return a.includes('all')||a.includes(item);}
function mixPools(values,getPool,count,random=Math.random){
 const pools=values.map(v=>({items:getPool(v).slice(),i:0}));const out=[],seen=new Set();
 const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
 pools.forEach(p=>shuffle(p.items));
 while(pools.length&&out.length<count){
  for(let i=0;i<pools.length&&out.length<count;){const p=pools[i];let x;
   while(p.i<p.items.length){const n=p.items[p.i++],key=typeof n==='string'?n:JSON.stringify(n);if(!seen.has(key)){seen.add(key);x=n;break;}}
   if(x!==undefined)out.push(x);
   if(p.i>=p.items.length)pools.splice(i,1);else i++;
  }
 }
 return shuffle(out);
}
function install(root=document){
 const ids=new Set(['dsrc','tsrc','bsrc','studio-source','sg-topic','spu','ph-cat','fqcat']);
 const deferred=new Set(['spu','ph-cat','fqcat']);
 const initialized=new WeakSet(),special=new Set(['all','mixed','g:mix']);
 const make=(tag,txt)=>{const e=document.createElement(tag);if(txt)e.textContent=txt;return e;};
 function enhance(select){
  if(!ids.has(select.id)||initialized.has(select))return;initialized.add(select);
  const unique=new Set();const options=[...select.options].filter(o=>!o.dataset.multiValue&&!unique.has(o.value)&&(unique.add(o.value),true)),valid=new Set(options.map(o=>o.value));
  if(!options.length)return;
  let stored=[];try{stored=JSON.parse(localStorage.getItem('spk.multisource.'+select.id)||'[]');}catch{}
  let selected=new Set((stored.length?stored:unpack(select.value)).filter(v=>valid.has(v)));
  if(!selected.size)selected.add(options[0].value);
  const fallback=options.find(o=>special.has(o.value))?.value||options[0].value;
  const panel=make('details');panel.className='multi-source-picker qcard';panel.style.cssText='margin:.5rem 0;max-width:760px';
  const summary=make('summary'),status=make('span');summary.append(status);panel.append(summary);
  const search=make('input');search.type='search';search.className='namein';search.placeholder='Kategori ara';search.style.width='100%';panel.append(search);
  const actions=make('div');actions.className='row';const clear=make('button','Seçimi temizle');clear.type='button';clear.className='btn sm alt';actions.append(clear);panel.append(actions);
  const body=make('div');body.style.cssText='max-height:340px;overflow:auto';panel.append(body);
  const boxes=[],groups=new Map();
  for(const o of options){
   const name=o.parentElement.tagName==='OPTGROUP'?o.parentElement.label:'Genel';
   if(!groups.has(name)){const group=make('details'),head=make('summary',name),list=make('div');group.append(head,list);body.append(group);groups.set(name,{group,list,items:[]});}
   const g=groups.get(name),label=make('label'),box=make('input');box.type='checkbox';box.value=o.value;
   label.style.cssText='display:flex;gap:.45rem;align-items:center;padding:.2rem';label.append(box,document.createTextNode(o.textContent));g.list.append(label);g.items.push({box,label});boxes.push(box);
  }
  function sync(dispatch){
   boxes.forEach(b=>b.checked=selected.has(b.value));
   const vals=[...selected],v=pack(vals);
   let synthetic=select.querySelector('option[data-multi-value]');
   if(v.startsWith(prefix)){if(!synthetic){synthetic=make('option');synthetic.dataset.multiValue='1';synthetic.hidden=true;select.append(synthetic);}synthetic.value=v;}
   select.value=v;
   status.textContent='Birden fazla kategori seç · '+vals.length+' seçili';
   try{localStorage.setItem('spk.multisource.'+select.id,JSON.stringify(vals));}catch{}
   if(dispatch)select.dispatchEvent(new Event('change',{bubbles:true}));
  }
  for(const g of groups.values()){
   const btn=make('button','Bu grubu seç');btn.type='button';btn.className='btn sm alt';
   btn.onclick=e=>{e.preventDefault();e.stopPropagation();selected=new Set([...selected].filter(v=>!special.has(v)));for(const {box} of g.items)if(!special.has(box.value))selected.add(box.value);if(!selected.size)selected.add(fallback);sync(!deferred.has(select.id));};
   g.group.firstChild.append(' ',btn);
  }
  body.addEventListener('change',e=>{const b=e.target;if(b.type!=='checkbox')return;
   if(b.checked){if(special.has(b.value))selected.clear();else for(const v of [...selected])if(special.has(v))selected.delete(v);selected.add(b.value);}
   else selected.delete(b.value);
   if(!selected.size)selected.add(fallback);sync(!deferred.has(select.id));
  });
  clear.onclick=()=>{selected=new Set([fallback]);sync(!deferred.has(select.id));};
  if(deferred.has(select.id)){const apply=make('button','Konulari uygula');apply.type='button';apply.className='btn sm';actions.append(apply);apply.onclick=()=>sync(true);}
  search.oninput=()=>{const q=search.value.toLocaleLowerCase('tr-TR');for(const g of groups.values()){
   let n=0;for(const {label} of g.items){const show=label.textContent.toLocaleLowerCase('tr-TR').includes(q);label.hidden=!show;label.style.display=show?'flex':'none';if(show)n++;}
   g.group.hidden=!n;if(q&&n)g.group.open=true;
  }};
  select.hidden=true;(select.closest('label')||select).insertAdjacentElement('afterend',panel);panel.open=true;sync(false);
 }
 const scan=node=>{if(node.nodeType!==1)return;if(node.tagName==='SELECT')enhance(node);node.querySelectorAll?.('select').forEach(enhance);};
 scan(root);const observer=new MutationObserver(records=>records.forEach(r=>r.addedNodes.forEach(scan)));observer.observe(root,{childList:true,subtree:true});
 return observer;
}
return {pack,unpack,includes,mixPools,install};
});
