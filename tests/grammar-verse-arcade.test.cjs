const {test}=require('node:test');
const assert=require('node:assert/strict');
const A=require('../www/grammar-verse-arcade-data.js');
test('arcade ships distinct characters, linked paths and four endings per story',()=>{
  assert.equal(A.roster.length,14);
  assert.equal(new Set(A.roster.map(entry=>entry[0])).size,A.roster.length);
  for(const tree of [A.stories,A.frontier]){
    assert.equal(Object.values(tree).filter(node=>node.ending).length,4);
    for(const node of Object.values(tree))for(const [,next] of node.options||[])assert.ok(tree[next]);
  }
});
test('correct vocabulary charges the special and a combo spends it',()=>{
  const initial={enemy:12,health:8,charge:0,chain:0,turn:0};
  const first=A.combatTurn(initial,'charge',true);
  const second=A.combatTurn(first,'charge',true);
  const special=A.combatTurn(second,'special',true);
  assert.deepEqual(A.combatTurn(initial,'special',true),initial);
  assert.equal(special.charge,0);
  assert.equal(special.enemy,3);
});
test('deck choices have distinct effects and wrong answers cost health',()=>{
  const start={enemy:13,health:10,turn:2};
  assert.deepEqual(A.deckTurn(start,'Spark',true),{enemy:9,health:6,turn:3});
  assert.deepEqual(A.deckTurn(start,'Barrier',true),{enemy:12,health:10,turn:3});
  assert.deepEqual(A.deckTurn(start,'Barrier',false),{enemy:13,health:6,turn:3});
  assert.ok(Object.values(A.decks).every(deck=>deck.hand.length===3&&deck.hand.every(card=>A.cards[card])));
});
