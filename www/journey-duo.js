(function(r,f){const a=f();if(typeof module==='object'&&module.exports)module.exports=a;if(r)r.SPKJDUO=a;})(typeof window!=='undefined'?window:null,function(){
'use strict';
function shuffle(a,r=Math.random){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function rounds(sections,lang,s,u,n,r=Math.random){
 const sec=sections[s];if(!sec)return [];
 const transLang=lang==='tr'?'en':'tr';
 const pool=(u<0?sec.units:[sec.units[u]]).filter(Boolean).flatMap(x=>x.pairs);
 const unique=[...new Map(pool.map(p=>[p[lang],p])).values()],translations=[...new Set(unique.map(p=>p[transLang]))];
 if(translations.length<2)return [];
 return shuffle(unique,r).slice(0,n).map(p=>{
  const wrong=shuffle(translations.filter(t=>t!==p[transLang]),r).slice(0,3),options=shuffle([p[transLang],...wrong],r);
  return {target:p[lang],options,correct:options.indexOf(p[transLang])};
 });
}
function points(correct,elapsed,limit=20000){return correct?100+Math.max(0,Math.round(50*(1-Math.max(0,Math.min(limit,elapsed))/limit))):0;}
function create({app,sections,lang,esc}){
 let game=null,timer=null,deadline=0,started=0;
 const stop=()=>{clearInterval(timer);timer=null;};
 const link='<a class="btn alt" href="#journey">‹ Journey</a>';
 function setup(){return '<div class="j-wrap"><h1>Journey · Two Player</h1><p>İki oyuncu aynı soruyu kendi ekranında yanıtlar. Doğru cevap ve hız puan getirir.</p>'+link+
 '<div class="qcard"><label>Oyuncu 1 <input id="jd-p1" maxlength="24" value="Player 1"></label><label>Oyuncu 2 <input id="jd-p2" maxlength="24" value="Player 2"></label>'+
 '<label>Bölüm <select id="jd-s">'+sections.map((s,i)=>'<option value="'+i+'">'+esc(s.level)+' · '+(s.part+1)+'</option>').join('')+'</select></label>'+
 '<label>Ünite <select id="jd-u"></select></label><label>Soru sayısı <select id="jd-n"><option>5</option><option selected>10</option><option>15</option><option>20</option></select></label>'+
 '<button class="btn" data-jd="start">Yarışı başlat</button><p id="jd-msg" role="status"></p></div></div>';}
 function units(){const s=+document.getElementById('jd-s').value,sec=sections[s]||sections[0];document.getElementById('jd-u').innerHTML='<option value="-1">'+(lang==='tr'?'Whole section':'Tüm bölüm')+'</option>'+sec.units.map((u,i)=>'<option value="'+i+'">'+(i+1)+' · '+esc(u.title[lang])+'</option>').join('');}
 function render(){
  if(!game){app.innerHTML=setup();units();document.getElementById('jd-s').onchange=units;return;}
  if(game.i>=game.qs.length){stop();app.innerHTML='<div class="j-wrap"><h1>Yarış tamamlandı</h1><div class="qcard">'+game.names.map((n,i)=>'<p><b>'+esc(n)+'</b> · '+game.scores[i]+' puan</p>').join('')+'<h2>'+esc(game.scores[0]===game.scores[1]?'Berabere':game.names[game.scores[0]>game.scores[1]?0:1])+'</h2></div><button class="btn" data-jd="restart">Yeniden oyna</button> '+link+'</div>';return;}
  const q=game.qs[game.i],finished=game.picks.every(x=>x!==null)||Date.now()>=deadline;
  app.innerHTML='<div class="j-wrap"><div class="j-summary"><b>Two Player · '+(game.i+1)+' / '+game.qs.length+'</b><span id="jd-time"></span></div>'+
   '<h2>'+esc(q.target)+'</h2><p>'+(lang==='tr'?'Choose the English meaning.':'Türkçe karşılığını seçin.')+'</p><div class="jd-split">'+game.names.map((name,p)=>'<section class="qcard jd-panel"><h2>'+esc(name)+'</h2><b>'+game.scores[p]+' puan</b>'+
   game.options[p].map((o,i)=>'<button class="btn alt jd-option" data-jd-player="'+p+'" data-jd-option="'+i+'" '+(game.picks[p]!==null||finished?'disabled':'')+'>'+esc(o)+'</button>').join('')+
   (game.picks[p]!==null?'<p role="status">Cevap kilitlendi.</p>':'')+'</section>').join('')+'</div>'+
   (finished?'<div class="qcard" role="status"><b>Doğru cevap · '+esc(q.options[q.correct])+'</b>'+game.names.map((n,p)=>'<p>'+esc(n)+' · +'+game.gains[p]+'</p>').join('')+'<button class="btn" data-jd="next">Devam</button></div>':'')+'<p>'+link+'</p></div>';
  tick();
 }
 function tick(){const el=document.getElementById('jd-time');if(el)el.textContent=Math.max(0,Math.ceil((deadline-Date.now())/1000))+' sn';}
 function finish(){if(!game||game.done)return;game.done=true;stop();const q=game.qs[game.i];
  game.gains=game.picks.map((v,p)=>{const ok=v!==null&&game.options[p][v]===q.options[q.correct];return points(ok,game.times[p]||20000);});
  const first=[0,1].filter(p=>game.gains[p]>0).sort((a,b)=>game.times[a]-game.times[b])[0];
  if(first!==undefined)game.gains[first]+=25;const correct=game.gains.filter(v=>v>0).length;if(correct===0)window.SPKAPP?.playFail?.();else window.SPKAPP?.playPoints?.();game.gains.forEach((v,i)=>game.scores[i]+=v);render();
 }
 function round(){if(game.i===0)window.SPKAPP?.playStartQ?.();else window.SPKAPP?.playNewQ?.();game.picks=[null,null];game.times=[null,null];game.done=false;game.gains=[0,0];const q=game.qs[game.i];game.options=[shuffle(q.options),shuffle(q.options)];started=Date.now();deadline=started+20000;stop();timer=setInterval(()=>{tick();if(Date.now()>=deadline)finish();},200);render();}
 function route(){const h=location.hash;if(h!=='#jduo')return false;if(!game)render();else render();window.scrollTo(0,0);return true;}
 document.addEventListener('click',e=>{if(location.hash!=='#jduo')return;const b=e.target.closest('[data-jd],[data-jd-player]');if(!b)return;
  if(b.dataset.jd==='start'){const s=+document.getElementById('jd-s').value,u=+document.getElementById('jd-u').value,n=+document.getElementById('jd-n').value,qs=rounds(sections,lang,s,u,n);
   if(!qs.length){document.getElementById('jd-msg').textContent='Bu ünitede yeterli seçenek yok.';return;}
   game={names:[1,2].map(i=>document.getElementById('jd-p'+i).value.trim()||'Player '+i),qs,i:0,scores:[0,0]};round();}
  else if(b.dataset.jd==='restart'){stop();game=null;render();}
  else if(b.dataset.jd==='next'&&game?.done){game.i++;if(game.i>=game.qs.length){window.SPKAPP?.playDone?.();render();}else round();}
  else if(b.dataset.jdPlayer!==undefined&&game&&!game.done){if(Date.now()>=deadline){finish();return;}const p=+b.dataset.jdPlayer,i=+b.dataset.jdOption;if(game.picks[p]!==null)return;game.picks[p]=i;game.times[p]=Date.now()-started;if(game.picks.every(x=>x!==null))finish();else render();}
 });
 window.addEventListener('hashchange',()=>{if(location.hash!=='#jduo'){stop();game=null;}});
 return {route};
}
return {shuffle,rounds,points,create};
});