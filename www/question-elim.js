/* "Soruyu ele": cevaplanan soru çarklardan ve soru modlarından çıkar, geri getirilene kadar bir daha gelmez. Bu cihazda saklanır. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKELIM=api;})(typeof window!=='undefined'?window:null,function(){
'use strict';
const MAX=6000,norm=s=>String(s==null?'':s).toLowerCase().replace(/\s+/g,' ').trim();
/* Uzun metin yerine kısa anahtar: iki ayrı 32 bit özet, çakışma olasılığı ihmal edilir. */
function key(q){const s=norm(q);let a=2166136261,b=5381;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,16777619);b=(Math.imul(b,33)+c)|0;}return (a>>>0).toString(36)+(b>>>0).toString(36);}
function create({store,esc,it=false,onChange=()=>{}}){
 const tr=(a,b)=>it?b:a;let cache=null,cur=null;
 const set=()=>cache||(cache=new Set(store.get('elim',[])));
 const save=()=>{let a=[...set()];if(a.length>MAX){a=a.slice(-MAX);cache=new Set(a);}store.set('elim',a);};
 const has=q=>set().has(key(q)),free=(list,get=x=>x)=>set().size?list.filter(x=>!has(get(x))):list;
 const count=(list,get=x=>x)=>set().size?new Set(list.map(x=>key(get(x))).filter(k=>set().has(k))).size:0;
 function add(q){const k=key(q);set().delete(k);set().add(k);save();}
 function remove(list){for(const q of [].concat(list))set().delete(key(q));save();}
 /* Kartın altındaki kutu. Soru cevaplanana kadar boş durur. */
 const box=(q,next)=>{cur={q,next};return '<div class="elim" id="elimbox" aria-live="polite"></div>';};
 const el=()=>document.getElementById('elimbox');
 function show(){const e=el();if(!e||!cur)return;
  const auto='<label class="elim-auto"><input type="checkbox" id="elimauto" '+(store.get('elimauto',false)?'checked':'')+'> '+tr('Cevapladığım soruları hep ele','Elimina sempre le domande a cui rispondo')+'</label>';
  e.innerHTML=has(cur.q)?'<p><b>✓ '+tr('Soru elendi.','Domanda eliminata.')+'</b> '+tr('Bir daha gelmeyecek.','Non tornerà più.')+'</p><div class="row">'+(cur.next?'<button class="btn sm" data-elim="next">'+tr('Yeni soru','Nuova domanda')+'</button>':'')+'<button class="btn sm alt" data-elim="undo">'+tr('Geri al','Annulla')+'</button></div>'+auto
   :'<div class="row"><button class="btn sm" data-elim="add">🗑 '+tr('Soruyu ele (Eliminate question)','Elimina la domanda')+'</button></div>'+auto;}
 function answered(){if(!cur)return;if(store.get('elimauto',false)&&!has(cur.q)){add(cur.q);onChange(cur);}show();}
 /* Çarkın altındaki durum satırı: seçimde kaç soru elendi, geri getirme düğmesi */
 let scope=[];
 function status(list,get=x=>x){const qs=list.map(get),n=count(qs);scope=qs;return n?'<div class="row elim-st"><span class="muted">'+tr('Bu seçimde elenen soru: ','Domande eliminate: ')+'<b>'+n+'</b></span><button class="btn sm alt" data-elim="reset">'+tr('Elenenleri geri getir','Ripristina')+'</button></div>':'';}
 function finished(list,get=x=>x){scope=list.map(get);return '<div class="prompt"><span class="chip">🎉</span><div class="big">'+tr('Bu seçimdeki bütün soruları bitirdin!','Hai finito tutte le domande di questa scelta!')+'</div><p class="muted">'+tr('Başka bir konu ya da seviye seç, istersen elenen soruları geri getir.','Scegli un altro argomento o livello, oppure ripristina le domande.')+'</p><button class="btn" data-elim="reset">'+tr('Elenenleri geri getir','Ripristina')+' ('+count(scope)+')</button></div>';}
 function click(e,rerender){const b=e.target.closest&&e.target.closest('[data-elim]');if(!b)return false;const a=b.dataset.elim;
  if(a==='add'&&cur){add(cur.q);onChange(cur);show();}
  else if(a==='undo'&&cur){remove(cur.q);onChange(cur);show();}
  else if(a==='next'&&cur&&cur.next)cur.next();
  else if(a==='back'){remove(b.dataset.q);rerender('back');}
  else if(a==='reset'){if(b.dataset.c!=='1'){b.dataset.c='1';b.textContent=tr('Geri getirmek için tekrar dokun','Tocca ancora per confermare');}else{remove(scope);rerender('reset');}}
  return true;}
 function change(e){if(e.target.id!=='elimauto')return false;store.set('elimauto',e.target.checked);if(e.target.checked&&cur&&!has(cur.q)){add(cur.q);onChange(cur);show();}return true;}
 return {has,free,count,add,remove,box,show,answered,status,finished,click,change,size:()=>set().size};
}
return {create,key};
});
