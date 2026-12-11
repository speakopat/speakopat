
{
window.SPKAPP={};const LVS=['Pre-A1','A1','A2','B1','B2','C1','C2'],lvB=l=>l?`<span class="lv lv-${esc(l.replace(/[^A-Za-z0-9]/g,''))}" title="CEFR level">${esc(l)}</span>`:'',lvRange=a=>{const s=[...new Set(a.filter(Boolean))].sort((x,y)=>LVS.indexOf(x)-LVS.indexOf(y));return s.length?(s.length>1?s[0]+'–'+s[s.length-1]:s[0]):''};
const V=SPK.vocab||[],WT=SPK.watch||[],LU=SPK.ling||[],PH=SPK.phon||{sounds:[],words:[]};
const U=SPK.units,S=SPK.speaking,W=SPK.writing,PK=SPK.packs||[],CLASSES=['9/A','10/A','11/A','11/B'],app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{const v=localStorage.getItem('spk.'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('spk.'+k,JSON.stringify(v))}catch(e){}}};
const scores=()=>store.get('scores',{});
const topicById=id=>{for(const u of U.concat(LU))for(const t of u.topics)if(t.id===id)return [u,t];return [];};
const unitPct=u=>{const s=scores();const d=u.topics.map(t=>s[t.id]||0);return Math.round(d.reduce((a,b)=>a+b,0)/u.topics.length)};
const sayBtn=t=>`<button class="say" data-say="${esc(t)}" aria-label="Listen"><svg><use href="#spk"/></svg></button>`;
function speak(t){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=window.SPKLANG==='it'?'it-IT':'en-GB';u.rate=.92;speechSynthesis.speak(u)}catch(e){}}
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
 return `<h1>Grammar library</h1><p class="muted">Excellence Grade 11 kitabındaki 12 ünite. Bir üniteye dokun, konuyu oku, sonra alıştırma yap.</p>
 <div class="grid">${U.map(u=>`<a class="card unit" style="--c:${u.color}" href="#u-${u.id}"><span class="n">Unit ${u.n}</span><h3>${esc(u.title)}</h3><p>${esc(u.tr)} · ${u.topics.length} konu ${lvB(lvRange(u.topics.map(t=>t.lv)))}</p><div class="bar"><i style="width:${unitPct(u)}%"></i></div></a>`).join('')}</div>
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
 return `<a class="crumb" href="${u.ling?'#sounds':'#learn'}">‹ ${u.ling?'Sounds & Linguistics':'All units'}</a><h1 style="color:${u.color}">Unit ${u.n}: ${esc(u.title)}</h1><p class="muted">${esc(u.tr)}</p>
 <div class="grid">${u.topics.map(t=>`<a class="card unit" style="--c:${u.color}" href="#t-${t.id}"><h3>${esc(t.title)} ${lvB(t.lv)}</h3><p>${esc(t.tr)}</p><div class="bar"><i style="width:${s[t.id]||0}%"></i></div></a>`).join('')}</div>
 <div class="row sec"><a class="btn" href="#q-${u.id}">Practise the whole unit</a>${u.ling?'':`<a class="btn alt" href="#speak-${u.id}">Speaking wheel for this unit</a>`}</div>`;
}
/* ---------- vocabulary (Pre-A1 to C2, Cambridge exams) ---------- */
function vSet(id){for(const L of V)for(const s of L.sets)if(s.id===id)return [L,s];return null}
const vClean=w=>w.replace(/\s*\(v\)$/,'');
function vQs(s){const L=V.find(x=>x.sets.includes(s))||{sets:[s]};const all=[].concat(...L.sets.map(x=>x.w));const out=[];
 s.w.forEach((w,i)=>{const en=vClean(w[0]),others=k=>shuffle(s.w.filter(x=>x!==w)).concat(shuffle(all.filter(x=>x!==w))).slice(0,2).map(x=>k===0?vClean(x[0]):x[1]);const why=`${en} = ${w[1]}. Örnek: ${w[2]}`;
  const tgt=en.includes('→')?en.split('→')[1].trim():en;const re=new RegExp('\\b'+tgt.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i');
  if(i%3===2&&!tgt.includes('/')&&re.test(w[2]))out.push(['gap',w[2].replace(re,'___')+(en.includes('→')?' ('+en.split('→')[0].trim()+')':' ('+w[1]+')'),[tgt.toLowerCase()],why]);
  else if(i%3===1){const o=shuffle([en,...others(0)]);out.push(['mc',`Which word means "${w[1]}"?`,o,o.indexOf(en),why])}
  else{const o=shuffle([w[1],...others(1)]);out.push(['mc',`What does "${en}" mean?`,o,o.indexOf(w[1]),why])}});return out}
function vPct(s){return scores()['v:'+s.id]||0}
const vk=L=>L.k||L.lv,vL=k=>V.find(x=>vk(x)===k),vT=w=>{const e=vClean(w[0]);return e.includes('→')?e.split('→')[1].trim():e};
function vSpell(s){return s.w.filter(w=>!vT(w).includes('/')).map(w=>{const t=vT(w);return ['gap',`Type the English word: "${w[1]}" (${t[0]}${' _'.repeat(Math.max(t.length-1,1))})`,[t.toLowerCase()],`${t} = ${w[1]}. Örnek: ${w[2]}`]})}
function vSent(s){return s.w.map(w=>{const t=vT(w);if(t.includes('/'))return null;const re=new RegExp('\\b'+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'[a-z]{0,3}\\b','i'),m=w[2].match(re);if(!m)return null;const o=shuffle([m[0],...shuffle(s.w.filter(x=>x!==w&&!vT(x).includes('/'))).slice(0,3).map(vT)]);return ['mc',w[2].replace(re,'___'),o,o.indexOf(m[0]),`${t} = ${w[1]}`]}).filter(Boolean)}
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
function vocabHome(){const n=V.reduce((a,L)=>a+L.sets.reduce((b,s)=>b+s.w.length,0),0);
 const card=L=>{const p=Math.round(L.sets.reduce((a,s)=>a+vPct(s),0)/L.sets.length);return `<a class="card unit" style="--c:${L.grp?'var(--coral)':'var(--blue)'}" href="#vl-${vk(L)}"><span class="n">${lvB(L.lv)}</span><h3>${esc(L.exam)}</h3><p>${esc(L.tr)} · ${L.sets.length} sets · ${L.sets.reduce((a,s)=>a+s.w.length,0)} words</p><div class="bar"><i style="width:${p}%"></i></div></a>`};
 return `<div class="row" style="justify-content:space-between"><h1>Vocabulary</h1><a class="btn" href="#watch">▶ Watch & Listen (${WT.length})</a></div><p class="muted">Pre-A1'den C2'ye ${n} kelime, Cambridge sınav seviyelerine göre: Starters, Movers, Flyers, Key (KET), Preliminary (PET), First (FCE), Advanced (CAE), Proficiency (CPE). Bir seviye seç, kelimeleri dinle, sonra pratik yap: quiz, cümle, yazım, flashcards, eşleştirme.</p>
 <div class="sec"><h2>Cambridge vocabulary</h2><div class="grid">${V.filter(L=>!L.grp).map(card).join('')}</div></div>
 ${V.some(L=>L.grp)?`<div class="sec"><h2>500 Essential Words (by level)</h2><p class="muted">Ozan hocanın 500 kelime listesi, seviyelere ayrıldı.</p><div class="grid">${V.filter(L=>L.grp).map(card).join('')}</div></div>`:''}`}
function vocabLevel(lv){const L=vL(lv);if(!L)return vocabHome();
 return `<a class="crumb" href="#vocab">‹ All levels</a><h1>${lvB(L.lv)} ${esc(L.exam)}</h1><p class="muted">${esc(L.tr)}</p>
 <div class="row sec"><a class="btn" href="#q-vl:${vk(L)}">Mixed word test (15)</a><a class="btn alt" href="#q-vlsp:${vk(L)}">Spelling test (15)</a></div>
 <div class="grid">${L.sets.map(s=>`<a class="card unit" style="--c:var(--coral)" href="#vs-${s.id}"><h3>${esc(s.title)}</h3><p>${esc(s.tr)} · ${s.w.length} words</p><div class="bar"><i style="width:${vPct(s)}%"></i></div></a>`).join('')}</div>`}
function vocabSetView(id){const r=vSet(id);if(!r)return vocabHome();const [L,s]=r;const i=L.sets.indexOf(s),nx=L.sets[i+1];if(onceToday('vread',id))setTimeout(()=>{notify('Word set opened: '+s.title+' (+5 XP)');addXP(5)},300);
 return `<a class="crumb" href="#vl-${vk(L)}">‹ ${esc(L.lv)} ${esc(L.exam)}</a><h1>${esc(s.title)} ${lvB(L.lv)}</h1><p class="muted" style="font-size:18px">${esc(s.tr)}</p>
 <ul class="ex wlist">${s.w.map(w=>`<li>${sayBtn(vClean(w[0]))}<span><b>${esc(vClean(w[0]))}</b> · ${esc(w[1])}<span class="ex2">${esc(w[2])}</span></span>${sayBtn(w[2])}<span></span></li>`).join('')}</ul>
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
 ${t.mist?`<div class="sec"><h2>Sık yapılan hatalar</h2><ul class="ex">${t.mist.map(m=>`<li><span><s style="color:var(--coral)">✗ ${esc(m[0])}</s><span class="tr" style="color:var(--ok);font-weight:700">✓ ${esc(m[1])}</span></span></li>`).join('')}</ul></div>`:''}
 ${t.tip?`<div class="sec qcard"><b>Türkçe ipucu:</b> ${esc(t.tip)}</div>`:''}
 <div class="row sec"><a class="btn" href="#q-${t.id}">Practise this topic (${t.q.length})</a>${nx?`<a class="btn alt" href="#t-${nx.id}">Next: ${esc(nx.title)}</a>`:''}</div>
 ${sq.length?`<div class="sec"><h2>Speaking: ${esc(u.title)}</h2><ul class="ex">${sq.map(q=>`<li>${sayBtn(q.q)}<span>${esc(q.q)}<span class="tr">${esc(q.t)} ${lvB(q.lv)}</span></span></li>`).join('')}</ul><p><a href="#speak-${u.id}">More questions on the wheel ›</a></p></div>`:''}`;
}
/* practice */
let Q=null;
function practiceMenu(){
 return `<div class="row" style="justify-content:space-between"><h1>Practice</h1>${qsetBar()}</div><p class="muted">Bir ünite ya da konu seç. Her soruda neden doğru olduğunu Türkçe açıklıyoruz.</p>
 <div class="row sec"><a class="btn" href="#q-mixed">Mixed test: 10 random questions</a></div>
 <div class="sec"><h3 style="color:var(--blue)">Vocabulary practice: Cambridge</h3><div class="row">${V.filter(L=>!L.grp).map(L=>`<a class="btn sm alt" href="#q-vl:${vk(L)}">${lvB(L.lv)} ${esc(L.exam.replace('Cambridge ',''))}</a>`).join('')}<a class="btn sm" href="#vocab">All word sets ›</a></div></div>
 ${V.some(L=>L.grp)?`<div class="sec"><h3 style="color:var(--coral)">Vocabulary practice: 500 Essential Words</h3><div class="row">${V.filter(L=>L.grp).map(L=>`<a class="btn sm alt" href="#q-vl:${vk(L)}">${lvB(L.lv)} quiz</a><a class="btn sm alt" href="#q-vlsp:${vk(L)}">${esc(L.lv)} spelling</a>`).join('')}</div></div>`:''}
 ${U.concat(LU).map(u=>`<div class="sec"><h3 style="color:${u.color}">${u.ling?'':'Unit '}${u.n}: ${esc(u.title)}</h3><div class="row"><a class="btn sm" href="#q-${u.id}">Whole unit</a>${u.topics.map(t=>`<a class="btn sm alt" href="#q-${t.id}">${esc(t.title)} ${lvB(t.lv)}</a>`).join('')}</div></div>`).join('')}`;
}
function startQuiz(key){
 let pool=[],title='';
 const u=U.concat(LU).find(x=>x.id===key);const [tu,t]=topicById(key);
 if(key.startsWith('wq:')){const w=WT.find(x=>x.id===key.slice(3));if(!w)return watchHome();pool=w.mc.map(m=>({q:['mc',m[0],m[1],m[2],w.title+' · '+w.from],tid:'w:'+w.id}));pool=pool.concat(w.vocab.map((v,i)=>{const o=shuffle([v[1],...shuffle(w.vocab.filter(x=>x!==v)).slice(0,2).map(x=>x[1])]);return {q:['mc',`What does "${v[0]}" mean?`,o,o.indexOf(v[1]),v[0]+' = '+v[1]],tid:'w:'+w.id}}));pool=shuffle(pool);title=w.title}
 else if(key.startsWith('vs:')){const vs=vSet(key.slice(3));if(!vs)return vocabHome();pool=shuffle(vQs(vs[1]).map(q=>({q,tid:'v:'+vs[1].id})));title='Words: '+vs[1].title+' ('+vs[0].lv+')'}
 else if(key.startsWith('vsp:')||key.startsWith('vsc:')){const sp=key[2]==='p',vs=vSet(key.slice(4));if(!vs)return vocabHome();pool=shuffle((sp?vSpell(vs[1]):vSent(vs[1])).map(q=>({q,tid:'v:'+vs[1].id})));title=(sp?'Spelling: ':'Sentences: ')+vs[1].title}
 else if(key.startsWith('vlsp:')){const L=vL(key.slice(5));if(!L)return vocabHome();L.sets.forEach(st=>vSpell(st).forEach(q=>pool.push({q,tid:'v:'+st.id})));pool=shuffle(pool).slice(0,15);title='Spelling: '+L.lv+' '+L.exam}
 else if(key.startsWith('vl:')){const L=vL(key.slice(3));if(!L)return vocabHome();L.sets.forEach(st=>vQs(st).forEach(q=>pool.push({q,tid:'v:'+st.id})));pool=shuffle(pool).slice(0,15);title='Words: '+L.lv+' '+L.exam}
 else if(key==='mixed'){U.forEach(x=>x.topics.forEach(tp=>tp.q.forEach(q=>pool.push({q,tid:tp.id}))));pool=shuffle(pool).slice(0,10);title='Mixed test'}
 else if(u){u.topics.forEach(tp=>tp.q.forEach(q=>pool.push({q,tid:tp.id})));pool=shuffle(pool).slice(0,12);title='Unit '+u.n+': '+u.title}
 else if(t){pool=shuffle(t.q.map(q=>({q,tid:t.id})));title=t.title}
 else return practiceMenu();
 pool=applyMode(pool);Q={key,title,pool,i:0,res:[],answered:false};return quizView();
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
function applyMode(pool){const m=qmode();if(m==='both')return pool;
 const ans=q=>q[0]==='mc'?q[2][q[3]]:String(q[2][0]);
 return pool.map(p=>{const q=p.q;
  if(m==='mc'&&q[0]==='gap'){const right=String(q[2][0]);const same=pool.filter(x=>x!==p&&x.tid===p.tid).map(x=>ans(x.q)),other=pool.filter(x=>x!==p).map(x=>ans(x.q));
   const d=[...new Set(shuffle(hintForms(q[1])).concat(shuffle(qVariants(right))).concat(shuffle(same),shuffle(other)).filter(a=>a&&norm(a)!==norm(right)&&!q[2].some(r=>norm(r)===norm(a))))].slice(0,2);
   if(d.length<2)return p;const o=shuffle([right,...d]);return {...p,q:['mc',q[1],o,o.indexOf(right),q[3]]}}
  if(m==='type'&&q[0]==='mc'&&q[1].includes('___')&&!q[2][q[3]].includes('/'))return {...p,q:['gap',q[1],[q[2][q[3]]],q[4]]};
  return p})}
function qsetBar(){const m=qmode();return `<div class="qsetwrap"><button class="cog" id="qcog" aria-label="Answer type settings" title="Answer type"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg><span>${esc(QM[m])}</span></button>
 <div id="qset" class="qset" hidden><b>Answer type</b><p class="muted" style="margin:4px 0 8px">Akıllı tahtada yazmak zorsa "Multiple choice only" seç.</p>${Object.entries(QM).map(([k,l])=>`<button class="btn sm ${k===m?'':'alt'}" data-qmode="${k}">${l}</button>`).join(' ')}</div></div>`}
function quizView(){
 const {pool,i,res}=Q;
 if(i>=pool.length)return quizEnd();
 const it=pool[i].q;const qt=esc(it[1]).replace(/___(?: ___)*/,'<span style="border-bottom:3px solid var(--coral);padding:0 1.2em"></span>').replace(/\[\[say:([^\]]+)\]\]/g,(_,w)=>sayBtn(w));
 const prog=pool.map((_,k)=>`<i class="${k<res.length?(res[k]?'ok':'no'):k===i?'cur':''}"></i>`).join('');
 const body=it[0]==='mc'?`<div class="opts">${it[2].map((o,k)=>`<button class="opt" data-k="${k}">${esc(o)}</button>`).join('')}</div>`
 :`<form id="gapf" class="row"><input class="gapin" id="gapin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Cevabını yaz"><button class="btn">Check</button></form>`;
 return `<div class="quiz"><div class="row" style="justify-content:space-between"><a class="crumb" href="#practice">‹ Practice</a>${qsetBar()}</div><h2>${esc(Q.title)}</h2><div class="prog">${prog}</div>
 <div class="qcard"><span class="chip">Question ${i+1} of ${pool.length}</span><div class="qtext">${qt}</div>${body}<div id="fb"></div></div></div>`;
}
const norm=s=>s.toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?]/g,'').replace(/\s+/g,' ').trim();
function answer(ok,why,right){
 Q.answered=true;Q.res.push(ok);answerSound(ok);addXP(ok?10:2);
 const fb=document.getElementById('fb');
 fb.innerHTML=`<div class="fb ${ok?'ok':'no'}">${ok?'Correct!':'Not quite. Answer: <b>'+esc(right)+'</b>'}<br>${esc(why)}</div><div class="row" style="margin-top:12px"><button class="btn" id="nextq">${Q.i+1<Q.pool.length?'Next question':'See my score'}</button></div>`;
 document.getElementById('nextq').focus();
}
function quizEnd(){
 const ok=Q.res.filter(Boolean).length,pct=Math.round(ok/Q.res.length*100);
 const s=scores();const by={};Q.pool.forEach((p,k)=>{(by[p.tid]=by[p.tid]||[]).push(Q.res[k])});
 for(const tid in by){const r=by[tid];const p=Math.round(r.filter(Boolean).length/r.length*100);s[tid]=Math.max(s[tid]||0,p)}
 const before=scores();const learned=Object.keys(by).filter(t=>s[t]>=80&&(before[t]||0)<80).map(t=>topicById(t)[1]?.title).filter(Boolean);
 store.set('scores',s);setTimeout(()=>{playDone();notify(learned.length?'Topic learned: '+learned.join(', '):'Task completed: '+pct+'%',1)},200);const h=store.get('hist',[]);h.unshift({k:Q.title,p:pct,d:new Date().toLocaleDateString('tr-TR')});store.set('hist',h.slice(0,30));
 const wrong=Q.pool.filter((_,k)=>!Q.res[k]);
 return `<div class="quiz"><a class="crumb" href="#practice">‹ Practice</a><h1>${pct>=80?'Great job!':pct>=50?'Good effort!':'Keep practising!'}</h1>
 <div class="qcard"><div class="stat">${ok} / ${Q.res.length}</div><p>${esc(Q.title)}: ${pct}%</p>
 ${wrong.length?`<h3>Tekrar et</h3><ul class="rules">${wrong.map(w=>{const q=w.q;const a=q[0]==='mc'?q[2][q[3]]:q[2][0];return `<li>${esc(q[1].replace(/___(?: ___)*/,'['+a+']').replace(/\[\[say:([^\]]+)\]\]/g,'🔊 $1'))}<br><span class="muted">${esc(q[q[0]==='mc'?4:3])}</span></li>`}).join('')}</ul>`:''}
 <div class="row"><a class="btn" href="#q-${Q.key}" id="again">Try again</a><a class="btn alt" href="#practice">Choose another</a></div></div></div>`;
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
 const k=Math.floor(Math.random()*n);const seg=360/n;const target=360-(k*seg+seg/2)+ (Math.random()-.5)*seg*.6;
 wheel.rot=wheel.rot-(wheel.rot%360)+360*6+target;
 const el=document.getElementById('wsvg');el.style.transform=`rotate(${wheel.rot}deg)`;
 const done=()=>cb(k);const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;setTimeout(done,reduce?50:4300);
}
let SP={u:'all',lv:'all'};
const spPool=()=>S.filter(x=>(SP.u==='all'||x.u===SP.u)&&(SP.lv==='all'||x.lv===SP.lv));
function speakView(uid){
 if(uid)SP.u=uid;
 let pool=spPool();if(!pool.length){SP.lv='all';pool=spPool()}
 const segs=SP.u==='all'?SU().filter(u=>pool.some(x=>x.u===u.id)).map(u=>({l:(u.id==='gen'?'★ ':'U'+u.n+' ')+u.title,f:x=>x.u===u.id})):[...new Set(pool.map(x=>x.t))].map(t=>({l:t,f:x=>x.t===t}));
 SP.segs=segs;
 return `<h1>Speaking wheel</h1><p class="muted">Çarkı çevir, gelen soruyu sayaç bitene kadar cevapla. Sınıfta projeksiyonda kullanmak için "Big screen" moduna geç.</p>
 <div class="row" style="margin-bottom:16px"><label for="spu"><b>Unit</b></label><select id="spu"><option value="all">All units (${S.length})</option>${SU().filter(u=>S.some(x=>x.u===u.id)).map(u=>`<option value="${u.id}" ${SP.u===u.id?'selected':''}>${esc(suName(u))} (${S.filter(x=>x.u===u.id).length})</option>`).join('')}</select>
 <label for="splv"><b>Level</b></label><select id="splv"><option value="all">All levels</option>${LVS.map(l=>{const n=S.filter(x=>x.lv===l&&(SP.u==='all'||x.u===SP.u)).length;return n?`<option value="${l}" ${SP.lv===l?'selected':''}>${l} (${n})</option>`:''}).join('')}</select>
 <label for="spt"><b>Timer</b></label><select id="spt">${[30,60,90,120].map(s=>`<option ${s===store.get('timer',60)?'selected':''} value="${s}">${s} sec</option>`).join('')}</select><button class="btn sm alt" id="bigb">Big screen</button></div>
 <div class="spin">${wheelSvg(segs.map(s=>s.l))}<div class="prompt" id="pcard"><span class="chip">Ready</span><div class="big">Spin the wheel to get a speaking question.</div><p class="muted">Tip: answer in at least three sentences and give a reason (because, so, although).</p></div></div>`;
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
let WR={lv:'all'};
function writeView(){
 const pool=WR.lv==='all'?W:W.filter(w=>w.lv===WR.lv);WR.pool=pool;
 const draft=store.get('draft',{p:null,t:''});
 return `<h1>Writing wheel</h1><p class="muted">Seviyeni seç, çarkı çevir, gelen konuyu yaz. Taslağın bu cihazda otomatik kaydedilir.</p>
 <div class="row" style="margin-bottom:16px"><label for="wlv"><b>Level</b></label><select id="wlv">${['all',...LVS.filter(l=>W.some(w=>w.lv===l))].map(l=>`<option value="${l}" ${WR.lv===l?'selected':''}>${l==='all'?'All levels':l} (${l==='all'?W.length:W.filter(w=>w.lv===l).length})</option>`).join('')}</select></div>
 <div class="spin">${wheelSvg(pool.map(w=>w.lv+' '+w.ty))}<div class="prompt" id="wcard">${draft.p!=null&&W[draft.p]?wCard(W[draft.p]):'<span class="chip">Ready</span><div class="big">Spin the wheel to get a writing task.</div>'}</div></div>
 <div class="sec"><h2>Your writing</h2><textarea id="wta" placeholder="Start writing here…">${esc(draft.t)}</textarea><div class="row"><span id="wc" class="muted">0 words</span><button class="btn sm" id="wcopy">Copy text</button><button class="btn sm alt" id="wclear">Clear</button><button class="btn sm" id="wdone">I finished (+30 XP)</button><span id="wmsg" class="muted"></span></div>
 <h3 style="margin-top:20px">Checklist</h3><ul class="check">${['Paragraflara böldüm (giriş, gelişme, sonuç).','Konunun dilbilgisi yapısını en az 3 kez kullandım.','Bağlaçlar kullandım (first, however, because, so...).','Kelime sayısına uydum.','Büyük harf, nokta ve yazımı kontrol ettim.'].map((c,k)=>`<li><label><input type="checkbox" data-ck="${k}"> ${c}</label></li>`).join('')}</ul></div>`;
}
function wCard(w){const u=U.find(x=>x.id===w.u);return `<span class="chip" style="background:${u.color};color:#fff">${w.lv} · ${esc(w.ty)} · ${w.w} words</span><div class="big">${esc(w.p)}</div><p><b>Grammar focus:</b> Unit ${u.n} ${esc(u.title)}<br><span class="muted">${esc(w.h)}</span></p><a href="#u-${u.id}">Review Unit ${u.n} ›</a>`}
function progressView(){
 const s=scores(),h=store.get('hist',[]);
 const d=daily();
 return `<h1>My progress</h1>${goalCard()}
 <div class="sec qcard"><h2>Daily goal settings</h2><div class="row"><label for="goalsel"><b>Daily goal</b></label><select id="goalsel">${[[30,'Casual'],[50,'Regular'],[100,'Serious'],[200,'Intense']].map(g=>`<option value="${g[0]}" ${d.goal===g[0]?'selected':''}>${g[1]}: ${g[0]} XP</option>`).join('')}</select></div>
 <p class="muted">XP: doğru cevap 10, yanlış cevap 2, konu okuma 5, speaking sorusu 10, yazma görevi 30.</p>
 <h3>Celebration song</h3><p class="muted">Günlük hedef tamamlanınca çalar. Kendi şarkını seç (mp3); bu cihazda saklanır. Seçmezsen kısa bir melodi çalar.</p>
 <div class="row"><label class="btn sm" for="songin">Choose a song file</label><input id="songin" type="file" accept="audio/*" style="position:absolute;opacity:0;width:1px;height:1px"><button class="btn sm alt" id="songtest">Play</button><button class="btn sm alt" id="songdel">Use built-in song</button><span id="songst" class="muted">${store.get('songname','')?'Your song: '+esc(store.get('songname','')):songUrl.startsWith('blob:')?"Teacher's class sound":'Built-in: GTA IV Mission Passed'}</span></div>
 <h3 style="margin-top:16px">Notification sound</h3><p class="muted">Görev tamamlanınca, konu öğrenilince ya da bir bildirim gelince çalar. Günlük hedef şarkısından ayrıdır.</p>
 <div class="row"><label class="btn sm" for="notifin">Choose a sound file</label><input id="notifin" type="file" accept="audio/*" style="position:absolute;opacity:0;width:1px;height:1px"><button class="btn sm alt" id="notiftest">Play</button><button class="btn sm alt" id="notifdel">Use default sound</button><span id="notifst" class="muted">${store.get('notifname','')?'Your sound: '+esc(store.get('notifname','')):notifUrl.startsWith('blob:')?"Teacher's class sound":'Built-in: GTA IV notification'}</span></div>
 <p class="muted">Bu ses her doğru cevapta da çalar.</p>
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
function streak(){const d=daily(),t=new Date();let n=0;for(let i=0;i<500;i++){const k=dkey(new Date(t.getFullYear(),t.getMonth(),t.getDate()-i));if((d.days[k]||0)>=d.goal)n++;else if(i>0)break}return n}
function ringSvg(p,label,sub){const r=50,C=2*Math.PI*r,v=Math.min(1,p);return `<svg class="ring" viewBox="0 0 120 120" role="img" aria-label="${esc(label)}"><circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--line)" stroke-width="12"/>${v<=0?'':`<circle cx="60" cy="60" r="${r}" fill="none" stroke="${v>=1?'var(--ok)':'var(--coral)'}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C*v} ${C}" transform="rotate(-90 60 60)"/>`}<text x="60" y="58" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="26" fill="currentColor">${esc(label)}</text><text x="60" y="80" text-anchor="middle" font-size="13" fill="currentColor">${esc(sub)}</text></svg>`}
const flame=`<svg viewBox="0 0 24 24"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z" fill="#ff5a5f"/><path d="M12 13c1 1.5 3 2.5 3 5a3 3 0 0 1-6 0c0-1.5 1-2.5 1.5-3 .2 1 .8 1.5 1.5 1.5 0-1.5-.5-2.5 0-3.5z" fill="#ffd23f"/></svg>`;
function pill(){const el=document.getElementById('gpill');if(el)el.innerHTML=`${flame}${streak()} · ${xpToday()}/${daily().goal} XP`}
function addXP(n){const d=daily(),k=today(),before=d.days[k]||0;d.days[k]=before+n;store.set('daily',d);pill();sync();try{window.CLOUD&&CLOUD.addXP(n,{today:d.days[k],streak:streak(),scores:scores()})}catch(e){}
 if(before<d.goal&&d.days[k]>=d.goal&&d.celebrated!==k){d.celebrated=k;store.set('daily',d);celebrate('Daily goal complete!',`${streak()} day streak · ${d.days[k]} XP today`)}}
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
function playFail(){if(document.querySelector('.celebrate'))return;if(fAudio)fAudio.pause();if(failUrl){fAudio=new Audio(failUrl);fAudio.play().catch(buzz)}else buzz()}
function answerSound(ok){ok?playNotif():playFail()}
let dAudio=null;function playDone(){if(document.querySelector('.celebrate'))return;if(dAudio)dAudio.pause();dAudio=new Audio('sounds/complete.mp3');dAudio.play().catch(ding)}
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
function goalCard(){const d=daily(),x=xpToday(),s=streak();return `<div class="card goalcard" style="margin-bottom:14px">${ringSvg(x/d.goal,x+' XP','of '+d.goal)}<div><h2 style="margin:0">${x>=d.goal?'Goal complete!':'Daily goal'}</h2><p style="margin:.2em 0">${x>=d.goal?'Harika! Yarın tekrar gel, serini koru.':`Bugünkü hedefe ${d.goal-x} XP kaldı.`}</p><div class="row" style="gap:6px;font-weight:800"><span style="width:28px;height:28px;display:inline-block">${flame}</span>${s} day streak</div></div><div class="row" style="margin-left:auto"><a class="btn sm" href="#q-mixed">Quick practice</a><a class="btn sm alt" href="#speak">Speak</a></div></div>`}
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
function bStart(){let pool=[];const pk=PK.find(p=>p.id===B.src),[,tp]=topicById(B.src);
 if(pk){pool=pk.q.slice();const [,lt]=topicById({'p-psc':'present','p-pspc':'past','p-fut':'future','p-comp':'comparison','p-modal':'obligation'}[pk.id]||'');if(lt)lt.q.forEach(q=>{if(q[0]==='mc')pool.push(q)})}
 else if(tp){pool=tp.q.filter(q=>q[0]==='mc');PK.forEach(p=>{if({'present':'p-psc','past':'p-pspc','future':'p-fut','comparison':'p-comp','obligation':'p-modal'}[tp.id]===p.id)pool=pool.concat(p.q)})}
 else (B.src==='mixed'?U:U.filter(u=>u.id===B.src)).forEach(u=>u.topics.forEach(t=>t.q.forEach(q=>{if(q[0]==='mc')pool.push(q)})));
 B.qs=shuffle(pool).slice(0,B.nq);B.teams=TC.slice(0,B.nteams).map((t,k)=>({n:(B.names[k]||'Team '+t[0]).trim()||'Team '+t[0],c:t[1],s:0,pick:null,gain:0,at:0}));B.i=0;bRound()}
