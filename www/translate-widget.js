(function(root,factory){const a=factory();if(typeof module==='object'&&module.exports)module.exports=a;if(root)root.SPKTRANSLATE=a;})(typeof window!=='undefined'?window:null,function(){
'use strict';
function create({phrases,vocab=[],language='en',esc}){
 const normalize=s=>String(s).trim().toLowerCase().replace(/[.!?]+$/,'').replace(/[’‘]/g,"'");
 const pairs=[];for(const p of phrases)for(const from of ['en','it','tr'])for(const to of ['en','it','tr'])if(from!==to)pairs.push([from,to,p[from],p[to]]);
 for(const l of vocab)for(const s of l.sets||[])for(const w of s.w||[]){if(w[0]&&w[1]){const a=String(w[0]).replace(/\s*\(v\)$/,'');pairs.push([language,'tr',a,w[1]],['tr',language,w[1],a]);}}
 function lookup(text,from,to){return pairs.find(p=>p[0]===from&&p[1]===to&&normalize(p[2])===normalize(text))?.[3]||'';}
 function widget(text='',from=''){return '<div class="spk-trans" data-text="'+esc(text)+'" data-lang="'+esc(from)+'"><button type="button" class="btn sm alt" data-trans-open>🌐 Translate · Çevir</button><div data-trans-panel hidden></div></div>';}
 function options(from){return ['en','it','tr'].filter(x=>x!==from).map(x=>'<option value="'+x+'">'+labels[x]+'</option>').join('');}
 const labels={en:'English',it:'Italiano',tr:'Türkçe'};
 function detect(text){const n=normalize(text);if(pairs.some(p=>p[0]==='tr'&&normalize(p[2])===n))return 'tr';if(language==='it'||/\b(cosa|sono|dov|grazie|per favore|come|quanto|posso|vorrei|non|una|il|la)\b/i.test(text))return 'it';return 'en';}
 function open(el){const panel=el.querySelector('[data-trans-panel]');if(!panel.hidden){panel.hidden=true;return;}
 const card=el.closest('.qcard')||el.closest('.quiz')||el.parentElement;
 const question=card.querySelector('.qtext')?.textContent||el.dataset.text||'';
 const choices=[...card.querySelectorAll('.opt')].map(b=>b.textContent);
 const words=[...new Set((question+' '+choices.join(' ')).match(/[\p{L}]+(?:['’][\p{L}]+)*/gu)||[])].slice(0,45);
 const from=el.dataset.lang||detect(question);
 panel.innerHTML='<div class="qcard sec"><label>Metin <textarea data-trans-text rows="2">'+esc(question)+'</textarea></label>'+
 '<label>Kelime veya seçenek <select data-trans-pick><option value="">Soru cümlesi</option>'+[...choices,...words].map(w=>'<option value="'+esc(w)+'">'+esc(w)+'</option>').join('')+'</select></label>'+
 '<div class="row"><label>Kaynak <select data-trans-from>'+Object.keys(labels).map(k=>'<option value="'+k+'" '+(k===from?'selected':'')+'>'+labels[k]+'</option>').join('')+'</select></label>'+
 '<label>Hedef <select data-trans-to>'+options(from)+'</select></label><button type="button" class="btn sm" data-trans-go>Çevir</button></div>'+
 '<p class="muted">Sözlükte bulunmazsa Çevir düğmesi metni MyMemory hizmetine gönderir.</p><p data-trans-result role="status"></p><a data-trans-external target="_blank" rel="noopener noreferrer" hidden>Google Translate ile aç</a></div>';
 panel.hidden=false;
 }
 async function translate(panel){const text=panel.querySelector('[data-trans-text]').value.trim(),from=panel.querySelector('[data-trans-from]').value,to=panel.querySelector('[data-trans-to]').value,out=panel.querySelector('[data-trans-result]'),external=panel.querySelector('[data-trans-external]');
 if(!text)return;external.href='https://translate.google.com/?sl='+from+'&tl='+to+'&text='+encodeURIComponent(text)+'&op=translate';external.hidden=false;
 const local=lookup(text,from,to);if(local){out.textContent=local;return;}
 if(text.length>500){out.textContent='En fazla 500 karakter çevrilebilir.';return;}
 out.textContent='Çevriliyor…';const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),9000);
 try{const r=await fetch('https://api.mymemory.translated.net/get?q='+encodeURIComponent(text)+'&langpair='+from+'%7C'+to,{signal:controller.signal});if(!r.ok)throw Error();const data=await r.json();if(Number(data.responseStatus)!==200||!data.responseData?.translatedText)throw Error();out.textContent=data.responseData.translatedText;}
 catch(e){out.textContent='Çeviri hizmetine ulaşılamadı. Bağlantıdan açabilirsiniz.';}finally{clearTimeout(timer);}
 }
 document.addEventListener('click',e=>{const b=e.target.closest('[data-trans-open],[data-trans-go]');if(!b)return;const el=b.closest('.spk-trans');if(!el)return;if(b.hasAttribute('data-trans-open'))open(el);else translate(el.querySelector('[data-trans-panel]'));});
 document.addEventListener('change',e=>{const t=e.target,p=t.closest('[data-trans-panel]');if(!p)return;if(t.hasAttribute('data-trans-pick')&&t.value)p.querySelector('[data-trans-text]').value=t.value;
 if(t.hasAttribute('data-trans-from'))p.querySelector('[data-trans-to]').innerHTML=options(t.value);});
 return {widget,lookup};
}
return {create};
});
