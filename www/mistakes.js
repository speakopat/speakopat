/* "Yanlışlarım" (#mistakes): yanlış cevaplanan sorular burada birikir ve aralıklı tekrar edilir. Yalnızca bu cihazda saklanır.
   Kayıt: {k:anahtar, q:soru dizisi, t:konu, c:bağlam metni, d:tekrar günü, b:doğru sayısı, n:yanlış sayısı} */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKMIST=api;})(typeof window!=='undefined'?window:null,function(){
'use strict';
const MAX=400,GAPS=[2,7],SET=15; // 1. doğrudan 2 gün, 2. doğrudan 7 gün sonra yeniden sorulur; 3. doğruda soru öğrenilmiş sayılır
const norm=s=>String(s==null?'':s).toLowerCase().replace(/\s+/g,' ').trim();
const pad=n=>String(n).padStart(2,'0'),dkey=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const plus=(day,n)=>{const [y,m,d]=day.split('-').map(Number);return dkey(new Date(y,m-1,d+n));};
const right=q=>q[0]==='mc'?q[2][q[3]]:q[2][0],why=q=>q[q[0]==='mc'?4:3]||'';
const valid=q=>Array.isArray(q)&&(q[0]==='mc'||q[0]==='gap')&&typeof q[1]==='string'&&Array.isArray(q[2])&&right(q)!=null&&(q[0]==='gap'||q[2].length>1);
const keyOf=q=>{const s=norm(q[1])+'|'+norm(right(q));let a=2166136261,b=5381;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,16777619);b=(Math.imul(b,33)+c)|0;}return (a>>>0).toString(36)+(b>>>0).toString(36);};
/** Listeyi değiştirmeden yeni listeyi verir. out: '' | 'add' | 'up' | 'learned' */
function record(list,{q,t='',c=''},ok,today){
 if(!valid(q))return {list,out:''};
 const k=keyOf(q),old=list.find(x=>x.k===k),rest=list.filter(x=>x!==old);
 if(!ok)return {list:[{k,q,t:old?.t||t,c:(old?.c||c).slice(0,1500),d:today,b:0,n:(old?.n||0)+1},...rest].slice(0,MAX),out:'add'};
 if(!old||old.d>today)return {list,out:''}; // günü gelmeden bilinen soru sayılmaz: tekrar ayrı günlerde olmalı
 if(old.b>=GAPS.length)return {list:rest,out:'learned'};
 return {list:list.map(x=>x===old?{...x,b:x.b+1,d:plus(today,GAPS[x.b])}:x),out:'up'};
}
function create({store,esc,today,refresh=()=>{}}){
 const all=()=>store.get('mist',[]),save=l=>store.set('mist',l),due=()=>all().filter(x=>x.d<=today()).reverse(),learned=()=>store.get('mistok',0);
 let undo=null;
 function answer(item,ok){const r=record(all(),item,ok,today());if(r.out)save(r.list);if(r.out==='learned')store.set('mistok',learned()+1);return r.out;}
 const pool=()=>due().slice(0,SET).map(x=>({q:x.q,src:x.q,tid:'miss',miss:1,t:x.t,ctx:x.c}));
 const NOTE={learned:'🎉 Bu soruyu öğrendin, listeden çıktı.',up:'Bu soru birkaç gün sonra bir kez daha gelecek.',add:'Bu soru Yanlışlarım listesine eklendi.'};
 const clean=s=>String(s).replace(/\[\[say:([^\]]+)\]\]/g,'🔊 $1'),when=x=>{const t=today();if(x.d<=t)return 'Bugün';if(x.d===plus(t,1))return 'Yarın';const [,m,d]=x.d.split('-').map(Number);return d+' '+['Oca','Şub','Mar','Nis','May','Haz','Tem','Ağu','Eyl','Eki','Kas','Ara'][m-1];};
 function view(){
  const l=all(),n=due().length,by=new Map();l.forEach(x=>{const t=x.t||'Diğer';by.set(t,[...(by.get(t)||[]),x]);});
  const row=x=>'<li><div><b>'+esc(clean(x.q[1]).replace(/___(?: ___)*/g,'____'))+'</b><details><summary>Cevabı gör</summary><p><b>'+esc(right(x.q))+'</b>'+(why(x.q)?'<br><span class="muted">'+esc(why(x.q))+'</span>':'')+'</p></details><span class="muted">Tekrar: '+when(x)+' · '+x.b+'/3 doğru'+(x.n>1?' · '+x.n+' kez yanlış':'')+'</span></div><button class="btn sm alt" data-mist="del" data-k="'+esc(x.k)+'" aria-label="Bu soruyu listeden çıkar">Çıkar</button></li>';
  return '<a class="crumb" href="#practice">‹ Practice</a><h1>My mistakes</h1><p class="muted">Yanlış yaptığın sorular burada toplanır. Bir soruyu üç ayrı günde doğru yaparsan listeden çıkar.</p>'
   +'<div class="qcard mist-top"><div><div class="stat">'+n+'</div><b>'+(n?'soru bugün tekrar bekliyor':l.length?'Bugünlük tekrar bitti':'Listen boş')+'</b><p class="muted" style="margin:4px 0 0">'+l.length+' soru listede · '+learned()+' soru öğrenildi</p></div>'
   +(n?'<a class="btn" href="#q-miss">Tekrara başla ('+Math.min(n,SET)+' soru)</a>':'<a class="btn'+(l.length?' alt':'')+'" href="#q-random">'+(l.length?'Yeni sorular çöz':'Alıştırma çöz')+'</a>')+'</div>'
   +(undo?'<div class="row" role="status"><span>Soru listeden çıktı.</span><button class="btn sm alt" data-mist="undo">Geri al</button></div>':'')
   +[...by].map(([t,a])=>'<div class="sec"><h3>'+esc(t)+' <span class="muted">('+a.length+')</span></h3><ul class="mist">'+a.slice(0,20).map(row).join('')+'</ul>'+(a.length>20?'<p class="muted">ve '+(a.length-20)+' soru daha</p>':'')+'</div>').join('');
 }
 function click(b){const a=b.dataset.mist;if(!a)return false;
  if(a==='del'){const l=all(),i=l.findIndex(x=>x.k===b.dataset.k);if(i<0)return true;undo={x:l[i],i};save(l.filter((_,j)=>j!==i));refresh();}
  else if(a==='undo'&&undo){const l=all();l.splice(undo.i,0,undo.x);save(l);undo=null;refresh();}
  return true;}
 return {all,due,learned,answer,pool,view:()=>{const h=view();return h;},click,note:o=>NOTE[o]||'',leave(){undo=null;},SET};
}
return {create,record,keyOf,valid,plus,GAPS,MAX,right};
});