function bRound(){B.phase='q';B.left=B.secs;B.teams.forEach(t=>{t.pick=null;t.gain=0;t.at=0});bRender();bTick()}
function bReveal(){bStop();const q=B.qs[B.i];B.teams.forEach(t=>{t.gain=t.pick===q[3]?100+Math.round(50*Math.max(0,t.at)/B.secs):0;t.s+=t.gain});B.phase='reveal';bRender();answerSound(B.teams.some(t=>t.gain>0))}

/* router */
function route(){
 stopTimer();bStop();stopSong();const h=location.hash.slice(1)||'home';let html,tab='';
 if(h==='home')html=home();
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
 else if(h==='practice'){html=practiceMenu();tab='practice'}
 else if(h.startsWith('q-')){html=startQuiz(h.slice(2));tab='practice'}
 else if(h==='speak'){html=speakView('all');tab='speak'}
 else if(h.startsWith('speak-')){html=speakView(h.slice(6));tab='speak'}
 else if(h==='write'){html=writeView();tab='write'}
 else if(h==='progress'){html=progressView();tab='progress'}
 else if(h==='battle'){html=battleView();tab='class'}
 else if(window.CLOUD&&CLOUD.has(h)){html=CLOUD.view(h);tab=CLOUD.tab(h)}
 else html=home();
 app.innerHTML=html;document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t===tab));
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
 if(b.classList.contains('opt')&&Q&&!Q.answered){const it=Q.pool[Q.i].q;const k=+b.dataset.k;const ok=k===it[3];document.querySelectorAll('.opt').forEach((o,j)=>{o.disabled=true;if(j===it[3])o.classList.add('ok');else if(j===k)o.classList.add('no')});answer(ok,it[4],it[2][it[3]]);return}

 if(b.id==='spdone'){b.disabled=true;b.textContent='Nice! +10 XP';notify('Speaking task completed (+10 XP)');addXP(10);return}
 if(b.id==='wdone'){const t=document.getElementById('wta').value,n=(t.match(/\S+/g)||[]).length,dr=store.get('draft',{p:null});const w=W[dr.p];const min=w?parseInt(w.w):40;const m=document.getElementById('wmsg');
  if(n<min){m.textContent=`En az ${min} kelime yaz (şu an ${n}).`;return}if(!onceToday('write',dr.p)){m.textContent='Bu görev için bugün XP aldın.';return}m.textContent='Well done! +30 XP';notify('Writing task completed (+30 XP)');addXP(30);return}
 if(b.id==='songtest'){playSong();return}
 if(b.id==='wspk'){if(onceToday('wspk',b.dataset.w)){addXP(10);notify('Speaking done (+10 XP)')}b.disabled=true;return}
 if(b.id==='qcog'){const p=document.getElementById('qset');if(p)p.hidden=!p.hidden;return}
 if(b.dataset.qmode){store.set('qmode',b.dataset.qmode);route();return}
 if(b.id==='notiftest'){playNotif();return}
 if(b.id==='failtest'){playFail();return}
 if(b.id==='faildel'){songPut(null,'fail').then(loadFail).then(()=>{store.set('failname','');const s=document.getElementById('failst');if(s)s.textContent='Default sound'});return}
 if(b.id==='notifdel'){songPut(null,'notif').then(loadNotif).then(()=>{store.set('notifname','');const s=document.getElementById('notifst');if(s)s.textContent='Built-in: GTA IV notification'});return}
 if(b.id==='songdel'){songPut(null).then(loadSong).then(()=>{store.set('songname','');const s=document.getElementById('songst');if(s)s.textContent='Built-in: GTA IV Mission Passed'});return}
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
  spinTo(n,k=>{b.disabled=false;if(isW){const w=WR.pool[k];document.getElementById('wcard').innerHTML=wCard(w);const d=store.get('draft',{p:null,t:''});d.p=W.indexOf(w);store.set('draft',d)}else showSpeak(k)});return}
 if(b.id==='tgo'){runTimer(+document.getElementById('spt').value);return}
 if(b.id==='again2'){showSpeak(SP.last);return}
 if(b.id==='bigb'){document.body.classList.toggle('big');b.textContent=document.body.classList.contains('big')?'Normal size':'Big screen';return}
 if(b.id==='wcopy'){const t=document.getElementById('wta').value;navigator.clipboard?.writeText(t).then(()=>b.textContent='Copied',()=>b.textContent='Select and copy manually');return}
 if(b.id==='wclear'){const t=document.getElementById('wta');if(b.dataset.c!=='1'){b.dataset.c='1';b.textContent='Tap again to clear';return}t.value='';t.dispatchEvent(new Event('input'));b.dataset.c='';b.textContent='Clear';return}
 if(b.id==='reset'){if(b.dataset.c!=='1'){b.dataset.c='1';b.textContent='Tap again to reset everything';return}store.set('scores',{});store.set('hist',[]);route();return}
});
app.addEventListener('change',e=>{

 if(e.target.id==='goalsel'){const d=daily();d.goal=+e.target.value;store.set('daily',d);store.set('goalset',true);sync();route()}
 if(e.target.id==='songin'){const f=e.target.files&&e.target.files[0];if(!f)return;const s=document.getElementById('songst');if(f.size>30e6){s.textContent='File is too big (max 30 MB).';return}songPut(f).then(loadSong).then(()=>{store.set('songname',f.name);s.textContent='Your song: '+f.name},()=>{s.textContent='Could not save the file in this browser.'})}
 if(e.target.id==='failin'){const f=e.target.files&&e.target.files[0];if(!f)return;const s=document.getElementById('failst');if(f.size>10e6){s.textContent='File is too big (max 10 MB).';return}songPut(f,'fail').then(loadFail).then(()=>{store.set('failname',f.name);s.textContent='Your sound: '+f.name;playFail()},()=>{s.textContent='Could not save the file in this browser.'})}
 if(e.target.id==='notifin'){const f=e.target.files&&e.target.files[0];if(!f)return;const s=document.getElementById('notifst');if(f.size>10e6){s.textContent='File is too big (max 10 MB).';return}songPut(f,'notif').then(loadNotif).then(()=>{store.set('notifname',f.name);s.textContent='Your sound: '+f.name;playNotif()},()=>{s.textContent='Could not save the file in this browser.'})}
 if(e.target.id==='bnt'){B.nteams=+e.target.value;bRender()}
 if(e.target.id==='bcls'){B.cls=e.target.value;if(B.cls==='vs'){B.nteams=4;B.names=CLASSES.slice().concat(['Team Purple','Team Teal'])}bRender()}
 if(e.target.id==='bsrc'){B.src=e.target.value;store.set('battle',B)}
 if(e.target.id==='bnq'){B.nq=+e.target.value;store.set('battle',B)}
 if(e.target.id==='bsec'){B.secs=+e.target.value;store.set('battle',B)}
 if(e.target.id==='spu'){location.hash=e.target.value==='all'?'speak':'speak-'+e.target.value}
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
function plainFrame(box,id){box.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="Video"></iframe>`}
function nextVideo(){const w=PW;if(!w)return;const L=vids(w);PI++;const st=document.getElementById('ytstate');if(PI>=L.length){PI=L.length;const box=document.getElementById('ytbox');if(box)box.innerHTML=`<div class="ytfail"><p>Bu video burada oynatılamadı.</p><a class="btn" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(w.q||w.title)}">YouTube'da aç</a></div>`;if(st)st.textContent='';return}
 if(st)st.textContent=`Video ${PI+1} / ${L.length}`;if(P&&P.loadVideoById)P.loadVideoById(L[PI]);else{const box=document.getElementById('ytbox');if(box)plainFrame(box,L[PI])}}
async function mount(w){PW=w;PI=0;P=null;clearInterval(KT);const box=document.getElementById('ytbox');if(!box)return;const L=vids(w);
 if(!L.length){box.innerHTML=`<div class="ytfail"><p>Bu etkinlik için henüz video seçilmedi.</p><a class="btn" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(w.q||w.title)}">YouTube'da ara</a></div>`;return}
 const ok=await ytApi();if(PW!==w||!document.getElementById('ytbox'))return;
 if(!ok){plainFrame(box,L[0]);return}
 box.innerHTML='<div id="ytp"></div>';
 P=new YT.Player('ytp',{videoId:L[0],host:'https://www.youtube-nocookie.com',playerVars:{rel:0,playsinline:1,modestbranding:1},events:{onError:()=>nextVideo()}});
 KT=setInterval(karaTick,300)}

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
watchHome=function(){syncCustom();const list=WT.filter(w=>(WF.lv==='all'||w.lv===WF.lv)&&(WF.ty==='all'||w.type===WF.ty));
 return `<a class="crumb" href="#vocab">‹ Vocabulary</a><div class="row" style="justify-content:space-between"><h1>Watch & Listen</h1><a class="btn" href="#wadd">＋ Add a video</a></div><p class="muted">Videolar uygulamanın içinde oynar. Her videoda: kelimeler, izlerken dinleme soruları, boşluk doldurma, şarkılarda sözlerle boşluk doldurma ve karaoke, speaking.</p>
 <div class="row" style="margin-bottom:14px"><label for="wflv"><b>Level</b></label><select id="wflv"><option value="all">All levels (${WT.length})</option>${LVS.map(l=>{const n=WT.filter(w=>w.lv===l).length;return n?`<option value="${l}" ${WF.lv===l?'selected':''}>${l} (${n})</option>`:''}).join('')}</select>
 <label for="wfty"><b>Type</b></label><select id="wfty">${[['all','Videos & songs'],['clip','Videos (cartoons, series, films)'],['song','Songs & karaoke']].map(([k,l])=>`<option value="${k}" ${WF.ty===k?'selected':''}>${l}</option>`).join('')}</select></div>
 <div class="grid">${list.map(w=>{const v=vids(w)[0];return `<a class="card unit wcard" style="--c:${w.type==='song'?'var(--coral)':'var(--blue)'}" href="#${w.id}">${v?`<img loading="lazy" alt="" src="https://i.ytimg.com/vi/${v}/mqdefault.jpg">`:''}<span class="n">${w.type==='song'?'♪ Song':'▶ Video'} ${lvB(w.lv)}${w.custom?' · ★ Added':''}</span><h3>${esc(w.title)}</h3><p>${esc(w.from)}${w.focus?' · '+esc(w.focus):''}</p><div class="bar"><i style="width:${scores()['w:'+w.id]||0}%"></i></div></a>`}).join('')}</div>`};

watchItem=function(id){syncCustom();const w=WT.find(x=>x.id===id);if(!w)return watchHome();const song=w.type==='song',L=vids(w);
 const mcs=(w.mc||[]).map((m,k)=>`<div class="lq" data-lq="${k}"><b>${k+1}. ${esc(m[0])}</b><div class="row" style="gap:6px;margin-top:6px">${m[1].map((o,j)=>`<button class="btn sm alt" data-lqo="${j}" data-ok="${j===m[2]?1:0}">${esc(o)}</button>`).join('')}</div></div>`).join('');
 const sum=w.sum?gapBlock('sum',bracketGaps(w.sum),'Listen and complete','İzlerken boşlukları doldur. Kelime bankasını aç: kelimeleri boşluğa sürükleyebilir ya da dokunabilirsin (akıllı tahta için ideal).'):'';
 const tr=(!song&&((store.get('wtrans',{})[w.id])||CL.trans[w.id]))?gapBlock('tr',buildGaps((store.get('wtrans',{})[w.id])||CL.trans[w.id],w.lv),'Transcript gap-fill','Videonun metninden otomatik boşluk doldurma.'):'';
 return `<a class="crumb" href="#watch">‹ Watch & Listen</a><h1>${esc(w.title)} ${lvB(w.lv)}</h1><p class="muted" style="font-size:18px">${song?'♪ Song':'▶ Video'} · ${esc(w.from)}${w.focus?' · Focus: '+esc(w.focus):''}</p>
 <div class="ytwrap"><div id="ytbox" class="ytbox"></div></div>
 <div class="row" style="gap:8px;margin:8px 0 4px"><button class="btn sm alt" id="ytnext">Video not playing? Try another ›</button><span id="ytstate" class="muted">${L.length>1?`Video 1 / ${L.length}`:''}</span><button class="btn sm alt" id="ytown">Use my own link</button></div>
 <div id="ytownbox" hidden class="row" style="gap:6px"><input id="ytownin" placeholder="https://www.youtube.com/watch?v=..." style="flex:1;min-width:220px"><button class="btn sm" id="ytownsave">Save</button>${store.get('ytover',{})[w.id]?'<button class="btn sm alt" id="ytownclr">Reset</button>':''}</div>
 ${w.vocab&&w.vocab.length?`<div class="sec"><h2>1. Before you ${song?'listen':'watch'}: vocabulary</h2><ul class="ex">${w.vocab.map(v=>`<li>${sayBtn(v[0])}<span><b>${esc(v[0])}</b><span class="tr">${esc(v[1])}</span></span></li>`).join('')}</ul></div>`:''}
 <div class="sec"><h2>2. While you ${song?'listen':'watch'}</h2>
  ${w.vocab&&w.vocab.length?`<p><b>Listen for these words.</b> Duyduğun kelimeye dokun:</p><div class="row" style="gap:6px;margin-bottom:10px">${w.vocab.map(v=>`<button class="chip hear" data-hear>${esc(v[0])}</button>`).join('')}</div>`:''}
  ${mcs?`<p><b>Listening questions</b></p>${mcs}`:''}
  ${w.tasks&&w.tasks.length?`<ul class="check" style="margin-top:10px">${w.tasks.map(t=>`<li><label><input type="checkbox"> ${esc(t)}</label></li>`).join('')}</ul>`:''}</div>
 ${sum}${tr}
 ${song?`<div class="sec" id="lyricsec"><h2>3. Lyrics gap-fill</h2><p class="muted" id="lymsg">Şarkı sözleri yükleniyor…</p><div id="lybox"></div></div>
  <div class="sec qcard"><h2>Karaoke</h2><p class="muted">Videoyu başlat: sözler müzikle birlikte akar (senkron söz bulunursa). Sınıfı gruplara ayırın; her grup bir kıta söylesin, öğretmen 1–5 yıldızla puanlasın.</p><div id="kara" class="kara"><div class="kl muted">▶ Play the video</div></div></div>`:''}
 <div class="sec"><details><summary><b>${song?'Paste lyrics yourself':'Paste a transcript'}</b> <span class="muted">(otomatik boşluk doldurma yapar)</span></summary><textarea id="wtra" rows="6" style="width:100%;margin-top:8px" placeholder="${song?'Şarkı sözlerini buraya yapıştır…':'Videonun metnini (altyazı) buraya yapıştır…'}"></textarea><div class="row" style="gap:6px"><button class="btn sm" id="wtrsave" data-w="${w.id}">Make the gap-fill</button>${CL.teacher?`<button class="btn sm alt" id="wtrclass" data-w="${w.id}">Save for my classes</button>`:''}</div></details></div>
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
const KIND=(()=>{const n=k=>(PH.sounds||[]).filter(x=>x.k===k).length;return window.SPKLANG==='it'?{c:`Consonanti (${n('c')})`,v:`Vocali (${n('v')})`,d:`Suoni speciali: gl, gn, sc, doppie (${n('d')})`}:{c:`Consonants (${n('c')})`,v:`Vowels (${n('v')})`,d:`Diphthongs (${n('d')})`}})();

/* ---------- speech recognition & scoring ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const normT=t=>String(t).toLowerCase().replace(/[’']/g,"'").replace(/[^a-z' ]/g,' ').replace(/\s+/g,' ').trim();
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=Array.from({length:n+1},(_,j)=>j);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
function sim(target,heard){const t=normT(target),h=normT(heard);if(!t||!h)return 0;if(t===h)return 1;
 const tw=t.split(' '),hw=h.split(' ');if(tw.length===1){return Math.max(0,1-lev(t,h.replace(/ /g,''))/Math.max(t.length,h.length))}
 let hit=0;const used=new Set();tw.forEach(w=>{let best=0,bj=-1;hw.forEach((x,j)=>{if(used.has(j))return;const s=1-lev(w,x)/Math.max(w.length,x.length);if(s>best){best=s;bj=j}});if(bj>=0&&best>0.5){used.add(bj);hit+=best}});return hit/tw.length}
function listenOnce(){return new Promise((res,rej)=>{let done=false;const r=new SR();r.lang='en-GB';r.maxAlternatives=5;r.interimResults=false;r.continuous=false;
 r.onresult=e=>{done=true;res([...e.results[0]].map(x=>({t:x.transcript.trim(),c:x.confidence||0})))};r.onerror=e=>{if(!done){done=true;rej(e.error||'error')}};r.onend=()=>{if(!done){done=true;res([])}};try{r.start()}catch(err){rej('busy')}
 setTimeout(()=>{try{r.stop()}catch(e){}},7000)})}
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
 const top=alts[0];let pct;if(normT(top.t)===normT(target))pct=Math.round(88+12*(top.c||0.8));else if(bs>=0.999)pct=Math.round(75+10*(best.c||0.5));else pct=Math.round(bs*80);
 pct=Math.max(0,Math.min(100,pct));return {pct,heard:top.t,tips:pct>=90?[]:tipsFor(target,top.t,focus)}}
const PST={};// per-row results this session
function micRow(text,focus,key,ipa){return `<li class="mic-row" data-mt="${esc(text)}" data-mk="${esc(key)}" ${focus?`data-mf="${focus.n}"`:''}>${sayBtn(text)}<span class="mic-txt"><b>${esc(text)}</b>${ipa?` <span class="muted">${esc(ipa)}</span>`:''}<span class="mic-res">${PST[key]!=null?resHTML(PST[key]):''}</span></span><button class="btn sm mic-btn" data-mic aria-label="Say it">🎤 Say it</button></li>`}
function resHTML(r){if(!r)return '';const c=r.pct>=85?'ok':r.pct>=60?'mid':'bad';return `<span class="pct ${c}">${r.pct}%</span>${r.heard?` <span class="muted">Heard: “${esc(r.heard)}”</span> <span>${r.diff||''}</span>`:''}${r.tips&&r.tips.length?`<span class="mtip">${r.tips.map(esc).join('<br>')}</span>`:''}`}
const noSR=`<div class="qcard sec"><b>Mikrofonla puanlama</b> Chrome, Edge veya Safari (iPhone/iPad) gerektirir. Bu tarayıcıda “Record” ile kendini kaydedip modelle karşılaştırabilirsin.</div>`;
let REC=null;
async function recordToggle(b){if(REC){REC.stop();return}try{const st=await navigator.mediaDevices.getUserMedia({audio:true});const ch=[];REC=new MediaRecorder(st);REC.ondataavailable=e=>ch.push(e.data);REC.onstop=()=>{st.getTracks().forEach(t=>t.stop());const a=new Audio(URL.createObjectURL(new Blob(ch)));a.play();REC=null;b.textContent='⏺ Record'};REC.start();b.textContent='⏹ Stop & play'}catch(e){notify('Mikrofon izni gerekli.',1)}}

/* ---------- views ---------- */
function soundsHub(){const s=scores();
 return `<a class="crumb" href="#learn">‹ Learn</a><h1>Sounds, Pronunciation & Linguistics</h1><p class="muted">İngilizcenin 45 sesi (Ozan hocanın IPA tablosu), her sesin nasıl üretildiği, mikrofonla telaffuz puanı, IPA etkinlikleri ve dilbilim dersleri.</p>
 <div class="row sec" style="gap:8px"><a class="btn" href="#lab">🎤 Pronunciation Lab</a><a class="btn alt" href="#q-ipa">Find the correct IPA</a><a class="btn alt" href="#q-ipa2">Which word is this IPA?</a><a class="btn alt" href="#q-ipa3">Which sound is in the word?</a></div>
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
 if(html===null)return _rt.apply(this,arguments);app.innerHTML=html;document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t==='learn'));window.scrollTo(0,0);bind();pill()};
