(function(){
'use strict';
const cats=[
 ['turkish-literature','Turkish Literature',['llt','tk','tr']],
 ['english-literature','English Literature',['lle','lh','el']],
 ['epics','Comparative Epics',['llc']],['mythology','Mythology',['llc']],
 ['novels','Novels',['lh','el06','el08','el10','tk13','tr13']],
 ['poetry','Poetry',['el16','tk01','tr01']],
 ['symbolism','Symbolism',[]],['numerology','Numerology',[]],
 ['literary-terms','Literary Terms',['el01','tk05','tr05']],
 ['turkish-drama','Turkish Drama History',['tk14','tr14']],
 ['english-drama','English Drama History',['el17','el18','el19']],
 ['comparative-drama','Comparative Drama',['llc','el17','el18','tk14','tr14']]
];
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').toLocaleLowerCase('en').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');
const cache=new Map();
function load(id){if(!cache.has(id))cache.set(id,fetch('literature-catalog/'+id+'.json').then(r=>{if(!r.ok)throw Error('Content could not be loaded.');return r.json();}).catch(e=>{cache.delete(id);throw e;}));return cache.get(id);}
let lessons;
function getLessons(){return lessons||(lessons=fetch('literature-lessons.json').then(r=>r.json()).catch(e=>{lessons=null;throw e;}));}
function home(){return '<div class="j-wrap"><a class="btn alt" href="#learn">‹ Learn</a><h1>Literature</h1><p>Explore literary history, forms, symbols and criticism.</p><div class="row sec"><a class="btn" href="#comparative-lit">🌍 Comparative Literature (Learn &amp; Practice)</a><a class="btn" href="#lit-match">🔗 Eser - yazar eşleştirme</a><a class="btn" href="#lit-compare">↔ Karşılaştırmalı edebiyat (EN–TR)</a></div><div class="grid"><a class="card" href="#comparative-lit"><h2>🌍 Comparative Literature</h2><span>11 modules · summaries, comparisons, study notes &amp; practice →</span></a>'+cats.map(([id,t])=>'<a class="card" href="#litcat/'+id+'"><h2>'+E(t)+'</h2><span>Explore lessons and entries →</span></a>').join('')+'</div></div>';}
function category(id){const c=cats.find(x=>x[0]===id);if(!c)return home();
 return '<div class="j-wrap" data-lit-cat="'+E(id)+'"><a class="btn alt" href="#literature">‹ Literature</a><h1>'+E(c[1])+'</h1><div data-lit-lessons></div><h2>Reference entries</h2><label>Search <input data-lit-search placeholder="Search titles or authors"></label><p data-lit-count role="status">Loading…</p><div data-lit-list></div><div class="row"><button class="btn alt" data-lit-prev>Previous</button><button class="btn alt" data-lit-next>Next</button></div></div>';}
async function mount(id){const root=document.querySelector('[data-lit-cat="'+id+'"]');if(!root)return;const cat=cats.find(x=>x[0]===id);
 try{
  const all=await load(id);
  if(!root.isConnected)return;
  let page=0,filtered=[];
  const list=root.querySelector('[data-lit-list]'),count=root.querySelector('[data-lit-count]'),search=root.querySelector('[data-lit-search]'),prev=root.querySelector('[data-lit-prev]'),next=root.querySelector('[data-lit-next]');
  const sorted=all.slice().sort((a,b)=>a.title.localeCompare(b.title,'tr'));
  function draw(){const q=norm(search.value);filtered=sorted.filter(x=>norm([x.title,x.author,x.description].join(' ')).includes(q));
   const n=Math.max(1,Math.ceil(filtered.length/25));page=Math.min(page,n-1);
   count.textContent=filtered.length+' entries · Page '+(page+1)+' / '+n;
   list.innerHTML=filtered.slice(page*25,page*25+25).map(x=>'<details class="qcard"><summary><b>'+E(x.title)+'</b></summary><p>'+E(x.description)+'</p>'+
    (x.author||x.year?'<p>'+E([x.author,x.year].filter(Boolean).join(' · '))+'</p>':'')+
    (x.example?'<p><b>Example</b> · '+E(x.example)+'</p>':'')+
    (x.note?'<p><b>Context</b> · '+E(x.note)+'</p>':'')+
    (x.id&&/^Q\d+$/.test(x.id)?'<a href="https://www.wikidata.org/wiki/'+x.id+'" target="_blank" rel="noopener">Source record ↗</a>':'')+'</details>').join('')||'<p>No matching entries.</p>';
   prev.disabled=page===0;next.disabled=page===n-1;
  }
  search.oninput=()=>{page=0;draw();};prev.onclick=()=>{page--;draw();};next.onclick=()=>{page++;draw();};draw();
  const units=await getLessons();if(!root.isConnected)return;
  const chosen=units.filter(u=>cat[2].some(p=>u.id.startsWith(p)));
  root.querySelector('[data-lit-lessons]').innerHTML=chosen.length?'<h2>Detailed lessons & practice</h2><div class="grid">'+chosen.map(u=>'<section class="qcard"><h3>'+E(u.title)+'</h3>'+u.topics.map(t=>'<p><a href="#t-'+E(t.id)+'">'+E(t.title)+'</a> · <a href="#q-'+E(t.id)+'">Practice</a></p>').join('')+'</section>').join('')+'</div>':'';
 }catch(e){if(root.isConnected)root.querySelector('[data-lit-count]').textContent='Content could not be loaded. Please refresh and try again.';}
}
window.SPKLITCAT={home,category,mount};
})();