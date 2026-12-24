/* Deneme sınavı oluşturucu (#exam): LGS, YDT ve YDS tarzı. Aynı kod her cihazda aynı sınavı üretir.
   exam-bank.js: "= bölüm"  S: metin  S> Ad| söz  L: soru| doğru| 4 yanlış || açıklama  L+: aynı metinden yeni soru */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKEXAM=api;})(typeof window!=='undefined'?window:null,function(){
'use strict';
const SEC={voc:['Kelime bilgisi','Boşluğa uygun sözcüğü bul.'],gram:['Dil bilgisi','Boşluğa uygun yapıyı bul.'],cloze:['Cloze test','Parçadaki numaralı boşluğu doldur.'],comp:['Cümle tamamlama','Cümleyi anlamca ve dilbilgisi yönünden doğru tamamla.'],entr:['İngilizceden Türkçeye çeviri','Cümlenin Türkçedeki en yakın karşılığını bul.'],tren:['Türkçeden İngilizceye çeviri','Cümlenin İngilizcedeki en yakın karşılığını bul.'],para:['Paragraf','Soruyu parçaya göre cevapla.'],dial:['Diyalog tamamlama',''],same:['Yakın anlamlı cümle','Verilen cümleye anlamca en yakın olanı bul.'],sit:['Duruma uygun söz','Verilen durumda söylenecek sözü bul.'],pcomp:['Paragraf tamamlama',''],irr:['Anlam bütünlüğünü bozan cümle','']};
const TYPES={
 lgs:{name:'LGS',opt:4,pen:3,min:1.5,counts:[10,20,30],info:'4 şık, 3 yanlış 1 doğruyu götürür. Sınavda 10 İngilizce sorusu var.'},
 ydt:{name:'YDT',opt:5,pen:4,min:1.5,counts:[10,20,40,80],info:'5 şık, 4 yanlış 1 doğruyu götürür. Sınav 80 soru, 120 dakika.',plan:{voc:5,gram:10,cloze:5,comp:8,entr:6,tren:6,para:15,dial:5,same:5,sit:5,pcomp:5,irr:5}},
 yds:{name:'YDS',opt:5,pen:0,min:2.25,counts:[10,20,40,80],info:'5 şık, yanlış cevap doğruyu götürmez. Sınav 80 soru, 180 dakika.',plan:{voc:6,gram:10,cloze:10,comp:10,entr:3,tren:3,para:20,dial:5,same:4,pcomp:4,irr:5}}};
const LINKS=[['MEB: 2026 LGS soru kitapçıkları ve cevap anahtarları','https://meb.gov.tr/lgs-kapsamindaki-merkezi-sinavin-soru-kitapciklari-ve-cevap-anahtarlari-yayimlandi/haber/41055/tr'],['MEB: LGS örnek soruları','https://odsgm.meb.gov.tr/www/lgs-kapsamindaki-merkezi-sinava-yonelik-ornek-sorular-yayimlandi/icerik/1321'],['ÖSYM: 2026 YKS (YDT dahil) soru kitapçıkları','https://www.osym.gov.tr/2026yks-tyt-ayt-ve-ydt-temel-soru-kitapciklari-ve-cevap-anahtarlari'],['ÖSYM: 2024 YDT İngilizce (PDF)','https://dokuman.osym.gov.tr/pdfdokuman/2024/YKS/TSK/yks_ydt_ing_2024_kitapcik_Sp865a.pdf'],['ÖSYM: 2021 YDS/1 İngilizce (PDF)','https://dokuman.osym.gov.tr/pdfdokuman/2021/YDS-1/CS/YDS1_ingilizce.pdf']];
/** {bölüm: [[soru, soru…], …]}: aynı metne bağlı sorular bir arada durur. */
function parseBank(text){
 const out={};let sec='',st=[],group=null;
 text.split('\n').forEach((raw,n)=>{
  const s=raw.trim();if(!s)return;const fail=()=>{throw Error('Soru bankası, satır '+(n+1)+': '+s.slice(0,80));};
  if(s.startsWith('= ')){sec=s.slice(2);if(!SEC[sec])fail();out[sec]=[];st=[];group=null;return;}
  let m=s.match(/^S([:>]) (.*)$/);if(m){const i=m[2].indexOf('|');st.push(m[1]==='>'?{t:'>',c:[m[2].slice(0,i).trim(),m[2].slice(i+1).trim()]}:{t:':',x:m[2]});return;}
  m=s.match(/^L(\+?): (.*)$/);if(!m||!sec)fail();
  const i=m[2].lastIndexOf('||'),p=m[2].slice(0,i).split('|').map(x=>x.trim());if(i<0||p.length!==6)fail();
  if(m[1]){if(!group||st.length)fail();}else{group=[];group.st=st;st=[];out[sec].push(group);}
  group.push({k:'Q',id:sec+out[sec].length+'-'+(group.length+1),q:p[0],opts:p.slice(1),why:m[2].slice(i+2).trim(),st:group.st,topic:SEC[sec][0],sec});
 });
 return out;
}
/** LGS kursundaki ünite testleri ve denemeler, üniteye göre gruplu. */
function lgsBank(data){
 const out={};for(const u of data.units)out[u.n]=[];let last=null,g=null;
 for(const q of [...data.units.flatMap(u=>u.test),...data.exams.flatMap(e=>e.items)]){if(q.st&&q.st.length&&q.st===last)g.push({...q,topic:'Ünite '+q.u+': '+data.units[q.u-1].en});else{g=[{...q,topic:'Ünite '+q.u+': '+data.units[q.u-1].en}];out[q.u].push(g);}last=q.st;}
 return out;
}
function random(seed){let a=2166136261;for(const c of seed)a=Math.imul(a^c.charCodeAt(0),16777619)>>>0;return ()=>{a=a+0x6D2B79F5>>>0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
const mix=(a,r)=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
const keysOf=t=>t==='lgs'?['1','2','3','4','5','6','7','8','9','10']:Object.keys(TYPES[t].plan);
const makeCode=c=>[c.type,c.count,parseInt(keysOf(c.type).map(k=>c.secs.includes(k)?1:0).join(''),2).toString(36),c.seed].join('.');
function readCode(s){
 const m=String(s||'').toLowerCase().match(/^(lgs|ydt|yds)\.(\d{1,2})\.([0-9a-z]{1,4})\.([0-9a-z]{3,8})$/);if(!m||!TYPES[m[1]].counts.includes(+m[2]))return null;
 const keys=keysOf(m[1]),bits=parseInt(m[3],36).toString(2).padStart(keys.length,'0');if(bits.length!==keys.length)return null;
 const secs=keys.filter((_,i)=>bits[i]==='1');return secs.length?{type:m[1],count:+m[2],secs,seed:m[4]}:null;
}
/** Soruları bölüm ağırlığına göre seçer, eksik kalan yeri başka bölümlerden tamamlar. */
function build(c,bank){
 const T=TYPES[c.type],r=random(makeCode(c)),size=k=>(bank[k]||[]).reduce((s,g)=>s+g.length,0),w=k=>T.plan?T.plan[k]:1;
 const total=Math.min(c.count,c.secs.reduce((s,k)=>s+size(k),0)),sum=c.secs.reduce((s,k)=>s+w(k),0),n={},order=mix(c.secs,r);
 for(const k of c.secs)n[k]=Math.min(size(k),Math.floor(total*w(k)/sum));
 const rest=k=>total*w(k)/sum-n[k];
 for(let left=total-c.secs.reduce((s,k)=>s+n[k],0);left>0;left--){const k=order.filter(x=>n[x]<size(x)).sort((a,b)=>rest(b)-rest(a))[0];n[k]++;}
 const out=[];
 for(const k of c.secs){let left=n[k];for(const g of mix(bank[k]||[],r)){if(!left)break;const part=g.slice(0,left);left-=part.length;out.push(part);}}
 const list=c.type==='lgs'?mix(out,r):out;
 return list.flat().map(q=>({...q,ord:q.opts.every(o=>/^[IV]+$/.test(o))?['I','II','III','IV','V'].map(x=>q.opts.indexOf(x)):mix(q.opts.map((_,i)=>i),r)}));
}
function create({app,esc,store,refresh,notify,lgs,bankText}){
 let banks={},form={type:'lgs',count:10,secs:keysOf('lgs')};
 const bank=t=>t==='lgs'?banks.lgs||(banks.lgs=lgsBank(lgs.data())):banks.y||(banks.y=parseBank(bankText));
 const secName=(t,k)=>t==='lgs'?'Ünite '+k+': '+lgs.data().units[k-1].en:SEC[k][0],K='exam-builder-v1',mem=()=>{const m=store.get(K,{})||{};return {list:Array.isArray(m.list)?m.list.filter(x=>readCode(x.c)):[],run:m.run||null};},save=m=>store.set(K,m);
 const seed=()=>Array.from({length:5},()=>'abcdefghjkmnpqrstuvwxyz23456789'[Math.floor(Math.random()*31)]).join('');
 const title=c=>c.type==='lgs'?'LGS denemesi':TYPES[c.type].name+' tarzı deneme',mins=(c,n)=>Math.round(n*TYPES[c.type].min);
 const a=(l,h,alt)=>'<a class="btn'+(alt?' alt':'')+'" href="#'+h+'">'+esc(l)+'</a>';
 function home(){
  const T=TYPES[form.type],m=mem();
  return '<a class="crumb" href="#learn">‹ Learn</a><h1>Deneme sınavı oluşturucu</h1><p>Sınavı, soru sayısını ve bölümleri seç. Ekranda çöz, kâğıda yazdır ya da bağlantısını sınıfa gönder: aynı bağlantı herkeste aynı sınavı açar.</p>'+
   '<form id="exf" class="qcard"><fieldset class="exs"><legend>Sınav</legend><div class="row">'+Object.entries(TYPES).map(([k,x])=>'<label class="exo"><input type="radio" name="type" value="'+k+'"'+(k===form.type?' checked':'')+'> '+x.name+'</label>').join('')+'</div><p class="muted">'+T.info+'</p></fieldset>'+
   '<fieldset class="exs"><legend>Soru sayısı</legend><div class="row">'+T.counts.map(n=>'<label class="exo"><input type="radio" name="count" value="'+n+'"'+(n===form.count?' checked':'')+'> '+n+'</label>').join('')+'</div></fieldset>'+
   '<fieldset class="exs"><legend>'+(form.type==='lgs'?'Üniteler':'Bölümler')+'</legend><div class="exg">'+keysOf(form.type).map(k=>'<label class="exo"><input type="checkbox" name="sec" value="'+k+'"'+(form.secs.includes(k)?' checked':'')+'> '+esc(secName(form.type,k))+'</label>').join('')+'</div><div class="row"><button type="button" class="btn sm alt" data-ex="all">Hepsini seç</button><button type="button" class="btn sm alt" data-ex="none">Temizle</button></div></fieldset>'+
   '<button class="btn">Deneme oluştur</button><p id="exmsg" role="status"></p></form>'+
   (m.list.length?'<div class="sec"><h2>Son denemelerin</h2><div class="grid">'+m.list.map(x=>{const c=readCode(x.c);return '<a class="card unit" href="#exam/'+x.c+'"><span class="n">'+TYPES[c.type].name+' · '+c.count+' soru</span><h3>'+esc(x.c.split('.')[3].toUpperCase())+'</h3><p>'+(x.r?'Sonuç: '+esc(x.r):'Henüz bitirilmedi')+'</p></a>';}).join('')+'</div></div>':'')+
   '<div class="sec"><h2>Resmî çıkmış sorular</h2><p>Çıkmış soruların hakları MEB ve ÖSYM’ye ait olduğu için buraya kopyalamadık. Kitapçıkları kendi sayfalarından açabilirsin.</p><ul class="exl">'+LINKS.map(([t,u])=>'<li><a href="'+u+'" target="_blank" rel="noopener noreferrer">'+esc(t)+' ↗</a></li>').join('')+'</ul><p class="muted">Bu sayfadaki denemeler Speakopat için yazılmış özgün sorulardan oluşur.</p></div>';
 }
 function paper(c,qs){
  let last=null,sec='',h='';
  qs.forEach((q,i)=>{if(c.type!=='lgs'&&q.sec!==sec){sec=q.sec;h+='<h2>'+esc(SEC[sec][0])+'</h2>'+(SEC[sec][1]?'<p class="muted">'+esc(SEC[sec][1])+'</p>':'');}
   const share=q.st&&q.st.length&&q.st!==last;last=q.st;
   if(share){let e=i;while(qs[e+1]&&qs[e+1].st===q.st)e++;h+=(e>i?'<p class="exh"><b>'+(i+1)+' - '+(e+1)+'. soruları metne göre cevapla.</b></p>':'')+lgs.stim(q.st);}
   h+='<div class="exq"><p><b>'+(i+1)+'.</b> '+esc(q.q)+'</p><ol type="A">'+q.ord.map(o=>'<li>'+esc(q.opts[o])+'</li>').join('')+'</ol></div>';});
  return h;
 }
 const key=qs=>'<h2>Cevap anahtarı</h2><p class="exk">'+qs.map((q,i)=>'<span><b>'+(i+1)+'</b> '+'ABCDE'[q.ord.indexOf(0)]+'</span>').join('')+'</p>';
 function page(c,code){
  const qs=build(c,bank(c.type)),m=mem(),going=m.run&&m.run.c===code&&m.run.s.v.some(v=>v!=null),old=m.list.find(x=>x.c===code),by=[...new Set(qs.map(q=>q.topic))];
  return '<div class="ex-ui"><a class="crumb" href="#exam">‹ Deneme oluşturucu</a><h1>'+title(c)+'</h1><p class="muted">Kod: '+esc(code.split('.')[3].toUpperCase())+' · '+qs.length+' soru · önerilen süre '+mins(c,qs.length)+' dakika'+(old?.r?' · Son sonuç: '+esc(old.r):'')+'</p>'+
   (qs.length<c.count?'<p class="qcard" role="status">Seçtiğin bölümlerde '+qs.length+' soru var, deneme bu kadar soruyla hazırlandı.</p>':'')+
   '<div class="qcard"><div class="row">'+a(going?'Kaldığın yerden devam et':'Ekranda çöz','exam-solve/'+code)+'<button class="btn alt" data-ex="copy" data-v="'+code+'">Sınıf bağlantısını kopyala</button><button class="btn alt" data-ex="print">Yazdır</button><button class="btn alt" data-ex="again" data-v="'+code+'">Aynı ayarla yenisini üret</button></div><label class="exo" style="margin-top:12px"><input type="checkbox" id="exkey"> Cevap anahtarını göster ve yazdır</label><p id="exmsg" role="status"></p><p class="muted">'+by.map(t=>esc(t)+' ('+qs.filter(q=>q.topic===t).length+')').join(' · ')+'</p></div></div>'+
   '<section class="ex-paper" aria-label="Kâğıt görünümü"><h1>'+title(c)+' <small>'+esc(code.split('.')[3].toUpperCase())+'</small></h1><p>Ad soyad: ____________________ &nbsp; Sınıf: ________ &nbsp; Süre: '+mins(c,qs.length)+' dakika</p><div class="exc">'+paper(c,qs)+'</div><div id="exkeybox" hidden>'+key(qs)+'</div></section>';
 }
 function solve(c,code){
  const T=TYPES[c.type],qs=build(c,bank(c.type)),m=mem();
  const put=(f)=>{const x=mem();f(x);save(x);};
  put(x=>{if(!x.list.some(y=>y.c===code))x.list=[{c:code},...x.list].slice(0,12);});
  lgs.play({token:'x/'+code,title:title(c),back:'exam/'+code,backTitle:'Deneme sayfası',items:qs,pen:T.pen,saved:m.run?.c===code?m.run.s:null,onChange:s=>put(x=>{x.run={c:code,s};}),
   onDone:r=>put(x=>{x.run=null;const y=x.list.find(z=>z.c===code);if(y)y.r=r.ok+' / '+r.total+(T.pen?', '+String(r.net).replace('.',',')+' net':'');})});
 }
 function route(){
  const h=location.hash.slice(1),m=h.match(/^exam(-solve)?(?:\/(.+))?$/);if(!m)return false;
  let raw='';try{raw=decodeURIComponent(m[2]||'').toLowerCase();}catch{}const c=readCode(raw);
  if(c&&m[1]){solve(c,raw);return true;}
  lgs.leave();if(TYPES[raw]&&form.type!==raw)form={type:raw,count:TYPES[raw].counts[0],secs:keysOf(raw)};
  app.innerHTML=c?page(c,raw):home();if(m[2]&&!c&&!TYPES[raw]){const e=document.getElementById('exmsg');if(e)e.textContent='Bu deneme kodu geçersiz. Yeni bir deneme oluşturabilirsin.';}
  document.querySelectorAll('#tabs a').forEach(x=>x.classList.toggle('on',x.dataset.t==='learn'));window.scrollTo(0,0);return true;
 }
 const redraw=()=>{const y=window.scrollY;app.innerHTML=home();window.scrollTo(0,y);};
 if(typeof document!=='undefined'){
  document.addEventListener('change',e=>{
   if(e.target.id==='exkey'){const b=document.getElementById('exkeybox');if(b)b.hidden=!e.target.checked;return;}
   if(e.target.form?.id!=='exf')return;const d=new FormData(e.target.form),t=d.get('type');
   if(t!==form.type){form={type:t,count:TYPES[t].counts[0],secs:keysOf(t)};redraw();document.querySelector('#exf [name=type][value='+t+']')?.focus();return;}
   form.count=+d.get('count');form.secs=d.getAll('sec');
  });
  document.addEventListener('submit',e=>{if(e.target.id!=='exf')return;e.preventDefault();if(!form.secs.length){document.getElementById('exmsg').textContent='En az bir bölüm seç.';return;}location.hash='#exam/'+makeCode({...form,seed:seed()});});
  document.addEventListener('click',e=>{
   const b=e.target.closest?.('[data-ex]');if(!b)return;const k=b.dataset.ex;
   if(k==='all'||k==='none'){form.secs=k==='all'?keysOf(form.type):[];redraw();}
   else if(k==='print')window.print();
   else if(k==='again')location.hash='#exam/'+makeCode({...readCode(b.dataset.v),seed:seed()});
   else if(k==='copy'){const u=location.origin+location.pathname+'#exam-solve/'+b.dataset.v,say=t=>{const m=document.getElementById('exmsg');if(m)m.textContent=t;};(navigator.clipboard?.writeText(u)||Promise.reject()).then(()=>say('Bağlantı kopyalandı.'),()=>say('Bağlantı: '+u));}
  });
 }
 return {route,button:'<a class="btn" href="#exam">📝 Deneme oluştur: LGS · YDT · YDS</a>'};
}
return {SEC,TYPES,LINKS,parseBank,lgsBank,build,makeCode,readCode,keysOf,create};
});
