
{
window.SPKAPP={};const LVS=['Pre-A1','A1','A2','B1','B2','C1','C2'],lvB=l=>l?`<span class="lv lv-${esc(l.replace(/[^A-Za-z0-9]/g,''))}" title="CEFR level">${esc(l)}</span>`:'',lvRange=a=>{const s=[...new Set(a.filter(Boolean))].sort((x,y)=>LVS.indexOf(x)-LVS.indexOf(y));return s.length?(s.length>1?s[0]+'–'+s[s.length-1]:s[0]):''};
const V=SPK.vocab||[],WT=SPK.watch||[],LU=SPK.ling||[],PH=SPK.phon||{sounds:[],words:[]};
const U=SPK.units,S=SPK.speaking,W=SPK.writing,PK=SPK.packs||[],CLASSES=['9/A','10/A','11/A','11/B'],app=document.getElementById('app');
if(window.SPKLANG!=='en')SPKPREA1.apply(S,window.SPKLANG);else SPKBANK.apply(S);
if(window.SPKLANG==='en'){SPKGRAMX.attach(U);SPKNOTES.attach(U);}
if(window.SPKLANG==='en')U.push(SPKFOUNDATION.unit(),SPKADVANCED.unit('ydt',SPKADVQUESTIONS),SPKADVANCED.unit('yds',SPKADVQUESTIONS));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{const v=localStorage.getItem('spk.'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('spk.'+k,JSON.stringify(v))}catch(e){}}};
const scores=()=>store.get('scores',{});
const topicById=id=>{for(const u of U.concat(LU))for(const t of u.topics)if(t.id===id)return [u,t];return [];};
const unitPct=u=>{const s=scores();const d=u.topics.map(t=>s[t.id]||0);return Math.round(d.reduce((a,b)=>a+b,0)/u.topics.length)};
const sayBtn=t=>`<button class="say" data-say="${esc(t)}" aria-label="Listen"><svg><use href="#spk"/></svg></button>`;
const TTS_MAP={en:'en-GB',it:'it-IT',de:'de-DE',es:'es-ES',tr:'tr-TR'};
function speak(t){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=TTS_MAP[window.SPKLANG||'en']||'en-GB';u.rate=.92;speechSynthesis.speak(u)}catch(e){}}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let timerId=null;
function stopTimer(){if(timerId){clearInterval(timerId);timerId=null}}

/* ---------- views ---------- */
function home(){
 const s=scores(),done=Object.keys(s).length,total=U.reduce((a,u)=>a+u.topics.length,0);
 const last=store.get('last',null);const lt=last&&topicById(last);
 return `<section class="hero"><div><h1>Learn English with Speakopat</h1><p>Grade 11 grammar in 12 units, with Turkish explanations, instant practice and a spin wheel for speaking and writing.</p>
 <div class="row">${lt&&lt[1]?`<a class="btn" href="#t-${lt[1].id}">Continue: ${esc(lt[1].title)}</a>`:`<a class="btn" href="#learn">Start learning</a>`}<a class="btn alt" style="color:#1d1b4b;border-color:#1d1b4b" href="#speak">Spin a question</a></div></div>
 ${heroArt()}</section>
 ${goalCard()}
 <div class="grid">
 <a class="card" href="#classopat"><div class="stat">Class tools</div><b>Classopat</b><div class="muted">Manage classes, students and points</div></a>
 <a class="card" href="#learn"><div class="stat">${U.length} units</div><b>Grammar library</b><div class="muted">${total} topics, kurallar Türkçe</div></a>
 <a class="card" href="#practice"><div class="stat">${U.reduce((a,u)=>a+u.topics.reduce((b,t)=>b+t.q.length,0),0)}</div><b>Practice questions</b><div class="muted">Anında geri bildirim</div></a>
 <a class="card" href="#speak"><div class="stat">${S.length}</div><b>Speaking questions</b><div class="muted">Çarkıfelek ve sayaç</div></a>
 <a class="card" href="#write"><div class="stat">${W.length}</div><b>Writing prompts</b><div class="muted">A2, B1, B2</div></a>
 <a class="card" href="#progress"><div class="stat">${done}/${total}</div><b>Topics practised</b><div class="muted">İlerlemen bu cihazda saklanır</div></a>
 </div>`;
}
function heroArt(){
 return `<svg viewBox="0 0 360 260" role="img" aria-label="Speakopat the cat talking in a speech bubble">
 <path d="M150 20h190a16 16 0 0 1 16 16v88a16 16 0 0 1-16 16H232l-30 28 6-28h-58a16 16 0 0 1-16-16V36a16 16 0 0 1 16-16z" fill="#fff" stroke="#1d1b4b" stroke-width="4"/>
 <text x="245" y="66" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="26" fill="#1d1b4b">Have you ever</text>
 <text x="245" y="98" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="26" fill="#ff5a5f">been abroad?</text>
 <ellipse cx="96" cy="246" rx="80" ry="10" fill="#1d1b4b" opacity=".18"/>
 <g transform="translate(20 92)"><path d="M28 70 18 10l40 30a70 70 0 0 1 44 0l40-30-10 60a64 64 0 1 1-104 0z" fill="#1d1b4b"/>
 <path d="M30 70a62 62 0 0 0 100 0" fill="none" stroke="#2f2b6b" stroke-width="6"/>
 <circle cx="58" cy="88" r="15" fill="#ffd23f"/><circle cx="104" cy="88" r="15" fill="#ffd23f"/><circle cx="61" cy="90" r="7" fill="#1d1b4b"/><circle cx="107" cy="90" r="7" fill="#1d1b4b"/><circle cx="64" cy="86" r="2.5" fill="#fff"/><circle cx="110" cy="86" r="2.5" fill="#fff"/>
 <path d="M74 112h14l-7 8z" fill="#ff5a5f"/><path d="M64 126q17 16 34 0" fill="#ff5a5f" stroke="#ffd23f" stroke-width="3"/>
 <path d="M20 112l-18-4M20 120l-18 4M142 112l18-4M142 120l18 4" stroke="#ffd23f" stroke-width="3" stroke-linecap="round"/></g></svg>`;
}
function learn(){
 return `<h1>Grammar library</h1><p class="muted">Temel konular, Grade 11 üniteleri ve ayrı YDT/YDS ileri öğrenme yolları. Bir üniteye dokun, konuyu oku, sonra alıştırma yap.</p>
 <div class="row sec">${U.filter(u=>u.track).map(u=>`<a class="btn" href="#u-${u.id}">${esc(u.title)}</a>`).join('')}</div>
 <div class="grid">${U.filter(u=>!u.track).slice().sort((a,b)=>a.n-b.n).map(u=>`<a class="card unit" style="--c:${u.color}" href="#u-${u.id}"><span class="n">Unit ${u.n}</span><h3>${esc(u.title)}</h3><p>${esc(u.tr)} · ${u.topics.length} konu ${lvB(lvRange(u.topics.map(t=>t.lv)))}</p><div class="bar"><i style="width:${unitPct(u)}%"></i></div></a>`).join('')}</div>
 <div class="row sec"><a class="btn" href="#vocab">Vocabulary: Pre-A1 to C2 (Cambridge)</a><a class="btn alt" href="#sounds">Sounds, Pronunciation & Linguistics</a></div>
 <div class="sec"><h2>Browse by level</h2><p class="muted">Seviyene göre konuları listele (CEFR: A1 başlangıç → C1 ileri).</p><div class="lvbar">${LVS.map(l=>{const n=U.reduce((a,u)=>a+u.topics.filter(t=>t.lv===l).length,0);return n?`<a class="btn sm alt" href="#lvl-${l}">${lvB(l)} ${n} topics</a>`:''}).join('')}</div></div>`;
}
function levelView(l){
 const list=[];U.forEach(u=>u.topics.forEach(t=>{if(t.lv===l)list.push([u,t])}));
 return `<a class="crumb" href="#learn">‹ All units</a><h1>Level ${lvB(l)} topics</h1><div class="lvbar">${LVS.map(x=>`<a class="btn sm ${x===l?'':'alt'}" href="#lvl-${x}">${x}</a>`).join('')}</div>
 <div class="grid">${list.map(([u,t])=>`<a class="card unit" style="--c:${u.color}" href="#t-${t.id}"><span class="n">Unit ${u.n}</span><h3>${esc(t.title)}</h3><p>${esc(t.tr)}</p></a>`).join('')}</div>
 <div class="row sec"><a class="btn" href="#speak">Speaking wheel</a></div>`;
}
function unit(id){
 const u=U.concat(LU).find(x=>x.id===id);if(!u)return learn();const s=scores();
 return `<a class="crumb" href="${u.ling?'#sounds':'#learn'}">‹ ${u.ling?'Sounds & Linguistics':'All units'}</a><h1 class="renk" style="--c:${u.color}">Unit ${u.n}: ${esc(u.title)}</h1><p class="muted">${esc(u.tr)}</p>
 <div class="grid">${u.topics.map(t=>`<a class="card unit" style="--c:${u.color}" href="#t-${t.id}"><h3>${esc(t.title)} ${lvB(t.lv)}</h3><p>${esc(t.tr)}</p><div class="bar"><i style="width:${s[t.id]||0}%"></i></div></a>`).join('')}</div>
 <div class="row sec"><a class="btn" href="#q-${u.id}">Practise the whole unit</a>${u.ling?'':`<a class="btn alt" href="#speak-${u.id}">Speaking wheel for this unit</a>`}</div>`;
}
/* ---------- vocabulary (Pre-A1 to C2, Cambridge exams) ---------- */
function vSet(id){for(const L of V)for(const s of L.sets)if(s.id===id)return [L,s];return null}
const vClean=w=>w.replace(/\s*\(v\)$/,'');
let vHintIndex=null;
function vHints(){return vHintIndex||(vHintIndex=SPKVOCABHINTS.index(V.flatMap(l=>l.sets.flatMap(s=>s.w.map(vT)))));}
function vHintText(text,word){return SPKVOCABHINTS.hint(text,word,window.SPKLANG==='it');}
function vQs(s){return s.w.flatMap((w,i)=>{const target=vT(w),m=wordInExample(w),opts=SPKVOCABHINTS.choices(target,vHints());if(!opts)return [];
 const prompt=i%3===2&&m?w[2].replace(m.re,'___'):'Which word means "'+w[1]+'"?';
 return [['mc',vHintText(prompt,target),opts,opts.indexOf(SPKVOCABHINTS.key(target)),target+' = '+w[1]+'. '+w[2]]];});}
function vPct(s){return scores()['v:'+s.id]||0}
const vk=L=>L.k||L.lv,vL=k=>V.find(x=>vk(x)===k),vT=w=>{const e=vClean(w[0]);return e.includes('→')?e.split('→')[1].trim():e};
function wordInExample(w){const t=vT(w);if(!t||t.includes('/'))return null;const re=new RegExp('\\b'+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i');const m=String(w[2]).match(re);return m?{t,re,word:m[0]}:null;}
function vSpell(s){return s.w.flatMap(w=>{const m=wordInExample(w);if(!m)return [];const opts=SPKVOCABHINTS.spelling(m.t,vHints());if(!opts)return [];
 return [['mc',vHintText('Complete the sentence: '+w[2].replace(m.re,'___'),m.t),opts,opts.indexOf(SPKVOCABHINTS.key(m.t)),m.t+' = '+w[1]+'. '+w[2]]];});}
function vSent(s){return s.w.flatMap(w=>{const m=wordInExample(w);if(!m)return [];const opts=SPKVOCABHINTS.choices(m.t,vHints());if(!opts)return [];
 return [['mc',vHintText(w[2].replace(m.re,'___'),m.t),opts,opts.indexOf(SPKVOCABHINTS.key(m.t)),m.t+' = '+w[1]]];});}
let FC=null,MT=null;
function flashView(id){const r=vSet(id);if(!r)return vocabHome();const [L,s]=r;if(!FC||FC.id!==id)FC={id,i:0,flip:false,ord:s.w.map((_,i)=>i),known:0};const w=s.w[FC.ord[FC.i]];
 return `<a class="crumb" href="#vs-${s.id}">‹ ${esc(s.title)}</a><h1>Flashcards ${lvB(L.lv)}</h1><p class="muted">Karta dokun: çevir. ${FC.i+1} / ${s.w.length}</p>
 <div class="fcard ${FC.flip?'flip':''}" data-fc="flip" role="button" tabindex="0">${FC.flip?`<div><div style="font-size:30px;font-weight:800">${esc(w[1])}</div><div class="muted" style="margin-top:10px">${esc(w[2])}</div></div>`:`<div style="font-size:40px;font-weight:800">${esc(vT(w))}</div>`}</div>
 <div class="row sec" style="justify-content:center">${sayBtn(vT(w))}<button class="btn alt" data-fc="prev">‹ Back</button><button class="btn alt" data-fc="again">Again ↺</button><button class="btn" data-fc="next">I know it ›</button><button class="btn alt" data-fc="shuf">Shuffle</button></div>`}
function matchView(id){const r=vSet(id);if(!r)return vocabHome();const [L,s]=r;if(!MT||MT.id!==id||MT.new){const p=shuffle(s.w.filter(w=>!vT(w).includes('/'))).slice(0,6);MT={id,p,en:shuffle(p.map((_,i)=>i)),tr:shuffle(p.map((_,i)=>i)),sel:null,ok:[],miss:0,t0:Date.now()}}
 const end=MT.ok.length===MT.p.length;
 return `<a class="crumb" href="#vs-${s.id}">‹ ${esc(s.title)}</a><h1>Match the words ${lvB(L.lv)}</h1><p class="muted">İngilizce kelimeye, sonra Türkçe anlamına dokun. Mistakes: ${MT.miss}</p>
 ${end?`<div class="qcard sec"><h2>Well done! ${Math.round((Date.now()-MT.t0)/1000)} s · ${MT.miss} mistakes</h2><div class="row"><button class="btn" data-mt="again">Play again</button><a class="btn alt" href="#vs-${s.id}">Back to the set</a></div></div>`:''}
 <div class="mgrid"><div>${MT.en.map(i=>`<button class="mbtn ${MT.ok.includes(i)?'done':''} ${MT.sel===i?'sel':''}" data-me="${i}" ${MT.ok.includes(i)?'disabled':''}>${esc(vT(MT.p[i]))}</button>`).join('')}</div><div>${MT.tr.map(i=>`<button class="mbtn ${MT.ok.includes(i)?'done':''}" data-mtr="${i}" ${MT.ok.includes(i)?'disabled':''}>${esc(MT.p[i][1])}</button>`).join('')}</div></div>`}
app.addEventListener('click',e=>{const f=e.target.closest('[data-fc]'),m=e.target.closest('[data-me],[data-mtr],[data-mt]');
 if(f&&FC){const r=vSet(FC.id),n=r[1].w.length,a=f.dataset.fc;if(a==='flip')FC.flip=!FC.flip;else{if(a==='next'){FC.known++;if(FC.i+1>=n){FC.i=0;if(onceToday('fc',FC.id)){addXP(5);playDone();notify('Flashcards done: '+r[1].title+' (+5 XP)',1)}}else FC.i++}if(a==='prev')FC.i=Math.max(0,FC.i-1);if(a==='again'){const c=FC.ord.splice(FC.i,1)[0];FC.ord.push(c)}if(a==='shuf'){FC.ord=shuffle(FC.ord);FC.i=0}FC.flip=false}app.innerHTML=flashView(FC.id);bind();return}
 if(m&&MT){if(m.dataset.mt){MT.new=1;app.innerHTML=matchView(MT.id);bind();return}if(m.dataset.me!==undefined){MT.sel=+m.dataset.me}else if(MT.sel!==null){const t=+m.dataset.mtr;if(t===MT.sel){MT.ok.push(t);answerSound(true);if(MT.ok.length===MT.p.length){if(onceToday('vm',MT.id))addXP(10);setTimeout(playDone,300)}}else{MT.miss++;answerSound(false)}MT.sel=null}app.innerHTML=matchView(MT.id);bind()}});
let WF={lv:'all',ty:'all'};
function watchHome(){const list=WT.filter(w=>(WF.lv==='all'||w.lv===WF.lv)&&(WF.ty==='all'||w.type===WF.ty));
 return `<a class="crumb" href="#vocab">‹ Vocabulary</a><h1>Watch & Listen</h1><p class="muted">Çizgi film, dizi, film sahneleri ve şarkılarla dinleme, kelime, speaking ve karaoke etkinlikleri. Her etkinlikte YouTube'da aranacak ifade var: öğretmen sınıfa uygun bir video seçer.</p>
 <div class="row" style="margin-bottom:14px"><label for="wflv"><b>Level</b></label><select id="wflv"><option value="all">All levels (${WT.length})</option>${LVS.map(l=>{const n=WT.filter(w=>w.lv===l).length;return n?`<option value="${l}" ${WF.lv===l?'selected':''}>${l} (${n})</option>`:''}).join('')}</select>
 <label for="wfty"><b>Type</b></label><select id="wfty">${[['all','Videos & songs'],['clip','Videos (cartoons, series, films)'],['song','Songs & karaoke']].map(([k,l])=>`<option value="${k}" ${WF.ty===k?'selected':''}>${l}</option>`).join('')}</select></div>
 <div class="grid">${list.map(w=>`<a class="card unit" style="--c:${w.type==='song'?'var(--coral)':'var(--blue)'}" href="#${w.id}"><span class="n">${w.type==='song'?'♪ Song':'▶ Video'} ${lvB(w.lv)}</span><h3>${esc(w.title)}</h3><p>${esc(w.from)} · ${esc(w.focus)}</p><div class="bar"><i style="width:${scores()['w:'+w.id]||0}%"></i></div></a>`).join('')}</div>`}
function watchItem(id){const w=WT.find(x=>x.id===id);if(!w)return watchHome();const yt='https://www.youtube.com/results?search_query='+encodeURIComponent(w.q);
 return `<a class="crumb" href="#watch">‹ Watch & Listen</a><h1>${esc(w.title)} ${lvB(w.lv)}</h1><p class="muted" style="font-size:18px">${w.type==='song'?'♪ Song':'▶ Video'} · ${esc(w.from)} · Focus: ${esc(w.focus)}</p>
 <div class="row sec"><a class="btn" href="${yt}" target="_blank" rel="noopener">Find it on YouTube</a><span class="muted">Arama: “${esc(w.q)}”</span></div>
 <div class="sec"><h2>1. Before you ${w.type==='song'?'listen':'watch'}: vocabulary</h2><ul class="ex">${w.vocab.map(v=>`<li>${sayBtn(v[0])}<span><b>${esc(v[0])}</b><span class="tr">${esc(v[1])}</span></span></li>`).join('')}</ul></div>
 <div class="sec"><h2>2. While you ${w.type==='song'?'listen':'watch'}</h2><ul class="check">${w.tasks.map((t,k)=>`<li><label><input type="checkbox"> ${esc(t)}</label></li>`).join('')}</ul></div>
 <div class="sec"><h2>3. Check: quiz</h2><a class="btn" href="#q-wq:${w.id}">Start the quiz (${w.mc.length+w.vocab.length} questions)</a></div>
 <div class="sec"><h2>4. Speak</h2><ul class="ex">${w.speak.map(s=>`<li>${sayBtn(s)}<span>${esc(s)}</span></li>`).join('')}</ul><p><button class="btn sm" id="wspk" data-w="${w.id}">I talked about it (+10 XP)</button></p></div>
 ${w.karaoke?`<div class="sec qcard"><h2>Karaoke</h2><ol class="rules"><li>YouTube'da “${esc(w.q)}” (lyrics) videosunu aç, tam ekran yap.</li><li>Sınıfı 2–4 gruba ayır; her grup bir kıta söylesin.</li><li>Öğretmen her grubu 1–5 yıldızla puanlasın: doğru kelimeler, ritim, enerji.</li><li>Sonra şarkıdan öğrendiğin 3 kelimeyle cümle kur.</li></ol></div>`:''}`}
const MARKANOT='Speakopat bağımsızdır; Cambridge, IELTS, MEB ya da ÖSYM ile bağlantısı yoktur. Sınav adları yalnızca seviyeyi ve sınavı anlatmak için kullanılır.';
function vocabHome(){const n=V.reduce((a,L)=>a+L.sets.reduce((b,s)=>b+s.w.length,0),0);
 const card=L=>{const p=Math.round(L.sets.reduce((a,s)=>a+vPct(s),0)/L.sets.length);return `<a class="card unit" style="--c:${L.grp?'var(--coral)':'var(--blue)'}" href="#vl-${vk(L)}"><span class="n">${lvB(L.lv)}</span><h3>${esc(L.exam)}</h3><p>${esc(L.tr)} · ${L.sets.length} sets · ${L.sets.reduce((a,s)=>a+s.w.length,0)} words</p><div class="bar"><i style="width:${p}%"></i></div></a>`};
 return `<div class="row" style="justify-content:space-between"><h1>Vocabulary</h1><a class="btn" href="#watch">▶ Watch & Listen (${WT.length})</a></div><p class="muted">Pre-A1'den C2'ye ${n} kelime, Cambridge sınav seviyelerine göre: Starters, Movers, Flyers, Key (KET), Preliminary (PET), First (FCE), Advanced (CAE), Proficiency (CPE). Bir seviye seç, kelimeleri dinle, sonra pratik yap: quiz, cümle, yazım, flashcards, eşleştirme.</p>
 <div class="sec"><h2>Cambridge vocabulary</h2><div class="grid">${V.filter(L=>!L.grp).map(card).join('')}</div></div>
 ${V.some(L=>L.grp)?`<div class="sec"><h2>500 Essential Words (by level)</h2><p class="muted">Ozan hocanın 500 kelime listesi, seviyelere ayrıldı.</p><div class="grid">${V.filter(L=>L.grp).map(card).join('')}</div></div>`:''}<p class="muted"><small>${MARKANOT}</small></p>`}
function vocabLevel(lv){const L=vL(lv);if(!L)return vocabHome();
 return `<a class="crumb" href="#vocab">‹ All levels</a><h1>${lvB(L.lv)} ${esc(L.exam)}</h1><p class="muted">${esc(L.tr)}</p>
 <div class="row sec"><a class="btn" href="#q-vl:${vk(L)}">Mixed word test (15)</a><a class="btn alt" href="#q-vlsp:${vk(L)}">Spelling test (15)</a></div>
 <div class="grid">${L.sets.map(s=>`<a class="card unit" style="--c:var(--coral)" href="#vs-${s.id}"><h3>${esc(s.title)}</h3><p>${esc(s.tr)} · ${s.w.length} words</p><div class="bar"><i style="width:${vPct(s)}%"></i></div></a>`).join('')}</div>${/Cambridge/.test(L.exam)?`<p class="muted"><small>${MARKANOT}</small></p>`:''}`}
function vocabSetView(id){const r=vSet(id);if(!r)return vocabHome();const [L,s]=r;const i=L.sets.indexOf(s),nx=L.sets[i+1];if(onceToday('vread',id))setTimeout(()=>{notify('Word set opened: '+s.title+' (+5 XP)');addXP(5)},300);
 return `<a class="crumb" href="#vl-${vk(L)}">‹ ${esc(L.lv)} ${esc(L.exam)}</a><h1>${esc(s.title)} ${lvB(L.lv)}</h1><p class="muted" style="font-size:18px">${esc(s.tr)}</p>
 <ul class="ex wlist">${s.w.map(w=>`<li>${sayBtn(vClean(w[0]))}<span><b>${esc(vClean(w[0]))}</b> · ${esc(w[1])}${!GIT&&window.SPKMATCH?.DEF.has(w[0])?`<span class="ex2" lang="en"><i>${esc(SPKMATCH.DEF.get(w[0]))}</i></span>`:""}<span class="ex2">${esc(w[2])}</span></span>${sayBtn(w[2])}<span></span></li>`).join('')}</ul>
 <div class="row sec"><a class="btn" href="#q-vs:${s.id}">Quiz (${s.w.length})</a><a class="btn alt" href="#q-vsc:${s.id}">Sentences</a><a class="btn alt" href="#q-vsp:${s.id}">Spelling</a><a class="btn alt" href="#fc-${s.id}">Flashcards</a><a class="btn alt" href="#vm-${s.id}">Match game</a>${nx?`<a class="btn alt" href="#vs-${nx.id}">Next: ${esc(nx.title)}</a>`:''}</div>`}
const SU=()=>U.concat([{id:'gen',n:'★',title:'Cambridge-style speaking',color:'#e07a00'}]);
const suName=u=>u.id==='gen'?u.title:`Unit ${u.n}: ${u.title}`;
V.forEach(L=>PK.push({id:'pv-'+vk(L),title:'Vocabulary '+L.lv+': '+L.exam,lv:L.lv,cefr:L.lv,q:[].concat(...L.sets.map(s=>vQs(s).filter(q=>q[0]==='mc')))}));
function topic(id){
 const [u,t]=topicById(id);if(!t)return learn();if(t.test)return `<a class="crumb" href="#u-${u.id}">‹ Unit ${u.n}: ${esc(u.title)}</a><h1>${esc(t.title)} ${lvB(t.lv)}</h1><p class="muted" style="font-size:18px">${esc(t.tr)}</p><ul class="rules">${t.rules.map(r=>`<li>${r}</li>`).join('')}</ul><div class="row sec"><a class="btn" href="#q-${t.id}">Start the test (${t.q.length} questions)</a></div>`;store.set('last',id);if(onceToday('read',id))setTimeout(()=>{notify('Topic covered: '+t.title+' (+5 XP)');addXP(5)},300);
 const i=u.topics.indexOf(t),nx=u.topics[i+1];
 const sq=shuffle(S.filter(x=>x.u===u.id)).slice(0,4);
 return `<a class="crumb" href="#u-${u.id}">‹ Unit ${u.n}: ${esc(u.title)}</a>
 <h1>${esc(t.title)} ${lvB(t.lv)}</h1><p class="muted" style="font-size:18px">${esc(t.tr)} · Level ${esc(t.lv||'')}</p>
 <div class="sec"><h2>Kurallar</h2><ul class="rules">${t.rules.map(r=>`<li>${r}</li>`).join('')}</ul></div>
 <div class="sec"><h2>Yapı</h2><div class="scroll"><table><thead><tr>${(t.fh||['Yapı','Formül','Örnek']).map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${t.form.map(f=>`<tr><td><b>${esc(f[0])}</b></td><td><code>${esc(f[1])}</code></td><td>${esc(f[2])}</td></tr>`).join('')}</tbody></table></div></div>
 <div class="sec"><h2>Örnekler</h2><ul class="ex">${t.ex.map(e=>`<li>${sayBtn(e[0])}<span><b>${esc(e[0])}</b><span class="tr">${esc(e[1])}</span></span></li>`).join('')}</ul></div>
 ${t.kw?`<div class="sec"><h2>Signal words & key forms</h2><div class="row" style="gap:6px">${t.kw.split(/,\s*/).map(k=>`<span class="chip">${esc(k)}</span>`).join('')}</div></div>`:''}
 ${t.mist?`<div class="sec"><h2>Sık yapılan hatalar</h2><ul class="ex">${t.mist.map(m=>`<li><span><s class="renk" style="--c:var(--coral)">✗ ${esc(m[0])}</s><span class="tr" style="color:var(--ok);font-weight:700">✓ ${esc(m[1])}</span></span></li>`).join('')}</ul></div>`:''}
 ${t.tip?`<div class="sec qcard"><b>Türkçe ipucu:</b> ${esc(t.tip)}</div>`:''}
 <div class="row sec"><a class="btn" href="#q-${t.id}">Practise this topic (${t.q.length})</a>${nx?`<a class="btn alt" href="#t-${nx.id}">Next: ${esc(nx.title)}</a>`:''}</div>
 ${sq.length?`<div class="sec"><h2>Speaking: ${esc(u.title)}</h2><ul class="ex">${sq.map(q=>`<li>${sayBtn(q.q)}<span>${esc(q.q)}<span class="tr">${esc(q.t)} ${lvB(q.lv)}</span></span></li>`).join('')}</ul><p><a href="#speak-${u.id}">More questions on the wheel ›</a></p></div>`:''}`;
}
/* practice */
let Q=null;
function practiceMenu(){
 return `<div class="row" style="justify-content:space-between"><h1>Practice</h1>${qsetBar()}</div><p class="muted">Bir ünite ya da konu seç. Her soruda neden doğru olduğunu Türkçe açıklıyoruz.</p>
 <div class="row sec"><a class="btn" href="#q-random">Mixed test: 10 random questions</a><a class="btn alt" href="#mistakes">📝 Yanlışlarım${mist.due().length?` (${mist.due().length})`:''}</a></div>
 <div class="sec"><h3 style="color:var(--blue)">Vocabulary practice: Cambridge</h3><div class="row">${V.filter(L=>!L.grp).map(L=>`<a class="btn sm alt" href="#q-vl:${vk(L)}">${lvB(L.lv)} ${esc(L.exam.replace('Cambridge ',''))}</a>`).join('')}<a class="btn sm" href="#vocab">All word sets ›</a></div></div>
 ${V.some(L=>L.grp)?`<div class="sec"><h3 class="renk" style="--c:var(--coral)">Vocabulary practice: 500 Essential Words</h3><div class="row">${V.filter(L=>L.grp).map(L=>`<a class="btn sm alt" href="#q-vl:${vk(L)}">${lvB(L.lv)} quiz</a><a class="btn sm alt" href="#q-vlsp:${vk(L)}">${esc(L.lv)} spelling</a>`).join('')}</div></div>`:''}
 ${prGroups()}`;
}
/* Practice konuları: açılır gruplar + arama. Uzun liste yalnızca açılınca yer kaplar. */
const PR_GR=[['Grammar',u=>!u.ling&&!u.track&&!u.exam],['YDT & YDS Advanced',u=>u.track],['Exam practice: YDS, YDT, Cambridge, IELTS',u=>u.exam],['Phonetics & Linguistics',u=>/^l[pl]\d/.test(u.id)],['Literature: overview',u=>/^l[ltc][etc]$/.test(u.id)],['History of English Literature',u=>/^lh/.test(u.id)],['English Literature',u=>/^el/.test(u.id)],['Turkish Literature (in English)',u=>/^tk/.test(u.id)],['Türk Edebiyatı',u=>/^tr/.test(u.id)]];
function prGroups(){const left=U.concat(LU),out=[];for(const [name,ok] of [...PR_GR,['More',()=>true]]){const us=left.filter(ok);if(!us.length)continue;for(const u of us)left.splice(left.indexOf(u),1);
 out.push(`<details class="prg card sec"${out.length?'':' open'}><summary><b>${esc(name)}</b> <span class="muted">${us.reduce((a,u)=>a+u.topics.length,0)} topics</span></summary>${us.map(u=>`<div class="pru"><h3 class="renk" style="--c:${u.color}">${u.ling?'':'Unit '}${u.n}: ${esc(u.title)}</h3><div class="row"><a class="btn sm" href="#q-${u.id}">Whole unit</a>${u.topics.map(t=>`<a class="btn sm alt" href="#q-${t.id}">${esc(t.title)} ${lvB(t.lv)}</a>`).join('')}</div></div>`).join('')}</details>`)}
 return `<div class="sec"><label for="prf"><b>Find a topic</b></label><input class="gapin" id="prf" type="search" autocomplete="off" placeholder="passive, conditionals, YDS…" style="width:100%"><p class="muted" id="prn" aria-live="polite" hidden></p></div>`+out.join('')}
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('input',e=>{if(e.target?.id!=='prf')return;const q=e.target.value.trim().toLocaleLowerCase('en'),gs=[...document.querySelectorAll('.prg')];let n=0;
 gs.forEach((g,gi)=>{if(q&&g.dataset.o==null)g.dataset.o=g.open?1:'';let any=0;for(const s of g.querySelectorAll('.pru')){const head=s.firstElementChild.textContent.toLocaleLowerCase('en').includes(q);let hit=0;for(const a of [...s.querySelectorAll('a')].slice(1)){const ok=!q||head||a.textContent.toLocaleLowerCase('en').includes(q);a.hidden=!ok;if(ok)hit++}s.hidden=!hit;any+=hit}g.hidden=!any;if(q){g.open=!!any;n+=any}else if(g.dataset.o!=null){g.open=!!g.dataset.o;delete g.dataset.o}});
 const m=document.getElementById('prn');m.hidden=!q;m.textContent=q?(n?n+' topics':'Bu adla konu yok. Daha kısa bir kelime dene.'):''});
function startQuiz(key){
 let pool=[],title='';if(key==='miss'){pool=applyMode(mist.pool());if(!pool.length)return mist.view();Q={key,title:'My mistakes',pool,i:0,res:[],answered:false};return quizView();}
 const u=U.concat(LU).find(x=>x.id===key);const [tu,t]=topicById(key);
 if(key.startsWith('wq:')){const w=WT.find(x=>x.id===key.slice(3));if(!w)return watchHome();pool=w.mc.map(m=>({q:['mc',m[0],m[1],m[2],w.title+' · '+w.from],tid:'w:'+w.id}));pool=pool.concat(w.vocab.map((v,i)=>{const o=shuffle([v[1],...shuffle(w.vocab.filter(x=>x!==v)).slice(0,2).map(x=>x[1])]);return {q:['mc',`What does "${v[0]}" mean?`,o,o.indexOf(v[1]),v[0]+' = '+v[1]],tid:'w:'+w.id}}));pool=shuffle(pool);title=w.title}
 else if(key.startsWith('vs:')){const vs=vSet(key.slice(3));if(!vs)return vocabHome();pool=shuffle(vQs(vs[1]).map(q=>({q,tid:'v:'+vs[1].id})));title='Words: '+vs[1].title+' ('+vs[0].lv+')'}
 else if(key.startsWith('vsp:')||key.startsWith('vsc:')){const sp=key[2]==='p',vs=vSet(key.slice(4));if(!vs)return vocabHome();pool=shuffle((sp?vSpell(vs[1]):vSent(vs[1])).map(q=>({q,tid:'v:'+vs[1].id})));title=(sp?'Spelling: ':'Sentences: ')+vs[1].title}
 else if(key.startsWith('vlsp:')){const L=vL(key.slice(5));if(!L)return vocabHome();L.sets.forEach(st=>vSpell(st).forEach(q=>pool.push({q,tid:'v:'+st.id})));pool=shuffle(pool).slice(0,15);title='Spelling: '+L.lv+' '+L.exam}
 else if(key.startsWith('vl:')){const L=vL(key.slice(3));if(!L)return vocabHome();L.sets.forEach(st=>vQs(st).forEach(q=>pool.push({q,tid:'v:'+st.id})));pool=shuffle(pool).slice(0,15);title='Words: '+L.lv+' '+L.exam}
 else if(key==='random'){U.forEach(x=>x.topics.forEach(tp=>tp.q.forEach(q=>pool.push({q,tid:tp.id}))));pool=shuffle(pool).slice(0,10);title='Mixed test'}
 else if(u){u.topics.forEach(tp=>tp.q.forEach(q=>pool.push({q,tid:tp.id})));pool=shuffle(pool).slice(0,U.includes(u)?10:12);title='Unit '+u.n+': '+u.title}
 else if(t){pool=shuffle(t.q.map(q=>({q,tid:t.id})));title=t.title}
 else return practiceMenu();
 pool=pool.map(p=>({...p,q:qualityQuestion(p.q)})).filter(p=>p.q);pool=applyMode(pool);if(!pool.length)return `<a class="crumb" href="#practice">‹ Practice</a><p>Bu seçimde uygun cümle bulunamadı. Başka bir kelime seti seç.</p>`;Q={key,title,pool,i:0,res:[],answered:false};return quizView();
}
/* answer type setting: both / multiple choice only / typing only (cog on practice screens) */
const QM={both:'Both',mc:'Multiple choice only',type:'Typing only'};
const qmode=()=>store.get('qmode','both');
function qVariants(r){const out=new Set();const sw=[[/\bdidn't\b/,["doesn't","don't"]],[/\bdoesn't\b/,["didn't","don't"]],[/\bdon't\b/,["doesn't","didn't"]],[/\bwas\b/,['were','is']],[/\bwere\b/,['was','are']],[/\bis\b/,['are','was']],[/\bare\b/,['is','were']],[/\bam\b/,['is','was']],[/\bhave\b/,['has','had']],[/\bhas\b/,['have','had']],[/\bhad\b/,['have','has']],[/\bwill\b/,['would','is going']],[/\bwould\b/,['will','should']],[/\bbeen\b/,['being','be']],[/\bcan\b/,['could','must']],[/\bcould\b/,['can','might']],[/\bmust\b/,['should','can']],[/\bmore\b/,['most','much']],[/\bfewer\b/,['less','little']],[/\bless\b/,['fewer','few']],[/\bsince\b/,['for','ago']],[/\bfor\b/,['since','during']],[/\bwho\b/,['which','whose']],[/\bwhich\b/,['who','what']],[/\bwhose\b/,['who','whom']],[/\bin\b/,['on','at']],[/\bon\b/,['in','at']],[/\bat\b/,['in','on']],[/\bsome\b/,['any','no']],[/\bany\b/,['some','no']],[/\ba\b/,['an','the']],[/\ban\b/,['a','the']],[/\bthe\b/,['a','—']]];
 for(const [re,rep] of sw)if(re.test(r))rep.forEach(x=>out.add(r.replace(re,x)));
 const w=r.split(' '),last=w[w.length-1];
 if(/ed$/.test(last)){out.add([...w.slice(0,-1),last.replace(/ied$/,'y').replace(/([^aeiou])\1ed$/,'$1').replace(/([^e])ed$/,'$1')].join(' '));out.add([...w.slice(0,-1),last.replace(/ed$/,'ing')].join(' '))}
 else if(/ing$/.test(last)){out.add([...w.slice(0,-1),last.replace(/ing$/,'ed')].join(' '));out.add([...w.slice(0,-1),last.replace(/ing$/,'')].join(' '))}
 else if(/s$/.test(last)&&last.length>3){out.add([...w.slice(0,-1),last.replace(/e?s$/,'')].join(' '));out.add([...w.slice(0,-1),last+'ed'].join(' '))}

 out.delete(r);return [...out].filter(x=>x.trim()&&x!==r)}
function hintForms(t){const m=t.match(/\(([a-z' /]+)\)/i);if(!m)return [];const neg=/\bnot\b/.test(m[1]);const v=m[1].split('/').pop().trim().split(' ').pop();if(!/^[a-z]+$/.test(v))return [];
 const ing=v.replace(/e$/,'')+'ing',s3=/(s|sh|ch|x|o)$/.test(v)?v+'es':/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ies':v+'s';
 return neg?["don't "+v,"doesn't "+v,"didn't "+v,"won't "+v,"isn't "+ing,"wasn't "+ing]:[v,s3,'will '+v,'is '+ing,'was '+ing,'to '+v]}
function applyModeOriginal(pool){const m=qmode();if(m==='both')return pool;
 const ans=q=>q[0]==='mc'?q[2][q[3]]:String(q[2][0]);
 return pool.map(p=>{const q=p.q;
  if(m==='mc'&&q[0]==='gap'){const right=String(q[2][0]);const same=pool.filter(x=>x!==p&&x.tid===p.tid).map(x=>ans(x.q)),other=pool.filter(x=>x!==p).map(x=>ans(x.q));
   const d=[...new Set(shuffle(hintForms(q[1])).concat(shuffle(qVariants(right))).concat(shuffle(same),shuffle(other)).filter(a=>a&&norm(a)!==norm(right)&&!q[2].some(r=>norm(r)===norm(a))))].slice(0,2);
   if(d.length<2)return p;const o=shuffle([right,...d]);return {...p,q:['mc',q[1],o,o.indexOf(right),q[3]]}}
  if(m==='type'&&q[0]==='mc'&&q[1].includes('___')&&!q[2][q[3]].includes('/'))return {...p,q:['gap',q[1],[q[2][q[3]]],q[4]]};
  return p})}
function applyMode(pool){const rows=applyModeOriginal(pool),qs=SPKLIB.balanceQuestions(rows.map(p=>p.q));return rows.map((p,i)=>({...p,q:qs[i],src:p.src||pool[i].q}));}
function qsetBar(){const m=qmode();return `<div class="qsetwrap"><button class="cog" id="qcog" aria-label="Answer type settings" title="Answer type"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg><span>${esc(QM[m])}</span></button>
 <div id="qset" class="qset" hidden><b>Answer type</b><p class="muted" style="margin:4px 0 8px">Akıllı tahtada yazmak zorsa "Multiple choice only" seç.</p>${Object.entries(QM).map(([k,l])=>`<button class="btn sm ${k===m?'':'alt'}" data-qmode="${k}">${l}</button>`).join(' ')}</div></div>`}
function quizView(){
 const {pool,i,res}=Q;
 if(i>=pool.length)return quizEnd();
 const it=pool[i].q;const qt=esc(it[1]).replace(/___(?: ___)*/,'<span style="border-bottom:3px solid var(--coral);padding:0 1.2em"></span>').replace(/\[\[say:([^\]]+)\]\]/g,(_,w)=>sayBtn(w));
 const prog=pool.map((_,k)=>`<i class="${k<res.length?(res[k]?'ok':'no'):k===i?'cur':''}"></i>`).join('');
 const body=it[0]==='mc'?`<div class="opts">${it[2].map((o,k)=>`<button class="opt" data-k="${k}">${esc(o)}</button>`).join('')}</div>`
 :`<form id="gapf" class="row"><input class="gapin" id="gapin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Cevabını yaz"><button class="btn">Check</button></form>`;
 return `<div class="quiz"><div class="row" style="justify-content:space-between"><a class="crumb" href="#practice">‹ Practice</a>${qsetBar()}</div><h1 class="qh">${esc(Q.title)}</h1><div class="prog">${prog}</div>
 <div class="qcard"><span class="chip">Question ${i+1} of ${pool.length}</span><div class="qtext">${qt}</div>${translator.widget()}${body}<div id="fb"></div></div></div>`;
}
const norm=s=>s.toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?]/g,'').replace(/\s+/g,' ').trim();
function answer(ok,why,right){
 Q.answered=true;Q.res.push(ok);answerSound(ok);addXP(ok?10:2);const tp=Q.pool[Q.i];const tt=tp.miss?tp.t:topicById(tp.tid)[1]?.title||Q.title,mo=mist.answer({q:tp.src||tp.q,t:tt,c:tp.ctx},ok);track(tt,ok,tp.q[1].replace(/\[\[say:([^\]]+)\]\]/g,'$1'),right);
 const fb=document.getElementById('fb');
 fb.innerHTML=`<div class="fb ${ok?'ok':'no'}">${ok?'Correct!':'Not quite. Answer: <b>'+esc(right)+'</b>'}<br>${esc(why)}${mist.note(mo)?`<br><small>${mist.note(mo)}</small>`:''}</div><div class="row" style="margin-top:12px"><button class="btn" id="nextq">${Q.i+1<Q.pool.length?'Next question':'See my score'}</button></div>`;
 document.getElementById('nextq').focus();
}
function quizEnd(){
 const ok=Q.res.filter(Boolean).length,pct=Math.round(ok/Q.res.length*100);
 const s=scores();const by={};Q.pool.forEach((p,k)=>{if(!p.miss)(by[p.tid]=by[p.tid]||[]).push(Q.res[k])});
 for(const tid in by){const r=by[tid];const p=Math.round(r.filter(Boolean).length/r.length*100);s[tid]=Math.max(s[tid]||0,p)}
 const before=scores();const learned=Object.keys(by).filter(t=>s[t]>=80&&(before[t]||0)<80).map(t=>topicById(t)[1]?.title).filter(Boolean);
 store.set('scores',s);setTimeout(()=>{playDone();notify(learned.length?'Topic learned: '+learned.join(', '):'Task completed: '+pct+'%',1)},200);const h=store.get('hist',[]);h.unshift({k:Q.title,p:pct,d:new Date().toLocaleDateString('tr-TR')});store.set('hist',h.slice(0,30));
 const next=window.SPKLEARNNEXT?.next(U,LU,Q.key.startsWith('bank:')?Q.key.slice(5):Q.key);
 const wrong=Q.pool.filter((_,k)=>!Q.res[k]);
 return `<div class="quiz"><a class="crumb" href="#practice">‹ Practice</a><h1>${pct>=80?'Great job!':pct>=50?'Good effort!':'Keep practising!'}</h1>
 <div class="qcard"><div class="stat">${ok} / ${Q.res.length}</div><p>${esc(Q.title)}: ${pct}%</p>
 ${wrong.length?`<h3>Tekrar et</h3><ul class="rules">${wrong.map(w=>{const q=w.q;const a=q[0]==='mc'?q[2][q[3]]:q[2][0];return `<li>${esc(q[1].replace(/___(?: ___)*/,'['+a+']').replace(/\[\[say:([^\]]+)\]\]/g,'🔊 $1'))}<br><span class="muted">${esc(q[q[0]==='mc'?4:3])}</span></li>`}).join('')}</ul>`:''}
 <div class="row">${next?`<a class="btn" data-learn-next href="#t-${esc(next.topic.id)}">Sonraki konu: ${esc(next.topic.title)} →</a>`:`${topicById(Q.key.startsWith('bank:')?Q.key.slice(5):Q.key)[1]?'<a class="btn alt" href="#learn">Learn’e dön</a>':''}`}${Q.key==='miss'?`<a class="btn" href="#mistakes">Yanlışlarım</a>`:`<a class="btn alt" href="#q-${Q.key}" id="again">Try again</a>${wrong.length?`<a class="btn alt" href="#mistakes">Yanlışlarım (${mist.due().length})</a>`:''}`}<a class="btn alt" href="#practice">Choose another</a></div></div></div>`;
}
/* wheels */
const PAL=['#ffd23f','#ff5a5f','#8aa2ff','#5ee39a','#ffa94d','#c792ea','#4fc1c6','#ff8fab','#b5e48c','#f9c74f','#90dbf4','#f4a261'];
let wheel={rot:0};
function wheelSvg(labels){
 const n=labels.length,R=200,c=210;let p='';
 labels.forEach((l,k)=>{const a0=(k/n)*2*Math.PI-Math.PI/2,a1=((k+1)/n)*2*Math.PI-Math.PI/2,lg=(a1-a0)>Math.PI?1:0;
  p+=`<path d="M${c} ${c}L${c+R*Math.cos(a0)} ${c+R*Math.sin(a0)}A${R} ${R} 0 ${lg} 1 ${c+R*Math.cos(a1)} ${c+R*Math.sin(a1)}Z" fill="${PAL[k%PAL.length]}" stroke="#1d1b4b" stroke-width="2"/>`;
  const am=(a0+a1)/2,deg=am*180/Math.PI+(Math.cos(am)<0?180:0),t=l.length>18?l.slice(0,17)+'…':l;
  p+=`<text transform="translate(${c+R*.6*Math.cos(am)} ${c+R*.6*Math.sin(am)}) rotate(${deg})" text-anchor="middle" dominant-baseline="middle">${esc(t)}</text>`});
 return `<div class="wheelbox"><svg class="w" id="wsvg" viewBox="0 0 420 420" style="transform:rotate(${wheel.rot}deg)"><circle cx="210" cy="210" r="206" fill="#1d1b4b"/>${p}</svg>
 <svg class="ptr" viewBox="0 0 44 54"><path d="M22 52 4 14a18 18 0 1 1 36 0z" fill="#ff5a5f" stroke="#1d1b4b" stroke-width="3"/></svg><button class="hub" id="spinb">SPIN</button></div>`;
}
function spinTo(n,cb){
 if(!n)return;window.SPKWHEELSOUND?.play();
 const k=Math.floor(Math.random()*n);const seg=360/n;const target=360-(k*seg+seg/2)+ (Math.random()-.5)*seg*.6;
 wheel.rot=wheel.rot-(wheel.rot%360)+360*6+target;
 const el=document.getElementById('wsvg');el.style.transform=`rotate(${wheel.rot}deg)`;
 const done=()=>{if(el.isConnected!==false)cb(k)};const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;setTimeout(done,reduce?50:4300);
}
let SP={u:'all',lv:'all'};
const elim=SPKELIM.create({store,esc,it:window.SPKLANG==='it'});
const spMatch=(v,x)=>SPKMULTISOURCES.unpack(v).some(s=>s==='all'||s===x.u||s==='s:'+x.u+'~'+x.t);
const spRaw=()=>S.filter(x=>spMatch(SP.u,x)&&(SP.lv==='all'||x.lv===SP.lv)),spPool=()=>elim.free(spRaw(),x=>x.q);
const spTip={'Pre-A1':'one word or a short sentence is enough.'},spHint=lv=>window.SPKLANG==='en'&&SPKBANK.HINT[lv]?SPKBANK.HINT[lv][0]+' ('+SPKBANK.HINT[lv][1]+')':'';
const spGroups=(v,lv)=>spCatalog.list('all',lv).filter(g=>spMatch(v,{u:g.u,t:g.t}));
const spCount=(v,lv)=>spGroups(v,lv).reduce((n,g)=>n+spCatalog.countGroup(g,lv),0);
function speakView(uid){
 if(uid&&uid!=='all')SP.u=uid;
 let raw=spRaw();if(!raw.length){SP.lv='all';raw=spRaw()}const pool=elim.free(raw,x=>x.q);
 const segs=SP.u==='all'?SU().filter(u=>pool.some(x=>x.u===u.id)).map(u=>({l:(u.id==='gen'?'★ ':'U'+u.n+' ')+u.title,f:x=>x.u===u.id})):[...new Set(pool.map(x=>x.t))].map(t=>({l:t,f:x=>x.t===t}));
 SP.segs=segs;
 return `<h1>Speaking wheel</h1><p class="muted">Çarkı çevir, gelen soruyu sayaç bitene kadar cevapla. Sınıfta projeksiyonda kullanmak için "Big screen" moduna geç.</p>
 <div class="row" style="margin-bottom:16px"><label for="spu"><b>Unit</b></label><select id="spu"><option value="all">All units (${spCatalog.count('all',SP.lv)})</option>${SU().filter(u=>S.some(x=>x.u===u.id)).map(u=>`<option value="${u.id}" ${SP.u===u.id?'selected':''}>${esc(suName(u))} (${spCatalog.count(u.id,SP.lv)})</option>`).join('')}<optgroup label="Speaking topics">${[...new Map(S.map(x=>[x.u+"~"+x.t,x])).entries()].map(([k,x])=>`<option value="s:${esc(k)}">${esc(x.t)} · ${esc(x.u)}</option>`).join('')}</optgroup></select>
 <label for="splv"><b>Level</b></label><select id="splv"><option value="all">All levels</option>${LVS.map(l=>{const n=spCount(SP.u,l);return n?`<option value="${l}" ${SP.lv===l?'selected':''}>${l} (${n})</option>`:''}).join('')}</select>
 <label for="spt"><b>Timer</b></label><select id="spt">${[30,60,90,120].map(s=>`<option ${s===store.get('timer',60)?'selected':''} value="${s}">${s} sec</option>`).join('')}</select><button class="btn sm alt" id="bigb">Big screen</button></div>
 ${pool.length?`<div class="spin">${wheelSvg(segs.map(s=>s.l))}<div class="prompt" id="pcard"><span class="chip">Ready</span><div class="big">Spin the wheel to get a speaking question.</div><p class="muted">Tip: ${esc(spHint(SP.lv)||(SP.lv==='Pre-A1'?spTip['Pre-A1']:'answer in full sentences and give a reason (because, so, although).'))}</p></div></div>`:elim.finished(raw,x=>x.q)}${pool.length?elim.status(raw,x=>x.q):''}`;
}
function showSpeak(k){
 const seg=SP.segs[k];const pool=spPool().filter(seg.f);
 const seen=store.get('seen',[]);let fresh=pool.filter(x=>!seen.includes(x.q));if(!fresh.length)fresh=pool;
 const q=fresh[Math.floor(Math.random()*fresh.length)];seen.push(q.q);store.set('seen',seen.slice(-400));
 const u=SU().find(x=>x.id===q.u)||SU()[SU().length-1];const secs=+document.getElementById('spt').value;
 document.getElementById('pcard').innerHTML=`<span class="chip" style="background:${u.color};color:#fff">${u.id==='gen'?'Cambridge-style':'Unit '+u.n} · ${esc(q.t)}</span> ${lvB(q.lv)}<div class="big">${esc(q.q)}</div>
 <div class="row"><span class="timer" id="tm">${secs}</span><button class="btn sm" id="tgo">Start timer</button>${sayBtn(q.q)}<button class="btn sm alt" id="again2">Same topic, new question</button></div><div class="row" style="margin-top:10px"><button class="btn sm" id="spdone">I answered it (+10 XP)</button></div>`;
 SP.last=k;
}
function runTimer(secs){stopTimer();let s=secs;const el=document.getElementById('tm');timerId=setInterval(()=>{s--;if(el)el.textContent=s;if(s<=0){stopTimer();if(el)el.textContent="Time's up!";try{const a=new AudioContext(),o=a.createOscillator();o.frequency.value=660;o.connect(a.destination);o.start();o.stop(a.currentTime+.35)}catch(e){}}},1000)}
let WR={lv:'all'};const wKey=w=>w.b||w.p;
function writeView(){
 const raw=WR.lv==='all'?W:W.filter(w=>w.lv===WR.lv),pool=elim.free(raw,wKey);WR.pool=pool;
 const draft=store.get('draft',{p:null,t:''});
 if(draft.w&&W[draft.p]?.p!==draft.w.p){let i=W.findIndex(x=>x.p===draft.w.p);if(i<0)i=W.push(draft.w)-1;draft.p=i;store.set('draft',draft);} // konu listesi her açılışta yeniden karışıyor
 return `<h1>Writing wheel</h1><p class="muted">Seviyeni seç, çarkı çevir, gelen konuyu yaz. Taslağın bu cihazda otomatik kaydedilir.</p>
 <div class="row" style="margin-bottom:16px"><label for="wlv"><b>Level</b></label><select id="wlv">${['all',...LVS.filter(l=>W.some(w=>w.lv===l))].map(l=>`<option value="${l}" ${WR.lv===l?'selected':''}>${l==='all'?'All levels':l} (${l==='all'?W.length:W.filter(w=>w.lv===l).length})</option>`).join('')}</select></div>
 ${pool.length?elim.status(raw,wKey):elim.finished(raw,wKey)}<div class="spin">${pool.length?wheelSvg(pool.map(w=>w.lv+' '+w.ty)):''}<div class="prompt" id="wcard">${draft.p!=null&&W[draft.p]?wCard(W[draft.p]):'<span class="chip">Ready</span><div class="big">Spin the wheel to get a writing task.</div>'}</div></div>
 <div class="sec"><h2>Your writing</h2><textarea id="wta" placeholder="Start writing here…">${esc(draft.t)}</textarea><div class="row"><span id="wc" class="muted">0 words</span><button class="btn sm" id="wcopy">Copy text</button><button class="btn sm alt" id="wclear">Clear</button><button class="btn sm" id="wdone">I finished (+30 XP)</button><span id="wmsg" class="muted"></span></div>${elim.box(draft.p!=null&&W[draft.p]?wKey(W[draft.p]):'',null)}
 <h3 style="margin-top:20px">Checklist</h3><ul class="check">${['Paragraflara böldüm (giriş, gelişme, sonuç).','Konunun dilbilgisi yapısını en az 3 kez kullandım.','Bağlaçlar kullandım (first, however, because, so...).','Kelime sayısına uydum.','Büyük harf, nokta ve yazımı kontrol ettim.'].map((c,k)=>`<li><label><input type="checkbox" data-ck="${k}"> ${c}</label></li>`).join('')}</ul></div>`;
}
function wCard(w){const u=U.find(x=>x.id===w.u);return `<span class="chip" style="background:${u.color};color:#fff">${w.lv} · ${esc(w.ty)} · ${w.w.replace(/ words$/,'')} words</span><div class="big">${esc(w.p)}</div><p><b>Grammar focus:</b> Unit ${u.n} ${esc(u.title)}<br><span class="muted">${esc(w.h)}</span></p><a href="#u-${u.id}">Review Unit ${u.n} ›</a>`}
function progressView(){
 const s=scores(),h=store.get('hist',[]);
 const d=daily();
 return `<h1>My progress</h1>${goalCard()}
 <div class="sec qcard"><h2>Daily goal settings</h2><div class="row"><label for="goalsel"><b>Daily goal</b></label><select id="goalsel">${[[30,'Casual'],[50,'Regular'],[100,'Serious'],[200,'Intense']].map(g=>`<option value="${g[0]}" ${d.goal===g[0]?'selected':''}>${g[1]}: ${g[0]} XP</option>`).join('')}</select></div>
 <p class="muted">XP: doğru cevap 10, yanlış cevap 2, konu okuma 5, speaking sorusu 10, yazma görevi 30.</p>
 <h3>Celebration song</h3><p class="muted">Günlük hedef tamamlanınca çalar. Kendi şarkını seç (mp3); bu cihazda saklanır. Seçmezsen kısa bir melodi çalar.</p>
 <div class="row"><label class="btn sm" for="songin">Choose a song file</label><input id="songin" type="file" accept="audio/*" style="position:absolute;opacity:0;width:1px;height:1px"><button class="btn sm alt" id="songtest">Play</button><button class="btn sm alt" id="songdel">Use built-in song</button><span id="songst" class="muted">${store.get('songname','')?'Your song: '+esc(store.get('songname','')):songUrl.startsWith('blob:')?"Teacher's class sound":'Built-in melody'}</span></div>
 <h3 style="margin-top:16px">Puan sesi / LP kaybı</h3><p class="muted">Düelloda puan kazanıldığında ve LP Duel’da yaşam puanı azaldığında çalar.</p>
 <div class="row"><label class="btn sm" for="pointsin">Ses dosyası seç</label><input id="pointsin" type="file" accept="audio/*" style="position:absolute;opacity:0;width:1px;height:1px"><button class="btn sm alt" id="pointstest">Dinle</button><button class="btn sm alt" id="pointsdel">Varsayılan</button><span id="pointsst" class="muted">${esc(store.get('pointsname','')||'Varsayılan puan sesi')}</span></div>
 <h3 style="margin-top:16px">Notification sound</h3><p class="muted">Görev tamamlanınca, konu öğrenilince ya da bir bildirim gelince çalar. Günlük hedef şarkısından ayrıdır.</p>
 <div class="row"><label class="btn sm" for="notifin">Choose a sound file</label><input id="notifin" type="file" accept="audio/*" style="position:absolute;opacity:0;width:1px;height:1px"><button class="btn sm alt" id="notiftest">Play</button><button class="btn sm alt" id="notifdel">Use default sound</button><span id="notifst" class="muted">${store.get('notifname','')?'Your sound: '+esc(store.get('notifname','')):notifUrl.startsWith('blob:')?"Teacher's class sound":'Built-in: GTA IV notification'}</span></div>
 <h3 style="margin-top:16px">Correct-answer sound</h3><p class="muted">Her doğru cevapta çalar. İstediğin sesi seç.</p>
 <div class="row">${[['tick','✔ Tick (yeni)'],['notif','🎮 Bildirim sesi (GTA IV)']].map(([k,l])=>`<button class="btn sm ${store.get('oksnd','tick')===k?'':'alt'}" data-oksnd="${k}">${l}</button>`).join('')}<button class="btn sm alt" id="oktest">Play</button></div>
 <h3 style="margin-top:16px">Wrong-answer sound</h3><p class="muted">Yanlış cevapta çalar. Kendi dosyanı seçebilirsin; seçmezsen kısa bir uyarı sesi çalar.</p>
 <div class="row"><label class="btn sm" for="failin">Choose a sound file</label><input id="failin" type="file" accept="audio/*" style="position:absolute;opacity:0;width:1px;height:1px"><button class="btn sm alt" id="failtest">Play</button><button class="btn sm alt" id="faildel">Use default sound</button><span id="failst" class="muted">${store.get('failname','')?'Your sound: '+esc(store.get('failname','')):failUrl?"Teacher's class sound":'Default sound'}</span></div>
 <p class="muted" style="margin-top:12px">Bu sayfadaki ayarlar ve şarkılar bu cihazda saklanır. XP'n sınıf hesabına (Class sekmesi) otomatik eklenir.</p></div><p class="muted">Her konudaki en iyi puanın. Veriler sadece bu cihazda ve tarayıcıda saklanır.</p>
 <div class="grid">${U.map(u=>`<a class="card unit" style="--c:${u.color}" href="#u-${u.id}"><span class="n">Unit ${u.n}</span><h3>${esc(u.title)}</h3><p>${unitPct(u)}% · ${u.topics.filter(t=>s[t.id]).length}/${u.topics.length} topics</p><div class="bar"><i style="width:${unitPct(u)}%"></i></div></a>`).join('')}</div>
 <div class="sec"><h2>Recent tests</h2>${h.length?`<div class="scroll"><table><thead><tr><th>Test</th><th>Score</th><th>Date</th></tr></thead><tbody>${h.map(x=>`<tr><td>${esc(x.k)}</td><td>${x.p}%</td><td style="white-space:nowrap">${esc(x.d)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="muted">No tests yet. <a href="#practice">Do your first practice test.</a></p>'}</div>
 <button class="btn alt sm" id="reset">Reset my progress</button><span id="rmsg" class="muted"></span>`;
}
/* ---------- daily goals, XP, streak ---------- */
const dkey=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>dkey(new Date());
const daily=()=>{const d=store.get('daily',null)||{};d.goal=d.goal||50;d.days=d.days||{};return d};
const xpToday=()=>daily().days[today()]||0;
/* Hedefin tamamlandığı günler hit içinde kalır: hedef sonradan yükseltilirse eski günler ve seri bozulmaz. */
const goalMet=(k,d=daily())=>!!d.hit?.[k]||(d.days[k]||0)>=d.goal;
function streak(){const d=daily(),t=new Date();let n=0;for(let i=0;i<500;i++){const k=dkey(new Date(t.getFullYear(),t.getMonth(),t.getDate()-i));if(goalMet(k,d))n++;else if(i>0)break}return n}
function ringSvg(p,label,sub){const r=50,C=2*Math.PI*r,v=Math.min(1,p);return `<svg class="ring" viewBox="0 0 120 120" role="img" aria-label="${esc(label)}"><circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--line)" stroke-width="12"/>${v<=0?'':`<circle cx="60" cy="60" r="${r}" fill="none" stroke="${v>=1?'var(--ok)':'var(--coral)'}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C*v} ${C}" transform="rotate(-90 60 60)"/>`}<text x="60" y="58" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="26" fill="currentColor">${esc(label)}</text><text x="60" y="80" text-anchor="middle" font-size="13" fill="currentColor">${esc(sub)}</text></svg>`}
const flame=`<svg viewBox="0 0 24 24"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z" fill="#ff5a5f"/><path d="M12 13c1 1.5 3 2.5 3 5a3 3 0 0 1-6 0c0-1.5 1-2.5 1.5-3 .2 1 .8 1.5 1.5 1.5 0-1.5-.5-2.5 0-3.5z" fill="#ffd23f"/></svg>`;
function pill(){const el=document.getElementById('gpill');if(el)el.innerHTML=`${flame}${streak()} · ${xpToday()}/${daily().goal} XP`}
function addXP(n){const d=daily(),k=today(),before=d.days[k]||0;const was=goalMet(k,d);d.days[k]=before+n;if(d.days[k]>=d.goal)(d.hit=d.hit||{})[k]=1;store.set('daily',d);pill();sync();try{window.CLOUD&&CLOUD.addXP(n,{today:d.days[k],streak:streak(),scores:scores()})}catch(e){}
 if(!was&&goalMet(k,d)&&d.celebrated!==k){d.celebrated=k;store.set('daily',d);const p=seri.reached();celebrate(p?p.title:'Daily goal complete!',p?p.sub:`${streak()} day streak · ${d.days[k]} XP today`)}else seri.plug()}
const mist=SPKMIST.create({store,esc,today,refresh:()=>route()});
const seri=SPKSTREAK.create({store,esc,daily,met:k=>goalMet(k),streak,today,flame,notify,refresh:()=>route(),put:x=>songPut(x,'remind'),mistakes:()=>mist.due().length});
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-seri],[data-mist]');if(b)b.dataset.seri?seri.click(b):mist.click(b)});
document.addEventListener('change',e=>{if(e.target?.id==='remtime')seri.change(e.target)});
function track(t,ok,q,r){try{window.CLOUD?.track?.(t,ok,q,r)}catch(e){}}
function onceToday(kind,id){const l=store.get('once',{});const k=today();if(l.d!==k){l.d=k;l.ids=[]}const key=kind+':'+id;if(l.ids.includes(key))return false;l.ids.push(key);store.set('once',l);return true}
/* celebration song: the person's own file, kept in this browser */
let songUrl=null,audio=null;
function idb(){return new Promise((res,rej)=>{try{const r=indexedDB.open('speakopat',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}})}
async function songGet(k='song'){try{const db=await idb();return await new Promise(r=>{const q=db.transaction('f').objectStore('f').get(k);q.onsuccess=()=>r(q.result||null);q.onerror=()=>r(null)})}catch(e){return null}}
async function songPut(b,k='song'){const db=await idb();await new Promise((r,j)=>{const t=db.transaction('f','readwrite');if(b)t.objectStore('f').put(b,k);else t.objectStore('f').delete(k);t.oncomplete=r;t.onerror=()=>j(t.error)})}
async function loadSong(){const b=await songGet()||await songGet('class_song');if(songUrl)URL.revokeObjectURL(songUrl);songUrl=b?URL.createObjectURL(b):'sounds/goal.mp3'}
let notifUrl=null,nAudio=null;
async function loadNotif(){const b=await songGet('notif')||await songGet('class_notif');if(notifUrl)URL.revokeObjectURL(notifUrl);notifUrl=b?URL.createObjectURL(b):'sounds/correct.mp3'}
function ding(){try{const a=new AudioContext();[880,1320].forEach((f,i)=>{const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=f;o.connect(g);g.connect(a.destination);const t=a.currentTime+i*.12;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.25,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.35);o.start(t);o.stop(t+.36)})}catch(e){}}
let failUrl=null,fAudio=null;
async function loadFail(){const b=await songGet('fail')||await songGet('class_fail');if(failUrl)URL.revokeObjectURL(failUrl);failUrl=b?URL.createObjectURL(b):null}
function buzz(){try{const a=new AudioContext();[330,220].forEach((f,i)=>{const o=a.createOscillator(),g=a.createGain();o.type='square';o.frequency.value=f;o.connect(g);g.connect(a.destination);const t=a.currentTime+i*.18;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.12,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.3);o.start(t);o.stop(t+.31)})}catch(e){}}
function playFail(){stopIntroQ();if(document.querySelector('.celebrate'))return;if(fAudio)fAudio.pause();if(failUrl){fAudio=new Audio(failUrl);fAudio.play().catch(buzz)}else buzz()}
let okAudio=null;function playOk(){stopIntroQ();if(store.get('oksnd','tick')==='notif')return playNotif();if(document.querySelector('.celebrate'))return;if(okAudio)okAudio.pause();okAudio=new Audio('sounds/tick.mp3');okAudio.play().catch(ding)}
function answerSound(ok){ok?playOk():playFail()}
let bxAudio=null;function playFx(n){try{if(bxAudio)bxAudio.pause();bxAudio=new Audio('sounds/'+n+'.mp3');bxAudio.play().catch(()=>{})}catch(e){}}
let pointsUrl=null,pointsAudio=null;
async function loadPoints(){const b=await songGet('points')||await songGet('class_points');if(pointsUrl)URL.revokeObjectURL(pointsUrl);pointsUrl=b?URL.createObjectURL(b):null;}
let introAudio=null,practicePromptKey=null;
function stopIntroQ(){if(introAudio){introAudio.pause();introAudio=null;}}
function playStartQ(){
 try{stopIntroQ();if(bxAudio)bxAudio.pause();if(nAudio)nAudio.pause();
  introAudio=new Audio('sounds/duel-start.mp3');introAudio.play().catch(()=>{});
 }catch(e){}
}
function playNewQ(){stopIntroQ();playNotif()}
function playDuelQ(){stopIntroQ();playFx('newq')}
function playPracticePrompt(key){
 const k=(location.hash||'')+'|'+key;
 if(practicePromptKey===k)playNewQ();else{practicePromptKey=k;playStartQ();}
}function playPoints(){stopIntroQ();if(pointsUrl){try{if(pointsAudio)pointsAudio.pause();pointsAudio=new Audio(pointsUrl);pointsAudio.play().catch(()=>playFx('points'));}catch(e){playFx('points');}}else playFx('points');}
let dAudio=null;function playDone(){stopIntroQ();if(document.querySelector('.celebrate'))return;if(dAudio)dAudio.pause();dAudio=new Audio('sounds/complete.mp3');dAudio.play().catch(ding)}
function playNotif(){if(document.querySelector('.celebrate'))return;if(nAudio)nAudio.pause();if(notifUrl){nAudio=new Audio(notifUrl);nAudio.play().catch(ding)}else ding()}
function notify(msg,quiet){if(!quiet)playNotif();let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=msg;t.className='show';clearTimeout(t._h);t._h=setTimeout(()=>{t.className=''},3200)}
function jingle(){try{const a=new AudioContext();[523,659,784,1047,784,1047].forEach((f,i)=>{const o=a.createOscillator(),g=a.createGain();o.type='triangle';o.frequency.value=f;o.connect(g);g.connect(a.destination);const t=a.currentTime+i*.14;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.3,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.3);o.start(t);o.stop(t+.32)})}catch(e){}}
function stopSong(){if(audio){audio.pause();audio=null}}
function playSong(){stopSong();if(songUrl){audio=new Audio(songUrl);audio.play().catch(jingle)}else jingle()}
function celebrate(title,sub){
 const o=document.createElement('div');o.className='celebrate';o.setAttribute('role','dialog');o.setAttribute('aria-label',title);
 const cols=['#ffd23f','#ff5a5f','#8aa2ff','#5ee39a','#ffffff','#c792ea'];let conf='';for(let i=0;i<70;i++)conf+=`<i class="conf" style="left:${Math.random()*100}%;background:${cols[i%cols.length]};animation-duration:${2.5+Math.random()*2.5}s;animation-delay:${Math.random()*1.2}s"></i>`;
 o.innerHTML=conf+`<div class="box"><svg viewBox="0 0 64 64"><use href="#cat"/></svg><h2>${esc(title)}</h2><p style="font-weight:700">${esc(sub)}</p><div class="row" style="justify-content:center"><button class="btn" data-cel="close">Continue</button><button class="btn alt" style="color:#1d1b4b;border-color:#1d1b4b" data-cel="play">Play song again</button></div></div>`;
 o.addEventListener('click',e=>{const b=e.target.closest('[data-cel]');if(!b)return;if(b.dataset.cel==='play')playSong();else{stopSong();o.remove()}});
 document.body.appendChild(o);o.querySelector('[data-cel=close]').focus();if(nAudio)nAudio.pause();playSong();
}
/* ---------- sync with the signed-in Claude account (when the viewer can use it) ---------- */
let SYNC=null,syncT=null,syncState='local';
function merge(r){if(!r)return;const s=scores();for(const k in (r.scores||{}))s[k]=Math.max(s[k]||0,r.scores[k]);store.set('scores',s);
 const h=store.get('hist',[]),seen=new Set(h.map(x=>JSON.stringify(x)));(r.hist||[]).forEach(x=>{if(!seen.has(JSON.stringify(x)))h.push(x)});store.set('hist',h.slice(0,30));
 if(r.blog&&!store.get('blog',[]).length)store.set('blog',r.blog);const d=daily();const rd=r.daily||{};for(const k in (rd.days||{}))d.days[k]=Math.max(d.days[k]||0,rd.days[k]);if(rd.goal&&!store.get('goalset',false))d.goal=rd.goal;if(rd.celebrated&&(!d.celebrated||rd.celebrated>d.celebrated))d.celebrated=rd.celebrated;store.set('daily',d)}
function sync(){if(!SYNC)return;clearTimeout(syncT);syncT=setTimeout(()=>{const d=daily();const days={};Object.keys(d.days).sort().slice(-90).forEach(k=>days[k]=d.days[k]);SYNC.set({scores:scores(),hist:store.get('hist',[]),blog:store.get('blog',[]),daily:{goal:d.goal,days,celebrated:d.celebrated||''},t:Date.now()}).then(()=>{syncState='synced'},()=>{syncState='error'})},1500)}
(async()=>{try{const use=window.claude?.use;if(!use)return;const [db,u]=await Promise.all([use('db'),use('user')]);if(!db||!u)return;const id=await u.id();if(!id)return;
 const ref=db.collection('data/users/'+id).doc('state');const snap=await Promise.race([ref.get(),new Promise((_,j)=>setTimeout(()=>j(new Error('timeout')),10000))]);
 if(snap.exists)merge(snap.data());SYNC=ref;syncState='synced';sync();pill();const h=location.hash.slice(1)||'home';if(!h.startsWith('q-')&&!h.startsWith('battle'))route()}catch(e){syncState='local'}})();
function goalCard(){const d=daily(),x=xpToday(),s=streak();return `<div class="card goalcard" style="margin-bottom:14px">${ringSvg(x/d.goal,x+' XP','of '+d.goal)}<div><h2 style="margin:0">${x>=d.goal?'Goal complete!':'Daily goal'}</h2><p style="margin:.2em 0">${x>=d.goal?'Harika! Yarın tekrar gel, serini koru.':`Bugünkü hedefe ${d.goal-x} XP kaldı.`}</p><div class="row" style="gap:6px;font-weight:800"><span style="width:28px;height:28px;display:inline-block">${flame}</span>${s} day streak</div>${seri.line()}${todo?`<div class="seri-line"><span id="todoline">${todo.homeLine()}</span><a href="#pomodoro">🍅 Pomodoro ›</a></div>`:''}</div><div class="row" style="margin-left:auto"><a class="btn sm" href="#q-random">Quick practice</a><a class="btn sm alt" href="#speak">Speak</a></div></div>`}
/* ---------- Team Battle: class competition on one screen ---------- */
const TC=[['Red','#e5383b'],['Blue','#1f6feb'],['Green','#1f9d55'],['Orange','#e8710a'],['Purple','#8e44ad'],['Teal','#0f8b8d']];
const AC=['#e5383b','#1f6feb','#c98a00','#1f9d55'];
let B=store.get('battle',null)||{phase:'setup',nteams:4,names:TC.map(t=>'Team '+t[0]),src:'p-psc',nq:10,secs:20,cls:'9/A'};
let bTimer=null;const bStop=()=>{if(bTimer){clearInterval(bTimer);bTimer=null}};
function battleSetup(){
 const units=U.filter(u=>u.topics.some(t=>t.q.some(q=>q[0]==='mc')));
 return `<h1>Team Battle</h1><p class="muted">Sınıfı seç (9/A, 10/A, 11/A, 11/B) ya da sınıfları birbirine karşı yarıştır. Konuyu seç (ör. Present Simple vs Present Continuous), soruyu projeksiyonda göster. Her takım cevabını (A/B/C) parmakla ya da kartla gösterir, sen takımın seçimine dokunursun. Doğru cevap 100 puan, süre dolmadan doğru bilen takıma hız bonusu.</p>
 <div class="qcard" style="max-width:760px"><div class="row"><label for="bnt"><b>Teams</b></label><select id="bnt">${[2,3,4,5,6].map(n=>`<option ${n===B.nteams?'selected':''}>${n}</option>`).join('')}</select>
 <label for="bsrc"><b>Questions from</b></label><select id="bsrc"><option value="mixed">All units (mixed)</option><optgroup label="Game packs (grammar, vocabulary, idioms)">${PK.map(p=>`<option value="${p.id}" ${B.src===p.id?'selected':''}>${esc(p.title)} (${p.cefr||p.lv})</option>`).join('')}</optgroup><optgroup label="Whole units">${units.map(u=>`<option value="${u.id}" ${B.src===u.id?'selected':''}>Unit ${u.n}: ${esc(u.title)}</option>`).join('')}</optgroup><optgroup label="Single topics">${units.map(u=>u.topics.filter(t=>t.q.some(q=>q[0]==='mc')).map(t=>`<option value="${t.id}" ${B.src===t.id?'selected':''}>U${u.n} · ${esc(t.title)} · ${t.lv||''}</option>`).join('')).join('')}</optgroup></select></div>
 <div class="row" style="margin-top:10px"><label for="bcls"><b>Class</b></label><select id="bcls">${CLASSES.map(c=>`<option ${B.cls===c?'selected':''}>${c}</option>`).join('')}<option value="vs" ${B.cls==='vs'?'selected':''}>Class vs class (teams = classes)</option></select></div>
 <div class="row" style="margin-top:10px"><label for="bnq"><b>Rounds</b></label><select id="bnq">${[5,10,15,20].map(n=>`<option ${n===B.nq?'selected':''}>${n}</option>`).join('')}</select><label for="bsec"><b>Seconds</b></label><select id="bsec">${[10,20,30,45].map(n=>`<option ${n===B.secs?'selected':''}>${n}</option>`).join('')}</select></div>
 <div class="teams">${TC.slice(0,B.nteams).map((t,k)=>`<label class="team" style="border-left:8px solid ${t[1]}"><span class="muted" style="width:5em">Team ${k+1}</span><input class="namein" data-tn="${k}" value="${esc(B.names[k]||'Team '+t[0])}" maxlength="24"></label>`).join('')}</div>
 <div class="row" style="margin-top:16px"><button class="btn" id="bstart">Start the battle</button></div></div>
 ${store.get('blog',[]).length?`<div class="sec"><h2>Past battles</h2><div class="scroll"><table class="stack"><thead><tr><th>Date</th><th>Class</th><th>Game</th><th>Winner</th><th>Scores</th></tr></thead><tbody>${store.get('blog',[]).map(x=>`<tr><td style="white-space:nowrap">${esc(x.d)}</td><td>${esc(x.cls)}</td><td>${esc(x.src)}</td><td><b>${esc(x.win)}</b></td><td>${esc(x.sc)}</td></tr>`).join('')}</tbody></table></div></div>`:''}`;
}
function battleQ(){
 const q=B.qs[B.i],rev=B.phase==='reveal';
 const tiles=q[2].map((o,k)=>`<div class="tile ${rev?(k===q[3]?'win':'dim'):''}" style="background:${AC[k]}"><b>${'ABCD'[k]}</b>${esc(o)}</div>`).join('');
 const qt=esc(q[1]).replace(/___(?: ___)*/,'<span style="border-bottom:3px solid var(--coral);padding:0 1.2em"></span>').replace(/\[\[say:([^\]]+)\]\]/g,(_,w)=>sayBtn(w));
 const teams=B.teams.map((t,ti)=>`<div class="team" style="border-left:8px solid ${t.c}"><span class="nm">${esc(t.n)}</span>${q[2].map((_,k)=>`<button class="pick ${t.pick===k?'sel':''}" style="background:${AC[k]}" data-tp="${ti}:${k}" ${rev?'disabled':''} aria-label="${esc(t.n)} chose ${'ABCD'[k]}">${'ABCD'[k]}</button>`).join('')}<span class="pts">${rev&&t.gain?'<span style="color:var(--ok);font-size:16px">+'+t.gain+'</span> ':''}${t.s}</span></div>`).join('');
 return `<div class="row" style="justify-content:space-between"><span class="chip">Round ${B.i+1} of ${B.qs.length}</span><button class="btn sm alt" id="bquit">End battle</button></div>
 <div class="qtext" style="font-size:clamp(24px,4vw,40px)">${qt}</div>
 ${rev?`<div class="fb ok">${esc(q[4])}</div>`:`<div class="row" style="gap:14px"><span class="timer" id="btm">${B.left}</span><div class="tbar" style="flex:1"><i id="bbar" style="width:${B.left/B.secs*100}%"></i></div></div>`}
 <div class="tiles" style="margin-top:12px">${tiles}</div><div class="teams">${teams}</div>
 <div class="row" style="margin-top:16px">${rev?`<button class="btn" id="bnext">${B.i+1<B.qs.length?'Next round':'Final results'}</button>`:`<button class="btn" id="breveal">Reveal answer</button>`}</div>
 ${rev?boardHtml():''}`;
}
function boardHtml(){const max=Math.max(100,...B.teams.map(t=>t.s));return `<div class="sec board"><h3>Scoreboard</h3>${B.teams.slice().sort((a,b)=>b.s-a.s).map(t=>`<div class="row1"><b>${esc(t.n)}</b><div class="bb" style="--c:${t.c};width:${Math.max(2,t.s/max*100)}%"></div><span class="pts" style="font:800 20px 'Baloo 2'">${t.s}</span></div>`).join('')}</div>`}
function battleEnd(){const s=B.teams.slice().sort((a,b)=>b.s-a.s);return `<h1>${esc(s[0].n)} wins!</h1><p class="muted">${s.length>1&&s[0].s===s[1].s?'It\'s a tie at the top!':''}</p>${boardHtml()}<div class="row"><button class="btn" id="bagain">Play again</button><button class="btn alt" id="bnew">New setup</button></div>`}
function logBattle(){const l=store.get('blog',[]);const s=B.teams.slice().sort((a,b)=>b.s-a.s);const src=(PK.find(p=>p.id===B.src)||topicById(B.src)[1]||U.find(u=>u.id===B.src)||{title:'Mixed'}).title;l.unshift({d:new Date().toLocaleDateString('tr-TR'),cls:B.cls==='vs'?'Class vs class':(B.cls||''),src,win:s[0].n,sc:s.map(t=>t.n+' '+t.s).join(', ')});store.set('blog',l.slice(0,50));sync()}
function battleView(){if(B.phase==='q'||B.phase==='reveal')return battleQ();if(B.phase==='end')return battleEnd();return battleSetup()}
function bRender(){app.innerHTML=battleView();store.set('battle',B)}
function bTick(){bStop();bTimer=setInterval(()=>{B.left--;const t=document.getElementById('btm'),b=document.getElementById('bbar');if(t)t.textContent=B.left>0?B.left:"Time's up!";if(b)b.style.width=Math.max(0,B.left/B.secs*100)+'%';if(B.left<=0){bStop();if(B.phase==='q'){B.picksAt=B.picksAt||{}}}},1000)}
function battleSourcePool(src){
 if(src.startsWith('multi:'))return SPKMULTISOURCES.mixPools(SPKMULTISOURCES.unpack(src),battleSourcePool,1000);
 const pk=PK.find(p=>p.id===src),[,tp]=topicById(src);
 if(pk){const [,lt]=topicById({'p-psc':'present','p-pspc':'past','p-fut':'future','p-comp':'comparison','p-modal':'obligation'}[pk.id]||'');return pk.q.concat(lt?lt.q:[]).filter(q=>q[0]==='mc')}
 if(tp){let qs=tp.q.slice();PK.forEach(p=>{if({'present':'p-psc','past':'p-pspc','future':'p-fut','comparison':'p-comp','obligation':'p-modal'}[tp.id]===p.id)qs=qs.concat(p.q)});return qs.filter(q=>q[0]==='mc')}
 return U.filter(u=>src==='mixed'||u.id===src).flatMap(u=>u.topics.flatMap(t=>t.q.filter(q=>q[0]==='mc')));
}
function bStart(){let pool=[];const pk=PK.find(p=>p.id===B.src),[,tp]=topicById(B.src);
 if(B.src.startsWith('multi:'))pool=battleSourcePool(B.src);
 else if(pk){pool=pk.q.slice();const [,lt]=topicById({'p-psc':'present','p-pspc':'past','p-fut':'future','p-comp':'comparison','p-modal':'obligation'}[pk.id]||'');if(lt)lt.q.forEach(q=>{if(q[0]==='mc')pool.push(q)})}
 else if(tp){pool=tp.q.filter(q=>q[0]==='mc');PK.forEach(p=>{if({'present':'p-psc','past':'p-pspc','future':'p-fut','comparison':'p-comp','obligation':'p-modal'}[tp.id]===p.id)pool=pool.concat(p.q)})}
 else (B.src==='mixed'?U:U.filter(u=>u.id===B.src)).forEach(u=>u.topics.forEach(t=>t.q.forEach(q=>{if(q[0]==='mc')pool.push(q)})));
 if(!pool.length){notify('Bu seçimde uygun soru yok. Başka konu seçin.');return false;}
 B.qs=SPKLIB.balanceQuestions(shuffle(pool).slice(0,B.nq));B.teams=TC.slice(0,B.nteams).map((t,k)=>({n:(B.names[k]||'Team '+t[0]).trim()||'Team '+t[0],c:t[1],s:0,pick:null,gain:0,at:0}));B.i=0;bRound(true)}
function bRound(opening=false){B.phase='q';B.left=B.secs;B.teams.forEach(t=>{t.pick=null;t.gain=0;t.at=0});bRender();bTick();opening?playStartQ():playDuelQ()}
function bReveal(){bStop();const q=B.qs[B.i];B.teams.forEach(t=>{t.gain=t.pick===q[3]?100+Math.round(50*Math.max(0,t.at)/B.secs):0;t.s+=t.gain});B.phase='reveal';bRender();B.teams.some(t=>t.gain>0)?playPoints():playFail()}

/* router */
function route(){
 stopTimer();bStop();stopSong();const h=location.hash.slice(1)||'home';let html,tab='';if(h!=='streak')seri.leave();if(h!=='mistakes')mist.leave();
 if(h==='home')html=home();
 else if(h==='dictionary'){html=SPKLIBUI.dictionary();tab='dictionary'}
 else if(h==='literature'){html=SPKLITCAT.home();tab='learn'}
 else if(window.SPKCOMPLIT?.has(h)){html=SPKCOMPLIT.view(h);tab='learn'}
 else if(h.startsWith('litcat/')){html=SPKLITCAT.category(h.slice(7));tab='learn'}
 else if(h.startsWith('lit-')){html=SPKLIBUI.entry(+h.slice(4));tab='literature'}
 else if(h==='learn'){html=learn();tab='learn'}
 else if(h.startsWith('u-')){html=unit(h.slice(2));tab='learn'}
 else if(h.startsWith('t-')){html=topic(h.slice(2));tab='learn'}
 else if(h.startsWith('lvl-')){html=levelView(h.slice(4));tab='learn'}
 else if(h==='vocab'){html=vocabHome();tab='vocab'}
 else if(h==='watch'){html=watchHome();tab='vocab'}
 else if(h.startsWith('w-')){html=watchItem(h);tab='vocab'}
 else if(h.startsWith('vl-')){html=vocabLevel(h.slice(3));tab='vocab'}
 else if(h.startsWith('vs-')){html=vocabSetView(h.slice(3));tab='vocab'}
 else if(h.startsWith('fc-')){FC=null;html=flashView(h.slice(3));tab='vocab'}
 else if(h.startsWith('vm-')){MT=null;html=matchView(h.slice(3));tab='vocab'}
 else if(h==='grammar-verse'||(h==='grammar-verse-arcade'||h.startsWith('grammar-verse-arcade/'))||h.startsWith('grammar-verse-play/')||h==='grammar-verse-live'||h==='grammar-verse-live/tournament'||/^grammar-verse-live\/k?[0-9]{6}$/.test(h)){html=SPKVERSE.view();tab='grammar-verse'}
 else if(window.SPKDOGA?.has(h)){html=SPKDOGA.view(h);tab='doga-run'}
 else if(h==='practice'){html=practiceMenu();tab='practice'}
 else if(h.startsWith('q-')){html=startQuiz(h.slice(2));tab='practice'}
 else if(h==='speak'){html=speakView('all');tab='speak'}
 else if(h.startsWith('speak-')){html=speakView(h.slice(6));tab='speak'}
 else if(h==='write'){html=writeView();tab='write'}
 else if(h==='mistakes'){html=mist.view();tab='practice'}
 else if(h==='streak'){html=seri.view();tab='progress'}
 else if(h==='progress'){html=progressView();tab='progress'}
 else if(h==='battle'){html=battleView();tab='class'}
 else if(window.CLOUD&&CLOUD.has(h)){html=CLOUD.view(h);tab=CLOUD.tab(h)}
 else html=home();
 app.innerHTML=html;if(tab==="grammar-verse")SPKVERSE.mount();if(h.startsWith('litcat/'))SPKLITCAT.mount(h.slice(7));if(h==='dictionary')SPKLIBUI.results();if(window.SPKDOGA?.has(h))SPKDOGA.mount();document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t===tab));
 window.scrollTo(0,0);bind();pill();try{window.CLOUD&&CLOUD.bind(h)}catch(e){console.error(e)}if(h==='battle'&&B.phase==='q'&&B.left>0)bTick();
}
function bind(){
 const wta=document.getElementById('wta');
 if(wta){const upd=()=>{const n=(wta.value.match(/\S+/g)||[]).length;document.getElementById('wc').textContent=n+' words';const d=store.get('draft',{p:null,t:''});d.t=wta.value;store.set('draft',d)};wta.addEventListener('input',upd);upd();
  const ck=store.get('ck',[]);document.querySelectorAll('[data-ck]').forEach(c=>{c.checked=ck.includes(+c.dataset.ck);c.onchange=()=>{const v=[...document.querySelectorAll('[data-ck]')].filter(x=>x.checked).map(x=>+x.dataset.ck);store.set('ck',v)}})}
 const gf=document.getElementById('gapf');
 if(gf){const inp=document.getElementById('gapin');inp.focus();gf.onsubmit=e=>{e.preventDefault();if(Q.answered)return;const it=Q.pool[Q.i].q;const v=norm(inp.value);if(!v)return;const ok=it[2].some(a=>norm(a)===v);inp.disabled=true;answer(ok,it[3],it[2][0])}}
}
app.addEventListener('click',e=>{
 const b=e.target.closest('button,a');if(!b)return;
 if(b.dataset.say){speak(b.dataset.say);return}
 if(b.matches('.quiz .opt[data-k]')&&Q&&!Q.answered){const it=Q.pool[Q.i].q;const k=+b.dataset.k;const ok=k===it[3];b.closest('.quiz').querySelectorAll('.opt[data-k]').forEach((o,j)=>{o.disabled=true;if(j===it[3])o.classList.add('ok');else if(j===k)o.classList.add('no')});answer(ok,it[4],it[2][it[3]]);return}

 if(b.id==='spdone'){b.disabled=true;b.textContent='Nice! +10 XP';notify('Speaking task completed (+10 XP)');addXP(10);elim.answered();return}
 if(b.id==='wdone'){const t=document.getElementById('wta').value,n=(t.match(/\S+/g)||[]).length,dr=store.get('draft',{p:null});const w=W[dr.p];const min=w?parseInt(w.w):40;const m=document.getElementById('wmsg');
  if(n<min){m.textContent=`En az ${min} kelime yaz (şu an ${n}).`;return}if(w){elim.box(wKey(w),()=>{store.set('draft',{p:null,t:document.getElementById('wta')?.value||''});route()});elim.answered()}if(!onceToday('write',dr.p)){m.textContent='Bu görev için bugün XP aldın.';return}m.textContent='Well done! +30 XP';notify('Writing task completed (+30 XP)');addXP(30);return}
 if(b.id==='songtest'){playSong();return}
 if(b.id==='wspk'){if(onceToday('wspk',b.dataset.w)){addXP(10);notify('Speaking done (+10 XP)')}b.disabled=true;return}
 if(b.id==='qcog'){const p=document.getElementById('qset');if(p)p.hidden=!p.hidden;return}
 if(b.dataset.qmode){store.set('qmode',b.dataset.qmode);route();return}
 if(b.id==='pointstest'){playPoints();return}
 if(b.id==='pointsdel'){songPut(null,'points').then(loadPoints).then(()=>{store.set('pointsname','');const el=document.getElementById('pointsst');if(el)el.textContent='Varsayılan puan sesi';});return}
 if(b.id==='notiftest'){playNotif();return}
 if(b.dataset&&b.dataset.oksnd){store.set('oksnd',b.dataset.oksnd);document.querySelectorAll('[data-oksnd]').forEach(x=>x.classList.toggle('alt',x.dataset.oksnd!==b.dataset.oksnd));playOk();return}
 if(b.id==='oktest'){playOk();return}
 if(b.id==='failtest'){playFail();return}
 if(b.id==='faildel'){songPut(null,'fail').then(loadFail).then(()=>{store.set('failname','');const s=document.getElementById('failst');if(s)s.textContent='Default sound'});return}
 if(b.id==='notifdel'){songPut(null,'notif').then(loadNotif).then(()=>{store.set('notifname','');const s=document.getElementById('notifst');if(s)s.textContent='Built-in: GTA IV notification'});return}
 if(b.id==='songdel'){songPut(null).then(loadSong).then(()=>{store.set('songname','');const s=document.getElementById('songst');if(s)s.textContent='Built-in melody'});return}
 if(b.dataset.tp){const [ti,k]=b.dataset.tp.split(':').map(Number);const t=B.teams[ti];t.pick=k;t.at=Math.max(0,B.left);bRender();return}
 if(b.id==='bstart'){bStart();return}
 if(b.id==='breveal'){bReveal();return}
 if(b.id==='bnext'){if(B.i+1<B.qs.length){B.i++;bRound()}else{B.phase='end';logBattle();bRender();playDone()}return}
 if(b.id==='bquit'){bStop();B.phase='end';logBattle();bRender();playDone();return}
 if(b.id==='bagain'){stopSong();bStart();return}
 if(b.id==='bnew'){stopSong();B.phase='setup';bRender();return}
 if(b.id==='nextq'){Q.i++;Q.answered=false;app.innerHTML=quizView();bind();return}
 if(b.id==='again'&&location.hash==='#q-'+Q.key){e.preventDefault();route();return}
 if(b.id==='spinb'){b.disabled=true;const isW=!!document.getElementById('wcard');const n=isW?WR.pool.length:SP.segs.length;
  spinTo(n,k=>{b.disabled=false;if(isW){playPracticePrompt('writing-wheel');const w=WR.pool[k];document.getElementById('wcard').innerHTML=wCard(w);const d=store.get('draft',{p:null,t:''});d.p=W.indexOf(w);d.w=w;store.set('draft',d)}else showSpeak(k)});return}
 if(b.id==='tgo'){runTimer(+document.getElementById('spt').value);return}
 if(b.id==='again2'){showSpeak(SP.last);return}
 if(b.id==='bigb'){document.body.classList.toggle('big');b.textContent=document.body.classList.contains('big')?'Normal size':'Big screen';return}
 if(b.id==='wcopy'){const t=document.getElementById('wta').value;navigator.clipboard?.writeText(t).then(()=>b.textContent='Copied',()=>b.textContent='Select and copy manually');return}
 if(b.id==='wclear'){const t=document.getElementById('wta');if(b.dataset.c!=='1'){b.dataset.c='1';b.textContent='Tap again to clear';return}t.value='';t.dispatchEvent(new Event('input'));b.dataset.c='';b.textContent='Clear';return}
 if(b.id==='reset'){if(b.dataset.c!=='1'){b.dataset.c='1';b.textContent='Tap again to reset everything';return}store.set('scores',{});store.set('hist',[]);route();return}
});
app.addEventListener('change',e=>{

 if(e.target.id==='goalsel'){const d=daily();d.hit=d.hit||{};Object.keys(d.days).forEach(k=>{if(goalMet(k,d))d.hit[k]=1});d.goal=+e.target.value;store.set('daily',d);store.set('goalset',true);sync();seri.plug();route()}
 if(e.target.id==='songin'){const f=e.target.files&&e.target.files[0];if(!f)return;const s=document.getElementById('songst');if(f.size>30e6){s.textContent='File is too big (max 30 MB).';return}songPut(f).then(loadSong).then(()=>{store.set('songname',f.name);s.textContent='Your song: '+f.name},()=>{s.textContent='Could not save the file in this browser.'})}
 if(e.target.id==='failin'){const f=e.target.files&&e.target.files[0];if(!f)return;const s=document.getElementById('failst');if(f.size>10e6){s.textContent='File is too big (max 10 MB).';return}songPut(f,'fail').then(loadFail).then(()=>{store.set('failname',f.name);s.textContent='Your sound: '+f.name;playFail()},()=>{s.textContent='Could not save the file in this browser.'})}
 if(e.target.id==='pointsin'){const f=e.target.files&&e.target.files[0];if(!f)return;const el=document.getElementById('pointsst');if(f.size>10e6){if(el)el.textContent='En fazla 10 MB.';return;}songPut(f,'points').then(loadPoints).then(()=>{store.set('pointsname',f.name);if(el)el.textContent=f.name;playPoints();},()=>{if(el)el.textContent='Ses kaydedilemedi.';});}
 if(e.target.id==='notifin'){const f=e.target.files&&e.target.files[0];if(!f)return;const s=document.getElementById('notifst');if(f.size>10e6){s.textContent='File is too big (max 10 MB).';return}songPut(f,'notif').then(loadNotif).then(()=>{store.set('notifname',f.name);s.textContent='Your sound: '+f.name;playNotif()},()=>{s.textContent='Could not save the file in this browser.'})}
 if(e.target.id==='bnt'){B.nteams=+e.target.value;bRender()}
 if(e.target.id==='bcls'){B.cls=e.target.value;if(B.cls==='vs'){B.nteams=4;B.names=CLASSES.slice().concat(['Team Purple','Team Teal'])}bRender()}
 if(e.target.id==='bsrc'){B.src=e.target.value;store.set('battle',B)}
 if(e.target.id==='bnq'){B.nq=+e.target.value;store.set('battle',B)}
 if(e.target.id==='bsec'){B.secs=+e.target.value;store.set('battle',B)}
 if(e.target.id==='spu'){SP.u=e.target.value;location.hash='speak';route()}
 if(e.target.id==='spt'){store.set('timer',+e.target.value)}
 if(e.target.id==='wlv'){WR.lv=e.target.value;route()}
 if(e.target.id==='wflv'){WF.lv=e.target.value;route()}
 if(e.target.id==='wfty'){WF.ty=e.target.value;route()}
 if(e.target.id==='splv'){SP.lv=e.target.value;route()}
});
app.addEventListener('input',e=>{if(e.target.dataset.tn!=null){B.names[+e.target.dataset.tn]=e.target.value;store.set('battle',B)}});
/* WATCHX START */
/* Watch & Listen v2: videos play inside the app (YouTube embed with backup videos),
   listening questions, gap-fills (summary, song lyrics fetched online, pasted transcript),
   synced karaoke, and "Add a video" for the teacher. Loaded after the main app script. */
(function(){
const STOP=new Set('the a an and or but if of to in on at by for with from as is am are was were be been being it its this that these those i you he she we they me him her us them my your his our their not no so do does did have has had will would can could shall should may might must just than then there here what when where who why how all any some very too oh yeah la na ooh ah hey uh'.split(' '));
const ytId=u=>{const s=String(u||'').trim();const m=s.match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/)||s.match(/^([\w-]{11})$/);return m?m[1]:null};
const CL={items:[],trans:{},save:null,saveTrans:null,teacher:false};
window.SPKW=CL;
const myItems=()=>store.get('myWatch',[]);
function allCustom(){return CL.items.concat(myItems())}
function syncCustom(){for(let i=WT.length-1;i>=0;i--)if(WT[i].custom)WT.splice(i,1);allCustom().forEach(x=>{if(!WT.some(w=>w.id===x.id))WT.push(Object.assign({custom:1,vocab:[],tasks:[],mc:[],speak:[],focus:'Listening',from:''},x))})}
CL.setClass=(items,trans)=>{CL.items=items||[];CL.trans=trans||{};syncCustom();if((location.hash||'').match(/^#(watch|w-)/))route()};
syncCustom();
const vids=w=>{const o=store.get('ytover',{})[w.id];return [...new Set([o,...(w.yt||[])].filter(Boolean))]};

/* ---------- player ---------- */
let YTP=null,P=null,PW=null,PI=0,KT=null;
function ytApi(){if(YTP)return YTP;YTP=new Promise(res=>{if(window.YT&&YT.Player)return res(true);const prev=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{prev&&prev();res(true)};const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=()=>res(false);document.head.appendChild(s);setTimeout(()=>res(false),8000)});return YTP}
function plainFrame(box,id){box.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1&cc_load_policy=1&cc_lang_pref=en&hl=en" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="Video"></iframe>`}
function nextVideo(){const w=PW;if(!w)return;const L=vids(w);PI++;const st=document.getElementById('ytstate');if(PI>=L.length){PI=L.length;const box=document.getElementById('ytbox');if(box)box.innerHTML=`<div class="ytfail"><p>Bu video burada oynatılamadı.</p><a class="btn" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(w.q||w.title)}">YouTube'da aç</a></div>`;if(st)st.textContent='';return}
 if(st)st.textContent=`Video ${PI+1} / ${L.length}`;if(P&&P.loadVideoById)P.loadVideoById(L[PI]);else{const box=document.getElementById('ytbox');if(box)plainFrame(box,L[PI])}}
async function mount(w){PW=w;PI=0;P=null;clearInterval(KT);const box=document.getElementById('ytbox');if(!box)return;const L=vids(w);
 if(!L.length){box.innerHTML=`<div class="ytfail"><p>Bu etkinlik için henüz video seçilmedi.</p><a class="btn" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(w.q||w.title)}">YouTube'da ara</a></div>`;return}
 const ok=await ytApi();if(PW!==w||!document.getElementById('ytbox'))return;
 if(!ok){plainFrame(box,L[0]);return}
 box.innerHTML='<div id="ytp"></div>';
 P=new YT.Player('ytp',{videoId:L[0],host:'https://www.youtube-nocookie.com',playerVars:{rel:0,playsinline:1,modestbranding:1,cc_load_policy:1,cc_lang_pref:'en',hl:'en'},events:{onError:()=>nextVideo()}});
 KT=setInterval(()=>{karaTick();trTick()},300)}


/* ---------- interactive transcript (pasted from YouTube's "Show transcript", or an .srt/.vtt file) ---------- */
function trSec(x){const p=x.replace(',','.').split(':').map(Number);return p.reduce((a,b)=>a*60+b,0)}
function parseTr(raw){const L=String(raw||'').replace(/\r/g,'').split('\n').map(l=>l.trim());const out=[];let cur=null;
 const TS=/^(\d{1,2}:)?\d{1,2}:\d{2}([.,]\d+)?$/,RANGE=/^((?:\d{1,2}:)?\d{1,2}:\d{2}(?:[.,]\d+)?)\s*-->\s*/,INL=/^((?:\d{1,2}:)?\d{1,2}:\d{2})\s+(.+)$/;
 for(const l of L){if(!l||/^WEBVTT/.test(l)||/^\d+$/.test(l))continue;let m;
  if(m=l.match(RANGE)){cur={s:trSec(m[1]),t:''};out.push(cur);continue}
  if(TS.test(l)){cur={s:trSec(l),t:''};out.push(cur);continue}
  if(m=l.match(INL)){cur={s:trSec(m[1]),t:m[2]};out.push(cur);continue}
  if(/^\d+ (seconds?|minutes?)(, \d+ seconds?)?$/i.test(l))continue;
  if(cur)cur.t+=(cur.t?' ':'')+l}
 const c=out.map(x=>({s:x.s,t:x.t.replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim()})).filter(x=>x.t);return c.length>=3?c:null}
const trPlain=raw=>{const c=parseTr(raw);return c?c.map(x=>x.t).filter(t=>!/^\[[^\]]*\]$/.test(t)).join('\n'):raw};
const trOf=w=>(store.get('wtrans',{})[w.id])||CL.trans[w.id]||'';
const fmtT=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function trBlock(w){const c=parseTr(trOf(w));if(!c)return '';
 return `<div class="sec"><h2>📜 Interactive transcript</h2><p class="muted">Bir satıra dokun: video o ana atlar. Video oynarken o anki satır sarı olur. "Follow" kapalıyken sayfa kaymaz.</p><label><input type="checkbox" id="trfol" checked> Follow the video</label>
 <div id="trbox" style="max-height:320px;overflow:auto;border:1px solid var(--line,#ddd);border-radius:10px;padding:6px;margin-top:6px">${c.map((x,i)=>`<div class="dline trl" data-s="${x.s}" data-i="${i}" style="cursor:pointer;padding:4px 6px;border-radius:6px"><b class="muted" style="font-size:.8em;margin-right:6px">${fmtT(x.s)}</b>${esc(x.t)}</div>`).join('')}</div></div>`}
let TRI=-1;function trTick(){const b=document.getElementById('trbox');if(!b||!P||!P.getCurrentTime)return;let t=0;try{t=P.getCurrentTime()}catch(e){return}
 const ls=[...b.querySelectorAll('.trl')];let k=-1;for(let i=0;i<ls.length;i++){if(+ls[i].dataset.s<=t+0.2)k=i;else break}
 if(k===TRI)return;TRI=k;ls.forEach((x,i)=>x.classList.toggle('on',i===k));const f=document.getElementById('trfol');if(k>=0&&f&&f.checked){const el=ls[k];b.scrollTop=el.offsetTop-b.offsetTop-b.clientHeight/3}}
document.addEventListener('click',e=>{const l=e.target.closest&&e.target.closest('.trl');if(!l)return;const s=+l.dataset.s;if(P&&P.seekTo){try{P.seekTo(s,true);P.playVideo&&P.playVideo()}catch(err){}}else notify('Video oynatıcı hazır değil; videoyu başlatıp tekrar dene.',1)});
/* ---------- lyrics (fetched online when the song is opened) ---------- */
const LY={};
async function getLyrics(w){const k=w.id;if(LY[k])return LY[k];
 const pasted=(store.get('wtrans',{})[k])||CL.trans[k];if(pasted)return LY[k]={plain:pasted,src:'pasted'};
 const artist=w.artist||String(w.from||'').replace(/\s*\(.*\)$/,''),track=w.song||w.title;
 const tries=[async()=>{const r=await fetch(`https://lrclib.net/api/get?artist_name=${encodeURIComponent(artist)}&track_name=${encodeURIComponent(track)}`);if(!r.ok)throw 0;return r.json()},
  async()=>{const r=await fetch(`https://lrclib.net/api/search?q=${encodeURIComponent(artist+' '+track)}`);const a=await r.json();if(!a||!a[0])throw 0;return a.find(x=>x.syncedLyrics)||a[0]},
  async()=>{const r=await fetch(`https://api.lyrics.ovh/v1/${encodeURIComponent(artist)}/${encodeURIComponent(track)}`);const j=await r.json();if(!j.lyrics)throw 0;return {plainLyrics:j.lyrics}}];
 for(const t of tries){try{const j=await t();if(j&&(j.plainLyrics||j.syncedLyrics)){const sync=parseLRC(j.syncedLyrics||'');return LY[k]={plain:j.plainLyrics||sync.map(x=>x.t).join('\n'),sync,src:'online'}}}catch(e){}}
 return LY[k]={plain:'',src:'none'}}
function parseLRC(s){return String(s).split('\n').map(l=>{const m=l.match(/^\[(\d+):(\d+(?:\.\d+)?)\]\s*(.*)$/);return m?{s:+m[1]*60+ +m[2],t:m[3]}:null}).filter(x=>x&&x.t.trim())}

/* ---------- gap-fill builder ---------- */
const GAPN={'Pre-A1':9,'A1':8,'A2':7,'B1':6,'B2':5,'C1':4,'C2':4};
function buildGaps(text,lv){const lines=String(text).split('\n').map(l=>l.trim()).filter(Boolean).slice(0,80);let n=0;const every=GAPN[lv]||6;const ans=[];
 const html=lines.map(l=>{const parts=l.split(/(\s+)/);let done=false;return parts.map(p=>{const m=p.match(/^([("'¿¡]*)([A-Za-z][A-Za-z'’-]{2,})([^A-Za-z]*)$/);if(!m||done){return esc(p)}const word=m[2],lw=word.toLowerCase().replace(/’/g,"'");if(STOP.has(lw)||lw.length<4){return esc(p)}n++;if(n%every!==0)return esc(p);done=true;ans.push(word);return `${esc(m[1])}<input class="gapw" data-a="${esc(word)}" size="${Math.max(4,word.length)}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="missing word">${esc(m[3])}`}).join('')}).map(l=>`<div class="lyl">${l}</div>`).join('');return {html,ans}}
function bracketGaps(text){const ans=[];const html=esc(text).replace(/\[([^\]]+)\]/g,(_,a)=>{ans.push(a);return `<input class="gapw" data-a="${a}" size="${Math.max(4,a.length)}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="missing word">`});return {html,ans}}
function gapBlock(id,g,title,note){if(!g.ans.length)return '';return `<div class="sec gapbox" data-gid="${id}"><h2>${title}</h2>${note?`<p class="muted">${note}</p>`:''}
 <div class="row" style="gap:6px;margin-bottom:10px"><button class="btn sm alt" data-gbank>Word bank</button><button class="btn sm" data-gcheck>Check answers</button><button class="btn sm alt" data-gshow>Show answers</button><span class="gres"></span></div>
 <div class="wbank" ${qmode()==='mc'?'':'hidden'}><span class="muted" style="font-size:.85em">Sürükle-bırak ya da dokun · Drag or tap ·</span> ${shuffle(g.ans.slice()).map(a=>`<button class="chip wb" data-wb="${esc(a)}">${esc(a)}</button>`).join(' ')}</div><div class="lyr">${g.html}</div></div>`}

/* ---------- karaoke ---------- */
function karaTick(){const k=document.getElementById('kara');const ly=PW&&LY[PW.id];if(!k||!P||!P.getCurrentTime||!ly||!ly.sync||!ly.sync.length)return;let t=0;try{t=P.getCurrentTime()}catch(e){return}
 let i=-1;ly.sync.forEach((x,j)=>{if(x.s<=t+0.2)i=j});const cur=k.dataset.i|0;if(i===cur-1+1&&k.dataset.done)return;k.dataset.i=i;
 k.innerHTML=[-1,0,1,2].map(d=>{const x=ly.sync[i+d];return x?`<div class="kl ${d===0?'on':''}">${esc(x.t)}</div>`:'<div class="kl">&nbsp;</div>'}).join('')}

/* ---------- views ---------- */
const wCat=w=>w.type==='song'?'song':w.cat||(/TED|Kurzgesagt|BBC Earth|documentar|debate|Oxford|adaptation/i.test(w.from||'')?'learn':/cartoon|Pixar|Aardman|claymation|Disney|Yu-Gi-Oh|Animated|Tom & Jerry|SpongeBob|Minions|Peppa|Bluey|Numberblocks|Illumination|anime|Ghibli/i.test(w.from||'')?'anime':'tv');
const wShow=w=>w.show||String(w.from||'').replace(/\s*\(.*\)\s*$/,'').replace(/: The Animated Series$/,'').trim();
const WCATS=[['all','All videos & songs'],['anime','🎌 Anime & animation'],['tv','📺 TV series & films'],['learn','🎓 Talks & documentaries'],['song','♪ Songs & karaoke'],['clip','▶ All videos']];
watchHome=function(){syncCustom();if(WF.ty&&!WCATS.some(c=>c[0]===WF.ty))WF.ty='all';const inTy=w=>WF.ty==='all'||(WF.ty==='clip'?w.type==='clip':wCat(w)===WF.ty);
 const shows=[...new Set(WT.filter(w=>w.type==='clip'&&inTy(w)).map(wShow))].sort();if(WF.show&&!shows.includes(WF.show))WF.show='';
 const list=WT.filter(w=>(WF.lv==='all'||w.lv===WF.lv)&&inTy(w)&&(!WF.show||wShow(w)===WF.show));
 return `<a class="crumb" href="#vocab">‹ Vocabulary</a><div class="row" style="justify-content:space-between"><h1>Watch & Listen</h1><a class="btn" href="#wadd">＋ Add a video</a></div><p class="muted">Videolar uygulamanın içinde oynar. Her videoda: kelimeler, izlerken dinleme soruları, boşluk doldurma, şarkılarda sözlerle boşluk doldurma ve karaoke, speaking.</p>
 <div class="row" style="margin-bottom:14px"><label for="wflv"><b>Level</b></label><select id="wflv"><option value="all">All levels (${WT.length})</option>${LVS.map(l=>{const n=WT.filter(w=>w.lv===l).length;return n?`<option value="${l}" ${WF.lv===l?'selected':''}>${l} (${n})</option>`:''}).join('')}</select>
 <label for="wfty"><b>Category</b></label><select id="wfty">${WCATS.map(([k,l])=>[k,l+' ('+WT.filter(w=>k==='all'||(k==='clip'?w.type==='clip':wCat(w)===k)).length+')']).map(([k,l])=>`<option value="${k}" ${WF.ty===k?'selected':''}>${l}</option>`).join('')}</select>${WF.ty!=='song'&&shows.length>1?`<label for="wfsh"><b>Show</b></label><select id="wfsh"><option value="">All shows (${shows.length})</option>${shows.map(x=>`<option ${WF.show===x?'selected':''}>${esc(x)}</option>`).join('')}</select>`:''}</div>
 <div class="grid">${list.map(w=>{const v=vids(w)[0];return `<a class="card unit wcard" style="--c:${w.type==='song'?'var(--coral)':'var(--blue)'}" href="#${w.id}">${v?`<img loading="lazy" alt="" src="https://i.ytimg.com/vi/${v}/mqdefault.jpg">`:''}<span class="n">${w.type==='song'?'♪ Song':'▶ Video'} ${lvB(w.lv)}${w.custom?' · ★ Added':''}</span><h3>${esc(w.title)}</h3><p>${esc(w.from)}${w.focus?' · '+esc(w.focus):''}</p><div class="bar"><i style="width:${scores()['w:'+w.id]||0}%"></i></div></a>`}).join('')}</div>`};

watchItem=function(id){syncCustom();const w=WT.find(x=>x.id===id);if(!w)return watchHome();const song=w.type==='song',L=vids(w);
 const mcs=(w.mc||[]).map((m,k)=>`<div class="lq" data-lq="${k}"><b>${k+1}. ${esc(m[0])}</b><div class="row" style="gap:6px;margin-top:6px">${m[1].map((o,j)=>`<button class="btn sm alt" data-lqo="${j}" data-ok="${j===m[2]?1:0}">${esc(o)}</button>`).join('')}</div></div>`).join('');
 const sum=w.sum?gapBlock('sum',bracketGaps(w.sum),'Listen and complete','İzlerken boşlukları doldur. Kelime bankasını aç: kelimeleri boşluğa sürükleyebilir ya da dokunabilirsin (akıllı tahta için ideal).'):'';
 const tr=(!song&&trOf(w))?gapBlock('tr',buildGaps(trPlain(trOf(w)),w.lv),'Transcript gap-fill','Videonun metninden otomatik boşluk doldurma.'):'';
 return `<a class="crumb" href="#watch">‹ Watch & Listen</a><h1>${esc(w.title)} ${lvB(w.lv)}</h1><p class="muted" style="font-size:18px">${song?'♪ Song':'▶ Video'} · ${esc(w.from)}${w.focus?' · Focus: '+esc(w.focus):''}</p>
 <div class="ytwrap"><div id="ytbox" class="ytbox"></div></div>
 <div class="row" style="gap:8px;margin:8px 0 4px"><button class="btn sm alt" id="ytnext">Video not playing? Try another ›</button><span id="ytstate" class="muted">${L.length>1?`Video 1 / ${L.length}`:''}</span><button class="btn sm alt" id="ytown">Use my own link</button></div>
 <div id="ytownbox" hidden class="row" style="gap:6px"><input id="ytownin" placeholder="https://www.youtube.com/watch?v=..." style="flex:1;min-width:220px"><button class="btn sm" id="ytownsave">Save</button>${store.get('ytover',{})[w.id]?'<button class="btn sm alt" id="ytownclr">Reset</button>':''}</div>
 ${w.vocab&&w.vocab.length?`<div class="sec"><h2>1. Before you ${song?'listen':'watch'}: vocabulary</h2><ul class="ex">${w.vocab.map(v=>`<li>${sayBtn(v[0])}<span><b>${esc(v[0])}</b><span class="tr">${esc(v[1])}</span></span></li>`).join('')}</ul></div>`:''}
 <div class="sec"><h2>2. While you ${song?'listen':'watch'}</h2>
  ${w.vocab&&w.vocab.length?`<p><b>Listen for these words.</b> Duyduğun kelimeye dokun:</p><div class="row" style="gap:6px;margin-bottom:10px">${w.vocab.map(v=>`<button class="chip hear" data-hear>${esc(v[0])}</button>`).join('')}</div>`:''}
  ${mcs?`<p><b>Listening questions</b></p>${mcs}`:''}
  ${w.tasks&&w.tasks.length?`<ul class="check" style="margin-top:10px">${w.tasks.map(t=>`<li><label><input type="checkbox"> ${esc(t)}</label></li>`).join('')}</ul>`:''}</div>
 ${song?'':trBlock(w)}${sum}${tr}
 ${song?`<div class="sec" id="lyricsec"><h2>3. Lyrics gap-fill</h2><p class="muted" id="lymsg">Şarkı sözleri yükleniyor…</p><div id="lybox"></div></div>
  <div class="sec qcard"><h2>Karaoke</h2><p class="muted">Videoyu başlat: sözler müzikle birlikte akar (senkron söz bulunursa). Sınıfı gruplara ayırın; her grup bir kıta söylesin, öğretmen 1–5 yıldızla puanlasın.</p><div id="kara" class="kara"><div class="kl muted">▶ Play the video</div></div></div>`:''}
 <div class="sec"><details><summary><b>${song?'Paste lyrics yourself':'Paste a transcript'}</b> <span class="muted">(otomatik boşluk doldurma yapar)</span></summary>${song?'':`<ol class="muted" style="font-size:.9em;margin:8px 0"><li>Videoyu YouTube'da aç (bilgisayarda).</li><li>Açıklamanın altındaki <b>…more</b> → <b>Show transcript</b>.</li><li>Transcript penceresinde zaman damgaları açık kalsın, metni fareyle seç (Ctrl+A çalışmazsa baştan sona sürükle) ve kopyala.</li><li>Buraya yapıştır → <b>Make the gap-fill</b>. Zamanlı metin <b>tıklanabilir, videoyla senkron</b> transcript'e dönüşür. .srt / .vtt altyazı dosyalarının içeriği de olur.</li></ol>`}<textarea id="wtra" rows="6" style="width:100%;margin-top:8px" placeholder="${song?'Şarkı sözlerini buraya yapıştır…':'Videonun metnini (altyazı) buraya yapıştır…'}"></textarea><div class="row" style="gap:6px"><button class="btn sm" id="wtrsave" data-w="${w.id}">Make the gap-fill</button>${CL.teacher?`<button class="btn sm alt" id="wtrclass" data-w="${w.id}">Save for my classes</button>`:''}</div></details></div>
 ${(w.mc||[]).length+(w.vocab||[]).length?`<div class="sec"><h2>${song?'4':'3'}. Check: quiz</h2><a class="btn" href="#q-wq:${w.id}">Start the quiz (${(w.mc||[]).length+(w.vocab||[]).length} questions)</a></div>`:''}
 <div class="sec"><h2>Speak</h2><ul class="ex">${(w.speak&&w.speak.length?w.speak:[song?'Did you like the song? Why or why not?':'Tell your partner what happened in the video.','What new words did you learn?']).map(s=>`<li>${sayBtn(s)}<span>${esc(s)}</span></li>`).join('')}</ul><p><button class="btn sm" id="wspk" data-w="${w.id}">I talked about it (+10 XP)</button></p></div>
 ${w.custom&&(!CL.teacher?w._local:1)?`<p><button class="btn sm alt" id="wdel" data-w="${w.id}">Remove this video</button></p>`:''}`};

function addView(){return `<a class="crumb" href="#watch">‹ Watch & Listen</a><h1>Add a video</h1><p class="muted">Herhangi bir YouTube linkini yapıştır; uygulama izleme, dinleme ve boşluk doldurma etkinliklerini hazırlar.${CL.teacher?' Öğretmen olarak eklediğin videoları tüm sınıfların görür.':' Eklediğin video bu cihazda kayıtlı kalır.'}</p>
 <div class="qcard"><div class="form">
 <label>YouTube link<input id="wa_url" placeholder="https://www.youtube.com/watch?v=..."></label>
 <label>Title<input id="wa_title" placeholder="e.g. Friends: The Thanksgiving game"></label>
 <div class="row" style="gap:10px"><label>Level<select id="wa_lv">${LVS.map(l=>`<option ${l==='B1'?'selected':''}>${l}</option>`).join('')}</select></label><label>Type<select id="wa_ty"><option value="clip">Video</option><option value="song">Song</option></select></label></div>
 <label>Show / film / singer<input id="wa_from" placeholder="e.g. Friends (sitcom) · or · Adele"></label>
 <label>Song title (songs only, for the lyrics)<input id="wa_song" placeholder="e.g. Hello"></label>
 <label>Vocabulary (one per line: word - meaning)<textarea id="wa_voc" rows="4" placeholder="share - paylaşmak"></textarea></label>
 <label>Summary with gaps (optional; put gap words in [brackets])<textarea id="wa_sum" rows="3" placeholder="Joey [never] shares his [food]."></textarea></label>
 <label>Listening questions (optional; one per line: question | right answer | wrong | wrong)<textarea id="wa_q" rows="3" placeholder="Who is hungry? | Joey | Ross | Monica"></textarea></label>
 <label>Transcript or lyrics (optional; for the automatic gap-fill)<textarea id="wa_tr" rows="4"></textarea></label>
 <div class="row"><button class="btn" id="wa_save">Add the video</button><span id="wa_msg" class="muted"></span></div></div></div>`}

function readForm(){const g=id=>(document.getElementById(id)||{}).value||'';const v=ytId(g('wa_url'));if(!v)return 'Geçerli bir YouTube linki yapıştır.';const title=g('wa_title').trim();if(!title)return 'Bir başlık yaz.';
 const voc=g('wa_voc').split('\n').map(l=>l.split(/\s+[-–=:]\s+/)).filter(p=>p.length>=2&&p[0].trim()).map(p=>[p[0].trim(),p.slice(1).join(' - ').trim()]).slice(0,30);
 const mc=g('wa_q').split('\n').map(l=>l.split('|').map(x=>x.trim())).filter(p=>p.length>=3&&p[0]).map(p=>{const o=shuffle(p.slice(1));return [p[0],o,o.indexOf(p[1])]}).slice(0,15);
 const ty=g('wa_ty');return {id:'w-my-'+Date.now().toString(36),type:ty,lv:g('wa_lv'),title,from:g('wa_from').trim()||(ty==='song'?'Song':'Video'),artist:ty==='song'?g('wa_from').trim():'',song:g('wa_song').trim()||title,yt:[v],vocab:voc,mc,sum:g('wa_sum').trim(),tasks:[],speak:[],focus:'Listening',karaoke:ty==='song',_tr:g('wa_tr').trim()}}

/* ---------- events ---------- */
async function afterRender(){const h=(location.hash||'').slice(1);
 if(h==='wadd'){app.innerHTML=addView();return}
 if(!h.startsWith('w-'))return;const w=WT.find(x=>x.id===h);if(!w)return;mount(w);
 if(w.type==='song'){const ly=await getLyrics(w);if((location.hash||'').slice(1)!==w.id)return;const msg=document.getElementById('lymsg'),box=document.getElementById('lybox');if(!msg)return;
  if(!ly.plain){msg.innerHTML='Bu şarkının sözleri otomatik bulunamadı. Aşağıdaki “Paste lyrics yourself” kutusuna sözleri yapıştırırsan boşluk doldurma hazırlanır.';return}
  const g=buildGaps(ly.plain,w.lv);msg.textContent=ly.src==='pasted'?'Yapıştırılan sözlerden hazırlandı.':'Sözler internetten getirildi (lrclib.net / lyrics.ovh). Dinle ve boşlukları doldur.';box.innerHTML=gapBlock('ly',g,'','').replace('<h2></h2>','')}}
const _route=route;route=function(){const h=(location.hash||'').slice(1);if(h==='wadd'){app.innerHTML=addView();document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t==='vocab'));window.scrollTo(0,0);return}clearInterval(KT);_route.apply(this,arguments);afterRender()};
app.addEventListener('click',async e=>{const t=e.target;
 if(t.id==='ytnext'){nextVideo();return}
 if(t.id==='ytown'){const b=document.getElementById('ytownbox');b.hidden=!b.hidden;return}
 if(t.id==='ytownsave'){const v=ytId(document.getElementById('ytownin').value);if(!v){notify('Geçerli bir YouTube linki yapıştır.',1);return}const o=store.get('ytover',{});o[PW.id]=v;store.set('ytover',o);route();return}
 if(t.id==='ytownclr'){const o=store.get('ytover',{});delete o[PW.id];store.set('ytover',o);route();return}
 if(t.dataset.hear!==undefined){t.classList.toggle('on');return}
 if(t.dataset.lqo!==undefined){const q=t.closest('.lq');if(q.dataset.done)return;q.dataset.done=1;const ok=t.dataset.ok==='1';answerSound(ok);t.classList.add(ok?'okb':'nob');if(!ok)q.querySelector('[data-ok="1"]').classList.add('okb');
  const all=[...document.querySelectorAll('.lq')];if(all.every(x=>x.dataset.done)){const n=all.filter(x=>x.querySelector('.okb[data-ok="1"]')&&!x.querySelector('.nob')).length;if(onceToday('wlq',PW.id))addXP(5);notify(`Listening: ${n}/${all.length} (+5 XP)`,1)}return}
 const gb=t.closest('.gapbox');
 if(gb&&t.dataset.gbank!==undefined){const b=gb.querySelector('.wbank');b.hidden=!b.hidden;return}
 if(gb&&t.dataset.wb!==undefined){const inp=gb._last&&gb.contains(gb._last)&&!gb._last.value?gb._last:[...gb.querySelectorAll('.gapw')].find(i=>!i.value);if(inp){inp.value=t.dataset.wb;t.disabled=true;inp.classList.remove('ok','no')}return}
 if(gb&&(t.dataset.gcheck!==undefined||t.dataset.gshow!==undefined)){const ins=[...gb.querySelectorAll('.gapw')];const norm=s=>s.toLowerCase().replace(/[’']/g,"'").trim();let n=0;ins.forEach(i=>{if(t.dataset.gshow!==undefined&&norm(i.value)!==norm(i.dataset.a))i.value=i.dataset.a;const ok=norm(i.value)===norm(i.dataset.a);i.classList.toggle('ok',ok);i.classList.toggle('no',!ok);if(ok)n++});
  if(t.dataset.gcheck!==undefined){const pct=Math.round(100*n/Math.max(1,ins.length));gb.querySelector('.gres').textContent=`${n} / ${ins.length} correct (${pct}%)`;answerSound(pct>=50);const s=scores(),k='w:'+PW.id;if(!(s[k]>=pct)){s[k]=pct;store.set('scores',s)}if(pct>=60&&onceToday('wgap',PW.id+gb.dataset.gid)){addXP(10);setTimeout(playDone,300);notify('Gap-fill done: '+pct+'% (+10 XP)',1)}}return}
 if(t.id==='wtrsave'||t.id==='wtrclass'){const v=document.getElementById('wtra').value.trim();if(!v){notify('Önce metni yapıştır.',1);return}const id=t.dataset.w;if(t.id==='wtrclass'&&CL.saveTrans){try{await CL.saveTrans(id,v);notify('Saved for your classes',1)}catch(err){notify('Could not save: '+err.message,1)}}else{const o=store.get('wtrans',{});o[id]=v;store.set('wtrans',o)}delete LY[id];route();return}
 if(t.id==='wdel'){const id=t.dataset.w;if(myItems().some(x=>x.id===id))store.set('myWatch',myItems().filter(x=>x.id!==id));else if(CL.save){CL.items=CL.items.filter(x=>x.id!==id);await CL.save(CL.items)}syncCustom();location.hash='#watch';return}
 if(t.id==='wa_save'){const r=readForm(),m=document.getElementById('wa_msg');if(typeof r==='string'){m.textContent=r;return}const tr=r._tr;delete r._tr;
  if(CL.teacher&&CL.save){try{CL.items=CL.items.concat([r]);await CL.save(CL.items);if(tr&&CL.saveTrans)await CL.saveTrans(r.id,tr)}catch(err){m.textContent='Could not save: '+err.message;return}}else{r._local=1;store.set('myWatch',myItems().concat([r]));if(tr){const o=store.get('wtrans',{});o[r.id]=tr;store.set('wtrans',o)}}
  syncCustom();notify('Video added: '+r.title,1);location.hash='#'+r.id;return}});
app.addEventListener('focusin',e=>{const i=e.target.closest&&e.target.closest('.gapw');if(i){const gb=i.closest('.gapbox');if(gb)gb._last=i}});
})();

document.addEventListener('change',e=>{if(e.target.id==='wfsh'){WF.show=e.target.value;route()}});
/* WATCHX END */
/* LINGX START */
/* Sounds, Pronunciation & Linguistics: IPA chart (45 sounds), sound pages, microphone pronunciation lab
   with % scores and mistake tips, IPA quizzes. Injected into the main app block after WATCHX. */
(function(){
const SNDS=PH.sounds||[],DICT=PH.words||[];
const SYM=['tʃ','dʒ','eɪ','aɪ','ɔɪ','aʊ','əʊ','ɪə','eə','ʊə','iː','ɑː','ɔː','uː','ɜː'];
const toks=ipa=>{const s=String(ipa).replace(/[\/ˈˌ]/g,'');const out=[];let i=0;while(i<s.length){const two=s.slice(i,i+2);if(SYM.includes(two)){out.push(two);i+=2}else{if(s[i]!=='ː')out.push(s[i]);i++}}return out};
const hasS=(ipa,sym)=>toks(ipa).includes(sym);
const snd=n=>SNDS.find(x=>x.n===+n);
const KIND=(()=>{const n=k=>(PH.sounds||[]).filter(x=>x.k===k).length;const L=window.SPKLANG||'en';return L==='it'?{c:`Consonanti (${n('c')})`,v:`Vocali (${n('v')})`,d:`Suoni speciali: gl, gn, sc, doppie (${n('d')})`}:L==='de'?{c:`Konsonanten (${n('c')})`,v:`Vokale & Umlaute (${n('v')})`,d:`Diphthonge: ei, au, eu (${n('d')})`}:L==='es'?{c:`Consonantes (${n('c')})`,v:`Vocales (${n('v')})`,d:`Sonidos especiales: ñ, rr, j, z (${n('d')})`}:L==='tr'?{c:`Consonants (${n('c')})`,v:`Vowels: a, e, ı, i, o, ö, u, ü (${n('v')})`,d:`Special: ğ (${n('d')})`}:{c:`Consonants (${n('c')})`,v:`Vowels (${n('v')})`,d:`Diphthongs (${n('d')})`}})();

/* ---------- speech recognition & scoring ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition||window.SPKMOBILESPEECH?.available();
const normT=t=>String(t).toLowerCase().replace(/[’']/g,"'").replace(/[^\p{L}' ]/gu,' ').replace(/\s+/g,' ').trim();
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=Array.from({length:n+1},(_,j)=>j);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
function sim(target,heard){const t=normT(target),h=normT(heard);if(!t||!h)return 0;if(t===h)return 1;
 const tw=t.split(' '),hw=h.split(' ');if(tw.length===1){return Math.max(0,1-lev(t,h.replace(/ /g,''))/Math.max(t.length,h.length))}
 let hit=0;const used=new Set();tw.forEach(w=>{let best=0,bj=-1;hw.forEach((x,j)=>{if(used.has(j))return;const s=1-lev(w,x)/Math.max(w.length,x.length);if(s>best){best=s;bj=j}});if(bj>=0&&best>0.5){used.add(bj);hit+=best}});return hit/tw.length}
function listenOnce(){return SPKSPEECHINPUT.listen(SR,TTS_MAP[window.SPKLANG||'en']||'en-GB',window.SPKMOBILESPEECH);}
const RULES=[[/th/,/\b[^ ]*(t|s|d|z|f)/,'θ','ð'],[/^w|\sw/,/^v|\sv/,'w'],[/^v|\sv/,/^w|\sw|^b|\sb/,'v'],[/ng\b/,/n\b/,'ŋ'],[/^h|\sh/,/^[aeiou]|\s[aeiou]/,'h']];
function tipsFor(target,heard,focus){const out=[];const t=normT(target),h=normT(heard);
 if(focus&&focus.pairs.some(p=>p.some(w=>normT(w)===h)&&normT(target)!==h))out.push(`“${heard}” duyduk. /${focus.s}/ sesine odaklan: ${focus.how.join(' ')}`);
 const ti=DICT.find(x=>normT(x[0])===t);
 if(!out.length&&/th/.test(t)&&!/th/.test(h)){const s=ti&&hasS(ti[1],'ð')?snd(19):snd(18);out.push(`“th” sesi kayboldu. /${s.s}/: ${s.how.join(' ')} ${s.tip}`)}
 if(/(^| )w/.test(t)&&/(^| )v/.test(h))out.push(`/w/ yerine /v/ söyledin. ${snd(17).how.join(' ')} ${snd(17).tip}`);
 if(/(^| )v/.test(t)&&/(^| )w/.test(h))out.push(`/v/ yerine /w/ söyledin. ${snd(8).how.join(' ')}`);
 if(/ng( |$)/.test(t)&&/n( |$)/.test(h)&&!/ng( |$)/.test(h))out.push(`Sondaki /ŋ/ eksik: ${snd(24).how.join(' ')} ${snd(24).tip}`);
 if(/ed( |$)/.test(t)&&/ed( |$)/.test(h)===false&&h)out.push('-ed sonunu net söyle: /t/, /d/ veya /ɪd/ (Pronunciation skills → -ed endings).');
 if(!out.length&&focus&&h&&t!==h)out.push(`Hedef: /${focus.s}/. ${focus.how.join(' ')} ${focus.tip}`);
 if(!out.length&&h&&t!==h)out.push('Kelimeyi önce dinle (🔊), yavaşça hecele, sonra normal hızda tekrar söyle.');
 return out}
function diffHTML(target,heard){const a=target,b=normT(heard);if(!b)return esc(a);const tw=a.split(/\s+/),hw=b.split(' ');
 return tw.map(w=>{const nw=normT(w);const best=Math.max(0,...hw.map(x=>1-lev(nw,x)/Math.max(nw.length,x.length||1)));return `<span class="${best>=0.99?'okw':best>=0.6?'midw':'badw'}">${esc(w)}</span>`}).join(' ')}
async function score(target,focus){const alts=await listenOnce();if(!alts.length)return {pct:0,heard:'',tips:['Ses algılanmadı. Mikrofona daha yakın ve net konuş.']};
 let best=alts[0],bs=-1;alts.forEach(a=>{const s=sim(target,a.t);if(s>bs){bs=s;best=a}});
 let pct;if(normT(best.t)===normT(target))pct=Math.round(88+12*(best.c||0.8));else pct=Math.round(bs*80);
 pct=Math.max(0,Math.min(100,pct));return {pct,heard:best.t,tips:pct>=90?[]:tipsFor(target,best.t,focus)}}
window.SPKPRON={score,listen:listenOnce,supported:()=>!!SR};
const PST={};// per-row results this session
function micRow(text,focus,key,ipa){return `<li class="mic-row" data-mt="${esc(text)}" data-mk="${esc(key)}" ${focus?`data-mf="${focus.n}"`:''}>${sayBtn(text)}<span class="mic-txt"><b>${esc(text)}</b>${ipa?` <span class="muted">${esc(ipa)}</span>`:''}<span class="mic-res">${PST[key]!=null?resHTML(PST[key]):''}</span></span><button class="btn sm mic-btn" data-mic aria-label="Say it">🎤 Say it</button><button class="btn sm alt" data-skip-mic>Atla</button></li>`}
function resHTML(r){if(!r)return '';const c=r.pct>=85?'ok':r.pct>=60?'mid':'bad';return `<span class="pct ${c}">${r.heard?SPKSPEECH.rating(r.pct)+' / 5':'Puan yok'} · ${r.pct}%</span>${r.heard?` <span class="muted">Heard: “${esc(r.heard)}”</span> <span>${r.diff||''}</span>`:''}${SPKSPEECH.feedback(r.phones)}${r.tips&&r.tips.length?`<span class="mtip">${r.tips.map(esc).join('<br>')}</span>`:''}`}
const noSR=`<div class="qcard sec"><b>Mikrofonla puanlama</b> Chrome, Edge veya Safari (iPhone/iPad) gerektirir. Bu tarayıcıda “Record” ile kendini kaydedip modelle karşılaştırabilirsin.</div>`;
let REC=null;
async function recordToggle(b){if(REC){REC.stop();return}try{const st=await navigator.mediaDevices.getUserMedia({audio:true});const ch=[];REC=new MediaRecorder(st);REC.ondataavailable=e=>ch.push(e.data);REC.onstop=()=>{st.getTracks().forEach(t=>t.stop());const a=new Audio(URL.createObjectURL(new Blob(ch)));a.play();REC=null;b.textContent='⏺ Record'};REC.start();b.textContent='⏹ Stop & play'}catch(e){notify('Mikrofon izni gerekli.',1)}}

/* ---------- views ---------- */
function soundsHub(){const s=scores();
 return `<a class="crumb" href="#learn">‹ Learn</a><h1>Sounds, Pronunciation & Linguistics</h1><p class="muted">İngilizcenin 45 sesi (Ozan hocanın IPA tablosu), her sesin nasıl üretildiği, mikrofonla telaffuz puanı, IPA etkinlikleri ve dilbilim dersleri.</p>
 <div class="row sec" style="gap:8px"><a class="btn" style="background:#b03a2e;color:#fff" href="#diction">🎙️ Diction / Diksiyon</a><a class="btn" href="#lab">🎤 Pronunciation Lab</a><a class="btn alt" href="#q-ipa">Find the correct IPA</a><a class="btn alt" href="#q-ipa2">Which word is this IPA?</a><a class="btn alt" href="#q-ipa3">Which sound is in the word?</a></div>
 <div class="sec"><h2>Lessons</h2><div class="grid">${LU.filter(u=>!u.lit&&!u.exam).map(u=>`<a class="card unit" style="--c:${u.color}" href="#u-${u.id}"><span class="n">${esc(u.n)}</span><h3>${esc(u.title)}</h3><p>${esc(u.tr)} · ${u.topics.length} konu ${lvB(lvRange(u.topics.map(t=>t.lv)))}</p><div class="bar"><i style="width:${unitPct(u)}%"></i></div></a>`).join('')}</div></div>
 ${['c','v','d'].map(k=>`<div class="sec"><h2>${KIND[k]}</h2><div class="ipagrid">${SNDS.filter(x=>x.k===k).map(x=>`<a class="ipat ${k}" href="#snd-${x.n}"><span class="sym">/${esc(x.s)}/</span><span class="w">${esc(x.ex)}</span><span class="t">${esc(x.tr)}</span>${s['ph:'+x.n]!=null?`<span class="pp">${s['ph:'+x.n]}%</span>`:''}</a>`).join('')}</div></div>`).join('')}
 <p class="muted">Kaynak: Phonetic Symbols tablosu (Erol Kutlusoy) ve PHONETICS yazım tablosu. Transkripsiyonlar İngiliz İngilizcesi (RP).</p>`}
function soundView(n){const x=snd(n);if(!x)return soundsHub();const i=SNDS.indexOf(x),pv=SNDS[i-1],nx=SNDS[i+1];const dw=DICT.filter(d=>hasS(d[1],x.s)).slice(0,6);
 const words=[[x.ex,x.tr],...x.also.filter(w=>w!==x.ex).slice(0,5).map(w=>[w,(DICT.find(d=>d[0]===w)||[])[1]||'']),...dw.filter(d=>d[0]!==x.ex&&!x.also.includes(d[0])).map(d=>[d[0],d[1]])].slice(0,10);
 return `<a class="crumb" href="#sounds">‹ Sounds</a><div class="row" style="align-items:center;gap:16px"><div class="bigsym">/${esc(x.s)}/</div><div><h1 style="margin:0">${esc(x.ex)} ${sayBtn(x.ex)}</h1><p class="muted" style="margin:4px 0">${esc(x.tr)} · ${esc(x.d)}</p></div></div>
 <div class="sec qcard"><h2>How to make /${esc(x.s)}/</h2><ol class="rules">${x.how.map(h=>`<li>${esc(h)}</li>`).join('')}</ol><p><b>Türkçe ipucu:</b> ${esc(x.tip)}</p><p><b>Spelling:</b> ${esc(x.sp)}</p></div>
 ${SR?'':noSR}
 <div class="sec"><h2>Say the words 🎤</h2><p class="muted">🔊 dinle, sonra 🎤 ile söyle. Her deneme yüzde puan alır; yanlışsa nasıl düzelteceğini gösteririz.</p><ul class="ex micl">${words.map(w=>micRow(w[0],x,'w'+x.n+':'+w[0],w[1])).join('')}</ul></div>
 ${x.pairs.length?`<div class="sec"><h2>Minimal pairs</h2><ul class="ex micl">${x.pairs.map(p=>`<li><span>${p.map(w=>`${sayBtn(w)} <b>${esc(w)}</b>`).join(' &nbsp;vs&nbsp; ')}</span></li>`).join('')}</ul><ul class="ex micl">${x.pairs.map(p=>micRow(p[0],x,'p'+x.n+':'+p[0])).join('')}</ul></div>`:''}
 ${x.sent.length?`<div class="sec"><h2>Sentences</h2><ul class="ex micl">${x.sent.map(t=>micRow(t,x,'s'+x.n+':'+t)).join('')}</ul></div>`:''}
 <div class="sec row" style="gap:8px"><span class="muted" id="phavg">${avgTxt(x.n)}</span>${SR?'':`<button class="btn alt" data-rec>⏺ Record</button>`}<a class="btn" href="#q-snd:${x.n}">Quiz: /${esc(x.s)}/</a>${pv?`<a class="btn alt" href="#snd-${pv.n}">‹ /${esc(pv.s)}/</a>`:''}${nx?`<a class="btn alt" href="#snd-${nx.n}">/${esc(nx.s)}/ ›</a>`:''}</div>`}
function avgTxt(n){const v=scores()['ph:'+n];return v!=null?`Best average for this sound: ${v}%`:''}
let LAB=null;
function labView(){if(!LAB)LAB=shuffle(DICT.slice()).slice(0,10);const done=LAB.filter(w=>PST['lab:'+w[0]]),avg=done.length?Math.round(done.reduce((a,w)=>a+PST['lab:'+w[0]].pct,0)/done.length):null;
 return `<a class="crumb" href="#sounds">‹ Sounds</a><h1>🎤 Pronunciation Lab</h1><p class="muted">10 kelime: dinle, söyle, yüzdeni gör. Hatalarında hangi sese odaklanman gerektiğini söyleriz.</p>${SR?'':noSR}
 <ul class="ex micl">${LAB.map(w=>micRow(w[0],null,'lab:'+w[0],w[1])).join('')}</ul>
 <div class="qcard sec"><b>Score:</b> ${avg!=null?`${avg}% (${done.length}/10 words)`:'—'}</div><div class="row" style="gap:8px">${SR?'':`<button class="btn alt" data-rec>⏺ Record</button>`}<button class="btn" data-labnew>New 10 words</button><a class="btn alt" href="#sounds">All sounds</a></div>`}

/* ---------- quizzes ---------- */
const SWAP={'iː':['ɪ'],'ɪ':['iː','e'],'æ':['e','ʌ'],'e':['æ','ɪ'],'ʌ':['æ','ɒ'],'ɒ':['əʊ','ʌ'],'əʊ':['ɒ','ɔː'],'ɔː':['əʊ','ɒ'],'uː':['ʊ'],'ʊ':['uː','ʌ'],'ɜː':['e','ɑː'],'ɑː':['æ','ʌ'],'ə':['e','æ'],'eɪ':['e','aɪ'],'aɪ':['eɪ','ɪ'],'aʊ':['əʊ'],'ɔɪ':['əʊ'],'ɪə':['iː'],'eə':['ɪə'],'θ':['t','s'],'ð':['d','z'],'w':['v'],'v':['w'],'ŋ':['n','ŋɡ'],'ʃ':['s','tʃ'],'tʃ':['ʃ'],'dʒ':['ʒ','j'],'ʒ':['dʒ'],'s':['z'],'z':['s'],'j':['dʒ'],'h':['']};
function mutate(ipa){const body=ipa.replace(/\//g,'');const parts=[];let i=0;while(i<body.length){const two=body.slice(i,i+2);if(SYM.includes(two)){parts.push(two);i+=2}else{parts.push(body[i]);i++}}
 const idx=shuffle(parts.map((p,k)=>k).filter(k=>SWAP[parts[k]]));if(!idx.length)return null;const k=idx[0];const opts=SWAP[parts[k]];const np=parts.slice();np[k]=opts[Math.floor(Math.random()*opts.length)];return '/'+np.join('')+'/'}
function ipaQ(){return shuffle(DICT.slice()).slice(0,12).map(([w,ipa])=>{const d=new Set();for(let t=0;t<20&&d.size<3;t++){const m=mutate(ipa);if(m&&m!==ipa)d.add(m)}
 if(d.size<2)return null;const o=shuffle([ipa,...d]);return ['mc',`Find the correct IPA for “${w}” [[say:${w}]]`,o,o.indexOf(ipa),`${w} = ${ipa}`]}).filter(Boolean).slice(0,10)}
function ipa2Q(){return shuffle(DICT.slice()).slice(0,10).map(([w,ipa])=>{const others=shuffle(DICT.filter(x=>x[0]!==w&&(x[0][0]===w[0]||Math.random()<.2))).slice(0,3).map(x=>x[0]);const o=shuffle([w,...others]);return ['mc',`Which word is ${ipa}?`,o,o.indexOf(w),`${ipa} = ${w}`]})}
function ipa3Q(){const out=[];shuffle(DICT.slice()).forEach(([w,ipa])=>{if(out.length>=10)return;const ts=shuffle([...new Set(toks(ipa))].filter(t=>SNDS.some(x=>x.s===t)&&!['p','b','t','d','k','m','n','l','s','r','ɡ','f'].includes(t)));if(!ts.length)return;const t=ts[0];const wrong=shuffle(SNDS.filter(x=>x.s!==t&&!toks(ipa).includes(x.s)&&x.k===(SNDS.find(y=>y.s===t)||{}).k)).slice(0,2).map(x=>'/'+x.s+'/');const o=shuffle(['/'+t+'/',...wrong]);out.push(['mc',`Which sound is in “${w}”? [[say:${w}]]`,o,o.indexOf('/'+t+'/'),`${w} ${ipa}`])});return out}
function sndQ(n){const x=snd(n);if(!x)return [];const out=[];const yes=DICT.filter(d=>hasS(d[1],x.s)),no=DICT.filter(d=>!hasS(d[1],x.s));
 shuffle(yes).slice(0,4).forEach(([w,ipa])=>{const o=shuffle([w,...shuffle(no).slice(0,2).map(d=>d[0])]);out.push(['mc',`Which word has the sound /${x.s}/?`,o,o.indexOf(w),`${w} ${ipa}`])});
 x.pairs.slice(0,3).forEach(p=>{const k=Math.random()<.5?0:1,o=p.slice();out.push(['mc',`Listen: [[say:${p[k]}]] Which word did you hear?`,o,k,`${p[k]}`])});
 const other=shuffle(SNDS.filter(y=>y.k===x.k&&y.n!==x.n&&y.how.join()!==x.how.join())).slice(0,2);const o=shuffle([x.how.join(' '),...other.map(y=>y.how.join(' '))]);out.push(['mc',`How do you make /${x.s}/?`,o,o.indexOf(x.how.join(' ')),x.tip]);
 return shuffle(out)}
const _sq=startQuiz;startQuiz=function(key){let pool=null,title='';
 if(key==='ipa'){pool=ipaQ();title='Find the correct IPA'}else if(key==='ipa2'){pool=ipa2Q();title='Which word is this IPA?'}else if(key==='ipa3'){pool=ipa3Q();title='Which sound is in the word?'}
 else if(key.startsWith('snd:')){const x=snd(key.slice(4));if(!x)return soundsHub();pool=sndQ(x.n);title='Sound /'+x.s+'/ ('+x.ex+')'}
 if(!pool)return _sq(key);pool=applyMode(pool.map(q=>({q,tid:key.startsWith('snd:')?'phq:'+key.slice(4):key})));Q={key,title,pool,i:0,res:[],answered:false};return quizView()};

/* ---------- routing & events ---------- */
const _rt=route;route=function(){const h=(location.hash||'').slice(1);let html=null;
 if(h==='sounds')html=soundsHub();else if(h.startsWith('snd-'))html=soundView(h.slice(4));else if(h==='lab')html=labView();
 if(html===null)return _rt.apply(this,arguments);app.innerHTML=html;if(h.startsWith('litcat/'))SPKLITCAT.mount(h.slice(7));if(h==='dictionary')SPKLIBUI.results();document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t==='learn'));window.scrollTo(0,0);bind();pill()};
function saveAvg(n){const keys=Object.keys(PST).filter(k=>new RegExp('^[wps]'+n+':').test(k));if(!keys.length)return;const avg=Math.round(keys.reduce((a,k)=>a+PST[k].pct,0)/keys.length);const s=scores();if(!(s['ph:'+n]>=avg)){s['ph:'+n]=avg;store.set('scores',s)}const el=document.getElementById('phavg');if(el)el.textContent=`This session: ${avg}% · ${avgTxt(n)}`}
app.addEventListener('click',async e=>{const b=e.target.closest('[data-mic],[data-rec],[data-labnew]');if(!b)return;
 if(b.dataset.labnew!==undefined){LAB=null;route();return}
 if(b.dataset.rec!==undefined){recordToggle(b);return}
 const row=b.closest('.mic-row');if(!row)return;if(!SR){notify('Mikrofonla puanlama için Chrome, Edge veya Safari kullan.',1);return}
 const text=row.dataset.mt,key=row.dataset.mk,focus=row.dataset.mf?snd(row.dataset.mf):null;b.disabled=true;b.textContent='● Listening…';row.classList.add('listening');
 try{const r=await score(text,focus);r.diff=diffHTML(text,r.heard);r.phones=r.heard?await SPKSPEECH.compare(text,r.heard,DICT,window.SPKLANG||'en'):[];PST[key]=r;row.querySelector('.mic-res').innerHTML=resHTML(r);answerSound(r.pct>=70);
  if(r.pct>=85&&onceToday('mic',key))addXP(2);if(focus)saveAvg(focus.n);if(key.startsWith('lab:')){const done=Object.keys(PST).filter(k=>k.startsWith('lab:')).length;if(done>=10&&onceToday('lab','all')){addXP(10);setTimeout(playDone,300)}}}
 catch(err){row.querySelector('.mic-res').innerHTML=`<span class="mtip">${err==='not-allowed'?'Mikrofon izni verilmedi. Tarayıcı ayarlarından izin ver.':'Dinleme başlatılamadı ('+esc(String(err))+'). Tekrar dene.'}</span>`}
 b.disabled=false;b.textContent='🎤 Say it';row.classList.remove('listening')});
})();
/* LINGX END */
/* FUNX START */
/* Fun & culture: speaking modes (by level, Chaos, Fun, Trivia talk), English facts, Turkish<->English
   expressions & idioms, Literature hub. Injected into the main app block after LINGX. */
(function(){
const FN=SPK.fun||{funny:[],twists:[],trivia:[],facts:[]},ID=SPK.idioms||[];
const pick=a=>a[Math.floor(Math.random()*a.length)];
const lvOK=(l,max)=>max==='all'||LVS.indexOf(l)<=LVS.indexOf(max);
const lvSel=(id,val,label)=>`<label for="${id}"><b>${label||'Level'}</b></label><select id="${id}"><option value="all">All levels</option>${LVS.map(l=>`<option value="${l}" ${val===l?'selected':''}>${l}</option>`).join('')}</select>`;
const funCat=q=>SPKEXP.funType(q);
const FCAT={all:'All',wyr:'Would you rather…',whatif:'What if…',chal:'Challenges & role-play',silly:'Silly questions'};
const MODES=[['speak','🎡 Wheel'],['chaos','🌀 Chaos mode'],['funq','😂 Fun mode'],['trivia','🧠 Trivia talk'],...(window.SPKLANG==='en'&&window.SPKSHADOW?[['shadowing','🗣️ Shadowing']]:[])];window.SPKMODES=MODES;
const modeBar=window.SPKMODEBAR=cur=>`<div class="row modebar" style="margin-bottom:12px">${MODES.map(([h,l])=>`<a class="btn sm ${cur===h?'':'alt'}" href="#${h}">${l}</a>`).join('')}</div>`;
const timerRow=(secs,extra)=>`<div class="row"><span class="timer" id="tm">${secs}</span><button class="btn sm" data-fx="timer" data-s="${secs}">Start timer</button>${extra||''}</div>`;

/* ---------- speaking wheel: spin by unit or by level ---------- */
SP.by=SP.by||'unit';
const _sv=speakView;speakView=function(uid){let h=_sv(uid);
 const by=`<label for="spby"><b>Spin by</b></label><select id="spby"><option value="unit" ${SP.by==='unit'?'selected':''}>Unit / topic</option><option value="lv" ${SP.by==='lv'?'selected':''}>Level (Pre-A1 → C2)</option></select>`;
 h=h.replace('<label for="spu">',by+'<label for="spu">');
 if(SP.by==='lv'){const pool=spPool();const lv=LVS.filter(l=>pool.some(x=>x.lv===l));if(lv.length>1){SP.segs=lv.map(l=>({l,f:x=>x.lv===l}));h=h.replace(/<div class="wheelbox">[\s\S]*?<\/button><\/div>/,wheelSvg(lv))}}
 return modeBar('speak')+h.replace('Çarkı çevir,','Çarkı ünitelere ya da seviyelere göre çevir,')};

/* ---------- Chaos mode ---------- */
let CH={lv:'all',cur:null,n:0};
function chaosPool(){const L=CH.lv;const out=[];
 FN.funny.forEach(([lv,q,b])=>lvOK(lv,L)&&out.push({q,b,src:'Fun',lv}));
 S.forEach(x=>lvOK(x.lv,L)&&out.push({q:x.q,src:'Speaking',lv:x.lv}));
 FN.trivia.forEach(t=>lvOK(t[1],L)&&out.push({q:t[5],src:'Trivia talk',lv:t[1]}));
 ID.forEach(x=>lvOK(x[1],L)&&out.push({q:`Tell a short story that ends with: “${x[3].split(' / ')[0]}”`,src:'Idiom',lv:x[1]}));
 const left=elim.free(out,x=>x.b||x.q);return left.length?left:out}
function chaosNew(){const p=chaosPool();CH.cur={...pick(p),tw:pick(FN.twists),secs:pick([20,30,45,60])};CH.n++;playPracticePrompt('chaos')}
function chaosView(){if(!CH.cur)chaosNew();const c=CH.cur;
 return `${modeBar('chaos')}<h1>🌀 Chaos mode</h1><p class="muted">Her şey rastgele: soru, kural ve süre! Eğlenceli sorular, seviye soruları, trivia ve deyimler karışık gelir. Sınıfta projeksiyonda oynayın: herkes sırayla cevaplar.</p>
 <div class="row" style="margin-bottom:12px">${lvSel('chlv',CH.lv,'Max level')}<button class="btn sm alt" id="bigb">Big screen</button></div>
 <div class="prompt chaos"><span class="chip" style="background:#7b2d8e;color:#fff">Round ${CH.n} · ${esc(c.src)}</span> ${lvB(c.lv)}
 <div class="big">${esc(c.q)}</div><p class="twist">⚡ <b>Twist:</b> ${esc(c.tw)}</p>
 ${timerRow(c.secs,sayBtn(c.q))}
 <div class="row" style="margin-top:10px"><button class="btn" data-fx="chnext">⚡ Next chaos</button><button class="btn sm alt" data-fx="chtw">New twist</button><button class="btn sm" data-fx="done" data-k="chaos">I answered (+5 XP)</button></div>${elim.box(c.b||c.q,()=>document.querySelector('[data-fx=chnext]')?.click())}</div>`}

/* ---------- Fun mode ---------- */
let FQ={lv:'all',cat:'all',i:null};
const funPool=()=>FN.funny.map((x,i)=>({i,lv:x[0],q:x[1],c:funCat(x[1])})).filter(x=>lvOK(x.lv,FQ.lv)&&SPKMULTISOURCES.includes(FQ.cat,x.c)),fKey=x=>FN.funny[x.i][2]||x.q,funFree=()=>elim.free(funPool(),fKey);
function funView(){const raw=funPool(),p=elim.free(raw,fKey);if(FQ.i==null||!p.some(x=>x.i===FQ.i)){FQ.i=p.length?pick(p).i:null;if(FQ.i!=null)playPracticePrompt('fun');}const x=FQ.i!=null?FN.funny[FQ.i]:null;
 return `${modeBar('funq')}<h1>😂 Fun mode</h1><p class="muted">Komik ve hayal gücü isteyen sorular: "Would you rather…", "What if…", rol yapma görevleri. En az 3 cümle ve bir sebep (because) ile cevapla.</p>
 <div class="row" style="margin-bottom:12px">${lvSel('fqlv',FQ.lv,'Max level')}<label for="fqcat"><b>Type</b></label><select id="fqcat">${Object.entries(FCAT).map(([k,l])=>`<option value="${k}" ${FQ.cat===k?'selected':''}>${l}</option>`).join('')}</select><span class="muted">${p.length} questions</span></div>
 ${x?`<div class="prompt funcard"><span class="chip">${esc(FCAT[funCat(x[1])])}</span> ${lvB(x[0])}<div class="big">${esc(x[1])}</div>${timerRow(60,sayBtn(x[1]))}
 ${SPKSPEECH.widget(x[1])}
 <div class="row" style="margin-top:10px"><button class="btn" data-fx="funnext">Next question 🎲</button><button class="btn sm" data-fx="done" data-k="fun">I answered (+5 XP)</button></div>${elim.box(x[2]||x[1],()=>document.querySelector('[data-fx=funnext]')?.click())}</div>${elim.status(raw,fKey)}`:raw.length?elim.finished(raw,fKey):'<p>No questions for this choice.</p>'}
 <div class="sec"><a class="btn alt" href="#trivia">🧠 Trivia talk</a> <a class="btn alt" href="#chaos">🌀 Chaos mode</a></div>`}

/* ---------- Trivia talk ---------- */
let TV={cat:'all',lv:'all',i:null,ans:null};
const tvPool=()=>{const group=triviaBank.groups.find(g=>g.id===TV.cat);return (group?group.indexes:[]).map(i=>({t:FN.trivia[i],i})).filter(x=>lvOK(x.t[1],TV.lv));};
function triviaView(){
 const id=location.hash.startsWith('#trivia-')?location.hash.slice(8):null;
 const group=triviaBank.groups.find(g=>g.id===id);
 if(!group)return modeBar('trivia')+'<h1>🧠 Trivia</h1><p class="muted">Choose Common Trivia or a separate topic.</p><div class="grid">'+
  triviaBank.groups.map(g=>'<a class="card unit" href="#trivia-'+g.id+'"><h2>'+esc(g.title)+'</h2><p>'+g.indexes.length+' questions</p></a>').join('')+'</div>';
 if(TV.cat!==group.id){TV.cat=group.id;TV.i=null;TV.ans=null;TV.opts=null;}
 const raw=tvPool(),tKey=x=>x.t[2],p=elim.free(raw,tKey);if(TV.i==null||!(p.some(x=>x.i===TV.i)||TV.ans!=null&&raw.some(x=>x.i===TV.i))){TV.i=p.length?pick(p).i:null;TV.ans=null;TV.opts=null;if(TV.i!=null)playPracticePrompt('trivia:'+group.id);}
 const t=TV.i!=null?FN.trivia[TV.i]:null;if(t&&!TV.opts)TV.opts=shuffle([t[3],...t[4]]);
 return modeBar('trivia')+'<a class="crumb" href="#trivia">‹ Trivia categories</a><h1>'+esc(group.title)+'</h1>'+
 '<div class="row sec">'+lvSel('tvlv',TV.lv,'Max level')+' <a class="btn sm alt" href="#q-trivia:'+group.id+'">Trivia quiz (10)</a></div>'+
 (t?'<div class="prompt">'+lvB(t[1])+'<div class="big">'+esc(t[2])+'</div><div class="opts">'+TV.opts.map((o,k)=>
 '<button class="opt '+(TV.ans!=null?(o===t[3]?'ok':k===TV.ans?'no':''):'')+'" data-fx="tvans" data-k="'+k+'" '+(TV.ans!=null?'disabled':'')+'>'+esc(o)+'</button>').join('')+'</div>'+
 (TV.ans!=null?'<div class="qcard sec"><b>'+ (TV.opts[TV.ans]===t[3]?'Correct!':'The answer is:')+' '+esc(t[3])+'</b><h3>Talk more</h3><p>'+esc(t[5]||'Explain your answer to a partner.')+'</p>'+timerRow(60,'')+'</div>':'')+
 '<div class="row sec"><button class="btn" data-fx="tvnext">Next question</button>'+(TV.ans!=null?'<button class="btn sm" data-fx="done" data-k="trivia">I talked about it (+5 XP)</button>':'')+'</div>'+elim.box(t[2],()=>document.querySelector('[data-fx=tvnext]')?.click())+'</div>'+elim.status(raw,tKey):raw.length?elim.finished(raw,tKey):'<p>No questions for this level.</p>');
}

/* ---------- English facts ---------- */
function factsView(){return `<a class="crumb" href="#learn">‹ Learn</a><h1>💡 Amazing facts about English</h1><p class="muted">İngilizce hakkında ilginç bilgiler. Oku, dinle, sonra quiz ile kendini dene.</p>
 <div class="row sec"><a class="btn" href="#q-facts">Quiz: 10 random facts</a><a class="btn alt" href="#q-facts-all">Quiz: all ${FN.facts.length} facts</a></div>
 <ol class="facts">${FN.facts.map(f=>`<li>${sayBtn(f[0])}<span>${esc(f[0])}</span></li>`).join('')}</ol>`}

/* ---------- Idioms & expressions ---------- */
const ITY={all:'All',g:'Everyday expressions (günlük ifadeler)',d:'Idioms (deyimler)',a:'Proverbs (atasözleri)'};
let IDF={t:'all'};
function idiomsView(){const L=ID.filter(x=>IDF.t==='all'||x[0]===IDF.t);const t=IDF.t;
 return `<a class="crumb" href="#learn">‹ Learn</a><h1>🇹🇷↔🇬🇧 Idioms & everyday expressions</h1><p class="muted">"Kolay gelsin", "Başınız sağ olsun", "Boş yapma"… İngilizcede ne denir? Kelimesi kelimesine çeviri (literal) çoğu zaman komik olur, doğal karşılığını öğren!</p>
 <div class="row">${Object.entries(ITY).map(([k,l])=>`<button class="btn sm ${t===k?'':'alt'}" data-fx="idt" data-t="${k}">${l} (${k==='all'?ID.length:ID.filter(x=>x[0]===k).length})</button>`).join('')}</div>
 <div class="sec qcard"><h2 style="margin-top:0">🎮 Games</h2><div class="row">
 <a class="btn" href="#q-idm-${t}-tr">Turkish → English</a><a class="btn" href="#q-idm-${t}-en">English → Turkish</a><a class="btn alt" href="#q-idm-${t}-lit">😂 Literal translation game</a><a class="btn alt" href="#q-idm-${t}-sit">What do you say?</a><a class="btn alt" href="#q-idm-${t}-gap">Complete the expression</a></div></div>
 <div class="idgrid">${L.map(x=>`<div class="card idc"><span class="chip">${x[0]==='g'?'Günlük':x[0]==='d'?'Deyim':'Atasözü'}</span> ${lvB(x[1])}<h3>${esc(x[2])}</h3><p class="en">${sayBtn(x[3].split(' / ')[0])}<b>${esc(x[3])}</b></p><p class="lit">Literal: <i>${esc(x[4])}</i> 😅</p><p class="muted">${esc(x[5])}</p><p class="exm">${sayBtn(x[6])}${esc(x[6])}</p></div>`).join('')}</div>`}
function idmQ(t,mode){const L=ID.filter(x=>t==='all'||x[0]===t);const out=[];
 L.forEach(x=>{const others=shuffle(L.filter(y=>y!==x&&y[0]===x[0])).slice(0,2);if(others.length<2)return;const en=s=>s[3].split(' / ')[0];
  if(mode==='tr'){const o=shuffle([en(x),...others.map(en)]);out.push(['mc',`What is the English for “${x[2]}”?`,o,o.indexOf(en(x)),`${x[2]} = ${x[3]}. ${x[5]}`])}
  else if(mode==='en'){const o=shuffle([x[2],...others.map(y=>y[2])]);out.push(['mc',`“${x[3]}” – Türkçesi hangisi?`,o,o.indexOf(x[2]),`${x[3]} = ${x[2]}.`])}
  else if(mode==='lit'){const o=shuffle([x[2],...others.map(y=>y[2])]);out.push(['mc',`😂 A tourist translated a Turkish expression word for word: ${x[4]}. Which Turkish expression was it?`,o,o.indexOf(x[2]),`${x[2]} → natural English: ${x[3]}`])}
  else if(mode==='sit'){const o=shuffle([en(x),...others.map(en)]);out.push(['mc',`Which fits? ${x[6].replace(new RegExp(en(x).replace(/[.*+?^${}()|[\]\\!]/g,'\\$&'),'i'),'_____')}`,o,o.indexOf(en(x)),`${x[2]} → ${x[3]}`])}
  else if(mode==='gap'){const w=en(x).replace(/[!.?]/g,'').split(/\s+/).filter(z=>z.length>3);if(!w.length)return;const k=pick(w);out.push(['gap',`${x[2]} → ${en(x).replace(k,'_____')}`,[k],`${x[3]}`])}});
 return shuffle(out)}

/* ---------- Literature hub ---------- */
const LIT=LU.filter(u=>u.lit&&!u.el&&!u.tl),ELU=LU.filter(u=>u.el),TLA=LU.filter(u=>u.tl),tlTr=()=>store.get('tllang','en')==='tr',tlU=()=>TLA.filter(u=>!!u.trk===tlTr());
const uCard=u=>`<a class="card unit" style="--c:${u.color}" href="#u-${u.id}"><span class="n">${esc(u.n)}</span><h3>${esc(u.title)}</h3><p>${esc(u.tr)} · ${u.topics.length} ders ${lvB(lvRange(u.topics.map(t=>t.lv)))}</p><div class="bar"><i style="width:${unitPct(u)}%"></i></div></a>`;
function courseView(kind){const E=kind==='el',L=E?ELU:tlU(),TR=!E&&tlTr(),s=scores(),g=window.GEN;const cats=g?g.cats.filter(c=>c.grp===(E?'English Literature':'Turkish Literature')):[];const nq=L.reduce((a,u)=>a+u.topics.reduce((b,t)=>b+t.q.length,0),0);
 return `<a class="crumb" href="#lit">‹ Literature</a><h1>${E?'🎓 English Literature':TR?'🇹🇷 Türk Edebiyatı':'🇹🇷 Turkish Literature'}</h1>${E?'':`<div class="row" style="margin:6px 0 10px"><a class="btn sm ${TR?'':'alt'}" href="#turklit-tr">🇹🇷 Türkçe</a><a class="btn sm ${TR?'alt':''}" href="#turklit-en">🇬🇧 English</a></div>`}<p class="muted">${E?'Eski İngilizceden bugüne İngilizce yazılan edebiyat: okuma ve çözümleme, edebî sanatlar, dönemler, yazarlar, şiir bilgisi (ölçü, kıta, uyak) ve İngiliz tiyatro tarihi. Dersler İngilizce, ipuçları Türkçe.':(TR?'Şiir bilgisinden Cumhuriyet dönemine Türk edebiyatı, tamamen Türkçe: söz sanatları, edebî akımlar, nazım biçimleri, düz yazı türleri ve dönemler.':'Şiir bilgisinden Cumhuriyet dönemine Türk edebiyatı: söz sanatları, edebî akımlar, nazım biçimleri, düz yazı türleri ve dönemler. Türk edebiyatını İngilizce anlatmayı öğren: terimler Türkçe, açıklamalar İngilizce.')} ${L.length} ünite · ${L.reduce((a,u)=>a+u.topics.length,0)} ders · ${nq} soru + sonsuz üretilen sorular.</p>
 <div class="row sec"><a class="btn" href="#q-g:${E?'elit':'tlit'}">${TR?'♾ Sonsuz pratik (tüm kurs)':'♾ Endless practice (whole course)'}</a><a class="btn alt" href="#q-${E?'elmix':'tlmix'}">${TR?'Derslerden karışık quiz':'Mixed quiz from the lessons'}</a></div>
 ${cats.length?`<div class="sec"><h3>${TR?'♾ Konuya göre sonsuz pratik':'♾ Endless practice by topic'}</h3><div class="row">${cats.map(c=>`<a class="btn sm alt" href="#q-g:${c.id}">${esc(c.title)}</a>`).join('')}</div></div>`:''}
 <div class="grid">${L.map(uCard).join('')}</div>
 ${L.map(u=>`<div class="sec"><h3 class="renk" style="--c:${u.color}">${esc(u.title)}</h3><div class="row">${u.topics.map(t=>`<a class="btn sm alt" href="#t-${t.id}">${esc(t.title)} ${s[t.id]?'· '+s[t.id]+'%':''}</a>`).join('')}<a class="btn sm" href="#q-${u.id}">Quiz</a></div></div>`).join('')}`}
function litView(){const s=scores();return `<a class="crumb" href="#learn">‹ Learn</a><h1>📚 Literature</h1><p class="muted">İngiliz ve Amerikan edebiyatı, Türk edebiyatı (İngilizce anlatmayı öğren) ve aynı temayı iki edebiyatta karşılaştıran Comparative Literature dersleri. Her dersin sonunda quiz var.</p>
 ${ELU.length||TLA.length?`<div class="grid sec">${ELU.length?`<a class="card unit" style="--c:#2980b9" href="#englit"><span class="n">🎓</span><h3>English Literature</h3><p>Kurs: ${ELU.length} ünite · ${ELU.reduce((a,u)=>a+u.topics.length,0)} ders · şiir bilgisi, tiyatro tarihi, yazarlar · ♾ sonsuz pratik</p></a>`:''}${TLA.length?`<a class="card unit" style="--c:#c0392b" href="#turklit"><span class="n">🇹🇷</span><h3>Turkish Literature / Türk Edebiyatı</h3><p>Kurs (🇹🇷 Türkçe veya 🇬🇧 English): ${tlU().length} ünite · ${tlU().reduce((a,u)=>a+u.topics.length,0)} ders · söz sanatları, akımlar, Cumhuriyet dönemi · ♾ sonsuz pratik</p></a>`:''}</div>`:''}
 ${LIT.some(u=>/^lh/.test(u.id))?`<div class="sec"><h2>📜 History of English Literature</h2><p class="muted">Mina Urgan'ın 5 ciltlik <i>İngiliz Edebiyatı Tarihi</i> sırasıyla: Eski İngilizceden Oscar Wilde'a. Dersler İngilizce, ipuçları Türkçe.</p><div class="grid">${LIT.filter(u=>/^lh/.test(u.id)).map(u=>`<a class="card unit" style="--c:${u.color}" href="#u-${u.id}"><span class="n">${esc(u.n)}</span><h3>${esc(u.title)}</h3><p>${esc(u.tr)} · ${u.topics.length} ders ${lvB(lvRange(u.topics.map(t=>t.lv)))}</p><div class="bar"><i style="width:${unitPct(u)}%"></i></div></a>`).join('')}</div><div class="row" style="margin-top:10px"><a class="btn" href="#q-lhmix">History of English Literature: mixed quiz</a><a class="btn alt" href="#q-g:lith">♾ Endless literature history</a></div></div><h2>More literature</h2>`:''}
 <div class="grid">${LIT.filter(u=>!/^lh/.test(u.id)).map(u=>`<a class="card unit" style="--c:${u.color}" href="#u-${u.id}"><span class="n">${esc(u.n)}</span><h3>${esc(u.title)}</h3><p>${esc(u.tr)} · ${u.topics.length} ders ${lvB(lvRange(u.topics.map(t=>t.lv)))}</p><div class="bar"><i style="width:${unitPct(u)}%"></i></div></a>`).join('')}</div>
 <div class="sec"><h2>Quizzes</h2><div class="row">${LIT.map(u=>`<a class="btn sm" href="#q-${u.id}">${esc(u.title)}</a>`).join('')}<a class="btn sm alt" href="#q-litmix">Mixed literature quiz</a></div></div>
 ${LIT.map(u=>`<div class="sec"><h3 class="renk" style="--c:${u.color}">${esc(u.title)}</h3><div class="row">${u.topics.map(t=>`<a class="btn sm alt" href="#t-${t.id}">${esc(t.title)} ${s[t.id]?'· '+s[t.id]+'%':''}</a>`).join('')}</div></div>`).join('')}`}
const _unit=unit;unit=function(id){let h=_unit(id);const u=LU.find(x=>x.id===id);if(u&&u.lit)h=h.replace('href="#sounds">‹ Sounds & Linguistics',u.el?'href="#englit">‹ English Literature':u.tl?'href="#turklit">‹ Turkish Literature':'href="#lit">‹ Literature').replace('>Unit '+u.n+': ','>');return h};

/* ---------- quizzes ---------- */
const _sq2=startQuiz;startQuiz=function(key){let pool=null,title='';
 if(key==='facts'||key==='facts-all'){const f=key==='facts'?shuffle(FN.facts).slice(0,10):shuffle(FN.facts);pool=f.map(x=>{const o=shuffle([x[2],...x[3]]);return ['mc',x[1],o,o.indexOf(x[2]),x[0]]});title='Amazing facts about English'}
 else if(key==='trivia'||key.startsWith('trivia:')){const [id='common',count='10']=key.split(':').slice(1),g=triviaBank.groups.find(x=>x.id===id)||triviaBank.groups[0];pool=shuffle(g.indexes).slice(0,count==='all'?g.indexes.length:Math.min(100,Math.max(1,Number(count)||10))).map(i=>{const t=FN.trivia[i],o=shuffle([t[3],...t[4]]);return ['mc',t[2],o,o.indexOf(t[3]),'Talk more: '+(t[5]||'Explain your answer.')]});title=g.title+' quiz'}
 else if(key.startsWith('idm-')){const [,t,m]=key.split('-');pool=idmQ(t,m).slice(0,12);title={tr:'Turkish → English',en:'English → Turkish',lit:'Literal translation game',sit:'What do you say?',gap:'Complete the expression'}[m]+(t!=='all'?' · '+ITY[t].split(' (')[0]:'')}
 else if(key==='lhmix'){pool=shuffle(LIT.filter(u=>/^lh/.test(u.id)).flatMap(u=>u.topics.flatMap(t=>t.q.map(q=>({q,tid:t.id}))))).slice(0,15);title='History of English Literature: mixed quiz';Q={key,title,pool:applyMode(pool),i:0,res:[],answered:false};return quizView()}
 else if(key==='elmix'||key==='tlmix'){pool=shuffle((key==='elmix'?ELU:tlU()).flatMap(u=>u.topics.flatMap(t=>t.q.map(q=>({q,tid:t.id}))))).slice(0,15);title=key==='elmix'?'English Literature: mixed quiz':(tlTr()?'Türk Edebiyatı: karışık quiz':'Turkish Literature: mixed quiz');Q={key,title,pool:applyMode(pool),i:0,res:[],answered:false};return quizView()}
 else if(key==='litmix'){pool=shuffle(LIT.flatMap(u=>u.topics.flatMap(t=>t.q))).slice(0,12);title='Mixed literature quiz'}
 if(!pool)return _sq2(key);pool=applyMode(pool.map(q=>({q,tid:key})));Q={key,title,pool,i:0,res:[],answered:false};return quizView()};
const _pm=practiceMenu;practiceMenu=function(){return _pm()+`<div class="sec"><h2>Fun & culture quizzes</h2><div class="row"><a class="btn sm" href="#q-facts">💡 Facts about English</a><a class="btn sm" href="#q-trivia">🧠 Trivia</a><a class="btn sm" href="#q-idm-all-tr">🇹🇷→🇬🇧 Expressions</a><a class="btn sm" href="#q-idm-all-lit">😂 Literal translation game</a><a class="btn sm" href="#q-idm-a-tr">Proverbs</a><a class="btn sm" href="#q-litmix">📚 Literature</a></div></div>`};

/* ---------- routing & events ---------- */
const _rt2=route;route=function(){const h=(location.hash||'').slice(1);let html=null,tab='learn';
 if(h==='chaos'){html=chaosView();tab='speak'}else if(h==='funq'){html=funView();tab='speak'}else if(h==='trivia'||h.startsWith('trivia-')){html=triviaView();tab='speak'}
 else if(h==='facts')html=factsView();else if(h==='idioms')html=idiomsView();else if(h==='lit')html=litView();else if(h==='englit')html=courseView('el');else if(h==='turklit')html=courseView('tl');else if(h==='turklit-tr'||h==='turklit-en'){store.set('tllang',h.slice(8));location.replace('#turklit');return}
 if(html===null){const r=_rt2.apply(this,arguments);if(h==='learn'){const row=app.querySelector('a[href="#sounds"]');if(row&&!app.querySelector('a[href="#lit"]'))row.insertAdjacentHTML('afterend','<a class="btn alt" href="#lit">📚 Literature</a>'+(ELU.length?'<a class="btn alt" href="#englit">🎓 English Literature</a>':'')+(TLA.length?'<a class="btn alt" href="#turklit">🇹🇷 Turkish Literature</a>':'')+'<a class="btn alt" href="#idioms">🇹🇷↔🇬🇧 Idioms & expressions</a><a class="btn alt" href="#facts">💡 Facts about English</a>')}return r}
 stopTimer();app.innerHTML=html;document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t===tab));window.scrollTo(0,0);bind();pill()};
app.addEventListener('change',e=>{const id=e.target.id,v=e.target.value;
 if(id==='spby'){SP.by=v;route()}else if(id==='chlv'){CH.lv=v;chaosNew();route()}else if(id==='fqlv'){FQ.lv=v;route()}else if(id==='fqcat'){FQ.cat=v;route()}
 else if(id==='tvcat'){TV.cat=v;TV.i=null;route()}else if(id==='tvlv'){TV.lv=v;TV.i=null;route()}});
app.addEventListener('click',e=>{const b=e.target.closest('[data-fx]');if(!b)return;const f=b.dataset.fx;
 if(f==='timer'){runTimer(+b.dataset.s);return}
 if(f==='chnext'){chaosNew();route();return}
 if(f==='chtw'){CH.cur.tw=pick(FN.twists);route();return}
 if(f==='funnext'){const p=funFree().filter(x=>x.i!==FQ.i);if(p.length){FQ.i=pick(p).i;playNewQ()}route();return}
 if(f==='tvnext'){const p=elim.free(tvPool(),x=>x.t[2]).filter(x=>x.i!==TV.i);TV.i=p.length?pick(p).i:null;TV.ans=null;TV.opts=null;if(TV.i!=null)playNewQ();route();return}
 if(f==='tvans'){if(TV.ans!=null)return;TV.ans=+b.dataset.k;const ok=TV.opts[TV.ans]===FN.trivia[TV.i][3];answerSound(ok);if(ok&&onceToday('trivia',TV.i))addXP(2);route();return}
 if(f==='idt'){IDF.t=b.dataset.t;route();return}
 if(f==='done'){b.disabled=true;b.textContent='Nice! +5 XP';addXP(5);notify('Speaking task completed (+5 XP)',1);elim.answered();return}});
})();
/* FUNX END */
/* PLAYX START */
/* Play hub: live game (PIN), duel (2 players, one screen), tournament (bracket of duels). */
const PIT=window.SPKLANG==='it';
const DK=[['1','2','3','4'],['7','8','9','0']];
function pSrcOptions(sel){const G=window.GEN;const o=(v,l)=>`<option value="${esc(v)}" ${v===sel?'selected':''}>${esc(l)}</option>`;let h='';
 if(G){const by={};G.cats.forEach(c=>{(by[c.grp]=by[c.grp]||[]).push(c)});Object.keys(by).forEach(g=>{h+=`<optgroup label="♾ ${esc(g)}">${by[g].map(c=>o('g:'+c.id,c.title)).join('')}</optgroup>`})}
 h+='<optgroup label="Trivia Talk">'+triviaBank.groups.map(g=>o('tv:'+g.id,g.title)).join('')+'</optgroup>';
 h+=`<optgroup label="Units">${U.concat(LU).map(u=>o('u:'+u.id,(u.ling?'':'Unit ')+u.n+': '+u.title)).join('')}</optgroup>`;
 h+=U.concat(LU).map(u=>`<optgroup label="${esc((u.ling?'':'Unit ')+u.n+': '+u.title)}">${u.topics.filter(t=>t.q&&t.q.length).map(t=>o('t:'+t.id,t.title)).join('')}</optgroup>`).join('');return h}
function pSrcName(src){if(!src)return '';if(src.startsWith('multi:'))return SPKMULTISOURCES.unpack(src).map(pSrcName).join(' + ');const [k,id]=[src.slice(0,src.indexOf(':')),src.slice(src.indexOf(':')+1)];if(k==='g'){const c=(window.GEN?GEN.cats:[]).find(x=>x.id===id);return c?c.title:id}if(k==='u'){const u=U.concat(LU).find(x=>x.id===id);return u?u.title:id}const [,t]=topicById(id);return t?t.title:id}
function toMC(q,sib){if(q[0]==='mc')return q;const right=String(q[2][0]);const d=sib.map(x=>x[0]==='mc'?x[2][x[3]]:String(x[2][0])).filter(a=>norm(a)!==norm(right));if(d.length<2)return null;const u=[...new Set(shuffle(d))].slice(0,3);const o=shuffle([right,...u]);return ['mc',q[1],o,o.indexOf(right),q[3]]}
function pPool(src,n){
 if(src.startsWith('multi:'))return SPKMULTISOURCES.mixPools(SPKMULTISOURCES.unpack(src),s=>pPool(s,n),n);
 if(src.startsWith('tv:')||src.startsWith('w:'))return shuffle(studioSources.questions(src)).filter(q=>q.opts&&q.opts.length>=2).slice(0,n).map(q=>['mc',q.text,q.opts,q.right,'']);
 const [k,id]=[src.slice(0,src.indexOf(':')),src.slice(src.indexOf(':')+1)];let raw=[];
 if(k==='g'&&window.GEN)raw=GEN.make(id,n*3);
 else{const ts=k==='u'?((U.concat(LU).find(x=>x.id===id)||{topics:[]}).topics):[topicById(id)[1]].filter(Boolean);const base=ts.flatMap(t=>t.q||[]);raw=shuffle(base.concat(base.map(q=>window.GEN?GEN.variant(q,base):q)))}
 const out=[],seen=new Set();for(const q of raw){const m=toMC(q,raw);if(!m||m[2].length<2||seen.has(m[1]))continue;seen.add(m[1]);if(m[2].length>4){const r=m[2][m[3]];const w=shuffle(m[2].filter((_,i)=>i!==m[3])).slice(0,3);const o=shuffle([r,...w]);out.push(['mc',m[1],o,o.indexOf(r),m[4]])}else out.push(m);if(out.length>=n)break}return out}
const pq=t=>{const s=String(t);const i=s.indexOf('⁂');return i>=0?`<div class="psg">${esc(s.slice(0,i))}</div><div class="qtext">${esc(s.slice(i+1))}</div>`:`<div class="qtext">${esc(s)}</div>`};
/* ---------- play hub ---------- */
function playHub(){return `<h1>🎮 ${PIT?'Giochi':'Play'}</h1><p class="muted">Sınıfta oyun modları: telefonlarla PIN ile katılınan canlı bilgi yarışması, iki kişilik düello, turnuva ve takım savaşı.</p>
 <div class="grid">
 <div class="card" style="border:3px solid #c62828"><h2 style="margin-top:0">👑 Battle royale</h2><p>Herkes kendi telefonundan PIN ile girer (en fazla 50 kişi). Yanlış cevap veren elenir, son kalan kazanır.</p><p><a class="btn" href="#live" onclick="localStorage.setItem('spk.hmode','&quot;royale&quot;')">👑 Öğretmen: Battle royale kur</a> <a class="btn alt" href="#live">Öğrenci: PIN ile katıl</a></p></div><div class="card" style="border:3px solid #7b2d8e"><h2 style="margin-top:0">📱 Live game (PIN)</h2><p>Canlı bilgi yarışması: öğretmen oyunu kurar, ekranda 6 haneli PIN çıkar, öğrenciler <b>kendi telefonlarından</b> girer ve yarışır.</p><ol class="muted" style="padding-left:18px"><li><b>Öğretmen:</b> Teacher → <i>Start a live game</i> (ya da aşağıdaki Host düğmesi). Konuları, ♾ sonsuz soru kategorilerini, seviyeyi, soru tiplerini ve süreyi seç.</li><li><b>Öğrenci:</b> telefonda siteyi aç → <i>Class</i> (giriş yap) → <i>Live game</i> → PIN'i yaz.</li><li>Sadece iki öğrenci katılırsa telefondan <b>online düello</b> olur.</li></ol><div class="row"><a class="btn" href="#live">Join with PIN</a><a class="btn alt" href="#live">Host (teacher)</a></div></div>
 <div class="card" style="border:3px solid #e5383b"><h2 style="margin-top:0">⚔️ Duel</h2><p>İki oyuncu aynı ekranda (akıllı tahta, tablet ya da bilgisayar) aynı soruya cevap verir. Doğru + hızlı olan daha çok puan alır.</p><a class="btn" href="#duel">Start a duel</a></div>
 <div class="card" style="border:3px solid #e0a800"><h2 style="margin-top:0">🏆 Tournament</h2><p>4–16 oyuncu, eleme usulü düellolar. Kazanan bir üst tura çıkar; final galibi şampiyon olur.</p><a class="btn" href="#tourney">Start a tournament</a></div>
 <div class="card" style="border:3px solid #1f6feb"><h2 style="margin-top:0">👥 Team battle</h2><p>Projeksiyonda 2–6 takım yarışır.</p><a class="btn" href="#battle">Team battle</a></div>
 <div class="card" style="border:3px solid #1f9d55"><h2 style="margin-top:0">♾ Endless practice</h2><p>Her seferinde yeniden üretilen sorular; asla tükenmez.</p><a class="btn" href="#endless">Open</a></div></div>`}
/* ---------- duel ---------- */
let DU=store.get('duel',null)||{phase:'setup',p:['Player 1','Player 2'],src:'g:mix',n:10,secs:20};
let dT=null;const dStop=()=>{if(dT){clearInterval(dT);dT=null}};
const dSave=()=>store.set('duel',DU);
function duelSetup(){return `<a class="crumb" href="#play">‹ Play</a><h1>⚔️ Duel</h1><p class="muted">İki oyuncu aynı soruya kendi tarafından cevap verir. Klavye: Oyuncu 1 → <b>1 2 3 4</b>, Oyuncu 2 → <b>7 8 9 0</b> (ya da ekrana dokun).</p>
 <form id="duelf" class="qcard" style="max-width:720px"><div class="row"><label>Player 1<br><input class="namein" id="dp1" value="${esc(DU.p[0])}" maxlength="20"></label><label>Player 2<br><input class="namein" id="dp2" value="${esc(DU.p[1])}" maxlength="20"></label></div>
 <div class="row" style="margin-top:12px"><label>Questions from<br><select id="dsrc" style="max-width:420px">${pSrcOptions(DU.src)}</select></label></div>
 <div class="row" style="margin-top:12px"><label>Rounds <select id="dn">${[5,7,10,15,20].map(n=>`<option ${n===DU.n?'selected':''}>${n}</option>`).join('')}</select></label><label>Seconds <select id="ds">${[10,15,20,30,45].map(n=>`<option ${n===DU.secs?'selected':''}>${n}</option>`).join('')}</select></label></div>
 <div class="row" style="margin-top:14px"><button class="btn">Start duel</button><span id="dmsg" class="muted"></span></div></form>`}
function duelBoard(){return `<div class="row" style="justify-content:space-between;font:800 22px 'Baloo 2'"><span style="color:#e5383b">${esc(DU.p[0])}: ${DU.s[0]}</span><span class="muted" style="font-size:16px">${DU.tm?'🏆 '+esc(DU.tm)+' · ':''}${esc(pSrcName(DU.src))}</span><span style="color:#1f6feb">${esc(DU.p[1])}: ${DU.s[1]}</span></div>`}
function duelQ(){const q=DU.qs[DU.i];const rev=DU.phase==='reveal';
 const side=k=>`<div class="dpl" style="border-color:${k?'#1f6feb':'#e5383b'}"><h3 class="renk" style="margin:.2em 0;--c:${k?'#1f6feb':'#e5383b'}">${esc(DU.p[k])}${rev?` <span class="chip">+${DU.g[k]}</span>`:DU.pick[k]!=null?' <span class="chip">✔ locked</span>':''}</h3>${q[2].map((o,j)=>`<button class="dopt ${DU.pick[k]===j?'pick':''} ${rev&&j===q[3]?'right':''} ${rev&&DU.pick[k]===j&&j!==q[3]?'wrong':''}" data-dp="${k}" data-do="${j}" style="background:${AC[j%4]}" ${rev||DU.pick[k]!=null?'disabled':''}><span class="dk">${DK[k][j]||''}</span> ${esc(o)}</button>`).join('')}</div>`;
 return `<div class="duelwrap">${duelBoard()}<div class="qcard" style="margin:10px 0"><span class="chip">${DU.tm&&DU.sd?'Sudden death':'Question '+(DU.i+1)+' / '+DU.qs.length}</span> <span class="timer" id="dtm">${rev?'':DU.left}</span><div class="bar" style="height:8px;margin:6px 0"><i id="dbar" style="width:${rev?0:DU.left/DU.secs*100}%"></i></div>${pq(q[1])}${rev&&q[4]?`<p class="muted">${esc(q[4])}</p>`:''}</div><div class="duel">${side(0)}${side(1)}</div>
 ${rev?`<div class="row" style="margin-top:12px;justify-content:center"><button class="btn" id="dnext">${DU.i+1<DU.qs.length||DU.tie?'Next question':'See the winner'}</button></div>`:''}</div>`}
function duelEnd(){const w=DU.winner!=null?DU.winner:DU.s[0]===DU.s[1]?-1:DU.s[0]>DU.s[1]?0:1;const btns=DU.tm?'<button class="btn" id="tback2">Back to the bracket</button>':'<button class="btn" id="dagain">Rematch</button><button class="btn alt" id="dnew">New duel</button><a class="btn alt" href="#play">Play hub</a>';return `<div class="duelwrap">${duelBoard()}<h1 style="text-align:center">${w<0?'Berabere! It\'s a draw!':'🏆 '+esc(DU.p[w])+' wins!'}</h1><p style="text-align:center;font-size:1.3em">${esc(DU.p[0])} ${DU.s[0]} – ${DU.s[1]} ${esc(DU.p[1])}</p><div class="row" style="justify-content:center">${btns}</div></div>`}
function duelView(){if(DU.phase==='tiebreak')return '<div class="qcard"><h2>Sudden death</h2><p>Choose the winner after a final spoken answer.</p><button class="btn" data-tie-winner="0">'+esc(DU.p[0])+'</button> <button class="btn" data-tie-winner="1">'+esc(DU.p[1])+'</button></div>';if(DU.phase==='q'||DU.phase==='reveal')return duelQ();if(DU.phase==='end')return duelEnd();return duelSetup()}
function dRender(){dSave();if(!/^#?(duel|tourney)/.test(location.hash.slice(1)))return;app.innerHTML=DU.tm?tMatchWrap(duelView()):duelView();dBind()}
function dStart(){DU.winner=null;DU.sdRounds=0;DU.qs=SPKLIB.balanceQuestions(pPool(DU.src,DU.n));if(DU.qs.length<2){DU.phase='setup';return false}DU.s=[0,0];DU.i=0;DU.tie=0;DU.sd=0;const opening=!DU.tm||!TRN.introPlayed;if(DU.tm&&opening){TRN.introPlayed=true;tSave()}dRound(opening);return true}
function dTimer(){
 dStop(); const update=()=>{if(DU.phase!=='q'){dStop();return}
  DU.left=Math.max(0,Math.ceil((DU.deadline-Date.now())/1000));
  const t=document.getElementById('dtm'),b=document.getElementById('dbar');
  if(t)t.textContent=DU.left;if(b)b.style.width=Math.max(0,DU.left/DU.secs*100)+'%';
  if(DU.left<=0){dStop();dReveal()}
 };
 dT=setInterval(update,250);update();
}
function dRound(opening=false){DU.phase='q';DU.left=DU.secs;DU.deadline=Date.now()+DU.secs*1000;
 DU.pick=[null,null];DU.at=[0,0];DU.g=[0,0];dRender();opening?playStartQ():playDuelQ();dTimer()}
function dPick(k,j){if(DU.phase!=='q'||DU.pick[k]!=null)return;DU.pick[k]=j;DU.at[k]=Math.max(0,DU.left);if(DU.pick[0]!=null&&DU.pick[1]!=null)dReveal();else dRender()}
function dReveal(){dStop();if(DU.phase!=='q')return;const q=DU.qs[DU.i];const first=[0,1].filter(k=>DU.pick[k]===q[3]).sort((a,b)=>DU.at[b]-DU.at[a])[0];
 [0,1].forEach(k=>{DU.g[k]=DU.pick[k]===q[3]?100+Math.round(50*DU.at[k]/DU.secs)+(k===first?25:0):0;DU.s[k]+=DU.g[k]});DU.phase='reveal';(DU.g[0]+DU.g[1]>0)?playPoints():playFail();dRender()}
function dNext(){
 if(DU.phase!=='reveal')return;
 DU.i++;
 if(DU.i<DU.qs.length)return dRound();
 if(DU.tm&&DU.s[0]===DU.s[1]){
  const seen=new Set(DU.qs.map(q=>norm(q[1])));
  const more=(DU.sdRounds||0)<3?pPool(DU.src,DU.n*3).filter(q=>!seen.has(norm(q[1]))):[];
  if(more.length){DU.qs.push(SPKLIB.shuffleQuestion(more[0]));DU.sd=1;DU.sdRounds=(DU.sdRounds||0)+1;return dRound()}
  DU.phase='tiebreak';dRender();return;
 }
 DU.phase='end';if(DU.tm)tDone();dRender();playDone();if(DU.s[0]!==DU.s[1])addXP(10);
}
function dBind(){const f=document.getElementById('duelf');if(f)f.onsubmit=e=>{e.preventDefault();DU.p=[document.getElementById('dp1').value.trim()||'Player 1',document.getElementById('dp2').value.trim()||'Player 2'];DU.src=document.getElementById('dsrc').value;DU.n=+document.getElementById('dn').value;DU.secs=+document.getElementById('ds').value;DU.tm=null;if(!dStart())document.getElementById('dmsg').textContent='Bu kaynakta yeterli soru yok.'};
 const n=document.getElementById('dnext');if(n)n.onclick=dNext;const a=document.getElementById('dagain');if(a)a.onclick=()=>dStart();const nw=document.getElementById('dnew');if(nw)nw.onclick=()=>{DU.phase='setup';dRender()};
 const tb2=document.getElementById('tback2');if(tb2)tb2.onclick=()=>{location.hash='tourney';route()};const tb=document.getElementById('tback');if(tb)tb.onclick=()=>{dStop();TRN.cur=null;tSave();location.hash='tourney';route()}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-dp]');if(b&&!b.disabled)dPick(+b.dataset.dp,+b.dataset.do)});
document.addEventListener('keydown',e=>{if(!/^#(duel|tourney)/.test(location.hash)||DU.phase!=='q'||/input|select|textarea/i.test((e.target.tagName||'')))return;[0,1].forEach(k=>{const j=DK[k].indexOf(e.key);if(j>=0&&j<DU.qs[DU.i][2].length)dPick(k,j)})});
/* ---------- tournament ---------- */
let TRN=store.get('tourney',null)||{phase:'setup',names:'',src:'g:mix',n:5,secs:20};
const tSave=()=>store.set('tourney',TRN);
function tSetup(){return `<a class="crumb" href="#play">‹ Play</a><h1>🏆 Tournament</h1><p class="muted">Oyuncu (ya da takım) isimlerini her satıra bir tane yaz (2–16). Eşleşmeler rastgele yapılır; tek sayıda oyuncu varsa biri bay geçer. Her maç bir düellodur, beraberlikte "sudden death" soruları gelir.</p>
 <form id="tf" class="qcard" style="max-width:760px"><label>Players<br><textarea id="tnames" rows="8" style="width:100%" placeholder="Ayşe&#10;Mert&#10;Zeynep&#10;Can">${esc(TRN.names)}</textarea></label>
 <div class="row" style="margin-top:10px"><label>Questions from<br><select id="tsrc" style="max-width:420px">${pSrcOptions(TRN.src)}</select></label></div>
 <div class="row" style="margin-top:10px"><label>Questions per match <select id="tn">${[3,5,7,10].map(n=>`<option ${n===TRN.n?'selected':''}>${n}</option>`).join('')}</select></label><label>Seconds <select id="ts">${[10,15,20,30].map(n=>`<option ${n===TRN.secs?'selected':''}>${n}</option>`).join('')}</select></label></div>
 <div class="row" style="margin-top:14px"><button class="btn">Create bracket</button><span id="tmsg" class="muted"></span></div></form>`}
function tBuild(list){TRN.introPlayed=false;TRN.R=SPKTOURNEY.build(shuffle(list));tAdvance()}
function tAdvance(){TRN.phase=SPKTOURNEY.advance(TRN.R)?'done':'bracket'}
function tBracket(){return `<div class="bracket">${TRN.R.map((r,ri)=>`<div class="bround"><h3>${ri===TRN.R.length-1?'Final':ri===TRN.R.length-2?'Semi-finals':'Round '+(ri+1)}</h3>${r.map((m,mi)=>`<div class="bm ${m.w?'done':''}"><div class="${m.w&&m.w===m.a?'w':''}">${esc(m.a||'—')}${m.sc?` <b>${m.sc[0]}</b>`:''}</div><div class="${m.w&&m.w===m.b?'w':''}">${esc(m.b||(m.bye?'bye':'—'))}${m.sc?` <b>${m.sc[1]}</b>`:''}</div>${!m.w&&m.a&&m.b?`<button class="btn sm" data-tm="${ri}-${mi}">▶ Play</button>`:''}</div>`).join('')}</div>`).join('')}</div>`}
function tView(){if(TRN.phase==='setup'||!TRN.R)return tSetup();if(TRN.cur&&(DU.phase==='q'||DU.phase==='reveal'||DU.phase==='end'||DU.phase==='tiebreak')&&DU.tm)return tMatchWrap(duelView());
 const champ=TRN.phase==='done'?TRN.R[TRN.R.length-1][0].w:null;
 return `<a class="crumb" href="#play">‹ Play</a><h1>🏆 Tournament</h1><p class="muted">${esc(pSrcName(TRN.src))} · ${TRN.n} questions per match</p>${champ?`<div class="card" style="text-align:center;border:4px solid #e0a800"><h1>🏆 ${esc(champ)}</h1><p>Champion! Şampiyon!</p></div>`:''}${tBracket()}<div class="row sec"><button class="btn alt" id="treset">New tournament</button></div>`}
function tMatchWrap(h){return `<div class="row" style="justify-content:space-between"><button class="btn sm alt" id="tback">‹ Bracket</button><b>🏆 Tournament match</b></div>`+h}
function tPlay(ri,mi){
 const m=TRN.R[ri][mi];if(!m||m.w||!m.a||!m.b)return;
 TRN.cur=[ri,mi];tSave();DU={phase:'setup',p:[m.a,m.b],src:TRN.src,n:TRN.n,secs:TRN.secs,tm:ri===TRN.R.length-1?'Final':'Round '+(ri+1)};
 if(!dStart()){TRN.cur=null;DU.tm=null;dSave();tSave();alertNo();route()}
}
function alertNo(){notify('Bu kaynakta yeterli soru yok.')}
function tDone(){
 if(!TRN.cur)return;
 const [ri,mi]=TRN.cur, winner=DU.winner!=null?DU.p[DU.winner]:DU.s[0]>=DU.s[1]?DU.p[0]:DU.p[1];
 if(!SPKTOURNEY.complete(TRN.R,ri,mi,winner,DU.s))return;
 TRN.cur=null;tAdvance();tSave();
 if(TRN.phase==='done')setTimeout(()=>{try{celebrate('🏆 '+TRN.R[TRN.R.length-1][0].w,'Tournament champion!')}catch(e){}},600);
}
function tBind(){const f=document.getElementById('tf');if(f)f.onsubmit=e=>{e.preventDefault();TRN.names=document.getElementById('tnames').value;const list=[...new Set(TRN.names.split('\n').map(x=>x.trim()).filter(Boolean))].slice(0,16);TRN.src=document.getElementById('tsrc').value;TRN.n=+document.getElementById('tn').value;TRN.secs=+document.getElementById('ts').value;
  if(list.length<2){document.getElementById('tmsg').textContent='En az 2 oyuncu yaz.';return}TRN.phase='bracket';TRN.cur=null;tBuild(list);tSave();route()};
 const r=document.getElementById('treset');if(r)r.onclick=()=>{TRN.phase='setup';TRN.R=null;tSave();route()};
 document.querySelectorAll('[data-tm]').forEach(b=>b.onclick=()=>{const [ri,mi]=b.dataset.tm.split('-').map(Number);tPlay(ri,mi)});dBind()}
const _rtP=route;route=function(){const h=(location.hash||'').slice(1);if(h==='play'||h==='duel'||h==='tourney'){stopTimer();if(h!=='duel'&&h!=='tourney')dStop();
  if(h==='duel'&&DU.tm){DU={phase:'setup',p:DU.p,src:DU.src,n:DU.n,secs:DU.secs}}
  app.innerHTML=h==='play'?playHub():h==='duel'?duelView():tView();document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t==='practice'));window.scrollTo(0,0);if(h==='duel')dBind();if(h==='tourney')tBind();return}
 dStop();return _rtP.apply(this,arguments)};
const _homeP=home;home=function(){const h=_homeP.apply(this,arguments);return h.replace(/(<\/h1>)/,`$1<div class="row" style="margin:6px 0 12px"><a class="btn" href="#play">🎮 Live game · 👑 Battle royale · Duel · Tournament</a><a class="btn alt" href="#endless">♾ ${PIT?'Pratica infinita':'Endless practice'}</a></div>`)};
const _swP=speakView;speakView=function(){return _swP.apply(this,arguments).replace(/(<\/h1>)/,`$1<div class="row" style="margin:4px 0 10px"><a class="btn sm alt" href="#play">🎮 Live game · Duel · Tournament</a></div>`)};
/* PLAYX END */
/* GENX START */
/* Endless practice: question generators (English + Italian), topic-quiz variety, speaking/writing/fun expansion. Reads SPK.gen. */
const GB=SPK.gen||{},GIT=window.SPKLANG==='it',NON_EN=(window.SPKLANG||'en')!=='en';
const gpick=a=>a[Math.floor(Math.random()*a.length)];
const gcap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const gsent=s=>gcap(s.replace(/\s+/g,' ').replace(/ ([.,!?])/g,'$1').replace(/([.!?]\s+)([a-zçğıöşü])/g,(m,a,b)=>a+b.toUpperCase()).trim());
const TFL=GIT?['Vero','Falso']:['True','False'];
function gmc(q,right,wr,why,n){n=n||4;const seen=new Set([norm(String(right))]);const w=[];for(const x of shuffle(wr.map(String)))if(x&&!seen.has(norm(x))){seen.add(norm(x));w.push(x)}if(!w.length)return null;const o=shuffle([right,...w.slice(0,n-1)]);return ['mc',q,o,o.indexOf(right),why||'']}
const gtf=(q,ok,why)=>['mc',q,TFL.slice(),ok?0:1,why||''];
const ggap=(q,ans,why)=>['gap',q,Array.isArray(ans)?ans:[ans],why||''];
const TFQ=GIT?'Vero o falso?':'True or false?';
/* ---------- generic transforms: one existing item → a new question type ---------- */
function gVariant(it,sib){
 const opts=[];
 if(it[0]==='mc'){const right=it[2][it[3]],wrong=it[2].filter((_,i)=>i!==it[3]);
  opts.push(()=>{const o=shuffle(it[2]);return ['mc',it[1],o,o.indexOf(right),it[4]]});
  opts.push(()=>{const ok=Math.random()<.5;const show=ok?right:gpick(wrong);return gtf(`${TFQ}\n${it[1]}\n→ ${show}`,ok,(GIT?'Risposta: ':'Answer: ')+right+(it[4]?'. '+it[4]:''))});
  if(String(right).split(/\s+/).length<=3&&String(right).length<=26&&!/[⁂/]/.test(right)&&!/^(true|false|vero|falso)$/i.test(right))opts.push(()=>ggap(it[1].includes('___')?it[1]:it[1]+(GIT?'\n(Scrivi la risposta)':'\n(Type the answer)'),[right],it[4]));
 }else if(it[0]==='gap'){const right=String(it[2][0]);const d=(sib||[]).filter(x=>x[0]==='gap').map(x=>String(x[2][0])).concat((sib||[]).filter(x=>x[0]==='mc').map(x=>String(x[2][x[3]])));
  opts.push(()=>it);
  if(d.length>=2)opts.push(()=>gmc(it[1],right,d,it[3]));
  if(d.length&&it[1].includes('___'))opts.push(()=>{const ok=Math.random()<.5;const show=ok?right:gpick(d.filter(x=>norm(x)!==norm(right))||[right]);return show?gtf(`${TFQ}\n${it[1].replace(/_{3,}( _{3,})*/,show.toUpperCase())}`,norm(show)===norm(right),(GIT?'Risposta: ':'Answer: ')+right):null});
 }
 const f=gpick(opts.filter(Boolean));const r=f?f():null;return r||it}
/* ---------- English grammar engine ---------- */
const GEN_EN=(()=>{if(NON_EN||!GB.verbs)return null;
 const T=GB.tenses,TK={};T.forEach(t=>TK[t.k]=t);const KS=T.map(t=>t.k);
 const sg3=s=>s[1]===3&&!s[2];
 const sIn=s=>s[0]==='I'?'I':/^(My|Our|The|They|We|You|It|That)\b/.test(s[0])?s[0][0].toLowerCase()+s[0].slice(1):s[0];
 const be=(s,past)=>past?((sg3(s)||(s[1]===1&&!s[2]))?'was':'were'):(s[1]===1&&!s[2]?'am':sg3(s)?'is':'are');
 const has=s=>sg3(s)?'has':'have';
 function F(k,s,v){const [b,s3,p,pp,ing]=v;return {PS:sg3(s)?s3:b,PC:be(s)+' '+ing,PaS:p,PaC:be(s,1)+' '+ing,PP:has(s)+' '+pp,PPC:has(s)+' been '+ing,PaP:'had '+pp,PaPC:'had been '+ing,WILL:'will '+b,GOING:be(s)+' going to '+b,FC:'will be '+ing,FP:'will have '+pp}[k]}
 function NEG(k,s,v){const [b,s3,p,pp,ing]=v;return {PS:(sg3(s)?'does':'do')+' not '+b,PC:be(s)+' not '+ing,PaS:'did not '+b,PaC:be(s,1)+' not '+ing,PP:has(s)+' not '+pp,PPC:has(s)+' not been '+ing,PaP:'had not '+pp,PaPC:'had not been '+ing,WILL:'will not '+b,GOING:be(s)+' not going to '+b,FC:'will not be '+ing,FP:'will not have '+pp}[k]}
 function QU(k,s,v){const [b,s3,p,pp,ing]=v;return {PS:[sg3(s)?'does':'do',b],PC:[be(s),ing],PaS:['did',b],PaC:[be(s,1),ing],PP:[has(s),pp],PPC:[has(s),'been '+ing],PaP:['had',pp],PaPC:['had','been '+ing],WILL:['will',b],GOING:[be(s),'going to '+b],FC:['will','be '+ing],FP:['will','have '+pp]}[k]}
 const CT=[[/\bI am not\b/,"I'm not"],[/\bdo not\b/,"don't"],[/\bdoes not\b/,"doesn't"],[/\bdid not\b/,"didn't"],[/\bis not\b/,"isn't"],[/\bare not\b/,"aren't"],[/\bwas not\b/,"wasn't"],[/\bwere not\b/,"weren't"],[/\bhave not\b/,"haven't"],[/\bhas not\b/,"hasn't"],[/\bhad not\b/,"hadn't"],[/\bwill not\b/,"won't"]];
 const contr=x=>{let y=x;CT.forEach(([r,c])=>y=y.replace(r,c));return y};
 const TAG={PC:'a',PPC:'a',PaC:'a',FC:'a',PaPC:'a',PP:'x',PaP:'d',FP:'d'};
 function fill(fr,s,slot,v){const t=fr.t.replace('{S}',sIn(s)).replace(/\{R\}/g,s[3]).replace(/\{P\}/g,s[4]).replace('{WAS}',be(s,1)).replace('{HAS}',has(s)).replace('{ISARE}',be(s)).replace('{HASNT}',sg3(s)?"hasn't":"haven't").replace('{V}',slot).replace('{O}',v[6]||'');return gsent(t)}
 function ctx(k,avoid){const fs=TK[k].frames.filter(f=>!avoid||!(f.ex||[]).includes(avoid));if(!fs.length)return null;const fr=gpick(fs);
  const v=fr.v||gpick(GB.verbs.filter(x=>!fr.g||x[7].includes(fr.g)));let s=fr.s||(fr.t.includes('{S}')?gpick(GB.subjects):GB.subjects[0]);return {k,fr,v,s,ans:F(k,s,v)}}
 const forms=(c,ks)=>[...new Set(ks.filter(x=>x!==c.k&&!(c.fr.ex||[]).includes(x)).map(x=>F(x,c.s,c.v)))].filter(f=>f!==c.ans);
 const gapQ=c=>fill(c.fr,c.s,'___ ('+c.v[0]+')',c.v);
 const full=(c,f)=>fill(c.fr,c.s,f,c.v);
 const why=c=>`${TK[c.k].n}: ${TK[c.k].why} ✔ ${full(c,c.ans)}`;
 function simple(k,notI){const g=TAG[k];const v=gpick(GB.verbs.filter(x=>!g||x[7].includes(g)));const s=gpick(GB.subjects.filter(x=>!notI||x[0]!=='I'));return {k,s,v,o:v[6],sig:gpick(TK[k].sig)}}
 const sline=(c,f)=>gsent(`${sIn(c.s)} ${f} ${c.o} ${c.sig}.`);
 function item(k,pool,type){
  const pair=pool.length===2;const avoid=pair?pool.find(x=>x!==k):null;
  type=type||gpick(pair?['mc','mc','mc','gap','which','tf','name','fix']:['mc','mc','gap','gap','which','tf','name','neg','q','fix','sig','order']);
  if(['neg','q','sig','order'].includes(type)){const c=simple(k,type==='q');
   if(type==='neg'){const f=gsent(`${sIn(c.s)} ${NEG(k,c.s,c.v)} ${c.o} ${c.sig}.`);return ggap(`Make this sentence negative:\n“${sline(c,F(k,c.s,c.v))}”`,[f,contr(f)],`${TK[k].n} negative: ${contr(f)}`)}
   if(type==='q'){const [a,r]=QU(k,c.s,c.v);const qq=gsent(`${a} ${sIn(c.s)} ${r} ${c.o} ${c.sig}`)+'?';return ggap(`Make a question:\n“${sline(c,F(k,c.s,c.v))}”`,[qq],`${TK[k].n} question: ${qq}`)}
   if(type==='sig'){return gmc(`Choose the best time expression:\n“${gsent(sIn(c.s)+' '+F(k,c.s,c.v)+' '+c.o)} ___.”`,c.sig,TK[k].bad,`${TK[k].n}: ${TK[k].why}`)}
   const sen=sline(c,F(k,c.s,c.v)).replace(/\.$/,'');const w=sen.split(' ');return ggap(`Put the words in order (${TK[k].n}):\n${shuffle(w).join(' / ')}`,[sen],sen+'.')}
  let c=ctx(k,avoid);if(!c&&pair){k=avoid;c=ctx(k,pool.find(x=>x!==k))}if(!c)return null;
  const wk=pair?pool:KS,wf=forms(c,wk);
  if(type==='mc')return gmc(gapQ(c),c.ans,wf,why(c));
  if(type==='gap')return ggap(gapQ(c),[c.ans],why(c));
  if(type==='which')return gmc('Which sentence is correct?',full(c,c.ans),wf.map(f=>full(c,f)),why(c));
  if(type==='tf'){if(!wf.length)return ggap(gapQ(c),[c.ans],why(c));const ok=Math.random()<.5;return gtf(`${TFQ} This sentence is correct:\n“${full(c,ok?c.ans:gpick(wf))}”`,ok,why(c))}
  if(type==='name')return gmc(`Which tense is used?\n“${full(c,c.ans)}”`,TK[c.k].n,wk.filter(x=>x!==c.k&&!(c.fr.ex||[]).includes(x)).map(x=>TK[x].n),TK[c.k].why);
  if(type==='fix'){if(!wf.length)return ggap(gapQ(c),[c.ans],why(c));const s1=full(c,c.ans);return ggap(`Correct the mistake. Write the whole sentence:\n“${full(c,gpick(wf))}”`,[s1,contr(s1)],why(c))}
  return null}
 /* verb parts for any base verb */
 function vp(b){const v=GB.verbs.find(x=>x[0]===b);if(v)return v;const ir=GB.irr[b];const s3=b==='have'?'has':b==='be'?'is':/(s|sh|ch|x|o|z)$/.test(b)?b+'es':/[^aeiou]y$/.test(b)?b.slice(0,-1)+'ies':b+'s';
  const ed=/e$/.test(b)?b+'d':/[^aeiou]y$/.test(b)?b.slice(0,-1)+'ied':/^(stop|plan|drop|shop|chat|travel)$/.test(b)?b+(b==='travel'?'led':b.slice(-1)+'ed'):b+'ed';
  const ing=/ie$/.test(b)?b.slice(0,-2)+'ying':/[^e]e$/.test(b)&&b!=='be'?b.slice(0,-1)+'ing':/^(stop|plan|drop|shop|chat|run|swim|sit|get|win|put|cut)$/.test(b)?b+b.slice(-1)+'ing':b+'ing';
  return ir?[b,s3,ir[0].split('/')[0],ir[1],ing,'','','']:[b,s3,ed,ed,ing,'','','']}
 /* passive */
 const PT=[['PS','every week','Present Simple passive: am/is/are + V3'],['PaS','yesterday','Past Simple passive: was/were + V3'],['PC','right now','Present Continuous passive: am/is/are being + V3'],['PP','three times so far this month','Present Perfect passive: have/has been + V3'],['WILL','tomorrow','Future passive: will be + V3'],['PaP','before the guests arrived','Past Perfect passive: had been + V3'],['FP','by Friday','Future Perfect passive: will have been + V3']];
 function pform(k,pl,pp){const b=pl?'are':'is',w=pl?'were':'was',h=pl?'have':'has';return {PS:b+' '+pp,PaS:w+' '+pp,PC:b+' being '+pp,PP:h+' been '+pp,WILL:'will be '+pp,PaP:'had been '+pp,FP:'will have been '+pp,PaC:w+' being '+pp}[k]}
 function passiveItem(){const [o,pl,b,ag]=gpick(GB.passive);const v=vp(b);const [k,sig,rule]=gpick(PT);const pp=v[3];const right=pform(k,pl,pp);
  const wrong=PT.filter(x=>x[0]!==k).map(x=>pform(x[0],pl,pp)).concat([pl?b:v[1],v[2],(pl?'are ':'is ')+v[4]]);
  const sen=a=>gsent(`${o} ${a} ${ag} ${sig}.`);const ty=gpick(['mc','mc','gap','which','active']);
  if(ty==='mc')return gmc(sen(`___ (${b})`),right,wrong,rule+' ✔ '+sen(right));
  if(ty==='gap')return ggap(sen(`___ (${b})`),[right],rule+' ✔ '+sen(right));
  if(ty==='which')return gmc('Which passive sentence is correct?',sen(right),wrong.map(sen),rule);
  if(!ag.startsWith('by ')||k==='PC'||k==='PP')return gmc(sen(`___ (${b})`),right,wrong,rule);
  const sub=ag.slice(3),spl=/s$/.test(sub)&&!/ss$/.test(sub);const S=[gcap(sub),3,spl?1:0];const obj=o.replace(/^The /,'the ').replace(/^This /,'this ');
  const act=gsent(`${gcap(sub)} ${F(k,S,v)} ${obj} ${sig}.`);return ggap(`Rewrite in the passive:\n“${act}”`,[sen(right),gsent(`${o} ${right} ${sig}.`)],rule+' ✔ '+sen(right))}
 /* conditionals */
 const sgx=t=>!/^(I|you|we|they|my parents)$/i.test(t);
 const T3={tomorrow:'yesterday','this weekend':'last weekend',now:'then'};
 function cParts(t,c){const [is,iv,io,rs,rv,ro]=c;const a=vp(iv),r=vp(rv);const s3=sgx(is);
  const ifv={0:s3?a[1]:a[0],1:s3?a[1]:a[0],2:iv==='be'?'were':a[2],3:'had '+a[3]}[t];const rsv=sgx(rs);
  const resv={0:rsv?r[1]:r[0],1:'will '+rv,2:'would '+rv,3:'would have '+r[3]}[t];const iob=t===3&&T3[io]?T3[io]:io;return {is,iob,ifv,rs,resv,ro,iv,rv}}
 const CR={0:'Type 0 (general truth): If + Present Simple, Present Simple.',1:'Type 1 (real/possible): If + Present Simple, will + V1.',2:'Type 2 (unreal present/future): If + Past Simple, would + V1.',3:'Type 3 (unreal past): If + had + V3, would have + V3.'};
 function condItem(){const zi=[5,7,9,17];const ci=Math.floor(Math.random()*GB.cond.length);const c=GB.cond[ci];const t=zi.includes(ci)?gpick([0,1,2,3]):gpick([1,1,2,2,3]);const p=cParts(t,c);
  const S=(iv,rv)=>gsent(`If ${p.is} ${iv} ${p.iob}, ${p.rs} ${rv} ${p.ro}.`);const ty=gpick(['res','if','type','which']);
  const allR=[0,1,2,3].map(x=>cParts(x,c).resv),allI=[0,1,2,3].map(x=>cParts(x,c).ifv);
  if(ty==='res')return gmc(S(p.ifv,`___ (${p.rv})`),p.resv,allR,CR[t]+' ✔ '+S(p.ifv,p.resv));
  if(ty==='if')return t===0||t===1?ggap(S(`___ (${p.iv})`,p.resv),[p.ifv],CR[t]+' ✔ '+S(p.ifv,p.resv)):gmc(S(`___ (${p.iv})`,p.resv),p.ifv,allI,CR[t]+' ✔ '+S(p.ifv,p.resv));
  if(ty==='type')return gmc(`Which type of conditional is this?\n“${S(p.ifv,p.resv)}”`,'Type '+t,['Type 0','Type 1','Type 2','Type 3'],CR[t]);
  const w=[0,1,2,3].filter(x=>x!==t).map(x=>S(p.ifv,cParts(x,c).resv)).concat(t===2?[S(cParts(1,c).ifv,p.resv)]:[]);return gmc('Which sentence is grammatically correct?',S(p.ifv,p.resv),w,CR[t])}
 function relItem(){const ty=gpick(Object.keys(GB.rel));const [n,c]=gpick(GB.rel[ty]);const q=gsent(`${n} ___ ${c}`);const R={who:'who = people',which:'which = things/animals',where:'where = places (in which)',whose:'whose = possession (kimin)',when:'when = time'};
  return Math.random()<.7?gmc(q,ty,['who','which','where','whose','when'].filter(x=>x!==ty),R[ty]):ggap(q+'\n(who / which / where / whose / when)',[ty].concat(ty==='who'||ty==='which'?['that']:[]),R[ty])}
 function compItem(){if(Math.random()<.5){const [b,c,r]=gpick(GB.adjCtx);const a=GB.adj.find(x=>x[0]===b);const w=[a[1],a[2],'more '+b,'most '+b,b+'er',b,'the '+a[1],'more '+a[1]].filter(x=>x!==r);return Math.random()<.6?gmc(c+` (${b})`,r,w,`${b} → ${a[1]} → ${a[2]}`):ggap(c+` (${b})`,[r],`${b} → ${a[1]} → ${a[2]}`)}
  const a=gpick(GB.adj);const sup=Math.random()<.5;const r=sup?a[2]:a[1];const bad=[a[0]+'er','more '+a[0],'the '+a[0]+'est','the most '+a[0],a[0]+'est',a[1],a[2],'most '+a[0]];return gmc(`${sup?'Superlative':'Comparative'} of “${a[0]}”?`,r,bad,`${a[0]} → ${a[1]} → ${a[2]}`)}
 function aanItem(){const [w,a]=gpick(GB.aan);return gmc(`___ ${w}`,a,['a','an'].filter(x=>x!==a),a==='an'?'Sesli harf SESİ ile başlıyor → an':'Sessiz harf SESİ ile başlıyor (you-, w-, h-) → a',2)}
 function prepItem(){const [e,p]=gpick(GB.ptime);return gmc(`I'll see you ___ ${e}.`,p,['in','on','at'],'at: saat/an; on: gün/tarih; in: ay/yıl/mevsim/uzun dönem',3)}
 function plurItem(){const [s,p]=gpick(GB.plur);const w=[s+'s',s+'es',p+'s',s];return Math.random()<.5?ggap(`Plural of “${s}”?`,[p],`${s} → ${p}`):gmc(`Plural of “${s}”?`,p,w,`${s} → ${p}`)}
 function mmItem(){const [n,c]=gpick(GB.mm);return gmc(`How ___ ${n} do you have?`,c?'many':'much',['much','many'].filter(x=>x!==(c?'many':'much')),c?'Sayılabilir çoğul → many':'Sayılamaz → much',2)}
 function irrItem(){const ks=Object.keys(GB.irr).filter(k=>k!=='be');const b=gpick(ks);const [p,pp]=GB.irr[b];const tr=GB.irrTr[b]||'';const ty=gpick(['v2','v3','triple','v2t']);
  const reg=b.replace(/e$/,'')+'ed';const others=shuffle(ks).slice(0,6).map(k=>GB.irr[k]);
  if(ty==='v2')return ggap(`Past simple (V2) of “${b}” (${tr})?`,p.split('/'),`${b} – ${p} – ${pp}`);
  if(ty==='v3')return gmc(`Past participle (V3) of “${b}”?`,pp,[reg,p===pp?b+'en':p,others[0][1],others[1][1]],`${b} – ${p} – ${pp}`);

  if(ty==='v2t')return gmc(`Yesterday I ___ (${b}) …`,p.split('/')[0],[b,pp.split('/')[0],b+'s',...others.map(x=>x[0].split('/')[0])],`${b} – ${p} – ${pp}`);
  return gmc('Which verb forms are correct?',`${b} – ${p} – ${pp}`,[`${b} – ${reg} – ${reg}`,`${b} – ${p} – ${p===pp?reg:p}`,`${b} – ${pp} – ${p}`].filter(x=>x!==`${b} – ${p} – ${pp}`),`${b} – ${p} – ${pp}`)}
 return {T,TK,KS,item,passiveItem,condItem,relItem,compItem,aanItem,prepItem,plurItem,mmItem,irrItem}})();
const GEN_IT=(()=>{if(!GIT||!GB.verbs||GB.lang!=='it')return null;
 const T=GB.tenses,TK={};T.forEach(t=>TK[t.k]=t);const KS=T.map(t=>t.k);
 const cl=v=>v.c!=='irr'?v.c:v.i.slice(-3);const stem=v=>v.i.slice(0,-3);
 const END={are:['o','i','a','iamo','ate','ano'],ere:['o','i','e','iamo','ete','ono'],ire:['o','i','e','iamo','ite','ono'],isc:['isco','isci','isce','iamo','ite','iscono']};
 const join=(st,e,hard)=>{if(/i$/.test(st)&&/^i/.test(e))st=st.slice(0,-1);else if(hard&&/[cg]$/.test(st)&&/^[ie]/.test(e))st+='h';return st+e};
 const pres=(v,p)=>v.pres?v.pres[p]:join(stem(v),END[v.c][p],v.c==='are');
 const imp=(v,p)=>(v.impst||stem(v)+({are:'a',ere:'e',ire:'i',isc:'i'}[cl(v)]))+['vo','vi','va','vamo','vate','vano'][p];
 const futSt=v=>{if(v.fut)return v.fut;const c=cl(v);let s=stem(v);if(c==='are'){if(/[cg]i$/.test(s))s=s.slice(0,-1);else if(/[cg]$/.test(s))s+='h';return s+'er'}return s+(c==='ere'?'er':'ir')};
 const AV=GB.avere,ES=GB.essere,IAV=['avevo','avevi','aveva','avevamo','avevate','avevano'],IES=['ero','eri','era','eravamo','eravate','erano'];
 const agree=(pp,s)=>{const pl=s[1]>=3,g=s[2],b=pp.slice(0,-1);if(g==='x')return [b+(pl?'i':'o'),b+(pl?'e':'a')];return [b+(pl?(g==='f'?'e':'i'):(g==='f'?'a':'o'))]};
 function F(k,s,v){const p=s[1];
  if(k==='PRES')return [pres(v,p)];if(k==='IMP')return [imp(v,p)];
  if(k==='FUT')return [futSt(v)+['ò','ai','à','emo','ete','anno'][p]];if(k==='COND')return [futSt(v)+['ei','esti','ebbe','emmo','este','ebbero'][p]];
  if(k==='CONG')return [v.cong?v.cong[p]:join(stem(v),(cl(v)==='are'?['i','i','i','iamo','iate','ino']:cl(v)==='isc'?['isca','isca','isca','iamo','iate','iscano']:['a','a','a','iamo','iate','ano'])[p],cl(v)==='are')];
  const aux=(k==='PP'?(v.a==='e'?ES:AV):(v.a==='e'?IES:IAV))[p];if(v.a!=='e')return [aux+' '+v.pp];
  const ag=agree(v.pp,s);return ag.length>1?[aux+' '+ag[0]+'/'+ag[1].slice(-1),...ag.map(x=>aux+' '+x)]:[aux+' '+ag[0]]}
 const sIn=s=>/^(Marco|Giulia)$/.test(s[0])?s[0]:s[0][0].toLowerCase()+s[0].slice(1);
 const fill=(fr,s,slot,v)=>gsent(fr.t.replace('{S}',sIn(s)).replace('{V}',slot).replace('{O}',v.o));
 function ctx(k,avoid){const fs=TK[k].frames.filter(f=>!avoid||!(f.ex||[]).includes(avoid));if(!fs.length)return null;const fr=gpick(fs);const v=gpick(GB.verbs.filter(x=>!fr.g||x.g.includes(fr.g)));const s=fr.s||gpick(GB.subjects.filter(x=>!fr.ns||x[1]!==0));const f=F(k,s,v);return {k,fr,v,s,ans:f[0],acc:f.length>1?f.slice(1).concat(f[0]):f}}
 const forms=(c,ks)=>[...new Set(ks.filter(x=>x!==c.k&&!(c.fr.ex||[]).includes(x)).map(x=>F(x,c.s,c.v)[0]))].filter(f=>f!==c.ans);
 const why=c=>`${TK[c.k].n}: ${TK[c.k].why} ✔ ${fill(c.fr,c.s,c.ans,c.v)}`;
 function item(k,pool,type){const pair=pool.length===2;const avoid=pair?pool.find(x=>x!==k):null;
  type=type||gpick(pair?['mc','mc','mc','gap','which','tf','name','fix']:['mc','mc','gap','gap','which','tf','name','fix','neg']);
  let c=ctx(k,avoid);if(!c&&pair){k=avoid;c=ctx(k,pool.find(x=>x!==k))}if(!c)return null;const wk=pair?pool:KS,wf=forms(c,wk);
  const gq=fill(c.fr,c.s,`___ (${c.v.i})`,c.v),full=f=>fill(c.fr,c.s,f,c.v);
  if(type==='mc')return gmc(gq,c.ans,wf,why(c));if(type==='gap')return ggap(gq,c.acc,why(c));
  if(type==='which')return gmc('Quale frase è corretta?',full(c.ans),wf.map(full),why(c));
  if(type==='tf'){if(!wf.length)return ggap(gq,c.acc,why(c));const ok=Math.random()<.5;return gtf(`Vero o falso? La frase è corretta:\n«${full(ok?c.ans:gpick(wf))}»`,ok,why(c))}
  if(type==='name')return gmc(`Quale tempo verbale è usato?\n«${full(c.ans)}»`,TK[c.k].n,wk.filter(x=>x!==c.k&&!(c.fr.ex||[]).includes(x)).map(x=>TK[x].n),TK[c.k].why);
  if(type==='neg'){const a=c.acc.map(f=>full('non '+f));return ggap(`Rendi negativa la frase:\n«${full(c.ans)}»`,a,'Olumsuz: fiilden önce non. ✔ '+a[0])}
  if(!wf.length)return ggap(gq,c.acc,why(c));return ggap(`Correggi l'errore. Scrivi tutta la frase:\n«${full(gpick(wf))}»`,c.acc.map(full),why(c))}
 const N=GB.nouns;
 function artItem(){const n=gpick(N);const k=gpick(['d','i','p']);
  if(k==='d')return gmc(`Articolo determinativo: ___ ${n[0]}`,n[1],['il','lo','la',"l'"],'il/lo/la/l\': lo → s+consonante, z, ps, gn, y; l\' → vocale.');
  if(k==='i')return gmc(`Articolo indeterminativo: ___ ${n[0]}`,n[2],['un','uno','una',"un'"],"un/uno/una/un': uno → s+consonante, z, ps, gn; un' → femminile + vocale.");
  return gmc(`Plurale: ___ ${n[3]}`,n[4],['i','gli','le'],'i (il), gli (lo/l\' maschile), le (femminile).',3)}
 function prepItem(){const n=gpick(N);const ps=Object.keys(GB.prepArt);const p=gpick(ps);const pl=Math.random()<.4;const art=pl?n[4]:n[1];const r=GB.prepArt[p][art];if(!r)return null;const nn=pl?n[3]:n[0];
  const w=ps.filter(x=>x!==p).map(x=>GB.prepArt[x][art]).concat(Object.values(GB.prepArt[p]).filter(x=>x!==r));
  return Math.random()<.65?gmc(`${p} + ${art}${art.endsWith("'")?'':' '}${nn} → ___ ${nn}`,r,w,`${p} + ${art} = ${r}`):ggap(`${p} + ${art}${art.endsWith("'")?'':' '}${nn} → ___ ${nn}`,[r],`${p} + ${art} = ${r}`)}
 function eaItem(){const s=gpick(GB.subjects);const e=Math.random()<.5;const p=s[1];const ctxs=e?['a casa','stanchi oggi','in classe','al cinema']:['fame','un cane','sedici anni','molti amici'];const c=gpick(ctxs);const A=e?GB.essere:GB.avere;
  const ctxF=e&&c==='stanchi oggi'?(s[1]>=3?(s[2]==='f'?'stanche oggi':'stanchi oggi'):(s[2]==='f'?'stanca oggi':'stanco oggi')):c;
  return gmc(`${gsent(sIn(s)+' ___ ('+(e?'essere':'avere')+') '+ctxF+'.')}`,A[p],A.concat(e?GB.avere:GB.essere).filter(x=>x!==A[p]),`${e?'essere':'avere'}: ${A.join(', ')}`)}
 function plurItem(){const n=gpick(N.filter(x=>x[0]!==x[3]||Math.random()<.3));const w=[n[0].replace(/[aeo]$/,'i'),n[0].replace(/[aeio]$/,'e'),n[0]+'s',n[0]];return gmc(`Plurale di «${n[0]}»?`,n[3],w,`${n[0]} → ${n[3]}`)}
 const cats=[];const add=(id,title,grp,fn)=>cats.push({id,title,grp,fn});
 add('itense:all','Tutti i tempi verbali','Tempi verbali',()=>item(gpick(KS),KS));
 T.forEach(t=>add('itense:'+t.k,t.n,'Tempi verbali',()=>item(t.k,KS)));
 add('ivs:all','Confronti: coppie a caso','Confronti tra tempi',()=>{const a=gpick(KS),b=gpick(KS.filter(x=>x!==a));return item(gpick([a,b]),[a,b])});
 for(let i=0;i<KS.length;i++)for(let j=i+1;j<KS.length;j++){const a=KS[i],b=KS[j];add(`ivs:${a}-${b}`,`${TK[a].n} vs ${TK[b].n}`,'Confronti tra tempi',()=>item(gpick([a,b]),[a,b]))}
 add('iart','Articoli','Altra grammatica',artItem);add('iprep','Preposizioni articolate','Altra grammatica',prepItem);add('iea','Essere e avere','Altra grammatica',eaItem);add('iplur','Plurali','Altra grammatica',plurItem);
 const MAP=[[/congiuntivo/i,'itense:CONG'],[/condizionale/i,'itense:COND'],[/futuro vs condizionale/i,'ivs:FUT-COND'],[/passato prossimo vs imperfetto/i,'ivs:PP-IMP'],[/trapassato/i,'itense:TRAP'],[/passato prossimo|participi/i,'itense:PP'],[/imperfetto/i,'itense:IMP'],[/futuro/i,'itense:FUT'],[/presente/i,'itense:PRES'],[/articoli/i,'iart'],[/preposizioni articolate/i,'iprep'],[/essere e avere|essere vs avere/i,'iea'],[/nomi/i,'iplur']];
 const forTitle=t=>{const m=MAP.find(([re])=>re.test(t));return m?m[1]:null};
 return {cats,forTitle,F,item}})();
/* ---------- knowledge banks (trivia, literature, words) ---------- */
const GKB=(()=>{const L=GB.lit||[];
 function litItem(){const x=gpick(L);const [a,w,ty,per]=x;const k=gpick(['who','what','type','period','tf']);
  if(k==='who')return gmc(GIT?`Chi ha scritto «${w}»?`:`Who wrote “${w}”?`,a,L.filter(y=>y[0]!==a).map(y=>y[0]),`${a}: ${w} (${ty}, ${per})`);
  if(k==='what')return gmc(GIT?`Quale opera è di ${a}?`:`Which work is by ${a}?`,w,L.filter(y=>y[0]!==a).map(y=>y[1]),`${a}: ${w}`);
  if(k==='type'){const tys=[...new Set(L.map(y=>y[2]))].filter(t=>t!==ty);return gmc(GIT?`«${w}» di ${a} è…`:`“${w}” by ${a} is a…`,ty,tys,`${w}: ${ty}`)}
  if(k==='period'){const ps=[...new Set(L.map(y=>y[3]))].filter(t=>t!==per);return gmc(GIT?`A quale periodo appartiene «${w}» (${a})?`:`Which period does “${w}” (${a}) belong to?`,per,ps,`${a}: ${per}`)}
  const ok=Math.random()<.5;const au=ok?a:gpick(L.filter(y=>y[0]!==a))[0];return gtf(`${TFQ}\n${GIT?`«${w}» è stato scritto da ${au}.`:`“${w}” was written by ${au}.`}`,ok,`${a}: ${w}`)}
 const tri=[];const add=(cat,lv,q,a,w,talk)=>tri.push([cat,lv,q,a,w,talk||'']);
 if(!GIT&&GB.capitals){const C=GB.capitals;C.forEach(([c,k])=>{add('Geography','A2',`What is the capital of ${c}?`,k,shuffle(C.filter(x=>x[1]!==k)).slice(0,3).map(x=>x[1]),`Have you been to ${k}? What do you know about it?`);add('Geography','A2',`${k} is the capital of…`,c,shuffle(C.filter(x=>x[0]!==c)).slice(0,3).map(x=>x[0]),`Would you like to visit ${c}? Why?`)});
  GB.nation.forEach(([c,n,l])=>{add('People & languages','A1',`A person from ${c} is…`,n,shuffle(GB.nation.filter(x=>x[1]!==n)).slice(0,3).map(x=>x[1]),'Do you know anyone from another country?');add('People & languages','A2',`Which language(s) do people speak in ${c}?`,l,shuffle([...new Set(GB.nation.map(x=>x[2]))].filter(x=>x!==l)).slice(0,3),'Which languages would you like to learn?')});
  GB.animals.forEach(([a,b,s])=>{add('Animals','A1',`A baby ${a} is called a…`,b,shuffle(GB.animals.filter(x=>x[1]!==b)).slice(0,3).map(x=>x[1]),'What is your favourite baby animal?');add('Animals','A2',`Which sound does a ${a} make? It…`,s,shuffle([...new Set(GB.animals.map(x=>x[2]))].filter(x=>x!==s)).slice(0,3),'Can you make the sound of three animals?')});
  GB.opposites.forEach(([a,b])=>add('Words','A2',`What is the opposite of “${a}”?`,b,shuffle(GB.opposites.filter(x=>x[1]!==b)).slice(0,3).map(x=>x[1]),`Make a sentence with “${a}” and “${b}”.`));
  GB.synonyms.forEach(([a,b])=>add('Words','B1',`Which word means almost the same as “${a}”?`,b,shuffle(GB.synonyms.filter(x=>x[1]!==b)).slice(0,3).map(x=>x[1]),`Which word is more formal: ${a} or ${b}?`));
  GB.sciences.forEach(([d,s])=>add('Science','B1',`What do we call ${d}?`,s,shuffle(GB.sciences.filter(x=>x[1]!==s)).slice(0,3).map(x=>x[1]),'Which science would you like to study?'));
  GB.jobs.forEach(([d,j])=>add('Jobs','A2',`What do we call ${d}?`,j,shuffle(GB.jobs.filter(x=>x[1]!==j)).slice(0,3).map(x=>x[1]),'Would you like to do this job? Why?'));
  GB.bodyword.forEach(([q,a])=>add('Body','Pre-A1',q,a,shuffle(GB.bodyword.filter(x=>x[1]!==a)).slice(0,3).map(x=>x[1]),'Point to it and say it!'));
  GB.colours.forEach(([m,c])=>add('Colours','Pre-A1',`What colour do you get when you mix ${m}?`,c,shuffle(GB.colours.filter(x=>x[1]!==c)).slice(0,3).map(x=>x[1]),'What is your favourite colour?'));
  GB.numbers.forEach(([n,w])=>add('Numbers','Pre-A1',`How do you write ${n} in words?`,w,shuffle(GB.numbers.filter(x=>x[1]!==w)).slice(0,3).map(x=>x[1]),'Count from one to twenty!'));
  GB.ordinals.forEach(([n,w])=>add('Numbers','A1',`How do you say the ordinal number ${n}${n%10===1&&n!==11?'st':n%10===2&&n!==12?'nd':n%10===3&&n!==13?'rd':'th'} in words?`,w,shuffle(GB.ordinals.filter(x=>x[1]!==w)).slice(0,3).map(x=>x[1]),'When is your birthday? Say the date.'))}
 if(NON_EN&&GB.trivia)GB.trivia.forEach(t=>tri.push(t));
 return {litItem,tri}})();
/* ---------- categories ---------- */
const GC={},GCAT=[];
const gcat=(id,title,grp,fn)=>{GC[id]=fn;GCAT.push({id,title,grp})};
const allTopics=f=>U.concat(LU).filter(f).flatMap(u=>u.topics);
const gFromTopics=(f)=>()=>{const ts=allTopics(f).filter(t=>t.q&&t.q.length);if(!ts.length)return null;const t=gpick(ts);return gVariant(gpick(t.q),t.q)};
function gIpa(){const W=(PH.words||[]).filter(w=>w[1]);if(W.length<4)return null;const [w,i]=gpick(W);const k=gpick(['w2i','i2w','tf','snd']);
 if(k==='w2i')return gmc(GIT?`Trascrizione IPA di «${w}»?`:`Which is the IPA for “${w}”?`,i,W.filter(x=>x[1]!==i).sort((a,b)=>Math.abs(a[1].length-i.length)-Math.abs(b[1].length-i.length)).slice(0,8).map(x=>x[1]),`${w} = ${i}`);
 if(k==='i2w')return gmc(GIT?`Quale parola è ${i}?`:`Which word is ${i}?`,w,shuffle(W.filter(x=>x[0]!==w)).slice(0,6).map(x=>x[0]),`${w} = ${i}`);
 if(k==='tf'){const ok=Math.random()<.5;const o=ok?i:gpick(W.filter(x=>x[1]!==i))[1];return gtf(`${TFQ}\n${w} = ${o}`,ok,`${w} = ${i}`)}
 const S=(PH.sounds||[]).filter(s=>s.s);if(!S.length)return null;const s=gpick(S);const has=W.filter(x=>x[1].replace(/[\/ˈˌ]/g,'').includes(s.s.replace(/[\/]/g,'')));const no=W.filter(x=>!x[1].replace(/[\/ˈˌ]/g,'').includes(s.s.replace(/[\/]/g,'')));if(!has.length||no.length<3)return null;const r=gpick(has);
 return gmc(GIT?`Quale parola contiene il suono /${s.s}/?`:`Which word contains the sound /${s.s}/?`,r[0],shuffle(no).slice(0,3).map(x=>x[0]),`${r[0]} = ${r[1]}`)}
function gVocab(){const Ls=V;if(!Ls.length)return null;const L=gpick(Ls);const st=gpick(L.sets);const W=st.w;const w=gpick(W);const en=String(w[0]).replace(/\s*\(v\)$/,'').split('→').pop().trim(),tr=w[1];const k=gpick(['e2t','t2e','spell','ex','scr']);const oth=shuffle(L.sets.flatMap(s=>s.w).filter(x=>x!==w)).slice(0,8);
 if(k==='e2t')return gmc(GIT?`Che cosa significa «${en}»?`:`What does “${en}” mean?`,tr,oth.map(x=>x[1]),w[2]||'');
 if(k==='t2e')return gmc(GIT?`Come si dice «${tr}» in italiano?`:`“${tr}” in English?`,en,oth.map(x=>String(x[0]).replace(/\s*\(v\)$/,'').split('→').pop().trim()),w[2]||'');
 if(k==='spell'&&!en.includes('/'))return ggap(`${tr} → ${en[0]}${' _'.repeat(Math.max(1,en.length-1))}`,[en],w[2]||'');
 if(k==='ex'&&w[2]){const re=new RegExp('\\b'+en.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\w{0,3}','i');const m=String(w[2]).match(re);if(m)return gmc(String(w[2]).replace(re,'___'),m[0],oth.map(x=>String(x[0]).replace(/\s*\(v\)$/,'').split('→').pop().trim()),`${en} = ${tr}`)}
 if(en.length>3&&!/[\s/]/.test(en)){let s=en;for(let i=0;i<5&&s===en;i++)s=shuffle(en.split('')).join('');return ggap(`${GIT?'Riordina le lettere':'Unscramble'}: ${s.toUpperCase()} (${tr})`,[en],w[2]||'')}
 return gmc(GIT?`Che cosa significa «${en}»?`:`What does “${en}” mean?`,tr,oth.map(x=>x[1]),w[2]||'')}
const FNg=SPK.fun||{facts:[],trivia:[]};
function gFacts(){const f=gpick(FNg.facts||[]);if(!f)return null;const k=gpick(['mc','tf','tf','read']);
 if(k==='mc')return gmc(f[1],f[2],f[3],f[0]);if(k==='read')return gmc(`${f[0]}\n\n${f[1]}`,f[2],f[3],f[0]);
 const ok=Math.random()<.5;return gtf(`${TFQ}\n${f[1]} → ${ok?f[2]:gpick(f[3])}`,ok,f[0])}
function gTrivia2(){const all=(FNg.trivia||[]).concat(GKB.tri);const t=gpick(all);if(!t)return null;if(Math.random()<.75)return gmc(`[${t[0]}] ${t[2]}`,t[3],t[4],t[5]||'');const ok=Math.random()<.5;return gtf(`${TFQ}\n${t[2]} → ${ok?t[3]:gpick(t[4])}`,ok,(GIT?'Risposta: ':'Answer: ')+t[3])}
function gIdiom(){const I=SPK.idioms||[];if(I.length<4)return null;const x=gpick(I);const en=s=>s[3].split(' / ')[0];const o=I.filter(y=>y!==x);const k=gpick(['t2e','e2t','lit','gap']);
 if(k==='t2e')return gmc(GIT?`In italiano: «${x[2]}»?`:`English for “${x[2]}”?`,en(x),o.map(en),x[5]);
 if(k==='e2t')return gmc(`“${en(x)}” → ?`,x[2],o.map(y=>y[2]),x[5]);
 if(k==='lit')return gmc(`😂 ${x[4]} → ?`,x[2],o.map(y=>y[2]),x[3]);
 const ws=en(x).replace(/[!.?,]/g,'').split(/\s+/).filter(z=>z.length>3);if(!ws.length)return gmc(`“${en(x)}” → ?`,x[2],o.map(y=>y[2]),x[5]);const k2=gpick(ws);return ggap(`${x[2]} → ${en(x).replace(k2,'_____')}`,[k2],x[3])}
const isLit=u=>u.lit,isExam=u=>u.exam,isLing=u=>u.ling&&!u.lit&&!u.exam,isGram=u=>!u.ling;
if(GEN_EN){const E=GEN_EN;
 gcat('tense:all','All tenses mixed','Tenses',()=>E.item(gpick(E.KS),E.KS));
 E.T.forEach(t=>gcat('tense:'+t.k,t.n,'Tenses',()=>E.item(t.k,E.KS)));
 gcat('vs:all','Tense vs tense: random pairs','Tense comparisons',()=>{const a=gpick(E.KS);const b=gpick(E.KS.filter(x=>x!==a));return E.item(gpick([a,b]),[a,b])});
 for(let i=0;i<E.KS.length;i++)for(let j=i+1;j<E.KS.length;j++){const a=E.KS[i],b=E.KS[j];gcat(`vs:${a}-${b}`,`${E.TK[a].n} vs ${E.TK[b].n}`,'Tense comparisons',()=>E.item(gpick([a,b]),[a,b]))}
 gcat('pass','Passive voice','More grammar',E.passiveItem);gcat('cond','Conditionals (0, 1, 2, 3)','More grammar',E.condItem);gcat('rel','Relative clauses','More grammar',E.relItem);gcat('comp','Comparatives & superlatives','More grammar',E.compItem);
 gcat('irr','Irregular verbs (V1–V2–V3)','More grammar',E.irrItem);gcat('aan','a / an','More grammar',E.aanItem);gcat('prep','in / on / at (time)','More grammar',E.prepItem);gcat('plur','Plurals','More grammar',E.plurItem);gcat('mm','much / many','More grammar',E.mmItem);}
gcat('gram','All grammar topics (Excellence units)','Grammar',gFromTopics(isGram));
gcat('vocab',GIT?'Vocabolario (tutti i livelli)':'Vocabulary (all levels)','Words & culture',gVocab);
if(!GIT&&window.SPKMATCH)gcat('defs','English definitions → words','Words & culture',()=>{const L=SPKMATCH.words(V),q=L.length?SPKMATCH.defQuestion(gpick(L),L):null;return q&&gmc('Which word means: “'+q.q+'”?',q.a,q.o.filter(x=>x!==q.a),q.why)});
gcat('idioms',GIT?'Espressioni e modi di dire':'Idioms & expressions','Words & culture',gIdiom);
gcat('facts',GIT?'Curiosità':'Facts','Words & culture',gFacts);
gcat('trivia',GIT?'Trivia (cultura generale)':'Trivia (general knowledge)','Words & culture',gTrivia2);
gcat('lit',GIT?'Letteratura':'Literature (all)','Words & culture',()=>Math.random()<.45&&(GB.lit||[]).length?GKB.litItem():gFromTopics(isLit)());
if(LU.some(u=>/^lh/.test(u.id)))gcat('lith','History of English Literature','Words & culture',()=>Math.random()<.3?GKB.litItem():gFromTopics(u=>/^lh/.test(u.id))());
/* ---------- English & Turkish literature banks ---------- */
const GLIT=(()=>{const E=GB.el,TL=GB.tl;const o={};const un=a=>[...new Set(a)];
 if(E){const A=E.authors,C=E.chars,TM=E.terms,P=E.plays,Q=E.quotes,F=E.facts,PR=E.periods;
  o.author=()=>{const x=gpick(A);const [a,w,y,g,c,per]=x;const k=gpick(['who','what','year','genre','country','period','tf','tf2']);
   if(k==='who')return gmc(`Who wrote “${w}”?`,a,A.filter(z=>z[0]!==a).map(z=>z[0]),`${a}: ${w} (${y})`);
   if(k==='what')return gmc(`Which work is by ${a}?`,w,A.filter(z=>z[0]!==a).map(z=>z[1]),`${a}: ${w}`);
   if(k==='year')return gmc(`When was “${w}” (${a}) written or published?`,y,A.filter(z=>z[2]!==y&&z[5]!==per).map(z=>z[2]),`${w}: ${y}`);
   if(k==='genre')return gmc(`“${w}” by ${a} is…`,g,un(A.map(z=>z[3])).filter(z=>z!==g),`${w}: ${g}`);
   if(k==='country')return gmc(`Where is ${a} (author of “${w}”) from?`,c,un(A.map(z=>z[4])).filter(z=>z!==c&&!z.includes(c)&&!c.includes(z)),`${a}: ${c}`);
   if(k==='period')return gmc(`Which period or movement does “${w}” belong to?`,per,un(A.map(z=>z[5])).filter(z=>z!==per),`${w}: ${per}`);
   const ok=Math.random()<.5,au=ok?a:gpick(A.filter(z=>z[0]!==a))[0];return gtf(`${TFQ}\n“${w}” was written by ${au}.`,ok,`${a}: ${w}`)};
  o.char=()=>{const x=gpick(C);const k=gpick(['work','char','author','tf']);
   if(k==='work')return gmc(`In which work do we meet ${x[0]}?`,x[1],C.filter(z=>z[1]!==x[1]).map(z=>z[1]),`${x[0]}: ${x[1]} (${x[2]})`);
   if(k==='char')return gmc(`Which character appears in “${x[1]}”?`,x[0],C.filter(z=>z[1]!==x[1]).map(z=>z[0]),`${x[0]}: ${x[1]}`);
   if(k==='author')return gmc(`Who created the character ${x[0]}?`,x[2],un(C.map(z=>z[2])).filter(z=>z!==x[2]),`${x[0]}: ${x[1]}`);
   const ok=Math.random()<.5,w=ok?x[1]:gpick(C.filter(z=>z[1]!==x[1]))[1];return gtf(`${TFQ}\n${x[0]} is a character in “${w}”.`,ok,`${x[0]}: ${x[1]}`)};
  o.term=g=>()=>{const L=g?TM.filter(z=>z[2]===g):TM;const x=gpick(L);const k=gpick(['t2d','d2t','d2t','tf','gap']);const pool=TM.filter(z=>z[0]!==x[0]);
   if(k==='t2d')return gmc(`What is “${x[0]}”?`,x[1],(g?pool.filter(z=>z[2]===g):pool).map(z=>z[1]).concat(pool.map(z=>z[1])).slice(0,30),`${x[0]}: ${x[1]}`);
   if(k==='d2t')return gmc(`Which term means: ${x[1]}?`,x[0],(g?pool.filter(z=>z[2]===g):pool).map(z=>z[0]).concat(pool.map(z=>z[0])).slice(0,30),`${x[0]}: ${x[1]}`);
   if(k==='gap'&&!/[()]/.test(x[0]))return ggap(`${x[1]} = ___`,[x[0]],`${x[0]}: ${x[1]}`);
   const ok=Math.random()<.5,d=ok?x[1]:gpick(pool)[1];return gtf(`${TFQ}\n${x[0]} = ${d}`,ok,`${x[0]}: ${x[1]}`)};
  o.poetry=()=>{const k=gpick(['foot','foot2','meter','meter2','stanza','stanza2','form','form2','rhyme','rhyme2','term']);
   if(k==='foot'){const f=gpick(E.feet);return gmc(`Which foot has the pattern ${f[1]}?`,f[0],E.feet.filter(z=>z!==f).map(z=>z[0]),`${f[0]}: ${f[1]}, e.g. ${f[2]}`)}
   if(k==='foot2'){const f=gpick(E.feet.slice(0,5));const ex=f[2].split(',')[0].trim();return gmc(`Which foot is the word “${ex}”?`,f[0],E.feet.filter(z=>z!==f).map(z=>z[0]),`${ex} = ${f[1]}`)}
   if(k==='meter'){const m=gpick(E.meters);return gmc(`A line with ${m[1]} feet is called…`,m[0],E.meters.filter(z=>z!==m).map(z=>z[0]),`${m[0]} = ${m[1]} feet`)}
   if(k==='meter2'){const m=gpick(E.meters.slice(2,6));const f=gpick(E.feet.slice(0,4));return ggap(`${f[3][0].toUpperCase()+f[3].slice(1)} ${m[0]}: how many syllables in a regular line? (${f[1]} × ${m[1]})`,[String(m[1]*f[1].split(' ')[0].length*0+m[1]*(f[1].match(/[x\/]/g)||[]).length)],`${m[1]} feet × ${(f[1].match(/[x\/]/g)||[]).length} syllables`)}
   if(k==='stanza'){const s=gpick(E.stanzas);return gmc(`A stanza of ${s[1]} lines is a…`,s[0],E.stanzas.filter(z=>z!==s).map(z=>z[0]),`${s[0]} = ${s[1]} lines`)}
   if(k==='stanza2'){const s=gpick(E.stanzas);return gmc(`How many lines does a ${s[0]} have?`,String(s[1]),E.stanzas.filter(z=>z!==s).map(z=>String(z[1])),`${s[0]} = ${s[1]} lines`)}
   if(k==='form'){const f=gpick(E.forms);return gmc(`Which form is this: ${f[1]}?`,f[0],E.forms.filter(z=>z!==f).map(z=>z[0]),`${f[0]}: ${f[1]}`)}
   if(k==='form2'){const f=gpick(E.forms);return gmc(`What is a ${f[0]}?`,f[1],E.forms.filter(z=>z!==f).map(z=>z[1]),`${f[0]}: ${f[1]}`)}
   if(k==='rhyme'){const r=gpick(E.rhymes);return gmc(`“${r[1]}” is an example of…`,r[0],E.rhymes.filter(z=>z!==r).map(z=>z[0]),`${r[0]}: ${r[2]}`)}
   if(k==='rhyme2'){const r=gpick(E.rhymes);return gmc(`What is ${r[0]}?`,r[2],E.rhymes.filter(z=>z!==r).map(z=>z[2]),`${r[0]}: ${r[1]}`)}
   return o.term(gpick(['sound','form','figure']))()};
  o.drama=()=>{const k=gpick(['who','what','move','year','tf','term']);const x=gpick(P);
   if(k==='who')return gmc(`Who wrote the play “${x[1]}”?`,x[0],P.filter(z=>z[0]!==x[0]).map(z=>z[0]),`${x[0]}: ${x[1]} (${x[3]})`);
   if(k==='what')return gmc(`Which play is by ${x[0]}?`,x[1],P.filter(z=>z[0]!==x[0]).map(z=>z[1]),`${x[0]}: ${x[1]}`);
   if(k==='move')return gmc(`“${x[1]}” (${x[0]}) belongs to…`,x[2],un(P.map(z=>z[2])).filter(z=>z!==x[2]),`${x[1]}: ${x[2]}`);
   if(k==='year')return gmc(`When was “${x[1]}” first staged or written?`,x[3],un(P.map(z=>z[3])).filter(z=>z!==x[3]),`${x[1]}: ${x[3]}`);
   if(k==='tf'){const ok=Math.random()<.5,a=ok?x[0]:gpick(P.filter(z=>z[0]!==x[0]))[0];return gtf(`${TFQ}\n${a} wrote “${x[1]}”.`,ok,`${x[0]}: ${x[1]}`)}
   return o.term('drama')()};
  o.quote=()=>{const x=gpick(Q);const k=gpick(['who','work','tf']);
   if(k==='who')return gmc(`Who wrote this line?\n${x[0]}`,x[1],un(Q.map(z=>z[1])).filter(z=>z!==x[1]),`${x[1]}, ${x[2]}`);
   if(k==='work')return gmc(`Which work is this line from?\n${x[0]}`,x[2],Q.filter(z=>z[2]!==x[2]).map(z=>z[2]),`${x[1]}, ${x[2]}`);
   const ok=Math.random()<.5,a=ok?x[1]:gpick(Q.filter(z=>z[1]!==x[1]))[1];return gtf(`${TFQ}\n${x[0]} — ${a}`,ok,`${x[1]}, ${x[2]}`)};
  o.fact=()=>{const x=gpick(F);if(Math.random()<.8)return gmc(x[0],x[1],x[2],x[1]);const ok=Math.random()<.5;return gtf(`${TFQ}\n${x[0]} → ${ok?x[1]:gpick(x[2])}`,ok,x[1])};
  o.period=()=>{const x=gpick(PR);const k=gpick(['date','focus','genre','writers','tf']);
   if(k==='date')return gmc(`When was the ${x[0]} period?`,x[1],PR.filter(z=>z!==x).map(z=>z[1]),`${x[0]}: ${x[1]}`);
   if(k==='focus')return gmc(`Which period focuses on ${x[2]}?`,x[0],PR.filter(z=>z!==x).map(z=>z[0]),`${x[0]}: ${x[2]}`);
   if(k==='genre')return gmc(`The typical genre of the ${x[0]} period is…`,x[3],PR.filter(z=>z!==x).map(z=>z[3]),`${x[0]}: ${x[3]}`);
   if(k==='writers')return gmc(`${x[4]}: which period?`,x[0],PR.filter(z=>z!==x).map(z=>z[0]),`${x[0]}: ${x[4]}`);
   const y=gpick(PR),ok=y===x||Math.random()<.4;const z=ok?x:y;return gtf(`${TFQ}\nThe ${x[0]} period focuses on ${z[2]}.`,z===x,`${x[0]}: ${x[2]}`)}}
 if(TL){const W=TL.works,FG=TL.figures,MV=TL.moves,FM=TL.forms,PS=TL.prose,FI=TL.firsts;
  o.twork=()=>{const x=gpick(W);const k=gpick(['who','what','period','type','tf']);
   if(k==='who')return gmc(LQ(`Who wrote “${x[1]}”? (Kimin eseri?)`,`“${x[1]}” kimin eseridir?`),x[0],un(W.map(z=>z[0])).filter(z=>z!==x[0]),`${x[0]}: ${x[1]} (${x[2]})`);
   if(k==='what')return gmc(LQ(`Which work is by ${x[0]}?`,`Hangisi ${x[0]} tarafından yazılmıştır?`),x[1],W.filter(z=>z[0]!==x[0]).map(z=>z[1]),`${x[0]}: ${x[1]}`);
   if(k==='period')return gmc(LQ(`“${x[1]}” (${x[0]}) belongs to which period?`,`“${x[1]}” (${x[0]}) hangi döneme aittir?`),x[2],un(W.map(z=>z[2])).filter(z=>z!==x[2]),`${x[1]}: ${x[2]}`);
   if(k==='type')return gmc(LQ(`What kind of work is “${x[1]}”? (Türü nedir?)`,`“${x[1]}” hangi türdedir?`),x[3],un(W.map(z=>z[3])).filter(z=>z!==x[3]),`${x[1]}: ${x[3]}`);
   const ok=Math.random()<.5,a=ok?x[0]:gpick(W.filter(z=>z[0]!==x[0]))[0];return gtf(`${LQ(TFQ,'Doğru mu, yanlış mı?')}\n“${x[1]}” ${a} tarafından yazılmıştır.`,ok,`${x[0]}: ${x[1]}`)};
  o.tfig=()=>{const x=gpick(FG);const k=gpick(['fig','fig','en','tf']);const fs=un(FG.map(z=>z[1]));
   if(k==='fig')return gmc(`${LQ('Hangi söz sanatı var? (Which figure of speech?)','Hangi söz sanatı var?')}\n“${x[0]}”`,x[1],fs.filter(z=>z!==x[1]),`${x[1]} = ${x[2]}`);
   if(k==='en')return gmc(`What is “${x[1]}” in English?`,x[2],un(FG.map(z=>z[2])).filter(z=>z!==x[2]),`${x[1]} = ${x[2]}`);
   const ok=Math.random()<.5,f=ok?x[1]:gpick(fs.filter(z=>z!==x[1]));return gtf(`${LQ(TFQ,'Doğru mu, yanlış mı?')}\n“${x[0]}” → ${f}`,ok,`${x[1]}`)};
  o.tmove=()=>{const x=gpick(MV);const k=gpick(['feat','rep','rep2','tf']);
   if(k==='feat')return gmc(`Hangi akım? “${x[1]}”`,x[0],MV.filter(z=>z!==x).map(z=>z[0]),`${x[0]}: ${x[1]} (${x[2]})`);
   if(k==='rep')return gmc(LQ(`${x[2]} is a key name of which movement?`,`${x[2]} hangi akımın temsilcisidir?`),x[0],MV.filter(z=>z!==x).map(z=>z[0]),`${x[0]}: ${x[2]}`);
   if(k==='rep2')return gmc(LQ(`Who represents ${x[0]}?`,`${x[0]} akımının temsilcisi kimdir?`),x[2],MV.filter(z=>z!==x).map(z=>z[2]),`${x[0]}: ${x[2]}`);
   const y=gpick(MV);return gtf(`${LQ(TFQ,'Doğru mu, yanlış mı?')}\n${x[0]}: ${y[1]}`,y===x,`${x[0]}: ${x[1]}`)};
  o.tform=()=>{const x=gpick(FM);const k=gpick(['name','desc','trad','tf']);
   if(k==='name')return gmc(`Hangi nazım biçimi? “${x[1]}”`,x[0],FM.filter(z=>z!==x).map(z=>z[0]),`${x[0]}: ${x[1]} (${x[2]})`);
   if(k==='desc')return gmc(LQ(`What is a ${x[0]}?`,`${x[0]} nedir?`),x[1],FM.filter(z=>z!==x).map(z=>z[1]),`${x[0]}: ${x[1]}`);
   if(k==='trad')return gmc(LQ(`${x[0]} belongs to which tradition?`,`${x[0]} hangi geleneğe aittir?`),x[2],un(FM.map(z=>z[2])).filter(z=>z!==x[2]),`${x[0]}: ${x[2]}`);
   const y=gpick(FM);return gtf(`${LQ(TFQ,'Doğru mu, yanlış mı?')}\n${x[0]}: ${y[1]}`,y===x||y[1]===x[1],`${x[0]}: ${x[1]}`)};
  o.tprose=()=>{const x=gpick(PS);if(Math.random()<.5)return gmc(`Hangi düz yazı türü? “${x[1]}”`,x[0],PS.filter(z=>z!==x).map(z=>z[0]),`${x[0]}: ${x[1]}`);return gmc(LQ(`What is a ${x[0]}?`,`${x[0]} nedir?`),x[1],PS.filter(z=>z!==x).map(z=>z[1]),`${x[0]}: ${x[1]}`)};
  o.tfirst=()=>{const x=gpick(FI);if(Math.random()<.8)return gmc(LQ(`${x[0]} hangisidir? (Which is the first…?)`,`${x[0]} hangisidir?`),x[1],x[2],x[1]);const ok=Math.random()<.5;return gtf(`${LQ(TFQ,'Doğru mu, yanlış mı?')}\n${x[0]}: ${ok?x[1]:gpick(x[2])}`,ok,`${x[0]}: ${x[1]}`)}}
 return o})();
const isEL=u=>u.el,gTR=()=>store.get('tllang','en')==='tr',isTL=u=>u.tl&&!!u.trk===gTR(),LQ=(en,tr)=>gTR()?tr:en;
if(GLIT.author){gcat('elit','English Literature (whole course)','English Literature',()=>{const r=Math.random();return r<.35?gFromTopics(isEL)():gpick([GLIT.author,GLIT.char,GLIT.quote,GLIT.fact,GLIT.period,GLIT.poetry,GLIT.drama,GLIT.term()])()});
 gcat('el:authors','Authors & works','English Literature',GLIT.author);gcat('el:chars','Characters','English Literature',GLIT.char);gcat('el:quotes','Famous lines','English Literature',GLIT.quote);gcat('el:facts','Facts & firsts','English Literature',GLIT.fact);gcat('el:periods','Periods & key concepts','English Literature',()=>Math.random()<.5?GLIT.period():gFromTopics(u=>u.id==='el20')());
 gcat('el:poetry','Poetry toolkit (feet, meter, stanzas, rhyme)','English Literature',()=>Math.random()<.3?gFromTopics(u=>u.id==='el16')():GLIT.poetry());gcat('el:drama','History of British drama','English Literature',()=>Math.random()<.4?gFromTopics(u=>/^el1[789]$/.test(u.id))():GLIT.drama());gcat('el:terms','Literary terms & devices','English Literature',GLIT.term())}
if(GLIT.twork){gcat('tlit','Turkish Literature (whole course)','Turkish Literature',()=>Math.random()<.35?gFromTopics(isTL)():gpick([GLIT.twork,GLIT.twork,GLIT.tfig,GLIT.tmove,GLIT.tform,GLIT.tprose,GLIT.tfirst])());
 gcat('tl:works','Yazar ve eser (authors & works)','Turkish Literature',GLIT.twork);gcat('tl:figures','Söz sanatları (figures of speech)','Turkish Literature',()=>Math.random()<.3?gFromTopics(u=>u.id===(gTR()?'tr05':'tk05'))():GLIT.tfig());gcat('tl:moves','Edebî akımlar (movements)','Turkish Literature',GLIT.tmove);gcat('tl:forms','Nazım biçimleri (verse forms)','Turkish Literature',GLIT.tform);gcat('tl:prose','Düz yazı türleri (prose genres)','Turkish Literature',GLIT.tprose);gcat('tl:firsts','İlkler (firsts)','Turkish Literature',GLIT.tfirst)}
GCAT.filter(c=>c.grp==='Turkish Literature').forEach(c=>{const f=GC[c.id];GC[c.id]=()=>{const q=f();if(q&&gTR()){if(q[0]==='mc'&&q[2].length===2&&q[2][0]==='True')q[2]=['Doğru','Yanlış'];q[1]=String(q[1]).replace('(Type the answer)','(Cevabı yaz)').replace(/^True or false\?/,'Doğru mu, yanlış mı?')}return q}});
gcat('ipa',GIT?'IPA e suoni':'IPA & sounds','Sounds, linguistics & exams',gIpa);
gcat('ling',GIT?'Linguistica':'Linguistics & phonetics','Sounds, linguistics & exams',gFromTopics(isLing));
gcat('exam',GIT?'Esami':'Exams (YDS, YDT, Cambridge, IELTS)','Sounds, linguistics & exams',gFromTopics(isExam));
if(GEN_IT)GEN_IT.cats.forEach(c=>gcat(c.id,c.title,c.grp,c.fn));
gcat('mix',GIT?'Tutto mescolato':'Everything mixed','Mixed',()=>{const ks=GCAT.map(c=>c.id).filter(k=>k!=='mix'&&(!/^(i?tense|i?vs):/.test(k)||/:all$/.test(k)));return GC[gpick(ks)]()});
function genMake(id,n){const f=GC[id];if(!f)return [];const out=[],seen=new Set();let tries=0;while(out.length<n&&tries<n*12){tries++;let q=null;try{q=f()}catch(e){q=null}if(!q||!q[1]||seen.has(q[1]+'|'+(q[0]==='mc'?q[2].join():'')))continue;seen.add(q[1]+'|'+(q[0]==='mc'?q[2].join():''));out.push(q)}return out}
window.GEN={cats:GCAT,make:genMake,variant:gVariant,has:id=>!!GC[id]};
/* ---------- endless hub ---------- */
function endlessView(){const by={};GCAT.forEach(c=>{(by[c.grp]=by[c.grp]||[]).push(c)});
 const vs=by['Tense comparisons']||[],ivs=by['Confronti tra tempi']||[];
 const block=(g,cls)=>`<div class="sec"><h3>${esc(g)}</h3><div class="row">${by[g].map(c=>`<a class="btn sm ${cls||'alt'}" href="#q-g:${c.id}">${esc(c.title)}</a>`).join('')}</div></div>`;
 return `<a class="crumb" href="#practice">‹ Practice</a><h1>♾ ${GIT?'Pratica infinita':'Endless practice'}</h1><p class="muted">Sorular her seferinde yeniden üretilir: aynı kalıp, farklı özne, fiil, zaman ifadesi ve soru tipi (çoktan seçmeli, boşluk doldurma, doğru/yanlış, hatayı bul, olumsuz yap, soru yap, kelime sıralama…). Bitince "10 yeni soru" ile devam et, sorular tükenmez.</p>
 <div class="row sec"><a class="btn" href="#q-g:mix">♾ ${GIT?'Tutto mescolato':'Everything mixed'}</a>${GC['tense:all']?'<a class="btn" href="#q-g:tense:all">All tenses</a><a class="btn" href="#q-g:vs:all">Tense vs tense</a>':''}${GC['itense:all']?'<a class="btn" href="#q-g:itense:all">Tutti i tempi</a><a class="btn" href="#q-g:ivs:all">Confronti tra tempi</a>':''}<a class="btn alt" href="#play">🎮 Duel & tournament</a></div>
 ${Object.keys(by).filter(g=>g!=='Tense comparisons'&&g!=='Confronti tra tempi'&&g!=='Mixed').map(g=>block(g)).join('')}
 ${vs.length?`<div class="sec"><h3>Tense comparisons: every pair (${vs.length-1})</h3><p class="muted">12 zamanın birbirleriyle tüm karşılaştırmaları. Her soruda iki zamandan hangisinin doğru olduğunu seç.</p><div class="row">${vs.map(c=>`<a class="btn sm alt" href="#q-g:${c.id}">${esc(c.title)}</a>`).join('')}</div></div>`:''}
 ${ivs.length?`<div class="sec"><h3>Confronti tra tempi (${ivs.length-1})</h3><div class="row">${ivs.map(c=>`<a class="btn sm alt" href="#q-g:${c.id}">${esc(c.title)}</a>`).join('')}</div></div>`:''}`}
/* topic → generator mapping for topic quizzes */
const GMAP=GIT?[]:[[/present perfect continuous|present perfect progressive/i,'tense:PPC'],[/past perfect continuous/i,'tense:PaPC'],[/future perfect/i,'tense:FP'],[/future continuous/i,'tense:FC'],[/present perfect/i,'tense:PP'],[/past perfect/i,'tense:PaP'],[/past continuous|past progressive/i,'tense:PaC'],[/present continuous|present progressive/i,'tense:PC'],[/present simple|simple present/i,'tense:PS'],[/past simple|simple past/i,'tense:PaS'],[/going to/i,'tense:GOING'],[/\bwill\b|future simple|future tense/i,'tense:WILL'],[/passive/i,'pass'],[/conditional|if clause|if-clause/i,'cond'],[/relative/i,'rel'],[/comparative|superlative|comparison/i,'comp'],[/irregular/i,'irr'],[/much|many|quantifier/i,'mm'],[/\barticles?\b|a \/ an/i,'aan'],[/prepositions? of time/i,'prep'],[/plural/i,'plur']];
function genFor(title){const hits=[];GMAP.forEach(([re,id])=>{if(re.test(title)&&GC[id])hits.push(id)});const vsm=title.match(/(.+?)\s+vs\.?\s+(.+)/i);if(!GIT&&vsm&&GEN_EN){const k1=GMAP.find(([re,id])=>re.test(vsm[1])&&id.startsWith('tense:')),k2=GMAP.find(([re,id])=>re.test(vsm[2])&&id.startsWith('tense:'));if(k1&&k2&&k1[1]!==k2[1]){const a=k1[1].slice(6),b=k2[1].slice(6);const id=GC['vs:'+a+'-'+b]?'vs:'+a+'-'+b:'vs:'+b+'-'+a;if(GC[id])return [id]}}
 if(GEN_IT&&GEN_IT.forTitle){const x=GEN_IT.forTitle(title);if(x)hits.push(x)}return [...new Set(hits)].slice(0,2)}
const _sqG=startQuiz;startQuiz=function(key){
 if(key&&key.startsWith('g:')){const id=key.slice(2);const c=GCAT.find(x=>x.id===id);if(!c)return endlessView();const raw=genMake(id,10);Q={key,title:'♾ '+c.title,pool:applyMode(raw.map(q=>({q,tid:'g:'+id}))),i:0,res:[],answered:false,endless:1};return quizView()}
 const h=_sqG.apply(this,arguments);
 try{if(Q&&Q.key===key&&Q.pool&&Q.pool.length&&!/^(wq:|vs:|vsp:|vsc:|vl:|vlsp:|idm-|g:)/.test(key)){const [,t]=topicById(key);const u=U.concat(LU).find(x=>x.id===key);
  if(t||u||key==='mixed'||key==='litmix'||key==='lhmix'){const base=Q.pool.slice();const sib=base.map(p=>p.q);const extra=shuffle(base).slice(0,Math.ceil(base.length/2)).map(p=>({q:gVariant(p.q,sib),tid:p.tid}));
   const ids=t?genFor(t.title):u?[...new Set(u.topics.flatMap(x=>genFor(x.title)))].slice(0,3):[];const gen=ids.flatMap(id=>genMake(id,4).map(q=>({q,tid:t?t.id:'g:'+id})));
   const n=Math.max(base.length,Math.min(15,base.length+4));const seen=new Set();const all=shuffle(base.concat(applyMode(extra),applyMode(gen))).filter(p=>{const k=p.q[1]+'|'+p.q[0];if(seen.has(k))return false;seen.add(k);return true});Q.pool=all.slice(0,n);Q.i=0;Q.res=[];return quizView()}}}catch(e){}
 return h};
const _qeG=quizEnd;quizEnd=function(){const h=_qeG.apply(this,arguments);if(!Q)return h;return h+`<div class="row sec"><button class="btn" data-regen="1">♾ ${GIT?'10 nuove domande':'10 new questions'}</button><a class="btn alt" href="#endless">${GIT?'Pratica infinita':'Endless practice'}</a></div>`};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-regen]');if(b){e.preventDefault();route()}});
const _pmG=practiceMenu;practiceMenu=function(){const h=_pmG.apply(this,arguments);const box=`<div class="card sec" style="border:3px solid var(--coral)"><h2 style="margin-top:0">♾ ${GIT?'Pratica infinita':'Endless practice'}</h2><p class="muted">Her seferinde yeni üretilen sorular: ${GIT?'tempi verbali, confronti, articoli, preposizioni, IPA, letteratura, trivia…':'12 tense, 66 tense karşılaştırması (Present Simple vs Past Simple…), passive, conditionals, relative clauses, irregular verbs, facts, trivia, literature, IPA…'}</p><div class="row"><a class="btn" href="#endless">Open</a><a class="btn alt" href="#q-g:mix">♾ Mixed</a>${GC['vs:all']?'<a class="btn alt" href="#q-g:vs:all">Tense vs tense</a>':''}${GC['ivs:all']?'<a class="btn alt" href="#q-g:ivs:all">Confronti tra tempi</a>':''}<a class="btn alt" href="#play">🎮 Live game · Duel · Tournament</a></div></div>`;return h.replace('<div class="row sec">',box+'<div class="row sec">')};
/* ---------- speaking, writing, fun expansion ---------- */
(function(){const sl=GB.slots||{};
 const fillAll=(tpl,max)=>{const keys=[...new Set((tpl.match(/\{(\w+)\}/g)||[]).map(x=>x.slice(1,-1)))];if(!keys.length)return [tpl];const out=new Set();let n=0;
  while(out.size<max&&n<max*6){n++;let s=tpl;let ok=true;const used={};keys.forEach(k=>{const base=k.replace(/2$/,'').toLowerCase();const arr=sl[base];if(!arr){ok=false;return}let v=gpick(arr);if(Array.isArray(v))v=v.join(' and ');if(/2$/.test(k)){let t=0;while(v===used[base]&&t++<10)v=gpick(arr)}else used[base]=v;s=s.split('{'+k+'}').join(k[0]===k[0].toUpperCase()?gcap(v):v)});if(ok)out.add(s)}return [...out]};
 const okU=id=>id==='gen'||U.some(u=>u.id===id);
 const have=new Set(S.map(x=>x.q));
 (GB.spk||[]).forEach(([u,t,lv,tpl])=>{if(!okU(u))return;fillAll(tpl,24).forEach(q=>{if(!have.has(q)){have.add(q);S.push({u,t,q,lv,src:'gen'})}})});
 const uOf=(ty,lv)=>{const want=/C1|C2/.test(lv)&&U.some(u=>u.id==='adv')?'adv':/essay|for and against|opinion|saggio|argoment/i.test(ty)?'u8':/report|proposal|rapporto|proposta/i.test(ty)?'u4':/review|recensione/i.test(ty)?'u5':/description|sentences|frasi|descrizione/i.test(ty)?'u2':'u1';return (U.find(u=>u.id===want)||U[0]).id};
 const hw=new Set(W.map(x=>x.p));(GB.wr||[]).forEach(([lv,ty,w,tpl,h])=>fillAll(tpl,14).forEach(p=>{if(!GIT)p=p.replace(/ a app\b/,' an app').replace(/^("(?:Social media|Homework|Fast food|Public transport)) do /,'$1 does ').replace(/(What (?:social media|homework|fast food|public transport)) have /,'$1 has ');if(!hw.has(p)){hw.add(p);W.push({lv,ty,u:uOf(ty,lv),w,p,h})}}));
 const F=SPK.fun;if(F){F.funny=F.funny||[];const hf=new Set(F.funny.map(x=>x[1]));const addf=(lv,q)=>{if(!hf.has(q)){hf.add(q);F.funny.push([lv,q])}};
  const WY=GB.wyr||[];WY.forEach(([a,b])=>addf('A2',GIT?`Preferiresti ${a} o ${b}?`:`Would you rather ${a} or ${b}?`));const flat=WY.flat();for(let i=0;i<160;i++){const a=gpick(flat),b=gpick(flat);if(a!==b)addf(gpick(['A2','B1']),GIT?`Preferiresti ${a} o ${b}?`:`Would you rather ${a} or ${b}?`)}
  (GB.whatif||[]).forEach(q=>addf('B1',q));(GB.roles||[]).forEach(([a,b])=>{addf('B1',GIT?`Gioco di ruolo: tu sei ${a}, il tuo compagno è ${b}. Recitate una conversazione di 1 minuto.`:`Role-play: you are ${a} and your partner is ${b}. Act out a one-minute conversation.`);addf('B2',GIT?`Gioco di ruolo: tu sei ${b}, il tuo compagno è ${a}.`:`Role-play: you are ${b} and your partner is ${a}. Who wins the argument?`)});
  if(sl.thing&&sl.place&&sl.food)for(let i=0;i<120;i++)addf(gpick(['A2','B1','B2']),GIT?`Racconta una storia breve con: ${gpick(sl.thing)}, ${gpick(sl.place)} e ${gpick(sl.food)}.`:`Tell a short story that includes ${gpick(sl.thing)}, ${gpick(sl.place)} and ${gpick(sl.food)}.`);
  if(sl.invent)sl.invent.forEach(x=>addf('B1',GIT?`Sei un inventore: presenta ${x} alla classe in 30 secondi.`:`You are an inventor. Sell ${x} to the class in 30 seconds!`));
  F.twists=F.twists||[];const ht=new Set(F.twists);(GB.twists||[]).forEach(t=>{if(!ht.has(t)){ht.add(t);F.twists.push(t)}});
  F.trivia=F.trivia||[];if(!GIT){const h3=new Set(F.trivia.map(x=>x[2]));GKB.tri.forEach(t=>{if(!h3.has(t[2])){h3.add(t[2]);F.trivia.push(t)}})}}
})();
const _rtG=route;route=function(){const h=(location.hash||'').slice(1);if(h==='endless'){stopTimer&&stopTimer();app.innerHTML=endlessView();document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t==='practice'));window.scrollTo(0,0);return}return _rtG.apply(this,arguments)};
const _wcG=wCard;wCard=function(w){if(!U.find(x=>x.id===w.u))return `<span class="chip">${esc(w.lv)} · ${esc(w.ty)} · ${esc(w.w)}</span><div class="big">${esc(w.p)}</div><p class="muted">${esc(w.h||'')}</p>`;return _wcG(w)};
const _wvG=writeView;writeView=function(){const h=_wvG.apply(this,arguments);const full=WR.pool||[];if(full.length<=12)return h;const smp=shuffle(full).slice(0,12);const a=wheelSvg(full.map(w=>w.lv+' '+w.ty));WR.pool=smp;return h.replace(a,wheelSvg(smp.map(w=>w.lv+' '+w.ty))).replace('</h1>',` <span class="chip">${full.length} ${GIT?'tracce':'prompts'}</span></h1>`)};
/* GENX END */
/* GRAMX START */
/* GRAMX: grammar generators for the topics that had none, a separate endless practice for every grammar topic, no-repeat memory. */
(function(){if(GIT||!window.GEN)return;
const pk=gpick,cap=gcap,o={};
const seenK='gseen',seen=new Set(store.get(seenK,[]));
const remember=qs=>{qs.forEach(q=>seen.add(norm(q[1])));const a=[...seen];store.set(seenK,a.slice(-600))};
/* ----- bank items: [sentence with ___, right, [wrong...], why] → many question types ----- */
function fromBank(it){const [q,r,w,why]=it;const R=Array.isArray(r)?r:[r];const right=R[0];const fillS=x=>gsent(x==='–'?q.replace(/ ?___ ?/,m=>m.startsWith(' ')&&m.endsWith(' ')?' ':''):q.replace('___',x));
 const t=pk(['mc','mc','mc','gap','tf','which','fix']);
 if(t==='mc')return gmc(q,right,w,why);
 if(t==='gap'&&right!=='–'&&String(right).split(' ').length<=4)return ggap(q+(/\(.*\)/.test(q)?'':'\n(Type the missing word/s'+(/^\w{3,}$/.test(right)?' · starts with “'+right[0]+'”':'')+')'),R,why);
 if(t==='tf'){const ok=Math.random()<.5;return gtf(`${TFQ} This sentence is correct:\n“${fillS(ok?right:pk(w))}”`,ok,'✔ '+fillS(right)+(why?' · '+why:''))}
 if(t==='which')return gmc('Which sentence is correct?',fillS(right),w.map(fillS),why);
 if(t==='fix'){const bad=pk(w.filter(x=>x!=='–'));if(!bad||right==='–')return gmc(q,right,w,why);return ggap(`Find the mistake and write the correct word/s:\n“${fillS(bad)}”\n(${bad} → ?)`,R,why)}
 return gmc(q,right,w,why)}
const BK={};const bank=(id,items)=>{BK[id]=(BK[id]||[]).concat(items)};
const fromB=id=>()=>fromBank(pk(BK[id]));

/* ----- pronouns ----- */
const PR=[['Ali','he','him','his','his','himself',1],['Elif','she','her','her','hers','herself',1],['my parents','they','them','their','theirs','themselves',1],['my brother','he','him','his','his','himself',1],['our teacher','she','her','her','hers','herself',1],['Mr Brown','he','him','his','his','himself',1],['the students','they','them','their','theirs','themselves',1],['Zeynep and I','we','us','our','ours','ourselves',1],['I','I','me','my','mine','myself',0],['my best friend','she','her','her','hers','herself',1],['the twins','they','them','their','theirs','themselves',1],['Can','he','him','his','his','himself',1]];
const PT=[[2,'{N} needed help, so I helped ___.',1],[2,'{N} came to the party and everybody talked to ___.',1],[2,'I sent {N} a message, but nobody answered ___.',1],[3,'{N} couldn’t find ___ phone this morning.'],[3,'{N} cleaned ___ room on Saturday.'],[3,'{N} forgot ___ homework at home.'],[4,'{N} bought this bike last year. The bike is ___.'],[4,'Don’t touch that bag. It’s not yours, it’s ___ (= {N}’s).',1],[5,'{N} taught ___ to play the guitar.'],[5,'{N} looked at ___ in the mirror.'],[5,'{N} hurt ___ while cooking.'],[1,'Where is {N}? ___ left five minutes ago.',1],[1,'I phoned {N}, but ___ didn’t answer.',1]];
const FN=['','subject pronoun','object pronoun','possessive adjective','possessive pronoun','reflexive pronoun'];
o.pron=()=>{const [k,tpl,third]=pk(PT);const p=pk(PR.filter(x=>!third||x[6]));let q=tpl.replace(/\{N\}/g,p[0]);if(p[0]==='I')q=q.replace('(= I’s)','(= my bag)');const right=p[k];const w=[...new Set([p[1],p[2],p[3],p[4],p[5]].filter(x=>x!==right))];
 const fx=gsent(q.replace('___',right));if(Math.random()<.2)return gmc(`Which kind of word is “${right}” here?\n“${fx}”`,FN[k],FN.filter((x,i)=>i&&i!==k),fx);
 return gmc(gsent(q),right,w,`${FN[k]}: ${fx}`)};
bank('dem',[['Look at ___ birds up there in the sky!','those',['these','this','that'],'far + plural = those'],['___ is my new phone. Do you like it? (in my hand)','This',['These','Those','That'],'near + singular = this'],['Can you pass me ___ cups on the table over there?','those',['this','these','that'],'far + plural'],['___ shoes I’m wearing are very comfortable.','These',['This','That','Those'],'near + plural'],['Who is ___ man over there?','that',['this','these','those'],'far + singular'],['I remember 2015. In ___ days, we lived in Bursa.','those',['these','this','that'],'past time = those days'],['___ days, everyone has a smartphone.','These',['Those','That','This'],'now = these days']]);
bank('indef',[['There’s ___ at the door. Can you open it?','somebody',['anybody','nobody','everybody'],'positive sentence: somebody'],['I didn’t see ___ in the park.','anybody',['somebody','nobody','everybody'],'negative: not … anybody'],['___ called you while you were out, but they didn’t leave a name.','Someone',['Anyone','No one','Everyone'],''],['Is there ___ to eat? I’m hungry.','anything',['something','nothing','everything'],'question: anything'],['I’m bored. There’s ___ to do here.','nothing',['anything','something','everything'],'nothing = not anything'],['___ in my class likes music; we all love it.','Everybody',['Nobody','Anybody','Somebody'],'all people = everybody (singular verb)'],['I can’t find my keys ___.','anywhere',['somewhere','nowhere','everywhere'],'negative: not … anywhere'],['Let’s go ___ quiet to study.','somewhere',['anywhere','nowhere','everywhere'],'']]);
bank('other',[['I don’t like this shirt. Can I see ___ one?','another',['other','others','the other'],'another + singular noun'],['Some students like maths; ___ prefer art.','others',['other','another','the another'],'others = other people (pronoun)'],['I have two brothers. One lives in Ankara and ___ lives in Izmir.','the other',['another','other','others'],'the other = the second of two'],['Would you like ___ cup of tea?','another',['other','others','the others'],'another = one more'],['Where are ___ students? Only five are here.','the other',['another','the others','other ones the'],'the other + plural noun'],['We help each ___.','other',['another','others','the other'],'each other']]);
bank('subst',[['“Will it rain tomorrow?” “I hope ___.”','not',['no','don’t','so not'],'hope not = hope it won’t'],['“Is the shop open?” “I think ___.”','so',['it','yes','that'],'think so'],['I need a pen. Have you got ___?','one',['it','ones','some one'],'one = a pen'],['These shoes are old. I want new ___.','ones',['one','it','them'],'ones = plural substitute'],['She said she would call me, and she did ___.','so',['it so','that so','it'],'did so = called']]);
o.pronDem=fromB('dem');o.pronIndef=fromB('indef');o.pronOther=fromB('other');o.pronSub=fromB('subst');

/* ----- modals ----- */
bank('mod-ab',[['When I was five, I ___ swim.','could',['can','must','should'],'past ability = could'],['I’m sorry, I ___ come to your party tomorrow.','can’t',['couldn’t','mustn’t','needn’t'],'present/future inability'],['After hours of trying, we ___ open the door.','were able to',['could','can','must'],'one specific success in the past = was/were able to'],['I hope I’ll ___ speak English fluently one day.','be able to',['can','could','able'],'after will → be able to'],['My grandmother ___ read without glasses.','can’t',['mustn’t','needn’t','shouldn’t'],'inability'],['She has ___ play the piano since she was six.','been able to',['could','can','be able'],'present perfect → have been able to']]);
bank('mod-ob',[['In Turkey, you ___ drive on the right.','have to',['mustn’t','don’t have to','can’t'],'rule = have to / must'],['You ___ wear a uniform on Saturdays; it’s optional.','don’t have to',['mustn’t','have to','must'],'no obligation = don’t have to'],['You ___ use your phone during the exam. It’s forbidden.','mustn’t',['don’t have to','needn’t','have to'],'prohibition = mustn’t'],['I ___ finish this project by Friday, or my teacher will be angry.','must',['mustn’t','needn’t','may'],'strong personal obligation'],['Yesterday I ___ get up at 6 to catch the bus.','had to',['must','have to','must have'],'past obligation = had to'],['You ___ bring food; there will be plenty.','needn’t',['mustn’t','must','have to'],'not necessary = needn’t'],['I ___ buy milk, but I bought it and now we have two bottles.','needn’t have bought',['didn’t need to buy','mustn’t buy','don’t have to buy'],'did it but it was unnecessary = needn’t have + V3'],['Visitors ___ to take photos in the museum. (rule: no photos)','aren’t allowed',['don’t have','needn’t','mustn’t'],'not allowed to = prohibition']]);
bank('mod-adv',[['You look tired. You ___ go to bed early.','should',['mustn’t','can’t','had'],'advice = should'],['You ___ see a doctor about that cough.','ought to',['ought','should to','must to'],'ought to + V1'],['We’d ___ leave now, or we’ll miss the train.','better',['rather','should','must'],'had better = strong advice/warning'],['You ___ have told me about the test! I didn’t study.','should',['must','would','can'],'criticism of the past = should have + V3'],['He shouldn’t ___ so much sugar last night; now he feels sick.','have eaten',['eat','ate','eaten'],'should(n’t) have + V3'],['You had better ___ late again.','not be',['not to be','don’t be','be not'],'had better not + V1']]);
bank('mod-pos',[['Take an umbrella. It ___ rain later.','might',['must','can’t','should to'],'possibility = may/might/could'],['Ali isn’t answering. He ___ be asleep.','may',['must to','can','mustn’t'],'possibility'],['She’s been working all day. She ___ be tired.','must',['can’t','mustn’t','needn’t'],'sure (positive) = must'],['That ___ be Mehmet; he’s in London this week.','can’t',['mustn’t','must','should'],'sure it’s impossible = can’t'],['The streets are wet. It ___ rained last night.','must have',['can’t have','should have','must'],'past deduction (sure) = must have + V3'],['She ___ seen us; she didn’t say hello.','can’t have',['must have','mustn’t have','couldn’t'],'past impossible = can’t have + V3'],['I’m not sure where my phone is. I ___ left it on the bus.','might have',['must','can’t have','should have'],'past possibility = might have + V3'],['It’s ___ to snow tonight, according to the forecast.','likely',['likes','like','probably'],'be likely to + V1']]);
bank('mod-req',[['___ you open the window, please?','Could',['Must','Should','May'],'polite request = could/would/can you'],['___ I borrow your pen?','May',['Must','Would','Shall'],'asking permission = may/can/could I'],['It’s hot in here. ___ I open the window for you?','Shall',['Must','Would','Do'],'offer = shall I'],['___ we go to the cinema tonight?','Shall',['Must','Would','Have'],'suggestion = shall we'],['Would you ___ helping me with this box?','mind',['like','want','could'],'would you mind + V-ing'],['Would you like ___ to my party?','to come',['come','coming','came'],'invitation: would you like to + V1']]);
bank('mod-used',[['I ___ play football every day when I was a child.','used to',['use to','am used to','was used to'],'past habit = used to + V1'],['Did you ___ have long hair?','use to',['used to','using to','uses to'],'question with did: use to'],['I’m ___ getting up early; I do it every day.','used to',['use to','using to','usually'],'be used to + V-ing = accustomed'],['She is slowly getting used to ___ in a big city.','living',['live','lived','to live'],'get used to + V-ing'],['When we were kids, we ___ go to the beach every summer. (repeated action)','would',['used','will','are used to'],'would = repeated past action (not states)'],['I ___ rather stay at home tonight.','would',['had','should','will'],'would rather + V1'],['I prefer tea ___ coffee.','to',['than','from','of'],'prefer A to B'],['I’d rather walk ___ take the bus.','than',['to','that','from'],'would rather A than B']]);
o.modal=()=>fromBank(pk(['mod-ab','mod-ob','mod-adv','mod-pos','mod-req','mod-used'].flatMap(k=>BK[k])));
const MEAN=[['You must wear a seatbelt.','obligation'],['You mustn’t smoke here.','prohibition'],['You don’t have to come.','no obligation'],['You should drink more water.','advice'],['It might rain.','possibility'],['He must be at home; the lights are on.','deduction (sure)'],['She can speak three languages.','ability'],['Can I go out?','permission'],['Shall I carry that for you?','offer'],['Could you help me?','request'],['You should have studied.','criticism (past)'],['I used to live in Izmir.','past habit/state']];
o.modMean=()=>{const x=pk(MEAN);return gmc(`What does the modal express?\n“${x[0]}”`,x[1],MEAN.filter(y=>y[1]!==x[1]).map(y=>y[1]),x[1])};

/* ----- causatives ----- */
const CA=[['my hair','cut','hairdresser'],['the car','repair','mechanic'],['my eyes','test','optician'],['the house','paint','painter'],['a cake','make','baker'],['my photo','take','photographer'],['the TV','fix','technician'],['the windows','clean','cleaner'],['my bike','check','bike shop'],['a new key','cut','locksmith']];
const PP={cut:'cut',repair:'repaired',test:'tested',paint:'painted',make:'made',take:'taken',fix:'fixed',clean:'cleaned',check:'checked'};
const ING={cut:'cutting',make:'making',take:'taking'};
const CT=[['Yesterday I ___.','had'],['I’m going to ___ next week.','have'],['We ___ every year.','get'],['She has just ___.','had'],['My dad usually ___ at the weekend.','has']];
o.caus=()=>{const [ob,v,who]=pk(CA);const p=PP[v];if(Math.random()<.3){const s1=`I had ${ob} ${p}.`;return gmc(`I didn’t do it myself; a ${who} did it for me. Which sentence is correct?`,gsent(s1),[gsent(`I had ${p} ${ob}.`),gsent(`I had ${ob} ${v}.`),gsent(`I ${p} ${ob} by myself.`)],'have + object + V3 = someone else does it for you')}
 const [fr,pre]=pk(CT);const r=`${pre} ${ob} ${p}`;return gmc(`${fr} (${pre==='get'?'get':'have'} / ${ob} / ${v})`,r,[`${pre} ${p} ${ob}`,`${pre} ${ob} ${v}`,`${pre} ${ob} ${ING[v]||v+'ing'}`].filter(x=>x!==r),'have/get + object + V3 (past participle)')};
bank('caus2',[['My mum made me ___ my room.','clean',['to clean','cleaning','cleaned'],'make + object + V1'],['Our teacher let us ___ early.','leave',['to leave','leaving','left'],'let + object + V1'],['I got my brother ___ me with my homework.','to help',['help','helping','helped'],'get + object + to V1'],['I had the mechanic ___ my car.','check',['to check','checking','checks'],'have + person + V1'],['They made the students ___ the test again.','take',['to take','taking','took'],'make + object + V1'],['She was made ___ the work again.','to do',['do','doing','done'],'passive make: be made to + V1']]);
o.caus2=fromB('caus2');

/* ----- adjectives, adverbs, participles ----- */
const ADV=[['careful','carefully'],['quick','quickly'],['slow','slowly'],['quiet','quietly'],['happy','happily'],['easy','easily'],['good','well'],['fast','fast'],['hard','hard'],['late','late'],['beautiful','beautifully'],['terrible','terribly'],['loud','loudly'],['angry','angrily'],['polite','politely'],['safe','safely'],['bad','badly'],['early','early'],['patient','patiently'],['clear','clearly']];
const AT=[['She drives very ___ ({A}).','v'],['He is a ___ ({A}) driver.','a'],['They worked ___ ({A}) all day.','v'],['Please speak more ___ ({A}).','v'],['That was a ___ ({A}) answer.','a'],['The children played ___ ({A}) in the garden.','v'],['Your English is really ___ ({A}).','a'],['Everybody listened ___ ({A}) to the story.','v']];
o.adv=()=>{const [a,v]=pk(ADV.filter(x=>!['early','late','hard','fast'].includes(x[0])||Math.random()<.4));const [t,k]=pk(AT);let q=t.replace('{A}',a);if(k==='a'&&/^[aeiou]/.test(a))q=q.replace(' a ___',' an ___');const r=k==='v'?v:a;const wr=[k==='v'?a:v,a+'ness',k==='v'&&v===a?a+'ly':'more '+a].filter(x=>x!==r);
 if(a==='hard'&&k==='v')wr.push('hardly');if(a==='late'&&k==='v')wr.push('lately');
 return gmc(q,r,wr,k==='v'?`verb + adverb: ${a} → ${v}`:`adjective before a noun or after be: ${a}`)};
const ED=[['bore'],['interest'],['tire'],['excite'],['surprise'],['confuse'],['embarrass'],['frighten'],['annoy'],['amaze'],['disappoint'],['relax'],['worry'],['shock'],['satisfy']];
const ef=(b,s)=>{const r={bore:'bor',tire:'tir',excite:'excit',surprise:'surpris',confuse:'confus',amaze:'amaz',satisfy:'satisf',worry:'worr'};const st=r[b]||b;if(s==='ing')return (b==='satisfy'?'satisfy':b==='worry'?'worry':st)+'ing';return b==='satisfy'?'satisfied':b==='worry'?'worried':/e$/.test(b)?b+'d':st+'ed'};
const ET=[['The film was so ___ ({B}) that I fell asleep.','ing'],['I was really ___ ({B}) when I heard the news.','ed'],['This is a very ___ ({B}) book; you should read it.','ing'],['The students felt ___ ({B}) after the long exam.','ed'],['His jokes are always ___ ({B}).','ing'],['Are you ___ ({B}) in history?','ed','interest'],['The result of the match was ___ ({B}) for us.','ing'],['My little sister gets ___ ({B}) in the dark.','ed']];
o.part=()=>{const [t,k,fix]=pk(ET);const b=fix||pk(ED)[0];const q=t.replace('{B}',b);const r=ef(b,k);return gmc(q,r,[ef(b,k==='ed'?'ing':'ed'),b],k==='ed'?'-ed = how a person feels':'-ing = what causes the feeling')};
bank('adjord',[['She bought a ___ dress.','beautiful long red',['red long beautiful','long beautiful red','beautiful red long'],'opinion – size – colour'],['He has a ___ car.','fast new Italian',['Italian new fast','new Italian fast','fast Italian new'],'opinion – age – origin'],['We stayed in a ___ house.','lovely old stone',['stone old lovely','old lovely stone','lovely stone old'],'opinion – age – material'],['It was a ___ journey.','ten-hour',['ten-hours','ten hours','ten-hour’s'],'compound adjective: no plural -s'],['I have a ___ sister.','six-year-old',['six-years-old','six year olds','six-year-olds'],'compound adjective']]);
o.adjOrd=fromB('adjord');

/* ----- wishes ----- */
bank('wish',[['I don’t have a bike. → I wish I ___ a bike.','had',['have','would have','had had'],'wish + past simple = present regret'],['I can’t swim. → I wish I ___ swim.','could',['can','would','had'],'can → could'],['It’s raining. → I wish it ___ raining.','weren’t',['isn’t','hadn’t been','won’t be'],'wish + past (were/weren’t)'],['I’m not tall. → I wish I ___ taller.','were',['am','would be','had been'],'wish + were'],['I don’t know the answer. → I wish I ___ the answer.','knew',['know','had known','would know'],'present regret'],['I didn’t study. → I wish I ___ studied.','had',['have','would have','did'],'wish + past perfect = past regret'],['I ate too much. → I wish I ___ eaten so much.','hadn’t',['didn’t','haven’t','wouldn’t'],'past regret'],['I missed the bus. → If only I ___ the bus!','hadn’t missed',['didn’t miss','don’t miss','wouldn’t miss'],'if only + past perfect'],['We lost the match. → I wish we ___ the match.','had won',['won','have won','would win'],'past regret'],['My brother keeps shouting. → I wish he ___ shouting.','would stop',['stops','stopped had','will stop'],'wish + would = annoyance'],['It won’t stop raining. → I wish it ___ raining.','would stop',['will stop','stops','stopped had'],'wish + would = wanting a change'],['I live far from school. → If only I ___ closer!','lived',['live','had live','would living'],'if only + past simple'],['It’s time we ___ home.','went',['go','will go','have gone'],'It’s time + past simple'],['I’d rather you ___ smoke here.','didn’t',['don’t','won’t','not'],'would rather + subject + past'],['He talks as if he ___ everything.','knew',['know','knows to','had know'],'as if + past = unreal']]);
o.wish=fromB('wish');
/* ----- conjunctions & transitions ----- */
bank('conj-con',[['___ it was raining, we went for a walk.','Although',['Despite','However','In spite of'],'although + clause'],['___ the rain, we went for a walk.','Despite',['Although','Even though','However'],'despite + noun'],['In spite ___ tired, she finished the race.','of being',['being','of be','to be'],'in spite of + V-ing'],['He is rich. ___, he isn’t happy.','However',['Although','Despite','Even though'],'However, + sentence'],['My sister loves cats, ___ I prefer dogs.','whereas',['despite','in spite of','however'],'whereas = contrast between two facts'],['___ he studied hard, he failed the exam.','Even though',['Despite','However','In spite'],'even though + clause'],['She went to school ___ feeling ill.','despite',['although','however','even though'],'despite + V-ing'],['The test was difficult. ___, most students passed.','Nevertheless',['Although','Despite','Whereas'],'Nevertheless, + sentence'],['___ the fact that it was late, they kept playing.','Despite',['Although','However','Even'],'despite the fact that + clause']]);
bank('conj-cause',[['We stayed inside ___ it was too cold.','because',['because of','so','due'],'because + clause'],['The match was cancelled ___ the storm.','because of',['because','so','since'],'because of + noun'],['It was late, ___ we went home.','so',['because','because of','despite'],'so = result'],['___ you’re here, can you help me?','Since',['Because of','Due','So'],'since = because (known reason)'],['He didn’t study. ___, he failed.','As a result',['Because','Because of','Although'],'As a result, + sentence'],['The roads were icy. ___, many schools closed.','Consequently',['Because','Despite','Unless'],'Consequently = therefore'],['The flight was delayed ___ fog.','due to',['because','so','since'],'due to + noun'],['She was ___ tired that she fell asleep at once.','so',['such','too','very'],'so + adjective + that'],['It was ___ a good film that we watched it twice.','such',['so','too','very'],'such + a + adjective + noun + that'],['There were ___ many people that we couldn’t move.','so',['such','too','such a'],'so many/much + noun + that']]);
bank('conj-purp',[['I went to the shop ___ buy some bread.','to',['for','so that','for to'],'to + V1 = purpose'],['She studies hard ___ she can pass the exam.','so that',['in order to','to','for'],'so that + clause (often with can/could)'],['We left early in order ___ the traffic.','to avoid',['avoid','avoiding','for avoid'],'in order to + V1'],['Write it down so as ___ forget it.','not to',['to not','don’t','not'],'so as not to + V1'],['I’m saving money ___ a new laptop.','for',['to','so that','in order to'],'for + noun']]);
bank('conj-cond',[['You won’t pass ___ you study.','unless',['if','in case','provided'],'unless = if not'],['Take an umbrella ___ it rains.','in case',['unless','if not','provided that'],'in case = as a precaution'],['You can borrow my bike ___ you bring it back tomorrow.','as long as',['unless','in case','otherwise'],'as long as = on condition that'],['Hurry up, ___ we’ll be late.','otherwise',['unless','in case','provided'],'otherwise = if not'],['I’ll lend you the money ___ you pay me back next week.','provided that',['unless','in case','otherwise'],'provided that = only if']]);
bank('conj-add',[['She speaks English. ___, she speaks French.','In addition',['However','Although','Unless'],'addition'],['___ being a great singer, he also plays the guitar.','Besides',['Moreover','Although','Unless'],'besides + V-ing = in addition to'],['I like fruit, ___ apples and bananas.','such as',['for instance that','like as','so as'],'such as + examples'],['Everyone came ___ Ahmet; he was ill.','except',['besides','moreover','also'],'except = not including'],['Not only is it cheap, ___ it is also fast.','but',['and','so','or'],'not only … but also']]);
bank('conj-pair',[['___ my brother nor my sister likes coffee.','Neither',['Either','Both','Not only'],'neither … nor'],['You can have ___ tea or juice.','either',['neither','both','whether'],'either … or'],['___ Ali and Can are coming.','Both',['Either','Neither','Whether'],'both … and'],['I don’t know ___ he will come or not.','whether',['either','neither','both'],'whether … or not'],['She is ___ smart but also kind.','not only',['both','either','neither'],'not only … but also']]);
bank('conj-time',[['Call me ___ you arrive.','as soon as',['until','by the time','while'],'as soon as = immediately when'],['Wait here ___ I come back.','until',['as soon as','while','since'],'until = up to that time'],['___ we got to the cinema, the film had started.','By the time',['Until','While','Since'],'by the time + past simple, past perfect'],['I fell asleep ___ I was watching TV.','while',['until','by the time','as soon as'],'while + continuous action'],['I’ve known him ___ we were children.','since',['for','until','while'],'since + point in time / clause']]);
bank('conj-man',[['He talks ___ he knows everything.','as if',['like as','as','such as'],'as if + clause = in a way that suggests'],['Do it ___ I showed you.','as',['like as','as if','such as'],'as = in the same way'],['She sings ___ an angel.','like',['as','as if','such as'],'like + noun'],['It looks ___ it’s going to rain.','as though',['like as','such as','as'],'as though = as if']]);
o.conj=()=>fromBank(pk(Object.keys(BK).filter(k=>k.startsWith('conj-')).flatMap(k=>BK[k])));
const CV=[['Although it was cold, we swam.','Despite the cold, we swam.'],['Although he was ill, he came.','Despite being ill, he came.'],['Because it was raining, we stayed in.','Because of the rain, we stayed in.'],['Although she is young, she is wise.','Despite being young, she is wise.']];
o.conjRw=()=>{const [a,b]=pk(CV);return gmc(`Which sentence means the same?\n“${a}”`,b,[b.replace('Despite','Although').replace('Because of','Because'),b.replace('Despite','However'),a.replace('Although','Despite').replace('Because','Because of')],'although/because + clause ↔ despite/because of + noun or V-ing')};

/* ----- gerunds & infinitives ----- */
const ACT=[['swim','swimming','in the sea'],['read','reading','comics'],['play','playing','chess'],['watch','watching','cartoons'],['cook','cooking','dinner'],['learn','learning','new words'],['ride','riding','my bike'],['draw','drawing','pictures'],['travel','travelling','by train'],['visit','visiting','my grandparents'],['paint','painting','the fence'],['study','studying','for exams']];
const VG=[['enjoy','enjoys'],['avoid','avoids'],['finish','finishes'],['don’t mind','doesn’t mind'],['keep','keeps'],['practise','practises'],['can’t stand','can’t stand'],['miss','misses'],['suggest','suggests'],['gave up','gave up'],['am looking forward to','is looking forward to'],['am good at','is good at'],['am interested in','is interested in'],['am used to','is used to']];
const VI=[['want','wants'],['decided','decided'],['hope','hopes'],['plan','plans'],['promised','promised'],['refused','refused'],['agreed','agreed'],['managed','managed'],['can’t afford','can’t afford'],['would like','would like'],['need','needs'],['learned','learned'],['offered','offered'],['forgot','forgot']];
o.ger=()=>{const g=Math.random()<.5;const [v1,v3]=pk(g?VG:VI);const [b,ing,obj]=pk(ACT);const s=pk([['I',v1],['My brother',v3],['We',v1],['She',v3]]);const r=g?ing:'to '+b;const q=`${s[0]} ${s[1]} ___ (${b}) ${obj}.`;
 return gmc(q,r,[g?'to '+b:ing,b,'to '+ing].filter(x=>x!==r),g?`${v1.replace(/^(am|is) /,'be ')} + V-ing`:`${v1} + to V1`)};
bank('ger2',[['I stopped ___ to the shop because I needed some water. (purpose)','to go',['going','go','gone'],'stop + to V1 = stop in order to do'],['I’ve stopped ___ sugar; it’s bad for me.','eating',['to eat','eat','ate'],'stop + V-ing = quit'],['Remember ___ the door when you leave!','to lock',['locking','lock','locked'],'remember + to V1 = don’t forget (future)'],['I remember ___ him at the party last year.','meeting',['to meet','meet','met'],'remember + V-ing = memory of the past'],['Try ___ the window if it’s too hot. (experiment)','opening',['to open','open','opened'],'try + V-ing = experiment'],['I tried ___ the box, but it was too heavy.','to lift',['lifting','lift','lifted'],'try + to V1 = make an effort'],['I regret ___ you that the trip is cancelled.','to tell',['telling','tell','told'],'regret + to V1 = formal bad news'],['I regret ___ so rude to her yesterday.','being',['to be','be','been'],'regret + V-ing = sorry about the past'],['She let me ___ her bike.','use',['to use','using','used'],'let + object + V1'],['My teacher told us ___ quiet.','to be',['be','being','been'],'tell + object + to V1'],['___ is good for your health.','Swimming',['Swim','To swimming','Swam'],'gerund as subject'],['He left without ___ goodbye.','saying',['to say','say','said'],'preposition + V-ing'],['She is too young ___ a car.','to drive',['driving','drive','for drive'],'too + adjective + to V1'],['It’s important ___ enough sleep.','to get',['getting','get','got'],'it’s + adjective + to V1'],['I don’t like ___ when people shout.','it',['that','this','them'],'like it when…'],['He denied ___ the window.','breaking',['to break','break','broke'],'deny + V-ing'],['They seem ___ very happy together.','to be',['being','be','been'],'seem + to V1'],['I’m tired of ___ the same food every day.','eating',['to eat','eat','eaten'],'adjective + preposition + V-ing']]);
o.ger2=fromB('ger2');
bank('partc',[['___ the news, she started to cry.','Hearing',['Heard','To hear','Hear'],'present participle = when/because she heard'],['___ in 1990, the bridge is still strong.','Built',['Building','Having building','To build'],'past participle = passive meaning'],['___ her homework, she went out to play.','Having finished',['Finishing','Finished','To finish'],'perfect participle = first action completed'],['The man ___ next to me on the bus was very friendly.','sitting',['sat','sits','to sit'],'reduced relative: who was sitting'],['The book ___ by my favourite author is on sale.','written',['writing','wrote','to write'],'reduced relative: which was written'],['___ tired, I went to bed early.','Feeling',['Felt','To feel','Feel'],'present participle = because I felt']]);
o.partc=fromB('partc');

/* ----- reported speech ----- */
bank('rep',[['“I am tired,” she said. → She said that she ___ tired.','was',['is','has been','will be'],'am/is → was'],['“We live in Izmir,” they said. → They said they ___ in Izmir.','lived',['live','have lived','are living'],'present simple → past simple'],['“I’m watching TV,” he said. → He said he ___ TV.','was watching',['is watching','watched','has watched'],'present continuous → past continuous'],['“I have finished,” Ali said. → Ali said he ___.','had finished',['has finished','finished','have finished'],'present perfect → past perfect'],['“I saw the film,” she said. → She said she ___ the film.','had seen',['saw','has seen','sees'],'past simple → past perfect'],['“I will call you,” he said. → He said he ___ call me.','would',['will','can','shall'],'will → would'],['“I can help,” she said. → She said she ___ help.','could',['can','will','may'],'can → could'],['“I may be late,” he said. → He said he ___ be late.','might',['may','will','can'],'may → might'],['“Where do you live?” she asked. → She asked me where I ___.','lived',['do live','did I live','live'],'reported question: statement word order + backshift'],['“Are you hungry?” he asked. → He asked me ___ I was hungry.','if',['that','are','do'],'yes/no question → if/whether'],['“Close the door,” the teacher said. → The teacher told us ___ the door.','to close',['close','closing','closed'],'command → tell + object + to V1'],['“Don’t run!” Mum said. → Mum told us ___.','not to run',['don’t run','to not running','not run'],'negative command → not to V1'],['“I’ll see you tomorrow,” she said. → She said she would see me ___.','the next day',['tomorrow','yesterday','the day before'],'tomorrow → the next day / the following day'],['“I bought this yesterday,” he said. → He said he had bought it ___.','the day before',['yesterday','tomorrow','the next day'],'yesterday → the day before'],['“I live here,” she said. → She said she lived ___.','there',['here','this','where'],'here → there'],['“What time is it?” he asked. → He asked what time ___.','it was',['was it','is it','it is'],'no question word order'],['She ___ me that she was busy.','told',['said','said to','spoke'],'tell + person'],['He ___ that he was sorry.','said',['told','told me to','talked'],'say (that) + clause'],['She ___ to help me with my homework.','offered',['suggested','denied','told'],'offer + to V1'],['He ___ breaking the window.','admitted',['refused','offered','promised'],'admit + V-ing'],['My friend ___ going to the beach.','suggested',['offered','promised','agreed'],'suggest + V-ing'],['“Is it going to rain?” “I don’t think ___.”','so',['it','that','not'],'think so / don’t think so']]);
o.rep=fromB('rep');

/* ----- noun clauses / embedded questions ----- */
const EQ=[['Where is the station?','where the station is',['where is the station','where the station it is','where does the station is']],['What time does the film start?','what time the film starts',['what time does the film start','what time the film does start','what time starts the film']],['Who is that girl?','who that girl is',['who is that girl','who that girl does','who does that girl is']],['Why did she leave?','why she left',['why did she leave','why she did leave','why left she']],['How much does it cost?','how much it costs',['how much does it cost','how much it does cost','how much costs it']],['Is the shop open?','if the shop is open',['is the shop open','if is the shop open','that the shop is open']],['Did they win?','whether they won',['did they win','whether did they win','whether they did won']],['When will the bus come?','when the bus will come',['when will the bus come','when the bus come will','when does the bus will come']],['Where did you buy it?','where you bought it',['where did you buy it','where you did buy it','where bought you it']],['How old is your brother?','how old your brother is',['how old is your brother','how your brother old is','how old does your brother is']]];
const EH=['Can you tell me','Do you know','I wonder','I’d like to know','Could you tell me','I have no idea'];
o.emb=()=>{const [d,r,w]=pk(EQ);const h=pk(EH);const end=/wonder|like to know|no idea/.test(h)?'.':'?';return gmc(`${h} ___${end}  (= “${d}”)`,r,w,'noun clause: question word / if / whether + subject + verb (no question word order)')};
bank('nounc',[['___ he is late again surprises nobody.','That',['What','Whether','Which'],'that-clause as subject'],['I can’t believe ___ she said.','what',['that','which','whether'],'what = the thing that'],['___ you do, don’t give up.','Whatever',['However','Whenever','Wherever'],'whatever = no matter what'],['It’s essential that every student ___ on time.','be',['is','are','will be'],'subjunctive: that + V1'],['The teacher insisted that he ___ the test again.','take',['takes','took','will take'],'insist that + subjunctive (V1)'],['I’m not sure ___ he will come.','whether',['that','what','which'],'whether = if (uncertain)']]);
o.nounc=fromB('nounc');

/* ----- articles & quantifiers ----- */
bank('art',[['___ sun rises in the east.','The',['A','An','–'],'unique things: the'],['I want to be ___ engineer.','an',['a','the','–'],'jobs: a/an; vowel sound → an'],['___ cats are clever animals.','–',['The','A','An'],'general plural: no article'],['I saw a dog. ___ dog was very big.','The',['A','An','–'],'second mention: the'],['She plays ___ piano beautifully.','the',['a','an','–'],'musical instruments: the'],['We play ___ football every Saturday.','–',['the','a','an'],'sports: no article'],['He’s ___ honest man.','an',['a','the','–'],'silent h → an'],['She goes to ___ university in Ankara.','a',['an','the','–'],'university = /juː/ sound → a'],['___ Nile is the longest river in Africa.','The',['A','–','An'],'rivers: the'],['I usually have ___ breakfast at 7.','–',['the','a','an'],'meals: no article'],['___ Mount Everest is the highest mountain.','–',['The','A','An'],'single mountains: no article'],['He is ___ best player in the team.','the',['a','an','–'],'superlative: the'],['They live in ___ United Kingdom.','the',['–','a','an'],'countries with Kingdom/States/Republic: the'],['I go to ___ bed at 11.','–',['the','a','an'],'go to bed / school / work: no article'],['It takes ___ hour to get there.','an',['a','the','–'],'hour: silent h → an']]);
o.art=fromB('art');
const CN=['apples','books','eggs','chairs','bananas','tickets','pencils','oranges','biscuits','tomatoes'],UN=['water','money','bread','milk','sugar','rice','cheese','juice','flour','butter'];
o.quant=()=>{const k=pk(['few','afew','little','alittle','some','any','many','much','enough']);const c=pk(CN),u=pk(UN);
 const T={few:[`I have very ___ ${c}, so I need more.`,'few',['little','a little','much']],afew:[`I have ___ ${c}, so I can lend you some.`,'a few',['a little','few','much']],little:[`There’s very ___ ${u} left; we must buy some more.`,'little',['few','a few','many']],alittle:[`There’s ___ ${u} left, enough for today.`,'a little',['a few','few','many']],some:[`I bought ___ ${pk([c,u])} at the market.`,'some',['any','a','many a']],any:[`We don’t have ___ ${pk([c,u])} at home.`,'any',['some','no','a']],many:[`How ___ ${c} did you buy?`,'many',['much','a lot','little']],much:[`How ___ ${u} do you need?`,'much',['many','a few','few']],enough:[`There isn’t ___ ${u} for everyone.`,'enough',['many','a few','too many']]}[k];
 return gmc(T[0],T[1],T[2],{few:'few + plural = not many (negative idea)',afew:'a few + plural = some (positive idea)',little:'little + uncountable = not much (negative idea)',alittle:'a little + uncountable = some (positive)',some:'some in positive sentences',any:'any in negatives and questions',many:'many + countable plural',much:'much + uncountable',enough:'enough + noun'}[k])};
bank('quant2',[['___ of my friends came; nobody stayed at home.','All',['None','Neither','Either'],'all of'],['___ of the students passed; they all failed.','None',['All','Both','Each'],'none of = not any'],['I have two sisters. ___ of them live in Izmir.','Both',['All','Each of','Every'],'both = two'],['“Tea or coffee?” “___ is fine. I don’t mind.”','Either',['Neither','Both','All'],'either = one or the other'],['I don’t like ___ of these two shirts.','either',['neither','both','none'],'not … either'],['___ of the two answers is correct; both are wrong.','Neither',['Either','Both','None'],'neither = not one and not the other'],['___ student must bring a pencil.','Every',['All','Both','Most'],'every + singular noun'],['___ of the students has a locker.','Each',['Every','All','Both'],'each of + plural noun + singular verb'],['I spent the ___ day at the beach.','whole',['all','every','each'],'the whole + singular'],['___ people prefer summer to winter.','Most',['Most of','The most','Mostly'],'most + plural noun (general)'],['A great deal of ___ was spent on the project.','money',['coins','dollars','students'],'a great deal of + uncountable'],['A large number of ___ joined the club.','students',['money','information','furniture'],'a large number of + plural countable']]);
o.quant2=fromB('quant2');

/* ----- tag questions ----- */
bank('tag',[['She is your sister, ___?','isn’t she',['is she','doesn’t she','isn’t it']],['They aren’t at home, ___?','are they',['aren’t they','do they','are there']],['You were late yesterday, ___?','weren’t you',['were you','didn’t you','wasn’t you']],['He likes pizza, ___?','doesn’t he',['does he','isn’t he','don’t he']],['You don’t eat meat, ___?','do you',['don’t you','are you','did you']],['They went to the cinema, ___?','didn’t they',['did they','weren’t they','don’t they']],['She didn’t call you, ___?','did she',['didn’t she','does she','was she']],['You have finished, ___?','haven’t you',['have you','didn’t you','don’t you']],['He hasn’t seen the film, ___?','has he',['hasn’t he','did he','is he']],['You can swim, ___?','can’t you',['can you','don’t you','couldn’t you']],['We should leave now, ___?','shouldn’t we',['should we','don’t we','won’t we']],['It will rain tomorrow, ___?','won’t it',['will it','doesn’t it','isn’t it']],['I am right, ___?','aren’t I',['am not I','isn’t I','don’t I']],['Let’s go to the park, ___?','shall we',['will we','don’t we','let we']],['Open the window, ___?','will you',['do you','don’t you','shall we']],['Nobody called, ___?','did they',['didn’t they','did nobody','didn’t he']],['There is a problem, ___?','isn’t there',['is there','isn’t it','doesn’t there']],['Everyone is here, ___?','aren’t they',['isn’t he','are they','isn’t everyone']],['He never helps, ___?','does he',['doesn’t he','is he','did he']],['Ali can’t drive, ___?','can he',['can’t he','does he','could he']],['Your parents were born in Bursa, ___?','weren’t they',['were they','didn’t they','wasn’t they']],['You’d better hurry, ___?','hadn’t you',['wouldn’t you','didn’t you','had you']]].map(x=>x.concat('positive → negative tag; negative → positive. I am → aren’t I; Let’s → shall we; imperative → will you; nobody/everyone → they; never = negative')));
o.tag=fromB('tag');
/* ----- used to, so/such, too/enough, inversion, cleft, passive reporting ----- */
bank('tooen',[['This coffee is ___ hot to drink.','too',['enough','very','so'],'too + adjective + to V1 = more than OK'],['He isn’t old ___ to drive.','enough',['too','very','so'],'adjective + enough'],['We don’t have ___ chairs for everyone.','enough',['too','too many','very'],'enough + noun'],['The film was ___ good; I loved it.','very',['too','enough','such'],'very = strong but not a problem'],['There are ___ many people here; let’s leave.','too',['enough','very','such'],'too many + plural']]);
bank('inv',[['Never ___ such a beautiful sunset.','have I seen',['I have seen','I saw','seen I have'],'negative adverbial first → inversion'],['Not only ___ late, but he also forgot his book.','was he',['he was','he is','did he was'],'not only + inversion'],['Hardly ___ arrived when it started to rain.','had we',['we had','we have','did we'],'hardly … when + past perfect inversion'],['___ I known, I would have helped. (= If I had known)','Had',['Have','Did','Would'],'conditional inversion: Had + subject + V3'],['___ you need help, call me. (= If you should need)','Should',['Would','Had','Did'],'Should + subject + V1'],['Only then ___ the truth.','did I understand',['I understood','I did understand','understood I'],'only then + inversion'],['Little ___ that he was being watched.','did he know',['he knew','knew he','he did know'],'little + inversion'],['“I love chess.” “So ___ I.”','do',['am','have','does'],'so + auxiliary + subject'],['“I can’t swim.” “Neither ___ I.”','can',['can’t','do','am'],'neither + positive auxiliary']]);
bank('cleft',[['It was Ali ___ broke the window.','who',['which','what','whom'],'It was + person + who'],['___ I need is a long holiday.','What',['That','Which','It'],'What-cleft'],['It was in 2010 ___ we moved to Izmir.','that',['when it','which','what'],'It was + time + that'],['All I want ___ some sleep.','is',['are','be','was it'],'All + clause + is']]);
bank('passrep',[['It ___ that he is very rich.','is said',['says','is saying','said is'],'It is said that + clause'],['He is said ___ very rich.','to be',['being','be','that he is'],'He is said to + V1'],['She is believed ___ the country last year.','to have left',['to leave','leaving','left'],'past: is believed to have + V3'],['The house is thought ___ built in 1890.','to have been',['to be','being','that it was'],'to have been + V3'],['The road ___ repaired at the moment.','is being',['is','has','was being'],'present continuous passive'],['My bike ___ stolen last night.','was',['is','has','were'],'past simple passive'],['I want ___ to the party.','to be invited',['to invite','inviting','be invited'],'passive infinitive'],['She hates ___ what to do.','being told',['telling','to tell','be told'],'passive gerund']]);
bank('sayt',[['Can you ___ me the time?','tell',['say','speak','talk'],'tell + person'],['She ___ “hello” to everyone.','said',['told','spoke','talked'],'say + words'],['Do you ___ Turkish?','speak',['talk','say','tell'],'speak a language'],['We ___ about the match for hours.','talked',['said','told','spoke to'],'talk about'],['He always ___ the truth.','tells',['says','speaks','talks'],'tell the truth'],['Please ___ up; I can’t hear you.','speak',['tell','say','talk to'],'speak up']]);
bank('fsa',[['I’ve lived here ___ 2015.','since',['for','ago','already'],'since + point in time'],['I’ve lived here ___ ten years.','for',['since','ago','yet'],'for + period'],['I moved here ten years ___.','ago',['for','since','before ten'],'ago with past simple'],['Have you finished ___?','yet',['already','still','just'],'yet: questions/negatives, end'],['I’ve ___ finished. Look!','just',['yet','still','ago'],'just = a moment ago'],['She is ___ sleeping; don’t wake her.','still',['yet','already','ago'],'still = continuing'],['They’ve ___ eaten, so they aren’t hungry.','already',['yet','still','ago'],'already = sooner than expected']]);
bank('prepx',[['I was born ___ 2009.','in',['on','at','since'],'in + year'],['See you ___ Monday!','on',['in','at','by'],'on + day'],['The lesson starts ___ 9 o’clock.','at',['in','on','by'],'at + clock time'],['She’s good ___ maths.','at',['in','on','for'],'good at'],['I’m afraid ___ spiders.','of',['from','at','about'],'afraid of'],['It depends ___ the weather.','on',['of','from','at'],'depend on'],['He walked ___ the room and sat down.','into',['in','at','on'],'movement: into'],['The cat jumped ___ the wall.','over',['through','into','at'],'movement over'],['We drove ___ the tunnel.','through',['over','across at','into at'],'through = inside from one end to the other'],['I’m interested ___ history.','in',['on','at','for'],'interested in']]);
bank('md',[['I always ___ my homework after dinner.','do',['make','have','take'],'do homework'],['Don’t ___ a noise; the baby is sleeping.','make',['do','have','take'],'make a noise'],['Can you ___ me a favour?','do',['make','give','take'],'do a favour'],['She ___ a mistake in the test.','made',['did','had','took'],'make a mistake'],['Let’s ___ a cake for Mum’s birthday.','make',['do','cook do','take'],'make a cake'],['I ___ my best, but I lost.','did',['made','had','took'],'do your best'],['We need to ___ a decision now.','make',['do','take part','have do'],'make a decision']]);
o.tooen=fromB('tooen');o.inv=fromB('inv');o.cleft=fromB('cleft');o.passrep=fromB('passrep');o.sayt=fromB('sayt');o.fsa=fromB('fsa');o.prepx=fromB('prepx');o.md=fromB('md');

/* ----- register categories ----- */
const G='More grammar';
[['pron','Pronouns (subject, object, possessive, reflexive)',o.pron],['pron2','Demonstratives, indefinite pronouns, other/another',()=>pk([o.pronDem,o.pronIndef,o.pronOther,o.pronSub])()],['modal','Modal verbs (all meanings)',()=>Math.random()<.2?o.modMean():o.modal()],['caus','Causatives (have/get something done, make, let)',()=>pk([o.caus,o.caus2])()],['adv','Adjectives & adverbs',()=>pk([o.adv,o.adv,o.adjOrd])()],['part','-ed / -ing adjectives',o.part],['wish','Wishes & if only',o.wish],['conj','Conjunctions & linking words',()=>Math.random()<.2?o.conjRw():o.conj()],['ger','Gerund or infinitive?',()=>pk([o.ger,o.ger,o.ger2])()],['partc','Participle clauses',o.partc],['rep','Reported speech',o.rep],['emb','Noun clauses & indirect questions',()=>pk([o.emb,o.emb,o.nounc])()],['art','Articles: a, an, the, no article',o.art],['quant','Quantifiers',()=>pk([o.quant,o.quant,o.quant2])()],['tag','Tag questions',o.tag],['tooen','too, enough, very',o.tooen],['inv','Inversion & emphasis',()=>pk([o.inv,o.cleft])()],['passrep','Passive (advanced) & It is said…',o.passrep],['sayt','say, tell, speak, talk',o.sayt],['fsa','for, since, ago, already, yet, still, just',o.fsa],['prepx','Prepositions',o.prepx],['md','make vs do',o.md],['used','used to, be/get used to, would rather',fromB('mod-used')]].forEach(([id,t,f])=>{if(!GC['x:'+id])gcat('x:'+id,t,G,f)});
/* topic title → generators (checked before the older map) */
const XMAP=[[/reflexive|subject & object pronouns|possessive adjectives|subject, object or possessive/i,['x:pron']],[/demonstrative pronouns|indefinite pronouns|generic pronouns|forms of other|other, another|substitution/i,['x:pron2']],[/can & could|be able to|can, could/i,['x:modal']],[/requests|permission|offers|suggestions/i,['x:modal']],[/must|have to|needn|prohibition|have got to/i,['x:modal']],[/should|ought|had better|criticism|advice/i,['x:modal']],[/possibility|deduction|likely/i,['x:modal']],[/used to|would rather|prefer/i,['x:used']],[/modal perfect/i,['x:modal']],[/have \/ get something done|make, let|causative/i,['x:caus']],[/-ed & -ing adjectives/i,['x:part']],[/adjective order|adjective position|adverbs|adjective vs adverb/i,['x:adv']],[/wish|if only|unreal past/i,['x:wish']],[/conjunction|transition|because|so\.\.\.that|although|despite|in order to|so that|unless|provided|linking|linkers|as if|cause & effect|clauses of place/i,['x:conj']],[/if vs unless vs in case/i,['x:conj','cond']],[/gerund|infinitive/i,['x:ger']],[/participle|reduced adverbial/i,['x:partc']],[/reported|reporting verb/i,['x:rep']],[/noun clause|-ever words|subjunctive/i,['x:emb']],[/\barticles?\b|the & zero article/i,['x:art']],[/quantifier|some, any|few|little|all, most|whole, half|much|many/i,['x:quant']],[/tag question/i,['x:tag']],[/too vs enough/i,['x:tooen']],[/inversion|cleft|fronting|emphasis/i,['x:inv']],[/it is said|advanced passive|passive gerunds/i,['x:passrep']],[/say vs tell/i,['x:sayt']],[/for vs since|already vs yet|time expressions with present perfect/i,['x:fsa']],[/preposition|in vs on vs at/i,['x:prepx']],[/make vs do/i,['x:md']],[/demonstratives, possessives/i,['x:pron2','x:pron']],[/stative passive|passive/i,['pass']],[/stative|non-progressive/i,['vs:PS-PC','vs:PC-PS','tense:PC']],[/time clauses/i,['x:conj','tense:PaC']],[/summary chart|tense review/i,['tense:all']],[/defining|whole sentence|who vs which/i,['rel']],[/future forms/i,['tense:WILL','tense:GOING','tense:FC']],[/nominalisation|hedging/i,['x:conj']]];
const xFor=title=>{const out=[];XMAP.forEach(([re,ids])=>{if(re.test(title))ids.forEach(i=>GC[i]&&out.push(i))});return out};
const _gf=genFor;genFor=function(title){return [...new Set(xFor(title).concat(_gf(title)))].slice(0,3)};
window.GEN.forTopic=tid=>{const r=topicById(tid);const t=r&&r[1];return t?genFor(t.title):[]};
/* endless practice for one topic: its own questions + variants + generators, avoiding recently seen questions */
function topicPool(tid,n){const [,t]=topicById(tid);if(!t)return [];const ids=genFor(t.title);const base=(t.q||[]);const out=[],keys=new Set();let tries=0;
 while(out.length<n&&tries<n*15){tries++;let q=null;const r=Math.random();
  try{if(ids.length&&r<.75)q=pk(genMake(pk(ids),1));else if(base.length)q=r<.85&&ids.length?gVariant(pk(base),base):pk([pk(base),gVariant(pk(base),base)])}catch(e){q=null}
  if(!q||!q[1])continue;const k=norm(q[1])+'|'+(q[0]==='mc'?q[2].join():'');if(keys.has(k))continue;if(seen.has(norm(q[1]))&&tries<n*10)continue;keys.add(k);out.push(q)}
 remember(out);return out}
window.GEN.topicPool=topicPool;
const _sqX=startQuiz;startQuiz=function(key){
 if(key&&key.startsWith('g:t:')){const tid=key.slice(4);const [,t]=topicById(tid);if(!t)return _sqX.call(this,'g:mix');const raw=topicPool(tid,10);Q={key,title:'♾ '+t.title,pool:applyMode(raw.map(q=>({q,tid}))),i:0,res:[],answered:false,endless:1};return quizView()}
 const h=_sqX.apply(this,arguments);
 try{if(Q&&Q.key===key&&key.startsWith('g:')&&Q.pool){remember(Q.pool.map(p=>p.q))}else if(Q&&Q.key===key&&Q.pool&&topicById(key)[1]){const [,t]=topicById(key);const ids=genFor(t.title);if(ids.length||t.q.length<10){const fresh=Q.pool.filter(p=>!seen.has(norm(p.q[1])));const more=topicPool(key,Math.max(0,12-fresh.length)).map(q=>({q,tid:key}));const k=new Set();Q.pool=applyMode(shuffle(fresh.concat(more))).filter(p=>{const x=norm(p.q[1]);if(k.has(x))return false;k.add(x);return true}).slice(0,12);Q.i=0;Q.res=[];remember(Q.pool.map(p=>p.q));return quizView()}}}catch(e){}
 return h};
/* topic page: endless button */
const _tpX=topic;topic=function(id){let h=_tpX.apply(this,arguments);const [u,t]=topicById(id);if(t&&!t.test&&U.includes(u))h=h.replace(/(<a class="btn" href="#q-[^"]+">Practise this topic[^<]*<\/a>)/,`$1<a class="btn" style="background:#7b2d8e" href="#q-g:t:${id}">♾ Endless: this topic</a>`);return h};
})();
/* GRAMX END */
/* ROLEX START */
/* ROLEX: Speak → Role-play (real-life dialogues), Drama scenes, Learn → Reading. Data: SPK.roles, SPK.drama, SPK.reading. */
(function(){const RL=SPK.roles||[],DR=[...(SPK.drama||[]),...SPKDRAMASTUDIO.create()],RD=[...(SPK.reading||[]),...((window.SPKLANG||'en')==='en'&&window.SPKMYTH?SPKMYTH.readings(SPKMYTH.parse(SPKMYTHTEXT)):[]),...SPKREADMORE.build(window.SPKLANG||'en'),...SPKREADPAIRED.build(window.SPKLANG||'en'),...SPKREADINTEREST.build(window.SPKLANG||'en'),...((window.SPKLANG||'en')==='en'?SPKATATURK.lessons.map(l=>({id:'ataturk-read-'+l.id,lv:l.id<7?'B1':'B2',title:l.title,topic:'Turkish history · Atatürk',text:l.paragraphs.join('\n\n'),source:l.source,gl:[],talk:[],q:SPKATATURK.questions(l).map(q=>['mc',q.q,q.options,q.correct,q.explanation])})):[])];if(!RL.length&&!DR.length&&!RD.length)return;
const rp=a=>a[Math.floor(Math.random()*a.length)];
const LVO=l=>LVS.indexOf(l);
const RS=store.get('rolest',{cat:'all',lv:'all',dcat:'all',rlv:'all'});const rsave=()=>store.set('rolest',RS);
let RP=null; // current role-play state {id,vals,swap,tw,model}
const MODES=window.SPKMODES||[],modeBar=window.SPKMODEBAR||(()=>'');
if(RL.length)MODES.push(['roles','🎭 Role-play']);if(DR.length)MODES.push(['drama','🎬 Drama scenes']);
/* sequential speech for dialogues and scenes */
let seqOn=false,seqNo=0;function speakSeq(lines,voices){try{speechSynthesis.cancel();seqOn=true;const ben=++seqNo;const vs=speechSynthesis.getVoices().filter(v=>/^en/.test(v.lang));let i=0;
 const next=()=>{if(ben!==seqNo)return;if(!seqOn||i>=lines.length){seqOn=false;document.querySelectorAll('.dline.on').forEach(x=>x.classList.remove('on'));return}const [who,t]=lines[i];if(who==='—'||!t){i++;return next()}const u=new SpeechSynthesisUtterance(t.replace(/<[^>]+>/g,''));u.lang='en-GB';u.rate=.9;
  const vi=voices?voices.indexOf(who):-1;if(vs.length>1&&vi>=0)u.voice=vs[vi%vs.length];u.pitch=vi>=0?[1,1.15,.85,1.3,.75][vi%5]:1;
  document.querySelectorAll('.dline').forEach((x,k)=>x.classList.toggle('on',k===i));u.onend=()=>{i++;next()};u.onerror=()=>{i++;next()};speechSynthesis.speak(u)};next()}catch(e){}}
function stopSeq(){seqOn=false;try{speechSynthesis.cancel()}catch(e){}}
const fillV=(s,v)=>String(s).replace(/\{(\w+)\}/g,(m,k)=>v[k]!=null?v[k]:m);
const sel=(id,cur,opts)=>`<select id="${id}">${opts.map(([v,l])=>`<option value="${esc(v)}" ${v===cur?'selected':''}>${esc(l)}</option>`).join('')}</select>`;
const lvOpts=[['all','All levels'],...LVS.map(l=>[l,l])];

/* ---------- role-play ---------- */
const RCATS=[...new Set(RL.map(r=>r.cat))];
const rFilter=()=>RL.filter(r=>(RS.cat==='all'||r.cat===RS.cat)&&(RS.lv==='all'||r.lv===RS.lv));
const nTw=RL.reduce((a,r)=>a+r.tw.length,0);
function rolesView(){const L=rFilter();
 return `${modeBar('roles')}<h1>🎭 Role-play: real-life dialogues</h1><p class="muted">İki kişilik gerçek hayat senaryoları: limonata standı, sinema ve maç bileti, banka, doktor, havaalanı… Her kart: iki rol, hedefler, kullanılacak kalıplar, ipuçları, örnek diyalog ve sürprizler (twist). Detaylar (fiyat, film, şehir…) her açılışta değişir: ${RL.length} senaryo × ${nTw} sürpriz × değişken detaylar = yüzlerce farklı konuşma.</p>
 <div class="row" style="margin-bottom:12px"><label><b>Category</b> ${sel('rcat',RS.cat,[['all','All'],...RCATS.map(c=>[c,c])])}</label><label><b>Level</b> ${sel('rlv',RS.lv,lvOpts)}</label><button class="btn" data-rx="rand">🎲 Random scenario</button></div>
 ${(RS.cat==='all'?RCATS:[RS.cat]).map(c=>{const xs=L.filter(r=>r.cat===c).sort((a,b)=>LVO(a.lv)-LVO(b.lv));return xs.length?`<div class="sec"><h2>${esc(c)}</h2><div class="grid">${xs.map(r=>`<a class="card unit" style="--c:#7b2d8e" href="#role-${r.id}"><h3>${esc(r.title)}</h3><p>${esc(r.tr)} · ${lvB(r.lv)}<br><span class="muted">${esc(r.a.r)} ↔ ${esc(r.b.r)}</span></p></a>`).join('')}</div></div>`:''}).join('')||'<p>No scenario for this filter.</p>'}`}
function newVals(r){const v={};Object.keys(r.vars||{}).forEach(k=>v[k]=rp(r.vars[k]));return v}
function roleView(id){const r=RL.find(x=>x.id===id);if(!r)return rolesView();if(!RP||RP.id!==id)RP={id,vals:newVals(r),swap:false,tw:null,model:false};
 const v=RP.vals,[A,B]=RP.swap?[r.b,r.a]:[r.a,r.b],[pA,pB]=RP.swap?[r.pb,r.pa]:[r.pa,r.pb];
 const card=(lab,col,x,ph)=>`<div class="card" style="border:3px solid ${col}"><h3 class="renk" style="margin-top:0;--c:${col}">${lab}: ${esc(x.r)}</h3><p><b>Your goal:</b> ${esc(fillV(x.g,v))}</p><b>Useful phrases</b><ul class="ex">${ph.map(p=>`<li>${sayBtn(p)}<span>${esc(p)}</span></li>`).join('')}</ul></div>`;
 const model=r.model.map(([w,t])=>{const who=(w==='A')!==RP.swap?'A':'B';const col=who==='A'?'#1f6feb':'#e5383b';const role=w==='A'?r.a.r:r.b.r;return `<div class="dline" style="border-left:5px solid ${col}"><b class="renk" style="--c:${col}">${esc(role)}:</b> ${sayBtn(fillV(t,v))} ${esc(fillV(t,v))}</div>`}).join('');
 return `<a class="crumb" href="#roles">‹ Role-play</a><h1>${esc(r.title)} ${lvB(r.lv)}</h1><p class="muted">${esc(r.cat)} · ${esc(r.tr)}. Work in pairs: Student A and Student B. Read your card, plan for one minute, then talk for 2–3 minutes without reading the model.</p>
 <div class="row" style="margin-bottom:10px"><button class="btn sm alt" data-rx="swap">🔀 Swap roles</button><button class="btn sm alt" data-rx="vals">🎲 New details</button><button class="btn sm" data-rx="tw">⚡ Twist!</button><button class="btn sm alt" data-rx="timer">⏱ 3-minute timer</button><span class="timer" id="rtm" style="display:none"></span></div>
 ${RP.tw?`<div class="twist" style="margin-bottom:10px">⚡ Twist: ${esc(fillV(RP.tw,v))}</div>`:''}
 <div class="duel">${card('Student A','#1f6feb',A,pA)}${card('Student B','#e5383b',B,pB)}</div>
 <div class="sec"><h2>Konuşma değerlendirmesi</h2>${SPKSPEECH.widget(r.title)}</div>
 <div class="sec card"><h3 style="margin-top:0">💡 Tips & clues</h3><ul>${r.tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul><p class="muted">Remember: greet → say what you want → ask questions → solve the problem → thank and say goodbye.</p></div>
 <div class="sec"><button class="btn alt" data-rx="model">${RP.model?'Hide':'Show'} the model dialogue</button> ${RP.model?`<button class="btn sm" data-rx="playm">▶ Listen to it all</button>`:''}</div>
 ${RP.model?`<div class="sec dlg">${model}</div>`:''}
 <div class="row sec"><button class="btn" data-rx="done">We did it! (+10 XP)</button><button class="btn alt" data-rx="rand">🎲 Another scenario</button></div>`}

/* ---------- drama ---------- */
const DP=[...new Set(DR.map(d=>d.play))];
let DS=null; // {id, me, hide}
function dramaView(){const L=DR.filter(d=>RS.dcat==='all'||d.kind===RS.dcat);const byPlay={};L.forEach(d=>(byPlay[d.play]=byPlay[d.play]||[]).push(d));
 return `${modeBar('drama')}<h1>🎬 Drama scenes</h1><p class="muted">Klasik oyunlardan ve özgün stüdyo metinlerinden sahneler: rolünü seç, kendi repliklerini oku, diğer rolleri uygulama seslendirsin. Telaffuz ve vurgu ipuçları, kelimeler ve tartışma soruları var. Shakespeare ve eski oyunlar orijinal dilinde (yanında modern İngilizcesi); Yunan ve çeviri oyunlar sade İngilizceye uyarlandı. ${DR.length} sahne, ${DP.length} oyun.</p>
 <div class="row" style="margin-bottom:12px"><label><b>Type</b> ${sel('dcat',RS.dcat,[['all','All'],['tragedy','Tragedy'],['comedy','Comedy'],['other','History, problem plays & more'],...SPKDRAMASTUDIO.genres])}</label><button class="btn" data-rx="drand">🎲 Random scene</button>${window.SPKMYDRAMA?.button||''}</div>
 ${Object.keys(byPlay).map(p=>{const xs=byPlay[p];const d0=xs[0];return `<div class="sec"><h3 style="margin-bottom:4px">${esc(p)} <span class="muted" style="font-weight:400">· ${esc(d0.author)}, ${esc(d0.year)}</span></h3><div class="row">${xs.map(d=>`<a class="btn sm alt" href="#scene-${d.id}">${esc(d.scene)} ${lvB(d.lv)}</a>`).join('')}</div></div>`}).join('')}`}
function sceneView(id){const d=DR.find(x=>x.id===id)||window.SPKMYDRAMA?.scene(id);if(!d)return dramaView();if(!DS||DS.id!==id)DS={id,me:null,hide:false};
 const chars=[...new Set(d.lines.map(l=>l[0]).filter(c=>c!=='—'))];
 const lines=d.lines.map(([c,t,g])=>{const mine=c===DS.me;const col=c==='—'?'#888':['#1f6feb','#e5383b','#1f9d55','#c98a00','#7b2d8e'][chars.indexOf(c)%5];const shown=mine&&DS.hide?esc(t.split(' ').slice(0,2).join(' '))+' …':esc(t);
  return `<div class="dline ${mine?'mine':''}" style="border-left:5px solid ${col}">${c==='—'?`<i class="muted">${esc(t)}</i>`:`<b class="renk" style="--c:${col}">${esc(c)}:</b> ${mine?'':sayBtn(t)} <span style="white-space:pre-line">${shown}</span>${mine?SPKSPEECH.widget(t,'read'):''}${g?`<div class="muted" style="font-size:.9em">↳ ${esc(g)}</div>`:''}`}</div>`}).join('');
 return `<a class="crumb" href="#${d.mine?'drama-maker/'+esc(d.mine):'drama'}">‹ ${d.mine?esc(d.play):'Drama scenes'}</a><h1>${esc(d.play)}: ${esc(d.scene)} ${lvB(d.lv)}</h1><p class="muted">${d.mine?'Kendi oluşturduğun drama':esc(d.author)+', '+esc(d.year)} ${d.mine?'':'· '}${d.mine?'':d.original?'Original Speakopat Studio scene':d.adapted?'Adapted into simple modern English':'Original text, with modern English help (↳)'}</p>
 <div class="card"><b>The situation:</b> ${esc(d.ctx)}<br><span class="muted">${esc(d.tr||'')}</span></div>
 <div class="row sec"><b>Choose your role:</b>${chars.map(c=>`<button class="btn sm ${DS.me===c?'':'alt'}" data-dme="${esc(c)}">${esc(c)}</button>`).join('')}${DS.me?`<button class="btn sm alt" data-rx="dhide">${DS.hide?'Show my lines':'🙈 Hide my lines (rehearse)'}</button>`:''}<button class="btn sm" data-rx="dplay">▶ Listen to the scene</button><button class="btn sm alt" data-rx="dstop">■ Stop</button></div>
 <div class="sec dlg">${lines}</div>
   ${d.mine?'':`<details class="sec card"><summary><b>Original rehearsal continuation</b></summary><p class="muted">Speakopat Studio improvisation practice. These lines are additional practice material.</p>
   <div class="dlg">${SPKDRAMASTUDIO.continuation(d).map(([c,t])=>'<div class="dline"><b>'+esc(c)+':</b> '+sayBtn(t)+' '+esc(t)+'</div>').join('')}</div></details>`}
   <div class="row sec">${(d.sibs||DR.filter(x=>x.play===d.play)).filter(x=>x.id!==d.id).map(x=>'<a class="btn sm alt" href="#scene-'+esc(x.id)+'">'+esc(x.scene)+'</a>').join('')}</div>
 ${d.words&&d.words.length?`<div class="sec card"><h3 style="margin-top:0">📖 Words</h3><ul class="ex">${d.words.map(([w,m])=>`<li>${sayBtn(w)}<span><b>${esc(w)}</b> = ${esc(m)}</span></li>`).join('')}</ul></div>`:''}
 ${d.tips&&d.tips.length?`<div class="sec card"><h3 style="margin-top:0">🗣 Pronunciation & acting tips</h3><ul>${d.tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`:''}
 ${d.qs&&d.qs.length?`<div class="sec card"><h3 style="margin-top:0">💬 Talk about it</h3><ul class="ex">${d.qs.map(q=>`<li>${sayBtn(q)}<span>${esc(q)}</span></li>`).join('')}</ul></div>`:''}
 <div class="row sec"><button class="btn" data-rx="ddone">We performed it! (+10 XP)</button><button class="btn alt" data-rx="drand">🎲 Another scene</button></div>`}

/* ---------- reading ---------- */
function readingView(){const lv=RS.rlv,rt=RS.rtopic||'all',topics=[...new Set(RD.map(r=>r.topic).filter(Boolean))].sort();const L=RD.filter(r=>(lv==='all'||r.lv===lv)&&(rt==='all'||r.topic===rt)).sort((a,b)=>LVO(a.lv)-LVO(b.lv));const s=scores();
 return `<a class="crumb" href="#learn">‹ Learn</a><h1>📖 Reading</h1><p class="muted">Pre-A1'den C2'ye okuma metinleri: önce metni oku (istersen dinle), kelimelere bak, sonra soruları çöz. Her quiz her açılışta farklı soru tipleriyle gelir. ${RD.length} metin.</p>
 <div class="row" style="margin-bottom:12px">${['all',...LVS].map(l=>`<button class="btn sm ${lv===l?'':'alt'}" data-rlv="${l}">${l==='all'?'All':l}</button>`).join('')}<label>Topic <select id="reading-topic"><option value="all">All topics</option>${topics.map(t=>'<option value="'+esc(t)+'" '+(t===rt?'selected':'')+'>'+esc(t)+'</option>').join('')}</select></label><a class="btn sm" href="#q-rd:mix">Mixed reading quiz</a></div>
 ${LVS.filter(l=>lv==='all'||l===lv).map(l=>{const xs=L.filter(r=>r.lv===l);return xs.length?`<div class="sec"><h2>${lvB(l)} ${l}</h2><div class="grid">${xs.map(r=>`<a class="card unit" style="--c:#1f6f8b" href="#read-${r.id}"><h3>${esc(r.title)}</h3><p>${esc(r.topic)} · ${r.text.split(/\s+/).length} words · ${r.q.length} questions ${s['rd:'+r.id]?'· '+s['rd:'+r.id]+'%':''}</p></a>`).join('')}</div></div>`:''}).join('')}`}
function readView(id){const r=RD.find(x=>x.id===id);if(!r)return readingView();
 return `<a class="crumb" href="#reading">‹ Reading</a><h1>${esc(r.title)} ${lvB(r.lv)}</h1><p class="muted">${esc(r.topic)} · ${r.text.split(/\s+/).length} words</p>
 <div class="row"><button class="btn sm" data-rx="rplay">▶ Listen</button><button class="btn sm alt" data-rx="dstop">■ Stop</button></div>
 ${r.fictional?(GIT?'<p class="muted">Testo originale per esercitarsi. Le situazioni e le organizzazioni descritte sono immaginarie.</p>':'<p class="muted">Original practice passage. The situations and organisations described are fictional.</p>'):''}
 ${r.source?'<p><a href="'+esc(r.source)+'" target="_blank" rel="noopener noreferrer">Source / Fonte ↗</a></p>':''}
 ${r.pre?`<div class="card sec"><b>Before you read:</b> ${esc(r.pre)}</div>`:''}
 <p class="muted">Bir kelimeye dokun veya metni seç. Cümle ve paragrafın anlamına da bakıp kelime defterine ekleyebilirsin.</p><div class="psg" style="max-height:none;font-size:1.12rem;white-space:pre-wrap">${esc(r.text)}</div>
 ${r.gl&&r.gl.length?`<div class="sec card"><h3 style="margin-top:0">📖 Key words</h3><ul class="ex">${r.gl.map(([w,m])=>`<li>${sayBtn(w)}<span><b>${esc(w)}</b> = ${esc(m)}</span></li>`).join('')}</ul></div>`:''}
 <div class="row sec"><a class="btn" href="#q-rd:${r.id}">Answer the questions (${r.q.length})</a>${r.talk?'':''}</div>
 ${r.talk&&r.talk.length?`<div class="sec card"><h3 style="margin-top:0">💬 After reading: talk or write</h3><ul class="ex">${r.talk.map(q=>`<li>${sayBtn(q)}<span>${esc(q)}</span></li>`).join('')}</ul></div>`:''}`}
/* reading questions: ['mc',q,opts,idx,why] / ['gap',q,answers,why] / ['tf',statement,true|false,why]; quiz shows the text with each question */
function rdItems(r){const out=[];const P=r.text+'⁂';r.q.forEach(q=>{if(q[0]==='tf')out.push(['mc',P+'True or false?\n'+q[1],['True','False','Not given'].slice(0,q[4]?3:2),q[2]===true?0:q[2]===false?1:2,q[3]||'']);else if(q[0]==='mc'){const o=shuffle(q[2]);out.push(['mc',P+q[1],o,o.indexOf(q[2][q[3]]),q[4]||''])}else out.push(['gap',P+q[1],q[2],q[3]||''])});
 (r.gl||[]).filter(([w])=>!r.fictional||r.text.toLowerCase().includes(w.toLowerCase())).forEach(([w,m])=>{const o=shuffle((r.gl||[]).filter(x=>x[0]!==w).map(x=>x[1])).slice(0,3);if(o.length>=2)out.push(['mc',P+`In the text, “${w}” means…`,shuffle([m,...o]),-1,w+' = '+m])});
 out.forEach(q=>{if(q[0]==='mc'&&q[3]===-1){const w=q[4].split(' = ')[1];q[3]=q[2].indexOf(w)}});return out}
const _sqR=startQuiz;startQuiz=function(key){if(key&&key.startsWith('rd:')){const id=key.slice(3);let pool,title;
  if(id==='mix'){const rs=RD.filter(r=>(RS.rlv==='all'||r.lv===RS.rlv)&&(!RS.rtopic||RS.rtopic==='all'||r.topic===RS.rtopic));pool=shuffle(rs).slice(0,5).flatMap(r=>shuffle(rdItems(r)).slice(0,2).map(q=>({q,tid:'rd:'+r.id})));title='Reading: mixed quiz'}
  else{const r=RD.find(x=>x.id===id);if(!r)return readingView();const it=rdItems(r);pool=shuffle(it.filter((q,i)=>i<r.q.length)).concat(shuffle(it.slice(r.q.length)).slice(0,3)).map(q=>({q,tid:'rd:'+id}));title='📖 '+r.title}
  Q={key,title,pool:applyMode(pool),i:0,res:[],answered:false};return quizView()}return _sqR.apply(this,arguments)};

/* ---------- routing & events ---------- */
const _rtR=route;route=function(){const h=(location.hash||'').slice(1);let html=null,tab='speak';stopSeq();
 if(h==='roles')html=rolesView();else if(h.startsWith('role-'))html=roleView(h.slice(5));else if(h==='drama')html=dramaView();else if(h.startsWith('scene-'))html=sceneView(h.slice(6));
 else if(h==='reading'){html=readingView();tab='learn'}else if(h.startsWith('read-')){html=readView(h.slice(5));tab='learn'}
 if(html===null){const r=_rtR.apply(this,arguments);if(h==='learn'&&RD.length){const row=app.querySelector('a[href="#lit"]')||app.querySelector('a[href="#sounds"]');if(row&&!app.querySelector('a[href="#reading"]'))row.insertAdjacentHTML('beforebegin','<a class="btn" href="#reading">📖 Reading (Pre-A1 → C2)</a>')}
  if(h==='practice'&&RD.length&&!app.querySelector('a[href="#reading"]')){const c=app.querySelector('h1');if(c)c.insertAdjacentHTML('afterend','<div class="row" style="margin:6px 0 10px"><a class="btn alt" href="#reading">📖 Reading texts & questions</a><a class="btn alt" href="#roles">🎭 Role-play</a><a class="btn alt" href="#drama">🎬 Drama scenes</a></div>')}return r}
 stopTimer();app.innerHTML=html;document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t===tab));window.scrollTo(0,0);bind();pill()};
let rT=null;
document.addEventListener('change',e=>{const t=e.target;if(t.id==='rcat'){RS.cat=t.value;rsave();route()}else if(t.id==='rlv'){RS.lv=t.value;rsave();route()}else if(t.id==='dcat'){RS.dcat=t.value;rsave();route()}});
document.addEventListener('change',e=>{if(e.target.id==='reading-topic'){RS.rtopic=e.target.value;rsave();route();}});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-rx],[data-dme],[data-rlv]');if(!b)return;e.preventDefault();
 if(b.dataset.rlv){RS.rlv=b.dataset.rlv;rsave();return route()}
 if(b.dataset.dme!=null){DS.me=DS.me===b.dataset.dme?null:b.dataset.dme;DS.hide=false;return route()}
 const k=b.dataset.rx,h=location.hash.slice(1);
 if(k==='rand'){const L=rFilter().length?rFilter():RL;RP=null;location.hash='role-'+rp(L).id;return}
 if(k==='drand'){const L=DR.filter(d=>RS.dcat==='all'||d.kind===RS.dcat);DS=null;location.hash='scene-'+rp(L.length?L:DR).id;return}
 if(k==='swap'){RP.swap=!RP.swap;return route()}
 if(k==='vals'){const r=RL.find(x=>x.id===RP.id);RP.vals=newVals(r);RP.tw=null;return route()}
 if(k==='tw'){const r=RL.find(x=>x.id===RP.id);let t=rp(r.tw);if(r.tw.length>1)while(t===RP.tw)t=rp(r.tw);RP.tw=t;return route()}
 if(k==='model'){RP.model=!RP.model;return route()}
 if(k==='playm'){const r=RL.find(x=>x.id===RP.id);return speakSeq(r.model.map(([w,t])=>[w,fillV(t,RP.vals)]),['A','B'])}
 if(k==='timer'){const el=document.getElementById('rtm');if(!el)return;el.style.display='';let s=180;clearInterval(rT);el.textContent='3:00';rT=setInterval(()=>{s--;el.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');if(s<=0||!document.body.contains(el)){clearInterval(rT);if(s<=0){el.textContent="Time's up!";playDone()}}},1000);return}
 if(k==='done'){if(onceToday('role',RP.id)){addXP(10);notify('Great role-play! (+10 XP)',1)}else notify('Nice! Try another scenario.');b.disabled=true;return}
 if(k==='ddone'){if(onceToday('scene',DS.id)){addXP(10);notify('Bravo! (+10 XP)',1)}else notify('Bravo!');b.disabled=true;return}
 if(k==='dhide'){DS.hide=!DS.hide;return route()}
 if(k==='dplay'){const d=DR.find(x=>x.id===DS.id);const chars=[...new Set(d.lines.map(l=>l[0]))];return speakSeq(d.lines.map(l=>[l[0],l[1]]),chars)}
 if(k==='dstop')return stopSeq();
 if(k==='rplay'){const r=RD.find(x=>x.id===h.slice(5));if(r)speakSeq(r.text.split(/\n+/).filter(Boolean).map(p=>['N',p]),['N'])}
});
})();
/* ROLEX END */
/* LANGX START */
/* Language switch: English / Italiano / Deutsch / Español / Türkçe (EN). */
const LANG=window.SPKLANG||'en',IT=LANG==='it';
const LANG_META={
 en:{brand:'English',title:'Speakopat English',label:'🇬🇧 EN'},
 it:{brand:'Italiano',title:'Speakopat Italiano',label:'🇮🇹 IT'},
 de:{brand:'Deutsch',title:'Speakopat Deutsch',label:'🇩🇪 DE'},
 es:{brand:'Español',title:'Speakopat Español',label:'🇪🇸 ES'},
 tr:{brand:'Türkçe (EN)',title:'Speakopat Turkish (for Foreigners)',label:'🇹🇷 TR (EN)'}
};
function setLang(l){store.set('lang',l);location.hash='#home';location.reload()}
{const br=document.querySelector('.brand');
 if(br){const lm=LANG_META[LANG]||LANG_META.en;if(LANG!=='en'){const sp=br.querySelector('span');if(sp)sp.textContent=lm.brand;br.setAttribute('aria-label',lm.title+' home');document.title=lm.title}
  br.insertAdjacentHTML('afterend',`<select id="langsw" class="langsw" title="Change language / Dil değiştir" aria-label="Change language">${Object.entries(LANG_META).map(([k,v])=>`<option value="${k}" ${k===LANG?'selected':''}>${v.label}</option>`).join('')}</select>`);
  document.getElementById('langsw').addEventListener('change',e=>setLang(e.target.value))}}
const LXR_BY_LANG={
 it:[[/Learn English with Speakopat/g,'Impara l\'italiano con Speakopat'],[/Grade 11 grammar in 12 units/g,'Italian grammar in 11 units (A1–C2)'],[/Excellence Grade 11 kitabındaki 12 ünite/g,'A1\'den C2\'ye 11 İtalyanca gramer ünitesi'],[/, Cambridge sınav seviyelerine göre: Starters, Movers, Flyers, Key \(KET\), Preliminary \(PET\), First \(FCE\), Advanced \(CAE\), Proficiency \(CPE\)\./g,', seviyelere göre (CILS / CELI A1–C2).'],[/\("I think it's… because…"\)/g,'("Secondo me è… perché…")'],[/İngilizcenin 45 sesi \(Ozan hocanın IPA tablosu\)/g,'İtalyancanın sesleri (ünlüler, ünsüzler, gl, gn, sc, çift ünsüzler)'],[/İngiliz ve Amerikan edebiyatı, Türk edebiyatı \(İngilizce anlatmayı öğren\)/g,'İtalyan edebiyatı (Dante\'den Calvino\'ya)'],[/🇹🇷↔🇬🇧/g,'🇹🇷↔🇮🇹'],[/YDS, YDT \(YKS Dil\), Cambridge ve IELTS/g,'CILS, CELI, PLIDA ve YDS İtalyanca'],[/Exams: YDS · YDT · Cambridge · IELTS/g,'Esami: CILS · CELI · PLIDA · YDS'],[/İngilizcede/g,'İtalyancada'],[/İngilizcenin/g,'İtalyancanın'],[/İngilizceyi/g,'İtalyancayı'],[/Speakopat English/g,'Speakopat Italiano'],[/Cambridge vocabulary/g,'Vocabulary by level'],[/Vocabulary practice: Cambridge/g,'Vocabulary practice'],[/Grammar \(Excellence units\)/g,'Grammar units'],[/Excellence Grade 11/g,'Speakopat Italiano'],[/English/g,'Italian'],[/İngilizce/g,'İtalyanca'],[/İngiliz/g,'İtalyan'],[/Pre-A1'den C2'ye/g,"A1'den C2'ye"]],
 de:[[/Learn English with Speakopat/g,'Lerne Deutsch mit Speakopat'],[/Grade 11 grammar in 12 units/g,'Almanca grameri 8 ünitede (A1–C2), Türkçe açıklamalarla'],[/Excellence Grade 11 kitabındaki 12 ünite/g,'A1\'den C2\'ye 8 Almanca gramer ünitesi'],[/, Cambridge sınav seviyelerine göre: Starters, Movers, Flyers, Key \(KET\), Preliminary \(PET\), First \(FCE\), Advanced \(CAE\), Proficiency \(CPE\)\./g,', seviyelere göre (Goethe / Telc / TestDaF A1–C2).'],[/\("I think it's… because…"\)/g,'("Ich finde, dass… weil…")'],[/İngilizcenin 45 sesi \(Ozan hocanın IPA tablosu\)/g,'Almancanın sesleri (Umlaut ä/ö/ü, ich/ach-Laut, sch, z=ts, çift ünlüler)'],[/İngiliz ve Amerikan edebiyatı, Türk edebiyatı \(İngilizce anlatmayı öğren\)/g,'Alman edebiyatı (Goethe\'den Kafka ve Özdamar\'a)'],[/🇹🇷↔🇬🇧/g,'🇹🇷↔🇩🇪'],[/YDS, YDT \(YKS Dil\), Cambridge ve IELTS/g,'Goethe-Zertifikat, Telc, TestDaF ve YDS Almanca'],[/Exams: YDS · YDT · Cambridge · IELTS/g,'Prüfungen: Goethe · Telc · TestDaF · YDS'],[/İngilizcede/g,'Almancada'],[/İngilizcenin/g,'Almancanın'],[/İngilizceyi/g,'Almancayı'],[/Speakopat English/g,'Speakopat Deutsch'],[/Cambridge vocabulary/g,'Vocabulary by level'],[/Vocabulary practice: Cambridge/g,'Vocabulary practice'],[/Grammar \(Excellence units\)/g,'Grammar units'],[/Excellence Grade 11/g,'Speakopat Deutsch'],[/English/g,'German'],[/İngilizce/g,'Almanca'],[/İngiliz/g,'Alman']],
 es:[[/Learn English with Speakopat/g,'Aprende español con Speakopat'],[/Grade 11 grammar in 12 units/g,'İspanyolca grameri 8 ünitede (A1–C2), Türkçe açıklamalarla'],[/Excellence Grade 11 kitabındaki 12 ünite/g,'A1\'den C2\'ye 8 İspanyolca gramer ünitesi'],[/, Cambridge sınav seviyelerine göre: Starters, Movers, Flyers, Key \(KET\), Preliminary \(PET\), First \(FCE\), Advanced \(CAE\), Proficiency \(CPE\)\./g,', seviyelere göre (DELE / SIELE A1–C2).'],[/\("I think it's… because…"\)/g,'("Creo que… porque…")'],[/İngilizcenin 45 sesi \(Ozan hocanın IPA tablosu\)/g,'İspanyolcanın sesleri (5 saf ünlü, ñ, rr, j, c/z, ll)'],[/İngiliz ve Amerikan edebiyatı, Türk edebiyatı \(İngilizce anlatmayı öğren\)/g,'İspanyol ve Latin Amerika edebiyatı (Cervantes\'ten García Márquez\'e)'],[/🇹🇷↔🇬🇧/g,'🇹🇷↔🇪🇸'],[/YDS, YDT \(YKS Dil\), Cambridge ve IELTS/g,'DELE, SIELE ve YDS İspanyolca'],[/Exams: YDS · YDT · Cambridge · IELTS/g,'Exámenes: DELE · SIELE · YDS'],[/İngilizcede/g,'İspanyolcada'],[/İngilizcenin/g,'İspanyolcanın'],[/İngilizceyi/g,'İspanyolcayı'],[/Speakopat English/g,'Speakopat Español'],[/Cambridge vocabulary/g,'Vocabulary by level'],[/Vocabulary practice: Cambridge/g,'Vocabulary practice'],[/Grammar \(Excellence units\)/g,'Grammar units'],[/Excellence Grade 11/g,'Speakopat Español'],[/English/g,'Spanish'],[/İngilizce/g,'İspanyolca'],[/İngiliz/g,'İspanyol']],
 tr:[[/Learn English with Speakopat/g,'Learn Turkish with Speakopat (in English)'],[/Grade 11 grammar in 12 units, with Turkish explanations/g,'Turkish for foreigners in 8 units (A1–C2), explained in clear English'],[/Excellence Grade 11 kitabındaki 12 ünite/g,'8 Turkish grammar units from A1 to C2 (explained in English)'],[/kurallar Türkçe/g,'explained in English'],[/Anında geri bildirim/g,'Instant feedback'],[/Çarkıfelek ve sayaç/g,'Spin wheel & timer'],[/İlerlemen bu cihazda saklanır/g,'Saved on this device'],[/Bir ünite ya da konu seç\. Her soruda neden doğru olduğunu Türkçe açıklıyoruz\./g,'Choose a unit or topic. Every question explains the Turkish rule clearly in English.'],[/, Cambridge sınav seviyelerine göre: Starters, Movers, Flyers, Key \(KET\), Preliminary \(PET\), First \(FCE\), Advanced \(CAE\), Proficiency \(CPE\)\./g,' by CEFR level (TÖMER / TYS A1–C2, English translations).'],[/\("I think it's… because…"\)/g,'("Bence… çünkü…")'],[/İngilizcenin 45 sesi \(Ozan hocanın IPA tablosu\)/g,'Turkish sounds & vowel harmony (ı, ö, ü, ç, ş, ğ, c)'],[/İngiliz ve Amerikan edebiyatı, Türk edebiyatı \(İngilizce anlatmayı öğren\)/g,'Turkish literature & culture (Yunus Emre to Orhan Pamuk)'],[/🇹🇷↔🇬🇧/g,'🇬🇧↔🇹🇷'],[/YDS, YDT \(YKS Dil\), Cambridge ve IELTS/g,'TÖMER and TYS (Yunus Emre Institute) Turkish Proficiency Exams'],[/Exams: YDS · YDT · Cambridge · IELTS/g,'Exams: TÖMER · TYS'],[/Speakopat English/g,'Speakopat Turkish'],[/Cambridge vocabulary/g,'Turkish vocabulary by level'],[/Vocabulary practice: Cambridge/g,'Turkish vocabulary practice'],[/Grammar \(Excellence units\)/g,'Turkish grammar units'],[/Excellence Grade 11/g,'Speakopat Turkish'],[/English/g,'Turkish']]
};
const LXR=LXR_BY_LANG[LANG]||[];
function lx(root){if(!LXR.length||!root)return;const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=tw.nextNode()){if(n.parentElement&&n.parentElement.closest('.nolx'))continue;let t=n.nodeValue,o=t;for(const [a,b] of LXR)t=t.replace(a,b);if(t!==o)n.nodeValue=t}
 root.querySelectorAll('[placeholder],[title],[aria-label]').forEach(e=>{for(const k of ['placeholder','title','aria-label']){const v=e.getAttribute(k);if(v){let t=v;for(const [a,b] of LXR)t=t.replace(a,b);if(t!==v)e.setAttribute(k,t)}}})}
if(LXR.length){let busy=false;new MutationObserver(()=>{if(busy)return;busy=true;try{lx(app)}finally{busy=false}}).observe(app,{childList:true,subtree:true,characterData:false});
 const _lt=document.querySelector('#tabs');if(_lt)lx(_lt)}
/* LANGX END */
/* EXAMX START */
/* Exams hub: YDS, YDT, Cambridge, IELTS + exam/academic vocabulary. Reading passages use "passage⁂question". */
const EXU=LU.filter(u=>u.exam);
const XV=()=>V.filter(L=>L.grp&&L.grp!=='500');
function examsView(){const s=scores();const xv=XV();
 const vc=L=>`<a class="card unit" style="--c:#8e44ad" href="#vl-${vk(L)}"><span class="n">${lvB(L.lv)}</span><h3>${esc(L.exam)}</h3><p>${esc(L.tr)} · ${L.sets.length} sets · ${L.sets.reduce((a,x)=>a+x.w.length,0)} words</p></a>`;
 return `<a class="crumb" href="#learn">‹ Learn</a><h1>🎓 Exams</h1><p class="muted">YDS, YDT (YKS Dil), Cambridge ve IELTS: sınav formatı, her soru tipi için strateji, özgün pratik soruları ve okuma parçaları. Her dersin sonunda quiz var; ünite quizi tüm soru tiplerini karıştırır.</p>
 <div class="grid">${EXU.map(u=>`<a class="card unit" style="--c:${u.color}" href="#u-${u.id}"><span class="n">${esc(u.n)}</span><h3>${esc(u.title)}</h3><p>${esc(u.tr)} · ${u.topics.length} ders · ${u.topics.reduce((a,t)=>a+t.q.length,0)} soru</p><div class="bar"><i style="width:${unitPct(u)}%"></i></div></a>`).join('')}</div>
 <div class="sec"><h2>Quick tests</h2><div class="row">${EXU.map(u=>`<a class="btn sm" style="background:color-mix(in oklab,${u.color} 78%,#000);color:#fff" href="#q-${u.id}">${esc(u.n)} mixed test</a>`).join('')}${[['yds-reading1','YDS reading'],['ydt-reading1','YDT reading'],['ydt-situation','YDT situation'],['ielts-reading','IELTS T/F/NG'],['cam-fce','B2 First Use of English'],['iex-cils','CILS B1'],['iex-yds','YDS İtalyanca']].filter(([id])=>topicById(id).length).map(([id,l])=>`<a class="btn sm alt" href="#q-${id}">${l}</a>`).join('')}</div></div>
 ${xv.length?`<div class="sec"><h2>Exam & academic vocabulary</h2><div class="grid">${xv.map(vc).join('')}</div></div>`:''}
 ${EXU.map(u=>`<div class="sec"><h3 class="renk" style="--c:${u.color}">${esc(u.title)}</h3><div class="row">${u.topics.map(t=>`<a class="btn sm alt" href="#t-${t.id}">${esc(t.title)} ${s[t.id]?'· '+s[t.id]+'%':''}</a>`).join('')}</div></div>`).join('')}
 <p class="muted"><small>${MARKANOT}</small></p>`}
const psgFix=h=>h.replace(/(<div class="qtext"[^>]*>)([\s\S]*?)⁂/,(m,a,p)=>`<div class="psg">${p}</div>${a}`).replace(/⁂/g,' ▶ ');
{const _qv=quizView;quizView=function(){return psgFix(_qv.apply(this,arguments))}}
if(typeof battleQ==='function'){const _bq=battleQ;battleQ=function(){return psgFix(_bq.apply(this,arguments))}}
{const _u3=unit;unit=function(id){let h=_u3(id);const u=LU.find(x=>x.id===id);if(u&&u.exam)h=h.replace('href="#sounds">‹ Sounds & Linguistics','href="#exams">‹ Exams').replace('>Unit '+u.n+': ','>')+`<p class="muted"><small>${MARKANOT}</small></p>`;return h}}
{const hideX=f=>function(){const x=XV();if(!x.length)return f.apply(this,arguments);const keep=V.slice();V.splice(0,V.length,...V.filter(L=>!x.includes(L)));try{return f.apply(this,arguments)}finally{V.splice(0,V.length,...keep)}};
 const _vh=vocabHome;const _vh2=hideX(_vh);vocabHome=function(){const x=XV();return _vh2()+(x.length?`<div class="sec"><h2>Exam & academic vocabulary</h2><p class="muted">YDS ve YDT kelime listeleri, sınav phrasal verb\'leri, bağlaçlar ve "basit kelime → akademik karşılığı" setleri.</p><div class="grid">${x.map(L=>`<a class="card unit" style="--c:#8e44ad" href="#vl-${vk(L)}"><span class="n">${lvB(L.lv)}</span><h3>${esc(L.exam)}</h3><p>${esc(L.tr)} · ${L.sets.length} sets · ${L.sets.reduce((a,s)=>a+s.w.length,0)} words</p></a>`).join('')}</div></div>`:'')};
 const _pm3=practiceMenu;const _pm4=hideX(_pm3);practiceMenu=function(){const x=XV();return _pm4()+`<div class="sec"><h2>Exam practice</h2><div class="row">${EXU.map(u=>`<a class="btn sm" style="background:color-mix(in oklab,${u.color} 78%,#000);color:#fff" href="#q-${u.id}">${esc(u.n)}</a>`).join('')}${x.map(L=>`<a class="btn sm alt" href="#q-vl:${vk(L)}">${esc(L.exam)}</a>`).join('')}<a class="btn sm alt" href="#exams">All exams ›</a></div></div>`}}
{const _rt3=route;route=function(){const h=(location.hash||'').slice(1);
 if(h==='exams'){stopTimer();app.innerHTML=examsView();document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t==='learn'));window.scrollTo(0,0);bind();pill();return}
 const r=_rt3.apply(this,arguments);if(h==='learn'&&!app.querySelector('a[href="#exams"]')){const row=app.querySelector('a[href="#lit"]')||app.querySelector('a[href="#sounds"]');if(row)row.insertAdjacentHTML('beforebegin','<a class="btn" style="background:#a93226;color:#fff" href="#exams">🎓 Exams: YDS · YDT · Cambridge · IELTS</a>')}return r}}
/* EXAMX END */
/* DRAGX START */
/* Drag & drop for smartboards and touch screens: drag word-bank chips into gaps, drag answer options onto the question.
   Works with mouse, pen and finger (pointer events). Tap still works too. */
(function(){
let D=null,justDragged=0;
const SRC='[data-wb],.quiz .opt:not([disabled]),.lq [data-lqo]:not([disabled]),.dz-opt';
const css=document.createElement('style');css.textContent=`.drag-ghost{position:fixed;z-index:9999;pointer-events:none;transform:translate(-50%,-50%) scale(1.08);box-shadow:0 8px 24px rgba(0,0,0,.3);opacity:.95}
.drop-hot{outline:3px dashed var(--coral,#ff5a5f)!important;outline-offset:3px;background:rgba(255,210,63,.25)!important}
[data-wb],.quiz .opt,.lq [data-lqo]{touch-action:none;cursor:grab}.gapw.filled,.gapin.filled{background:#fff8dc}`;document.head.appendChild(css);
const targetAt=(x,y,src)=>{const el=document.elementFromPoint(x,y);if(!el)return null;
 if(src.matches('[data-wb]'))return el.closest('.gapw,.gapin,#gapin');
 if(src.matches('.quiz .opt'))return el.closest('.qtext,.qcard');
 if(src.matches('.lq [data-lqo]'))return el.closest('.lq')===src.closest('.lq')?el.closest('.lq'):null;
 return null};
document.addEventListener('pointerdown',e=>{const s=e.target.closest(SRC);if(!s||e.button>0)return;D={s,x:e.clientX,y:e.clientY,g:null,t:null,id:e.pointerId}},true);
document.addEventListener('pointermove',e=>{if(!D||e.pointerId!==D.id)return;
 if(!D.g){if(Math.hypot(e.clientX-D.x,e.clientY-D.y)<8)return;D.g=D.s.cloneNode(true);D.g.classList.add('drag-ghost');D.g.style.width=D.s.offsetWidth+'px';document.body.appendChild(D.g);try{D.s.setPointerCapture(e.pointerId)}catch(_){}}
 e.preventDefault();D.g.style.left=e.clientX+'px';D.g.style.top=e.clientY+'px';
 const t=targetAt(e.clientX,e.clientY,D.s);if(t!==D.t){if(D.t)D.t.classList.remove('drop-hot');D.t=t;if(t)t.classList.add('drop-hot')}},{passive:false});
function end(e){if(!D||e.pointerId!==D.id)return;const d=D;D=null;if(!d.g)return;d.g.remove();if(d.t)d.t.classList.remove('drop-hot');justDragged=Date.now();
 const t=d.t;if(!t)return;
 if(d.s.matches('[data-wb]')){const box=d.s.closest('.gapbox,.qcard,.sec')||document;
  if(t.dataset.from){const old=[...box.querySelectorAll('[data-wb]')].find(c=>c.dataset.wb===t.dataset.from&&c.disabled);if(old)old.disabled=false}
  t.value=d.s.dataset.wb;t.dataset.from=d.s.dataset.wb;t.classList.add('filled');t.classList.remove('ok','no');t.style.borderColor='';d.s.disabled=true;t.dispatchEvent(new Event('input',{bubbles:true}));return}
 d.s.click()}
document.addEventListener('pointerup',end,true);document.addEventListener('pointercancel',e=>{if(D&&D.g){D.g.remove();if(D.t)D.t.classList.remove('drop-hot')}D=null},true);
document.addEventListener('click',e=>{if(Date.now()-justDragged<350&&e.target.closest(SRC)&&e.isTrusted){e.stopPropagation();e.preventDefault()}},true);
// double-tap a filled gap to empty it and give the word back to the bank
document.addEventListener('dblclick',e=>{const i=e.target.closest('.gapw,.gapin');if(!i||!i.dataset.from)return;const box=i.closest('.gapbox,.qcard,.sec')||document;const c=[...box.querySelectorAll('[data-wb]')].find(c=>c.dataset.wb===i.dataset.from&&c.disabled);if(c)c.disabled=false;i.value='';delete i.dataset.from;i.classList.remove('filled','ok','no')});
})();
/* DRAGX END */
/* Speakopat classroom and question expansion */
const featureLang=GIT?'it':'en';
GEN.forTopic=tid=>{const pair=topicById(tid);return pair[1]?genFor(pair[1].title):[]};
const featureFacts={};
for(const source of [SPKTRIVIAFACTS,SPKTRIVIAEXTRA])for(const [key,rows] of Object.entries(source))
 (featureFacts[key] ||= []).push(...rows);
const triviaBank=SPKTRIVIABANK.create(SPK.fun.trivia,featureFacts,featureLang,window.SPKOPEN||{},window.SPKOPENQA||{});
SPK.fun.trivia=triviaBank.rows;
SPK.triviaGroups=triviaBank.groups.map(({id,title,indexes})=>({id,title,indexes}));
for(const g of triviaBank.groups)PK.push({id:'trivia-'+g.id,title:'Trivia Talk · '+g.title,lv:'',q:g.indexes.map(i=>{const t=triviaBank.rows[i];return ['mc',t[2],[t[3],...t[4]],0,t[5]||'Explain your answer.'];})});
SPKEXP.expandOther(SPK,featureLang);
const spCatalog=SPKCATALOG.create(S,SPKEXP,featureLang);
let spLast=null,similarUsed=new Set();
showSpeak=function(k){
 const seg=SP.segs[k];if(!seg)return;
 let pool=spPool().filter(seg.f);if(!pool.length){route();return}
 if(spLast&&spLast.k===k){const same=pool.filter(x=>x.u===spLast.u&&x.t===spLast.t);if(same.length)pool=same}
 const base=pool[Math.floor(Math.random()*pool.length)];
 const group=S.filter(x=>x.u===base.u&&x.t===base.t);
 const generated=SPKEXP.speakingFor(group,featureLang).filter(x=>SP.lv==='all'||x.lv===SP.lv);
 const candidates=pool.filter(x=>x.u===base.u&&x.t===base.t).concat(elim.free(generated,x=>x.b||x.q));
 const seen=store.get('seen',[]);let fresh=candidates.filter(x=>!seen.includes(x.q));if(!fresh.length)fresh=candidates;
 const q=fresh[Math.floor(Math.random()*fresh.length)];if(!q)return;
 seen.push(q.q);store.set('seen',seen.slice(-1200));displaySpeakingQuestion(q,k);
};
function displaySpeakingQuestion(q,k){
 playPracticePrompt('speaking-wheel');
 spLast={k,u:q.u,t:q.t,q:q.q,lv:q.lv};similarUsed=new Set([SPKEXP.norm(q.q)]);
 const u=SU().find(x=>x.id===q.u)||SU()[SU().length-1],secs=+document.getElementById('spt').value;
 document.getElementById('pcard').innerHTML='<span class="chip" style="background:'+u.color+';color:#fff">'+esc(q.t)+'</span> '+lvB(q.lv)+
 '<div class="big">'+esc(q.q)+'</div>'+(spHint(q.lv)?'<p class="muted sp-hint">'+esc(spHint(q.lv))+'</p>':'')+'<button class="btn sm alt" data-similar="1">'+(GIT?'Genera domande simili':'Generate similar questions')+'</button><div id="similar-list"></div>'+
 '<div class="row"><span class="timer" id="tm">'+secs+'</span><button class="btn sm" id="tgo">Start timer</button>'+sayBtn(q.q)+'<button class="btn sm alt" id="again2">Same topic, new question</button></div><div class="row" style="margin-top:10px"><button class="btn sm" id="spdone">I answered it (+10 XP)</button></div>'+elim.box(q.b||q.q,()=>showSpeak(SP.last));
 document.getElementById('pcard').insertAdjacentHTML('beforeend',SPKSPEECH.widget(q.q));
 SP.last=k;
}
document.addEventListener('click',e=>{
 const b=e.target.closest&&e.target.closest('[data-similar]');if(!b||!spLast)return;
 const box=document.getElementById('similar-list');if(!box)return;
 const base=S.find(x=>x.u===spLast.u&&x.t===spLast.t&&spLast.q.includes(x.q))||spLast;
 const getSimilar=()=>!GIT?SPKBANK.similar(elim.free(S,x=>x.q),spLast,similarUsed,5):spLast.lv==='Pre-A1'?SPKPREA1.similar(spLast.t,featureLang,similarUsed,5):SPKEXP.similar(base,featureLang,similarUsed,5);
 let list=getSimilar();
 if(!list.length){similarUsed=new Set([SPKEXP.norm(spLast.q)]);list=getSimilar()}
 box.innerHTML='<ol>'+list.map(q=>'<li>'+esc(q)+' '+sayBtn(q)+'</li>').join('')+'</ol>';
});
document.addEventListener('click',e=>{
 const b=e.target.closest&&e.target.closest('[data-tie-winner]');if(!b||DU.phase!=='tiebreak')return;
 DU.winner=+b.dataset.tieWinner;DU.phase='end';if(DU.tm)tDone();dRender();playDone();
});
const featureTopic=topic;
topic=function(id){const h=featureTopic.apply(this,arguments),pair=topicById(id);
 if(pair[1]&&U.includes(pair[0])&&!pair[0].track&&!pair[0].foundation)return h+'<div class="sec"><a class="btn" href="#q-bank:'+esc(id)+'">'+(GIT?'Esercizio di grammatica · 10 domande':'10-question grammar practice')+'</a></div>';
 return h};
const featureQuiz=startQuiz;
startQuiz=function(key){
 const direct=key?topicById(key):[];
 if(direct[0]&&U.includes(direct[0]))return startQuiz('bank:'+key);
 if(key==='custom'){
  const cfg=multiPractice.config(), topics=cfg.ids.map(id=>({id})).filter(x=>multiTopics.has(x.id));
  if(!topics.length)return practiceMenu();
  const pool=SPKMULTI.selectQuestions(topics,cfg.count,key=>{
   const {unit,t}=multiTopics.get(key);
   if(!U.includes(unit)||unit.track||unit.foundation)return t.q;
   const generator={forTopic:()=>genFor(t.title),make:GEN.make};
   return SPKEXP.grammarBank(t,generator,featureLang,SPKITGRAM,key);
  },Math.random,l=>SPKEXP.pickVaried(l,l.length)).map(({q,tid})=>({q,tid:multiTopics.get(tid).t.id}));
  if(!pool.length)return practiceMenu();
  Q={key,title:GIT?'Argomenti selezionati':'Selected topics',pool:applyMode(pool),i:0,res:[],answered:false,endless:1};
  return quizView();
 }
 if(key&&key.startsWith('bank:')){
  const id=key.slice(5),t=topicById(id)[1];if(!t)return featureQuiz.call(this,'g:mix');
  let bank;
  const owner=topicById(id)[0];
  if(owner?.track||owner?.foundation)bank=t.q;
  else if(t.test){
   const unit=U.find(u=>u.topics.includes(t)), seen=new Set();
   bank=[];
   if(unit)for(const sub of unit.topics.filter(x=>!x.test)){
    for(const q of SPKEXP.grammarBank(sub,GEN,featureLang,SPKITGRAM)){
     const key=SPKEXP.norm(q[1]);if(!seen.has(key)){seen.add(key);bank.push(q)}
    }
   }
   bank=SPKEXP.shuffle(bank,SPKEXP.rng('unit:'+t.id)).slice(0,400);
  }else bank=SPKEXP.grammarBank(t,GEN,featureLang,SPKITGRAM);
  let used=store.get('bankSeen:'+id,[]),fresh=bank.filter(q=>!used.includes(SPKEXP.norm(q[1])));
  if(fresh.length<10){used=[];fresh=bank}
  const batch=SPKEXP.pickVaried(fresh,10);used.push(...batch.map(q=>SPKEXP.norm(q[1])));store.set('bankSeen:'+id,used);
  Q={key,title:t.title+' · 10 soru',pool:applyMode(batch.map(q=>({q,tid:id}))),i:0,res:[],answered:false,endless:1};return quizView();
 }
 return featureQuiz.apply(this,arguments);
};
if(!NON_EN)SPKDEEP.attach(U);
const multiTopics=new Map();
for(const unit of U.concat(LU))for(const t of unit.topics)if(!t.test)
 multiTopics.set(SPKMULTI.topicKey(unit.id,t.id),{unit,t});
const multiPractice=SPKMULTIUI.create({units:U.concat(LU),esc,store,lang:featureLang,route:()=>route()});
const featurePractice=practiceMenu;
practiceMenu=function(){
 let html=featurePractice.apply(this,arguments);
 for(const u of U)for(const t of u.topics)if(!t.test)
  html=html.split('href="#q-'+t.id+'"').join('href="#q-bank:'+t.id+'"');
 const anchor='<p class="muted">Bir ünite ya da konu seç. Her soruda neden doğru olduğunu Türkçe açıklıyoruz.</p>';
 const triviaLinks='<div class="sec"><h2>Trivia Talk</h2><div class="row">'+triviaBank.groups.map(g=>'<span class="chip">'+esc(g.title)+' <a href="#q-trivia:'+esc(g.id)+'">10</a> · <a href="#q-trivia:'+esc(g.id)+':all">'+g.indexes.length+' tümü</a></span>').join('')+'</div></div>';
 return html.replace(anchor,anchor+multiPractice.render()+triviaLinks);
};
const classopat=SPKCLASSOPATUI.create({app,esc,store,route:()=>route(),C:SPKCLASSOPATCORE});
const studioSources=SPKSTUDIOSOURCES.create({vocab:V,speaking:S,makeQuestions:src=>pPool(src,100),baseWords:SPKSTUDIO.words,trivia:triviaBank,escape:esc,language:GIT?'it':'en'});
const studio=SPKSTUDIOUI.create({app,esc,store,route:()=>route(),units:U.concat(LU),speaking:S,fun:SPK.fun,engine:SPKSTUDIO,shuffle,
 sourceOptions:()=>'<option value="all">Tüm içerikler</option>'+pSrcOptions('')+studioSources.extraOptions(),
 sourceQuestions:src=>src.startsWith('multi:')?SPKMULTISOURCES.mixPools(SPKMULTISOURCES.unpack(src),studioSources.questions,5000):studioSources.questions(src),sourceWords:src=>src.startsWith('multi:')?SPKMULTISOURCES.mixPools(SPKMULTISOURCES.unpack(src),studioSources.words,5000):studioSources.words(src),sourceEngine:SPKSTUDIOSOURCES,playPoints,answerSound,playNewQ,playDuelQ,playStartQ});
const featurePlay=playHub;
playHub=function(){return (GIT?'':'<div class="card sec"><h2>Gramer Labirenti</h2><p>Canavarlardan kaç, doğru cevabın kapısını bul. Konuyu sen seç.</p><a class="btn" href="#maze">Oyna</a></div>')+'<div class="card sec"><h2>Classopat</h2><p>Sınıf yönetimi ve akıllı tahta araçları</p><a class="btn" href="#classopat">Classopat aç</a></div>'+'<div class="card sec"><h2>Game Studio</h2><p>LP Duel, card battles and traditional games</p><a class="btn" href="#game-studio">Open Game Studio</a></div>'+'<div class="card sec"><h2>'+(GIT?'Giochi orali':'Speaking games')+'</h2><p>'+(GIT?'Duello, torneo, squadre e parole vietate':'Duel, tournament, team battle and forbidden words')+'</p><a class="btn" href="#speaking-games">'+(GIT?'Apri giochi orali':'Open speaking games')+'</a></div>'+featurePlay.apply(this,arguments)};
let browseSpeakingId=null,browseSpeakingPage=0;
function speakingBrowser(){
 const groups=spGroups(SP.u,SP.lv);
 if(!groups.length)return '';
 if(!groups.some(g=>g.id===browseSpeakingId)){browseSpeakingId=groups[0].id;browseSpeakingPage=0;}
 const options=groups.map(g=>{
  const unit=SU().find(u=>u.id===g.u);
  const label=(SP.u==='all'?(unit?unit.title:g.u)+' · ':'')+g.t;
  return '<option value="'+g.id+'" '+(g.id===browseSpeakingId?'selected':'')+'>'+esc(label)+' ('+spCatalog.countGroup(g,SP.lv)+')</option>';
 }).join('');
 return '<details class="card sec" id="speaking-browser"><summary><b>'+(GIT?'Sfoglia le domande':'Browse speaking questions')+'</b></summary>'+
 '<p class="muted">'+(GIT?'Scegli una categoria per vedere tutte le domande.':'Choose a category to see every available question.')+'</p>'+
 '<label>'+(GIT?'Categoria':'Category')+' <select id="sp-browse-group">'+options+'</select></label><div id="sp-browse-content">'+speakingBrowserPage()+'</div></details>';
}
function speakingBrowserPage(){
 const rows=spCatalog.rows(browseSpeakingId,SP.lv),size=10;
 const pages=Math.max(1,Math.ceil(rows.length/size));browseSpeakingPage=Math.min(browseSpeakingPage,pages-1);
 const from=browseSpeakingPage*size;
 return '<ol start="'+(from+1)+'">'+rows.slice(from,from+size).map((q,i)=>elim.has(q.b||q.q)?'<li class="elim-off"><s>'+esc(q.q)+'</s> <button class="btn sm alt" data-elim="back" data-q="'+esc(q.b||q.q)+'">'+(GIT?'Ripristina':'Geri getir')+'</button></li>':'<li>'+esc(q.q)+' '+sayBtn(q.q)+
 ' <button class="btn sm alt" data-sp-use="'+(from+i)+'">'+(GIT?'Esercitati':'Practise')+'</button></li>').join('')+'</ol>'+
 '<div class="row"><button class="btn sm alt" data-sp-page="-1" '+(browseSpeakingPage===0?'disabled':'')+'>‹</button> '+
 (browseSpeakingPage+1)+' / '+pages+' <button class="btn sm alt" data-sp-page="1" '+(browseSpeakingPage>=pages-1?'disabled':'')+'>›</button></div>';
}
function refreshSpeakingBrowser(){const el=document.getElementById('sp-browse-content');if(el)el.innerHTML=speakingBrowserPage();}
document.addEventListener('click',e=>elim.click(e,why=>why==='back'?refreshSpeakingBrowser():route()));
document.addEventListener('change',e=>elim.change(e));
document.addEventListener('change',e=>{
 if(e.target.id!=='sp-browse-group')return;
 browseSpeakingId=+e.target.value;browseSpeakingPage=0;refreshSpeakingBrowser();
});
document.addEventListener('click',e=>{
 const page=e.target.closest&&e.target.closest('[data-sp-page]');
 if(page){e.preventDefault();browseSpeakingPage=Math.max(0,browseSpeakingPage+Number(page.dataset.spPage));refreshSpeakingBrowser();return;}
 const use=e.target.closest&&e.target.closest('[data-sp-use]');if(!use)return;
 e.preventDefault();const q=spCatalog.rows(browseSpeakingId,SP.lv)[+use.dataset.spUse];if(!q)return;
 const k=SP.segs.findIndex(seg=>seg.f(q));displaySpeakingQuestion(q,k<0?0:k);
 const card=document.getElementById('pcard');if(card&&card.scrollIntoView)card.scrollIntoView({behavior:'smooth',block:'center'});
});
const featureSpeak=speakView;
speakView=function(){const html=featureSpeak.apply(this,arguments);return '<div class="row sec"><a class="btn sm alt" href="#speaking-games">'+(GIT?'Giochi orali':'Speaking games')+'</a><a class="btn sm" style="background:#b03a2e;color:#fff" href="#diction">🎙️ Diction / Diksiyon</a></div>'+html+speakingBrowser()};
const classroom=SPKCLASS.create({app,esc,store,speaking:S,units:SU(),multi:SPKMULTISOURCES,lang:featureLang,tourney:SPKTOURNEY,playNewQ,playStartQ,playPoints});
const featureRoute=route;
route=function(){
 const h=location.hash;
 dStop();
 if(classopat.route()){document.querySelectorAll("#tabs a").forEach(a=>a.classList.toggle("on",a.dataset.t==="classopat"));window.scrollTo(0,0);return;}
 if(studio.route())return;
 if(classroom.route())return;
 if(h==='#tourney'&&TRN.R){tAdvance();if(TRN.cur&&DU.tm&&DU.phase==='end'){tDone()}tSave()}
 const result=featureRoute.apply(this,arguments);
 if(h==='#practice')multiPractice.refresh();
 if((h==='#duel'||h==='#tourney'&&TRN.cur)&&DU.phase==='q'){
  if(!DU.deadline)DU.deadline=Date.now()+Math.max(0,DU.left||DU.secs)*1000;
  dTimer();
 }
 return result;
};
const qualityDetector=SPKQUESTIONQUALITY.makeDetector(V,Object.values(GB.irrTr||{}));
const qualityQuestion=q=>SPKQUESTIONQUALITY.normalize(q,qualityDetector,GB.irr||{});
for(const u of U.concat(LU))for(const t of u.topics||[])if(Array.isArray(t.q)&&!u.track)t.q=t.q.map(qualityQuestion).filter(Boolean);
for(const t of PK)if(Array.isArray(t.q))t.q=t.q.map(qualityQuestion).filter(Boolean);
const translator=SPKTRANSLATE.create({phrases:SPKPHRASES.phrases,vocab:V,language:GIT?'it':'en',esc});
SPKWORDTOOLS.install({store,lookup:translator.lookup,language:featureLang,glosses:[...SPKREADMORE.build(featureLang),...SPKREADPAIRED.build(featureLang),...SPKREADINTEREST.build(featureLang)].flatMap(r=>(r.gl||[]).map(([w,tr])=>({[featureLang]:w,tr})))});
const phraseUI=SPKPHRASEUI.create({app,esc,phrases:SPKPHRASES.phrases,translator,refresh:()=>route(),sound:answerSound,questionSound:playNewQ,startSound:playStartQ});
const creatorIdeas=SPKCREATORVARIANTS.expand(SPKCREATOR.ideas);
const sources=SPKCREATORSOURCES.create({app,esc,store,refresh:()=>route(),engine:SPKCREATORVARIANTS});
const generator=SPKGENERATORUI.create({app,esc,store,refresh:()=>route(),baseIdeas:SPKCREATOR.ideas,ideas:creatorIdeas,engine:SPKCREATORVARIANTS,extra:sources.generated});
const creator=SPKCREATORUI.create({app,esc,store,refresh:()=>route(),ideas:creatorIdeas,plays:[...SPKFULLDRAMA.plays,...SPKEXTRADRAMA.plays],generator,sources});
const journeySections=SPKJOURNEY.parse(SPKJOURNEYDATA);window.SPKJOURNEYSECTIONS=journeySections;
const journeyDuo=SPKJDUO.create({app,sections:journeySections,lang:featureLang,esc});
const journey=SPKJOURNEY.create({app,store,esc,lang:featureLang,speak,addXP,track,startSound:playStartQ,questionSound:playNewQ,answerSound,doneSound:playDone,sections:journeySections});
SPKSPEECH.install({getPron:()=>window.SPKPRON,getLocal:()=>PH.words||[],lang:featureLang});
const grammarGuide=SPKGRAMMAR.create({app,esc,lang:LANG,units:U,source:SPKGRAMMARDATA,sayBtn,curriculum:SPKCURRICULUM});
const phrasal=SPKPHRASAL.create({app,esc,speak,startSound:playStartQ,questionSound:playNewQ,answerSound,rows:SPKPHRASAL.parse(SPKPHRASALDATA)});
const bastanSona=SPKBASTAN.create({app,esc,units:U,store,refresh:()=>route(),startSound:playStartQ,questionSound:playNewQ,answerSound,doneSound:playDone});
const akademik=NON_EN?null:window.SPKAKADEMIK?.create({app,esc,store,addXP,refresh:()=>route(),startSound:playStartQ,questionSound:playNewQ,answerSound,doneSound:playDone});
const writing=NON_EN?null:SPKWRITE.create({app,esc,store,sayBtn,addXP,notify,refresh:()=>route(),startSound:playStartQ,answerSound,doneSound:playDone,texts:SPKWCTEXT,fixed:SPKWSTEXT,packs:SPKWSDATA,prompts:W});
if(writing){const cardBefore=wCard,viewBefore=writeView;wCard=function(w){return cardBefore(w)+writing.cardButton(w);};writeView=function(){return viewBefore.apply(this,arguments).replace('</h1>','</h1><div class="row learn-extra" style="margin-bottom:8px">'+writing.button+'</div>').replace('<div class="sec"><h2>Your writing</h2>','<div id="wsample"></div>$&');};}
const shadowing=NON_EN?null:window.SPKSHADOW?.create({app,esc,store,addXP,notify,doneSound:playDone,answerSound,text:SPKSHADOWTEXT,today});
const myth=NON_EN?null:window.SPKMYTH?.create({app,esc,sayBtn,lvB,scores,text:SPKMYTHTEXT});if(myth){const sqMyth=startQuiz;startQuiz=function(key){const m=myth.pool(key);if(m){Q={key,title:m.title,pool:applyMode(m.pool),i:0,res:[],answered:false};return quizView();}return sqMyth.apply(this,arguments);};
 const rtMyth=route;route=function(){const html=myth.view((location.hash||'').slice(1));if(html===null)return rtMyth.apply(this,arguments);stopTimer();try{speechSynthesis.cancel();}catch{}app.innerHTML=html;document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t==='learn'));window.scrollTo(0,0);bind();pill();};}
const lgs=NON_EN?null:SPKLGS.create({app,esc,store,sayBtn,addXP,track,notify,startSound:playStartQ,questionSound:playNewQ,answerSound,doneSound:playDone,texts:SPKLGSTEXT});
const examBuilder=NON_EN?null:SPKEXAM.create({app,esc,store,notify,refresh:()=>route(),lgs,bankText:SPKEXAMBANK});
const dramaMaker=NON_EN?null:SPKDRAMAMAKER.create({app,esc,store,refresh:()=>route(),plotsText:SPKDRAMAPLOTS});window.SPKMYDRAMA=dramaMaker;
const activities=window.SPKACT?.create({app,esc,store,refresh:()=>route()});
const sheets=NON_EN?null:window.SPKSHEETUI?.create({app,esc,store,notify,addXP,answerSound,doneSound:playDone,siteTopic:id=>{for(const u of U){const t=u.topics.find(x=>x.id===id);if(t)return t;}return null;},vocab:()=>V.flatMap(L=>L.sets.map(s=>({id:s.id,title:s.title,level:L.lv,words:s.w})))});
const advisor=NON_EN?null:window.SPKADVISOR?.mount({app,esc,store,lib:()=>({units:U,sheets:window.SPKSHEET,speaking:S,vocab:V.flatMap(L=>L.sets.map(s=>({title:s.title,level:L.lv,words:s.w})))})});
const matchPages=NON_EN?null:window.SPKMATCH?.create({app,esc,store,addXP,ok:playOk,no:playFail,done:playDone,start:playStartQ,vocab:()=>V,gen:()=>GB});
const diction=window.SPKDICTION?.create({app,esc,store,addXP,notify,answerSound,doneSound:playDone,data:window.SPKDICTIONDATA});
const todo=window.SPKTODO?.create({store,esc,notify});if(todo)SPKTODO.link=todo.link;const pomo=window.SPKPOMO?.create({store,esc,notify,todo,app,amb:window.SPKAMB});
const oldLearnGuide=learn;
learn=function(){return oldLearnGuide.apply(this,arguments).replace('</h1>','</h1><div class="row sec learn-extra">'+(!NON_EN?'<a class="btn" href="#bastan-sona">Baştan Sona İngilizce</a>'+(akademik?.button||'')+lgs.button+examBuilder.button+writing.button+(sheets?.button||'')+(advisor?.button||''):'')+(diction?.button||'')+'<a class="btn" href="#grammar">Grammar Learn · Beginner / Intermediate / Advanced</a><a class="btn alt" href="#literature">📚 Literature</a>'+(myth?myth.button:'')+'<a class="btn alt" href="#dictionary">📖 Dictionary</a></div>');};
const oldVocabGuide=vocabHome;
vocabHome=function(){return oldVocabGuide.apply(this,arguments).replace('</h1>','</h1>'+(!NON_EN?'<div class="row sec"><a class="btn" href="#phrasal">Phrasal verbs</a>'+(matchPages?.vocabButton||'')+'</div>':''));};
const deepLibrary=SPKDEEP.create({app,esc,sayBtn});
const baseUnitWithDetails=unit;
unit=function(id){const html=baseUnitWithDetails.apply(this,arguments);return html+(!NON_EN?deepLibrary.supplement(U.find(u=>u.id===id)):'');};
const ataturk=SPKATATURK.create({app,esc,store,refresh:()=>route(),startSound:playStartQ,questionSound:playNewQ,answerSound,doneSound:playDone});
const maze=window.SPKMAZE?.create({app,esc,store,startSound:playStartQ,answerSound,points:playPoints,
 units:()=>U.map(u=>({u,list:u.topics.filter(t=>!t.test).map(t=>({key:SPKMULTI.topicKey(u.id,t.id),title:t.title}))})).filter(x=>x.list.length),
 questions(ids,count){
  let list=ids.filter(id=>multiTopics.has(id));if(!list.length)list=shuffle([...multiTopics].filter(([,x])=>U.includes(x.unit)).map(([k])=>k)).slice(0,10);
  return SPKMULTI.selectQuestions(list.map(id=>({id})),count,key=>{const {unit,t}=multiTopics.get(key),bank=unit.track||unit.foundation?t.q:SPKEXP.grammarBank(t,{forTopic:()=>genFor(t.title),make:GEN.make},featureLang,SPKITGRAM,key);return bank.filter(q=>q[0]==='mc');},Math.random,l=>SPKEXP.pickVaried(l,l.length)).map(x=>x.q);
 }});
const previousRoute=route;
route=function(){if(window.SPKVERSE?.active())return;const pomoOpen=pomo?.route();if(pomoOpen||todo?.route(app)){stopTimer();bStop();stopSong();return;}if(window.SPKDOGA?.has(location.hash.slice(1))&&SPKDOGA.open(location.hash.slice(1)))return; // oturum yenilenince oyun baştan yüklenmesin
 if(diction?.route()||(!NON_EN&&maze?.route())||(!NON_EN&&bastanSona.route())||akademik?.route()||lgs?.route()||examBuilder?.route()||dramaMaker?.route()||activities?.route()||sheets?.route()||advisor?.route()||matchPages?.route()||writing?.route()||shadowing?.route()||ataturk.route()||(!NON_EN&&deepLibrary.route())||journeyDuo.route()||journey.route()||grammarGuide.route()||(!NON_EN&&phrasal.route())||phraseUI.route()||creator.route())return;const result=previousRoute.apply(this,arguments);creator.enhance();phraseUI.enhance();ataturk.enhance();if(!NON_EN)deepLibrary.enhance();return result;};
const renderQuiz=quizView;let soundedQuiz=null,soundedIndex=-1;
quizView=function(){if(Q&&Q.i<Q.pool.length&&(soundedQuiz!==Q||soundedIndex!==Q.i)){const opening=soundedQuiz!==Q&&Q.i===0;soundedQuiz=Q;soundedIndex=Q.i;opening?playStartQ():playNewQ();}return renderQuiz.apply(this,arguments);};
SPKMULTISOURCES.install(app);
Object.assign(window.SPKAPP,{addXP,route,todo,esc,notify,celebrate,playSong,playNotif,playOk,playFail,playNewQ,playDuelQ,playStartQ,playPoints,playDone,songPut,loadSounds:()=>Promise.all([loadSong(),loadNotif(),loadFail()]),store,daily,streak,scores,today,shuffle,U,PK,CLASSES,topicById,sayBtn,speak});
window.addEventListener('hashchange',()=>{practicePromptKey=null;route()});
loadSong();loadNotif();loadFail();loadPoints();
route();seri.start();todo?.start();pomo?.begin();
if('serviceWorker' in navigator&&!window.Capacitor?.isNativePlatform?.()){try{let swReloaded=false;if(navigator.serviceWorker.controller)navigator.serviceWorker.addEventListener('controllerchange',()=>{if(swReloaded)return;swReloaded=true;location.reload();});navigator.serviceWorker.register('sw.js').catch(()=>{});/* büyük dosyalar (oyunlar, sözlük) sayfa rahatlayınca, veri tasarrufu kapalıysa iner */
 const c=navigator.connection;if(!(c&&(c.saveData||c.type==='cellular'||/2g|3g/.test(c.effectiveType||''))))setTimeout(()=>navigator.serviceWorker.ready.then(r=>r.active&&r.active.postMessage('buyuk')).catch(()=>{}),20000)}catch(e){}}
}
