(function(root){
'use strict';
const clean=s=>String(s||'').replace(/\s+/g,' ').trim();
const norm=s=>clean(s).toLocaleLowerCase().replace(/[.!?]+$/,'');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function scopes(text,selected){
 text=String(text||'').trim();selected=clean(selected)||clean(text.split(/\s+/)[0]);
 const paragraph=text.split(/\n+/).find(p=>p.includes(selected))||text;
 const sentences=paragraph.match(/[^.!?]+[.!?]+(?:["”’']|$)?|[^.!?]+$/g)||[paragraph];
 return {word:selected,sentence:clean(sentences.find(x=>x.includes(selected))||selected),paragraph:clean(paragraph).slice(0,2000)};
}
const translationCache=new Map();
function googleTranslateUrl(text,from,to){
 const q=new URLSearchParams({sl:['en','it','tr'].includes(from)?from:'auto',tl:['en','it','tr'].includes(to)?to:'tr',text:String(text).slice(0,2000),op:'translate'});
 return 'https://translate.google.com/?'+q.toString();
}
function withTimeout(p,ms){let timer;return Promise.race([p,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Çeviri zaman aşımına uğradı. Tekrar deneyin veya Google Translate’i açın.')),ms);})]).finally(()=>clearTimeout(timer));}
async function translateOnDevice(text,from,to){
 text=clean(text).slice(0,2000);
 if(!text||!['en','it','tr'].includes(from)||!['en','it','tr'].includes(to)||from===to)throw Error('Metni ve farklı dilleri seçin.');
 const key=JSON.stringify([text,from,to]);
 if(translationCache.has(key))return translationCache.get(key);
 if(!root.Translator)throw Error('Bu tarayıcıda cihazda çeviri desteklenmiyor. Google Translate’i açabilirsiniz.');
 const options={sourceLanguage:from,targetLanguage:to};
 const availability=await withTimeout(root.Translator.availability(options),15000);
 if(availability==='unavailable')throw Error('Bu dil çifti cihazınızda desteklenmiyor. Google Translate’i açabilirsiniz.');
 let translator;
 try{
  translator=await withTimeout(root.Translator.create(options),120000);
  const parts=[];let rest=text;
  while(rest){let n=Math.min(400,rest.length);if(n<rest.length){const p=rest.lastIndexOf(' ',n);if(p>200)n=p;}
   parts.push(await withTimeout(translator.translate(rest.slice(0,n)),30000));rest=rest.slice(n).trim();}
  const result=parts.join(' ');
  if(translationCache.size>=200)translationCache.delete(translationCache.keys().next().value);
  translationCache.set(key,result);return result;
 }finally{translator?.destroy?.();}
}
function install({store,lookup,language='en',glosses=[]}){
 const dict=new Map();
 for(const g of glosses)for(const from of ['en','it'])if(g[from]&&g.tr){dict.set(from+'|'+norm(g[from])+'|tr',g.tr);dict.set('tr|'+norm(g.tr)+'|'+from,g[from]);}
 const local=(text,a,b)=>dict.get(a+'|'+norm(text)+'|'+b)||lookup?.(text,a,b)||'';
 const uid=()=>root.CLOUD?.userId?.()||'guest',key=()=> 'word-notebook:'+uid();
 const initial=()=>[{name:'Kelime defterim',items:[]}];
 const valid=x=>Array.isArray(x)&&x.length?x.slice(0,20).map(l=>({name:clean(l.name).slice(0,40)||'Liste',items:Array.isArray(l.items)?l.items.slice(0,200).filter(i=>i&&typeof i.text==='string').map(i=>({text:i.text.slice(0,2000),translation:String(i.translation||'').slice(0,2000),from:['en','it','tr'].includes(i.from)?i.from:'en',to:['en','it','tr'].includes(i.to)?i.to:'tr'})):[]})):initial();
 let lists=valid(store.get(key(),initial())),owner=uid(),idx=0,dialog,context,scope,current='',from=language,to='tr',meaning='',view='translate';
 const save=()=>store.set('word-notebook:'+owner,lists);
 document.addEventListener('spk-auth-changed',()=>{owner=uid();lists=valid(store.get(key(),initial()));idx=0;if(dialog?.open)dialog.close();});
 function detect(s){if(/[çğıöşüİ]/i.test(s))return 'tr';if(/\b(il|gli|della|sono|perché|non|una|è|anche|delle)\b/i.test(s))return 'it';return language;}
 function ensure(){
  if(dialog)return;
  dialog=document.createElement('dialog');dialog.className='word-dialog';dialog.setAttribute('aria-label','Anlam ve kelime defteri');document.body.appendChild(dialog);
  dialog.onclick=e=>{const b=e.target.closest('[data-w-action]');if(b)act(b.dataset.wAction,b.dataset);};
  dialog.onchange=e=>{if(e.target.matches('[data-w-list]')){idx=+e.target.value;if(view==='notebook')render();}updateGoogle();};
  dialog.oninput=()=>updateGoogle();
 }
 function show(v){ensure();view=v;render();if(!dialog.open)dialog.showModal();}
 function select(text,selected){context=scopes(text,selected);scope='word';current=context.word;from=detect(current);to=from==='tr'?language:'tr';meaning=local(current,from,to);show('translate');}
 function render(){
  const opts=v=>[['en','English'],['it','Italiano'],['tr','Türkçe']].map(([k,l])=>'<option value="'+k+'" '+(v===k?'selected':'')+'>'+l+'</option>').join('');
  const list='<label>Liste <select data-w-list>'+lists.map((l,i)=>'<option value="'+i+'" '+(idx===i?'selected':'')+'>'+esc(l.name)+'</option>').join('')+'</select></label>';
  const button=(a,l,extra='')=>'<button type="button" class="btn sm alt" data-w-action="'+a+'" '+extra+'>'+l+'</button>';
  let body;
  if(view==='translate')body='<div class="row">'+[['word','Kelime'],['sentence','Cümle'],['paragraph','Paragraf']].map(([k,l])=>button('scope',l,'data-scope="'+k+'"')).join('')+'</div>'+
   '<label>Metin<textarea data-w-text maxlength="2000" rows="4">'+esc(current)+'</textarea></label><div class="row"><label>Kaynak <select data-w-from>'+opts(from)+'</select></label><label>Hedef <select data-w-to>'+opts(to)+'</select></label></div>'+
   '<label>Çeviri sağlayıcısı <select data-translation-provider>'+SPKTRANSLATION.options()+'</select></label>'+button('translate','Anlamına bak')+' <a class="btn sm alt" data-w-google target="_blank" rel="noopener noreferrer" hidden></a><p class="muted">Önce yerel sözlük kullanılır. Destekleyen tarayıcılar dil paketi indirip çeviriyi cihazda yapabilir.</p>'+
   '<label>Anlam<textarea data-w-meaning rows="3" maxlength="2000">'+esc(meaning)+'</textarea></label>'+list+button('save','Listeye ekle');
  else body=list+'<label>Yeni liste adı <input data-w-new maxlength="40"></label>'+button('new','Liste oluştur')+
   '<div>'+lists[idx].items.map((i,n)=>'<div class="qcard"><b>'+esc(i.text)+'</b><p>'+esc(i.translation||'Anlam eklenmedi')+'</p>'+button('remove','Sil','data-index="'+n+'"')+'</div>').join('')+'</div>';
  dialog.innerHTML='<div class="row"><h2>Anlam ve kelime defteri</h2>'+button('close','Kapat')+'</div>'+button('notebook','Listelerim')+body+'<p data-w-status role="status"></p>';
  updateGoogle();
 }
 function updateGoogle(){const link=dialog?.querySelector('[data-w-google]');if(!link)return;
  const text=dialog.querySelector('[data-w-text]')?.value||'',a=dialog.querySelector('[data-w-from]')?.value||from,b=dialog.querySelector('[data-w-to]')?.value||to;
  SPKTRANSLATION.updateLink(link,text,a,b);
 }
 document.addEventListener('spk-translation-provider',()=>{if(dialog?.open)updateGoogle();});
 const status=t=>{const s=dialog.querySelector('[data-w-status]');if(s)s.textContent=t;};
 function capture(){current=dialog.querySelector('[data-w-text]')?.value.trim()||'';meaning=dialog.querySelector('[data-w-meaning]')?.value.trim()||'';from=dialog.querySelector('[data-w-from]')?.value||from;to=dialog.querySelector('[data-w-to]')?.value||to;}
 async function act(a,d){
  if(a==='close'){dialog.close();return;}
  if(a==='notebook'){show('notebook');return;}
  if(a==='scope'){capture();scope=d.scope;current=context?.[scope]||current;meaning=local(current,from,to);render();return;}
  if(a==='new'){const n=clean(dialog.querySelector('[data-w-new]').value);if(!n)return status('Liste adı gerekli.');if(lists.length>=20)return status('En fazla 20 liste.');lists.push({name:n,items:[]});idx=lists.length-1;save();render();return;}
  if(a==='remove'){lists[idx].items.splice(+d.index,1);save();render();return;}
  if(a==='save'){capture();if(!current)return status('Metin gerekli.');const items=lists[idx].items;
   if(items.some(i=>norm(i.text)===norm(current)&&i.from===from))return status('Bu metin zaten listede.');
   if(items.length>=200)return status('Liste dolu.');items.push({text:current,translation:meaning,from,to});save();status('Bu cihazdaki listeye eklendi.');return;}
  if(a==='translate'){capture();if(!current)return;if(from===to)return status('Farklı diller seçin.');
   const l=SPKTRANSLATION.get()==='local'?local(current,from,to):'';if(l){dialog.querySelector('[data-w-meaning]').value=l;meaning=l;status('Yerel sözlükten bulundu.');return;}
   const btn=dialog.querySelector('[data-w-action=translate]');btn.disabled=true;status('Cihazda çeviriliyor…');
   const t=current,f=from,g=to;
   try{const r=await SPKTRANSLATION.run(t,f,g,local,()=>translateOnDevice(t,f,g));if(view==='translate'&&dialog.open&&dialog.querySelector('[data-w-text]')?.value.trim()===t&&dialog.querySelector('[data-w-from]')?.value===f&&dialog.querySelector('[data-w-to]')?.value===g){meaning=r;dialog.querySelector('[data-w-meaning]').value=r;status('Çeviri hazır.');}}
   catch(e){status(e.message||'Çeviri kullanılamıyor.');}finally{btn.disabled=false;}
  }
 }
 const tools=document.createElement('div');tools.className='word-tools';tools.innerHTML='<button type="button" data-word-open>Kelime defterim</button><button type="button" data-word-selection hidden>Seçimi çevir</button>';document.body.appendChild(tools);
 const pick=tools.querySelector('[data-word-selection]');let selected='';
 tools.querySelector('[data-word-open]').onclick=()=>{idx=Math.min(idx,lists.length-1);show('notebook');};
 pick.onpointerdown=e=>e.preventDefault();pick.onclick=()=>{if(selected)select(selected,selected);};
 document.addEventListener('selectionchange',()=>{
  const s=root.getSelection(),n=s?.anchorNode,el=n?.nodeType===1?n:n?.parentElement;
  selected=el?.closest('#app')&&!el.closest('input,textarea,select,[contenteditable]')?clean(s.toString()).slice(0,2000):'';pick.hidden=!selected;
 });
 document.addEventListener('click',e=>{
  const el=e.target;if(!el.closest('#app')||el.closest('button,a,input,textarea,select,label,summary,[role=button]')||root.getSelection()?.toString())return;
  const block=el.closest('.psg,p,li,.qtext,h1,h2,h3,.dline');if(!block)return;
  const r=document.caretRangeFromPoint?.(e.clientX,e.clientY);if(!r||r.startContainer.nodeType!==3||!block.contains(r.startContainer))return;
  const t=r.startContainer.textContent,k=r.startOffset;
  const hit=[...t.matchAll(/[\p{L}\p{M}]+(?:['’][\p{L}\p{M}]+)*/gu)].find(m=>k>=m.index&&k<=m.index+m[0].length);
  if(hit)select(block.textContent,hit[0]);
 });
}
const api={scopes,translateOnDevice,googleTranslateUrl,install};if(typeof module==='object'&&module.exports)module.exports=api;root.SPKWORDTOOLS=api;
})(typeof window!=='undefined'?window:globalThis);