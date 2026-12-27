(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;
 if(root)root.SPKDICTION=api;
})(typeof window!=='undefined'?window:null,function(){
 'use strict';
 const LANGS=[
  ['en','🇬🇧 English'],
  ['it','🇮🇹 Italiano'],
  ['tr','🇹🇷 Türkçe (EN)']
 ];
 function parseYouTubeId(raw){
  const s=String(raw||'').trim();
  if(!s)return null;
  if(/^[A-Za-z0-9_-]{11}$/.test(s))return s;
  try{
   const u=new URL(s.startsWith('http')?s:'https://'+s);
   const host=u.hostname.replace(/^www\./,'');
   if(host==='youtu.be'){const id=u.pathname.slice(1).split('/')[0];return /^[A-Za-z0-9_-]{11}$/.test(id)?id:null;}
   if(host.endsWith('youtube.com')||host.endsWith('youtube-nocookie.com')){
    const v=u.searchParams.get('v');
    if(v&&/^[A-Za-z0-9_-]{11}$/.test(v))return v;
    const m=u.pathname.match(/\/(?:embed|shorts|live|v)\/([A-Za-z0-9_-]{11})/);
    if(m)return m[1];
   }
  }catch(_){}
  const m=s.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([A-Za-z0-9_-]{11})/);
  return m?m[1]:null;
 }

 function create(ctx){
  const {app,esc,store,addXP,notify,answerSound,doneSound,data}=ctx;
  const D=data||window.SPKDICTIONDATA||{};
  let curLang=()=>D[window.SPKLANG]?window.SPKLANG:'en';
  let activeLang=curLang();
  let rec=null;

  const getCustom=()=>store.get('diction.yt',{});
  const saveCustom=v=>store.set('diction.yt',v);
  const getDone=()=>store.get('diction.done',{});
  const markDone=id=>{const d=getDone();const fresh=!d[id];d[id]=Date.now();store.set('diction.done',d);if(fresh&&addXP)addXP(10);};

  function speakAt(text,ttsLang,rate){
   try{
    if(typeof speechSynthesis==='undefined')return;
    speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(text);
    u.lang=ttsLang||'en-GB';
    u.rate=rate||0.92;
    speechSynthesis.speak(u);
   }catch(_){}
  }

  function findLesson(id){
   for(const code of Object.keys(D)){
    const pack=D[code];
    const l=(pack.lessons||[]).find(x=>x.id===id);
    if(l)return {pack,lesson:l};
   }
   return null;
  }

  function ytEmbedHtml(vid,title,removableKey,removableIdx,shareHref){
   return `<div class="card sec" style="padding:12px">
    <div class="row" style="justify-content:space-between;margin-bottom:8px">
     <b>▶ ${esc(title||'YouTube Diction Video')}</b>
     <div class="row" style="gap:6px">
      ${shareHref?`<button class="btn sm alt" data-dict-share="${esc(shareHref)}">🔗 Linki kopyala</button>`:''}
      <a class="btn sm alt" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${esc(vid)}">YouTube'da aç</a>
      ${removableKey!=null?`<button class="btn sm alt" data-dict-del-yt="${esc(removableKey)}" data-dict-del-idx="${removableIdx}">✕ Sil</button>`:''}
     </div>
    </div>
    <div class="ytwrap"><div class="ytbox"><iframe src="https://www.youtube-nocookie.com/embed/${esc(vid)}?rel=0&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="${esc(title||'YouTube Video')}"></iframe></div></div>
   </div>`;
  }

  function ytFormHtml(scopeKey,isEnUi){
   return `<form class="card sec" data-dict-yt-form="${esc(scopeKey)}">
    <h3 style="margin-top:0">📺 ${isEnUi?'Add Your Own YouTube Diction Link':'Kendi YouTube Diksiyon Linkini Ekle / Paylaş'}</h3>
    <p class="muted" style="margin:4px 0 10px">${isEnUi?'Paste any YouTube URL (watch, youtu.be, or shorts) to embed it right here and copy a shareable link for students.':'Herhangi bir YouTube linki yapıştır (watch, youtu.be veya shorts); doğrudan burada oynasın ve istersen öğrencilerinle paylaş!'}</p>
    <div class="row" style="gap:8px;align-items:stretch">
     <input class="namein" name="url" placeholder="https://www.youtube.com/watch?v=... veya https://youtu.be/..." required style="flex:2;min-width:220px">
     <input class="namein" name="title" placeholder="${isEnUi?'Optional title (e.g. Breathing Warm-Up)':'Başlık (isteğe bağlı, ör. Nefes Egzersizi)'}" style="flex:1;min-width:160px">
     <button class="btn" type="submit">＋ ${isEnUi?'Add Video':'Video Ekle'}</button>
    </div>
   </form>`;
  }

  function hubView(langCode){
   const code=D[langCode]?langCode:curLang();
   activeLang=code;
   const pack=D[code];
   const isEnUi=code==='tr';
   const done=getDone();
   const custom=getCustom()['hub:'+code]||[];
   const flags=window.SPKFLAGS||{};
   const langPills=LANGS.map(([c,label])=>`<a class="btn sm ${c===code?'':'alt'}" href="#diction-${c}">${flags[c]||''}${esc(label.replace(/^[^\w]+/u,''))}</a>`).join('');
   return `<a class="crumb" href="#learn">‹ Learn</a>
   <h1>🎙️ ${esc(pack.title)}</h1>
   <p class="muted">${esc(pack.subtitle)}</p>
   <div class="row sec" style="gap:8px">${langPills}</div>
   <div class="sec">
    <h2>${isEnUi?'In-App Diction Lessons':'Uygulama İçi Diksiyon Dersleri'}</h2>
    <div class="grid">${pack.lessons.map(l=>`<a class="card unit" style="--c:#c0392b" href="#diction-lesson-${esc(l.id)}">
     <span class="n">${isEnUi?'Lesson':'Ders'} ${l.n} ${l.lv?`<span class="lv">${esc(l.lv)}</span>`:''}${done[l.id]?' · ✅':''}</span>
     <h3>${esc(l.title)}</h3>
     <p>${esc(l.tr)}</p>
    </a>`).join('')}</div>
   </div>
   <div class="sec">
    <h2>🎬 ${isEnUi?'Curated YouTube Diction Resources':'Önerilen YouTube Diksiyon Kaynakları'}</h2>
    <div class="grid">${(pack.youtube||[]).map(y=>`<div class="card">
     <h3>${esc(y.title)}</h3>
     <p class="muted">${esc(y.desc)}</p>
     <a class="btn sm alt" target="_blank" rel="noopener" href="${y.id?'https://www.youtube.com/watch?v='+esc(y.id):'https://www.youtube.com/results?search_query='+encodeURIComponent(y.q||y.title)}">▶ YouTube'da Aç</a>
    </div>`).join('')}</div>
   </div>
   ${custom.length?`<div class="sec"><h2>⭐ ${isEnUi?'Added YouTube Videos':'Eklediğin YouTube Videoları'}</h2>${custom.map((v,i)=>ytEmbedHtml(v.id,v.title,'hub:'+code,i,'#diction-'+code+'?yt='+v.id)).join('')}</div>`:''}
   ${ytFormHtml('hub:'+code,isEnUi)}`;
  }

  function lessonView(id,sharedYt){
   const found=findLesson(id);
   if(!found)return hubView(activeLang);
   const {pack,lesson:l}=found;
   const isEnUi=pack.lang==='tr';
   const custom=getCustom()['lesson:'+l.id]||[];
   const done=getDone()[l.id];
   const allShared=(sharedYt&&!custom.some(x=>x.id===sharedYt))?[{id:sharedYt,title:isEnUi?'Shared Diction Video':'Paylaşılan Diksiyon Videosu',shared:true}]:[];
   return `<a class="crumb" href="#diction-${esc(pack.lang)}">‹ ${esc(pack.title)}</a>
   <h1>🎙️ ${esc(l.title)} <span class="lv">${esc(l.lv)}</span></h1>
   <p class="muted" style="font-size:18px">${esc(l.tr)}</p>
   <div class="card sec"><b>🎯 ${isEnUi?'Goal':'Hedef'}:</b> ${esc(l.goal)}</div>
   <div class="sec">
    <h2>1. ${isEnUi?'Technique & Vocal Exercises':'Teknik ve Egzersizler'}</h2>
    <ul class="rules">${l.steps.map(s=>`<li>${s}</li>`).join('')}</ul>
   </div>
   <div class="sec">
    <h2>2. ${isEnUi?'Guided Diction Drills (Listen & Repeat)':'Uygulamalı Diksiyon Cümleleri (Dinle & Tekrar Et)'}</h2>
    <div class="row" style="gap:8px;margin-bottom:10px">
     <button class="btn sm alt" data-dict-rec>⏺ ${isEnUi?'Record your voice & play back':'Sesini kaydet ve dinle'}</button>
    </div>
    <ul class="ex">${l.drills.map((d,i)=>`<li style="flex-direction:column;gap:6px">
     <div class="row" style="gap:8px;width:100%">
      <button class="btn sm" data-dict-say="${esc(d.t)}" data-dict-tts="${esc(pack.tts)}" data-dict-rate="0.75">🐢 0.75×</button>
      <button class="btn sm" data-dict-say="${esc(d.t)}" data-dict-tts="${esc(pack.tts)}" data-dict-rate="1">🔊 1.0×</button>
      <b style="flex:1">${esc(d.t)}</b>
     </div>
     <span class="tr">${esc(d.tr)}</span>
    </li>`).join('')}</ul>
   </div>
   <div class="sec">
    <h2>3. ${isEnUi?'Tongue Twister Speed Ladder (Tekerlemeler)':'Tekerleme Hız Merdiveni'}</h2>
    <p class="muted">${isEnUi?'Start slow (0.75×), move to natural speed (1.0×), then try fast (1.2×) without losing clarity!':'Önce yavaş (0.75×), sonra normal (1.0×), en son hızlı (1.2×) dene!'}</p>
    <ul class="ex">${l.twisters.map(tw=>`<li style="flex-direction:column;gap:6px">
     <div><b>${esc(tw)}</b></div>
     <div class="row" style="gap:6px">
      <button class="btn sm alt" data-dict-say="${esc(tw)}" data-dict-tts="${esc(pack.tts)}" data-dict-rate="0.75">🐢 0.75×</button>
      <button class="btn sm" data-dict-say="${esc(tw)}" data-dict-tts="${esc(pack.tts)}" data-dict-rate="1">🔊 1.0×</button>
      <button class="btn sm alt" data-dict-say="${esc(tw)}" data-dict-tts="${esc(pack.tts)}" data-dict-rate="1.2">⚡ 1.2×</button>
     </div>
    </li>`).join('')}</ul>
   </div>
   ${(l.quiz&&l.quiz.length)?`<div class="sec">
    <h2>4. ${isEnUi?'Quick Diction Check':'Kısa Diksiyon Kontrolü'}</h2>
    ${l.quiz.map((q,qi)=>`<div class="qcard" data-dict-q="${qi}" data-dict-lid="${esc(l.id)}">
     <div class="qtext" style="font-size:20px">${esc(q[1])}</div>
     <div class="opts">${q[2].map((o,oi)=>`<button class="opt" data-dict-opt="${oi}" data-dict-ok="${oi===q[3]?1:0}" data-dict-why="${esc(q[4]||'')}">${esc(o)}</button>`).join('')}</div>
     <div class="dict-fb"></div>
    </div>`).join('')}
   </div>`:''}
   <div class="row sec">
    <button class="btn" data-dict-done="${esc(l.id)}">${done?'✅ '+(isEnUi?'Completed':'Tamamlandı'):'✔ '+(isEnUi?'Mark lesson complete (+10 XP)':'Dersi tamamla (+10 XP)')}</button>
   </div>
   <div class="sec">
    <h2>🎬 ${isEnUi?'YouTube Video Support':'YouTube Video Desteği'}</h2>
    ${allShared.map(v=>ytEmbedHtml(v.id,v.title,null,0,'#diction-lesson-'+l.id+'?yt='+v.id)).join('')}
    ${custom.map((v,i)=>ytEmbedHtml(v.id,v.title,'lesson:'+l.id,i,'#diction-lesson-'+l.id+'?yt='+v.id)).join('')}
    ${ytFormHtml('lesson:'+l.id,isEnUi)}
   </div>`;
  }

  function route(){
   const raw=(location.hash||'').slice(1);
   const [path,qs]=raw.split('?');
   const mYt=(qs||'').match(/(?:^|&)yt=([^&]+)/);
   const sharedYt=parseYouTubeId(mYt?decodeURIComponent(mYt[1]):'');
   if(path==='diction'||path==='diksiyon'){
    app.innerHTML=hubView(curLang());
    if(sharedYt){
     app.insertAdjacentHTML('beforeend',ytEmbedHtml(sharedYt,'Shared YouTube Video',null,0,'#diction?yt='+sharedYt));
    }
    document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t==='learn'));
    window.scrollTo(0,0);
    return true;
   }
   const mLang=path.match(/^diction-(en|it|tr)$/);
   if(mLang){
    app.innerHTML=hubView(mLang[1]);
    if(sharedYt){
     app.insertAdjacentHTML('beforeend',ytEmbedHtml(sharedYt,'Shared YouTube Video',null,0,'#diction-'+mLang[1]+'?yt='+sharedYt));
    }
    document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t==='learn'));
    window.scrollTo(0,0);
    return true;
   }
   const mLes=path.match(/^diction-lesson-([a-z0-9-]+)$/);
   if(mLes){
    app.innerHTML=lessonView(mLes[1],sharedYt);
    document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t==='learn'));
    window.scrollTo(0,0);
    return true;
   }
   return false;
  }

  if(typeof document!=='undefined'){
   document.addEventListener('click',async e=>{
    const say=e.target.closest&&e.target.closest('[data-dict-say]');
    if(say){
     speakAt(say.dataset.dictSay,say.dataset.dictTts,parseFloat(say.dataset.dictRate)||0.92);
     return;
    }
    const recBtn=e.target.closest&&e.target.closest('[data-dict-rec]');
    if(recBtn){
     if(rec){rec.stop();return;}
     try{
      const st=await navigator.mediaDevices.getUserMedia({audio:true});
      const ch=[];rec=new MediaRecorder(st);
      rec.ondataavailable=ev=>ch.push(ev.data);
      rec.onstop=()=>{st.getTracks().forEach(t=>t.stop());new Audio(URL.createObjectURL(new Blob(ch))).play();rec=null;recBtn.textContent='⏺ Tekrar kaydet / Record';};
      rec.start();recBtn.textContent='⏹ Durdur ve dinle / Stop & play';
     }catch(_){notify&&notify('Mikrofon izni gerekli / Microphone permission required.',1);}
     return;
    }
    const opt=e.target.closest&&e.target.closest('[data-dict-opt]');
    if(opt){
     const card=opt.closest('[data-dict-q]');if(!card||card.dataset.answered)return;
     card.dataset.answered='1';
     const ok=opt.dataset.dictOk==='1';
     opt.classList.add(ok?'ok':'no');
     if(!ok){const right=card.querySelector('[data-dict-ok="1"]');if(right)right.classList.add('ok');}
     card.querySelectorAll('[data-dict-opt]').forEach(b=>b.disabled=true);
     const fb=card.querySelector('.dict-fb');
     if(fb)fb.innerHTML=`<div class="fb ${ok?'ok':'no'}">${ok?'✅ ':'❌ '}${esc(opt.dataset.dictWhy||'')}</div>`;
     answerSound&&answerSound(ok);
     return;
    }
    const doneBtn=e.target.closest&&e.target.closest('[data-dict-done]');
    if(doneBtn){
     markDone(doneBtn.dataset.dictDone);
     doneBtn.textContent='✅ Tamamlandı / Completed';
     doneSound&&doneSound();
     notify&&notify('Diksiyon dersi tamamlandı! +10 XP');
     return;
    }
    const del=e.target.closest&&e.target.closest('[data-dict-del-yt]');
    if(del){
     const k=del.dataset.dictDelYt,idx=+del.dataset.dictDelIdx;
     const all=getCustom();if(Array.isArray(all[k])){all[k].splice(idx,1);saveCustom(all);route();}
     return;
    }
    const sh=e.target.closest&&e.target.closest('[data-dict-share]');
    if(sh){
     const url=(location.origin&&location.origin!=='null'?location.origin+location.pathname:'')+sh.dataset.dictShare;
     try{await navigator.clipboard.writeText(url);notify&&notify('Paylaşılabilir link kopyalandı!');}
     catch(_){notify&&notify(url);}
    }
   });
   document.addEventListener('submit',e=>{
    const form=e.target.closest&&e.target.closest('[data-dict-yt-form]');
    if(!form)return;
    e.preventDefault();
    const scope=form.dataset.dictYtForm;
    const url=(form.elements.url?.value||'').trim();
    const title=(form.elements.title?.value||'').trim()||'YouTube Diction Video';
    const id=parseYouTubeId(url);
    if(!id){notify&&notify('Geçerli bir YouTube linki girin (youtube.com veya youtu.be).',1);return;}
    const all=getCustom();
    all[scope]=all[scope]||[];
    if(!all[scope].some(x=>x.id===id))all[scope].unshift({id,title});
    saveCustom(all);
    notify&&notify('YouTube videosu eklendi!');
    route();
   });
  }

  return {
   route,
   button:'<a class="btn" style="background:#b03a2e;color:#fff" href="#diction">🎙️ Diction / Diksiyon</a>',
   parseYouTubeId,
   hubView,
   lessonView
  };
 }

 return {create,parseYouTubeId,LANGS};
});
