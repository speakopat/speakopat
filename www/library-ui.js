(function(){
'use strict';
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').toLowerCase().replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
let mode='en-tr',query='',seq=0,secret='',timer;
const cache=new Map();
function dictionary(){return '<div class="j-wrap dictionary-page"><h1>Dictionary</h1><div class="dictionary-fields"><label>Dil çifti <select id="lex-mode">'+SPKLIB.modes.map(([k,v])=>'<option value="'+k+'" '+(mode===k?'selected':'')+'>'+E(v)+'</option>').join('')+'</select></label><label>Kelime veya ifade <input id="lex-query" autocomplete="off" value="'+E(query)+'" placeholder="Kelime yazın"></label></div><div id="lex-results" role="status"></div>'+
 '<section class="qcard dictionary-translate"><h2>Çeviri</h2><label>Metin <textarea id="lex-text" maxlength="2000" rows="3">'+E(query)+'</textarea></label>'+
 '<label>Çeviri sağlayıcısı <select data-translation-provider>'+SPKTRANSLATION.options()+'</select></label>'+
 '<div class="row"><button class="btn" data-lex-translate>Çevir</button><a class="btn alt" data-lex-web target="_blank" rel="noopener noreferrer" hidden></a></div><p id="lex-trans-result" role="status"></p></section>'+
 '<p>İngilizce–Türkçe kayıtlarında yerel sözlük ve FreeDict kullanılır. İngilizce tanımlar WordNet, İtalyanca karşılıklar MultiWordNet verilerini kullanır. Eşleştirmeleri bağlam içinde kontrol edin. <a href="dictionary-licenses/WordNet-LICENSE.txt">WordNet lisansı</a> · <a href="dictionary-licenses/MultiWordNet-LICENSE.txt">MultiWordNet CC BY 3.0</a> · <a href="dictionary-licenses/FreeDict-GPL-2.0.txt">FreeDict GPL</a> · <a href="dictionary-licenses/FreeDict-eng-tur.tei.gz">FreeDict kaynak verisi</a>.</p></div>';}
async function load(name){
 const cut=name.lastIndexOf('-'),m=name.slice(0,cut),first=name.slice(cut+1),prefix=m==='tr-en'?'tr':m;
 if(!cache.has(name))cache.set(name,(async()=>{
  const shards=await Promise.all([...new Set(m==='en-tr'?[first]:[first,'_'])].map(async c=>{
   const r=await fetch('dictionary-data/'+prefix+'-'+c+'.json');
   if(r.status===404)return {};if(!r.ok)throw Error('Dictionary unavailable');return r.json();
  }));
  const out=Object.create(null);
  for(const shard of shards)for(const [word,value] of Object.entries(shard)){
   const k=norm(word);if(!k)continue;
   const rows=m==='en-tr'?value.map(v=>({...v,word})):m==='tr-en'?[{word:value.word||word,translation:value.meaning,pos:value.pos}]:value.map(v=>({...v,word}));
   (out[k]||=[]).push(...rows);
  }
  return out;
 })().catch(e=>{cache.delete(name);throw e;}));
 return cache.get(name);
}
function stems(k){const out=[k];if(mode.startsWith('en-')){const irregular={went:'go',gone:'go',ran:'run',running:'run',bought:'buy',brought:'bring',thought:'think',taught:'teach',ate:'eat',eaten:'eat',saw:'see',seen:'see',took:'take',taken:'take',wrote:'write',written:'write',spoke:'speak',spoken:'speak',children:'child',men:'man',women:'woman',mice:'mouse',better:'good',best:'good',was:'be',were:'be',is:'be',are:'be',did:'do',done:'do',had:'have',has:'have'};if(irregular[k])out.push(irregular[k]);if(k.endsWith('ies'))out.push(k.slice(0,-3)+'y');if(k.endsWith('s'))out.push(k.slice(0,-1));for(const suf of ['ing','ed'])if(k.endsWith(suf)){const b=k.slice(0,-suf.length);out.push(b,b+'e');if(b.length>1&&b.at(-1)===b.at(-2))out.push(b.slice(0,-1));}}return out;}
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
function updateWeb(){const a=document.querySelector('[data-lex-web]'),t=document.getElementById('lex-text');if(a&&t)SPKTRANSLATION.updateLink(a,t.value,...mode.split('-'));}
async function translate(btn){const out=document.getElementById('lex-trans-result'),text=document.getElementById('lex-text').value.trim(),[source,target]=mode.split('-');
 if(!text||source===target){out.textContent='Metni ve farklı dilleri seçin.';return;}
 btn.disabled=true;out.textContent='Çeviri hazırlanıyor…';updateWeb();
 try{out.textContent=await SPKTRANSLATION.run(text,source,target,()=>'',()=>SPKWORDTOOLS.translateOnDevice(text,source,target));}
 catch(e){out.textContent=e.message||'Çeviri kullanılamıyor.';}finally{btn.disabled=false;}
}
document.addEventListener('spk-translation-provider',updateWeb);
document.addEventListener('input',e=>{if(e.target.id==='lex-text')updateWeb();if(e.target.id==='lex-query'){query=e.target.value;seq++;clearTimeout(timer);timer=setTimeout(results,180);}});
document.addEventListener('change',e=>{if(e.target.id==='lex-mode'){mode=e.target.value;results();updateWeb();}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-lex-word],[data-lex-translate]');if(!b)return;if(b.hasAttribute('data-lex-translate')){translate(b);return;}query=b.dataset.lexWord;document.getElementById('lex-query').value=query;results();});
function literature(){return SPKLITCAT.home();}
function entry(){return literature();}
window.SPKLIBUI={dictionary,results,literature,entry};
})();