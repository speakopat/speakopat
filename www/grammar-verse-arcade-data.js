(function (root) {
  'use strict';
  const roster = [
    ['Emirhan','#f8ce76','◆'],['Samet Hoca','#bed5fa','✦'],['Ozan Teacher','#ffd36d','★'],['Utku','#89e9cc','▲'],
    ['Elif','#ffa8cc','✿'],['Feride Elif','#bc9df7','✧'],['Defne','#81d3f4','✦'],['Escobar Teacher','#f59280','⚡'],
    ['Duran Mizah','#eccb7c','☀'],['Angus','#f3ab76','⬢'],['Koca Boran','#a9cf6e','▣'],['Pati','#f2acd3','✿'],
    ['DJ Ritim','#7fe1f3','♫'],['Astro Ada','#c7b5fb','✶']
  ];
  const titles={
    sprint:['Syntax Sprint','Şerit değiştir, engelden kaç ve doğru cevapla hız kazan.'],
    shots:['Word Cup','Kelime ve konuşma görevleriyle özel şut aç.'],
    clash:['Combo Clash','Kelime gücüyle rakibi sersemlet, gramerle kombo yap.'],
    relay:['Signal Relay','Takımlar ipuçlarını ve dil görevlerini çözerek ortak hedefe ulaşır.'],
    reddertude:['Reddertude','İngilizce kararlarla fırtınadan önce kasabaya ulaş.'],
    story:['Story Quest','Seçimlerin güzergâhını ve İngilizce hikâyenin sonunu belirler.'],
    decks:['Deck Tactics','Bir deste seç, gramer cevaplarıyla kart etkilerini kullan.']
  };
  const vocab = [
    ['Which word means “to repair something”?','fix','hide','lend','drop','To fix something is to make it work again.'],
    ['Choose the synonym of “rapid”.','fast','quiet','rough','narrow','Rapid describes something that happens quickly.'],
    ['The opposite of “borrow” is ___.','lend','own','buy','trade','You borrow from someone and lend to someone.'],
    ['“We ran out of water.” What happened?','We had no water left.','We spilled some water.','We found extra water.','We turned off the tap.','Run out of means to use all of something.'],
    ['Which verb completes “___ a decision”?','make','do','hold','put','Make a decision is the usual collocation.'],
    ['“Could you turn down the music?” means ___.','Make it quieter.','Change the song.','Move the speakers.','Turn the music on.','Turn down means to reduce the volume.']
  ];
  const relay = [
    {type:'Clue',prompt:'Describe “library” in English.',banned:['book','read','quiet'],sample:'It is a place where you can borrow a novel.'},
    {type:'Speaking',prompt:'Ask a teammate to repeat an instruction politely.',sample:'Could you say that again, please?'},
    {type:'Clue',prompt:'Describe “umbrella” in English.',banned:['rain','wet','open'],sample:'You hold it over your head when the weather is bad.'},
    {type:'Signal',prompt:'Choose the phrase that means “keep going”.',answer:'Carry on',choices:['Give up','Carry on','Put off','Slow down']},
    {type:'Speaking',prompt:'Explain why your team should take the longer path.',sample:'We should take the longer path because it is safer.'},
    {type:'Signal',prompt:'Choose the polite request.',answer:'Could you help me?',choices:['Help now.','Could you help me?','I help you.','Do my work.']}
  ];
  const stories = {
    start:{text:'The lights go out just before the school exhibition. A radio on the stage crackles: “We need a message that everyone can understand.”',options:[['Follow the radio signal','roof'],['Go to the workshop','workshop']]},
    roof:{text:'On the roof, you meet a group who can see the whole courtyard. You need to tell them exactly where to look.',q:['“Look ___ the gate, next to the flag.”','at','to','by','from'],options:[['Ask the crowd to guide you','crowd'],['Follow a light into the courtyard','courtyard']]},
    workshop:{text:'The workshop has spare cables and a note written in a hurry. One missing word changes what the note means.',q:['“The cable ___ connects the radio is missing.”','that','where','whose','whom'],options:[['Build a portable radio','repair'],['Visit the caretaker','caretaker']]},
    crowd:{text:'You give one clear instruction from the roof. The crowd repeats it across the courtyard, and the show begins under lanterns.',ending:'Lantern Signal'},
    courtyard:{text:'The moving light belongs to a lost visitor. You guide them back and invite them to open the exhibition with you.',ending:'The Unexpected Guest'},
    repair:{text:'The radio works again. Your short English message brings everyone back to the stage before the first performance.',ending:'The Last Broadcast'},
    caretaker:{text:'The caretaker brings a box of hand-drawn signs. Together you write clear directions and make a completely unplugged exhibition.',ending:'No Power Needed'}
  };

  const frontier = {
    start:{text:'Your parcel arrives at a tiny frontier station just as a dust storm cuts the telegraph line. The town needs a clear message before sunset.',options:[['Take the ridge trail','ridge'],['Follow the old rail line','rail']]},
    ridge:{text:'A ranger stops you at a fork. Give a clear instruction before the wind hides the trail markers.',q:['“Walk ___ the bridge, then turn left.”','across','during','until','since'],options:[['Guide the supply wagon','wagon'],['Light the hill beacon','beacon']]},
    rail:{text:'At the platform, the conductor asks you to interpret a note left by the missing dispatcher.',q:['“The wagon had left ___ we reached the station.”','before','while','during','until then'],options:[['Carry the telegram to the depot','telegram'],['Help the passengers reach town','passengers']]},
    wagon:{text:'The driver follows your directions and everyone gets supplies before the storm arrives.',ending:'The Last Wagon'},
    beacon:{text:'Your lantern flashes the all-clear. The town answers with lights in its windows.',ending:'Beacon at Sundown'},
    telegram:{text:'The stationmaster reads your message aloud. The next train stops exactly where it is needed.',ending:'The Sunset Telegram'},
    passengers:{text:'You make sure nobody is left behind. At the town hall, the passengers tell the whole story in their own words.',ending:'A Town That Listens'}
  };
  const decks={
    swift:{label:'Swift',hand:['Spark','Pulse','Focus']},
    guard:{label:'Guard',hand:['Barrier','Pulse','Repair']},
    tact:{label:'Tactic',hand:['Focus','Barrier','Spark']}
  };
  const cards={
    Spark:{text:'Deal 4 damage',damage:4,guard:0,heal:0},
    Pulse:{text:'Deal 3 damage, block 1',damage:3,guard:1,heal:0},
    Focus:{text:'Deal 2 damage, block 2',damage:2,guard:2,heal:0},
    Barrier:{text:'Deal 1 damage, block 4',damage:1,guard:4,heal:0},
    Repair:{text:'Recover 2 energy, block 2',damage:0,guard:2,heal:2}
  };
  function deckTurn(state, card, correct) {
    if(state.enemy===0||state.health===0||!cards[card])return state;
    const ability=correct?cards[card]:{damage:0,guard:0,heal:0};
    const round=state.turn+1;
    const enemy=Math.max(0,state.enemy-ability.damage);
    const retaliation=enemy?Math.max(0,(round%3===0?4:2)-ability.guard):0;
    return {enemy,health:Math.max(0,Math.min(10,state.health+ability.heal)-retaliation),turn:round};
  }
  function combatTurn(state, move, correct) {
    if(state.enemy===0||state.health===0||!['strike','guard','charge','special'].includes(move)||
        (move==='special'&&state.charge<2))return state;
    const chain=correct?state.chain+1:0;
    const bonus=chain>0&&chain%3===0?2:0;
    const damage=correct?{strike:2+bonus,guard:1,charge:1,special:5+bonus}[move]:0;
    const enemy=Math.max(0,state.enemy-damage);
    const charge=Math.max(0,Math.min(2,state.charge+(correct&&move==='charge'?1:0)-(move==='special'?2:0)));
    const retaliation=enemy&&!(correct&&['guard','special'].includes(move))?1:0;
    return {enemy,health:Math.max(0,state.health-retaliation),charge,chain,turn:state.turn+1};
  }
  const api={roster,titles,vocab,relay,stories,frontier,decks,cards,deckTurn,combatTurn};
  if(typeof module==='object')module.exports=api;
  else root.SPKVERSEARCADEDATA=api;
})(globalThis);

