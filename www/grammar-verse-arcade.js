(function () {
  'use strict';
  const D=window.SPKVERSEARCADEDATA, C=window.SPKVERSECORE;
  const lanes=['Sol','Orta','Sağ'];
  let pilot=0;
  const randomize=items=>{
    const copy=items.slice();
    for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}
    return copy;
  };
  const vocabulary=()=>randomize(D.vocab).map(([prompt,answer,...list])=>({prompt,answer,explanation:list.pop(),choices:randomize([answer,...list])}));
  const pilotKey='spk-verse-arcade-pilot';
  try{const remembered=Number(localStorage.getItem(pilotKey));if(D.roster[remembered])pilot=remembered;}catch{}
  function mount({root,paint,title,e,audio,meter}) {
    let game,timer,keyHandler;
    const button=(action,label,extra='')=>'<button type="button" data-arc="'+action+'" '+extra+'>'+label+'</button>';
    const header=(name,body)=>paint(title(name)+'<div class="verse-arc-header">'+portrait(D.roster[pilot])+
      ' <span>'+e(D.roster[pilot][0])+'</span>'+button('hub','Arcade menüsü')+'</div><div class="verse-room-links"><a href="#grammar-verse-play/'+game.mode+'/host">Oda Aç</a><a href="#grammar-verse-play/'+game.mode+'/join">Kodla Katıl</a></div>'+body);
    const card=body=>'<section class="verse-card">'+body+'</section>';
    function portrait([name,hue,mark]){
      return '<span class="verse-pilot" style="--pilot:'+hue+'" aria-hidden="true">'+mark+'</span>';
    }
    function stop(){clearInterval(timer);timer=null;if(keyHandler)window.removeEventListener('keydown',keyHandler);keyHandler=null;}
    function hub() {
      stop();game=null;
      paint(title('Grammar Verse Arcade')+'<p>Bir karakter seç, ardından kendi kuralları olan bir oyuna gir.</p>'+card('<h2>Karakterler</h2><div class="verse-roster">'+
        D.roster.map((entry,i)=>button('pilot',portrait(entry)+' '+e(entry[0]),'data-index="'+i+'" aria-pressed="'+(pilot===i)+'"')).join('')+'</div>')+
        '<div class="verse-grid">'+Object.entries(D.titles).map(([id,[name,desc]])=>'<article class="verse-card"><h2>'+e(name)+'</h2><p>'+e(desc)+'</p>'+button('start','Oyna','data-id="'+id+'"')+'<div class="verse-room-links"><a href="#grammar-verse-play/'+id+'/host">Oda Aç</a><a href="#grammar-verse-play/'+id+'/join">Kodla Katıl</a></div></article>').join('')+'</div>');
    }
    function end(name,result) {
      game.finished=true;
      stop();
      audio('playDone');
      header(name,card('<h2>'+e(result)+'</h2>'+button('start','Yeniden oyna','data-id="'+game.mode+'"')));
    }
    function ask(question,continuation) {
      game.question=question;game.onAnswer=continuation;game.feedback=null;render();
    }
    function questionUI(){
      const q=game.question;
      if(!q)return '';
      const feedback=game.feedback;
      return card('<h2>'+e(q.prompt)+'</h2><div class="verse-options">'+q.choices.map((choice,i)=>button('answer',e(choice),
        'data-index="'+i+'" class="verse-option'+(feedback&&choice===q.answer?' is-right':'')+(feedback&&choice===feedback.chosen&&!feedback.ok?' is-wrong':'')+'"'+(feedback?' disabled':''))).join('')+'</div>'+
        (feedback?'<p role="status">'+e(q.explanation||('Correct answer: '+q.answer))+'</p>'+button('continue','Devam et'):''));
    }
    function render(){
      const g=game;
      if(!g)return;
      let body='';
      if(g.mode==='sprint'){
        body=g.question?questionUI():card('<p>Ok tuşlarıyla veya şerit düğmeleriyle engellerden kaç. Üç doğru cevap bonus şeridini açar.</p>'+
          '<div data-track></div><div class="verse-topics">'+lanes.map((label,i)=>button('lane',label,'data-index="'+i+'"')).join('')+'</div>');
      } else if(g.mode==='shots'){
        body=card('<p>Şut '+(g.shot+1)+' / 5 · Gol '+g.goal+'</p>'+
          '<div class="verse-goal">'+lanes.map((label,i)=>button('shoot',label+(g.keeper===i?' · Kaleci burada':''),'data-index="'+i+'"'+(g.question||g.speech||g.kicked?' disabled':''))).join('')+'</div>'+
          (g.speech?'<p lang="en">Say aloud: <strong>'+e(g.speech)+'</strong></p><p>Cümleyi sesli söyle veya yazılı olarak oku.</p>'+button('speech','Özel şutu aç'):'')+
          (g.kicked?'<p role="status">'+e(g.kicked)+'</p>'+button('shot-next',g.shot===4?'Skoru gör':'Sıradaki şut'):'')+
          (g.power?'<p>Özel şut hazır. Kalecinin bulunduğu bölgeyi de geçebilir.</p>':''))+questionUI();
      } else if(g.mode==='clash'||g.mode==='decks'){
        body=card(meter('Enerji',g.battle.health,g.mode==='clash'?8:10)+meter('Rakip',g.battle.enemy,g.mode==='clash'?12:13)+
          (g.mode==='clash'?'<p>Kombo '+g.battle.chain+' · Özel güç '+g.battle.charge+' / 2</p>':'<p>Tur '+Math.min(g.battle.turn+1,10)+' / 10</p>')+
          (!g.question?(g.mode==='clash'?['strike','guard','charge','special'].map((move,i)=>button('attack',['Vuruş','Savunma','Kelime gücü','Özel vuruş'][i],
            'data-id="'+move+'"'+(move==='special'&&g.battle.charge<2?' disabled':''))).join(' '):
            (!g.deck?Object.entries(D.decks).map(([id,deck])=>button('deck',deck.label,'data-id="'+id+'"')).join(' '):
              '<div class="verse-grid">'+D.decks[g.deck].hand.map(name=>'<article><h3>'+name+'</h3><p lang="en">'+D.cards[name].text+'</p>'+button('attack','Oyna','data-id="'+name+'"')+'</article>').join('')+'</div>')):''))+questionUI();
      } else if(g.mode==='relay'){
        const task=D.relay[g.turn%D.relay.length];
        body=card('<p>Takım '+(g.turn%2===0?'Amber':'Teal')+' · Ortak hedef '+g.score+' / 6 · Tur '+(g.turn+1)+' / 8</p><h2>'+e(task.type)+'</h2>'+
          (g.question?'':('<p lang="en">'+e(task.prompt)+'</p>'+(task.banned?'<p>Yasak kelimeler: '+task.banned.map(e).join(', ')+'</p>':'')+
          '<details><summary>Öğretmen için örnek</summary><p lang="en">'+e(task.sample||'')+'</p></details>'+
          button('relay-pass','Görev tamamlandı')+' '+button('relay-next','Sırayı ver'))))+questionUI();
      } else if(g.mode==='story'||g.mode==='reddertude'){
        const node=g.story[g.node];
        body=card('<p lang="en">'+e(node.text)+'</p>'+
          (node.ending?'<h2>'+e(node.ending)+'</h2>'+button('start','Başka bir yol dene','data-id="'+g.mode+'"'):
          (!g.question?node.options.map(([label,id])=>button('story-route',e(label),'data-id="'+id+'"')).join(' '):'')))+questionUI();
      }
      header(D.titles[g.mode][0],body);
      if(g.mode==='sprint'&&!g.question)drawTrack();
      if(g.feedback)root.querySelector('[data-arc=continue]')?.focus();
    }
    function drawTrack(){
      const target=root.querySelector('[data-track]');
      if(!target)return;
      const g=game;
      target.innerHTML=meter('Parkur',Math.floor(g.pos),100)+'<p>Can '+g.life+' · '+(g.boost?'Hız artışı':'Normal tempo')+
        (g.bonus?' · Bonus şeridi açık':'')+'</p><div class="verse-track">'+lanes.map((lane,i)=>{
          const obstacle=g.obstacles.find(o=>o.lane===i&&o.at>g.pos&&o.at-g.pos<=23);
          return '<div class="verse-lane" aria-label="'+lane+'">'+(obstacle?'<span class="verse-obstacle" style="--at:'+Math.max(6,90-(obstacle.at-g.pos)*3)+'%">▲</span>':'')+
            (g.lane===i?portrait(D.roster[pilot]):'')+'</div>';
        }).join('')+'</div>';
    }
    function sprintTick(){
      if(!root.isConnected){stop();return;}
      const g=game;
      if(g.question)return;
      const previous=g.pos;
      g.pos=Math.min(100,g.pos+(g.boost?3:1.25)+(g.bonus&&g.lane===2?1:0));
      g.boost=Math.max(0,g.boost-1);
      if(g.obstacles.some(o=>o.at>previous&&o.at<=g.pos&&g.lane===o.lane)){g.life--;audio('playFail');}
      if(g.life===0||g.pos===100)return end('Syntax Sprint',g.life?'Parkuru tamamladın!':'Engeller canını tüketti.');
      if(g.checkpoints[0]<=g.pos){
        g.checkpoints.shift();
        ask(g.grammar.shift(),ok=>{if(ok){g.correct++;g.boost=8;g.bonus=g.correct===3;}});
      } else drawTrack();
    }
    function shotChallenge(){
      ask(game.words[game.shot%game.words.length],ok=>{
        if(ok)game.speech=['I can aim at the open corner.','I will pass the ball to my teammate.','The goalkeeper is standing in the middle.','We scored after a quick pass.','I can take the final shot.'][game.shot];
      });
    }
    function relayTurn(success){
      if(success)game.score++;
      game.turn++;
      if(game.score>=6||game.turn>=8)return end('Signal Relay',game.score>=6?'İki takım da ortak hedefe ulaştı.':game.score+' / 6 görev tamamlandı.');
      const task=D.relay[game.turn%D.relay.length];
      if(task.type==='Signal')ask({...task,explanation:'This phrase fits the instruction.'},ok=>relayTurn(ok));
      else render();
    }
    function jump(id){
      const g=game;
      g.node=id;
      const caseData=g.story[id];
      if(caseData.q){
        const [prompt,answer,...wrong]=caseData.q;
        const q={prompt,answer,choices:randomize([answer,...wrong])};
        ask(q,ok=>{if(!ok)ask(q,g.onAnswer);});
      } else {if(caseData.ending)audio('playDone');render();}
    }
    function start(mode){
      if(!Object.hasOwn(D.titles,mode))return;
      stop();
      game={mode,words:vocabulary(),grammar:C.questions([])};
      audio('playStartQ');
      if(mode==='sprint'){
        Object.assign(game,{pos:0,lane:1,life:3,correct:0,boost:0,bonus:false,checkpoints:[18,42,66],
          obstacles:[13,30,49,58,74,84,94].map((at,i)=>({at,lane:(i+pilot)%3}))});
        keyHandler=event=>{
          if(!game.question&&['ArrowLeft','ArrowRight'].includes(event.key)){
            event.preventDefault();
            game.lane=Math.max(0,Math.min(2,game.lane+(event.key==='ArrowRight'?1:-1)));
            drawTrack();
          }
        };
        window.addEventListener('keydown',keyHandler);
        timer=setInterval(sprintTick,230);
      } else if(mode==='shots'){
        Object.assign(game,{shot:0,goal:0,keeper:Math.floor(Math.random()*3),power:false,kicked:'',speech:''});
        return shotChallenge();
      } else if(mode==='clash'||mode==='decks'){
        game.battle=mode==='clash'?{enemy:12,health:8,charge:0,chain:0,turn:0}:{enemy:13,health:10,turn:0};
      } else if(mode==='relay')Object.assign(game,{turn:0,score:0});
      else if(mode==='story'||mode==='reddertude')Object.assign(game,{node:'start',story:mode==='reddertude'?D.frontier:D.stories});
      render();
    }
    root.addEventListener('click',event=>{
      const b=event.target.closest('[data-arc]');
      if(!b)return;
      const {arc,id,index}=b.dataset;
      if(arc==='hub')return hub();
      if(arc==='pilot'&&D.roster[index]){
        pilot=Number(index);
        try{localStorage.setItem(pilotKey,String(pilot));}catch{}
        hub();root.querySelector('[data-arc=pilot][data-index="'+index+'"]')?.focus();return;
      }
      if(arc==='start')return start(id);
      const g=game;
      if(!g)return;
      if(arc==='answer'&&g.question&&!g.feedback){
        const chosen=g.question.choices[Number(index)];
        const ok=chosen===g.question.answer;
        g.feedback={chosen,ok};audio(ok?'playPoints':'playFail');render();
      } else if(arc==='continue'&&g.feedback){
        const ok=g.feedback.ok, next=g.onAnswer;
        g.question=null;g.feedback=null;
        next(ok);
        if(root.isConnected&&!g.finished)render();
      } else if(arc==='lane'&&!g.question){g.lane=Number(index);drawTrack();}
      else if(arc==='shoot'&&!g.kicked&&!g.question&&!g.speech){
        const goal=g.power||Number(index)!==g.keeper;
        g.kicked=goal?'Gol!':'Kaleci kurtardı.';
        g.goal+=Number(goal);g.power=false;audio(goal?'playPoints':'playFail');render();
      } else if(arc==='speech'){g.speech='';g.power=true;render();}
      else if(arc==='shot-next'&&g.kicked){
        if(g.shot===4)return end('Word Cup',g.goal+' / 5 gol.');
        g.shot++;g.kicked='';g.keeper=Math.floor(Math.random()*3);shotChallenge();
      } else if(arc==='deck'&&D.decks[id]){g.deck=id;render();}
      else if(arc==='attack'&&!g.question){
        const engine=g.mode==='clash'?D.combatTurn:D.deckTurn;
        const pool=id==='charge'?g.words:g.grammar;
        ask(pool[g.battle.turn%pool.length],ok=>{
          g.battle=engine(g.battle,id,ok);
          if(!g.battle.enemy||!g.battle.health||g.battle.turn===10){
            g.finished=true;end(D.titles[g.mode][0],!g.battle.enemy?'Rakip yenildi!':'Tur sona erdi.');return;
          }
        });
      } else if(arc==='relay-pass')relayTurn(true);
      else if(arc==='relay-next')relayTurn(false);
      else if(arc==='story-route'&&g.story?.[id])jump(id);
    });
    window.addEventListener('hashchange',stop,{once:true});
    const target=location.hash.split('/')[1];
    if(Object.hasOwn(D.titles,target||''))start(target);
    else hub();
  }
  window.SPKVERSEARCADE={mount};
})();

