(function(root,factory){const a=factory();if(typeof module==='object'&&module.exports)module.exports=a;if(root)root.SPKGENERATORUI=a;})(typeof window!=='undefined'?window:null,function(){
'use strict';
function create({app,esc,store,refresh,baseIdeas,ideas,engine,extra=()=>[]}){
 const key='creator-saved-v1';let saved=store.get(key,[]),results=[],config=null;
 const all=new Map(ideas.map(x=>[String(x.id),x]));
 const find=id=>all.get(String(id))||extra().find(x=>String(x.id)===String(id))||results.find(x=>x.id===id)||saved.find(x=>x.id===id);
 const isSaved=id=>saved.some(x=>String(x.id)===String(id));
 const save=()=>store.set(key,saved);
 const link=(label,hash)=>'<a class="btn sm alt" href="#'+esc(hash)+'">'+esc(label)+'</a>';
 function controls(x){return '<div class="row sec">'+link('Benzer fikir üret','esl-generator/'+encodeURIComponent(x.id))+
 '<button type="button" class="btn sm alt" data-gen-save="'+esc(x.id)+'">'+(isSaved(x.id)?'★ Kaydedildi':'☆ Kaydet')+'</button></div>';}
 function hash(s){let n=2166136261;for(const c of s)n=Math.imul(n^c.charCodeAt(0),16777619);return (n>>>0).toString(36);}
 function render(id){
 const source=find(id)||baseIdeas[0],c=config&&config.route===id?config:{route:id,source:String(source.id),context:'',level:source.level,format:'auto',custom:''};
 const chosen=find(c.source)||source,fs=engine.formats[chosen.type]||engine.formats.Challenge;
 const choices=baseIdeas.some(x=>String(x.id)===String(chosen.id))?baseIdeas:[chosen,...baseIdeas];
 return '<a class="crumb" href="#esl-studio">‹ ESL Studio</a><h1>Benzer Fikir Generatoru</h1><p class="muted">Bir fikri farklı etkinlik biçimleri, ortamlar ve seviyelerle yeniden düzenle. Üretim cihazında çalışır.</p>'+
 '<form id="gen-form" class="qcard"><label>Başlangıç fikri <select name="source" id="gen-source">'+choices.map(x=>'<option value="'+esc(x.id)+'" '+(String(x.id)===String(chosen.id)?'selected':'')+'>'+esc(x.type+' · '+x.title)+'</option>').join('')+'</select></label>'+
 '<label>Kendi konun veya sorunun (isteğe bağlı) <input class="namein" name="custom" maxlength="160" value="'+esc(c.custom)+'" placeholder="Örn. How do you order a coffee?"></label>'+
 '<label>Ortam (isteğe bağlı) <input class="namein" name="context" maxlength="80" value="'+esc(c.context)+'" placeholder="Örn. school café"></label>'+
 '<div class="row"><label>Seviye <select name="level">'+['A1','A2','B1','B2','C1'].map(l=>'<option '+(l===c.level?'selected':'')+'>'+l+'</option>').join('')+'</select></label>'+
 '<label>Biçim <select name="format"><option value="auto">Karışık</option>'+fs.map((f,i)=>'<option value="'+i+'" '+(String(i)===c.format?'selected':'')+'>'+esc(f[0])+'</option>').join('')+'</select></label></div>'+
 '<button class="btn">✨ Benzer fikirler üret</button></form>'+
 (config?.route===id&&results.length?'<h2>Üretilen fikirler</h2><div class="grid">'+results.map(x=>'<article class="card"><span class="chip">'+esc(x.type)+' · '+esc(x.level)+'</span><h3>'+esc(x.title)+'</h3><p>'+esc(x.prompt)+'</p><ol>'+x.steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol>'+
 '<button class="btn sm alt" data-gen-save="'+esc(x.id)+'">'+(isSaved(x.id)?'★ Kaydedildi':'☆ Kaydet')+'</button></article>').join('')+'</div>':'');
 }
 function route(){const h=location.hash.slice(1);if(!h.startsWith('esl-generator'))return false;
 let id='';try{id=decodeURIComponent(h.split('/')[1]||'');}catch{}app.innerHTML=render(id);
 document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t==='studio'));window.scrollTo(0,0);return true;}
 document.addEventListener('submit',e=>{if(e.target.id!=='gen-form')return;e.preventDefault();
 const d=new FormData(e.target),source=find(d.get('source'))||baseIdeas[0],custom=String(d.get('custom')||'').trim().slice(0,160),context=String(d.get('context')||'').trim().slice(0,80),level=String(d.get('level')),format=String(d.get('format'));
 const base=custom?{...source,id:'custom-'+hash(custom),title:custom,prompt:custom,steps:[]}:source;
 const fs=engine.formats[base.type]||engine.formats.Challenge,cs=engine.contexts[base.type]||engine.contexts.Challenge;
 const indices=format==='auto'?fs.map((_,i)=>i).sort(()=>Math.random()-.5).slice(0,3):[Number(format)];
 const routeId=decodeURIComponent(location.hash.slice(1).split('/')[1]||'');
 config={route:routeId,source:String(source.id),custom,context,level,format};
 results=indices.map(i=>engine.generate(base,i,context||cs[Math.floor(Math.random()*cs.length)],level));
 refresh();
 });
 document.addEventListener('change',e=>{if(e.target.id!=='gen-source')return;
 const f=e.target.form,d=new FormData(f),source=find(d.get('source'));if(!source)return;
 const routeId=decodeURIComponent(location.hash.slice(1).split('/')[1]||'');config={route:routeId,source:String(source.id),custom:String(d.get('custom')||''),context:String(d.get('context')||''),level:String(d.get('level')),format:'auto'};results=[];refresh();
 });
 document.addEventListener('click',e=>{const b=e.target.closest('[data-gen-save]');if(!b)return;
 const id=b.dataset.genSave,x=find(id);if(!x)return;
 if(isSaved(id))saved=saved.filter(s=>String(s.id)!==String(id));else saved.unshift(x);save();refresh();
 });
 return {route,controls,isSaved,saved:()=>saved};
}
return {create};
});
