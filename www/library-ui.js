(function(){
'use strict';
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').toLowerCase().replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
let mode='en-tr',query='',seq=0,secret='',timer;
const cache=new Map();
function dictionary(){return '<div class="j-wrap"><h1>Dictionary</h1><label>Dil çifti <select id="lex-mode">'+SPKLIB.modes.map(([k,v])=>'<option value="'+k+'" '+(mode===k?'selected':'')+'>'+E(v)+'</option>').join('')+'</select></label><label>Kelime veya ifade <input id="lex-query" autocomplete="off" value="'+E(query)+'"></label><div id="lex-results" role="status"></div>'+
 '<section class="qcard"><h2>Çeviri</h2><p>Metni bu sayfada çevirebilirsin.</p><label>Metin <textarea id="lex-text" maxlength="2000" rows="3">'+E(query)+'</textarea></label>'+
 '<label>Yöntem <select id="lex-provider"><option value="device">Cihazda çeviri</option><option value="google">Google Cloud Translation</option></select></label>'+
 '<details><summary>Google Cloud bağlantısı</summary><p>Google Cloud Translation API etkin bir anahtar gerekir. Kullanım ücretli olabilir. Anahtarı yalnızca bu oturumda bellekte tutarız. Alan adı ve API kısıtlaması kullanın.</p><label>API anahtarı <input id="lex-key" type="password" autocomplete="off"></label></details>'+
 '<button class="btn" data-lex-translate>Çevir</button><p id="lex-trans-result" role="status"></p></section>'+
 '<p>İngilizce tanımlar WordNet, İtalyanca karşılıklar MultiWordNet verilerini kullanır. Eşleştirmeleri bağlam içinde kontrol edin. <a href="dictionary-licenses/WordNet-LICENSE.txt">WordNet lisansı</a> · <a href="dictionary-licenses/MultiWordNet-LICENSE.txt">MultiWordNet CC BY 3.0</a>.</p></div>';}
async function load(name){
 const cut=name.lastIndexOf('-'),m=name.slice(0,cut),first=name.slice(cut+1),prefix=m==='en-tr'?'en':m==='tr-en'?'tr':m;
 if(!cache.has(name))cache.set(name,(async()=>{
  const shards=await Promise.all([...new Set([first,'_'])].map(async c=>{
   const r=await fetch('dictionary-data/'+prefix+'-'+c+'.json');
   if(r.status===404)return {};if(!r.ok)throw Error('Dictionary unavailable');return r.json();
  }));
  const out=Object.create(null);
  for(const shard of shards)for(const [word,value] of Object.entries(shard)){
   const k=norm(word);if(!k)continue;
   const rows=m==='en-tr'?[{word,translation:value.join(', ')}]:m==='tr-en'?[{word:value.word||word,translation:value.meaning,pos:value.pos}]:value.map(v=>({...v,word}));
   (out[k]||=[]).push(...rows);
  }
  return out;
 })().catch(e=>{cache.delete(name);throw e;}));
 return cache.get(name);
}
function stems(k){const out=[k];if(mode.startsWith('en-')){if(k.endsWith('ies'))out.push(k.slice(0,-3)+'y');if(k.endsWith('s'))out.push(k.slice(0,-1));for(const suf of ['ing','ed'])if(k.endsWith(suf)){const b=k.slice(0,-suf.length);out.push(b,b+'e');if(b.length>1&&b.at(-1)===b.at(-2))out.push(b.slice(0,-1));}}return out;}
async function results(){const el=document.getElementById('lex-results');if(!el)return;const n=++seq,q=query.trim(),k=norm(q),m=mode;if(!k){el.textContent='Kelime yazın.';return;}
 const first=/^[a-z]/.test(k)?k[0]:'_';
 try{const d=await load(m+'-'+first);if(n!==seq||!el.isConnected)return;
  const found=stems(k).find(w=>d[w]),rows=found?[...d[found]]:[],near=Object.keys(d).filter(w=>w.startsWith(k)&&w!==found).slice(0,12);
  const ix={en:0,tr:1,it:2},[from,to]=m.split('-');
  for(const entry of SPKLIB.lex){if(norm(entry[ix[from]])!==k)continue;
   const translation=from===to?entry[3]:entry[ix[to]];
   if(!rows.some(r=>norm(r.translation)===norm(translation)))rows.push({word:entry[ix[from]],translation,source:'Course vocabulary'});
  }
  const tureng='https://tureng.com/tr/'+(m==='tr-en'?'turkce-ingilizce':'ingilizce-turkce')+'/'+encodeURIComponent(q);
  el.innerHTML=(rows.length?rows.map(r=>'<div class="qcard"><b>'+E(r.word)+'</b><p>'+E(r.translation)+'</p><small>'+E([r.pos,r.sense,r.source].filter(Boolean).join(' · '))+'</small></div>').join(''):'<p>Eşleşme bulunamadı. Yakın bir sözcük deneyin veya aşağıdan çeviri yapın.</p>')+
  (near.length?'<p>Yakın maddeler</p>'+near.map(w=>'<button class="btn sm alt" data-lex-word="'+E(w)+'">'+E(w)+'</button>').join(' '):'')+
  (['en-tr','tr-en'].includes(m)?'<p><a href="'+E(tureng)+'" target="_blank" rel="noopener noreferrer">Tureng’de aç ↗</a></p>':'');
 }catch(e){if(n===seq&&el.isConnected)el.textContent='Sözlük dizini yüklenemedi. Bağlantıyı kontrol edip tekrar deneyin.';}
}
async function translate(btn){const out=document.getElementById('lex-trans-result'),text=document.getElementById('lex-text').value.trim(),[source,target]=mode.split('-');
 if(!text){out.textContent='Önce metin yazın.';return;}if(source===target){out.textContent='Aynı dil çifti için sözlük tanımlarını kullanın.';return;}
 btn.disabled=true;out.textContent='Çevriliyor…';
 try{let result;if(document.getElementById('lex-provider').value==='google'){
  secret=document.getElementById('lex-key').value.trim()||secret;if(!secret)throw Error('Google Cloud API anahtarını bağlantı bölümüne girin.');
  const r=await fetch('https://translation.googleapis.com/language/translate/v2',{method:'POST',headers:{'Content-Type':'application/json','X-Goog-Api-Key':secret},body:JSON.stringify({q:text,source,target,format:'text'})});
  if(!r.ok)throw Error('Google Cloud bağlantısı başarısız ('+r.status+'). Anahtar ve faturalandırmayı kontrol edin.');
  const j=await r.json();result=j.data.translations[0].translatedText;
  const area=document.createElement('textarea');area.innerHTML=result;result=area.value;
 }else{if(!window.SPKWORDTOOLS)throw Error('Cihazda çeviri kullanılamıyor.');result=await SPKWORDTOOLS.translateOnDevice(text,source,target);}
 out.textContent=result;
 }catch(e){out.textContent=e.message||'Çeviri kullanılamıyor.';}finally{btn.disabled=false;}
}
document.addEventListener('input',e=>{if(e.target.id==='lex-query'){query=e.target.value;seq++;clearTimeout(timer);timer=setTimeout(results,180);}});
document.addEventListener('change',e=>{if(e.target.id==='lex-mode'){mode=e.target.value;results();}if(e.target.id==='lex-provider'&&e.target.value==='google'){const d=document.getElementById('lex-key')?.closest('details');if(d)d.open=true;}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-lex-word],[data-lex-translate]');if(!b)return;if(b.hasAttribute('data-lex-translate')){translate(b);return;}query=b.dataset.lexWord;document.getElementById('lex-query').value=query;results();});
function literature(){return SPKLITCAT.home();}
function entry(){return literature();}
window.SPKLIBUI={dictionary,results,literature,entry};
})();