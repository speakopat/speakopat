// Özel PDF rafı: dosyalar yöneticinin hesabında (Firestore, privateFiles) parça parça saklanır, her cihazdan açılır.
// Okurken yalnızca açılan sayfaların parçaları iner; inen parçalar cihazda da tutulur.
const MB=1024*1024,PART=900000,FILE_MAX=400*MB,TOTAL_MAX=800*MB;
const mb=n=>(n/MB).toFixed(n<10*MB?1:0).replace('.',',')+' MB';
export function createTeacherResources({context,esc:E}){
 const root=()=>document.getElementById('teacher-resource-root');
 let pdf=null,uid='',generation=0,files=[],cur=null,busy=false,scale=1,page=1,V=null,uploading='';
 function view(){return '<div id="teacher-resource-root"><p>Öğretmen erişimi kontrol ediliyor…</p></div>';}
 function shell(body){return '<div class="j-wrap"><a class="btn alt" href="#learn">‹ Learn</a><h1>Teacher Resources</h1>'+body+'</div>';}
 // cihazdaki kopya
 function db(){return new Promise((res,rej)=>{const q=indexedDB.open('spk-teacher-resources',1);q.onupgradeneeded=()=>q.result.createObjectStore('files');q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error);});}
 async function idb(mode,key,value){const d=await db();return new Promise((res,rej)=>{const t=d.transaction('files',mode==='get'?'readonly':'readwrite'),s=t.objectStore('files');
  const q=mode==='get'?s.get(key):mode==='put'?s.put(value,key):s.delete(key);let out;q.onsuccess=()=>out=q.result;t.oncomplete=()=>{d.close();res(out);};t.onerror=t.onabort=()=>{d.close();rej(t.error);};});}
 const keep=(k,v)=>idb('put',k,v).catch(()=>{}),local=k=>idb('get',k).catch(()=>null);
 const dropLocal=id=>Promise.all([idb('delete',uid+'/'+id),idb('delete',IDBKeyRange.bound(uid+'/'+id+'/',uid+'/'+id+'/\uffff'))]).catch(()=>{});
 function clear(){generation++;V?.end();V=null;pdf?.destroy?.();pdf=null;page=1;scale=1;cur=null;}
 function message(t){const el=root()?.querySelector('[data-status]');if(el)el.textContent=t;}
 const why=e=>e?.code==='permission-denied'?'Hesabına erişim izni yok. Çıkıp yeniden giriş yapmayı dene.':e?.code==='resource-exhausted'?'Bugünkü ücretsiz veritabanı sınırı doldu. Yarın yeniden dene.':e?.message||'Bilinmeyen hata';
 const col=()=>{const f=context().fb;return f.collection(f.db,'privateFiles',uid,'files');},ref=(id,...p)=>{const f=context().fb;return f.doc(f.db,'privateFiles',uid,'files',id,...p);};
 async function load(){const f=context().fb,s=await f.getDocs(col());files=s.docs.map(d=>({...d.data(),id:d.id})).sort((a,b)=>a.at-b.at);const old=await local(uid);if(old)files.unshift({id:'',name:old.name||'PDF',size:old.size,ready:true,only:old});}
 function list(){const el=root()?.querySelector('[data-list]');if(!el)return;const used=files.reduce((a,f)=>a+(f.only?0:f.size),0);
  el.innerHTML=files.map((f,i)=>'<div class="team"><span class="nm">'+E(f.name)+' <small class="muted">'+mb(f.size)+(f.only?' · yalnızca bu cihazda':f.ready?'':' · yükleme yarım kaldı')+'</small></span>'+
   (f.ready?'<button class="btn sm" data-open="'+i+'">Aç</button>':'')+(f.only?'<button class="btn sm alt" data-up="'+i+'">Hesaba yükle</button>':'')+(uploading&&uploading===f.id?'':'<button class="btn sm alt" data-del="'+i+'">Sil</button>')+'</div>').join('')+(used?'<p class="muted">Hesapta kullanılan yer: '+mb(used)+' / '+mb(TOTAL_MAX)+'</p>':'');}
 async function upload(file){
  if(busy)throw Error('Önce şu anki yükleme bitsin.');const f=context().fb,me=uid,used=files.reduce((a,x)=>a+(x.only?0:x.size),0);
  if(!/\.pdf$/i.test(file.name||'x.pdf')&&file.type!=='application/pdf')throw Error('Bu bir PDF dosyası değil.');
  if(file.size>FILE_MAX)throw Error('PDF '+mb(FILE_MAX)+' sınırını aşıyor.');if(used+file.size>TOTAL_MAX)throw Error('Hesabındaki PDF alanı doluyor. Önce eski bir PDF sil.');
  busy=true;const id=Date.now().toString(36)+Math.random().toString(36).slice(2,7),n=Math.ceil(file.size/PART),meta={name:String(file.name||'PDF').slice(0,120),size:file.size,parts:n,at:Date.now(),ready:false};
  try{uploading=id;await f.setDoc(ref(id),meta);files.push({...meta,id});list();let next=0,done=0;
   const worker=async()=>{while(next<n){const i=next++,d=new Uint8Array(await file.slice(i*PART,(i+1)*PART).arrayBuffer());if(uid!==me)throw Error('Hesap değişti, yükleme durdu.');
    await f.setDoc(ref(id,'parts',String(i)),{d:f.Bytes.fromUint8Array(d)});done++;message('Hesabına yükleniyor: %'+Math.floor(done/n*100)+'. Bu sayfayı kapatma.');}};
   await Promise.all([worker(),worker(),worker()]);await f.setDoc(ref(id),{...meta,ready:true});const x=files.find(q=>q.id===id);if(x)x.ready=true;await keep(me+'/'+id,file);return x;
  }finally{busy=false;uploading='';list();}}
 async function remove(f){if(f.only)await idb('delete',uid);else{const b=context().fb;for(let i=0;i<f.parts;i+=400){const w=b.writeBatch(b.db);for(let k=i;k<Math.min(f.parts,i+400);k++)w.delete(ref(f.id,'parts',String(k)));await w.commit();}await b.deleteDoc(ref(f.id));await dropLocal(f.id);}files=files.filter(x=>x!==f);}
 // dosyanın [a,b) arasını okur: önce cihaz, yoksa hesap
 async function reader(f){const whole=f.only||await local(uid+'/'+f.id);if(whole)return async(a,b)=>new Uint8Array(await whole.slice(a,b).arrayBuffer());
  const me=uid,mem=new Map(),part=i=>{let p=mem.get(i);if(!p){p=(async()=>{const k=me+'/'+f.id+'/'+i,c=await local(k);if(c)return c;const s=await context().fb.getDoc(ref(f.id,'parts',String(i)));if(!s.exists())throw Error('PDF’nin bir parçası eksik.');const d=s.data().d.toUint8Array();keep(k,d);return d;})();mem.set(i,p);p.catch(()=>mem.delete(i));if(mem.size>30)mem.delete(mem.keys().next().value);}return p;};
  return async(a,b)=>{const i=Math.floor(a/PART),j=Math.floor((b-1)/PART),l=await Promise.all(Array.from({length:j-i+1},(_,k)=>part(i+k))),out=new Uint8Array(b-a);l.forEach((d,k)=>{const at=(i+k)*PART,x=Math.max(a,at),y=Math.min(b,at+d.length);if(y>x)out.set(d.subarray(x-at,y-at),x-a);});return out;};}
 async function open(f){clear();const n=generation;cur=f;message('PDF açılıyor…');const lib=await import('./vendor/pdfjs/pdf.min.mjs');
  lib.GlobalWorkerOptions.workerSrc=new URL('./vendor/pdfjs/pdf.worker.min.mjs',import.meta.url).href;
  const read=await reader(f),first=await read(0,Math.min(PART,f.size));if(n!==generation)return;const range=new lib.PDFDataRangeTransport(f.size,first);let task;
  range.requestDataRange=(a,b)=>{read(a,b).then(d=>range.onDataRange(a,d),e=>{message('PDF okunamadı: '+why(e));task?.destroy?.();});};
  task=lib.getDocument({range,rangeChunkSize:PART,disableAutoFetch:true,disableStream:true,standardFontDataUrl:'vendor/pdfjs/standard_fonts/',cMapUrl:'vendor/pdfjs/cmaps/',cMapPacked:true});const doc=await task.promise;
  if(n!==generation){doc.destroy();return;}pdf=doc;message(f.name);let at=1;try{at=+localStorage.getItem('spk_pdfpage_'+f.id)||1;}catch{}await viewer(Math.min(at,doc.numPages));}
 // sayfalar alt alta; yalnızca görünenler çizilir
 async function viewer(start){const host=root()?.querySelector('[data-view]'),doc=pdf;if(!host||!doc)return;const n=generation,first=(await doc.getPage(1)).getViewport({scale:1});if(n!==generation)return;
  const N=doc.numPages,off=new AbortController(),on=(t,e,f,o={})=>t.addEventListener(e,f,{signal:off.signal,...o}),live=new Map(),size=[];page=start;
  host.innerHTML='<div class="pdfbar"><button class="btn sm alt" data-prev aria-label="Önceki sayfa">‹</button><label>Sayfa <input data-page type="number" min="1" max="'+N+'"></label> <span>/ '+N+'</span><button class="btn sm alt" data-next aria-label="Sonraki sayfa">›</button><button class="btn sm alt" data-zoom="-1" aria-label="Uzaklaştır">−</button><button class="btn sm alt" data-zoom="1" aria-label="Yakınlaştır">+</button><button class="btn sm" data-full>⛶ Tam ekran</button></div><div class="pdfs" tabindex="0" aria-label="PDF sayfaları">'+Array.from({length:N},(_,i)=>'<div class="pg" data-p="'+(i+1)+'"></div>').join('')+'</div>';
  const sc=host.querySelector('.pdfs'),pg=[...sc.children],inp=host.querySelector('[data-page]'),full=()=>host.classList.contains('full');
  const fit=b=>{const w=sc.clientWidth-16,h=sc.clientHeight-16;return Math.max(.1,full()?Math.min(w/b.width,h/b.height):Math.min(1.5,w/b.width))*scale;};
  const box=i=>{const b=size[i]||first,k=fit(b);pg[i].style.width=Math.floor(b.width*k)+'px';pg[i].style.height=Math.floor(b.height*k)+'px';};
  const wide=()=>sc.scrollWidth>sc.clientWidth+2,go=p=>{hold=0;page=Math.max(1,Math.min(N,p));sc.scrollTop=pg[page-1].offsetTop-8;mark();},mark=()=>{if(document.activeElement!==inp)inp.value=page;try{localStorage.setItem('spk_pdfpage_'+(cur?.id??''),page);}catch{}};
  const stop=i=>{const l=live.get(i);if(l){l.dead=true;l.task?.cancel();live.delete(i);pg[i].replaceChildren();}};
  async function paint(i){if(live.has(i))return;const l={};live.set(i,l);try{const p=await doc.getPage(i+1);if(l.dead)return;const b=p.getViewport({scale:1});if(!size[i]){size[i]=b;box(i);}const vp=p.getViewport({scale:fit(b)}),r=Math.min(2,devicePixelRatio||1,Math.sqrt(16e6/(vp.width*vp.height))),c=document.createElement('canvas');c.width=Math.floor(vp.width*r);c.height=Math.floor(vp.height*r);l.task=p.render({canvasContext:c.getContext('2d'),viewport:vp,transform:r===1?null:[r,0,0,r,0,0]});pg[i].replaceChildren(c);await l.task.promise;
   }catch(e){if(!l.dead&&e?.name!=='RenderingCancelledException'){live.delete(i);message('Sayfa '+(i+1)+' görüntülenemedi.');}}}
  const eye=new IntersectionObserver(es=>{for(const e of es){const i=e.target.dataset.p-1;e.isIntersecting?paint(i):stop(i);}},{root:sc,rootMargin:'60% 0px'});
  let hold=0;const layout=()=>{hold=performance.now()+250;const p=page,o=pg[p-1],part=o.offsetHeight?(sc.scrollTop-o.offsetTop)/o.offsetHeight:0;eye.disconnect();[...live.keys()].forEach(stop);pg.forEach((_,i)=>box(i));sc.style.touchAction=wide()?'auto':'pan-y pinch-zoom';sc.scrollTop=o.offsetTop+part*o.offsetHeight;if(wide())sc.scrollLeft=(sc.scrollWidth-sc.clientWidth)/2;page=p;pg.forEach(x=>eye.observe(x));mark();};
  const setFull=async v=>{const at=page;hold=performance.now()+1500;host.classList.toggle('full',v);document.documentElement.classList.toggle('pdf-full',v);host.querySelector('[data-full]').textContent=v?'✕ Çık':'⛶ Tam ekran';scale=1;try{if(v&&!document.fullscreenElement)await(host.requestFullscreen||host.webkitRequestFullscreen)?.call(host);else if(!v&&document.fullscreenElement)await document.exitFullscreen();}catch{}hold=performance.now()+500;page=at;layout();go(at);sc.focus({preventScroll:true});};
  on(document,'fullscreenchange',()=>{if(!document.fullscreenElement&&full())setFull(false);});let rt,box0=sc.clientWidth+'x'+sc.clientHeight;const ro=new ResizeObserver(()=>{const k=sc.clientWidth+'x'+sc.clientHeight;if(k===box0)return;box0=k;hold=performance.now()+500;clearTimeout(rt);rt=setTimeout(()=>{layout();if(full()&&scale===1)go(page);},120);});ro.observe(sc);
  on(sc,'scroll',()=>{if(performance.now()<hold)return;const m=sc.scrollTop+sc.clientHeight*.45;let i=pg.findIndex(x=>x.offsetTop+x.offsetHeight>=m);if(i<0)i=N-1;if(i+1!==page){page=i+1;mark();}});
  on(host,'click',e=>{const b=e.target.closest('button');if(!b)return;if('prev'in b.dataset)go(page-1);else if('next'in b.dataset)go(page+1);else if('full'in b.dataset)setFull(!full());else if(b.dataset.zoom){scale=Math.max(.6,Math.min(4,scale*(b.dataset.zoom>0?1.25:.8)));layout();}});on(inp,'change',()=>{go(+inp.value||1);inp.blur();});
  const step=d=>{const o=pg[page-1];if(o.offsetHeight<=sc.clientHeight)return go(page+d);const v=sc.clientHeight*.8,top=o.offsetTop-8,end=o.offsetTop+o.offsetHeight-sc.clientHeight+8;if(d>0)sc.scrollTop>=end-4?go(page+1):sc.scrollTop=Math.min(end,sc.scrollTop+v);else if(sc.scrollTop<=top+4){go(page-1);const q=pg[page-1];sc.scrollTop=Math.max(q.offsetTop-8,q.offsetTop+q.offsetHeight-sc.clientHeight+8);}else sc.scrollTop=Math.max(top,sc.scrollTop-v);};
  on(document,'keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.ctrlKey||e.altKey||e.metaKey)return;const k=e.key,a=k==='ArrowRight'?()=>go(page+1):k==='ArrowLeft'?()=>go(page-1):k==='ArrowDown'||k==='PageDown'?()=>step(1):k==='ArrowUp'||k==='PageUp'?()=>step(-1):k==='Home'?()=>go(1):k==='End'?()=>go(N):k==='Escape'&&full()?()=>setFull(false):null;if(a){e.preventDefault();a();}});
  let d=null;on(sc,'pointerdown',e=>{if(e.isPrimary&&e.button===0)d={x:e.clientX,y:e.clientY,l:sc.scrollLeft,t:sc.scrollTop,p:page,m:e.pointerType==='mouse'};});on(window,'pointermove',e=>{if(d?.m&&e.isPrimary){sc.scrollTop=d.t-(e.clientY-d.y);sc.scrollLeft=d.l-(e.clientX-d.x);}});
  on(window,'pointerup',e=>{const q=d;d=null;if(!q||!e.isPrimary||wide())return;const x=e.clientX-q.x,y=e.clientY-q.y;if(Math.abs(x)>60&&Math.abs(x)>Math.abs(y)*1.5)go(q.p+(x<0?1:-1));});on(window,'pointercancel',()=>{d=null;});
  V={end(){off.abort();clearTimeout(rt);eye.disconnect();ro.disconnect();[...live.keys()].forEach(stop);if(full()&&document.fullscreenElement)document.exitFullscreen().catch(()=>{});host.classList.remove('full');document.documentElement.classList.remove('pdf-full');host.innerHTML='';}};
  layout();go(start);}
 async function bind(){clear();uid='';const el=root(),{fb:f,me,isAdmin}=context(),n=generation;if(!el)return;
  if(!f||!me){el.innerHTML=shell('<p>Öğretmen hesabıyla giriş yapın.</p><a class="btn" href="#account">Hesap</a>');return;}
  if(!isAdmin){el.innerHTML=shell('<p>Bu özel alan yalnızca yönetici hesabına açıktır.</p>');return;}
  uid=me.uid;el.innerHTML=shell('<p>Yüklediğin PDF’ler hesabında saklanır ve giriş yaptığın her cihazda açılır. Yalnızca sen görürsün.</p>'+
   '<label class="btn">PDF yükle <input type="file" data-file accept="application/pdf,.pdf" hidden></label><p data-status role="status"></p><div data-list></div><div data-view class="pdfview"></div>');
  el.querySelector('[data-file]').onchange=async e=>{const file=e.target.files[0];e.target.value='';if(!file)return;try{const x=await upload(file);if(x&&!cur){await open(x);}else message(file.name+' hesabına yüklendi.');}catch(e){message('Yüklenemedi: '+why(e));}};
  el.querySelector('[data-list]').onclick=async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,x=files[d.open??d.up??d.del];if(!x)return;try{
    if(d.open!==undefined)await open(x);else if(d.up!==undefined){await upload(new File([x.only],x.name,{type:'application/pdf'}));await idb('delete',uid);files=files.filter(q=>q!==x);if(cur===x)clear();message(x.name+' hesabına yüklendi.');}
    else if(confirm('“'+x.name+'” '+(x.only?'bu cihazdan':'hesabından ve tüm cihazlarından')+' silinsin mi? Bu geri alınamaz.')){if(cur===x)clear();message('Siliniyor…');await remove(x);message('Dosya silindi.');}list();
   }catch(e){message(why(e));}};
  message('PDF’lerin getiriliyor…');try{await load();}catch(e){if(n===generation)message('PDF listesi alınamadı: '+why(e));return;}if(n!==generation||!el.isConnected)return;message(files.length?'':'Henüz PDF yüklemedin.');list();
 }
 document.addEventListener('spk-auth-changed',()=>{clear();uid='';const el=root();if(el)el.innerHTML=shell('<p>Hesap erişimi kontrol ediliyor…</p>');});
 window.addEventListener('hashchange',()=>{if(location.hash!=='#tresources')clear();});
 window.addEventListener('beforeunload',e=>{if(busy)e.preventDefault();});
 return {view,bind};
}