function saveAvg(n){const keys=Object.keys(PST).filter(k=>new RegExp('^[wps]'+n+':').test(k));if(!keys.length)return;const avg=Math.round(keys.reduce((a,k)=>a+PST[k].pct,0)/keys.length);const s=scores();if(!(s['ph:'+n]>=avg)){s['ph:'+n]=avg;store.set('scores',s)}const el=document.getElementById('phavg');if(el)el.textContent=`This session: ${avg}% · ${avgTxt(n)}`}
app.addEventListener('click',async e=>{const b=e.target.closest('[data-mic],[data-rec],[data-labnew]');if(!b)return;
 if(b.dataset.labnew!==undefined){LAB=null;route();return}
 if(b.dataset.rec!==undefined){recordToggle(b);return}
 const row=b.closest('.mic-row');if(!row)return;if(!SR){notify('Mikrofonla puanlama için Chrome, Edge veya Safari kullan.',1);return}
 const text=row.dataset.mt,key=row.dataset.mk,focus=row.dataset.mf?snd(row.dataset.mf):null;b.disabled=true;b.textContent='● Listening…';row.classList.add('listening');
 try{const r=await score(text,focus);r.diff=diffHTML(text,r.heard);PST[key]=r;row.querySelector('.mic-res').innerHTML=resHTML(r);answerSound(r.pct>=70);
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
const funCat=q=>/^Would you rather/.test(q)?'wyr':/^(If |What would|You are stuck|You find|You can|You are a cat|Your )/.test(q)?'whatif':/^(Argue|Convince|Persuade|Sell|Defend|Pitch|Explain|Deliver|Debate|Make a speech|Write and perform|You are a lawyer|You are a news|You are the tour|Design|Plan)/.test(q)?'chal':'silly';
const FCAT={all:'All',wyr:'Would you rather…',whatif:'What if…',chal:'Challenges & role-play',silly:'Silly questions'};
const MODES=[['speak','🎡 Wheel'],['chaos','🌀 Chaos mode'],['funq','😂 Fun mode'],['trivia','🧠 Trivia talk']];
const modeBar=cur=>`<div class="row modebar" style="margin-bottom:12px">${MODES.map(([h,l])=>`<a class="btn sm ${cur===h?'':'alt'}" href="#${h}">${l}</a>`).join('')}</div>`;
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
 FN.funny.forEach(([lv,q])=>lvOK(lv,L)&&out.push({q,src:'Fun',lv}));
 S.forEach(x=>lvOK(x.lv,L)&&out.push({q:x.q,src:'Speaking',lv:x.lv}));
 FN.trivia.forEach(t=>lvOK(t[1],L)&&out.push({q:t[5],src:'Trivia talk',lv:t[1]}));
 ID.forEach(x=>lvOK(x[1],L)&&out.push({q:`Tell a short story that ends with: “${x[3].split(' / ')[0]}”`,src:'Idiom',lv:x[1]}));
 return out}
function chaosNew(){const p=chaosPool();CH.cur={...pick(p),tw:pick(FN.twists),secs:pick([20,30,45,60])};CH.n++}
function chaosView(){if(!CH.cur)chaosNew();const c=CH.cur;
 return `${modeBar('chaos')}<h1>🌀 Chaos mode</h1><p class="muted">Her şey rastgele: soru, kural ve süre! Eğlenceli sorular, seviye soruları, trivia ve deyimler karışık gelir. Sınıfta projeksiyonda oynayın: herkes sırayla cevaplar.</p>
 <div class="row" style="margin-bottom:12px">${lvSel('chlv',CH.lv,'Max level')}<button class="btn sm alt" id="bigb">Big screen</button></div>
 <div class="prompt chaos"><span class="chip" style="background:#7b2d8e;color:#fff">Round ${CH.n} · ${esc(c.src)}</span> ${lvB(c.lv)}
 <div class="big">${esc(c.q)}</div><p class="twist">⚡ <b>Twist:</b> ${esc(c.tw)}</p>
 ${timerRow(c.secs,sayBtn(c.q))}
 <div class="row" style="margin-top:10px"><button class="btn" data-fx="chnext">⚡ Next chaos</button><button class="btn sm alt" data-fx="chtw">New twist</button><button class="btn sm" data-fx="done" data-k="chaos">I answered (+5 XP)</button></div></div>`}

/* ---------- Fun mode ---------- */
let FQ={lv:'all',cat:'all',i:null};
const funPool=()=>FN.funny.map((x,i)=>({i,lv:x[0],q:x[1],c:funCat(x[1])})).filter(x=>lvOK(x.lv,FQ.lv)&&(FQ.cat==='all'||x.c===FQ.cat));
function funView(){const p=funPool();if(FQ.i==null||!p.some(x=>x.i===FQ.i))FQ.i=p.length?pick(p).i:null;const x=FQ.i!=null?FN.funny[FQ.i]:null;
 return `${modeBar('funq')}<h1>😂 Fun mode</h1><p class="muted">Komik ve hayal gücü isteyen sorular: "Would you rather…", "What if…", rol yapma görevleri. En az 3 cümle ve bir sebep (because) ile cevapla.</p>
 <div class="row" style="margin-bottom:12px">${lvSel('fqlv',FQ.lv,'Max level')}<label for="fqcat"><b>Type</b></label><select id="fqcat">${Object.entries(FCAT).map(([k,l])=>`<option value="${k}" ${FQ.cat===k?'selected':''}>${l}</option>`).join('')}</select><span class="muted">${p.length} questions</span></div>
 ${x?`<div class="prompt funcard"><span class="chip">${esc(FCAT[funCat(x[1])])}</span> ${lvB(x[0])}<div class="big">${esc(x[1])}</div>${timerRow(60,sayBtn(x[1]))}
 <div class="row" style="margin-top:10px"><button class="btn" data-fx="funnext">Next question 🎲</button><button class="btn sm" data-fx="done" data-k="fun">I answered (+5 XP)</button></div></div>`:'<p>No questions for this choice.</p>'}
 <div class="sec"><a class="btn alt" href="#trivia">🧠 Trivia talk</a> <a class="btn alt" href="#chaos">🌀 Chaos mode</a></div>`}

/* ---------- Trivia talk ---------- */
let TV={cat:'all',lv:'all',i:null,ans:null};
const tvPool=()=>FN.trivia.map((t,i)=>({t,i})).filter(x=>(TV.cat==='all'||x.t[0]===TV.cat)&&lvOK(x.t[1],TV.lv));
function triviaView(){const p=tvPool();if(TV.i==null||!p.some(x=>x.i===TV.i)){TV.i=p.length?pick(p).i:null;TV.ans=null;TV.opts=null}
 const t=TV.i!=null?FN.trivia[TV.i]:null;if(t&&!TV.opts)TV.opts=shuffle([t[3],...t[4]]);
 const cats=[...new Set(FN.trivia.map(x=>x[0]))];
 return `${modeBar('trivia')}<h1>🧠 Trivia talk</h1><p class="muted">Genel kültür sorusu: önce tahmin et ve nedenini İngilizce söyle ("I think it's… because…"), sonra cevabı gör ve konuşma sorusunu cevapla.</p>
 <div class="row" style="margin-bottom:12px"><label for="tvcat"><b>Category</b></label><select id="tvcat"><option value="all">All (${FN.trivia.length})</option>${cats.map(c=>`<option value="${esc(c)}" ${TV.cat===c?'selected':''}>${esc(c)}</option>`).join('')}</select>${lvSel('tvlv',TV.lv,'Max level')}<a class="btn sm alt" href="#q-trivia">Trivia quiz (10)</a></div>
 ${t?`<div class="prompt"><span class="chip" style="background:#1f6f8b;color:#fff">${esc(t[0])}</span> ${lvB(t[1])}<div class="big">${esc(t[2])}</div>
 <div class="opts">${TV.opts.map((o,k)=>`<button class="opt ${TV.ans!=null?(o===t[3]?'ok':k===TV.ans?'no':''):''}" data-fx="tvans" data-k="${k}" ${TV.ans!=null?'disabled':''}>${esc(o)}</button>`).join('')}</div>
 ${TV.ans!=null?`<div class="qcard" style="margin-top:10px"><b>${TV.opts[TV.ans]===t[3]?'✅ Correct!':'❌ The answer is:'}</b> ${esc(t[3])}<h3 style="margin:.6em 0 .2em">🗣 Talk more</h3><div class="big" style="font-size:1.2em">${esc(t[5])}</div>${timerRow(60,sayBtn(t[5]))}</div>`:''}
 <div class="row" style="margin-top:10px"><button class="btn" data-fx="tvnext">Next question</button>${TV.ans!=null?'<button class="btn sm" data-fx="done" data-k="trivia">I talked about it (+5 XP)</button>':''}</div></div>`:'<p>No questions for this choice.</p>'}`}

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
const LIT=LU.filter(u=>u.lit);
function litView(){const s=scores();return `<a class="crumb" href="#learn">‹ Learn</a><h1>📚 Literature</h1><p class="muted">İngiliz ve Amerikan edebiyatı, Türk edebiyatı (İngilizce anlatmayı öğren) ve aynı temayı iki edebiyatta karşılaştıran Comparative Literature dersleri. Her dersin sonunda quiz var.</p>
 <div class="grid">${LIT.map(u=>`<a class="card unit" style="--c:${u.color}" href="#u-${u.id}"><span class="n">${esc(u.n)}</span><h3>${esc(u.title)}</h3><p>${esc(u.tr)} · ${u.topics.length} ders ${lvB(lvRange(u.topics.map(t=>t.lv)))}</p><div class="bar"><i style="width:${unitPct(u)}%"></i></div></a>`).join('')}</div>
 <div class="sec"><h2>Quizzes</h2><div class="row">${LIT.map(u=>`<a class="btn sm" href="#q-${u.id}">${esc(u.title)}</a>`).join('')}<a class="btn sm alt" href="#q-litmix">Mixed literature quiz</a></div></div>
 ${LIT.map(u=>`<div class="sec"><h3 style="color:${u.color}">${esc(u.title)}</h3><div class="row">${u.topics.map(t=>`<a class="btn sm alt" href="#t-${t.id}">${esc(t.title)} ${s[t.id]?'· '+s[t.id]+'%':''}</a>`).join('')}</div></div>`).join('')}`}
const _unit=unit;unit=function(id){let h=_unit(id);const u=LU.find(x=>x.id===id);if(u&&u.lit)h=h.replace('href="#sounds">‹ Sounds & Linguistics','href="#lit">‹ Literature').replace('>Unit '+u.n+': ','>');return h};

/* ---------- quizzes ---------- */
const _sq2=startQuiz;startQuiz=function(key){let pool=null,title='';
 if(key==='facts'||key==='facts-all'){const f=key==='facts'?shuffle(FN.facts).slice(0,10):shuffle(FN.facts);pool=f.map(x=>{const o=shuffle([x[2],...x[3]]);return ['mc',x[1],o,o.indexOf(x[2]),x[0]]});title='Amazing facts about English'}
 else if(key==='trivia'){pool=shuffle(FN.trivia).slice(0,10).map(t=>{const o=shuffle([t[3],...t[4]]);return ['mc',`[${t[0]}] ${t[2]}`,o,o.indexOf(t[3]),'Talk more: '+t[5]]});title='Trivia quiz'}
 else if(key.startsWith('idm-')){const [,t,m]=key.split('-');pool=idmQ(t,m).slice(0,12);title={tr:'Turkish → English',en:'English → Turkish',lit:'Literal translation game',sit:'What do you say?',gap:'Complete the expression'}[m]+(t!=='all'?' · '+ITY[t].split(' (')[0]:'')}
 else if(key==='litmix'){pool=shuffle(LIT.flatMap(u=>u.topics.flatMap(t=>t.q))).slice(0,12);title='Mixed literature quiz'}
 if(!pool)return _sq2(key);pool=applyMode(pool.map(q=>({q,tid:key})));Q={key,title,pool,i:0,res:[],answered:false};return quizView()};
const _pm=practiceMenu;practiceMenu=function(){return _pm()+`<div class="sec"><h2>Fun & culture quizzes</h2><div class="row"><a class="btn sm" href="#q-facts">💡 Facts about English</a><a class="btn sm" href="#q-trivia">🧠 Trivia</a><a class="btn sm" href="#q-idm-all-tr">🇹🇷→🇬🇧 Expressions</a><a class="btn sm" href="#q-idm-all-lit">😂 Literal translation game</a><a class="btn sm" href="#q-idm-a-tr">Proverbs</a><a class="btn sm" href="#q-litmix">📚 Literature</a></div></div>`};

/* ---------- routing & events ---------- */
const _rt2=route;route=function(){const h=(location.hash||'').slice(1);let html=null,tab='learn';
 if(h==='chaos'){html=chaosView();tab='speak'}else if(h==='funq'){html=funView();tab='speak'}else if(h==='trivia'){html=triviaView();tab='speak'}
 else if(h==='facts')html=factsView();else if(h==='idioms')html=idiomsView();else if(h==='lit')html=litView();
 if(html===null){const r=_rt2.apply(this,arguments);if(h==='learn'){const row=app.querySelector('a[href="#sounds"]');if(row&&!app.querySelector('a[href="#lit"]'))row.insertAdjacentHTML('afterend','<a class="btn alt" href="#lit">📚 Literature</a><a class="btn alt" href="#idioms">🇹🇷↔🇬🇧 Idioms & expressions</a><a class="btn alt" href="#facts">💡 Facts about English</a>')}return r}
 stopTimer();app.innerHTML=html;document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t===tab));window.scrollTo(0,0);bind();pill()};
