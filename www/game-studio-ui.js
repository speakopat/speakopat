(function(root,factory){const a=factory();if(typeof module==='object'&&module.exports)module.exports=a;if(root)root.SPKSTUDIOUI=a;})(typeof window!=='undefined'?window:null,function(){
 'use strict';
 const labels={lp:['❤️','LP Duel','Yanlış cevapta yaşam puanı kaybedilen düello.'],
  'grammar-cards':['🃏','Grammar Cards','Dil bilgisi sorularıyla kart savaşı.'],
  'skills-cards':['🎴','English Skills Cards','Kelime ve genel bilgi kartları.'],
  'speaking-cards':['🗣️','Speaking Cards','Konuşma görevlerini öğretmen değerlendirir.'],
  categories:['✍️','Name, City, Animal, Plant','Harf seç ve kategorilere kelimeler bul.'],
  hangman:['🔤','Hangman','Harfleri tahmin ederek kelimeyi bul.'],
  crossword:['▦','Crossword','İpuçlarıyla kesişen kelimeleri tamamla.'],
  'word-chain':['🔗','Word Chain','Son harfle yeni bir kelime söyle.'],
  'word-ladder':['🪜','Word Ladder','Her adımda bir harfi değiştir.'],
  bingo:['🎯','Word Bingo','Kelimeler çağrıldıkça kartını işaretle.'],
  scramble:['🔀','Word Scramble','Karışık harflerden kelime oluştur.'],
  'word-search':['🔎','Word Search','Tabloda gizli kelimeleri bul.'],
  memory:['🧠','Memory Pairs','Kelimeleri tanımlarıyla eşleştir.'],
  'word-builder':['🧩','Word Builder','Verilen harflerle İngilizce kelimeler üret.'],
  charades:['🎭','Charades','Kelimeyi konuşmadan canlandır.'],
  'tic-tac-toe':['❎','Quiz Tic-tac-toe','Doğru cevapla kare kazan.'],
  'quiz-bowl':['🏅','Quiz Bowl','Takımlar sırayla soruları yanıtlar.']};
 function create({app,esc,store,route,units,speaking,fun,engine,shuffle,sourceOptions,sourceQuestions,sourceWords,playPoints,sourceEngine,answerSound,playNewQ,playDuelQ,playStartQ}){
  const E=engine;let state=null;
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  const mix=a=>shuffle(a.slice());
  const btn=(label,attr,extra='')=>'<button type="button" class="btn '+extra+'" '+attr+'>'+label+'</button>';
  const link=(id)=>'<a class="card" href="#studio-'+id+'"><span style="font-size:1.6em">'+labels[id][0]+'</span><h3>'+esc(labels[id][1])+'</h3><p class="muted">'+esc(labels[id][2])+'</p></a>';
  function hub(){return '<a class="crumb" href="#play">‹ Play</a><h1>Game Studio</h1><p class="muted">Akıllı tahtada aynı ekrandan oynayın. Canlı telefon katılımı ayrı bir seçenek olarak sunulur.</p>'+
   [['LP & card battles',E.categories.slice(0,4)],['Traditional word games',E.categories.slice(4)]].map(([title,ids])=>'<section class="sec"><h2>'+title+'</h2><div class="grid">'+ids.map(link).join('')+'</div></section>').join('')+
   '<section class="sec qcard"><h2>Grammar Verse</h2><p>Boss Battles, Practice Arena ve kodla sınıf yarışları.</p><a class="btn" href="#grammar-verse">Grammar Verse</a></section><section class="sec qcard"><h2>Phone participation</h2><p>Öğrenciler PIN ile canlı quiz veya LP Duel oyununa katılabilir.</p><a class="btn" href="#live" data-studio-live>Set up live game</a></section>';}
  function setup(id){const l=labels[id];return '<a class="crumb" href="#game-studio">‹ Game Studio</a><h1>'+l[0]+' '+esc(l[1])+'</h1><p class="muted">'+esc(l[2])+'</p>'+
   (['grammar-cards','skills-cards','speaking-cards'].includes(id)?'<p><a class="btn alt" href="#live" data-studio-card="'+id.split('-')[0]+'">Play on phones</a></p>':'')+
   '<form id="studio-setup" class="qcard" style="display:grid;gap:12px;max-width:640px"><label>Players or teams, one per line<br><textarea id="studio-names" rows="4" required>Team A\nTeam B</textarea></label>'+
   (E.categories.slice(0,4).includes(id)?'<label>Starting life points <select id="studio-lp"><option>2000</option><option selected>4000</option><option>8000</option></select></label>':'')+
   '<label>İçerik / konu <select id="studio-source">'+(sourceOptions?sourceOptions():'<option value="all">Tüm içerikler</option>')+'</select></label>'+
   (id==='crossword'?'<label>Kelime uzunluğu <select id="studio-length"><option value="mixed">Karışık · 3–12</option><option value="short">Kısa · 3–5</option><option value="medium">Orta · 6–8</option><option value="long">Uzun · 9–12</option></select></label>':'')+
   (id==='categories'?'<label>Başlangıç harfi <select id="studio-letter"><option value="random">Rastgele</option>'+[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(c=>'<option>'+c+'</option>').join('')+'</select></label>':'')+
   '<p class="muted">Oyunu ortak ekrandan yönetin. Konuşma ve açık uçlu cevapları öğretmen değerlendirir.</p><button class="btn">Start game</button><span id="studio-msg" role="status"></span></form>';}
  function legacyQuestions(id){
   if(id==='speaking-cards')return speaking.filter(x=>x.q).map(x=>({text:x.q,manual:true}));
   const qs=[];
   if(id==='grammar-cards'||id==='lp')for(const u of units)for(const t of u.topics)for(const q of t.q||[]){
    if(q[0]==='mc'&&Array.isArray(q[2])&&q[2][q[3]]!=null)qs.push({text:q[1],opts:q[2],right:q[3]});
    else if(q[0]==='gap'&&q[2]?.length)qs.push({text:q[1],answer:q[2][0],manual:true});
   }
   if(id!=='grammar-cards')for(const t of fun?.trivia||[]){if(t[3]&&t[4]?.length)qs.push({text:t[2],opts:[t[3],...t[4]],right:0});}
   return qs;
  }
  function start(id,names,lp,src='all',letter='random',length='mixed'){
   const wordGame=['categories','hangman','crossword','word-chain','word-ladder','bingo','scramble','word-search','memory','word-builder','charades'].includes(id);
   const words=mix(sourceWords(src).filter(w=>/^[a-z]{3,14}$/.test(w[0]))),qs=mix(src==='all'?legacyQuestions(id):sourceQuestions(src));
   const fail=msg=>{document.getElementById('studio-msg').textContent=msg;return false;};
   let cross=[],ladder=[];
   if(wordGame&&id!=='categories'&&!words.length)return fail('Bu konuda uygun tek kelimeler yok. Daha geniş bir konu seç.');
   if(!wordGame&&!qs.length)return fail('Bu konuda uygun soru bulunamadı.');
   if(['memory','bingo','word-search'].includes(id)&&words.length<(id==='memory'?6:9))return fail('Bu oyun için daha geniş bir kelime konusu seç.');
   if(id==='crossword'){const ranges={mixed:[3,12],short:[3,5],medium:[6,8],long:[9,12]};cross=sourceEngine.crossword(words,15,...ranges[length]);if(cross.length<2)return fail('Bu uzunlukta kesişen en az iki kelime gerekli. Konuyu veya uzunluğu değiştir.');}
   if(id==='word-ladder'){ladder=src==='all'?pick(E.ladders):sourceEngine.ladder(words,[]);if(!ladder.length)return fail('Bu konuda uygun kelime merdiveni bulunamadı. Daha geniş bir konu seç.');}
   state={id,names,lp,src,letterChoice:letter,length,cross,players:names.map(name=>({name,lp,shield:false,score:0})),turn:0,round:0,qs,words,used:new Set(),phase:'play',msg:'',guess:[],selected:null,
    word:pick(words)||['word',''],grid:E.createGrid(words.slice(0,8).map(w=>w[0])),found:[],memory:mix(words.slice(0,6).flatMap((w,i)=>[{pair:i,text:w[0]},{pair:i,text:w[1]}])),
    matched:[],open:[],chain:[],ladder,step:0,board:Array(9).fill(''),letter:letter==='random'?pick('BCDFGHLMPRST'.split('')):letter,exampleRound:0,showExamples:false,cards:['attack','shield','heal'],card:null,target:1};
   if(id==='word-chain')state.chain=[pick(words)[0]];
   playStartQ?.();route();
  }
  const current=()=>state.players[state.turn];
  const alive=()=>state.players.map((p,i)=>p.lp>0?i:-1).filter(i=>i>=0);
  function next(){
   const s=state;s.round++;(['lp','grammar-cards','skills-cards','speaking-cards','tic-tac-toe','quiz-bowl'].includes(s.id)?playDuelQ:playNewQ)?.();s.showExamples=false;s.exampleRound=0;if(s.id==='categories')s.letter=s.letterChoice==='random'?pick('BCDFGHLMPRST'.split('')):s.letterChoice;s.msg='';s.selected=null;s.card=null;s.open=[];
   if(E.categories.slice(0,4).includes(s.id)&&alive().length<=1){s.phase='end';return;}
   if(['lp','grammar-cards','skills-cards','speaking-cards'].includes(s.id)){do{s.turn=(s.turn+1)%s.players.length;}while(current().lp<=0);}
   else s.turn=(s.turn+1)%s.players.length;
  }
  function question(){const s=state;return s.qs[s.round%s.qs.length];}
  function award(){current().score++;playPoints?.();}
  function scoreAnswer(ok){
   const s=state,p=current();
   if(!ok&&!E.categories.slice(0,4).includes(s.id))answerSound?.(false);
   if(E.categories.slice(0,4).includes(s.id)){
    if(!ok){const before=p.lp,d=E.damage(p.lp,1000,p.shield);p.lp=d.lp;p.shield=d.shield;if(p.lp<before)playPoints?.();}
    else if(s.id!=='lp'&&s.card){const targets=alive().filter(i=>i!==s.turn);if(targets.length){const target=s.players[targets[0]],before=target.lp;E.cardEffect(s.card,p,target,s.lp);if(target.lp<before)playPoints?.();}}
   }else if(ok)award();
   s.msg=ok?'Correct!':'Incorrect.';s.phase='result';
  }
  function questionView(){
   const s=state,q=question();if(!q)return '<p>No questions available.</p>';
   const opts=q.opts?mix(q.opts.map((v,i)=>({v,ok:i===q.right}))):[];
   return '<div class="qcard"><h2>'+esc(q.text)+'</h2>'+
    (['grammar-cards','skills-cards','speaking-cards'].includes(s.id)&&!s.card?'<p>Choose a card before answering.</p><div class="row">'+['attack','shield','heal'].map(c=>btn(esc(c), 'data-st-card="'+c+'"','alt')).join('')+'</div>':'')+
    (s.id!=='lp'&&E.categories.slice(1,4).includes(s.id)&&!s.card?'':opts.length?'<div class="grid">'+opts.map(o=>btn(esc(o.v),'data-st-answer="'+(o.ok?'yes':'no')+'"')).join('')+'</div>':
    '<details><summary>Show expected answer</summary><p>'+esc(q.answer||'Assess the response using the task and fluency.')+'</p></details><div class="row">'+btn('Correct','data-st-answer="yes"')+btn('Incorrect','data-st-answer="no"','alt')+'</div>')+'</div>';
  }
  function wordView(){
   const s=state,id=s.id,w=s.word[0].toUpperCase(),letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
   if(id==='hangman'){const used=s.guess,wrong=used.filter(c=>!w.includes(c)).length;return '<div class="qcard"><p>'+esc(s.word[1])+'</p><h2>'+[...w].map(c=>used.includes(c)?c:'_').join(' ')+'</h2><p>Attempts left '+Math.max(0,6-wrong)+'</p><div class="row">'+[...letters].map(c=>btn(c,'data-st-letter="'+c+'" '+(used.includes(c)||s.phase==='result'?'disabled':''),'sm alt')).join('')+'</div></div>';}
   if(id==='crossword'){const clues=s.cross;return '<div class="qcard"><div style="display:grid;grid-template-columns:repeat(15,minmax(26px,1fr));gap:3px;max-width:620px;overflow:auto">'+Array.from({length:225},(_,i)=>{
    const r=Math.floor(i/15),c=i%15,occupied=clues.some(x=>Array.from(x.word,(_,j)=>[x.r+(x.dir==='d'?j:0),x.c+(x.dir==='a'?j:0)]).some(([y,z])=>y===r&&z===c));
    return occupied?'<input class="namein" maxlength="1" aria-label="Row '+(r+1)+' column '+(c+1)+'" data-st-cell="'+i+'" value="'+esc(s.cells?.[i]||'')+'" style="width:100%;min-width:26px;padding:3px;text-transform:uppercase;text-align:center">':'<span></span>';}).join('')+'</div><ul>'+clues.map(x=>'<li>R'+(x.r+1)+' C'+(x.c+1)+' '+(x.dir==='a'?'Across':'Down')+' · '+esc(x.clue)+'</li>').join('')+'</ul>'+btn('Check','data-st-action="cross-check"')+'</div>';}
   if(id==='word-chain')return '<div class="qcard"><h2>'+esc(s.chain.join(' → '))+'</h2><p>Next word starts with '+esc(s.chain.at(-1).slice(-1).toUpperCase())+'. Teacher checks spelling.</p>'+inputForm('Enter a word','chain')+'</div>';
   if(id==='word-ladder')return '<div class="qcard"><h2>'+esc(s.ladder[0])+' → '+esc(s.ladder.at(-1))+'</h2><p>'+esc(s.ladder.slice(0,s.step+1).join(' → '))+'</p>'+inputForm('Change one letter','ladder')+'</div>';
   if(id==='scramble')return '<div class="qcard"><h2>'+esc(s.scrambled||([...w].reverse().join('')))+'</h2><p>'+esc(s.word[1])+'</p>'+inputForm('Your answer','scramble')+'</div>';
   if(id==='word-builder')return '<div class="qcard"><h2>'+esc(w)+'</h2><p>Make words using these letters. Teacher approves each word.</p>'+inputForm('Enter a word','builder')+'<p>'+esc(s.chain.join(', '))+'</p>'+btn('Approve word','data-st-action="approve"')+'</div>';
   if(id==='word-search')return '<div class="qcard"><p>Tap the first and last letters of a word.</p><div style="display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:2px">'+s.grid.grid.flat().map((c,i)=>'<button type="button" data-st-grid="'+i+'" style="padding:4px 0;min-width:0;background:'+(s.found.some(w=>w.cells.includes(i))?'#bcebd1':s.selected===i?'#ffe599':'var(--bg)')+';color:inherit">'+c+'</button>').join('')+'</div><p>'+esc(s.grid.placed.map(x=>x.word).join(' · '))+'</p></div>';
   if(id==='memory')return '<div class="qcard grid">'+s.memory.map((m,i)=>btn(s.matched.includes(m.pair)||s.open.includes(i)?esc(m.text):'?', 'data-st-memory="'+i+'" '+(s.matched.includes(m.pair)?'disabled':''),'alt')).join('')+'</div>';
   if(id==='bingo')return '<div class="qcard"><p>Caller: '+esc(s.called?.join(' · ')||'No words called yet')+'</p><div class="grid">'+s.words.slice(0,9).map((x,i)=>btn(esc(x[0]),'data-st-bingo="'+i+'"',s.guess.includes(i)?'':'alt')).join('')+'</div>'+btn('Call next word','data-st-action="call"')+'</div>';
   if(id==='categories')return '<div class="qcard"><h2>Letter '+s.letter+'</h2><p>Name · City · Animal · Plant · Object</p>'+btn('Örnek üret','data-st-action="examples"','alt')+(s.showExamples?'<ul>'+sourceEngine.sample(s.letter,s.exampleRound-1).map((w,i)=>'<li>'+['Name','City','Animal','Plant','Object'][i]+' · '+esc(w)+'</li>').join('')+'</ul>':'')+'<form id="studio-answer">'+['Name','City','Animal','Plant','Object'].map(x=>'<label>'+x+' <input class="namein" name="entry" required></label>').join('')+'<button class="btn">Submit for teacher review</button></form></div>';
   if(id==='charades')return '<div class="qcard"><details><summary>Reveal word to actor</summary><h2>'+esc(s.word[0])+'</h2></details><p>Act without speaking. Teacher grades the guess.</p>'+btn('Guessed','data-st-answer="yes"')+btn('Pass','data-st-answer="no"','alt')+'</div>';
   if(id==='tic-tac-toe')return '<div class="qcard" style="display:grid;grid-template-columns:repeat(3,70px);gap:6px">'+s.board.map((v,i)=>btn(v||'·','data-st-square="'+i+'" '+(v?'disabled':''),'alt')).join('')+'</div>'+(s.square!=null?questionView():'<p>Choose an empty square.</p>');
   return questionView();
  }
  function inputForm(placeholder,kind){return '<form id="studio-answer" data-kind="'+kind+'" class="row"><input class="namein" name="word" placeholder="'+esc(placeholder)+'" required><button class="btn">Check</button></form>';}
  function play(){
   const s=state,id=s.id,lp=E.categories.slice(0,4).includes(id);
   const header='<a class="crumb" href="#game-studio">‹ Game Studio</a><h1>'+labels[id][0]+' '+esc(labels[id][1])+'</h1><div class="row">'+s.players.map((p,i)=>'<span class="chip" style="border:2px solid '+(i===s.turn?'var(--blue)':'transparent')+'">'+esc(p.name)+' · '+(lp?p.lp+' LP':p.score+' pts')+(p.shield?' 🛡️':'')+'</span>').join('')+'</div>';
   if(s.phase==='end')return header+'<div class="qcard"><h2>Game over</h2><p>'+(s.draw?'Draw':esc(current().name)+' wins!')+'</p>'+btn('Play again','data-st-action="restart"')+'</div>';
   const body=s.phase==='result'?'<div class="qcard"><h2>'+esc(s.msg)+'</h2>'+btn('Next turn','data-st-action="next"')+'</div>':
    '<p><b>Turn · '+esc(current().name)+'</b></p>'+(['lp','grammar-cards','skills-cards','speaking-cards','quiz-bowl'].includes(id)?questionView():wordView());
   return header+body+(s.msg&&s.phase!=='result'?'<p role="status">'+esc(s.msg)+'</p>':'')+'<p>'+btn('Restart setup','data-st-action="restart"','alt')+'</p>';
  }
  function render(){return state?.phase==='setup'?setup(state.id):play();}
  function refresh(){if(state){const box=document.getElementById('studio-body');if(box)box.innerHTML=render();}}
  function routeStudio(){
   const h=location.hash.slice(1);
   if(h==='game-studio'){app.innerHTML=hub();return true;}
   if(!h.startsWith('studio-'))return false;
   const id=h.slice(7);if(!labels[id])return false;
   if(!state||state.id!==id)state={id,phase:'setup'};
   app.innerHTML='<div id="studio-body">'+render()+'</div>';return true;
  }
  document.addEventListener('click',e=>{
   const cardLink=e.target.closest?.('[data-studio-card]');if(cardLink){store.set('hmode','cards');store.set('hcardkind',cardLink.dataset.studioCard);return;}
   if(e.target.closest?.('[data-studio-live]')){store.set('hmode','lp');return;}
   const b=e.target.closest?.('[data-st-action],[data-st-answer],[data-st-card],[data-st-letter],[data-st-grid],[data-st-memory],[data-st-bingo],[data-st-square]');
   if(!b||!state||state.phase==='setup')return;
   e.preventDefault();const d=b.dataset,s=state;
   if(d.stCard){s.card=d.stCard;refresh();return;}
   if(d.stAnswer){const ok=d.stAnswer==='yes';if(s.id==='tic-tac-toe'&&s.square!=null){if(ok)s.board[s.square]=s.turn%2?'O':'X';s.square=null;
     const wins=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
     if(wins.some(([a,c,f])=>s.board[a]&&s.board[a]===s.board[c]&&s.board[a]===s.board[f])){s.phase='end';refresh();return;}
     if(s.board.every(Boolean)){s.phase='result';s.msg='Draw';refresh();return;}
    }scoreAnswer(ok);refresh();return;}
   if(d.stLetter){if(!s.guess.includes(d.stLetter))s.guess.push(d.stLetter);const w=s.word[0].toUpperCase();
    if([...w].every(c=>s.guess.includes(c))||s.guess.filter(c=>!w.includes(c)).length>=6){s.msg=w;s.phase='result';}refresh();return;}
   if(d.stGrid!=null){const n=+d.stGrid;if(s.selected==null){s.selected=n;refresh();return;}
    const a=s.selected;s.selected=null;const match=s.grid.placed.find(w=>!s.found.includes(w)&&((w.cells[0]===a&&w.cells.at(-1)===n)||(w.cells[0]===n&&w.cells.at(-1)===a)));
    if(match){s.found.push(match);award();s.msg=match.word;if(s.found.length===s.grid.placed.length)s.phase='result';}else s.msg='Try again.';refresh();return;}
   if(d.stMemory!=null){const i=+d.stMemory;if(s.open.includes(i)||s.matched.includes(s.memory[i].pair))return;
    if(s.open.length===2)s.open=[];s.open.push(i);if(s.open.length===2&&s.memory[s.open[0]].pair===s.memory[i].pair){s.matched.push(s.memory[i].pair);award();s.open=[];if(s.matched.length===6){s.msg='All pairs found!';s.phase='result';}}refresh();return;}
   if(d.stBingo!=null){const i=+d.stBingo;if(!(s.called||[]).includes(s.words[i][0])){s.msg='Wait until the word is called.';refresh();return;}s.guess=s.guess.includes(i)?s.guess.filter(x=>x!==i):[...s.guess,i];if(s.guess.length===9){s.msg='Bingo!';s.phase='result';}refresh();return;}
   if(d.stSquare!=null){s.square=+d.stSquare;playNewQ?.();refresh();return;}
   if(d.stAction==='examples'){s.showExamples=true;s.exampleRound=(s.exampleRound||0)+1;refresh();return;}
   if(d.stAction==='restart'){state={id:s.id,phase:'setup'};refresh();return;}
   if(d.stAction==='next'){if(['hangman','crossword','scramble','word-search','memory','bingo','charades'].includes(s.id)&&s.phase==='result'){const names=s.names,id=s.id,lp=s.lp,players=s.players,turn=s.turn;start(id,names,lp,s.src,s.letterChoice,s.length);state.players=players;state.turn=(turn+1)%players.length;route();return;}s.phase='play';next();refresh();return;}
   if(d.stAction==='call'){s.called=s.called||[];if(s.called.length<9)s.called.push(s.words[s.called.length][0]);refresh();return;}
   if(d.stAction==='cross-check'){const inputs=[...document.querySelectorAll('[data-st-cell]')];const cells={};inputs.forEach(x=>cells[+x.dataset.stCell]=x.value.toUpperCase());s.cells=cells;
    const ok=s.cross.every(c=>[...c.word].every((ch,j)=>cells[(c.r+(c.dir==='d'?j:0))*15+c.c+(c.dir==='a'?j:0)]===ch));s.msg=ok?'Crossword complete!':'Some letters need another look.';if(ok)s.phase='result';refresh();return;}
  });
  document.addEventListener('submit',e=>{
   if(e.target.id==='studio-setup'){e.preventDefault();const names=document.getElementById('studio-names').value.split(/\n/).map(x=>x.trim()).filter(Boolean).slice(0,8);
    if(names.length<2||new Set(names.map(x=>x.toLowerCase())).size!==names.length){document.getElementById('studio-msg').textContent='Enter 2–8 different names.';return;}
    start(state.id,names,+document.getElementById('studio-lp')?.value||4000,document.getElementById('studio-source')?.value||'all',document.getElementById('studio-letter')?.value||'random',document.getElementById('studio-length')?.value||'mixed');return;}
   if(e.target.id!=='studio-answer'||!state)return;e.preventDefault();const s=state,f=e.target,kind=f.dataset.kind;
   if(kind==='chain'){const w=E.norm(f.elements.word.value);if(!w||w.includes(' ')||w[0]!==s.chain.at(-1).slice(-1)||s.chain.includes(w))s.msg='Use a new word beginning with the last letter.';else{s.chain.push(w);award();s.msg='Accepted. Next player.';next();s.msg='Accepted.';}}
   if(kind==='ladder'){const w=E.norm(f.elements.word.value),prev=s.ladder[s.step];if(w===s.ladder[s.step+1]){s.step++;s.msg='Correct!';if(s.step===s.ladder.length-1)s.phase='result';}else s.msg='Try the next word by changing one letter.';}
   if(kind==='scramble'){if(E.norm(f.elements.word.value)===s.word[0]){s.msg='Correct!';s.phase='result';}else s.msg='Try again.';}
   if(kind==='builder'){const w=E.norm(f.elements.word.value),letters=s.word[0];let rest=letters;for(const c of w){const i=rest.indexOf(c);if(i<0){rest='';break;}rest=rest.slice(0,i)+rest.slice(i+1);}if(w.length>=2&&letters.includes(w[0])&&[...w].every(c=>letters.includes(c))&&rest!==''&&!s.chain.includes(w)){s.chain.push(w);award();s.msg='Teacher approved.';}else s.msg='Use available letters and a new word.';}
   if(!kind&&s.id==='categories'){const vals=[...f.querySelectorAll('[name=entry]')].map(x=>x.value.trim());if(vals.every(v=>v.toUpperCase().startsWith(s.letter))){s.msg='Submitted: '+vals.join(' · ');s.phase='result';}else s.msg='Each answer must start with '+s.letter+'.';}
   refresh();
  });
  return {route:routeStudio,hub};
 }
 return {create,labels};
});
