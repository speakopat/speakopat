(function(root){
  'use strict';
  const Q=[
    ['Track','The bell ___ before the race began.','had rung',['has rung','rings','was ring'],'Past perfect places an earlier event before another past event.'],
    ['Track','If you touch the barrier, you ___ speed.','lose',['would lose','had lost','are lose'],'A zero conditional describes a rule that applies every time.'],
    ['Track','The runners ___ down the hall when the lights went out.','were running',['are running','have run','was running'],'Use past continuous for the action already in progress.'],
    ['Track','She ran ___ than her teammate.','faster',['fastest','more fast','fast'],'Use a comparative with than.'],
    ['Stadium','What does “equaliser” mean?','A goal that makes the scores level',['The first kick of the match','A shot that misses the goal','A substitute player'],'An equaliser brings both teams to the same score.'],
    ['Stadium','Choose the natural instruction.','Aim for the far corner.',['Aim to the far corner.','Aim at toward the far corner.','Aiming the far corner.'],'Aim for + target is natural in a sports instruction.'],
    ['Stadium','We ___ the ball to the winger twice already.','have passed',['were passing','pass','will pass'],'Already and the current result fit the present perfect.'],
    ['Stadium','Complete the phrase: “Take ___ shot.”','a',['an','many','those'],'Shot is a singular countable noun.'],
    ['Arena','If we ___ early, we would have won the round.','had blocked',['block','would block','have blocked'],'A third conditional uses past perfect in the if-clause.'],
    ['Arena','“Dodge” means ___.','move quickly to avoid something',['move slowly toward something','strike with both hands','stop and speak'],'A dodge is a quick movement out of danger.'],
    ['Arena','The arena ___ by the team before every tournament.','is checked',['checks','has checking','is check'],'Use is + past participle for a present passive.'],
    ['Arena','Choose the best advice.','You should defend first.',['You should to defend first.','You must defending first.','You should defended first.'],'Modal verbs take the bare infinitive.'],
    ['Team','Which line suggests a shared plan?','Let’s cover both entrances.',['Both entrances covers us.','Let covering the entrance.','We cover to both.'],'Let’s + base verb makes a suggestion.'],
    ['Team','Pick a polite request for help.','Could you guard this side?',['You could guarding this side?','Guarded this side?','Do you can guard this side?'],'Could you + base verb is a polite request.'],
    ['Team','The squad won because everyone ___.','worked together',['worked by together','worked with together','working together'],'Work together means cooperate.'],
    ['Team','“Hold your position” means ___.','Stay where you are.',['Run to the exit.','Give up your turn.','Move around the corner.'],'Hold your position means remain in the same place.'],
    ['Story','The map ___ the ranger gave you shows a river trail.','that',['where','whom','whose'],'That can introduce a defining clause about a thing.'],
    ['Story','By sunset, they ___ the missing messenger.','had found',['has found','finding','were found'],'Past perfect describes what was complete by a point in the past.'],
    ['Story','She asked whether the station ___ still open.','was',['does','have','were'],'A reported yes-or-no question uses statement word order.'],
    ['Story','You ___ cross here. The bridge is unsafe.','must not',['don’t have to','might','should to'],'Must not expresses a prohibition.'],
    ['Cards','Our shield can ___ the next attack.','block',['blocking','blocked','to block'],'Can takes the base form of the verb.'],
    ['Cards','“Discard” means ___.','put a card out of play',['pick a card from the deck','hide your hand from view','double your damage'],'Discard means remove a card from your hand or play.'],
    ['Cards','“Shuffle” means ___.','mix the cards in a random order',['remove all the weak cards','make the same move twice','copy the opponent’s hand'],'Shuffle means mix the cards before drawing.'],
    ['Cards','“Shield” means ___.','something that protects you',['a card you have discarded','a reward for losing a turn','a signal to draw again'],'A shield protects a player from damage.'],
    ['Cards','Unless you protect the last card, you ___ the round.','may lose',['would have lose','have losing','must to lose'],'Unless introduces an exception or condition.'],
    ['Cards','This card is stronger ___ the previous one.','than',['as','to','from'],'Use than after a comparative adjective.']
  ];
  const modes={
    sprint:{title:'Syntax Sprint',topic:'Track',reward:'Hız artışı · sağ şeritte bonus · üç doğruda roket'},
    shots:{title:'Word Cup',topic:'Stadium',reward:'Özel şut barı',phrase:'Aim for the far corner, then follow the shot.'},
    clash:{title:'Combo Clash',topic:'Arena',reward:'Özel hamle enerjisi · üç doğruda ekstra enerji'},
    relay:{title:'Signal Relay',topic:'Team',reward:'Takımın cephane ve özel hareket desteği'},
    story:{title:'Story Quest',topic:'Story',reward:'3D rota seçimi ve görev eşyası'},
    reddertude:{title:'Reddertude',topic:'Story',reward:'Reddertude ile 3D rota seçimi ve görev eşyası'},
    decks:{title:'Deck Tactics',topic:'Cards',reward:'İngilizce cevapla kart çağır, saldır veya tuzak kur'}
  };
  const branches={
    story:[
      {id:'west',name:'Find the Lantern Keeper',description:'The exhibition has gone dark. A keeper in the canteen knows a way to light the stage.',end:'Lantern Signal · the team lights the way together.',place:'Kantin rotası'},
      {id:'east',name:'Reach the Radio Room',description:'A broken broadcast points to a second route. Find someone who can relay your directions.',end:'The Last Broadcast · your message brings the school together.',place:'Üst kat rotası'}
    ],
    reddertude:[
      {id:'west',name:'Follow the Station Lights',description:'Reddertude sees a warning light across the hall. Find the source before the signal disappears.',end:'Light at the End of the Line · the warning reaches the team.',place:'Sinyal rotası'},
      {id:'east',name:'Trace the Silent Broadcast',description:'A recording goes quiet mid-sentence. Reddertude can follow the last words to find the missing transmitter.',end:'The Silent Broadcast · you restore the missing message.',place:'Yayın rotası'}
    ]
  };
  function questions(mode){
    const topic=modes[mode]?.topic;
    return Q.filter(x=>x[0]===topic).map(([,text,answer,distractors,explanation])=>({text,answer,distractors,explanation}));
  }
  const data={modes,branches,questions};
  if(typeof module==='object')module.exports=data;
  else root.V3_DATA=data;
})(globalThis);
