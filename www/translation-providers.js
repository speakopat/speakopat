(function(root,factory){const api=factory(root);if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKTRANSLATION=api;})(typeof window!=='undefined'?window:null,function(root){
'use strict';
const providers=['local','google','deepl'],labels={local:'Yerel sözlük / cihazda',google:'Google Translate',deepl:'DeepL'};
let selected='local';try{const v=root?.localStorage.getItem('spk-translation-provider');if(providers.includes(v))selected=v;}catch{}
function get(){return selected;}
function set(v){if(!providers.includes(v))return;selected=v;try{root?.localStorage.setItem('spk-translation-provider',v);}catch{}}
function options(){return providers.map(p=>'<option value="'+p+'" '+(p===selected?'selected':'')+'>'+labels[p]+'</option>').join('');}
function webUrl(provider,text,from,to){
 if(!['en','it','tr'].includes(from)||!['en','it','tr'].includes(to))return '';
 if(provider==='google'){const u=new URL('https://translate.google.com/');u.search=new URLSearchParams({sl:from,tl:to,text:String(text||'').slice(0,2000),op:'translate'});return u.href;}
 if(provider==='deepl')return 'https://www.deepl.com/translator#'+from+'/'+to+'/'+encodeURIComponent(String(text||'').slice(0,2000));
 return '';
}
function updateLink(a,text,from,to){if(!a)return;const url=webUrl(selected,text,from,to);a.hidden=!url;if(url){a.href=url;a.textContent=labels[selected]+' sitesinde aç ↗';}else a.removeAttribute('href');}
async function run(text,from,to,localLookup=()=>'',device=()=>root.SPKWORDTOOLS.translateOnDevice(text,from,to)){
 text=String(text||'').trim();if(!text||text.length>2000||!['en','it','tr'].includes(from)||!['en','it','tr'].includes(to)||from===to)throw Error('Metni ve farklı dilleri seçin.');
 if(selected==='local'){const local=localLookup(text,from,to);return local||await device();}
 const endpoint=root?.SPKTRANSLATIONCONFIG?.endpoint;
 if(!endpoint)throw Error('Bu sağlayıcı için site içi API henüz bağlanmadı. Aşağıdaki bağlantıdan çeviri sitesini açabilirsiniz.');
 const token=await root.CLOUD?.getIdToken?.();if(!token)throw Error('Site içi bulut çevirisi için hesabınızla giriş yapın.');
 const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({provider:selected,text,from,to}),signal:AbortSignal.timeout(25000)});
 if(!response.ok)throw Error(response.status===429?'Çeviri kullanım sınırına ulaşıldı.': 'Çeviri hizmeti kullanılamıyor ('+response.status+').');
 const data=await response.json();if(typeof data.translation!=='string'||!data.translation.trim())throw Error('Çeviri yanıtı boş.');return data.translation;
}
if(root?.document)root.document.addEventListener('change',e=>{if(!e.target.matches('[data-translation-provider]'))return;set(e.target.value);root.document.querySelectorAll('[data-translation-provider]').forEach(x=>x.value=selected);root.document.dispatchEvent(new Event('spk-translation-provider'));});
return {get,set,options,webUrl,updateLink,run,providers};
});