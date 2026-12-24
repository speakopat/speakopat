(function(){
  'use strict';
  const E=window.SPKVERSEONLINECORE, D=window.SPKVERSEARCADEDATA, R=window.SPKVERSEREALCORE;
  function mount({root,paint,title,e,audio,meter}){
    const [,mode,entry]=location.hash.split('/');
    if(!Object.hasOwn(E.titles,mode)){paint(title('Oyun bulunamadı'));return;}
    const local=E.storyGame(mode)||Object.hasOwn(D.titles,mode)?'#grammar-verse-arcade/'+mode:'#grammar-verse';
    let fb,me,profile,pin='',roomState,members=[],moves=new Map(),ownChoice=false;
    let closing=false,busy=false,session=0,lastRound=-1,lastAudio='',hostJob='',reviewSince=0;
    let roomOff,detailOff,clock,watchKey='';
    let rtEvents=[],rtLatest,rtLastSlot=-1;const rtPending=new Map();
    const address=(suffix)=>'#grammar-verse-play/'+mode+(suffix?'/'+suffix:'');
    const el=()=>root.isConnected&&!closing;
    const room=()=>fb.doc(fb.db,'verseArcadeRooms',pin);
    const sub=(name)=>fb.collection(room(),name);
    const self=()=>fb.doc(sub('members'),me.uid);
    const moveRef=(round)=>fb.doc(sub('moves'),me.uid+'_'+round);
    const button=(action,label,extra='')=>'<button type="button" data-vo="'+action+'" '+extra+'>'+label+'</button>';
    const card=html=>'<section class="verse-card">'+html+'</section>';
    const status=message=>{const label=root.querySelector('[data-vo-status]');if(label)label.textContent=message;};
    const shell=(html)=>paint(title(e(E.titles[mode])+' · Online')+'<p><a href="'+local+'">Tek cihazlı oyuna dön</a></p>'+html+'<p data-vo-status role="status"></p>',false);
    const host=()=>roomState?.host===me?.uid;
    const player=()=>roomState?.state?.players.find(p=>p.uid===me?.uid);
    const selection={move:-1,answer:-1};
    const rosterSelect=()=>'<label>Karakter <select name="pilot">'+D.roster.map((r,i)=>'<option value="'+i+'">'+e(r[0])+'</option>').join('')+'</select></label>'+
      (mode==='decks'?'<label>Deste <select name="deck">'+Object.entries(D.decks).map(([id,deck])=>'<option value="'+id+'">'+e(deck.label)+'</option>').join('')+'</select></label>':'');
    function setAddress(value){
      history.replaceState(null,'',address(value));
      root.dataset.mounted=location.hash;
    }
    function stop(){
      roomOff?.();detailOff?.();roomOff=null;detailOff=null;watchKey='';clearInterval(clock);clock=null;session++;
    }
    function leave(){
      stop();pin='';roomState=null;members=[];moves=new Map();ownChoice=false;hostJob='';setAddress('join');setup();
    }
    function setup(focus){
      const create=card('<form data-vo-create><h2>Oda Aç</h2>'+rosterSelect()+
        '<label><input type="checkbox" name="play" checked> Oyuncu olarak ben de katılacağım</label><p>2–8 oyuncu. Kodla aynı okuldaki onaylı oyuncular katılabilir.</p><button>Oda Aç</button></form>');
      const join=card('<form data-vo-join><h2>Kodla Katıl</h2><label>6 haneli oda kodu <input name="pin" minlength="6" maxlength="6" inputmode="numeric" pattern="[0-9]{6}" required></label>'+
        rosterSelect()+'<button>Kodla Katıl</button></form>');
      shell('<div class="verse-grid">'+(focus==='join'?join+create:create+join)+'</div>');
      if(/^\d{6}$/.test(entry))root.querySelector('[name=pin]').value=entry;
    }
    function details(form){
      const d=new FormData(form);
      return {name:profile.name,pilot:Number(d.get('pilot'))||0,deck:String(d.get('deck')||'swift'),joinedAt:fb.serverTimestamp()};
    }
    async function create(form){
      const wantsPlay=new FormData(form).has('play');
      let failure;
      for(let i=0;i<3;i++){
        pin=String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000);
        const batch=fb.writeBatch(fb.db);
        batch.set(room(),{mode,schoolId:profile.schoolId,host:me.uid,phase:'lobby',round:0,
          seed:crypto.getRandomValues(new Uint32Array(1))[0],createdAt:fb.serverTimestamp()});
        if(wantsPlay)batch.set(self(),details(form));
        try{await batch.commit();failure=null;break;}
        catch(err){failure=err;if(err.code!=='permission-denied')throw err;}
      }
      if(failure)throw failure;
      if(el())enter();
    }
    async function join(form){
      pin=String(new FormData(form).get('pin')||'').trim();
      if(!/^\d{6}$/.test(pin))throw Error('Altı haneli kodu gir.');
      const snap=await fb.getDocFromServer(room());
      if(!snap.exists())throw Error('Oda bulunamadı.');
      const data=snap.data();
      if(data.mode!==mode)throw Error('Bu kod '+(E.titles[data.mode]||'başka bir oyun')+' için açılmış.');
      const enrolled=await fb.getDocFromServer(self());
      if(!enrolled.exists()&&data.host!==me.uid){
        if(data.phase!=='lobby')throw Error('Oyun başladı. Bir sonraki oda kodunu bekle.');
        await fb.setDoc(self(),details(form));
      }
      if(el())enter();
    }
    function enter(){
      stop();lastRound=-1;lastAudio='';rtEvents=[];rtLatest=null;rtLastSlot=-1;rtPending.clear();setAddress(pin);const token=session;
      roomOff=fb.onSnapshot(room(),{includeMetadataChanges:true},snap=>{
        if(!el()||token!==session||snap.metadata.hasPendingWrites)return;
        if(!snap.exists()){status('Oda kapanmış.');return;}
        const g=snap.data();
        if(g.round!==lastRound){lastRound=g.round;selection.answer=-1;selection.move=-1;ownChoice=false;}
        if(roomState?.phase!==g.phase&&g.phase==='review')reviewSince=Date.now();
        roomState=g;
        const key=g.phase==='lobby'?'lobby':g.phase==='play'?'play:'+g.round:['running','realtime-finish'].includes(g.phase)?'realtime':'';
        if(key!==watchKey){detailOff?.();detailOff=null;watchKey=key;moves=new Map();if(key)observe(key,token);}
        render();auto();
      },err=>{if(el()&&token===session)status(message(err));});
      clock=setInterval(()=>{
        if(!el()){stop();return;}
        const label=root.querySelector('[data-vo-clock]');
        if(label)label.textContent='Kalan süre: '+secondsLeft()+' sn';
        updateRealtime();auto();
      },100);
    }
    function observe(key,token){
      if(key==='realtime'){
        detailOff=fb.onSnapshot(sub('signals'),{includeMetadataChanges:true},snap=>{
          if(token!==session||!el())return;
          rtEvents=eventList(snap.docs,roomState);updateRealtime();auto();
        },err=>status(message(err)));
      }else if(key==='lobby'){
        detailOff=fb.onSnapshot(sub('members'),snap=>{
          if(token!==session||!el())return;
          members=snap.docs.map(doc=>({uid:doc.id,...doc.data()}));render();
        },err=>status(message(err)));
      } else if(host()){
        detailOff=fb.onSnapshot(fb.query(sub('moves'),fb.where('round','==',roomState.round)),{includeMetadataChanges:true},snap=>{
          if(token!==session||!el())return;
          moves=new Map(snap.docs.filter(d=>!d.metadata.hasPendingWrites).map(doc=>[doc.data().uid,doc.data()]));render();auto();
        },err=>status(message(err)));
      } else if(player()){
        detailOff=fb.onSnapshot(moveRef(roomState.round),{includeMetadataChanges:true},snap=>{
          if(token!==session||!el()||snap.metadata.hasPendingWrites)return;
          ownChoice=snap.exists();render();
        },err=>status(message(err)));
      }
    }
    function secondsLeft(){
      const stamp=roomState?.openedAt?.toMillis?.();
      return stamp?Math.max(0,Math.ceil((stamp+1000*E.TURN_SECONDS-Date.now())/1000)):E.TURN_SECONDS;
    }
    const portrait=(p)=>{const char=D.roster[p.pilot]||D.roster[0];return '<span class="verse-pilot" style="--pilot:'+char[1]+'" aria-hidden="true">'+char[2]+'</span> '+e(p.name)+' <small>'+e(char[0])+'</small>';};
    function scores(g){
      const state=g.state;
      if(!state)return '';
      const cooperative=['relay','boss','story','reddertude'].includes(mode);
      return card('<h2>'+(cooperative?'Oyuncular':'Maç durumu')+'</h2>'+
        (mode==='boss'?meter('Ortak rakip',state.boss,18):'')+
        (mode==='relay'?meter('Ortak hedef',state.shared,6):'')+
        '<ul class="verse-online-board">'+state.players.map(p=>'<li>'+portrait(p)+
          (['relay','clash','decks'].includes(mode)?' · Takım '+(p.team+1):'')+
          (mode==='sprint'?' · '+p.progress+' m':(!E.storyGame(mode)?' · '+p.score+(mode==='shots'?' gol':' puan'):''))+
          (['clash','decks','boss','sprint'].includes(mode)?' · '+p.hp+' can':'')+'</li>').join('')+'</ul>');
    }
    function prompt(g){
      const q=E.question(g),p=player(), waiting=p&&E.expected(g,p);
      const label=E.storyGame(mode)?'<p lang="en">'+e(E.scenario(mode)[g.state.node].text)+'</p>':
        mode==='relay'&&!q?'<h2>Takım '+(g.state.activeTeam+1)+'</h2><p lang="en">'+e(D.relay[g.round%D.relay.length].prompt)+'</p>'+
          (D.relay[g.round%D.relay.length].banned?'<p>Yasak kelimeler: '+D.relay[g.round%D.relay.length].banned.map(e).join(', ')+'</p>':''):
        mode==='sprint'?'<div class="verse-track verse-live-track">'+['Sol','Orta','Sağ'].map((name,i)=>'<div class="verse-lane '+(p?.last===i?'verse-current-lane':'')+'">'+name+'</div>').join('')+'</div>':
        mode==='shots'?'<p lang="en">Say it aloud: “I can aim at the open corner.”</p>':'';
      const sent=ownChoice||(host()&&moves.has(me.uid));
      const list=(type,items)=>items.length?'<div class="verse-options">'+items.map((label,i)=>button(type,e(label),'data-index="'+i+'" class="verse-option" aria-pressed="'+(selection[type]===i)+'"')).join('')+'</div>':'';
      return card('<p data-vo-clock>Kalan süre: '+secondsLeft()+' sn</p>'+label+
        (q?'<h2 lang="en">'+e(q.prompt)+'</h2>':'')+
        (waiting&&!sent?'<div data-vo-actions>'+list('answer',q?.choices||[])+list('move',E.choices(g,p))+
          (mode==='shots'?'<label><input type="checkbox" data-vo-spoken> Cümleyi sesli söyledim veya okudum</label>':'')+
          button('send','Hamleyi gönder')+'</div>':'<p>'+(sent?'Hamlen kaydedildi.':host()?'Oyuncuların hamlelerini bekle.':'Bu turu izliyorsun.')+'</p>')+
        (host()?'<p>'+moves.size+' hamle geldi.</p>':''));
    }

    function stamp(value){return value?.toMillis?.()||0;}
    const isRealtime=()=>R.modes.includes(mode);
    function rtElapsed(g=roomState){
      const start=stamp(g?.openedAt);
      if(!start)return 0;
      return Math.min(R.duration,Math.max(0,(stamp(g.closedAt)||Date.now())-start));
    }
    function eventList(docs,g){
      const origin=stamp(g.openedAt);
      return docs.filter(d=>!d.metadata.hasPendingWrites&&d.data().submittedAt).map(d=>{
        const data=d.data();return {...data,at:stamp(data.submittedAt)-origin};
      });
    }
    function rtModels(){
      if(!roomState?.state)return null;
      const recorded=new Map(rtEvents.map(a=>[a.uid+'_'+a.slot,a]));
      for(const [id,a] of rtPending)if(!recorded.has(id))recorded.set(id,a);
      return R.simulate(roomState,[...recorded.values()],rtElapsed());
    }
    function rtSection(g){
      const playing=Boolean(player());
      const controls=mode==='shots'?'<p>Şut için bir köşe seç. İki doğru cevap özel şut açar.</p>'+
        ['Sol şut','Orta şut','Sağ şut'].map((label,i)=>button('rt-shot',label,'data-index="'+i+'"')).join(' '):
        mode==='clash'?'<p>Rakibin şeridine geçip vur. Sorular özel hamleyi ve komboyu güçlendirir.</p>'+
        ['Sol','Orta','Sağ'].map((label,i)=>button('rt-lane',label,'data-index="'+i+'"')).join(' ')+' '+
        ['Vur','Savun','Özel vuruş'].map((label,i)=>button('rt-attack',label,'data-index="'+i+'"')).join(' '):
        '<p>Engellerden şerit değiştirerek kaç. Cevapladığın sorular koşuyu kesmeden hız kazandırır.</p>'+
        ['Sol','Orta','Sağ'].map((label,i)=>button('rt-lane',label,'data-index="'+i+'"')).join(' ');
      return card('<p data-rt-clock></p><div class="verse-rt-field" data-rt-field></div>'+
        (playing&&g.phase==='running'?'<div class="verse-rt-controls">'+controls+'</div><div data-rt-quiz></div>':'<p>Maçı izliyorsun.</p>')+
        '<div data-rt-board></div>');
    }
    function updateRealtime(){
      if(!el()||!['running','realtime-finish'].includes(roomState?.phase))return;
      const field=root.querySelector('[data-rt-field]');
      if(!field)return;
      const match=rtModels();rtLatest=match;
      if(!match)return;
      const clock=root.querySelector('[data-rt-clock]');
      clock.textContent=match.finish?'Maç sona erdi. Sonuç eşitleniyor…':'Eşzamanlı maç · '+Math.ceil((R.duration-match.clock)/1000)+' sn';
      const current=match.players.find(p=>p.uid===me.uid);
      const laneName=['Sol','Orta','Sağ'];
      if(mode==='sprint'){
        field.innerHTML=laneName.map((name,lane)=>'<div class="verse-rt-lane"><b>'+name+'</b>'+
          match.barriers.filter(b=>b.lane===lane).map(b=>'<span class="verse-rt-barrier" style="--x:'+b.at+'%">▲</span>').join('')+
          match.players.filter(p=>p.lane===lane).map(p=>'<span class="verse-rt-runner '+(p.uid===me.uid?'mine':'')+'" style="--x:'+Math.min(96,p.meters)+'%" title="'+e(p.name)+'">'+e(D.roster[p.pilot]?.[2]||'●')+'</span>').join('')+'</div>').join('');
      }else if(mode==='shots'){
        field.innerHTML='<div class="verse-rt-goal">'+laneName.map((name,lane)=>'<span class="'+(match.keeper===lane?'keeper':'')+'">'+name+(match.keeper===lane?' · Kaleci':'')+'</span>').join('')+
          '</div><p>Takım 1 '+match.totals[0]+' · '+match.totals[1]+' Takım 2</p>'+
          (match.ball&&match.clock-match.ball.at<1000?'<p>⚽ '+laneName[match.ball.to]+' · '+(match.ball.goal?'Gol!':'Kurtarış')+(match.ball.special?' · Özel şut':'')+'</p>':'');
      }else{
        field.innerHTML=laneName.map((name,lane)=>'<div class="verse-rt-lane verse-rt-fighters"><b>'+name+'</b>'+
          match.players.filter(p=>p.lane===lane&&p.hp>0).map(p=>'<span class="verse-rt-fighter team-'+p.team+(p.uid===me.uid?' mine':'')+'">'+e(D.roster[p.pilot]?.[2]||'●')+' '+e(p.name)+'</span>').join('')+'</div>').join('')+
          (match.flash&&match.clock-match.flash.at<900?'<p>'+e(match.flash.text)+'</p>':'');
      }
      root.querySelector('[data-rt-board]').innerHTML='<ul class="verse-online-board">'+match.players.map(p=>'<li>'+portrait(p)+' · '+
        (mode==='sprint'?Math.floor(p.meters)+' m · '+p.hp+' can':mode==='shots'?p.goals+' gol · '+p.charge+' güç':p.hp+' can · '+p.charge+' güç')+'</li>').join('')+'</ul>';
      const quiz=root.querySelector('[data-rt-quiz]');
      if(current&&quiz){
        const alive=mode==='shots'||current.hp>0;
        const key=current.q+':'+Number(alive)+':'+Number(match.finish);
        if(quiz.dataset.key!==key){
          quiz.dataset.key=key;
          const q=R.deck(mode,roomState.seed)[current.q%R.deck(mode,roomState.seed).length];
          quiz.innerHTML=alive&&!match.finish?'<h3>'+e(q.prompt)+'</h3><div class="verse-options">'+q.choices.map((choice,i)=>button('rt-answer',e(choice),'data-index="'+i+'" class="verse-option"')).join('')+'</div>':'';
        }
      }
      for(const button of root.querySelectorAll('.verse-rt-controls button')){
        const disabled=match.finish||!current||((mode==='clash'||mode==='sprint')&&current.hp<=0)||
          (button.dataset.vo==='rt-attack'&&Number(button.dataset.index)===2&&current.charge<2);
        button.disabled=disabled;
        if(button.dataset.vo==='rt-lane')button.setAttribute('aria-pressed',String(current?.lane===Number(button.dataset.index)));
      }
    }
    async function realtimeAction(button){
      const current=rtLatest?.players.find(p=>p.uid===me.uid);
      if(!current||roomState?.phase!=='running'||rtLatest.finish)return;
      const elapsed=rtElapsed(),slot=Math.floor(elapsed/100),kind=button.dataset.vo.slice(3);
      if(elapsed>=R.duration||slot===rtLastSlot)return;
      const item={uid:me.uid,slot,kind,value:Number(button.dataset.index),question:kind==='answer'?current.q:-1};
      if(!R.valid(mode,item))return;
      const id=me.uid+'_'+slot, token=session;
      rtLastSlot=slot;rtPending.set(id,{...item,at:elapsed});
      updateRealtime();
      try{await fb.setDoc(fb.doc(sub('signals'),id),{...item,submittedAt:fb.serverTimestamp()});}
      catch(err){if(token===session&&el())status(message(err));}
      finally{if(token===session){rtPending.delete(id);updateRealtime();}}
    }
    async function endRealtime(){
      const ref=room(),g=roomState,token=session;
      if(g.phase==='running')await fb.updateDoc(ref,{phase:'realtime-finish',closedAt:fb.serverTimestamp()});
      const confirmed=(await fb.getDocFromServer(ref)).data();
      if(!confirmed||confirmed.phase!=='realtime-finish'||token!==session)return;
      const signals=await fb.getDocsFromServer(fb.collection(ref,'signals'));
      if(token!==session)return;
      const match=R.simulate(confirmed,eventList(signals.docs,confirmed),rtElapsed(confirmed));
      await fb.runTransaction(fb.db,async tx=>{
        const latest=(await tx.get(ref)).data();
        if(latest.phase==='realtime-finish')tx.update(ref,{phase:'end',state:R.finalState(confirmed,match),
          result:{event:mode==='shots'?'Takım skoru '+match.totals.join(' – '):'Eşzamanlı maç tamamlandı.',answer:'',explanation:'',correct:[]},
          reviewedAt:fb.serverTimestamp()});
      });
    }
    function render(){
      const g=roomState;if(!g||!el())return;
      const old=root.querySelector('[data-vo-spoken]')?.checked;
      let html='<div class="verse-pin">Oda kodu <strong>'+e(pin)+'</strong> '+button('copy','Oda bağlantısını kopyala')+(g.phase==='lobby'?SPKQR.kutu(address(pin),pin):'')+'</div>';
      if(g.phase==='lobby'){
        html+=card('<h2>Lobi · '+members.length+' oyuncu</h2><ul class="verse-online-board">'+members.map(p=>'<li>'+portrait(p)+'</li>').join('')+'</ul>'+
          (members.length>E.MAX_PLAYERS?'<p>İlk sekiz oyuncu maça alınır. Diğerleri izler.</p>':'')+
          (host()?button('start','Başlat',members.length<2?'disabled':''):'<p>Oda sahibinin oyunu başlatması bekleniyor.</p>'));
      }else if(g.phase==='seeding'){
        html+=card('<h2>Oyuncular hazırlanıyor</h2>'+(host()?button('start','Başlatmayı tamamla'):''));
      }else if(['running','realtime-finish'].includes(g.phase)){
        html+=rtSection(g);
      }else if(g.phase==='play'){
        html+=card('<p>Tur '+(g.round+1)+' / '+E.limit[mode]+'</p>')+prompt(g)+scores(g);
      }else if(g.phase==='grading'){
        html+=card('<p>Hamleler işleniyor…</p>'+(host()?button('retry','Hamleleri işle'):''));
      }else if(['review','end'].includes(g.phase)){
        const r=g.result||{};
        const won=g.state?.winners?.map(uid=>g.state.players.find(p=>p.uid===uid)?.name).filter(Boolean)||[];
        html+=card('<h2>'+(g.phase==='end'?'Maç tamamlandı':'Tur sonucu')+'</h2>'+
          (g.state?.ending?'<p lang="en">'+e(E.scenario(mode)[g.state.node].text)+'</p><h3>'+e(g.state.ending)+'</h3>':'')+
          (won.length?'<p>Kazanan: '+won.map(e).join(', ')+'</p>':'')+
          (mode==='boss'&&g.phase==='end'?'<p>'+(g.state.boss===0?'Ortak rakip yenildi.':'Rakip bu maçı kazandı.')+'</p>':'')+
          '<p>'+e(r.event||'')+'</p>'+(r.answer?'<p>Doğru cevap: <strong>'+e(r.answer)+'</strong></p><p>'+e(r.explanation||'')+'</p>':'')+
          (g.phase==='review'&&host()?button('next','Sonraki tur'):'')+
          (g.phase==='end'&&!g.state?.ending&&g.state?.winners&&!won.length&&['clash','decks'].includes(mode)?'<p>Maç berabere.</p>':''))+scores(g);
      }
      html+=button('leave','Odadan çık');
      shell(html);updateRealtime();
      if(old&&root.querySelector('[data-vo-spoken]'))root.querySelector('[data-vo-spoken]').checked=true;
      syncControls();
      const soundKey=g.phase+':'+g.round;
      if(soundKey!==lastAudio){
        lastAudio=soundKey;
        if(g.phase==='play'||g.phase==='running')audio(g.round===0?'playStartQ':'playNewQ');
        else if(g.phase==='end')audio('playDone');
        else if(g.phase==='review')audio(g.result?.correct?.includes(me.uid)?'playPoints':'playNotif');
      }
    }
    function syncControls(){
      if(!busy)return;
      for(const control of root.querySelectorAll('button:enabled:not([data-vo=leave])')){
        control.dataset.voPending='1';control.disabled=true;
      }
    }
    async function start(){
      const ref=room(),token=session;
      if(roomState.phase==='lobby'){
        const count=(await fb.getDocsFromServer(sub('members'))).size;
        if(count<2)throw Error('Maç için 2–8 oyuncu gerekiyor.');
        await fb.updateDoc(ref,{phase:'seeding'});
      }
      const entries=(await fb.getDocsFromServer(fb.collection(ref,'members'))).docs.map(d=>({uid:d.id,...d.data()})).sort((a,b)=>a.joinedAt.toMillis()-b.joinedAt.toMillis()||a.uid.localeCompare(b.uid));
      if(token!==session)return;
      const state=E.createState(mode,entries.slice(0,E.MAX_PLAYERS));
      await fb.runTransaction(fb.db,async tx=>{
        const latest=(await tx.get(ref)).data();
        if(latest.phase==='seeding')tx.update(ref,{phase:isRealtime()?'running':'play',players:state.players.map(p=>p.uid),state,openedAt:fb.serverTimestamp()});
      });
    }
    async function send(){
      const g=roomState,p=player(),token=session;
      const action={...selection,spoken:Boolean(root.querySelector('[data-vo-spoken]')?.checked)};
      if(!p||!E.validMove(g,p,action))throw Error('Bu tur için cevap ve gerekli hamleyi seç.');
      await fb.setDoc(moveRef(g.round),{uid:me.uid,round:g.round,...action,submittedAt:fb.serverTimestamp()});
      if(token===session&&roomState?.round===g.round){ownChoice=true;render();}
    }
    async function finishRound(){
      const ref=room(),g=roomState,token=session;
      if(g.phase==='play')await fb.updateDoc(ref,{phase:'grading'});
      const committed=await fb.getDocsFromServer(fb.query(fb.collection(ref,'moves'),fb.where('round','==',g.round)));
      if(token!==session)return;
      const judged=E.resolve(g,new Map(committed.docs.map(d=>[d.data().uid,d.data()])));
      await fb.runTransaction(fb.db,async tx=>{
        const latest=(await tx.get(ref)).data();
        if(latest.phase==='grading'&&latest.round===g.round)tx.update(ref,{phase:judged.done?'end':'review',state:judged.state,result:judged.result,reviewedAt:fb.serverTimestamp()});
      });
    }
    async function next(){
      const ref=room(),round=roomState.round;
      await fb.runTransaction(fb.db,async tx=>{
        const latest=(await tx.get(ref)).data();
        if(latest.phase==='review'&&latest.round===round)tx.update(ref,{phase:'play',round:round+1,openedAt:fb.serverTimestamp()});
      });
    }
    function auto(){
      if(!host()||busy||!roomState||!el())return;
      const g=roomState;
      const expected=g.state?.players.filter(p=>E.expected(g,p))||[];
      const due=g.phase==='play'&&(secondsLeft()===0||expected.every(p=>moves.has(p.uid)));
      const realtimeDone=g.phase==='realtime-finish'||g.phase==='running'&&(rtElapsed()>=R.duration||rtLatest?.finish);
      const operation=realtimeDone?endRealtime:due||g.phase==='grading'?finishRound:g.phase==='review'&&Date.now()-reviewSince>4500?next:null;
      const key=g.phase+':'+g.round;
      if(operation&&hostJob!==key){hostJob=key;run(operation);}
    }
    function message(err){
      return err.code==='permission-denied'?'İşlem reddedildi. Oda kodunu, okul hesabını ve turun açık olduğunu kontrol et.':err.message||'İşlem tamamlanamadı.';
    }
    async function run(operation){
      if(busy)return;
      busy=true;syncControls();
      try{await operation();}
      catch(err){
        if(el())status(message(err));
        hostJob='';
      }finally{
        busy=false;
        if(el())for(const control of root.querySelectorAll('[data-vo-pending]')){delete control.dataset.voPending;control.disabled=false;}
      }
    }
    root.onclick=event=>{
      const action=event.target.closest('[data-vo]');
      if(!action)return;
      if(action.dataset.vo==='leave'){leave();return;}
      if(action.dataset.vo.startsWith('rt-')){realtimeAction(action);return;}
      if(action.dataset.vo==='copy'){navigator.clipboard.writeText(location.href).then(()=>status('Oda bağlantısı kopyalandı.'),()=>status('Oda kodunu paylaşabilirsin: '+pin));return;}
      if(['move','answer'].includes(action.dataset.vo)){
        selection[action.dataset.vo]=Number(action.dataset.index);
        for(const option of root.querySelectorAll('[data-vo="'+action.dataset.vo+'"]'))option.setAttribute('aria-pressed',String(option===action));
        return;
      }
      const fn={start,send,next,retry:finishRound}[action.dataset.vo];
      if(fn)run(fn);
    };
    root.onsubmit=event=>{
      const form=event.target;if(!form.matches('[data-vo-create],[data-vo-join]'))return;
      event.preventDefault();run(()=>form.matches('[data-vo-create]')?create(form):join(form));
    };
    const off=()=>{closing=true;stop();};
    window.addEventListener('hashchange',off,{once:true});
    async function boot(){
      shell('<p>Okul hesabı kontrol ediliyor…</p>');
      const ctx=window.DOGA_CTX?.();
      fb=ctx?.fb;me=ctx?.me;
      if(!fb||!me){shell('<p>Okul hesabınla giriş yap.</p><a href="#account">Hesap</a>');return;}
      profile=(await fb.getDoc(fb.doc(fb.db,'schoolProfiles',me.uid))).data();
      if(!el())return;
      if(!profile?.approved||!['teacher','student'].includes(profile.role)){
        shell('<p>Onaylı öğretmen veya öğrenci hesabı gerekiyor.</p><a href="#account">Hesap</a>');return;
      }
      setup(entry);
    }
    boot().catch(err=>{if(el())status(message(err));});
  }
  window.SPKVERSEONLINE={mount};
})();

