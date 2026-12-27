(function(root){
'use strict';
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{const r=a.slice();for(let i=r.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]];}return r;};
const STORE_KEY='spk_complit_v1';

function getProg(){try{return JSON.parse(localStorage.getItem(STORE_KEY)||'{}');}catch{return {};}}
function saveProg(p){try{localStorage.setItem(STORE_KEY,JSON.stringify(p));}catch{}}

function injectStyles(){
 if(document.getElementById('cl-styles'))return;
 const st=document.createElement('style');st.id='cl-styles';
 st.textContent=`
.cl-wrap{max-width:980px;margin:0 auto;padding-bottom:40px}
.cl-tabs{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 18px}
.cl-meta{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0 10px}
.cl-badge{display:inline-block;padding:3px 10px;border-radius:999px;font-size:13px;font-weight:800;background:var(--soft,#f2f1fb);border:1.5px solid var(--line,#ddd)}
.cl-badge.ok{background:#e7f8ef;border-color:#2ea064;color:#145a36}
.cl-mod-card{display:flex;flex-direction:column;gap:6px;text-decoration:none;color:inherit}
.cl-mod-card h3{margin:2px 0 0;font-size:19px;line-height:1.25}
.cl-mod-card p{margin:0;font-size:14.5px;opacity:.88}
.cl-sec{margin:20px 0}
.cl-sec h2{margin:0 0 10px;font-size:22px}
.cl-work{padding:16px 18px;margin:12px 0;border-radius:14px;background:var(--soft,#f6f5fc);border:1.5px solid var(--line,#e2e0f0)}
.cl-work h3{margin:0 0 4px;font-size:19px}
.cl-work .cl-sub{font-size:14px;opacity:.8;margin:0 0 10px;font-weight:600}
.cl-work ul,.cl-list{margin:8px 0 0;padding-left:20px}
.cl-work li,.cl-list li{margin:5px 0;line-height:1.55}
.cl-chips{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}
.cl-tbl-wrap{overflow-x:auto;margin:12px 0;border-radius:12px;border:1.5px solid var(--line,#e2e0f0)}
.cl-tbl{width:100%;border-collapse:collapse;font-size:14.5px;min-width:520px}
.cl-tbl th,.cl-tbl td{padding:10px 12px;text-align:left;vertical-align:top;border-bottom:1px solid var(--line,#e2e0f0)}
.cl-tbl th{background:var(--soft,#f2f1fb);font-weight:800}
.cl-tbl tr:last-child td{border-bottom:none}
.cl-two{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;margin:12px 0}
.cl-note{padding:14px 16px;border-radius:12px;border-left:4px solid #f59e0b;background:var(--soft,#faf7ee);margin:10px 0}
.cl-qopts{display:grid;gap:9px;margin:14px 0}
.cl-opt{text-align:left;padding:12px 14px;border-radius:12px;border:2px solid var(--line,#ddd);background:var(--bg,#fff);color:inherit;font:inherit;font-weight:600;cursor:pointer;transition:border-color .15s,background .15s}
.cl-opt:hover:not(:disabled){border-color:#2348d1}
.cl-opt.good{border-color:#1e9e5a;background:#e6f9ee;color:#0f4c2b}
.cl-opt.bad{border-color:#d63939;background:#fdecec;color:#6d1515}
.cl-exp{padding:12px 14px;border-radius:12px;background:var(--soft,#f4f3fb);border-left:4px solid #2348d1;margin:12px 0;font-size:15px;line-height:1.5}
.cl-match-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0}
@media(max-width:680px){.cl-match-grid{grid-template-columns:1fr}}
.cl-mbtn{width:100%;text-align:left;padding:11px 13px;border-radius:12px;border:2px solid var(--line,#ddd);background:var(--bg,#fff);color:inherit;font:inherit;font-size:14.5px;cursor:pointer;margin-bottom:8px;display:block}
.cl-mbtn.sel{border-color:#2348d1;background:#eef2ff;color:#162c85}
.cl-mbtn.done{border-color:#1e9e5a;background:#e6f9ee;color:#0f4c2b;opacity:.72;cursor:default}
.cl-mbtn.err{border-color:#d63939;background:#fdecec}
.cl-fc{min-height:190px;padding:24px;border-radius:16px;border:2px solid var(--line,#ddd);background:var(--soft,#f6f5fc);cursor:pointer;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;margin:14px 0;user-select:none}
.cl-fc h3{margin:0 0 8px;font-size:21px}
.cl-fc p{margin:0;font-size:16px;line-height:1.55;max-width:60ch}
.cl-essay{margin:12px 0}
.cl-essay summary{cursor:pointer;font-weight:800;font-size:16px;padding:4px 0}
`;
 document.head.appendChild(st);
}