app.addEventListener('change',e=>{const id=e.target.id,v=e.target.value;
 if(id==='spby'){SP.by=v;route()}else if(id==='chlv'){CH.lv=v;chaosNew();route()}else if(id==='fqlv'){FQ.lv=v;route()}else if(id==='fqcat'){FQ.cat=v;route()}
 else if(id==='tvcat'){TV.cat=v;TV.i=null;route()}else if(id==='tvlv'){TV.lv=v;TV.i=null;route()}});
app.addEventListener('click',e=>{const b=e.target.closest('[data-fx]');if(!b)return;const f=b.dataset.fx;
 if(f==='timer'){runTimer(+b.dataset.s);return}
 if(f==='chnext'){chaosNew();route();return}
 if(f==='chtw'){CH.cur.tw=pick(FN.twists);route();return}
 if(f==='funnext'){const p=funPool().filter(x=>x.i!==FQ.i);if(p.length)FQ.i=pick(p).i;route();return}
 if(f==='tvnext'){const p=tvPool().filter(x=>x.i!==TV.i);TV.i=p.length?pick(p).i:null;TV.ans=null;TV.opts=null;route();return}
 if(f==='tvans'){if(TV.ans!=null)return;TV.ans=+b.dataset.k;const ok=TV.opts[TV.ans]===FN.trivia[TV.i][3];answerSound(ok);if(ok&&onceToday('trivia',TV.i))addXP(2);route();return}
 if(f==='idt'){IDF.t=b.dataset.t;route();return}
 if(f==='done'){b.disabled=true;b.textContent='Nice! +5 XP';addXP(5);notify('Speaking task completed (+5 XP)',1);return}});
})();
/* FUNX END */
/* LANGX START */
/* Language switch: English / Italiano. Italian content lives in data-it.js (same SPK shape). */
const LANG=window.SPKLANG||'en',IT=LANG==='it';
function setLang(l){store.set('lang',l);location.hash='#home';location.reload()}
{const hd=document.querySelector('header')||document.querySelector('.brand')&&document.querySelector('.brand').parentElement;const br=document.querySelector('.brand');
 if(br){if(IT){const sp=br.querySelector('span');if(sp)sp.textContent='Italiano';br.setAttribute('aria-label','Speakopat Italiano home');document.title='Speakopat Italiano'}
  br.insertAdjacentHTML('afterend',`<button id="langsw" class="langsw" title="${IT?'Switch to English':'Passa all\'italiano'}" aria-label="Change language">${IT?'🇬🇧 EN':'🇮🇹 IT'}</button>`);
  document.getElementById('langsw').addEventListener('click',()=>setLang(IT?'en':'it'))}}
