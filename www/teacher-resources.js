export function createTeacherResources({context,esc:E}){
 const root=()=>document.getElementById('teacher-resource-root');let pdf=null,renderTask=null,page=1,scale=1,uid='',generation=0;
 function view(){return '<div id="teacher-resource-root"><p>Öğretmen erişimi kontrol ediliyor…</p></div>';}
 function shell(body){return '<div class="j-wrap"><a class="btn alt" href="#learn">‹ Learn</a><h1>Teacher Resources</h1>'+body+'</div>';}
 function db(){return new Promise((res,rej)=>{const q=indexedDB.open('spk-teacher-resources',1);q.onupgradeneeded=()=>q.result.createObjectStore('files');q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error);});}
 async function fileOp(mode,value){const d=await db();return new Promise((res,rej)=>{const t=d.transaction('files',mode==='get'?'readonly':'readwrite'),s=t.objectStore('files');
  const q=mode==='get'?s.get(uid):mode==='put'?s.put(value,uid):s.delete(uid);let out;q.onsuccess=()=>out=q.result;t.oncomplete=()=>{d.close();res(out);};t.onerror=()=>{d.close();rej(t.error);};});}
 function clear(){generation++;renderTask?.cancel?.();renderTask=null;pdf?.destroy?.();pdf=null;page=1;scale=1;}
 function message(t){const el=root()?.querySelector('[data-status]');if(el)el.textContent=t;}
 async function bind(){clear();uid='';const el=root(),{fb:f,me,isAdmin}=context(),n=generation;if(!el)return;
  if(!f||!me){el.innerHTML=shell('<p>Öğretmen hesabıyla giriş yapın.</p><a class="btn" href="#account">Hesap</a>');return;}
  try{if(n!==generation||!el.isConnected)return;
   if(!isAdmin){el.innerHTML=shell('<p>Bu özel alan yalnızca yönetici hesabına açıktır.</p>');return;}
   uid=me.uid;el.innerHTML=shell('<p>Excellence Grade 11 PDF’sini cihazından seç. Yalnızca yönetici hesabında görünür ve bu cihazda saklanır.</p>'+
    '<label class="btn">PDF seç <input type="file" data-file accept="application/pdf,.pdf" hidden></label> <button class="btn alt" data-remove>Bu cihazdan kaldır</button><p data-status role="status"></p>'+
    '<div data-view></div>');
   el.querySelector('[data-file]').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{if(f.size>100*1024*1024)throw Error('PDF 100 MB sınırını aşıyor.');await fileOp('put',f);await open(f);}catch(e){message(e.message);}};
   el.querySelector('[data-remove]').onclick=async()=>{await fileOp('delete');clear();el.querySelector('[data-view]').innerHTML='';message('Dosya kaldırıldı.');};
   const saved=await fileOp('get');if(saved&&n===generation)await open(saved);
  }catch(e){if(el.isConnected)el.innerHTML=shell('<p>PDF açılamadı. Bağlantıyı ve hesabı kontrol edin.</p>');}}
 async function open(file){clear();const n=generation;message('PDF açılıyor…');const lib=await import('./vendor/pdfjs/pdf.min.mjs');
  lib.GlobalWorkerOptions.workerSrc=new URL('./vendor/pdfjs/pdf.worker.min.mjs',import.meta.url).href;
  const data=new Uint8Array(await file.arrayBuffer());const doc=await lib.getDocument({data,standardFontDataUrl:'vendor/pdfjs/standard_fonts/',cMapUrl:'vendor/pdfjs/cmaps/',cMapPacked:true}).promise;
  if(n!==generation){doc.destroy();return;}pdf=doc;message(file.name||'PDF hazır');await show();}
 async function show(){const el=root()?.querySelector('[data-view]');if(!el||!pdf)return;const n=generation,pg=await pdf.getPage(page);if(n!==generation)return;
  renderTask?.cancel?.();el.innerHTML='<div class="row"><button class="btn sm alt" data-prev>‹</button><label>Sayfa <input data-page type="number" min="1" max="'+pdf.numPages+'" value="'+page+'" style="width:5em"></label> / '+pdf.numPages+' <button class="btn sm alt" data-next>›</button><button class="btn sm alt" data-zoom="-1">−</button><button class="btn sm alt" data-zoom="1">+</button></div><canvas style="display:block;max-width:100%;height:auto;margin:12px auto"></canvas>';
  el.querySelector('[data-prev]').onclick=()=>{page=Math.max(1,page-1);show();};el.querySelector('[data-next]').onclick=()=>{page=Math.min(pdf.numPages,page+1);show();};
  el.querySelector('[data-page]').onchange=e=>{page=Math.max(1,Math.min(pdf.numPages,Number(e.target.value)||1));show();};
  el.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>{scale=Math.max(.7,Math.min(2.5,scale+(+b.dataset.zoom)*.2));show();});
  const base=pg.getViewport({scale:1}),fit=Math.min(1.5,(el.clientWidth||700)/base.width),vp=pg.getViewport({scale:fit*scale}),canvas=el.querySelector('canvas'),ratio=Math.min(2,devicePixelRatio||1);
  canvas.width=Math.floor(vp.width*ratio);canvas.height=Math.floor(vp.height*ratio);canvas.style.width=vp.width+'px';
  renderTask=pg.render({canvasContext:canvas.getContext('2d'),viewport:vp,transform:ratio===1?null:[ratio,0,0,ratio,0,0]});
  try{await renderTask.promise;}catch(e){if(e.name!=='RenderingCancelledException')message('Sayfa görüntülenemedi.');}
 }
 document.addEventListener('spk-auth-changed',()=>{clear();uid='';const el=root();if(el)el.innerHTML=shell('<p>Hesap erişimi kontrol ediliyor…</p>');});
 window.addEventListener('hashchange',()=>{if(location.hash!=='#tresources'){clear();uid='';}});
 return {view,bind};
}