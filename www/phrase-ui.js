(function(root,factory){const a=factory();if(typeof module==='object'&&module.exports)module.exports=a;if(root)root.SPKPHRASEUI=a;})(typeof window!=='undefined'?window:null,function(){
'use strict';
function create({app,esc,phrases,translator,refresh,sound,questionSound,startSound}){
 const matches=c=>typeof SPKMULTISOURCES!=='undefined'?SPKMULTISOURCES.includes(category,c):category==='all'||category===c;
 const cats=[...new Set(phrases.map(p=>p.category))];let lang='en',category='all',count=10,session=null;
 const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
 const countSelect=()=>'<label>Soru sayısı <select id="ph-count">'+[5,10,15,20,25,30,35,40,45,50].map(n=>'<option value="'+n+'" '+(count===n?'selected':'')+'>'+n+'</option>').join('')+'</select></label>';
 const link=(s,h)=>'<a class="btn sm alt" href="#'+esc(h)+'">'+esc(s)+'</a>';
 function speak(text,l){if(!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=l==='it'?'it-IT':l==='tr'?'tr-TR':'en-GB';u.rate=.9;speechSynthesis.speak(u);}
 function home(){const list=phrases.filter(p=>matches(p.category));
 return '<h1>Common Phrases</h1><p class="muted">Günlük ifadeler ve Türkçe anlamları · İngilizce ve İtalyanca</p>'+
 '<div class="row sec">'+['en','it'].map(l=>'<button class="btn '+(lang===l?'':'alt')+'" data-ph-lang="'+l+'">'+(l==='en'?'English':'Italiano')+'</button>').join('')+'</div>'+
 '<div class="row"><label>Kategori <select id="ph-cat"><option value="all">Tümü</option>'+cats.map(c=>'<option '+(category===c?'selected':'')+'>'+esc(c)+'</option>').join('')+'</select></label>'+countSelect()+link('Practice','phrase-practice')+'</div>'+
 '<p class="muted">'+list.length+' ifade</p><div class="grid">'+list.map(p=>'<article class="card"><b>'+esc(p[lang])+'</b><p>'+esc(p.tr)+'</p><small>'+esc(p.category)+'</small> <button class="btn sm alt" data-ph-say="'+phrases.indexOf(p)+'">🔊 Dinle</button></article>').join('')+'</div>';
 }
 function start(){const pool=phrases.filter(p=>matches(p.category));const rows=shuffle(pool).slice(0,count);
 if(rows.length)startSound?.();session={i:0,score:0,answered:false,rows:rows.map(p=>{const others=shuffle([...new Set(pool.filter(x=>x!==p&&x.tr!==p.tr).map(x=>x.tr))]).slice(0,3);const opts=shuffle([p.tr,...others]);return {p,opts};})};}
 function practice(){if(!session)start();if(session.i>=session.rows.length)return '<h1>Practice tamamlandı</h1><p>'+session.score+' / '+session.rows.length+'</p><button class="btn" data-ph-restart>Tekrar başla</button> '+link('İfadelere dön','common-phrases');
 const {p,opts}=session.rows[session.i];return '<a class="crumb" href="#common-phrases">‹ Common Phrases</a><h1>Common Phrases Practice</h1>'+
 '<div class="row">'+countSelect()+'</div><p class="muted">'+(lang==='en'?'English':'Italiano')+' · '+(session.i+1)+' / '+session.rows.length+'</p><div class="qcard"><div class="qtext">'+esc(p[lang])+'</div>'+
 '<button class="btn sm alt" data-ph-say="'+phrases.indexOf(p)+'">🔊 Dinle</button>'+translator.widget(p[lang],lang)+
 '<p>Türkçe anlamını seç.</p><div class="opts">'+opts.map((o,i)=>'<button class="opt" data-ph-answer="'+i+'" '+(session.answered?'disabled':'')+'>'+esc(o)+'</button>').join('')+'</div>'+
 (session.answered?'<p role="status">'+(session.ok?'Doğru!':'Doğru anlam · '+esc(p.tr))+'</p><button class="btn" data-ph-next>Sonraki</button>':'')+'</div>';
 }
 function route(){const h=location.hash.slice(1);if(h==='common-phrases')app.innerHTML=home();else if(h==='phrase-practice')app.innerHTML=practice();else return false;window.scrollTo(0,0);document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t==='learn'&&h==='common-phrases'||a.dataset.t==='practice'&&h==='phrase-practice'));return true;}
 function enhance(){const h=location.hash.slice(1);if((h==='learn'||h==='practice')&&!app.querySelector('[data-ph-link]')){const title=app.querySelector('h1');if(title)title.insertAdjacentHTML('afterend','<div class="row sec" data-ph-link>'+link('Common Phrases · 500','common-phrases')+link('Phrase Practice','phrase-practice')+'</div>');}}
 document.addEventListener('change',e=>{if(e.target.id==='ph-count'){count=Number(e.target.value);session=null;refresh();}if(e.target.id==='ph-cat'){category=e.target.value;session=null;refresh();}});
 document.addEventListener('click',e=>{const b=e.target.closest('[data-ph-lang],[data-ph-say],[data-ph-answer],[data-ph-next],[data-ph-restart]');if(!b)return;
 if(b.hasAttribute('data-ph-lang')){lang=b.dataset.phLang;session=null;refresh();return;}
 if(b.hasAttribute('data-ph-say')){const p=phrases[+b.dataset.phSay];if(p)speak(p[lang],lang);return;}
 if(!session)return;
 if(b.hasAttribute('data-ph-answer')&&!session.answered){const r=session.rows[session.i];session.answered=true;session.ok=r.opts[+b.dataset.phAnswer]===r.p.tr;if(session.ok)session.score++;sound?.(session.ok);refresh();}
 if(b.hasAttribute('data-ph-next')){session.i++;session.answered=false;if(session.i<session.rows.length)questionSound?.();refresh();}
 if(b.hasAttribute('data-ph-restart')){start();refresh();}
 });
 return {route,enhance};
}
return {create};
});