const LXR=[[/Learn English with Speakopat/g,'Impara l\'italiano con Speakopat'],[/Grade 11 grammar in 12 units/g,'Italian grammar in 11 units (A1–C2)'],[/Excellence Grade 11 kitabındaki 12 ünite/g,'A1\'den C2\'ye 11 İtalyanca gramer ünitesi'],[/, Cambridge sınav seviyelerine göre: Starters, Movers, Flyers, Key \(KET\), Preliminary \(PET\), First \(FCE\), Advanced \(CAE\), Proficiency \(CPE\)\./g,', seviyelere göre (CILS / CELI A1–C2).'],[/\("I think it's… because…"\)/g,'("Secondo me è… perché…")'],[/İngilizcenin 45 sesi \(Ozan hocanın IPA tablosu\)/g,'İtalyancanın sesleri (ünlüler, ünsüzler, gl, gn, sc, çift ünsüzler)'],[/İngiliz ve Amerikan edebiyatı, Türk edebiyatı \(İngilizce anlatmayı öğren\)/g,'İtalyan edebiyatı (Dante\'den Calvino\'ya)'],[/🇹🇷↔🇬🇧/g,'🇹🇷↔🇮🇹'],[/YDS, YDT \(YKS Dil\), Cambridge ve IELTS/g,'CILS, CELI, PLIDA ve YDS İtalyanca'],[/Exams: YDS · YDT · Cambridge · IELTS/g,'Esami: CILS · CELI · PLIDA · YDS'],[/İngilizcede/g,'İtalyancada'],[/İngilizcenin/g,'İtalyancanın'],[/İngilizceyi/g,'İtalyancayı'],[/Speakopat English/g,'Speakopat Italiano'],[/Cambridge vocabulary/g,'Vocabulary by level'],[/Vocabulary practice: Cambridge/g,'Vocabulary practice'],[/Grammar \(Excellence units\)/g,'Grammar units'],[/Excellence Grade 11/g,'Speakopat Italiano'],[/English/g,'Italian'],[/İngilizce/g,'İtalyanca'],[/İngiliz/g,'İtalyan'],[/Pre-A1'den C2'ye/g,"A1'den C2'ye"]];
function lx(root){if(!IT||!root)return;const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=tw.nextNode()){if(n.parentElement&&n.parentElement.closest('.nolx'))continue;let t=n.nodeValue,o=t;for(const [a,b] of LXR)t=t.replace(a,b);if(t!==o)n.nodeValue=t}
 root.querySelectorAll('[placeholder],[title],[aria-label]').forEach(e=>{for(const k of ['placeholder','title','aria-label']){const v=e.getAttribute(k);if(v){let t=v;for(const [a,b] of LXR)t=t.replace(a,b);if(t!==v)e.setAttribute(k,t)}}})}
