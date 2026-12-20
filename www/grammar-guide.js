(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKGRAMMAR=api;})(typeof window!=='undefined'?window:null,function(){
'use strict';
const stages=['beginner','intermediate','advanced'];
const names={beginner:'Beginner',intermediate:'Intermediate',advanced:'Advanced'};
const stage=lv=>['Pre-A1','A1','A2'].includes(lv)?'beginner':['C1','C2'].includes(lv)?'advanced':'intermediate';
const bookNames=['Zamanlar','Zamirler','Modallar ve benzer yapılar','Etken, edilgen ve causative','Sıfatlar, zarflar ve karşılaştırma','Relative clauses','Conditionals ve wishes','Bağlaçlar ve geçişler I','Bağlaçlar ve geçişler II','Gerund, infinitive ve participles','Noun clauses ve reported speech','Determiners, quantifiers ve tag questions'];
function build(source,units,lang){
 const topics=new Map(),entries=[],used=new Set(),books=bookNames.map((title,i)=>({id:i+1,title,entries:[]}));
 for(const u of units.filter(u=>!u.track))for(const t of u.topics||[])if(!t.test&&t.rules&&t.id)topics.set(u.id+':'+t.id,{u,t});
 if(lang!=='it'){
  let book=0;
  for(const line of source.trim().split('\n')){
   if(!line)continue;
   if(line[0]==='@'){book=Number(line.slice(1).split('|')[0]);continue;}
   const [lv,ref,title,rule,form,example,tr]=line.split('|'),parent=topics.get(ref);
   if(!parent)throw Error('Grammar reference missing: '+ref);
   const b=books[book-1];if(!b||!tr)throw Error('Invalid grammar entry '+line);
   const e={id:'b'+book+'-'+b.entries.length,book,lv,title,rule,form,example,tr,ref,...parent};
   b.entries.push(e);entries.push(e);used.add(ref);
  }
 }
 for(const [ref,{u,t}] of topics){
  if(used.has(ref))continue;
  entries.push({id:'t-'+ref.replace(':','-'),book:0,lv:t.lv||'B1',title:t.title,ref,u,t});
 }
 return {entries,books,byId:new Map(entries.map(e=>[e.id,e]))};
}
function create({app,esc,lang,units,source,sayBtn}){
 const catalog=build(source,units,lang);
 const link=(label,path,cls='btn alt')=>'<a class="'+cls+'" href="#grammar'+(path?'/'+path:'')+'">'+esc(label)+'</a>';
 const card=e=>'<a class="card unit" href="#grammar/entry/'+e.id+'"><span class="chip">'+esc(e.lv)+'</span><h3>'+esc(e.title)+'</h3><p>'+esc(e.u.title)+'</p></a>';
 function list(entries){return '<div class="grid">'+entries.map(card).join('')+'</div>';}
 function home(){
  return '<h1>Grammar Learn</h1><p class="muted">Konu anlatımları, yapılar, örnekler, sık yapılan hatalar ve alıştırmalar.</p><div class="grid">'+
   stages.map(s=>'<a class="card unit" href="#grammar/'+s+'"><h2>'+names[s]+'</h2><p>'+catalog.entries.filter(e=>stage(e.lv)===s).length+' konu</p></a>').join('')+'</div>'+
   (lang==='en'?'<h2>Kitap ünitelerine göre</h2><div class="grid">'+catalog.books.map(b=>'<a class="card unit" href="#grammar/book/'+b.id+'"><span class="chip">Unit '+b.id+'</span><h3>'+esc(b.title)+'</h3><p>'+b.entries.length+' alt konu</p></a>').join('')+'</div>':'');
 }
 function stagePage(s){
  const es=catalog.entries.filter(e=>stage(e.lv)===s);
  return link('Grammar Learn','')+'<h1>'+names[s]+'</h1><div class="row sec">'+stages.map(x=>link(names[x],x,x===s?'btn':'btn alt')).join('')+'</div>'+
   [...new Set(es.map(e=>e.book))].sort((a,b)=>a-b).map(b=>'<section class="sec"><h2>'+(b?'Unit '+b+' · '+esc(catalog.books[b-1].title):'Diğer gramer konuları')+'</h2>'+list(es.filter(e=>e.book===b))+'</section>').join('');
 }
 function bookPage(n){
  const b=catalog.books[n-1];if(!b||lang!=='en')return home();
  return link('Grammar Learn','')+'<h1>Unit '+n+' · '+esc(b.title)+'</h1>'+list(b.entries);
 }
 function entry(e){
  if(!e)return home();const t=e.t,htmlRules=(t.rules||[]).map(r=>'<li>'+r+'</li>').join('');
  return link('Grammar Learn','')+' '+link(names[stage(e.lv)],stage(e.lv))+(e.book?' '+link('Unit '+e.book,'book/'+e.book):'')+
   '<h1>'+esc(e.title)+' <span class="chip">'+esc(e.lv)+'</span></h1>'+
   (e.rule?'<section class="sec qcard"><h2>Konu anlatımı</h2><p>'+esc(e.rule)+'</p><p><code>'+esc(e.form)+'</code></p><p><b>'+esc(e.example)+'</b> '+sayBtn(e.example)+'<br>'+esc(e.tr)+'</p></section>':'')+
   '<section class="sec"><h2>Ayrıntılı kurallar</h2><ul class="rules">'+htmlRules+'</ul></section>'+
   (t.form?.length?'<section class="sec"><h2>Yapı tablosu</h2><div class="scroll"><table><thead><tr><th>Biçim</th><th>Yapı</th><th>Örnek</th></tr></thead><tbody>'+t.form.map(f=>'<tr><td>'+esc(f[0])+'</td><td><code>'+esc(f[1])+'</code></td><td>'+esc(f[2])+'</td></tr>').join('')+'</tbody></table></div></section>':'')+
   '<section class="sec"><h2>Örnekler</h2><ul class="ex">'+(t.ex||[]).map(x=>'<li>'+sayBtn(x[0])+'<span><b>'+esc(x[0])+'</b><span class="tr">'+esc(x[1])+'</span></span></li>').join('')+'</ul></section>'+
   (t.mist?.length?'<section class="sec"><h2>Sık yapılan hatalar</h2><ul class="ex">'+t.mist.map(x=>'<li><span><s>'+esc(x[0])+'</s><br>✓ '+esc(x[1])+'</span></li>').join('')+'</ul></section>':'')+
   (t.tip?'<p class="qcard">'+esc(t.tip)+'</p>':'')+
   '<div class="row sec"><a class="btn" href="#q-'+esc(t.id)+'">Alıştırma çöz</a><a class="btn alt" href="#t-'+esc(t.id)+'">Mevcut konu sayfası</a></div>';
 }
 function route(){
  const h=location.hash.slice(1);if(h!=='grammar'&&!h.startsWith('grammar/'))return false;
  const [,mode,id]=h.split('/');
  app.innerHTML=mode&&stages.includes(mode)?stagePage(mode):mode==='book'?bookPage(Number(id)):mode==='entry'?entry(catalog.byId.get(id)):home();
  document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t==='learn'));window.scrollTo(0,0);return true;
 }
 return {route,catalog};
}
return {stages,names,stage,bookNames,build,create};
});