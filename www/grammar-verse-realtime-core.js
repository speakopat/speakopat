(function(root,build){
  if(typeof module==='object')module.exports=build(require('./grammar-verse-core.js'),require('./grammar-verse-arcade-data.js'));
  else root.SPKVERSEREALCORE=build(root.SPKVERSECORE,root.SPKVERSEARCADEDATA);
})(globalThis,function(C,D){
  'use strict';
  const modes=['sprint','shots','clash'];
  const duration=36000, quantum=100;
  function rng(seed){
    let state=seed>>>0;
    return ()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
  }
  function deck(mode,seed){
    const random=rng(seed);
    if(mode!=='shots')return C.questions([],random);
    return D.vocab.map(([prompt,answer,...remaining])=>{
      const explanation=remaining.pop();
      const choices=remaining.slice();
      choices.splice(Math.floor(random()*4),0,answer);
      return {prompt,answer,choices,explanation};
    });
  }
  const obstacles=seed=>[15,28,41,54,67,80,93].map((at,i)=>({at,lane:(seed+2*i+i*i)%3}));
  const keeper=(seed,t)=>[1,0,1,2][(Math.floor(t/850)+seed%4)%4];
  function valid(mode,action){
    const n=action?.value;
    if(!modes.includes(mode)||!Number.isInteger(n))return false;
    if(action.kind==='lane')return n>=0&&n<=2;
    if(action.kind==='answer')return n>=0&&n<=3&&Number.isInteger(action.question)&&action.question>=0&&action.question<=120;
    if(mode==='shots'&&action.kind==='shot')return n>=0&&n<=2;
    if(mode==='clash'&&action.kind==='attack')return n>=0&&n<=2;
    return false;
  }
  function simulate(room,actions,elapsed){
    const {mode,seed}=room;
    const end=Math.max(0,Math.min(duration,Math.floor(elapsed/quantum)*quantum));
    const competitors=new Map(room.state.players.map(p=>[p.uid,{...p,lane:1,meters:0,hp:mode==='clash'?16:3,goals:0,
      q:0,streak:0,charge:0,boostUntil:0,guardUntil:0,spentAt:-10000,answerAt:-10000,attackedAt:-10000}]));
    const allowed=actions.filter(a=>competitors.has(a.uid)&&Number.isFinite(a.at)&&a.at>=0&&a.at<=end&&valid(mode,a))
      .slice().sort((a,b)=>a.at-b.at||a.uid.localeCompare(b.uid)||a.slot-b.slot);
    const questions=deck(mode,seed), barriers=obstacles(seed);
    const totals=[0,0];
    let velocity=0, i=0, clock=0, finish=false, winners=[], ball=null, flash=null, ballUntil=0;
    function apply(a,t,alive){
      const p=competitors.get(a.uid);
      if((mode==='sprint'||mode==='clash')&&!alive.has(p.uid))return;
      if(a.kind==='lane'){p.lane=a.value;return;}
      if(a.kind==='answer'){
        if(p.q!==a.question||t-p.answerAt<1100)return;
        const q=questions[p.q%questions.length];p.answerAt=t;
        p.q++;
        if(q.choices[a.value]===q.answer){
          p.streak++;p.charge=Math.min(3,p.charge+1);
          if(mode==='sprint')p.boostUntil=t+2200;
        }else p.streak=0;
        return;
      }
      if(mode==='shots'&&a.kind==='shot'){
        if(t<p.spentAt+1250||t<ballUntil)return;
        p.spentAt=t;ballUntil=t+650;
        const special=p.charge>=2;
        if(special)p.charge-=2;
        const goal=special||a.value!==keeper(seed,t);
        if(goal){p.goals++;totals[p.team]++;}
        ball={from:p.lane,to:a.value,team:p.team,at:t,goal,special};
        return;
      }
      if(mode==='clash'&&a.kind==='attack'){
        if(t<p.spentAt+620)return;
        if(a.value===2&&p.charge<2)return;
        p.spentAt=t;
        if(a.value===1){p.guardUntil=t+1100;flash={from:p.uid,to:p.uid,at:t,text:'Savunma'};return;}
        const special=a.value===2;
        if(special)p.charge-=2;
        const enemies=[...competitors.values()].filter(x=>x.team!==p.team&&alive.has(x.uid)&&Math.abs(x.lane-p.lane)<=(special?1:0))
          .sort((x,y)=>x.hp-y.hp||x.uid.localeCompare(y.uid));
        const target=enemies[0];
        if(!target){flash={from:p.uid,at:t,text:'Iskaladı'};return;}
        const guarded=t<target.guardUntil;
        const hit=guarded?0:special?5:p.streak>=3?3:2;
        target.hp=Math.max(0,target.hp-hit);target.attackedAt=t;
        flash={from:p.uid,to:target.uid,at:t,text:hit?'−'+hit:'Blok'};
      }
    }
    for(let t=0;t<=end;t+=quantum){
      clock=t;
      const alive=new Set([...competitors.values()].filter(p=>p.hp>0).map(p=>p.uid));
      const frame=[];
      while(i<allowed.length&&allowed[i].at<=t)frame.push(allowed[i++]);
      const strike=a=>a.kind==='attack'&&a.value!==1;
      frame.sort((a,b)=>Number(strike(a))-Number(strike(b)));
      for(const action of frame)apply(action,t,alive);
      const values=[...competitors.values()];
      if(mode==='sprint'&&t){
        for(const p of values){
          if(!p.hp)continue;
          const boost=t<p.boostUntil;
          const previous=p.meters;
          velocity=boost?0.62:0.33;
          p.meters=Math.min(100,p.meters+velocity+(p.streak>=3&&p.lane===2?0.1:0));
          for(const barrier of barriers)if(barrier.at>previous&&barrier.at<=p.meters&&barrier.lane===p.lane){
            p.hp--;p.boostUntil=0;
          }
        }
        const finishers=values.filter(p=>p.meters>=100);
        if(finishers.length){winners=finishers.map(x=>x.uid);finish=true;break;}
        if(values.every(p=>!p.hp)){finish=true;break;}
      }
      if(mode==='clash'){
        const alive=[0,1].map(team=>values.some(x=>x.team===team&&x.hp>0));
        if(alive.some(x=>!x)){
          finish=true;winners=alive[0]===alive[1]?[]:values.filter(p=>p.team===(alive[0]?0:1)).map(x=>x.uid);break;
        }
      }
    }
    if(!finish&&end>=duration){
      finish=true;
      const values=[...competitors.values()];
      if(mode==='sprint'){
        const distance=Math.max(...values.map(x=>x.meters));
        winners=values.filter(p=>p.meters===distance&&distance>0).map(x=>x.uid);
      }else{
        const scores=mode==='shots'?totals:[0,1].map(team=>values.filter(p=>p.team===team).reduce((sum,p)=>sum+p.hp,0));
        if(scores[0]!==scores[1])winners=values.filter(p=>p.team===(scores[0]>scores[1]?0:1)).map(x=>x.uid);
      }
    }
    return {players:[...competitors.values()],winners,finish,clock,barriers,keeper:keeper(seed,clock),totals,ball,flash};
  }
  function finalState(room,match){
    return {...room.state,winners:match.winners,players:room.state.players.map(p=>{
      const observed=match.players.find(x=>x.uid===p.uid);
      return {...p,hp:observed.hp,
        progress:Math.round(observed.meters),
        score:room.mode==='shots'?observed.goals:room.mode==='clash'?observed.hp:Math.floor(observed.meters)};
    })};
  }
  return {modes,duration,quantum,deck,valid,simulate,finalState,keeper};
});