if(IT){let busy=false;new MutationObserver(()=>{if(busy)return;busy=true;try{lx(app)}finally{busy=false}}).observe(app,{childList:true,subtree:true,characterData:false});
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
 <div class="sec"><h2>Quick tests</h2><div class="row">${EXU.map(u=>`<a class="btn sm" style="background:${u.color}" href="#q-${u.id}">${esc(u.n)} mixed test</a>`).join('')}${[['yds-reading1','YDS reading'],['ydt-reading1','YDT reading'],['ydt-situation','YDT situation'],['ielts-reading','IELTS T/F/NG'],['cam-fce','B2 First Use of English'],['iex-cils','CILS B1'],['iex-yds','YDS İtalyanca']].filter(([id])=>topicById(id).length).map(([id,l])=>`<a class="btn sm alt" href="#q-${id}">${l}</a>`).join('')}</div></div>
 ${xv.length?`<div class="sec"><h2>Exam & academic vocabulary</h2><div class="grid">${xv.map(vc).join('')}</div></div>`:''}
 ${EXU.map(u=>`<div class="sec"><h3 style="color:${u.color}">${esc(u.title)}</h3><div class="row">${u.topics.map(t=>`<a class="btn sm alt" href="#t-${t.id}">${esc(t.title)} ${s[t.id]?'· '+s[t.id]+'%':''}</a>`).join('')}</div></div>`).join('')}`}
const psgFix=h=>h.replace(/(<div class="qtext"[^>]*>)([\s\S]*?)⁂/,(m,a,p)=>`<div class="psg">${p}</div>${a}`).replace(/⁂/g,' ▶ ');
{const _qv=quizView;quizView=function(){return psgFix(_qv.apply(this,arguments))}}
if(typeof battleQ==='function'){const _bq=battleQ;battleQ=function(){return psgFix(_bq.apply(this,arguments))}}
{const _u3=unit;unit=function(id){let h=_u3(id);const u=LU.find(x=>x.id===id);if(u&&u.exam)h=h.replace('href="#sounds">‹ Sounds & Linguistics','href="#exams">‹ Exams').replace('>Unit '+u.n+': ','>');return h}}
{const hideX=f=>function(){const x=XV();if(!x.length)return f.apply(this,arguments);const keep=V.slice();V.splice(0,V.length,...V.filter(L=>!x.includes(L)));try{return f.apply(this,arguments)}finally{V.splice(0,V.length,...keep)}};
 const _vh=vocabHome;const _vh2=hideX(_vh);vocabHome=function(){const x=XV();return _vh2()+(x.length?`<div class="sec"><h2>Exam & academic vocabulary</h2><p class="muted">YDS ve YDT kelime listeleri, sınav phrasal verb\'leri, bağlaçlar ve "basit kelime → akademik karşılığı" setleri.</p><div class="grid">${x.map(L=>`<a class="card unit" style="--c:#8e44ad" href="#vl-${vk(L)}"><span class="n">${lvB(L.lv)}</span><h3>${esc(L.exam)}</h3><p>${esc(L.tr)} · ${L.sets.length} sets · ${L.sets.reduce((a,s)=>a+s.w.length,0)} words</p></a>`).join('')}</div></div>`:'')};
 const _pm3=practiceMenu;const _pm4=hideX(_pm3);practiceMenu=function(){const x=XV();return _pm4()+`<div class="sec"><h2>Exam practice</h2><div class="row">${EXU.map(u=>`<a class="btn sm" style="background:${u.color}" href="#q-${u.id}">${esc(u.n)}</a>`).join('')}${x.map(L=>`<a class="btn sm alt" href="#q-vl:${vk(L)}">${esc(L.exam)}</a>`).join('')}<a class="btn sm alt" href="#exams">All exams ›</a></div></div>`}}
{const _rt3=route;route=function(){const h=(location.hash||'').slice(1);
 if(h==='exams'){stopTimer();app.innerHTML=examsView();document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t==='learn'));window.scrollTo(0,0);bind();pill();return}
 const r=_rt3.apply(this,arguments);if(h==='learn'&&!app.querySelector('a[href="#exams"]')){const row=app.querySelector('a[href="#lit"]')||app.querySelector('a[href="#sounds"]');if(row)row.insertAdjacentHTML('beforebegin','<a class="btn" style="background:#c0392b" href="#exams">🎓 Exams: YDS · YDT · Cambridge · IELTS</a>')}return r}}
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
Object.assign(window.SPKAPP,{addXP,route,esc,notify,celebrate,playSong,playNotif,playFail,playDone,songPut,loadSounds:()=>Promise.all([loadSong(),loadNotif(),loadFail()]),store,daily,streak,scores,today,shuffle,U,PK,CLASSES,topicById,sayBtn,speak});
window.addEventListener('hashchange',route);
loadSong();loadNotif();loadFail();
route();
if('serviceWorker' in navigator){try{navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}}
}