// Runtime interactive state for Practice views
let quizState=null,matchState=null,fcState=null;

function navBar(active){
 const tabs=[
  ['#comparative-lit','📚 Learn (Modules)','learn'],
  ['#comparative-lit/comparisons','↔ All Comparisons','comparisons'],
  ['#comparative-lit/practice','🧠 Practice Quiz','practice'],
  ['#comparative-lit/match','🔗 Match Pairs','match'],
  ['#comparative-lit/flashcards','🗂 Flashcards','flashcards'],
  ['#comparative-lit/essays','✍️ Essay Prompts','essays']
 ];
 return `<div class="cl-tabs" role="navigation" aria-label="Comparative Literature sections">`+
  tabs.map(([href,label,k])=>`<a class="btn sm${active===k?'':' alt'}" href="${href}">${label}</a>`).join('')+`</div>`;
}

function header(active,crumbHref='#literature',crumbLabel='‹ Literature'){
 return `<a class="crumb" href="${crumbHref}">${crumbLabel}</a>
 <h1>🌍 Comparative Literature</h1>
 <p class="muted">Karşılaştırmalı Edebiyat — Kuramlar, Eser Özetleri, Dönem Özellikleri, Karşılaştırma Tabloları ve Sınav Pratiği.</p>
 ${navBar(active)}`;
}

function renderLearnHome(){
 const D=root.SPKCOMPLIT_DATA,prog=getProg(),studied=prog.studied||{},best=prog.best||{};
 const studiedCount=Object.keys(studied).filter(k=>studied[k]).length;
 return `<div class="j-wrap cl-wrap">${header('learn')}
  <div class="cl-meta">
   <span class="cl-badge">${D.MODULES.length} Modül</span>
   <span class="cl-badge ok">✓ ${studiedCount} / ${D.MODULES.length} çalışıldı</span>
   <span class="cl-badge">${D.QUIZZES.length} Sınav Sorusu</span>
   <span class="cl-badge">${D.FLASHCARDS.length} Çalışma Kartı</span>
  </div>
  <div class="grid">
   ${D.MODULES.map(m=>`<a class="card cl-mod-card" href="#comparative-lit/module/${E(m.id)}">
    <div class="cl-meta"><span class="cl-badge">${E(m.week)}</span><span class="cl-badge">${E(m.tag)}</span>${studied[m.id]?'<span class="cl-badge ok">✓ Çalışıldı</span>':''}${best[m.id]!=null?`<span class="cl-badge">Test: ${best[m.id]}%</span>`:''}</div>
    <h3>${E(m.title)}</h3>
    <p><b>${E(m.trTitle)}</b></p>
    <p>${E(m.period)}</p>
   </a>`).join('')}
  </div>
 </div>`;
}

