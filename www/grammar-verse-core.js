(function (root) {
  'use strict';
  const topics = { agreement: 'Verb to Be', tense: 'Tenses', article: 'Articles', modal: 'Modals', conditional: 'Conditionals', relative: 'Relative Clauses' };
  // The first choice in the bank is moved to a balanced position per round.
  const bank = [
    ['agreement','I ___ ready for the next round.','am|is|are|be','Use am with I in the present.'],
    ['agreement','The keys ___ on the desk.','are|am|is|be','Keys is plural, so use are.'],
    ['agreement','Neither answer ___ correct.','is|are|am|be','Neither answer is singular here.'],
    ['agreement','You and I ___ on the same team.','are|am|is|be','Two people form a plural subject.'],
    ['tense','I ___ Mina at the library yesterday.','met|have met|meet|am meeting','Yesterday gives a finished past time.'],
    ['tense','Listen! Someone ___ at the door.','is knocking|knock|was knocked|has been knocked','The action is happening now.'],
    ['tense','At nine yesterday, I ___ to work when you called.','was driving|have driven|am driving|drive','Use the past continuous for the action in progress.'],
    ['tense','She ___ her leg last winter.','broke|has broken|breaks|had been breaking','Last winter identifies a finished past time.'],
    ['article','He waited for ___ hour.','an|a|many|some','Hour begins with a vowel sound because h is silent.'],
    ['article','She bought ___ new umbrella.','a|an|many|these','New begins with a consonant sound.'],
    ['article','We saw a dog. ___ dog followed us home.','The|An|Those|Many','Use the when referring back to the dog you just mentioned.'],
    ['article','___ sun rises in the east.','The|A|An|Some','Use the for the sun as a unique object in this context.'],
    ['modal','You ___ park here. The sign says “No parking.”','must not|do not have to|might|should','Must not expresses prohibition.'],
    ['modal','At age six, I ___ already swim underwater.','could|can|must|may','Could expresses a general ability in the past.'],
    ['modal','Students ___ bring food. Lunch is provided for everyone.','do not have to|must not|cannot|have to','Do not have to means there is no obligation.'],
    ['modal','The lights are on, but I’m not sure. Jo ___ be home.','might|will have to|used to|cannot','Might expresses an uncertain possibility.'],
    ['conditional','If water reaches 100°C at standard pressure, it ___.','boils|would boil|had boiled|boiled','A zero conditional uses present simple for a general fact.'],
    ['conditional','If I had more free time, I ___ piano lessons.','would take|shall have taken|had taken|took','Use would + base verb for the result of an imagined present condition.'],
    ['conditional','If we had left earlier, we ___ the bus.','would have caught|would catch|had caught|are catching','A third conditional imagines an unreal past result.'],
    ['conditional','If the rain stops tomorrow, we ___ a picnic.','will have|would have had|had|are having had','A first conditional can use will for a likely future result.'],
    ['relative','The student ___ bag is missing is at the office.','whose|whom|which|where','Whose connects a person with something they possess.'],
    ['relative','This is the café ___ we first met.','where|whose|who|which of','Where introduces a clause about a place.'],
    ['relative','Mia, ___ lives next door, feeds our cat.','who|that|which|where','Use who for a person in this non-defining clause.'],
    ['relative','The museum, ___ opened in 1992, is free today.','which|that|whom|whose','Use which for a thing in a non-defining clause.']
  ];
  const bosses = [
    { id: 'sentinel', name: 'Copper Sentinel', hp: 4, life: 4 },
    { id: 'moth', name: 'Prism Moth', hp: 6, life: 4 },
    { id: 'echo', name: 'The Echo Engine', hp: 9, life: 5 }
  ];
  const skins = [
    {id:'ember', label:'Amber', hue:'#ffd66d', cost:0},
    {id:'reef', label:'Lagoon', hue:'#79ffe1', cost:30},
    {id:'nova', label:'Supernova', hue:'#ffa1e3', cost:60}
  ];
  function shuffle(items, random = Math.random) {
    const shuffled = items.slice();
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }
  function questions(selected, random = Math.random) {
    const position = shuffle([0, 1, 2, 3], random);
    const rows = bank.map((row, index) => ({ row, index })).filter(({row}) => !selected.length || selected.includes(row[0]));
    return shuffle(rows, random).map(({row,index}, i) => {
      const [topic, prompt, values, explanation] = row;
      const [answer, ...wrong] = values.split('|');
      const choices = shuffle(wrong, random);
      choices.splice(position[i % 4], 0, answer);
      return { id: index, topic, prompt, choices, answer, explanation };
    });
  }
  function createRound(mode, deck, boss = bosses[0]) {
    return {mode, deck, boss, index:0, hp:boss.hp, life:boss.life, chain:0, log:[], feedback:false, outcome:null};
  }
  function answer(round, choice) {
    if (round.feedback || round.outcome || round.index >= round.deck.length) return false;
    const question = round.deck[round.index];
    if (choice !== null && !question.choices.includes(choice)) return false;
    const ok = choice === question.answer;
    round.chain = ok ? round.chain + 1 : 0;
    if (round.mode === 'boss') {
      if (ok) round.hp = Math.max(0, round.hp - (round.chain % 3 === 0 ? 2 : 1));
      else round.life = Math.max(0, round.life - 1);
    }
    round.log.push({question, choice, ok});
    round.feedback = true;
    return true;
  }
  function advance(round) {
    if (!round.feedback || round.outcome) return false;
    round.feedback = false;
    round.index++;
    if (round.mode === 'boss' && round.hp === 0) round.outcome = 'win';
    else if (round.mode === 'boss' && (round.life === 0 || round.index >= round.deck.length)) round.outcome = 'loss';
    else if (round.index >= round.deck.length) round.outcome = 'complete';
    return true;
  }
  function day(date = new Date()) {
    return [date.getFullYear(),date.getMonth()+1,date.getDate()].map(n=>String(n).padStart(2,'0')).join('-');
  }
  function week(date = new Date()) {
    const monday = new Date(date);
    monday.setDate(monday.getDate() - (monday.getDay()+6)%7);
    return day(monday);
  }
  function standings(names, history) {
    const scores = names.map(name => ({name, wins:0, points:0, played:0}));
    for (const match of history) for (const entry of match) {
      const row = scores.find(candidate => candidate.name === entry.name);
      if (!row) continue;
      row.points += entry.points;
      row.wins += Number(entry.won);
      row.played++;
    }
    return scores.sort((a,b) => b.wins-a.wins || b.points-a.points || a.name.localeCompare(b.name));
  }

  function knockoutStage(round, total, teamCount) {
    return Math.min(Math.log2(teamCount) - 1, Math.floor(round * Math.log2(teamCount) / total));
  }
  function createKnockout(ids, teamCount) {
    if (![2, 4, 8].includes(teamCount) || ids.length < teamCount || ids.length > 200 || new Set(ids).size !== ids.length) {
      throw Error('Her takıma en az bir öğrenci gerekli. Oda en fazla 200 öğrenci alır.');
    }
    const active = Array.from({length:teamCount}, (_,i)=>i+1);
    return {assignments:Object.fromEntries(ids.slice().sort().map((id,i)=>[id,i%teamCount+1])),active,results:[]};
  }
  function knockoutRound(knockout, board, stage) {
    const stats = new Map(knockout.active.map(team=>[team,{count:0, score:0, time:0}]));
    for (const team of Object.values(knockout.assignments)) if (stats.has(team)) stats.get(team).count++;
    for (const row of board) {
      const team=knockout.assignments[row.uid];
      if(row.stage!==stage||!stats.has(team))continue;
      const stat=stats.get(team);
      stat.score+=row.stageScore;
      stat.time+=row.stageTime;
    }
    const results=[];
    for(let i=0;i<knockout.active.length;i+=2){
      const a=knockout.active[i], b=knockout.active[i+1], left=stats.get(a), right=stats.get(b);
      const scoreDifference=left.score*right.count-right.score*left.count;
      const timeDifference=left.time*right.count-right.time*left.count;
      const winner=scoreDifference!==0?(scoreDifference>0?a:b):timeDifference!==0?(timeDifference<0?a:b):Math.min(a,b);
      results.push({a,b,winner,scoreA:Math.round(left.score/left.count),scoreB:Math.round(right.score/right.count)});
    }
    return {...knockout,active:results.map(result=>result.winner),results:[...knockout.results,{matches:results}]};
  }
  const api = { knockoutStage, createKnockout, knockoutRound, topics, bosses, skins, questions, createRound, answer, advance, day, week, standings };
  if (typeof module === 'object') module.exports = api;
  else root.SPKVERSECORE = api;
})(globalThis);

