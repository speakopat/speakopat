/* LGS İngilizce (#lgs): 8. sınıfın 10 ünitesi + denemeler. Metinler lgs-1.js, lgs-2.js ve lgs-3.js içinde, sorular özgündür.
   # no|English|Türkçe|açıklama     G: hedef     V: kelime grubu, altında "english = türkçe" satırları
   K: anlatım başlığı   T: paragraf   - madde   N: dikkat   E: English = Türkçe   X: yanlış => doğru | neden   H: LGS taktiği
   D: diyalog adı, altında "Ad| söz"     R: okuma adı, altında paragraflar     ?: soru| doğru| yanlış…|| açıklama (son D ya da R için)
   Q: soru| doğru| yanlış…|| açıklama    O: yönerge| doğru sırayla parçalar    B: boşluklu cümle| kabul edilen / kabul edilen || açıklama
   Test sorusunun görseli: S! başlık   S: paragraf   S> Ad| söz   S# tablo| satırı   S- madde      L: soru|…  L+: aynı görselle yeni soru
   % no|deneme adı  (sorularda "L: @ünite soru|…")     ~ taktik başlığı, altında satırlar */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKLGS=api;})(typeof window!=='undefined'?window:null,function(){
'use strict';
const cut=x=>x.split('|').map(y=>y.trim());
function parse(text){
 const units=[],exams=[],tips=[];let u=null,ex=null,tip=null,mode='',st=[],last=[],host=null;
 text.split('\n').forEach((raw,n)=>{
  const s=raw.trim();if(!s)return;const fail=()=>{throw Error('LGS, satır '+(n+1)+': '+s.slice(0,90));};
  const q=(x,id,un)=>{const i=x.lastIndexOf('||');if(i<0)fail();const p=cut(x.slice(0,i));if(p.length<3)fail();return {k:'Q',id,u:un,q:p[0],opts:p.slice(1),why:x.slice(i+2).trim()};};
  const pair=x=>{const i=x.lastIndexOf(' = ');if(i<0)fail();return [x.slice(0,i).trim(),x.slice(i+3).trim()];};
  if(s.startsWith('# ')){const [no,en,tr,desc]=cut(s.slice(2));if(!desc)fail();u={n:+no,en,tr,desc,goals:[],words:[],learn:[],reads:[],practice:[],test:[],tip:''};units.push(u);ex=tip=null;mode='';st=[];return;}
  if(s.startsWith('% ')){const [no,title]=cut(s.slice(2));ex={n:+no,title,items:[]};exams.push(ex);u=tip=null;mode='';st=[];return;}
  if(s.startsWith('~ ')){tip={title:s.slice(2),body:[]};tips.push(tip);u=ex=null;return;}
  if(tip){tip.body.push(s);return;}
  let m=s.match(/^S([!:>#-]) ?(.*)$/);
  if(m){const k=m[1],x=m[2];st.push(k==='>'||k==='#'?{t:k,c:k==='>'?[x.slice(0,x.indexOf('|')).trim(),x.slice(x.indexOf('|')+1).trim()]:cut(x)}:{t:k,x});return;}
  m=s.match(/^L(\+?): (.*)$/);
  if(m){if(m[1]){if(st.length||!last.length)fail();}else{last=st;st=[];}
   let un=u?.n,x=m[2];if(ex){const a=x.match(/^@(\d+) (.*)$/);if(!a)fail();un=+a[1];x=a[2];}
   const list=u?u.test:ex?ex.items:fail(),it=q(x,(u?'u'+u.n+'t':'e'+ex.n+'-')+(list.length+1),un);it.st=last;if(it.opts.length!==4)fail();list.push(it);return;}
  if(!u)fail();
  m=s.match(/^([GVKTNEXHDRQOB?]): (.*)$/);
  if(!m){if(mode==='V'){u.words[u.words.length-1].list.push(pair(s));return;}
   if(mode==='D'&&s.includes('|')){const i=s.indexOf('|');host.st.push({t:'>',c:[s.slice(0,i).trim(),s.slice(i+1).trim()]});return;}
   if(mode==='R'){host.st.push({t:':',x:s});return;}
   if(s.startsWith('- ')){u.learn.push({t:'li',x:s.slice(2)});return;}fail();}
  const k=m[1],x=m[2];
  if(k!=='?')mode=k;
  if(k==='G')u.goals.push(x);else if(k==='V')u.words.push({title:x,list:[]});
  else if(k==='K')u.learn.push({t:'h',x});else if(k==='T')u.learn.push({t:'p',x});else if(k==='N')u.learn.push({t:'note',x});
  else if(k==='E'){const [en,tr]=pair(x);u.learn.push({t:'ex',en,tr});}
  else if(k==='X'){const i=x.indexOf(' => '),j=x.lastIndexOf(' | ');if(i<0||j<i)fail();u.learn.push({t:'x',c:[x.slice(0,i),x.slice(i+4,j),x.slice(j+3)]});}
  else if(k==='H')u.tip=x;
  else if(k==='D'||k==='R'){host={k,title:x,st:[{t:'!',x}],qs:[]};u.reads.push(host);}
  else if(k==='?'){if(!host)fail();const it=q(x,'u'+u.n+'r'+(u.reads.reduce((a,r)=>a+r.qs.length,0)+1),u.n);it.st=host.st;host.qs.push(it);}
  else{const id='u'+u.n+'p'+(u.practice.length+1);
   if(k==='Q')u.practice.push(q(x,id,u.n));
   else if(k==='O'){const p=cut(x);if(p.length<4)fail();u.practice.push({k,id,u:u.n,q:p[0],items:p.slice(1)});}
   else{const i=x.lastIndexOf('||'),p=cut(x.slice(0,i));if(i<0||p.length!==2||!p[0].includes('___'))fail();u.practice.push({k,id,u:u.n,q:p[0],ok:p[1].split(' / ').map(y=>y.trim()),why:x.slice(i+2).trim()});}}
 });
 return {units,exams,tips};
}
const norm=s=>String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?]/g,' ').replace(/\s+/g,' ').trim();
/** LGS'de üç yanlış bir doğruyu götürür. */
const net=(ok,no,pen=3)=>Math.max(0,Math.round((ok-(pen?no/pen:0))*100)/100);
const mix=(a,rnd=Math.random)=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
/** Ünitenin kelimelerinden 12 soru: yarısı İngilizceden Türkçeye, yarısı tersine. */
function wordQuiz(u,rnd=Math.random){
 const all=u.words.flatMap(g=>g.list);
 return mix(all,rnd).slice(0,12).map((w,i)=>{const a=i%2,other=mix(all.filter(x=>x[1-a]!==w[1-a]&&x[a]!==w[a]),rnd),opts=[w[1-a]];for(const o of other)if(opts.length<4&&!opts.includes(o[1-a]))opts.push(o[1-a]);
  return {k:'Q',u:u.n,word:true,q:a?'“'+w[1]+'” hangisidir?':'“'+w[0]+'” ne demektir?',opts,why:w[0]+' = '+w[1],st:[]};});
}
const STEPS=[['w','words','Kelimeler','Dinle, ezberle, kelime testini çöz'],['l','learn','Konu anlatımı','Kalıplar, örnekler ve sık yapılan hatalar'],['r','read','Diyalog ve okuma','İki metin ve soruları'],['p','practice','Alıştırmalar','Çoktan seçmeli, sıralama ve boşluk doldurma'],['t','test','LGS testi','Sınav tarzında 10 soru']];
function create({app,esc,store,sayBtn,addXP,track,notify,startSound,questionSound,answerSound,doneSound,texts}){
 let D=null,byId=null,run=null,hide=false,clock=null;
 const data=()=>D||(D=parse(texts.join('\n'))),unit=n=>data().units.find(u=>u.n===+n);
 const find=id=>{if(!byId){byId=new Map();for(const u of data().units)for(const q of [...u.practice,...u.test,...u.reads.flatMap(r=>r.qs)])byId.set(q.id,q);for(const e of data().exams)for(const q of e.items)byId.set(q.id,q);}return byId.get(id);};
 const K='lgs-v1',prog=()=>{const p=store.get(K,{})||{};return {u:p.u||{},e:p.e||{},x:Array.isArray(p.x)?p.x.filter(find):[]};},save=f=>{const p=prog();f(p);store.set(K,p);};
 const count=(p,n)=>STEPS.filter(s=>p.u[n]?.[s[0]]!=null).length;
 const a=(label,hash,alt)=>'<a class="btn'+(alt?' alt':'')+'" href="#'+hash+'">'+esc(label)+'</a>',crumb=(t,h)=>'<a class="crumb" href="#'+h+'">‹ '+esc(t)+'</a>';
 const bar=p=>'<div class="bar"><i style="width:'+Math.round(p)+'%"></i></div>',toUnit=u=>crumb('Ünite '+u.n+': '+u.en,'lgs-unit/'+u.n);
 const speech=st=>st.filter(x=>x.t===':'||x.t==='>').map(x=>x.t==='>'?x.c[1]:x.x).join(' ');
 function stim(st){
  if(!st?.length)return '';let h='',open='';const close=()=>{h+=open;open='';};
  for(const x of st){
   if(x.t==='#'){const first=open!=='</tbody></table></div>';if(first){close();h+='<div class="scroll"><table><thead><tr>'+x.c.map(c=>'<th>'+esc(c)+'</th>').join('')+'</tr></thead><tbody>';open='</tbody></table></div>';}else h+='<tr>'+x.c.map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr>';}
   else if(x.t==='-'){if(open!=='</ul>'){close();h+='<ul>';open='</ul>';}h+='<li>'+esc(x.x)+'</li>';}
   else{close();h+=x.t==='!'?'<h3>'+esc(x.x)+'</h3>':x.t==='>'?'<p class="lgc"><b>'+esc(x.c[0])+'</b><span>'+esc(x.c[1])+'</span></p>':'<p>'+esc(x.x)+'</p>';}
  }
  close();return '<div class="lgst" lang="en">'+h+'</div>';
 }
 function home(){
  const p=prog(),U=data().units,all=U.length*STEPS.length,did=U.reduce((s,u)=>s+count(p,u.n),0),next=U.find(u=>count(p,u.n)<STEPS.length);
  return crumb('Learn','learn')+'<h1>LGS İngilizce</h1><p>8. sınıfın 10 ünitesi baştan sona: kelimeler, konu anlatımı, diyalog ve okuma, alıştırma, LGS tarzı test ve denemeler.</p>'+
   '<div class="qcard"><b>'+did+' / '+all+' adım tamamlandı</b>'+bar(did/all*100)+'<div class="row" style="margin-top:12px">'+(next?a((did?'Devam et: ':'Başla: ')+'Ünite '+next.n+', '+next.en,'lgs-unit/'+next.n):'<b>Bütün üniteler bitti. Şimdi denemelerle pekiştir.</b>')+a('Karma test (10 soru)','lgs-mix',1)+(p.x.length?a('Yanlışlarım ('+p.x.length+')','lgs-wrong',1):'')+a('Deneme oluştur','exam/lgs',1)+a('Sınav taktikleri','lgs-tips',1)+'</div></div>'+
   '<h2 class="sec">Üniteler</h2><div class="grid">'+U.map(u=>{const c=count(p,u.n),t=p.u[u.n]?.t;return '<a class="card unit" href="#lgs-unit/'+u.n+'"><span class="n">Ünite '+u.n+(c===STEPS.length?' · ✓ tamamlandı':c?' · '+c+' / '+STEPS.length+' adım':'')+'</span><h3 lang="en">'+esc(u.en)+'</h3><p>'+esc(u.tr)+(t!=null?' · Test: %'+t:'')+'</p>'+bar(c/STEPS.length*100)+'</a>';}).join('')+'</div>'+
   '<h2 class="sec">Denemeler</h2><p>Her denemede her üniteden bir soru var. Sınavdaki gibi: cevaplar en sonda açılır, üç yanlış bir doğruyu götürür.</p><div class="grid">'+data().exams.map(e=>{const r=p.e[e.n];return '<a class="card unit" href="#lgs-exam/'+e.n+'"><span class="n">10 soru · önerilen süre 15 dakika</span><h3>'+esc(e.title)+'</h3><p>'+(r?'En iyi sonuç: '+String(r.net).replace('.',',')+' net':'Henüz çözülmedi')+'</p></a>';}).join('')+'</div>'+
   '<p class="muted">Üniteler 2026-2027 8. sınıf ders programına göre sıralandı. Sorular Speakopat için yazıldı, MEB’in çıkmış soruları değildir.</p>';
 }
 function unitPage(u){
  const p=prog().u[u.n]||{};
  return crumb('LGS İngilizce','lgs')+'<h1><span lang="en">'+esc(u.en)+'</span></h1><p class="muted">Ünite '+u.n+' · '+esc(u.tr)+'</p><p>'+esc(u.desc)+'</p><div class="qcard"><b>Bu ünitenin sonunda</b><ul class="bsl">'+u.goals.map(g=>'<li class="dot"><span>'+esc(g)+'</span></li>').join('')+'</ul></div>'+
   '<div class="grid sec">'+STEPS.map((s,i)=>{const v=p[s[0]];return '<a class="card unit" href="#lgs-'+s[1]+'/'+u.n+'"><span class="n">Adım '+(i+1)+(v!=null?' · ✓'+(s[0]==='l'?'':' %'+v):'')+'</span><h3>'+s[2]+'</h3><p>'+s[3]+'</p></a>';}).join('')+'</div>'+
   '<div class="row sec">'+(unit(u.n-1)?a('‹ Ünite '+(u.n-1),'lgs-unit/'+(u.n-1),1):'')+(unit(u.n+1)?a('Ünite '+(u.n+1)+': '+unit(u.n+1).en+' ›','lgs-unit/'+(u.n+1),1):'')+'</div>';
 }
 const wordsPage=u=>toUnit(u)+'<h1>Kelimeler</h1><p>Önce dinle ve sesli tekrar et. Sonra anlamları gizleyip kendini dene: gizli anlamı görmek için üstüne dokun.</p><div class="row"><button class="btn alt" data-lg="hide" aria-pressed="'+hide+'">'+(hide?'Türkçeleri göster':'Türkçeleri gizle')+'</button>'+a('Kelime testi','lgs-wordquiz/'+u.n)+'</div>'+
  u.words.map(g=>'<h2 class="sec">'+esc(g.title)+'</h2><div class="lgw">'+g.list.map(w=>'<div>'+sayBtn(w[0])+'<b lang="en">'+esc(w[0])+'</b>'+(hide?'<button class="lgh" data-lg="peek" data-v="'+esc(w[1])+'">Göster</button>':'<span>'+esc(w[1])+'</span>')+'</div>').join('')+'</div>').join('')+'<div class="row sec">'+a('Kelime testi','lgs-wordquiz/'+u.n)+a('Konu anlatımı ›','lgs-learn/'+u.n,1)+'</div>';
 function learnPage(u){
  let h='',open='';const go=(tag,end)=>{if(open!==end){h+=open+tag;open=end;}},close=()=>{h+=open;open='';};
  for(const b of u.learn){
   if(b.t==='li'){go('<ul class="bsl">','</ul>');h+='<li class="dot"><span>'+esc(b.x)+'</span></li>';}
   else if(b.t==='ex'){go('<ul class="ex">','</ul> ');h+='<li>'+sayBtn(b.en)+'<div><span lang="en">'+esc(b.en)+'</span><span class="tr">'+esc(b.tr)+'</span></div></li>';}
   else if(b.t==='x'){go('<h2>Sık yapılan hatalar</h2><div class="wwrong">','</div>');h+='<div><p class="b"><span aria-label="Yanlış">✗</span> '+esc(b.c[0])+'</p><p class="g"><span aria-label="Doğru">✓</span> '+esc(b.c[1])+'</p><p class="muted">'+esc(b.c[2])+'</p></div>';}
   else{close();h+=b.t==='h'?'<h2>'+esc(b.x)+'</h2>':'<p'+(b.t==='note'?' class="bnote"><b>Dikkat:</b> ':'>')+esc(b.x)+'</p>';}
  }
  close();
  return toUnit(u)+'<h1>Konu anlatımı</h1><article class="bsd">'+h+'<h2>LGS taktiği</h2><p class="bnote">'+esc(u.tip)+'</p></article><div class="row sec"><button class="btn" data-lg="read" data-v="'+u.n+'">Anladım, metinlere geç ›</button></div>';
 }
 const readPage=u=>toUnit(u)+'<h1>Diyalog ve okuma</h1><p>Önce dinle, sonra kendin oku. Soruları çözerken metin ekranda kalır.</p>'+u.reads.map(r=>'<div class="sec">'+stim(r.st)+'<div class="row" style="margin-top:8px">'+sayBtn(speech(r.st))+'<span class="muted">Metni dinle</span></div></div>').join('')+'<div class="row sec">'+a('Soruları çöz ('+u.reads.reduce((s,r)=>s+r.qs.length,0)+')','lgs-readquiz/'+u.n)+'</div>';
 const tipsPage=()=>crumb('LGS İngilizce','lgs')+'<h1>Sınav taktikleri</h1><article class="bsd">'+data().tips.map(t=>'<h2>'+esc(t.title)+'</h2>'+(()=>{let h='',o=false;for(const s of t.body){const li=s.startsWith('- ');if(li!==o){h+=o?'</ul>':'<ul class="bsl">';o=li;}h+=li?'<li class="dot"><span>'+esc(s.slice(2))+'</span></li>':'<p>'+esc(s)+'</p>';}return h+(o?'</ul>':'');})()).join('')+'</article><div class="row sec">'+a('Karma test çöz','lgs-mix')+'</div>';
 // ---------- soru çözme
 const prep=q=>({q,ord:q.ord||(q.opts?mix(q.opts.map((_,i)=>i)):null),pool:q.items?(()=>{let m=mix(q.items.map((_,i)=>i));for(let t=0;t<9&&m.every((x,i)=>q.items[x]===q.items[i]);t++)m=mix(m);return m;})():null,sel:[],v:null,end:false,ok:false,tries:0,text:''});
 function start(token){
  const [kind,n]=token.split('/'),u=kind==='exam'?null:unit(n);let list=[],title='',back='lgs',step='',next=null;
  const noType=store.get('qmode','both')==='mc';
  if(u){back='lgs-unit/'+n;const i={wordquiz:0,readquiz:2,practice:3,test:4}[kind],s=STEPS[i];step=s[0];title='Ünite '+n+' · '+(kind==='wordquiz'?'Kelime testi':kind==='readquiz'?'Diyalog ve okuma':s[2]);
   list=kind==='wordquiz'?wordQuiz(u):kind==='readquiz'?u.reads.flatMap(r=>r.qs):kind==='practice'?u.practice.filter(q=>!noType||q.k!=='B'):u.test;
   next=STEPS[i+1]?[STEPS[i+1][2]+' ›','lgs-'+STEPS[i+1][1]+'/'+n]:unit(+n+1)?['Sonraki ünite: '+unit(+n+1).en+' ›','lgs-unit/'+(+n+1)]:['Denemelere geç ›','lgs'];}
  else if(kind==='mix'){title='Karma test';list=mix(data().units).map(x=>x.test[Math.floor(Math.random()*x.test.length)]);}
  else if(kind==='wrong'){title='Yanlışlarım';list=mix(prog().x.map(find).filter(q=>!noType||q.k!=='B')).slice(0,10);}
  else if(kind==='exam'){const e=data().exams.find(x=>x.n===+n);if(!e)return null;title=e.title;list=e.items;}
  if(!list.length&&kind!=='wrong')return null;
  startSound?.();return {token,kind,n,title,back,step,next,exam:kind==='exam',pen:3,qs:list.map(prep),i:0,over:false,t0:Date.now(),sure:false};
 }
 const topicName=q=>{if(q.topic)return q.topic;const u=unit(q.u);return 'LGS '+u.n+': '+u.en;};
 function note(x,ok){ // XP, öğretmen paneli ve "Yanlışlarım"
  const q=x.q;addXP?.(ok?10:2);track?.(topicName(q),ok,q.st?.length&&q.q.length<8?q.st.map(s=>s.x||s.c?.join(': ')||'').join(' ').slice(0,120)+' '+q.q:q.q,q.k==='Q'?q.opts[0]:q.k==='O'?q.items.join(' '):q.ok[0]);
  if(q.id&&find(q.id))save(p=>{p.x=p.x.filter(i=>i!==q.id);if(!ok)p.x=[q.id,...p.x].slice(0,60);});
 }
 function body(x,i){
  const q=x.q,fb=(ok,t)=>'<div class="fb '+(ok?'ok':'no')+'" role="status">'+t+'</div>';let h=stim(q.st)+'<h2 class="lgq">'+esc(q.q)+'</h2>';
  if(q.k==='Q'){const show=x.end&&(!run.exam||run.over);h+='<div class="opts">'+x.ord.map((o,j)=>'<button class="opt'+(show?(o===0?' ok':x.v===o?' no':''):x.v===o?' sel':'')+'" data-lg="pick" data-i="'+i+'" data-v="'+o+'" '+(x.v===o?'aria-pressed="true" ':'')+(show?'disabled':'')+'><b class="lgl">'+'ABCDE'[j]+'</b> '+esc(q.opts[o])+'</button>').join('')+'</div>';if(show)h+=fb(x.ok,(x.ok?'Doğru. ':(x.v==null?'Boş bırakıldı. ':'')+'Doğru cevap: <b>'+esc(q.opts[0])+'</b><br>')+esc(q.why));}
  else if(q.k==='O'){const long=q.items.some(t=>t.length>24)?' long':'',chip=(t,k)=>'<button class="wchip" data-lg="'+k+'" data-v="'+t+'" '+(x.end?'disabled':'')+'>'+esc(q.items[t])+'</button>';
   h+='<div class="wline'+long+'" aria-label="Cevabın">'+(x.sel.length?x.sel.map(t=>chip(t,'back')).join(''):'<span class="muted">Parçalara doğru sırayla dokun. Geri almak için buradan dokun.</span>')+'</div><div class="wpool'+long+'">'+x.pool.filter(t=>!x.sel.includes(t)).map(t=>chip(t,'put')).join('')+'</div>'+
    (x.end?fb(x.ok,x.ok?'Doğru sıra.':'Doğru sıra: '+(long?q.items.map(esc).join('<br>'):esc(q.items.join(' ')))):(x.sel.length===q.items.length?'<button class="btn" data-lg="check">Kontrol et</button>':'')+(x.tries?fb(false,'Henüz değil. Bir kez daha dene.')+'<button class="btn sm alt" data-lg="show">Cevabı göster</button>':''));}
  else h+=x.end?fb(x.ok,(x.ok?'Doğru: ':'Doğru cevap: ')+'<b>'+esc(q.ok[0])+'</b><br>'+esc(q.why)):'<form data-lgf class="row"><input class="gapin" id="lgin" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Boşluğa gelecek sözcük" placeholder="Cevabını yaz"><button class="btn">Kontrol et</button></form>'+(x.tries?fb(false,'Henüz değil. Bir kez daha dene.')+'<button class="btn sm alt" data-lg="show">Cevabı göster</button>':'');
  return h;
 }
 const time=()=>{const s=Math.floor(((run.t1||Date.now())-run.t0)/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
 function quizPage(){
  const r=run,head=crumb(r.backTitle||(r.back==='lgs'?'LGS İngilizce':'Üniteye dön'),r.back)+'<h1>'+esc(r.title)+'</h1>';
  if(!r.qs.length)return head+'<p>Burada çözülecek yanlışın yok.</p>'+a('LGS sayfasına dön','lgs');
  if(r.over){
   const ok=r.qs.filter(x=>x.ok).length,empty=r.exam?r.qs.filter(x=>x.v==null).length:0,no=r.qs.length-ok-empty,p=Math.round(ok/r.qs.length*100);
   return head+'<div class="qcard"><div class="stat">'+(r.exam&&r.pen?String(net(ok,no,r.pen)).replace('.',',')+' net':ok+' / '+r.qs.length)+'</div><p>'+(r.exam?ok+' doğru · '+no+' yanlış · '+empty+' boş · süre '+time():'%'+p+(p>=80?' · Çok iyi, bu konu oturmuş.':p>=50?' · İyi gidiyorsun. Yanlışlarına bir daha bak.':' · Konu anlatımını bir daha okuyup yeniden dene.'))+'</p><div class="row">'+(r.next?a(r.next[0],r.next[1]):'')+'<button class="btn alt" data-lg="again">Yeniden çöz</button>'+(r.spec?a('Deneme sayfası',r.back,1):a('LGS sayfası','lgs',1))+'</div></div>'+(r.spec?'<div class="qcard sec"><h3>Bölüm bölüm</h3>'+[...new Set(r.qs.map(x=>topicName(x.q)))].map(t=>{const l=r.qs.filter(x=>topicName(x.q)===t),o=l.filter(x=>x.ok).length;return '<div class="tp-top"><b>'+esc(t)+'</b><span>'+o+' / '+l.length+'</span><span class="tp-bar"><i class="'+(o/l.length<.5?'lo':o/l.length<.75?'mid':'')+'" style="width:'+Math.max(3,Math.round(o/l.length*100))+'%"></i></span></div>';}).join('')+'</div>':'')+
    (r.exam?'<h2 class="sec">Çözümler</h2><div class="wexs">'+r.qs.map((x,i)=>'<div class="qcard"><p class="n">Soru '+(i+1)+' · '+esc(topicName(x.q).replace(/^LGS /,''))+'</p>'+body(x,i)+'</div>').join('')+'</div>'
     :r.qs.some(x=>!x.ok)?'<h2 class="sec">Yanlış yaptıkların</h2><div class="wwrong">'+r.qs.filter(x=>!x.ok).map(x=>'<div><p>'+esc(x.q.q)+'</p><p class="g"><span aria-label="Doğru">✓</span> '+esc(x.q.k==='Q'?x.q.opts[0]:x.q.k==='O'?x.q.items.join(' '):x.q.ok[0])+'</p>'+(x.q.why?'<p class="muted">'+esc(x.q.why)+'</p>':'')+'</div>').join('')+'</div>':'');
  }
  const x=r.qs[r.i],lastQ=r.i===r.qs.length-1,left=r.qs.filter(y=>y.v==null).length;
  return head+'<div class="quiz">'+(r.exam?'<div class="row" style="justify-content:space-between"><span class="muted">'+(r.qs.length-left)+' / '+r.qs.length+' işaretlendi</span><span class="chip">Süre <b id="lgtime">'+time()+'</b></span></div><nav class="lgn" aria-label="Sorular">'+r.qs.map((y,i)=>'<button data-lg="go" data-v="'+i+'" class="'+(y.v!=null?'on':'')+(i===r.i?' cur':'')+'" aria-label="Soru '+(i+1)+(y.v!=null?', işaretlendi':'')+'"'+(i===r.i?' aria-current="true"':'')+'>'+(i+1)+'</button>').join('')+'</nav>'
    :'<div class="prog">'+r.qs.map((y,i)=>'<i class="'+(y.end?(y.ok?'ok':'no'):i===r.i?'cur':'')+'"></i>').join('')+'</div>')+
   '<div class="qcard"><span class="chip">Soru '+(r.i+1)+' / '+r.qs.length+'</span>'+body(x,r.i)+'<div class="row" style="margin-top:14px">'+
   (r.exam?(r.i?'<button class="btn alt" data-lg="go" data-v="'+(r.i-1)+'">‹ Önceki</button>':'')+(lastQ?'':'<button class="btn'+(x.v==null?' alt':'')+'" data-lg="go" data-v="'+(r.i+1)+'">Sonraki ›</button>')+(lastQ||!left?'<button class="btn" data-lg="finish">'+(r.sure?left+' soru boş. Yine de bitir':'Denemeyi bitir')+'</button>':'')
    :x.end?'<button class="btn" id="lgnext" data-lg="next">'+(lastQ?'Sonucu gör':'Sonraki soru')+'</button>':'')+'</div></div></div>';
 }
 function draw(top){app.innerHTML=quizPage();clearInterval(clock);if(run.exam&&!run.over)clock=setInterval(()=>{const el=document.getElementById('lgtime');if(el&&run)el.textContent=time();else clearInterval(clock);},1000);if(top)window.scrollTo(0,0);}
 function settle(x,ok){x.end=true;x.ok=ok;answerSound?.(ok);note(x,ok);draw();const n=document.getElementById('lgnext');n?.focus({preventScroll:true});n?.scrollIntoView?.({block:'nearest'});}
 function finish(){
  const r=run;r.over=true;r.t1=Date.now();const ok=r.qs.filter(x=>x.ok).length;
  if(r.exam){const no=r.qs.filter(x=>x.v!=null&&!x.ok).length,v=net(ok,no,r.pen);r.qs.forEach(x=>{x.end=true;note(x,x.ok);});if(r.spec)r.spec.onDone?.({ok,no,net:v,total:r.qs.length});else save(p=>{if(!p.e[r.n]||p.e[r.n].net<v)p.e[r.n]={net:v,ok,no};});}
  else if(r.step)save(p=>{const o=p.u[r.n]=p.u[r.n]||{},v=Math.round(ok/r.qs.length*100);o[r.step]=Math.max(o[r.step]||0,v);});
  doneSound?.();draw(true);
 }
 function route(){
  const h=location.hash.slice(1);if(!/^lgs(?:$|-)/.test(h))return false;
  const m=h.match(/^lgs-([a-z]+)(?:\/(\d+))?$/),k=m?.[1],u=m&&unit(m[2]);let html='';
  if(m&&(['mix','wrong','exam'].includes(k)||u&&['wordquiz','readquiz','practice','test'].includes(k))){
   const token=k+'/'+(m[2]||'');if(run?.token!==token)run=start(token);
   if(run){draw(true);tab();return true;}
  }
  run=null;clearInterval(clock);
  html=k==='tips'?tipsPage():u&&k==='unit'?unitPage(u):u&&k==='words'?wordsPage(u):u&&k==='learn'?learnPage(u):u&&k==='read'?readPage(u):home();
  app.innerHTML=html;tab();window.scrollTo(0,0);return true;
 }
 const state=()=>({v:run.qs.map(x=>x.v),i:run.i,s:Math.floor((Date.now()-run.t0)/1000)});
 /** Deneme oluşturucunun hazırladığı sınav: spec={token,title,back,backTitle,items,pen,saved,onChange,onDone} */
 function custom(spec){
  const r={token:spec.token,kind:'exam',title:spec.title,back:spec.back,backTitle:spec.backTitle,exam:true,pen:spec.pen,spec,qs:spec.items.map(prep),i:0,over:false,t0:Date.now(),sure:false},s=spec.saved;
  if(s&&Array.isArray(s.v)&&s.v.length===r.qs.length){s.v.forEach((v,i)=>{const x=r.qs[i];if(Number.isInteger(v)&&v>=0&&v<x.q.opts.length){x.v=v;x.ok=v===0;}});r.i=Math.min(r.qs.length-1,Math.max(0,s.i|0));r.t0-=(s.s|0)*1000;}
  startSound?.();return r;
 }
 function play(spec){if(run?.token!==spec.token)run=custom(spec);draw(true);tab();}
 const tab=()=>document.querySelectorAll('#tabs a').forEach(x=>x.classList.toggle('on',x.dataset.t==='learn'));
 if(typeof document!=='undefined'){
  document.addEventListener('click',e=>{
   const b=e.target.closest?.('[data-lg]');if(!b)return;const k=b.dataset.lg,v=+b.dataset.v;
   if(k==='hide'){hide=!hide;const y=window.scrollY;route();window.scrollTo(0,y);return;}
   if(k==='peek'){const s=document.createElement('span');s.textContent=b.dataset.v;b.replaceWith(s);return;}
   if(k==='read'){save(p=>{(p.u[v]=p.u[v]||{}).l=1;});location.hash='#lgs-read/'+v;return;}
   if(!run)return;
   if(k==='again'){run=run.spec?custom({...run.spec,saved:null}):start(run.token);draw(true);return;}
   if(run.over)return;const x=run.qs[run.i],q=x.q;
   if(k==='go'){run.i=v;run.sure=false;draw(true);questionSound?.();return;}
   if(k==='finish'){if(run.qs.some(y=>y.v==null)&&!run.sure){run.sure=true;draw();return;}finish();return;}
   if(k==='next'&&x.end){if(run.i===run.qs.length-1)finish();else{run.i++;draw(true);questionSound?.();}return;}
   if(x.end)return;
   if(k==='pick'){x.v=v;if(run.exam){x.ok=v===0;run.sure=false;draw();run.spec?.onChange?.(state());}else settle(x,v===0);}
   else if(k==='put'){x.sel.push(v);draw();}
   else if(k==='back'){x.sel=x.sel.filter(t=>t!==v);draw();}
   else if(k==='check'){const ok=x.sel.every((t,i)=>q.items[t]===q.items[i]);if(ok)settle(x,!x.tries);else{x.tries++;answerSound?.(false);draw();}}
   else if(k==='show')settle(x,false);
  });
  document.addEventListener('submit',e=>{
   if(!e.target.closest?.('[data-lgf]')||!run)return;e.preventDefault();const x=run.qs[run.i],t=norm(document.getElementById('lgin').value);if(!t||x.end)return;
   if(x.q.ok.some(o=>norm(o)===t))settle(x,!x.tries);else{x.tries++;answerSound?.(false);draw();document.getElementById('lgin')?.focus();}
  });
 }
 return {route,data,play,stim,leave(){run=null;clearInterval(clock);},button:'<a class="btn" href="#lgs">🎯 LGS İngilizce</a>'};
}
return {parse,net,norm,wordQuiz,STEPS,create};
});
