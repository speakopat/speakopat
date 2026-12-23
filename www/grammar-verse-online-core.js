(function(root, build) {
  if(typeof module==='object')module.exports=build(require('./grammar-verse-core.js'),require('./grammar-verse-arcade-data.js'));
  else root.SPKVERSEONLINECORE=build(root.SPKVERSECORE,root.SPKVERSEARCADEDATA);
})(globalThis,function(C,D){
  'use strict';
  const lessonTitles={boss:'Boss Battles',practice:'Practice Arena',daily:'Günlük Görev'};
  const titles={...Object.fromEntries(Object.entries(D.titles).map(([key,value])=>[key,value[0]])),...lessonTitles};
  const lanes=['Sol','Orta','Sağ'];
  const playerDeck=player=>(D.decks[player.deck]||D.decks.swift).hand;
  const limit={sprint:10,shots:5,clash:10,relay:8,story:3,reddertude:3,decks:10,boss:10,practice:8,daily:5};
  const modes=Object.keys(titles);
  const modesWithRounds=['sprint','shots','clash','relay','decks','boss','practice','daily'];
  const storyGame=mode=>mode==='story'||mode==='reddertude';
  const MAX_PLAYERS=8;
  const TURN_SECONDS=25;
  function rng(seed){
    let value=seed>>>0;
    return ()=>{value=(Math.imul(value,1664525)+1013904223)>>>0;return value/4294967296;};
  }
  const ordered=(items,random)=>{
    const result=items.slice();
    for(let i=result.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}
    return result;
  };
  function createState(mode,roster){
    if(!modes.includes(mode)||roster.length<2||roster.length>MAX_PLAYERS||new Set(roster.map(p=>p.uid)).size!==roster.length)throw Error('Geçerli bir oda için 2–8 oyuncu gerekiyor.');
    return {players:roster.map((p,index)=>({uid:p.uid,name:p.name,pilot:p.pilot,deck:D.decks[p.deck]?p.deck:"swift",
      team:index%2,score:0,progress:0,streak:0,hp:mode==='sprint'?3:10,charge:0,last:-1})),
      boss:18,shared:0,node:'start',chain:0,activeTeam:0,winners:[],ending:''};
  }
  const makeQuestion=(prompt,answer,wrong,explanation,random)=>({prompt,answer,choices:ordered([answer,...wrong],random),explanation:explanation||''});
  function scenario(mode){return mode==='reddertude'?D.frontier:D.stories;}
  function question(room){
    const {mode,seed,round,state}=room;
    const random=rng(seed+round*3571);
    if(storyGame(mode)){
      const node=scenario(mode)[state.node];
      if(!node.q)return null;
      const [prompt,answer,...wrong]=node.q;
      return makeQuestion(prompt,answer,wrong,'Correct answer: '+answer,random);
    }
    if(mode==='relay'){
      const task=D.relay[round%D.relay.length];
      if(task.answer)return {prompt:task.prompt,answer:task.answer,choices:task.choices,explanation:'Choose the phrase that fits the instruction.'};
      return null;
    }
    if(mode==='shots'||(mode==='clash'&&round%3===1)){
      const [prompt,answer,...rest]=D.vocab[(round+seed)%D.vocab.length];
      const explanation=rest.pop();
      return makeQuestion(prompt,answer,rest,explanation,random);
    }
    const deck=C.questions([],rng(seed));
    return deck[round%deck.length];
  }
  function choices(room,player){
    switch(room.mode){
      case 'sprint':return lanes;
      case 'shots':return lanes.map(x=>x+' şut');
      case 'clash':return ['Vuruş','Savunma','Kelime gücü',...(player.charge>=2?['Özel vuruş']:[])];
      case 'decks':return playerDeck(player).map(card=>card+' · '+D.cards[card].text);
      case 'story':case 'reddertude':return scenario(room.mode)[room.state.node].options?.map(x=>x[0])||[];
      case 'relay':{
        const task=D.relay[room.round%D.relay.length];
        return task.answer?[]:['Pas','Grup görevini tamamladı'];
      }
      default:return [];
    }
  }
  function expected(room,p){
    if(room.mode==='relay')return p.team===room.state.activeTeam;
    return !['clash','decks','sprint','boss'].includes(room.mode)||p.hp>0;
  }
  function validMove(room,player,action){
    if(!expected(room,player)||!action)return false;
    const q=question(room), options=choices(room,player);
    return Number.isInteger(action.answer)&&Number.isInteger(action.move)&&
      (q?action.answer>=0&&action.answer<q.choices.length:action.answer===-1)&&
      (options.length?action.move>=0&&action.move<options.length:action.move===-1);
  }
  function teamDamage(mode,player,action,correct){
    if(!action||!correct)return {hit:0,block:0,heal:0,charge:player.charge};
    if(mode==='decks'){
      const card=D.cards[playerDeck(player)[action.move]];
      return {hit:card.damage,block:card.guard,heal:card.heal,charge:0};
    }
    const powers=[
      {hit:2+(player.streak%3===0?2:0),block:0,heal:0,charge:player.charge},
      {hit:1,block:3,heal:0,charge:player.charge},
      {hit:1,block:1,heal:0,charge:Math.min(2,player.charge+1)},
      {hit:5,block:2,heal:0,charge:0}
    ];
    return powers[action.move];
  }
  function resolve(room,moves){
    const {mode,round}=room;
    const state={...room.state,players:room.state.players.map(x=>({...x}))};
    const q=question(room);
    const accepted=new Map(), correct=new Set();
    for(const p of room.state.players){
      const action=moves.get(p.uid);
      if(!validMove(room,p,action))continue;
      accepted.set(p.uid,action);
      if(q&&q.choices[action.answer]===q.answer)correct.add(p.uid);
    }
    let event='';
    if(storyGame(mode)){
      const node=scenario(mode)[state.node];
      const votes=node.options.map(()=>0);
      for(const [uid,action] of accepted)if(!q||correct.has(uid))votes[action.move]++;
      const winner=votes[1]>votes[0]?1:0;
      state.node=node.options[winner][1];state.ending=scenario(mode)[state.node].ending||'';
      event='Grup seçimi: '+node.options[winner][0]+'.';
    }else if(mode==='relay'){
      const success=q?correct.size>0:[...accepted.values()].some(action=>action.move===1);
      if(success){state.shared++;for(const p of state.players)if(p.team===state.activeTeam)p.score++;}
      state.activeTeam=1-state.activeTeam;
      event=success?'Takım ortak hedefe bir puan ekledi.':'Sıra diğer takıma geçti.';
    }else if(mode==='clash'||mode==='decks'){
      const power=new Map();
      for(const p of state.players.filter(p=>p.hp>0)){
        const wasCorrect=correct.has(p.uid);
        p.streak=wasCorrect?p.streak+1:0;
        power.set(p.uid,teamDamage(mode,p,accepted.get(p.uid),wasCorrect));
      }
      for(const p of state.players.filter(p=>power.has(p.uid))){
        const own=power.get(p.uid);
        const opponents=room.state.players.filter(x=>x.team!==p.team&&power.has(x.uid));
        const incoming=opponents.length?Math.ceil(opponents.reduce((n,x)=>n+power.get(x.uid).hit,0)/opponents.length):0;
        p.hp=Math.max(0,Math.min(10,p.hp+own.heal)-Math.max(0,incoming-own.block));
        p.charge=own.charge;p.score+=own.hit;p.last=accepted.get(p.uid)?.move??-1;
      }
      event='İki takımın hamleleri aynı anda uygulandı.';
    }else{
      const keeper=(room.seed+round*2)%3;
      const obstacle=(room.seed+round)%3;
      for(const p of state.players){
        const action=accepted.get(p.uid),right=correct.has(p.uid);
        if(!expected(room,p))continue;
        p.streak=right?p.streak+1:0;
        p.last=action?.move??-1;
        if(mode==='sprint'){
          if(action?.move===obstacle&&!right)p.hp=Math.max(0,p.hp-1);
          p.progress=Math.min(100,p.progress+(action?(right?16:7):2)+(right&&p.streak>=3&&action.move===2?5:0));
        }else if(mode==='shots'){
          if(action&&((right&&action.spoken)||action.move!==keeper))p.score++;
        }else if(mode==='boss'){
          if(right){const damage=p.streak%3===0?2:1;state.boss=Math.max(0,state.boss-damage);p.score+=damage;}
          else p.hp=Math.max(0,p.hp-1);
        }else if(right)p.score++;
      }
      if(mode==='sprint')event='Engel '+lanes[obstacle].toLowerCase()+' şeritteydi.';
      if(mode==='shots')event='Kaleci '+lanes[keeper].toLowerCase()+' tarafa atladı. Doğru kelime cevabı ve söyleme görevi özel şut açar.';
    }
    let done=storyGame(mode)?Boolean(state.ending):modesWithRounds.includes(mode)&&round+1>=limit[mode];
    if(mode==='sprint')done||=state.players.some(p=>p.progress===100)||state.players.every(p=>p.hp===0);
    if(mode==='relay')done||=state.shared>=6;
    if(mode==='boss')done||=state.boss===0||state.players.every(p=>p.hp===0);
    if(mode==='clash'||mode==='decks')done||=[0,1].some(team=>!state.players.some(p=>p.team===team&&p.hp>0));
    if(done){
      if(mode==='clash'||mode==='decks'){
        const totals=[0,1].map(team=>{
          const players=state.players.filter(p=>p.team===team);
          return players.reduce((n,p)=>n+p.hp,0)/players.length;
        });
        state.winners=totals[0]===totals[1]?[]:state.players.filter(p=>p.team===(totals[0]>totals[1]?0:1)).map(p=>p.uid);
      }else if(['sprint','shots','practice','daily'].includes(mode)){
        const stat=mode==='sprint'?'progress':'score';
        const maximum=Math.max(...state.players.map(p=>p[stat]));
        state.winners=state.players.filter(p=>p[stat]===maximum).map(p=>p.uid);
      }
    }
    return {state,done,result:{event,answer:q?.answer||'',explanation:q?.explanation||'',correct:[...correct]}};
  }
  return {modes,titles,limit,MAX_PLAYERS,TURN_SECONDS,storyGame,scenario,createState,question,choices,expected,resolve,validMove};
});

