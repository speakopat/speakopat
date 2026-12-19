(function(root,factory){const a=factory();if(typeof module==='object'&&module.exports)module.exports=a;if(root)root.SPKCREATORSOURCES=a;})(typeof window!=='undefined'?window:null,function(){
'use strict';
function url(s){try{const u=new URL(s);return /^https?:$/.test(u.protocol)?u.href:'';}catch{return '';}}
function csv(text){
 const rows=[];let row=[],field='',quoted=false;
 for(let i=0;i<text.length;i++){const c=text[i];
  if(c==='"'){if(quoted&&text[i+1]==='"'){field+='"';i++;}else quoted=!quoted;}
  else if(!quoted&&c===','){row.push(field);field='';}
  else if(!quoted&&(c==='\n'||c==='\r')){if(c==='\r'&&text[i+1]==='\n')i++;row.push(field);if(row.some(Boolean))rows.push(row);row=[];field='';}
  else field+=c;
 }
 row.push(field);if(row.some(Boolean))rows.push(row);return rows;
}
function parse(text){
 text=String(text||'').replace(/^\uFEFF/,'').trim();if(!text)return [];
 const rows=csv(text),head=rows[0].map(x=>x.trim().toLowerCase()),col=n=>head.indexOf(n);
 const content=col('content')>=0?col('content'):col('title'),desc=col('description'),type=col('type'),section=col('section');
 const make=(title,description='')=>{const all=title+' '+description,match=all.match(/https?:\/\/[^\s<>"')]+/i);return {title:title.replace(/https?:\/\/\S+/gi,'').trim().slice(0,160)||'ESL source',description:description.slice(0,1500),url:url(match?.[0]||'')};};
 if(content>=0&&rows.length>1){let current='';return rows.slice(1).filter(r=>{
  if(type>=0&&String(r[type]).toUpperCase()==='SECTION'){current=r[content]||'';return false;}
  if(type>=0&&r[type]&&String(r[type]).toUpperCase()!=='TASK')return false;
  const s=(section>=0?r[section]:'')||current;return !s||/incelenecek sayfalar/i.test(s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase());
 }).map(r=>make(r[content]||'',desc>=0?r[desc]||'':'')).filter(x=>x.title!=='ESL source'||x.url).slice(0,100);}
 return text.split(/\r?\n/).filter(s=>s.trim()).map(s=>make(s.trim())).slice(0,100);
}
function create({app,esc,store,refresh,engine}){
 const key='creator-sources-v1',gkey='creator-generated-v1';let sources=store.get(key,[]),generated=store.get(gkey,[]),message='';
 const hash=s=>{let n=2166136261;for(const c of s)n=Math.imul(n^c.charCodeAt(0),16777619);return (n>>>0).toString(36);};
 function save(){store.set(key,sources);store.set(gkey,generated);}
 function render(){return '<a class="crumb" href="#esl-studio">‹ ESL Studio</a><h1>Kaynaklar ve içerik üretici</h1><p class="muted">Todoist CSV dışa aktarımını veya başlık ve bağlantıları ekle. Kaynaklar bu cihazda saklanır. Bağlantıların içeriği otomatik indirilmez.</p>'+
 '<form id="cs-import" class="qcard"><label>Todoist CSV dosyası <input id="cs-file" type="file" accept=".csv,.txt,text/plain,text/csv"></label><label>Başlık, bağlantı ve açıklamalar <textarea id="cs-text" name="text" rows="6" placeholder="Her satıra bir fikir veya Todoist CSV içeriği"></textarea></label><button class="btn">Kaynakları ekle</button></form>'+
 '<p role="status">'+esc(message)+'</p><h2>Kaynaklar · '+sources.length+'</h2>'+
 (sources.length?'<form id="cs-generate" class="qcard"><p>Üretilecek kaynakları seç.</p>'+sources.map(s=>'<label class="lsrc"><input type="checkbox" name="source" value="'+esc(s.id)+'" checked> '+esc(s.title)+'</label>').join('')+
 '<div class="row"><label>Kaynak başına <select name="count"><option>6</option><option>12</option><option>24</option><option selected>48</option></select></label><label>Seviye <select name="level">'+['A1','A2','B1','B2','C1'].map(l=>'<option '+(l==='B1'?'selected':'')+'>'+l+'</option>').join('')+'</select></label></div><button class="btn">✨ Varyasyon üret</button></form>':'')+
 '<div class="row sec"><a class="btn" href="#esl-studio">Üretilen fikirleri gör · '+generated.length+'</a></div>';
 }
 function route(){if(location.hash!=='#esl-sources')return false;app.innerHTML=render();window.scrollTo(0,0);return true;}
 document.addEventListener('change',async e=>{if(e.target.id!=='cs-file')return;const file=e.target.files?.[0];if(!file)return;
  try{if(file.size>2000000)throw Error();document.getElementById('cs-text').value=await file.text();}catch{message='Dosya okunamadı veya 2 MB sınırını aşıyor.';refresh();}
 });
 document.addEventListener('submit',e=>{const f=e.target;if(!['cs-import','cs-generate'].includes(f.id))return;e.preventDefault();const d=new FormData(f);
  if(f.id==='cs-import'){const rows=parse(d.get('text'));let n=0;for(const r of rows){const id='cs-'+hash(r.title+'|'+r.url+'|'+r.description);if(!sources.some(s=>s.id===id)&&sources.length<100){sources.push({...r,id});n++;}}message=n+' kaynak eklendi.';}
  else{const ids=d.getAll('source'),count=Number(d.get('count')),level=String(d.get('level'));let n=0;
   const types=Object.keys(engine.formats);
   for(const s of sources.filter(s=>ids.includes(s.id)))for(let i=0;i<count&&generated.length<5000;i++){
    const type=types[i%types.length],contexts=engine.contexts[type],context=contexts[Math.floor(i/types.length)%contexts.length];
    const base={id:s.id,type,title:s.title,level,minutes:10,prompt:s.description||s.title,steps:[]};
    const v=engine.generate(base,Math.floor(i/types.length)%engine.formats[type].length,context,level);
    v.title+=' · '+context;v.referenceUrl=s.url;v.id+='-'+hash(context);
    if(!generated.some(x=>x.id===v.id)){generated.push(v);n++;}
   }message=n+' yeni fikir oluşturuldu. ESL Studio’dan açabilirsin.';
  }save();refresh();
 });
 return {route,generated:()=>generated};
}
return {parse,csv,url,create};
});