function renderModule(id){
 const D=root.SPKCOMPLIT_DATA,idx=D.MODULES.findIndex(x=>x.id===id);
 if(idx<0)return renderLearnHome();
 const m=D.MODULES[idx],prev=D.MODULES[idx-1],next=D.MODULES[idx+1];
 const prog=getProg(),isDone=!!(prog.studied&&prog.studied[m.id]);
 const qCount=D.QUIZZES.filter(q=>q.m===m.id).length;

 return `<div class="j-wrap cl-wrap" data-cl-mod="${E(m.id)}">
  ${header('learn','#comparative-lit','‹ Comparative Literature')}
  <div class="cl-meta">
   <span class="cl-badge">${E(m.week)}</span>
   <span class="cl-badge">${E(m.tag)}</span>
   <span class="cl-badge">${E(m.period)}</span>
  </div>
  <h2 style="margin:6px 0 4px;font-size:27px">${E(m.title)}</h2>
  <p><b>${E(m.trTitle)}</b></p>
  <p>${E(m.overview)}</p>

  <section class="qcard cl-sec">
   <h2>🏛 Dönem ve Akım Özellikleri (Historical & Literary Context)</h2>
   <ul class="cl-list">${m.periodFeatures.map(x=>`<li>${E(x)}</li>`).join('')}</ul>
  </section>

  <section class="cl-sec">
   <h2>📖 Eserler, Ayrıntılı Özetler ve Temalar</h2>
   ${m.works.map(w=>`<article class="cl-work">
    <h3>${E(w.title)}</h3>
    <p class="cl-sub">${E([w.author,w.year,w.genre].filter(Boolean).join(' · '))}</p>
    <p>${E(w.summary)}</p>
    ${w.themes?.length?`<div class="cl-chips">${w.themes.map(t=>`<span class="chip">${E(t)}</span>`).join('')}</div>`:''}
    ${w.keyPoints?.length?`<ul>${w.keyPoints.map(k=>`<li>${E(k)}</li>`).join('')}</ul>`:''}
   </article>`).join('')}
  </section>

  <section class="cl-sec">
   <h2>↔ Karşılaştırma Tablosu (Side-by-Side Comparison)</h2>
   <div class="cl-tbl-wrap">
    <table class="cl-tbl">
     <thead><tr>${m.compareCols.map(c=>`<th>${E(c)}</th>`).join('')}</tr></thead>
     <tbody>${m.compareRows.map(row=>`<tr>${row.map((cell,ci)=>ci===0?`<td><b>${E(cell)}</b></td>`:`<td>${E(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>
   </div>
   <div class="cl-two">
    <div class="qcard"><h3>✅ Temel Benzerlikler</h3><ul class="cl-list">${m.similarities.map(x=>`<li>${E(x)}</li>`).join('')}</ul></div>
    <div class="qcard"><h3>⚡ Temel Farklılıklar</h3><ul class="cl-list">${m.differences.map(x=>`<li>${E(x)}</li>`).join('')}</ul></div>
   </div>
  </section>

  <section class="cl-sec">
   <h2>📝 Çalışma ve Sınav Notları (Exam & Essay Notes)</h2>
   ${m.studyNotes.map(n=>`<div class="cl-note">${E(n)}</div>`).join('')}
  </section>

  <div class="row sec" style="flex-wrap:wrap;gap:10px">
   <button type="button" class="btn${isDone?' alt':''}" data-cl-done="${E(m.id)}">${isDone?'✓ Çalışıldı olarak işaretli':'✓ Bu modülü çalıştım'}</button>
   ${qCount?`<a class="btn" href="#comparative-lit/practice/${E(m.id)}">🧠 Bu Modülün Testini Çöz (${qCount} soru)</a>`:''}
   ${prev?`<a class="btn alt" href="#comparative-lit/module/${E(prev.id)}">‹ ${E(prev.week)}</a>`:''}
   ${next?`<a class="btn alt" href="#comparative-lit/module/${E(next.id)}">${E(next.week)} ›</a>`:''}
  </div>
 </div>`;
}

function renderAllComparisons(){
 const D=root.SPKCOMPLIT_DATA;
 return `<div class="j-wrap cl-wrap">${header('comparisons')}
  <p>İzlencedeki tüm resmi karşılaştırmalar ve hocanın derste vurguladığı çapraz eşleştirmeler tek sayfada:</p>
  ${D.MODULES.map(m=>`<section class="qcard cl-sec">
   <div class="cl-meta"><span class="cl-badge">${E(m.week)}</span><span class="cl-badge">${E(m.tag)}</span></div>
   <h2 style="margin:4px 0 8px"><a href="#comparative-lit/module/${E(m.id)}" style="color:inherit">${E(m.title)}</a></h2>
   <div class="cl-tbl-wrap">
    <table class="cl-tbl">
     <thead><tr>${m.compareCols.map(c=>`<th>${E(c)}</th>`).join('')}</tr></thead>
     <tbody>${m.compareRows.map(row=>`<tr>${row.map((cell,ci)=>ci===0?`<td><b>${E(cell)}</b></td>`:`<td>${E(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>
   </div>
  </section>`).join('')}
 </div>`;
}

function startQuizState(modId){
 const D=root.SPKCOMPLIT_DATA;
 const raw=modId==='all'?shuffle(D.QUIZZES).slice(0,15):modId==='exam'?shuffle(D.QUIZZES):shuffle(D.QUIZZES.filter(q=>q.m===modId));
 const qs=raw.map(q=>{
  const correctText=q.o[q.a];
  const opts=shuffle(q.o);
  return {q:q.q,o:opts,a:opts.indexOf(correctText),e:q.e,m:q.m};
 });
 quizState={modId,qs,i:0,score:0,pick:null,missed:[]};
}

function renderQuizView(modId){
 const D=root.SPKCOMPLIT_DATA;
 const target=modId||'all';
 if(!quizState||quizState.modId!==target)startQuizState(target);
 const st=quizState;
 const selector=`<div class="cl-tabs">`+
  `<a class="btn sm${target==='all'?'':' alt'}" href="#comparative-lit/practice/all">Karışık (15 Soru)</a>`+
  `<a class="btn sm${target==='exam'?'':' alt'}" href="#comparative-lit/practice/exam">Tam Sınav (${D.QUIZZES.length} Soru)</a>`+
  D.MODULES.map(m=>`<a class="btn sm${target===m.id?'':' alt'}" href="#comparative-lit/practice/${E(m.id)}">${E(m.week)}</a>`).join('')+
  `</div>`;

 if(st.i>=st.qs.length){
  const pct=Math.round((st.score/Math.max(1,st.qs.length))*100);
  const prog=getProg();prog.best=prog.best||{};
  if(prog.best[target]==null||pct>prog.best[target]){prog.best[target]=pct;saveProg(prog);}
  return `<div class="j-wrap cl-wrap">${header('practice')}${selector}
   <div class="qcard">
    <h2>Sonuç: ${st.score} / ${st.qs.length} (${pct}%)</h2>
    <p>${pct>=80?'Harika! Karşılaştırmalı edebiyat kavramlarına ve eser analizlerine çok hâkimsin.':pct>=55?'İyi gidiyorsun! Aşağıdaki kaçırdığın noktaları gözden geçirip tekrar dene.':'Learn bölümündeki özet ve karşılaştırma tablolarına göz atıp tekrar çözebilirsin.'}</p>
    <p><button type="button" class="btn" data-cl-qreset="${E(target)}">🔄 Tekrar Çöz</button></p>
    ${st.missed.length?`<h3>Gözden Geçirilecek Sorular (${st.missed.length})</h3>`+st.missed.map(x=>`<div class="cl-note"><b>${E(x.q)}</b><br>Doğru cevap: <b>${E(x.o[x.a])}</b><br>${E(x.e)}</div>`).join(''):''}
   </div></div>`;
 }

 const cur=st.qs[st.i];
 const modObj=D.MODULES.find(m=>m.id===cur.m);
 return `<div class="j-wrap cl-wrap">${header('practice')}${selector}
  <div class="qcard">
   <div class="cl-meta">
    <span class="cl-badge">Soru ${st.i+1} / ${st.qs.length}</span>
    <span class="cl-badge ok">Doğru: ${st.score}</span>
    ${modObj?`<span class="cl-badge">${E(modObj.week)} · ${E(modObj.tag)}</span>`:''}
   </div>
   <h3 style="margin:10px 0 6px;font-size:19px;line-height:1.4">${E(cur.q)}</h3>
   <div class="cl-qopts">
    ${cur.o.map((opt,oi)=>{
     let cls='cl-opt';
     if(st.pick!==null){if(oi===cur.a)cls+=' good';else if(oi===st.pick)cls+=' bad';}
     return `<button type="button" class="${cls}" data-cl-qopt="${oi}" ${st.pick!==null?'disabled':''}>${E(opt)}</button>`;
    }).join('')}
   </div>
   ${st.pick!==null?`<div class="cl-exp"><b>${st.pick===cur.a?'✅ Doğru!':'❌ Yanlış.'}</b> ${E(cur.e)}</div>
   <button type="button" class="btn" data-cl-qnext="1">${st.i+1<st.qs.length?'Sonraki Soru ›':'Sonucu Gör'}</button>`:''}
  </div></div>`;
}

function startMatchState(group){
 const D=root.SPKCOMPLIT_DATA;
 const pool=group==='all'?D.MATCH_PAIRS:D.MATCH_PAIRS.filter(x=>x.g===group);
 const picked=shuffle(pool).slice(0,6);
 matchState={
  group,
  left:shuffle(picked.map((x,i)=>({id:i,text:x.l}))),
  right:shuffle(picked.map((x,i)=>({id:i,text:x.r}))),
  selL:null,selR:null,done:new Set(),err:null,tries:0
 };
}

function renderMatchView(group){
 const g=group||'all';
 if(!matchState||matchState.group!==g)startMatchState(g);
 const st=matchState;
 const finished=st.done.size===st.left.length;
 return `<div class="j-wrap cl-wrap">${header('match')}
  <div class="cl-tabs">
   <a class="btn sm${g==='all'?'':' alt'}" href="#comparative-lit/match/all">Hepsi</a>
   <a class="btn sm${g==='Theory'?'':' alt'}" href="#comparative-lit/match/Theory">Kuramcılar</a>
   <a class="btn sm${g==='Works'?'':' alt'}" href="#comparative-lit/match/Works">Eserler & Karşılaştırmalar</a>
   <button type="button" class="btn sm alt" data-cl-mreset="${E(g)}">🔀 Yeni Tur</button>
  </div>
  <div class="qcard">
   <p class="muted">Soldan bir yazar/eser, sağdan ona ait kuramı veya temel özelliği eşleştir. (${st.done.size} / ${st.left.length} eşleşti)</p>
   ${finished?`<div class="cl-exp">🎉 Harika! Tüm eşleştirmeleri ${st.tries} denemede tamamladın. <button type="button" class="btn sm" data-cl-mreset="${E(g)}" style="margin-left:8px">Yeni Tur Başlat</button></div>`:''}
   <div class="cl-match-grid">
    <div>${st.left.map(item=>{
     const isDone=st.done.has(item.id),isSel=st.selL===item.id,isErr=st.err&&st.err[0]===item.id;
     return `<button type="button" class="cl-mbtn${isDone?' done':isSel?' sel':''}${isErr?' err':''}" data-cl-ml="${item.id}" ${isDone?'disabled':''}><b>${E(item.text)}</b></button>`;
    }).join('')}</div>
    <div>${st.right.map(item=>{
     const isDone=st.done.has(item.id),isSel=st.selR===item.id,isErr=st.err&&st.err[1]===item.id;
     return `<button type="button" class="cl-mbtn${isDone?' done':isSel?' sel':''}${isErr?' err':''}" data-cl-mr="${item.id}" ${isDone?'disabled':''}>${E(item.text)}</button>`;
    }).join('')}</div>
   </div>
  </div></div>`;
}

function renderFlashcards(){
 const D=root.SPKCOMPLIT_DATA;
 if(!fcState)fcState={cards:D.FLASHCARDS.slice(),i:0,flip:false};
 const c=fcState.cards[fcState.i];
 return `<div class="j-wrap cl-wrap">${header('flashcards')}
  <div class="qcard">
   <div class="cl-meta"><span class="cl-badge">Kart ${fcState.i+1} / ${fcState.cards.length}</span><span class="cl-badge">${fcState.flip?'Arka Yüz (Cevap)':'Ön Yüz (Kavram / Soru)'}</span></div>
   <div class="cl-fc" data-cl-fcflip="1" role="button" tabindex="0" aria-label="Kartı çevir">
    ${fcState.flip?`<p>${E(c.back)}</p><p class="muted" style="margin-top:14px;font-size:13px">Ön yüze dönmek için dokun</p>`:`<h3>${E(c.front)}</h3><p class="muted" style="margin-top:10px;font-size:13px">Cevabı görmek için karta dokun</p>`}
   </div>
   <div class="row" style="gap:8px;flex-wrap:wrap">
    <button type="button" class="btn sm alt" data-cl-fcnav="-1">‹ Önceki</button>
    <button type="button" class="btn sm" data-cl-fcflip="1">🔄 Çevir</button>
    <button type="button" class="btn sm alt" data-cl-fcnav="1">Sonraki ›</button>
    <button type="button" class="btn sm alt" data-cl-fcshuf="1">🔀 Karıştır</button>
   </div>
  </div></div>`;
}

function renderEssays(){
 const D=root.SPKCOMPLIT_DATA;
 return `<div class="j-wrap cl-wrap">${header('essays')}
  <p>Yüksek lisans / lisans Comparative Literature sınav ve münazara soruları — önce kendi tezini kur, sonra <b>Model Tez & Anahtar Noktalar</b> bölümünü açıp karşılaştır:</p>
  ${D.ESSAY_PROMPTS.map(ep=>`<article class="qcard cl-essay">
   <h3 style="margin:0 0 6px">${E(ep.title)}</h3>
   <p><b>Soru:</b> ${E(ep.prompt)}</p>
   <details><summary>💡 Model Tez Cümlesi ve Kanıt Noktalarını Göster</summary>
    <div class="cl-note" style="margin-top:10px"><b>Model Thesis:</b> ${E(ep.thesis)}</div>
    <ul class="cl-list">${ep.points.map(pt=>`<li>${E(pt)}</li>`).join('')}</ul>
   </details>
  </article>`).join('')}
 </div>`;
}

function view(hash){
 injectStyles();
 const parts=hash.split('/').slice(1);
 const sub=parts[0]||'';
 if(sub==='module'&&parts[1])return renderModule(parts[1]);
 if(sub==='comparisons')return renderAllComparisons();
 if(sub==='practice')return renderQuizView(parts[1]||'all');
 if(sub==='match')return renderMatchView(parts[1]||'all');
 if(sub==='flashcards')return renderFlashcards();
 if(sub==='essays')return renderEssays();
 return renderLearnHome();
}

function redraw(){
 const app=document.getElementById('app');
 if(!app)return;
 const h=location.hash.slice(1);
 if(h==='comparative-lit'||h.startsWith('comparative-lit/')){
  app.innerHTML=view(h);
 }
}

document.addEventListener('click',e=>{
 const el=e.target.closest?.('[data-cl-done],[data-cl-qopt],[data-cl-qnext],[data-cl-qreset],[data-cl-ml],[data-cl-mr],[data-cl-mreset],[data-cl-fcflip],[data-cl-fcnav],[data-cl-fcshuf]');
 if(!el)return;
 if(el.dataset.clDone){
  const id=el.dataset.clDone,p=getProg();p.studied=p.studied||{};p.studied[id]=!p.studied[id];saveProg(p);redraw();return;
 }
 if(el.dataset.clQopt!=null&&quizState&&quizState.pick===null){
  const oi=+el.dataset.clQopt,cur=quizState.qs[quizState.i];
  quizState.pick=oi;
  if(oi===cur.a)quizState.score++;else quizState.missed.push(cur);
  redraw();return;
 }
 if(el.dataset.clQnext&&quizState){quizState.i++;quizState.pick=null;redraw();return;}
 if(el.dataset.clQreset){startQuizState(el.dataset.clQreset);redraw();return;}
 if(el.dataset.clMreset){startMatchState(el.dataset.clMreset);redraw();return;}
 if((el.dataset.clMl!=null||el.dataset.clMr!=null)&&matchState){
  const st=matchState;st.err=null;
  if(el.dataset.clMl!=null)st.selL=+el.dataset.clMl;
  if(el.dataset.clMr!=null)st.selR=+el.dataset.clMr;
  if(st.selL!=null&&st.selR!=null){
   st.tries++;
   if(st.selL===st.selR){st.done.add(st.selL);st.selL=st.selR=null;}
   else{st.err=[st.selL,st.selR];st.selL=st.selR=null;}
  }
  redraw();return;
 }
 if(el.dataset.clFcflip&&fcState){fcState.flip=!fcState.flip;redraw();return;}
 if(el.dataset.clFcnav&&fcState){
  const n=fcState.cards.length;
  fcState.i=(fcState.i+(+el.dataset.clFcnav)+n)%n;fcState.flip=false;redraw();return;
 }
 if(el.dataset.clFcshuf&&fcState){
  fcState.cards=shuffle(fcState.cards);fcState.i=0;fcState.flip=false;redraw();return;
 }
});

root.SPKCOMPLIT={
 has:h=>h==='comparative-lit'||h.startsWith('comparative-lit/'),
 view
};
})(typeof window!=='undefined'?window:globalThis);
