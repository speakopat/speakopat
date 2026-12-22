(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKSPEECH=api;})(typeof window!=='undefined'?window:null,function(){
'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const words=s=>String(s||'').toLocaleLowerCase().normalize('NFC').match(/[\p{L}]+(?:['’][\p{L}]+)*/gu)?.map(x=>x.replaceAll('’',"'"))||[];
const rating=p=>Math.max(1,Math.min(5,Math.round(p/20)));
function align(a,b){
 const d=Array.from({length:a.length+1},(_,i)=>Array(b.length+1).fill(0));for(let i=0;i<=a.length;i++)d[i][0]=i;for(let j=0;j<=b.length;j++)d[0][j]=j;
 for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
 let i=a.length,j=b.length,out=[];
 while(i||j){if(i&&j&&d[i][j]===d[i-1][j-1]+(a[i-1]===b[j-1]?0:1)){out.push([a[--i],b[--j]]);}
 else if(i&&d[i][j]===d[i-1][j]+1)out.push([a[--i],null]);else out.push([null,b[--j]]);}
 return out.reverse();
}
function differences(target,heard,lookup){
 return align(words(target),words(heard)).filter(([a,b])=>a&&a!==b).slice(0,4).map(([a,b])=>{
  const ipa=lookup(a),other=b?lookup(b):'',pa=ipa?ipa.split(' '):[],pb=other?other.split(' '):[];
  const contrasts=other?align(pa,pb).filter(([x,y])=>x!==y):[];
  const near=other&&contrasts.length>0&&contrasts.length<=Math.max(1,Math.floor(pa.length/2));
  return {word:a,heard:b,ipa,contrast:near?contrasts[0]:null};
 });
}
const ipaTokens=s=>String(s).replace(/[\/ˈˌ.]/g,'').match(/tʃ|dʒ|aɪ|aʊ|eɪ|oʊ|əʊ|ɔɪ|ɪə|eə|ʊə|[\p{L}əɚɝɡʃʒθðŋæʌɑɔɛɪʊɹʎɲʔ]+?/gu)||[];
function italianApprox(w){
 const x=w.toLowerCase();if(!/^[a-zàèéìòóù]+$/.test(x))return '';
 const out=[];let i=0;
 while(i<x.length){
  const rest=x.slice(i),c=x[i],next=x[i+1]||'';
  const rules=[[/^gli(?=[aeouàèéòóù])/,'ʎ'],[/^gn/,'ɲ'],[/^sc(?=[eièéì])/,'ʃ'],[/^ch/,'k'],[/^gh/,'ɡ'],[/^qu/,'k w'],[/^ci(?=[aeouàèéòóù])/,'tʃ'],[/^gi(?=[aeouàèéòóù])/,'dʒ']];
  const rule=rules.find(([r])=>r.test(rest));
  if(rule){const m=rest.match(rule[0])[0];out.push(...rule[1].split(' '));i+=m.length;continue;}
  const map={c:/[eièéì]/.test(next)?'tʃ':'k',g:/[eièéì]/.test(next)?'dʒ':'ɡ',a:'a',à:'a',e:'e',é:'e',è:'ɛ',i:'i',ì:'i',o:'o',ó:'o',ò:'ɔ',u:'u',ù:'u',b:'b',d:'d',f:'f',h:'',l:'l',m:'m',n:'n',p:'p',q:'k',r:'r',s:'s',t:'t',v:'v',z:'ts'};
  if(map[c])out.push(map[c]);i++;
 }
 return out.join(' ');
}
let dictionaryPromise;
async function dictionary(lang,local=[]){
 const own=new Map(local.map(([w,p])=>[words(w)[0],ipaTokens(p).join(' ')]));
 if(lang==='it')return w=>own.get(w)||w.split("'").map(x=>own.get(x)||italianApprox(x)).filter(Boolean).join(' ');
 if(!dictionaryPromise)dictionaryPromise=fetch('english-ipa.json').then(r=>{if(!r.ok)throw Error('IPA');return r.json();}).catch(()=>{dictionaryPromise=null;return {};});
 const data=await dictionaryPromise;return w=>data[w]||own.get(w)||'';
}
async function compare(target,heard,local,lang){return differences(target,heard,await dictionary(lang,local));}
const articulation={
 'θ':'Dil ucunu dişlerinin arasına hafifçe getir ve titreşimsiz hava üfle.',
 'ð':'Dil ucunu dişlerine yaklaştır ve ses tellerini titreştir.',
 'ɪ':'Dili gevşek tut; /i/ sesinden daha açık ve kısa söyle.',
 'i':'Dilin önünü yükselt ve dudaklarını hafifçe yana aç.',
 'iː':'Dilin önünü yükseltip sesi biraz uzat.',
 'æ':'Çeneni aç, dili önde ve aşağıda tut.',
 'ʌ':'Dili orta konumda tutup kısa bir ses çıkar.',
 'ə':'Çeneyi ve dili gevşet, vurgusuz ve kısa söyle.',
 'ʃ':'Dili dişlerin biraz arkasına yaklaştır, dudakları hafif yuvarla.',
 's':'Dil ucunu dişlerin arkasında tutup titreşimsiz hava geçir.',
 'z':'/s/ konumunda ses tellerini titreştir.',
 'v':'Üst dişlerini alt dudağına hafifçe değdirip titreşimle söyle.',
 'w':'Dudaklarını yuvarla; dişlerini dudağına değdirmeden aç.',
 'ɹ':'Dili damağa değdirmeden hafifçe geriye çek.',
 'ŋ':'Dilin arkasını yükselt ve havayı burundan geçir.',
 'tʃ':'Havayı kısa bir kapanmadan sonra /ʃ/ yönünde bırak.',
 'dʒ':'/tʃ/ benzeri hareketi ses tellerini titreştirerek yap.',
 'ɲ':'Dilin orta bölümünü damağa yaklaştırıp sesi burundan çıkar.',
 'ʎ':'Dilin ortasını damağa yaklaştır, havayı dilin yanlarından geçir.'
};
function feedback(items){
 if(!items?.length)return '';
 return '<div class="speech-feedback"><b>Çalışılabilecek sesler</b><p>Tanıma sonucuna dayalı olası farklar. Mikrofon doğrudan fonem ölçmez.</p><ul>'+
 items.map(x=>'<li><b>'+esc(x.word)+'</b>'+(x.ipa?' /'+esc(x.ipa)+'/':'')+
 (x.heard?' · Algılanan: '+esc(x.heard):' · Algılanmadı')+
 (x.contrast?' · Olası ses farkı /'+esc(x.contrast[0]||'∅')+'/ → /'+esc(x.contrast[1]||'∅')+'/'+(articulation[x.contrast[0]]?'<p>'+esc(articulation[x.contrast[0]])+'</p>':''):'')+'</li>').join('')+'</ul></div>';
}
function widget(target='',mode='free',options={}){
 return '<div class="speech-widget" data-speech-widget data-mode="'+esc(mode)+'" data-target="'+esc(target)+'">'+
 '<div class="row"><button class="btn sm" data-speech="assess">🎤 '+(mode==='read'?'Telaffuzumu değerlendir':'Cevabımı değerlendir')+'</button>'+
 (options.hideSkip?'':'<button class="btn sm alt" data-speech="skip">Atla · mikrofon yok</button>')+'</div>'+
 (mode==='free'?'<details><summary>Belirli bir cümlenin telaffuzunu çalış</summary><label>Okuyacağın cümle <input data-speech-text placeholder="İngilizce veya İtalyanca cümle"></label><button class="btn sm alt" data-speech="read">Metni değerlendir</button></details>':'')+
 '<div class="speech-result" role="status" aria-live="polite"></div></div>';
}
function install({getPron,getLocal,lang}){
 document.addEventListener('click',async e=>{
  const rate=e.target.closest('[data-speech-rate]');
  if(rate){const box=rate.closest('[data-speech-widget]');if(box){const label=box.querySelector('[data-manual-score]');if(label)label.textContent='Öz değerlendirme: '+rate.dataset.speechRate+' / 5';}return;}
  const btn=e.target.closest('[data-speech],[data-skip-mic]');if(!btn)return;
  if(btn.hasAttribute('data-skip-mic')){
   const row=btn.closest('.mic-row');if(row){const result=row.querySelector('.mic-res');result.textContent='Atlandı · puan verilmedi.';row.querySelectorAll('[data-mic],[data-skip-mic]').forEach(b=>b.disabled=true);}return;
  }
  const box=btn.closest('[data-speech-widget]');if(!box)return;
  const out=box.querySelector('.speech-result'),act=btn.dataset.speech;
  if(act==='skip'){out.textContent='Atlandı · puan verilmedi.';box.querySelectorAll('button').forEach(b=>b.disabled=true);box.dispatchEvent(new CustomEvent('spk-speech-result',{bubbles:true,detail:{skipped:true}}));return;}
  const pron=getPron();if(!pron?.supported()){out.textContent='Mikrofon kullanılamıyor. Atla seçeneğini kullanabilirsin.';return;}
  const target=act==='read'?box.querySelector('[data-speech-text]').value.trim():box.dataset.mode==='read'?box.dataset.target:'';
  if(act==='read'&&!target){out.textContent='Önce bir cümle yaz.';return;}
  box.querySelectorAll('button').forEach(b=>b.disabled=true);out.textContent='Dinleniyor…';
  try{
   if(target){
    const r=await pron.score(target,null);
    if(!r.heard){out.textContent='Ses algılanmadı. Tekrar dene veya atla.';return;}
    const dif=await compare(target,r.heard,getLocal(),lang);
    out.innerHTML='<b>'+rating(r.pct)+' / 5</b> · Metinle eşleşme<p>Algılanan: '+esc(r.heard)+'</p>'+feedback(dif);
    box.dispatchEvent(new CustomEvent('spk-speech-result',{bubbles:true,detail:{score:rating(r.pct),pct:r.pct}}));
   }else{
    const alts=await pron.listen();
    if(!alts.length){out.textContent='Ses algılanmadı. Tekrar dene veya atla.';return;}
    const heard=alts[0].t,confidence=alts[0].c;
    const score=confidence>0?rating(confidence*100):null;
    out.innerHTML='<b>'+(score?score+' / 5':'— / 5')+'</b> · '+(score?'Tanıma güvenine dayalı anlaşılırlık tahmini':'Tanıma sistemi güven puanı sağlamadı')+
     '<p>Algılanan: '+esc(heard)+'</p><p>İçerik ve akıcılık otomatik olarak doğrulanmadı. Belirli sesler için bir hedef cümle girip tekrar dene.</p>'+
     (!score?'<p>İstersen kendini değerlendir</p><div class="row">'+[1,2,3,4,5].map(n=>'<button class="btn sm alt" data-speech-rate="'+n+'">'+n+' / 5</button>').join('')+'</div><p data-manual-score></p>':'');
   }
  }catch(err){out.textContent=window.SPKSPEECHINPUT?.message(err)||'Ses tanıma kullanılamadı. Tekrar dene veya atla.';}
  finally{box.querySelectorAll('button').forEach(b=>b.disabled=false);}
 });
}
return {words,rating,align,italianApprox,differences,dictionary,compare,feedback,widget,install};
});
