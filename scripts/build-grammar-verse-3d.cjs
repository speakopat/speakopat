const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..','www');
const out=path.join(root,'grammar-verse-3d');
const modes={
  sprint:{title:'Syntax Sprint',source:'doga-run',effect:'if(Tt!=="run"||!re||re.over)return false;re.verseBoost=5;if(result.streak%3===0&&re.pow.rocket<=0){re.pow.rocket=3;re.launch()}return true;'},
  shots:{title:'Word Cup',source:'doga-kafa',effect:'const player=Ne?.p[result.slot??(wt>=0?wt:0)];if(!player||Ne.phase!=="play")return false;player.pow=Math.min(600,player.pow+(result.speaking?330:210));return true;'},
  clash:{title:'Combo Clash',source:'doga-fighter',effect:'const player=ue.S?.p[result.slot??(ue.side>=0?ue.side:0)];if(!player||player.hp<=0)return false;player.en=Math.min(100,player.en+(result.streak%3===0?48:25));return true;'},
  relay:{title:'Signal Relay',source:'doga-stars',effect:'const players=V.S?.p;const own=players?.[result.slot??(V.side>=0?V.side:0)];if(!own||own.dead)return false;for(const p of players)if(p.tm===own.tm&&!p.dead){p.am=Math.min(3,p.am+.7);p.sc=Math.min(1000,p.sc+190)}return true;'},
  story:{title:'Story Quest',source:'doga-rpg',effect:'if(!wn||!Array.isArray(wn.it))return false;const index=result.route==="west"?0:1;wn.it[index]=Math.min(9,(wn.it[index]||0)+1);return true;'},
  reddertude:{title:'Reddertude',source:'doga-rpg',effect:'if(!wn||!Array.isArray(wn.it))return false;const index=result.route==="west"?1:2;wn.it[index]=Math.min(9,(wn.it[index]||0)+1);return true;'},
  decks:{title:'Deck Tactics',source:'doga-kart'}
};
function replace(source,needle,replacement,label){
  const index=source.indexOf(needle);
  assert.notEqual(index,-1,label+' anchor is missing');
  assert.equal(source.indexOf(needle,index+needle.length),-1,label+' anchor is ambiguous');
  return source.slice(0,index)+replacement+source.slice(index+needle.length);
}
function game(mode,source){
  const manifest=modes[mode];
  source=replace(source,'<script type="module">','<script src="lesson-data.js"></script><script src="lesson.js"></script><script src="checkpoints.js"></script><script src="bridge.js"></script><script type="module">\nconst localStorage=window.V3.local,sessionStorage=window.V3.session;\n','main module');
  source=source.replace(/window\.parent\.DOGA_NET/g,'window.VERSE_3D_NET');
  source=source.replaceAll('window.localStorage','window.V3.local').replaceAll('window.sessionStorage','window.V3.session');
  if(mode==='sprint')source=replace(source,'a=this.speed*e;this.d+=a','a=this.speed*e*(this.verseBoost>0?(this.lane===1?1.5:1.28):1);this.verseBoost=Math.max(0,(this.verseBoost||0)-e);this.d+=a','speed modifier');
  if(mode==='sprint'){
    source=replace(source,'(this.now()-this.startAt)/1e3','(window.V3.raceClock(this.now())-this.startAt)/1e3','paused race clock');
    source=replace(source,'function rg(n){if(Tt==="run"&&qi>0)', 'function rg(n){if(window.V3.frame(Tt==="run"&&qi<=0&&oi<=0&&!re.over,Pt==="race")){Km();if(Pt==="race")$i.tick(re);return}if(Tt==="run"&&qi>0)','automatic running checkpoint');
  }
  if(mode==='shots'){
    source=replace(source,'function Qi(n,e,t){if(n.ev=[],n.phase==="end")','function Qi(n,e,t){if(window.V3.frame(n.phase==="play",Gh())){n.ev=[];return n}if(n.ev=[],n.phase==="end")','automatic stadium checkpoint');
  }
  if(mode==='clash'){
    source=replace(source,'function zc(n,e,t){n.ev=[],n.t++;','function zc(n,e,t){if(window.V3.frame(n.ph==="fight",ue.far())){n.ev=[];return}n.ev=[],n.t++;','automatic fighter checkpoint');
  }
  if(mode==='relay'){
    source=replace(source,'function qf(n,e){if(n.ev=[],n.end)','function qf(n,e){if(window.V3.frame(n.ph==="play",V.far())){n.ev=[];return}if(n.ev=[],n.end)','automatic relay checkpoint');
  }
  if(['story','reddertude'].includes(mode)){
    // A chosen local route can also be queued before the player begins their campaign.
    source=replace(source,'function Bd(n){Ze?.on||Fe.wide()', 'function Bd(n){if(!Ze?.on&&window.V3.routePending){const next=window.V3.routePending==="west"?1:2;window.V3.routePending=null;if(Rn[next])n=next}Ze?.on||Fe.wide()', 'story route location');
    // The native action, explanation, accuracy, and critical-hit logic stays in the RPG.
    source=replace(source,'let t=Qy[e]=or.next(),i=Ze?Ze.lim','let t=Qy[e]=window.V3.nativeQuestion(or.next()),i=Ze?Ze.lim','RPG question');
  }
  if(mode==='decks'){
    source=replace(source,'i=t.next(),a=Oe.lim','i=window.V3.nativeQuestion(t.next()),a=Oe.lim','native card question');
  }
  if(mode==='reddertude'){
    source=replace(source,'Me.ids=Me.ids.filter(n=>Bi.has(n));wn=Me;', 'Me.ids=Me.ids.filter(n=>Bi.has(n));if(!Fe.store.get("verseRedderSetup",false)){const hero=sn.findIndex(character=>character.id==="redder");if(hero>=0)Me.team=[hero,...Me.team.filter(id=>id!==hero)].slice(0,3);Fe.store.set("verseRedderSetup",true)}wn=Me;', 'Reddertude solo leader');
    source=replace(source,'let t=e.pl.slice(0,3).map(i=>i.c);','if(!e.on&&e.pl.length)e.pl[0]={...e.pl[0],c:sn.findIndex(character=>character.id==="redder")};let t=e.pl.slice(0,3).map(i=>i.c);','Reddertude party lead');
  }
  const scriptEnd=source.lastIndexOf('</script>');
  assert.ok(scriptEnd>0,'game module ending');
  if(['story','reddertude'].includes(mode))source=replace(source,'window.V3.nativeQuestion(or.next())','window.V3.nativeQuestion(or.next())','story question assertion');
  const routeHook=['story','reddertude'].includes(mode)?'window.V3.chooseRoute=(route)=>{if(!Ze?.on&&typeof at!=="undefined"&&at&&!at.busy&&Ie("fld")&&!Ie("fld").hidden){const target=route==="west"?1:2;if(Rn[target]&&at.r!==target){Bd(target);return true}}return false};':'';
  const supplement=manifest.effect?'\nwindow.V3.reward=(result)=>{'+manifest.effect+'};\n':'';
  const slots={shots:'wt>=0?wt:0',clash:'ue.side>=0?ue.side:0',relay:'V.side>=0?V.side:0'};
  const slotHook=slots[mode]?'window.V3.playerSlot=()=>('+slots[mode]+');':mode==='sprint'?'window.V3.runDistance=()=>re?.d||0;':'';
  source=source.slice(0,scriptEnd)+supplement+routeHook+slotHook+(mode==='relay'?'window.V3.team=()=>V.S?.p[V.side>=0?V.side:0]?.tm||0;window.V3.teamForSlot=(slot)=>V.S?.p[slot]?.tm??-1;':'')+source.slice(scriptEnd);
  source=source.replace(/<title>[^<]*<\/title>/,'<title>'+manifest.title+' · Grammar Verse</title>');
  return replace(source,'<head>','<head><link rel="stylesheet" href="lesson.css"><script>window.V3_MODE='+JSON.stringify(mode)+';</script>','head');
}
fs.mkdirSync(out,{recursive:true});
for(const [mode,meta] of Object.entries(modes)){
  const file=path.join(root,meta.source,'index.html');
  const source=fs.readFileSync(file,'utf8');
  fs.writeFileSync(path.join(out,mode+'.html'),game(mode,source));
  console.log(mode+' · '+meta.source);
}
