(function () {
  'use strict';
  const C = window.SPKVERSECORE;
  const key = 'spk-grammar-verse-v1';
  const initial = () => ({tokens:0, total:0, day:'', week:'', weekly:0, skin:'ember', unlocked:['ember'], wins:[], history:[], league:[]});
  function read() {
    try { return {...initial(), ...JSON.parse(localStorage.getItem(key))}; }
    catch { return initial(); }
  }
  let progress = read(), round = null, bracket = null;
  const app = () => document.getElementById('verse');
  const e = value => String(value).replace(/[&<>"']/g, x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[x]);
  const audio = name => window.SPKAPP?.[name]?.();
  function save() {
    try { localStorage.setItem(key,JSON.stringify(progress)); }
    catch { /* The current session is still playable. */ }
  }
  const button = (name, label, extra = '') => '<button type="button" data-verse="'+name+'" '+extra+'>'+label+'</button>';
  const roomLinks = mode => '<div class="verse-room-links"><a href="#grammar-verse-play/'+mode+'/host">Oda Aç</a><a href="#grammar-verse-play/'+mode+'/join">Kodla Katıl</a></div>';
  const topicInputs = () => '<fieldset><legend>Konular</legend><div class="verse-topics">'+Object.entries(C.topics).map(([id,title])=>'<label><input type="checkbox" name="topic" value="'+id+'"> '+title+'</label>').join('')+'</div></fieldset>';
  function paint(content, focus = true) {
    const root = app();
    if (!root) return;
    root.style.setProperty('--verse-accent', C.skins.find(x=>x.id===progress.skin)?.hue || C.skins[0].hue);
    root.innerHTML = '<nav class="verse-nav" aria-label="Grammar Verse"><a data-verse="home" href="#grammar-verse">Grammar Verse</a><span>'+progress.tokens+' jeton</span></nav>'+content;
    if (focus) root.querySelector('h1,h2')?.focus({preventScroll:true});
  }
  const title = t => '<h1 tabindex="-1">'+t+'</h1>';
  const card = (title, text, action, label) => '<article class="verse-card"><h2>'+title+'</h2><p>'+text+'</p>'+button(action,label)+'</article>';
  function home() {
    progress=read();
    const daily = progress.day === C.day();
    const weekly = progress.week === C.week() ? progress.weekly : 0;
    paint('<header class="verse-hero"><div>'+title('Grammar Verse')+'<p>3D oyunları tek cihazda oyna veya arkadaşlarını oda koduyla davet et.</p></div><div class="verse-emblem" aria-hidden="true"><span></span></div></header>'+
      '<section aria-label="3D oyunlar">'+window.SPKVERSEARCADE.cards(e)+'</section>'+
      '<h2>Sınıf ve antrenman</h2><div class="verse-grid">'+card('Boss Battles','İngilizce sorularıyla boss’u yen.','boss','Boss Battles’a gir')+
      card('Practice Arena','Tek başına, süre sınırı olmadan konu seç ve çalış.','practice','Antrenman yap')+
      card('Live Code','Öğretmen kodu oluşturur, öğrenciler telefonlarından cevap verir.','online','Çevrimiçi oyna')+
      card('Günlük Görev',daily?'Bugünün ödülünü aldın. Tekrar antrenman yapabilirsin.':'5 sorudan en az 4’ünü doğru yap ve 15 jeton kazan.','daily','Görevi aç')+
      card('Turnuva','Akıllı tahtada 8 takımla çeyrek finalden finale ilerle.','bracket','Turnuva kur')+
      card('Season Pass','Bu hafta '+weekly+' doğru. 10, 25 ve 50 doğruda jeton ödülü.','season','Ödülleri gör')+
      card('Replay & Review','Son oyunlarını ve yanlış cevap açıklamalarını tekrar aç.','history','Sonuçları aç')+
      card('Sınıf Ligi','Bu cihazda oynanan turnuva maçlarının takım sıralaması.','league','Sıralamayı gör')+'</div>');
  }
  function setup(mode) {
    const boss = mode === 'boss';
    paint(title(boss?'Boss Battles':'Practice Arena')+roomLinks(mode)+'<form class="verse-card" data-setup="'+mode+'">'+
      (boss?'<label>Rakip <select name="boss">'+C.bosses.map(x=>'<option value="'+x.id+'">'+x.name+' · '+x.hp+' HP</option>').join('')+'</select></label><p>Her üçüncü ardışık doğru cevap iki hasar verir. Yanlış cevapta bir can gider.</p>':'<p>Cevabından sonra kuralı oku. Süre sınırı yok.</p>')+
      topicInputs()+'<p>Seçim boşsa tüm konular kullanılır.</p><button>Başlat</button></form>');
  }
  function begin(mode, data = new FormData()) {
    const boss = C.bosses.find(x=>x.id===data.get('boss'))||C.bosses[0];
    const daily = mode === 'daily';
    const today = C.day();
    let seed = Number(today.replaceAll('-',''));
    const rng = daily ? ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;} : Math.random;
    const selected = data.getAll('topic');
    let deck = C.questions(selected,rng);
    if (daily || mode === 'practice') deck=deck.slice(0,daily?5:10);
    else if (deck.length < boss.hp) {
      paint(title('Boss Battles')+'<p role="alert">Bu rakip için en az '+boss.hp+' farklı soru gerekli. Daha fazla konu seç.</p>'+button('boss','Konu seç'));
      return;
    }
    round = C.createRound(mode,deck,boss);
    round.day = today;
    audio('playStartQ'); play();
  }
  function meter(label, current, total) {
    return '<label class="verse-meter">'+label+' <b>'+current+' / '+total+'</b><progress value="'+current+'" max="'+total+'"></progress></label>';
  }
  function choices(q, action, feedback, selected) {
    return '<div class="verse-options">'+q.choices.map((choice,i)=>{
      const style = feedback ? (choice===q.answer?' is-right':choice===selected?' is-wrong':'') : '';
      return button(action, '<span>'+String.fromCharCode(65+i)+'</span> '+e(choice),'data-choice="'+i+'" class="verse-option'+style+'"'+(feedback?' disabled':''));
    }).join('')+'</div>';
  }
  function play() {
    const q = round.deck[round.index];
    const last = round.log.at(-1);
    const isBoss = round.mode==='boss';
    paint(title(isBoss?round.boss.name:round.mode==='daily'?'Günlük Görev':'Practice Arena')+roomLinks(round.mode)+
      (isBoss?'<div class="verse-boss"><div class="verse-emblem verse-'+round.boss.id+'" aria-hidden="true"><span></span></div><div>'+meter('Rakip',round.hp,round.boss.hp)+meter('Sen',round.life,round.boss.life)+'<p>Seri: '+round.chain+'</p></div></div>':'')+
      '<section class="verse-card"><p class="verse-overline">'+e(C.topics[q.topic])+' · '+(round.index+1)+' / '+round.deck.length+'</p><h2>'+e(q.prompt)+'</h2>'+
      choices(q,'answer',round.feedback,last?.choice)+
      (round.feedback?'<div role="status" class="verse-feedback"><strong>'+ (last.ok?'Doğru!':'Doğru cevap: '+e(q.answer))+'</strong><p>'+e(q.explanation)+'</p></div>'+button('next','Devam et'):'')+'</section>');
    if(round.feedback) app()?.querySelector('[data-verse="next"]')?.focus();
  }
  function finish() {
    progress=read();
    const correct = round.log.filter(x=>x.ok).length;
    const previous = progress.week===C.week()?progress.weekly:0;
    progress.week = C.week();
    progress.weekly=previous+correct;
    progress.total+=correct;
    let reward = correct;
    for(const milestone of [10,25,50]) if(previous<milestone && progress.weekly>=milestone) reward+=milestone;
    if(round.outcome==='win'&&!progress.wins.includes(round.boss.id)){progress.wins.push(round.boss.id);reward+=10;}
    if(round.mode==='daily'&&correct>=4&&round.day===C.day()&&progress.day!==round.day){progress.day=round.day;reward+=15;}
    progress.tokens+=reward;
    const name=round.mode==='boss'?round.boss.name:round.mode==='daily'?'Günlük Görev':'Practice Arena';
    const result={name,correct,log:round.log,day:C.day()};
    progress.history=[result,...progress.history].slice(0,12);
    save(); audio(round.outcome==='loss'?'playFail':'playDone');
    paint(title(round.outcome==='win'?'Rakip yenildi':round.outcome==='loss'?'Bir sonraki denemeye':'Tur tamamlandı')+
      '<section class="verse-card"><p>'+correct+' / '+round.log.length+' doğru · +'+reward+' jeton</p>'+review(result)+button('home','Grammar Verse’e dön')+'</section>');
    round=null;
  }
  function review(result) {
    const wrong=result.log.filter(x=>!x.ok);
    if (!wrong.length) return '<p>Bütün cevaplar doğru.</p>';
    return '<ol class="verse-review">'+wrong.map(({question,choice})=>'<li><strong>'+e(question.prompt)+'</strong><p>Senin cevabın: '+e(choice??'Süre doldu')+' · Doğru: '+e(question.answer)+'</p><p>'+e(question.explanation)+'</p></li>').join('')+'</ol>';
  }
  function season() {
    paint(title('Season Pass')+'<p>Haftalık doğru sayısı: '+(progress.week===C.week()?progress.weekly:0)+'</p><div class="verse-grid">'+
      C.skins.map(skin=>'<article class="verse-card"><h2><span class="verse-dot" style="background:'+skin.hue+'"></span>'+skin.label+'</h2>'+
      (progress.skin===skin.id?'<p>Seçili görünüm</p>':button('skin',progress.unlocked.includes(skin.id)?'Kullan':skin.cost+' jetonla aç','data-id="'+skin.id+'"'))+'</article>').join('')+'</div><p role="status" data-verse-status></p>');
  }
  const bracketRoomLinks='<div class="verse-room-links"><a href="#grammar-verse-live/tournament">Oda Aç</a><a href="#grammar-verse-live">Kodla Katıl</a></div>';
  function bracketSetup() {
    paint(title('Tahta Turnuvası')+bracketRoomLinks+'<form class="verse-card" data-bracket><p>Takımlar aynı cihazda sırayla cevaplar. Eşitlikte sonraki tura çıkmak için yeni bir eşleşme oynanır.</p><div class="verse-grid">'+
      Array.from({length:8},(_,i)=>'<label>Takım '+(i+1)+' <input name="team" maxlength="25" required value="Takım '+(i+1)+'"></label>').join('')+
      '</div>'+topicInputs()+'<button>Fikstürü oluştur</button><p role="status" data-verse-status></p></form>');
  }
  function bracketView() {
    const labels=['Çeyrek final','Yarı final','Final'];
    const stages=bracket.stages.map((pairs,i)=>'<section class="verse-card"><h2>'+labels[i]+'</h2>'+
      pairs.map(m=>'<p>'+e(m.teams.join(' / '))+(m.winner?' <b>· '+e(m.winner)+'</b>':'')+'</p>').join('')+'</section>').join('');
    const p=bracket.current;
    if (!p) {
      const champ=bracket.stages[2]?.[0]?.winner;
      paint(title('Turnuva Fikstürü')+bracketRoomLinks+'<div class="verse-grid">'+stages+'</div>'+
        (champ?'<p class="verse-winner">Şampiyon: '+e(champ)+'</p>'+button('league','Sınıf Ligini aç'):button('match','Sonraki maçı aç')));
      return;
    }
    const q=p.deck[p.turn];
    paint(title('Tahta Turnuvası')+bracketRoomLinks+'<p>'+p.match.teams.map((x,i)=>e(x)+' '+p.score[i]).join(' · ')+'</p><section class="verse-card">'+
      (q?'<p>Sıra: <b>'+e(p.match.teams[p.turn%2])+'</b></p><h2>'+e(q.prompt)+'</h2>'+choices(q,'match-answer',!!p.feedback,p.feedback?.choice)+
      (p.feedback?'<p role="status">'+e(q.explanation)+'</p>'+button('match-next','Devam et'):''):'')+'</section>');
    if(p.feedback)app()?.querySelector('[data-verse="match-next"]')?.focus();
  }
  function startMatch() {
    const current=bracket.stages.at(-1);
    const match=current.find(x=>!x.winner);
    bracket.current={match,deck:C.questions(bracket.topics).slice(0,4),turn:0,score:[0,0],feedback:null};
    audio('playStartQ');bracketView();
  }
  function nextMatchTurn() {
    const p=bracket.current;
    if(!p?.feedback)return;
    p.turn++;p.feedback=null;
    if(p.turn<p.deck.length){audio('playNewQ');return bracketView();}
    bracket.current=null;
    if(p.score[0]!==p.score[1]){
      const winningIndex=p.score[0]>p.score[1]?0:1;
      p.match.winner=p.match.teams[winningIndex];
      progress=read();
      progress.league=[...progress.league,p.match.teams.map((name,i)=>({name,points:p.score[i],won:i===winningIndex}))].slice(-100);
      save();audio('playDone');
      const last=bracket.stages.at(-1);
      if(last.length>1&&last.every(x=>x.winner))bracket.stages.push(last.filter((_,i)=>i%2===0).map((x,i)=>({teams:[x.winner,last[i*2+1].winner]})));
    } else {
      paint(title('Maç berabere')+'<p>Eşleşme yeni sorularla yeniden oynanacak.</p>'+button('match','Tekrar oyna'));
      return;
    }
    bracketView();
  }
  function actions(event) {
    const b=event.target.closest('[data-verse]');
    if(!b)return;
    const action=b.dataset.verse;
    if(action==='home'){event.preventDefault();home();}
    else if(action==='boss'||action==='practice')setup(action);
    else if(action==='daily')begin(action);
    else if(action==='season')season();
    else if(action==='online')location.hash='grammar-verse-live';
    else if(action==='arcade')location.hash='grammar-verse-arcade';
    else if(action==='history')paint(title('Replay &amp; Review')+(progress.history.length?progress.history.map(x=>'<details class="verse-card"><summary>'+e(x.name)+' · '+e(x.day)+' · '+x.correct+' / '+x.log.length+'</summary>'+review(x)+'</details>').join(''):'<p>Henüz tamamlanan oyun yok.</p>'));
    else if(action==='answer'&&round){
      const choice=round.deck[round.index].choices[Number(b.dataset.choice)];
      if(C.answer(round,choice)){audio(round.log.at(-1).ok?'playOk':'playFail');play();}
    } else if(action==='next'&&round&&C.advance(round)){if(round.outcome)finish();else{audio('playNewQ');play();}}
    else if(action==='skin'){
      const skin=C.skins.find(x=>x.id===b.dataset.id);if(!skin)return;
      if(!progress.unlocked.includes(skin.id)){
        if(progress.tokens<skin.cost){app().querySelector('[data-verse-status]').textContent='Yeterli jeton yok.';return;}
        progress.tokens-=skin.cost;progress.unlocked.push(skin.id);
      }
      progress.skin=skin.id;save();season();
    } else if(action==='bracket'){if(bracket)bracketView();else bracketSetup();}
    else if(action==='match')startMatch();
    else if(action==='match-answer'&&bracket?.current){
      const p=bracket.current,q=p.deck[p.turn];
      if(p.feedback)return;
      const choice=q.choices[Number(b.dataset.choice)];
      p.feedback={choice};
      if(choice===q.answer)p.score[p.turn%2]++;
      audio(choice===q.answer?'playPoints':'playFail');bracketView();
    } else if(action==='match-next')nextMatchTurn();
    else if(action==='league'){
      const names=[...new Set(progress.league.flatMap(m=>m.map(x=>x.name)))];
      paint(title('Sınıf Ligi')+'<p>Bu cihazdaki tahta turnuvaları</p><ol class="verse-card">'+C.standings(names,progress.league).map(x=>'<li>'+e(x.name)+' · '+x.wins+' galibiyet · '+x.points+' puan · '+x.played+' maç</li>').join('')+'</ol>');
    }
  }
  function submit(evt) {
    const form=evt.target;
    if(!form.matches('[data-bracket],[data-setup]'))return;
    evt.preventDefault();
    const data=new FormData(form);
    if(form.dataset.setup)return begin(form.dataset.setup,data);
    const names=data.getAll('team').map(n=>n.trim());
    if(names.some(n=>!n)||new Set(names.map(n=>n.toLocaleLowerCase('tr'))).size!==8){
      form.querySelector('[data-verse-status]').textContent='Sekiz farklı takım adı yaz.';return;
    }
    bracket={topics:data.getAll('topic'),stages:[names.filter((_,i)=>i%2===0).map((n,i)=>({teams:[n,names[i*2+1]]}))],current:null};
    bracketView();
  }
  function mount() {
    const online=location.hash.startsWith('#grammar-verse-play/');
    const live=online||location.hash.startsWith('#grammar-verse-live');
    const root=app();
    if(!root || root.dataset.mounted)return;
    root.dataset.mounted=location.hash;root.dataset.auth=live?String(window.DOGA_CTX?.().authReady)+':'+(window.DOGA_CTX?.().me?.uid||''):'local';
    if(online&&window.SPKVERSEARCADE.handles(location.hash.split('/')[1])){window.SPKVERSEARCADE.mount({root,paint,title,e,audio,meter});return;}
    if(online){window.SPKVERSEONLINE.mount({root,paint,title,e,audio,meter});return;}
    if(live){window.SPKVERSELIVE.mount({root,paint,title,button,topicInputs,e,audio,meter});return;}
    if(location.hash==='#grammar-verse-arcade'||location.hash.startsWith('#grammar-verse-arcade/')){window.SPKVERSEARCADE.mount({root,paint,title,e,audio,meter});return;}
    root.addEventListener('click',actions);root.addEventListener('submit',submit);
    home();
  }
  window.SPKVERSE={view:()=>'<div id="verse"></div>',mount,active:()=>{const root=app();if(!root||root.dataset.mounted!==location.hash)return false;const ctx=window.DOGA_CTX?.();return root.dataset.auth==='local'||root.dataset.auth===String(ctx?.authReady)+':'+(ctx?.me?.uid||'');}};
})();

