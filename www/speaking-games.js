(function(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.SPKCLASS = api;
})(typeof window !== 'undefined' ? window : null, function() {
  'use strict';
  function roundRobin(names, count) {
    let a = names.slice(); if (a.length % 2) a.push(null);
    const out = [];
    for (let r=0; r<count; r++) {
      for (let i=0;i<a.length/2;i++) if(a[i] && a[a.length-1-i]) out.push({a:a[i], b:a[a.length-1-i], round:r+1});
      a = [a[0], a[a.length-1], ...a.slice(1,-1)];
    }
    return out;
  }
  const tabooWords = [
  [
    "airport",
    "aeroporto",
    "plane,flight,passport,terminal",
    "aereo,volo,passaporto,terminal"
  ],
  [
    "library",
    "biblioteca",
    "books,read,quiet,borrow",
    "libri,leggere,silenzio,prestito"
  ],
  [
    "rainbow",
    "arcobaleno",
    "rain,colour,sky,seven",
    "pioggia,colore,cielo,sette"
  ],
  [
    "football",
    "calcio",
    "goal,ball,team,pitch",
    "gol,palla,squadra,campo"
  ],
  [
    "volcano",
    "vulcano",
    "lava,mountain,eruption,ash",
    "lava,montagna,eruzione,cenere"
  ],
  [
    "bicycle",
    "bicicletta",
    "wheels,pedals,ride,helmet",
    "ruote,pedali,guidare,casco"
  ],
  [
    "birthday",
    "compleanno",
    "cake,candles,age,party",
    "torta,candele,età,festa"
  ],
  [
    "umbrella",
    "ombrello",
    "rain,wet,open,handle",
    "pioggia,bagnato,aprire,manico"
  ],
  [
    "computer",
    "computer",
    "screen,keyboard,mouse,software",
    "schermo,tastiera,mouse,software"
  ],
  [
    "ocean",
    "oceano",
    "sea,water,fish,beach",
    "mare,acqua,pesce,spiaggia"
  ],
  [
    "museum",
    "museo",
    "art,history,exhibition,paintings",
    "arte,storia,mostra,quadri"
  ],
  [
    "cooking",
    "cucinare",
    "kitchen,food,heat,recipe",
    "cucina,cibo,calore,ricetta"
  ],
  [
    "teacher",
    "insegnante",
    "school,students,lesson,class",
    "scuola,studenti,lezione,classe"
  ],
  [
    "snowman",
    "pupazzo di neve",
    "winter,snow,cold,carrot",
    "inverno,neve,freddo,carota"
  ],
  [
    "astronaut",
    "astronauta",
    "space,rocket,moon,suit",
    "spazio,razzo,luna,tuta"
  ],
  [
    "library card",
    "tessera della biblioteca",
    "books,borrow,library,card",
    "libri,prestito,biblioteca,tessera"
  ],
  [
    "volleyball",
    "pallavolo",
    "net,team,ball,serve",
    "rete,squadra,palla,battuta"
  ],
  [
    "desert",
    "deserto",
    "sand,dry,hot,cactus",
    "sabbia,arido,caldo,cactus"
  ],
  [
    "concert",
    "concerto",
    "music,singer,stage,ticket",
    "musica,cantante,palco,biglietto"
  ],
  [
    "pancake",
    "frittella",
    "flour,breakfast,pan,syrup",
    "farina,colazione,padella,sciroppo"
  ],
  [
    "train",
    "treno",
    "station,rail,carriage,ticket",
    "stazione,binari,vagone,biglietto"
  ],
  [
    "planet",
    "pianeta",
    "space,orbit,star,Earth",
    "spazio,orbita,stella,Terra"
  ],
  [
    "dictionary",
    "dizionario",
    "words,meaning,language,alphabet",
    "parole,significato,lingua,alfabeto"
  ],
  [
    "camera",
    "macchina fotografica",
    "photo,picture,lens,film",
    "foto,immagine,obiettivo,pellicola"
  ],
  [
    "telescope",
    "telescopio",
    "stars,space,look,lens",
    "stelle,spazio,guardare,lente"
  ],
  [
    "headphones",
    "cuffie",
    "music,ears,listen,sound",
    "musica,orecchie,ascoltare,suono"
  ],
  [
    "airport security",
    "controllo aeroportuale",
    "passport,check,bag,flight",
    "passaporto,controllo,valigia,volo"
  ],
  [
    "festival",
    "festival",
    "music,celebration,crowd,event",
    "musica,celebrazione,folla,evento"
  ],
  [
    "recycling",
    "riciclaggio",
    "waste,plastic,paper,bin",
    "rifiuti,plastica,carta,contenitore"
  ],
  [
    "thermometer",
    "termometro",
    "temperature,hot,cold,measure",
    "temperatura,caldo,freddo,misurare"
  ],
  [
    "submarine",
    "sottomarino",
    "underwater,sea,boat,deep",
    "sottacqua,mare,barca,profondo"
  ],
  [
    "passport",
    "passaporto",
    "travel,country,document,border",
    "viaggio,paese,documento,confine"
  ]
];
  function create(context) {
    const {app, esc, store, speaking, units, lang, tourney} = context;
    const it = lang === 'it', tr = (a,b) => it ? b : a;
    const labels = {duel:tr('Speaking duel','Duello orale'), tournament:tr('Speaking tournament','Torneo orale'),
      team:tr('Speaking team battle','Sfida a squadre'), taboo:'Taboo'};
    let state = store.get('speakingGames', null), mode = null, timer = null;
    const save = () => store.set('speakingGames', state);
    const stop = () => { if(timer) clearInterval(timer); timer=null; };
    const btn = (id, text, extra) => '<button class="btn '+(extra?'alt':'')+'" data-sg="'+id+'">'+esc(text)+'</button>';
    const wrap = html => { app.innerHTML='<div class="sec"><a class="crumb" href="#play">‹ Play</a>'+html+'</div>'; };
    const choice = () => Object.entries(labels).map(([k,v])=>'<div class="card"><h2>'+esc(v)+'</h2>'+btn('setup:'+k,tr('Set up','Configura'))+'</div>').join('');
    function menu() {
      const resume = state && state.phase !== 'done' ? btn('resume',tr('Resume saved game','Riprendi partita')) : '';
      wrap('<h1>'+tr('Speaking games','Giochi orali')+'</h1><p class="muted">'+tr('Classroom screen games. The teacher times and scores each speaker.','Giochi sullo schermo della classe. Il docente misura il tempo e assegna i punti.')+'</p>'+resume+'<div class="grid">'+choice()+'</div>');
    }
    function setup(k) {
      mode=k; const teams=k==='team'||k==='taboo';
      const hint=teams?tr('One team per line. Use Team name | student, student.','Una squadra per riga. Usa Nome squadra | studente, studente.'):tr('One student name per line, 2 to 16.','Un nome per riga, da 2 a 16.');
      const opts=Array.from(new Map(speaking.map(x=>[x.u,units.find(u=>u.id===x.u)||{id:x.u,title:x.u}])).values());
      wrap('<h1>'+esc(labels[k])+'</h1><form id="sg-setup" class="qcard"><p>'+esc(hint)+'</p><textarea id="sg-names" rows="7" style="width:100%" required></textarea><div class="row sec"><label>'+tr('Topic','Argomento')+' <select id="sg-topic"><option value="all">'+tr('All units','Tutte le unità')+'</option>'+opts.map(u=>'<option value="'+esc(u.id)+'">'+esc(u.title)+'</option>').join('')+'</select></label><label>'+tr('Level','Livello')+' <select id="sg-level">'+['all','Pre-A1','A1','A2','B1','B2','C1','C2'].map(x=>'<option value="'+x+'">'+x+'</option>').join('')+'</select></label><label>'+tr('Seconds','Secondi')+' <select id="sg-secs">'+[30,60,90,120].map(x=>'<option '+(x===60?'selected':'')+'>'+x+'</option>').join('')+'</select></label><label>'+tr('Rounds','Turni')+' <select id="sg-rounds">'+[1,2,3,4,5].map(x=>'<option '+(x===3?'selected':'')+'>'+x+'</option>').join('')+'</select></label></div><p id="sg-error" role="alert"></p><button class="btn">'+tr('Start game','Inizia')+'</button> '+btn('menu',tr('Back','Indietro'),true)+'</form>');
    }
    function start(form) {
      const lines=document.getElementById('sg-names').value.split(/\n/).map(x=>x.trim()).filter(Boolean);
      const team=mode==='team'||mode==='taboo';
      const entries=team?lines.map(x=>{const [name,rest='']=x.split('|');return {name:name.trim(),members:rest.split(',').map(y=>y.trim()).filter(Boolean)};}):lines.map(name=>({name,members:[name]}));
      const error=entries.length<2||entries.length>(team?6:16)||entries.some(x=>!x.name||!x.members.length)||new Set(entries.map(x=>x.name.toLowerCase())).size!==entries.length;
      if(error){document.getElementById('sg-error').textContent=tr('Enter distinct names and the required number of players or teams.','Inserisci nomi distinti e il numero richiesto di giocatori o squadre.');return;}
      const topic=document.getElementById('sg-topic').value, level=document.getElementById('sg-level').value;
      if(mode!=='taboo'&&!speaking.some(x=>(topic==='all'||x.u===topic)&&(level==='all'||x.lv===level))){document.getElementById('sg-error').textContent=tr('No prompts for this selection. Choose another level or topic.','Nessuna domanda per questa selezione. Scegli un altro livello o argomento.');return;}
      state={mode,entries,topic,level,secs:+document.getElementById('sg-secs').value,rounds:+document.getElementById('sg-rounds').value,
        phase:'ready',scores:Object.fromEntries(entries.map(x=>[x.name,0])),turn:0,used:[],deadline:0,match:null};
      const names=entries.map(x=>x.name);
      if(mode==='duel') state.matches=roundRobin(names,state.rounds);
      if(mode==='tournament') state.bracket=tourney.build(names);
      save(); render();
    }
    function pickPrompt() {
      const pool=speaking.filter(x=>(state.topic==='all'||x.u===state.topic)&&(state.level==='all'||x.lv===state.level));
      const fresh=pool.filter(x=>!state.used.includes(x.q)), base=(fresh.length?fresh:pool)[Math.floor(Math.random()*(fresh.length||pool.length))];
      if(!base) return tr('Describe a skill you would like to learn.','Descrivi un’abilità che vorresti imparare.');
      state.used.push(base.q); return base.q;
    }
    function prepareMatch(a,b,ref) {
      state.match={a,b,ref,prompt:pickPrompt(),speaker:0,marks:[],deadline:0};
      state.phase='speak'; save(); render();
    }
    function next() {
      stop();
      if(state.phase==='result'){state.phase='ready';state.match=null;}
      else if(state.phase==='judge'){
        const m=state.match;
        if(m && m.a && m.b && m.speaker===0){m.speaker=1;state.phase='speak';}
        else state.phase='result';
      }
      save(); render();
    }
    function judge() {
      if(!state || state.phase!=='judge' || !state.match)return;
      const m=state.match, fields=['fluency','vocab','clarity'];
      const marks=fields.map(k=>Math.max(0,Math.min(3,+document.getElementById('sg-'+k).value||0)));
      m.marks.push(marks.reduce((a,b)=>a+b,0)); m.deadline=0;
      if(m.a && m.b && m.speaker===0){m.speaker=1;state.phase='speak';save();render();return;}
      if(m.a && m.b){
        const a=m.marks[0], b=m.marks[1];
        if(state.mode==='tournament' && a===b){state.phase='tie';save();render();return;}
        finishMatch(a===b?null:a>b?m.a:m.b);
      } else {state.scores[m.a]+=m.marks[0];state.phase='result';save();render();}
    }
    function finishMatch(winner) {
      const m=state.match;
      if(state.mode==='tournament') {
        if(!tourney.complete(state.bracket,m.ref[0],m.ref[1],winner,m.marks)) return;
      } else if(state.mode==='duel') {
        if(winner) state.scores[winner]+=3; else {state.scores[m.a]++;state.scores[m.b]++;}
        state.turn++;
      }
      m.winner=winner; state.phase='result';save();render();
    }
    function teamTurn() {
      const ix=state.turn%state.entries.length, team=state.entries[ix];
      state.match={a:team.name,b:null,member:team.members[Math.floor(state.turn/state.entries.length)%team.members.length],prompt:pickPrompt(),marks:[],deadline:0};
      state.phase=state.mode==='taboo'?'taboo':'speak'; state.turn++;
      if(state.mode==='taboo'){state.match.points=0;state.match.card=null;state.match.deck=tabooWords.slice().sort(()=>Math.random()-.5);state.match.pos=0;state.match.show=false;}
      save();render();
    }
    function startTimer() {
      state.match.deadline=Date.now()+state.secs*1000;save();render();
    }
    function expire() {
      if(!state || !state.match || !state.match.deadline || Date.now()<state.match.deadline) return;
      state.match.deadline=0;
      if(state.phase==='speak') state.phase='judge';
      else if(state.phase==='taboo'){state.scores[state.match.a]+=state.match.points;state.phase='result';}
      save();render();
    }
    function tick() {
      stop(); if(!state||!state.match||!state.match.deadline)return;
      const update=()=>{const el=document.getElementById('sg-clock');if(el)el.textContent=Math.max(0,Math.ceil((state.match.deadline-Date.now())/1000));expire();};
      timer=setInterval(update,250); update();
    }
    function ready() {
      const n=state.entries.length, total=state.rounds*n;
      if(state.mode==='tournament') {
        tourney.advance(state.bracket);
        const final=state.bracket[state.bracket.length-1][0];
        if(final.w){state.phase='done';save();return done();}
        const rows=state.bracket.map((r,ri)=>'<h3>'+tr('Round ','Turno ')+(ri+1)+'</h3>'+r.map((m,mi)=>'<div class="card">'+esc(m.a||'—')+' · '+esc(m.b||'—')+(m.w?' <b>✓ '+esc(m.w)+'</b>':m.a&&m.b?' '+btn('match:'+ri+':'+mi,tr('Start match','Inizia incontro')):'')+'</div>').join('')).join('');
        return wrap('<h1>'+esc(labels[state.mode])+'</h1>'+rows+' '+btn('menu',tr('Menu','Menu'),true));
      }
      if((state.mode==='duel'&&state.turn>=state.matches.length)||(state.mode!=='duel'&&state.turn>=total)){state.phase='done';save();return done();}
      const action=state.mode==='duel'?btn('duelnext',tr('Next match','Prossimo incontro')):btn('teamnext',tr('Next team turn','Prossimo turno'));
      wrap('<h1>'+esc(labels[state.mode])+'</h1>'+scoreboard()+action+' '+btn('menu',tr('Menu','Menu'),true));
    }
    function scoreboard() {return '<div class="card"><h3>'+tr('Scoreboard','Punteggio')+'</h3>'+Object.entries(state.scores).sort((a,b)=>b[1]-a[1]).map(([n,s])=>'<p>'+esc(n)+' <b>'+s+'</b></p>').join('')+'</div>';}
    function done(){wrap('<h1>🏆 '+tr('Game complete','Gioco concluso')+'</h1>'+(state.mode==='tournament'?'<p>'+esc(state.bracket[state.bracket.length-1][0].w)+'</p>':scoreboard())+' '+btn('menu',tr('Games menu','Menu giochi')));}
    function playing() {
      const m=state.match, name=m.b?(m.speaker===0?m.a:m.b):m.member;
      wrap('<h1>'+esc(name)+'</h1><div class="prompt"><div class="big">'+esc(m.prompt)+'</div></div><p class="timer" id="sg-clock">'+(m.deadline?Math.max(0,Math.ceil((m.deadline-Date.now())/1000)):state.secs)+'</p>'+(m.deadline?'':btn('timer',tr('Start timer','Avvia timer')))+' '+btn('judge',tr('Finish speaking and score','Termina e valuta'))+' '+btn('menu',tr('Menu','Menu'),true));tick();
    }
    function judging() {
      wrap('<h1>'+tr('Teacher score','Valutazione docente')+'</h1><form id="sg-judge" class="qcard">'+[[tr('Fluency','Fluidità'),'fluency'],[tr('Vocabulary','Lessico'),'vocab'],[tr('Clarity','Chiarezza'),'clarity']].map(([l,k])=>'<p><label>'+esc(l)+' <select id="sg-'+k+'">'+[0,1,2,3].map(n=>'<option>'+n+'</option>').join('')+'</select></label></p>').join('')+'<button class="btn">'+tr('Save score','Salva punteggio')+'</button></form>');
    }
    function taboo() {
      const m=state.match, card=m.deck[m.pos%m.deck.length], shown=m.show;
      wrap('<h1>'+esc(m.member)+' · '+esc(m.a)+'</h1><p>'+tr('Show the card only to the speaker. The team guesses the word.','Mostra la carta solo a chi parla. La squadra indovina la parola.')+'</p><p class="timer" id="sg-clock">'+(m.deadline?Math.max(0,Math.ceil((m.deadline-Date.now())/1000)):state.secs)+'</p><p>'+tr('Points','Punti')+' '+m.points+'</p>'+
        (shown?'<div class="prompt"><div class="big">'+esc(card[it?1:0])+'</div><p>'+esc(card[it?3:2])+'</p></div>':'')+
        btn('show',shown?tr('Hide card','Nascondi'):tr('Show card','Mostra carta'),true)+' '+
        (!m.deadline?btn('timer',tr('Start timer','Avvia timer')):btn('correct',tr('Correct +1','Giusta +1'))+' '+btn('skip',tr('Skip','Passa'),true)+' '+btn('forbidden',tr('Forbidden −1','Vietata −1'),true))+' '+btn('tabooend',tr('End turn','Fine turno'),true));tick();
    }
    function render() {
      stop();
      if(!state)return menu();
      if(state.phase==='ready')return ready();
      if(state.phase==='speak')return playing();
      if(state.phase==='judge')return judging();
      if(state.phase==='taboo')return taboo();
      if(state.phase==='tie')return wrap('<h1>'+tr('Tie break','Spareggio')+'</h1><p>'+tr('Choose the winner after a final spoken answer.','Scegli il vincitore dopo un’ultima risposta orale.')+'</p>'+btn('winner:0',state.match.a)+' '+btn('winner:1',state.match.b));
      if(state.phase==='result')return wrap('<h1>'+tr('Turn complete','Turno completato')+'</h1>'+(state.match.winner?'<p>🏆 '+esc(state.match.winner)+'</p>':'')+scoreboard()+' '+btn('next',tr('Continue','Continua')));
      if(state.phase==='done')return done();
      menu();
    }
    function handle(action) {
      const [k,a,b]=action.split(':');
      if(k==='menu'){stop();return menu();}
      if(k==='setup')return setup(a);
      if(k==='resume')return render();
      if(!state)return;
      if(k==='match'&&state.mode==='tournament'){const m=state.bracket[+a][+b];if(m&&!m.w&&m.a&&m.b)prepareMatch(m.a,m.b,[+a,+b]);}
      else if(k==='duelnext'){const m=state.matches[state.turn];if(m)prepareMatch(m.a,m.b,null);}
      else if(k==='teamnext')teamTurn();
      else if(k==='timer')startTimer();
      else if(k==='judge'){state.match.deadline=0;state.phase='judge';save();render();}
      else if(k==='winner')finishMatch(a==='0'?state.match.a:state.match.b);
      else if(k==='next')next();
      else if(k==='show'){state.match.show=!state.match.show;save();render();}
      else if(['correct','skip','forbidden'].includes(k)){const m=state.match;if(k==='correct')m.points++;if(k==='forbidden')m.points--;m.pos++;m.show=true;save();render();}
      else if(k==='tabooend'){state.match.deadline=0;state.scores[state.match.a]+=state.match.points;state.phase='result';save();render();}
    }
    function click(e){const b=e.target.closest('[data-sg]');if(b&&app.contains(b)){e.preventDefault();handle(b.dataset.sg);}}
    function submit(e){if(e.target.id==='sg-setup'){e.preventDefault();start(e.target);}else if(e.target.id==='sg-judge'){e.preventDefault();judge();}}
    document.addEventListener('click',click); document.addEventListener('submit',submit);
    function route(){if(location.hash!=='#speaking-games'){stop();return false;}render();return true;}
    return {route, stop};
  }
  return {roundRobin, create, tabooWords};
});
