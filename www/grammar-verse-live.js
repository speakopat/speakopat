(function () {
  'use strict';
  const C=window.SPKVERSECORE;
  function mount({root,paint,title,topicInputs,e,audio,meter}) {
    let unsubscribe, stopRoster, rosterCount=0, timer, pin='', profile, game, me, fb, busy=false, ownChoice, lastRound=-1, lastPhase='';
    const entry=location.hash.split('/')[1]||'';
    const screen=/^[0-9]{6}$/.test(entry)?entry:'';
    let gelen=/^k[0-9]{6}$/.test(entry)?entry.slice(1):''; // QR ile gelen öğrenci
    const sessionKey=()=> 'spk-verse-live:'+me.uid+':'+pin;
    const room=()=>fb.doc(fb.db,'grammarVerseRooms',pin);
    const answer=round=>fb.doc(room(),'answers',me.uid+'_'+round);
    const member=()=>fb.doc(room(),'members',me.uid);
    const button=(action,label,extra='')=>'<button type="button" data-live="'+action+'" '+extra+'>'+label+'</button>';
    const supported=()=>root.isConnected;
    const status=message=>{const el=root.querySelector('[role=status]');if(el)el.textContent=message;};
    function pendingControls(lock) {
      if(lock){
        for(const control of root.querySelectorAll('button:not([data-live=leave]):enabled')){
          control.dataset.livePending='1';control.disabled=true;
        }
      }else{
        for(const control of root.querySelectorAll('[data-live-pending]')){
          delete control.dataset.livePending;control.disabled=false;
        }
      }
    }
    const output=html=>{
      paint(title('Grammar Verse · Live Code')+html+'<p role="status" aria-live="polite"></p>');
      if(busy)pendingControls(true);
    };
    function stop(){unsubscribe?.();unsubscribe=null;stopRoster?.();stopRoster=null;rosterCount=0;clearInterval(timer);}
    function leave(){stop();pin='';game=null;ownChoice=undefined;lastRound=-1;lastPhase='';setup();}
    window.addEventListener('hashchange',stop,{once:true});
    function setup() {
      const host=profile?.role==='teacher';
      const create=host?'<form class="verse-card" data-live-create><h2>Okul için oda aç</h2>'+topicInputs()+
        '<div class="verse-grid"><label>Soru sayısı <select name="total"><option>4</option><option selected>8</option><option>12</option></select></label>'+
        '<label>Soru süresi <select name="seconds"><option>15</option><option selected>25</option><option>40</option><option>60</option></select></label>'+
        '<label>Can puanı <select name="life"><option>2000</option><option selected>4000</option><option>8000</option></select></label>'+
        '<label>Takım sayısı <select name="teams"><option value="0">Bireysel</option><option>2</option><option>3</option><option>4</option></select></label></div>'+
        '<label>Çevrimiçi eleme turnuvası <select name="knockout"><option value="0">Kapalı</option><option value="2"'+(entry==='tournament'?' selected':'')+'>2 takım · Final</option><option value="4">4 takım · Yarı final</option><option value="8">8 takım · Çeyrek final</option></select></label><p>Onaylı okul öğrencileri kodla katılır. Eleme turnuvasında takımlar lobi kapanınca dengeli dağıtılır. Fikstür, eşitlikte önce doğru cevap hızını, ardından takım numarasını kullanır.</p><button>Kod oluştur</button></form>':'';
      output(button('league','Okul Ligi')+create+'<form class="verse-card" data-live-join><h2>'+(host?'Odayı yeniden aç':'Oyun koduyla katıl')+'</h2><label>6 haneli kod <input name="pin" pattern="[0-9]{6}" inputmode="numeric" maxlength="6" required></label><button>Odayı aç</button></form>');
    }
    async function create(data) {
      const deck=C.questions(data.getAll('topic')).slice(0,Number(data.get('total')));
      if(deck.length<Number(data.get('total')))throw Error('Bu soru sayısı için daha fazla konu seç.');
      const config={host:me.uid,schoolId:profile.schoolId,total:deck.length,seconds:+data.get('seconds'),life:+data.get('life'),teams:+data.get('teams'),
        phase:'lobby',round:0,board:[],createdAt:fb.serverTimestamp()};
      const knockoutSize=Number(data.get('knockout'));
      if(knockoutSize){config.knockoutSize=knockoutSize;config.teams=0;}
      pin=String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000);
      localStorage.setItem(sessionKey(),JSON.stringify(deck));
      await fb.setDoc(room(),config);
      if(supported())watch();
    }
    async function join(code) {
      if(!/^\d{6}$/.test(code))throw Error('6 haneli oda kodunu gir.');
      pin=code;
      const snapshot=await fb.getDoc(room());
      if(!snapshot.exists())throw Error('Oda bulunamadı.');
      if(screen&&snapshot.data().host!==me.uid)throw Error('Tahta ekranını oyunun öğretmeni açabilir.');
      if(profile.role==='student'&&snapshot.data().phase!=='end'){
        const enrolled=await fb.getDoc(member());
        if(!enrolled.exists()){
          if(snapshot.data().knockoutSize&&snapshot.data().phase!=='lobby')throw Error('Turnuva başladı. Yeni oyuncular lobi kapanmadan katılabilir.');
          await fb.setDoc(member(),{name:profile.name,classId:profile.classId});
        }
      }
      if(supported())watch();
    }
    function watch(){
      stop();
      unsubscribe=fb.onSnapshot(room(),{includeMetadataChanges:true},snapshot=>{
        if(!supported())return stop();
        if(snapshot.metadata.hasPendingWrites)return;
        if(!snapshot.exists())return status('Oda bulunamadı.');
        game=snapshot.data();
        if(game.host===me.uid&&game.phase==="lobby"&&!stopRoster&&!screen){
          stopRoster=fb.onSnapshot(fb.collection(room(),"members"),members=>{rosterCount=members.size;if(supported()&&game?.phase==="lobby")render();},()=>{});
        }else if(game.phase!=="lobby"&&stopRoster){stopRoster();stopRoster=null;}
        if(game.round!==lastRound){ownChoice=undefined;lastRound=game.round;}
        render();
        if(me.uid!==game.host&&game.phase==='q'&&ownChoice===undefined){
          const index=game.round, code=pin;
          fb.getDoc(answer(index)).then(s=>{if(s.exists()&&pin===code&&game?.round===index&&game.phase==='q'&&supported()){ownChoice=s.data().choice;render();}}).catch(()=>{});
        }
      },()=>status('Odaya bağlanılamadı. Okul hesabını ve kodu kontrol et.'));
    }
    async function schoolLeague() {
      const path=fb.collection(fb.db,'schools',profile.schoolId,'grammarVerseResults');
      const snapshot=await fb.getDocs(fb.query(path,fb.orderBy('finishedAt','desc'),fb.limit(50)));
      const classNames=new Map();
      const classes=await fb.getDocs(fb.collection(fb.db,'schools',profile.schoolId,'classes')).catch(()=>null);
      for(const doc of classes?.docs||[])classNames.set(doc.id,doc.data().name||doc.id);
      if(!supported())return;
      const ranking=new Map();
      for(const doc of snapshot.docs){
        const scores=doc.data().classes;
        for(const entry of scores){
          const row=ranking.get(entry.id)||{points:0,matches:0};
          row.points+=entry.points;row.matches++;
          ranking.set(entry.id,row);
        }
      }
      const rows=[...ranking].sort((a,b)=>b[1].points-a[1].points||a[0].localeCompare(b[0]));
      output('<section class="verse-card"><h2>Okul Ligi</h2><p>Bu okulda tamamlanan son 50 çevrimiçi maçın sınıf puanları.</p>'+
        (rows.length?'<ol>'+rows.map(([id,x])=>'<li>'+e(classNames.get(id)||id)+' · '+x.points+' puan · '+x.matches+' maç</li>').join('')+'</ol>':'<p>Henüz tamamlanmış maç yok.</p>')+
        button('leave','Geri dön')+'</section>');
    }
    function scoreboard(g) {
      const rows=g.board||[];
      const group=key=>{
        const grouped=new Map();
        for(const row of rows){const name=row[key];if(!name)continue;grouped.set(name,(grouped.get(name)||0)+row.score);}
        return [...grouped.entries()].sort((a,b)=>b[1]-a[1]).map(([name,points])=>'<li>'+e(name)+' · '+points+' puan</li>').join('');
      };
      return '<section class="verse-card"><h2>Oyuncu Sıralaması</h2><ol>'+rows.map(x=>'<li>'+e(x.name)+' · '+x.score+' puan'+(g.knockoutSize?'':' · '+x.hp+' LP')+'</li>').join('')+'</ol>'+
        (g.teams?'<h3>Takımlar</h3><ol>'+group('team')+'</ol>':'')+
        '<h3>Sınıflar · Bu karşılaşma</h3><ol>'+group('classId')+'</ol></section>';
    }
    function tournament(g) {
      if(!g.knockoutSize)return '';
      const stages=g.knockout?.results||[];
      const names={1:'Final',2:'Yarı final',3:'Çeyrek final'};
      const rounds=Math.log2(g.knockoutSize);
      const stageNumber=Math.min(rounds-1,stages.length);
      const active=g.knockout?.active||[];
      const activePairs=active.filter((_,i)=>i%2===0&&i+1<active.length).map((a,i)=>'<li>Takım '+a+' / Takım '+active[2*i+1]+'</li>').join('');
      const team=g.knockout?.assignments?.[me.uid];
      return '<section class="verse-card"><h2>Çevrimiçi Eleme Turnuvası</h2>'+
        (team?'<p>Takımın: '+team+'</p>':'')+
        stages.map(({matches},i)=>'<h3>'+names[rounds-i]+'</h3><ul>'+matches.map(x=>'<li>Takım '+x.a+' '+x.scoreA+'–'+x.scoreB+' Takım '+x.b+' · Kazanan Takım '+x.winner+'</li>').join('')+'</ul>').join('')+
        (activePairs?'<h3>'+names[rounds-stageNumber]+'</h3><ul>'+activePairs+'</ul>':'')+
        (active.length===1?'<p class="verse-winner">Şampiyon: Takım '+active[0]+'</p>':'')+'</section>';
    }
    function render() {
      const g=game;
      const host=me.uid===g.host && !screen;
      if(lastPhase!==g.phase&&!screen){
        const fx={q:g.round===0?'playStartQ':'playNewQ',reveal:'playNotif',end:'playDone'};
        if(fx[g.phase])audio(fx[g.phase]);
        lastPhase=g.phase;
      }
      let html='<div class="verse-pin">Oda kodu <strong>'+pin+'</strong>'+(g.phase==='lobby'?SPKQR.kutu('#grammar-verse-live/k'+pin,pin):'')+'</div>';
      if (host) html+='<a href="#grammar-verse-live/'+pin+'" target="_blank" rel="noopener">Tahtada seyirci ekranını aç ↗</a>';
      if(g.phase==='lobby')html+='<section class="verse-card"><h2>Lobi</h2><p>'+g.total+' soru · '+g.seconds+' saniye'+(g.knockoutSize?' · '+g.knockoutSize+' takım':' · '+g.life+' LP')+'</p>'+
        (host?'<p>Katılan öğrenci: '+rosterCount+'</p>'+button('next','Başlat'):'<p>Öğretmenin oyunu başlatması bekleniyor.</p>')+'</section>';
      html+=tournament(g);
      if(g.phase==='seeding')html+='<section class="verse-card"><h2>Takımlar eşleşiyor</h2>'+(host?button('next','Fikstürü aç'):'<p>İlk soru hazırlanıyor.</p>')+'</section>';
      if(['q','grading','reveal'].includes(g.phase)){
        const eliminated=g.knockoutSize ? (me.uid!==g.host&&!g.knockout?.active.includes(g.knockout.assignments[me.uid])) : g.board?.some(x=>x.uid===me.uid&&x.hp===0);
        const clickable=g.phase==='q'&&me.uid!==g.host&&ownChoice===undefined&&!eliminated;
        html+='<section class="verse-card"><p>Soru '+(g.round+1)+' / '+g.total+'</p><h2>'+e(g.question)+'</h2>'+
          (g.phase==='q'?'<p data-verse-clock></p>':'')+'<div class="verse-options">'+g.options.map((x,i)=>button('pick',e(x),'class="verse-option'+(g.phase==='reveal'&&g.correct===i?' is-right':'')+'" data-choice="'+i+'"'+(clickable?'':' disabled'))).join('')+'</div>'+
          (ownChoice!==undefined&&g.phase==='q'?'<p>Cevabın kaydedildi.</p>':'')+
          (eliminated?'<p>Kalan turları seyirci olarak izleyebilirsin.</p>':'')+
          (g.phase==='reveal'?'<p>'+e(g.explanation)+'</p>':'')+
          (host?button(g.phase==='reveal'?'next':'grade',g.phase==='reveal'?(g.round+1===g.total?'Sonuçları göster':'Sonraki soru'):g.phase==='grading'?'Sonuçları tekrar hesapla':'Cevapları göster'):'')+'</section>';
      }
      if(g.phase==='reveal'||g.phase==='end') html+=scoreboard(g);
      html+=(!screen&&host&&g.phase!=='end'?button('end','Oyunu bitir'):'')+(!screen?button('leave','Odadan çık'):'');
      output(html);
      clearInterval(timer);
      if(g.phase==='q'){
        const tick=()=>{
          const start=g.openedAt?.toMillis?.();
          const remaining=start?Math.max(0,Math.ceil((start+g.seconds*1000-Date.now())/1000)):g.seconds;
          const label=root.querySelector('[data-verse-clock]');
          if(label)label.textContent='Kalan süre: '+remaining+' sn';
          if(remaining===0)for(const button of root.querySelectorAll('[data-live=pick]'))button.disabled=true;
        };
        tick();timer=setInterval(tick,250);
      }
    }
    function plan(){
      const data=JSON.parse(localStorage.getItem(sessionKey())||'null');
      if(!data)throw Error('Bu odanın soru planı, odayı açan tarayıcıda kayıtlı.');
      return data;
    }
    async function openNext() {
      const state=game;
      const next=['lobby','seeding'].includes(state.phase)?0:state.round+1;
      if(next>=state.total){
        const classes=new Map();
        for(const row of state.board)if(row.classId)classes.set(row.classId,(classes.get(row.classId)||0)+row.score);
        const batch=fb.writeBatch(fb.db);
        batch.update(room(),{phase:'end'});
        if(classes.size)batch.set(fb.doc(fb.db,'schools',state.schoolId,'grammarVerseResults',pin),{
          finishedAt:fb.serverTimestamp(),classes:[...classes].map(([id,points])=>({id,points}))
        });
        return batch.commit();
      }
      const q=plan()[next];
      const updates={phase:'q',round:next,question:q.prompt,options:q.choices,correct:-1,explanation:'',openedAt:fb.serverTimestamp()};
      if(state.knockoutSize&&['lobby','seeding'].includes(state.phase)){
        const membersRef=fb.collection(room(),'members');
        if(state.phase==='lobby'){
          const before=await fb.getDocs(membersRef);
          if(before.size<state.knockoutSize || before.size>200)throw Error('Her takıma en az bir öğrenci gerekli. Oda en fazla 200 öğrenci alır.');
          await fb.updateDoc(room(),{phase:'seeding'});
        }
        const players=await fb.getDocs(membersRef);
        updates.knockout=C.createKnockout(players.docs.map(d=>d.id),state.knockoutSize);
      }
      return fb.updateDoc(room(),updates);
    }
    async function grade() {
      const state=game,ref=room();
      const q=plan()[state.round];
      if(state.phase==='q')await fb.updateDoc(ref,{phase:'grading'});
      const [members,answers]=await Promise.all([fb.getDocs(fb.collection(ref,'members')),fb.getDocs(fb.query(fb.collection(ref,'answers'),fb.where('round','==',state.round)))]);
      const picks=new Map(answers.docs.map(d=>[d.data().uid,d.data()]));
      const board=new Map(state.board.map(x=>[x.uid,x]));
      const stage=state.knockoutSize?C.knockoutStage(state.round,state.total,state.knockoutSize):-1;
      for(const d of members.docs){
        const {name,classId}=d.data();
        const bucket=[...d.id].reduce((sum,c)=>(31*sum+c.charCodeAt(0))>>>0,0);
        const row={...(board.get(d.id)||{uid:d.id,name,classId,score:0,hp:state.life,team:state.teams?'Takım '+(bucket%state.teams+1):''})};
        const pick=picks.get(d.id);
        const correct=pick?.choice===q.choices.indexOf(q.answer);
        if(state.knockoutSize){
          const team=state.knockout.assignments[d.id];
          if(!team)continue;
          row.team='Takım '+team;
          if(state.knockout.active.includes(team)){
            if(row.stage!==stage){row.stage=stage;row.stageScore=0;row.stageTime=0;}
            if(correct){
              row.score+=100;row.stageScore+=100;
              const elapsed=(pick.submittedAt?.toMillis?.()||0)-(state.openedAt?.toMillis?.()||0);
              row.stageTime+=Math.max(0,Math.min(elapsed,state.seconds*1000));
            }
          }
        } else if(row.hp&&pick){
          if(correct)row.score+=100;
          else row.hp=Math.max(0,row.hp-1000);
        }
        board.set(d.id,row);
      }
      const rows=[...board.values()].sort((a,b)=>b.score-a.score||b.hp-a.hp||a.uid.localeCompare(b.uid));
      const update={phase:'reveal',correct:q.choices.indexOf(q.answer),explanation:q.explanation,board:rows};
      if(state.knockoutSize && (state.round+1===state.total||C.knockoutStage(state.round+1,state.total,state.knockoutSize)!==stage)){
        update.knockout=C.knockoutRound(state.knockout,rows,stage);
      }
      return fb.updateDoc(ref,update);
    }
    async function pick(index){
      const state=game;
      if(ownChoice!==undefined||state.phase!=='q')return;
      await fb.setDoc(answer(state.round),{uid:me.uid,round:state.round,choice:index,submittedAt:fb.serverTimestamp()});
      if(game?.round===state.round&&supported()){ownChoice=index;render();}
    }
    async function act(operation){
      if(busy)return;
      busy=true;pendingControls(true);
      try{await operation();}
      catch(err){
        if(supported())status(err.code==='permission-denied'?'İşlem reddedildi. Oda kodunu, okul hesabını ve soru süresini kontrol et.':err.message||'İşlem tamamlanamadı.');
      }finally{busy=false;if(supported())pendingControls(false);}
    }
    root.onsubmit=event=>{
      event.preventDefault();
      const data=new FormData(event.target);
      act(()=>event.target.matches('[data-live-create]')?create(data):join(String(data.get('pin')).trim()));
    };
    root.onclick=event=>{
      const b=event.target.closest('[data-live]');
      if(!b)return; if(!game&&!["league","leave"].includes(b.dataset.live))return;
      if(b.dataset.live==='leave'){leave();return;}
      const actions={league:schoolLeague,next:openNext,grade,end:()=>fb.updateDoc(room(),{phase:'end'}),pick:()=>pick(+b.dataset.choice)};
      if(actions[b.dataset.live])act(actions[b.dataset.live]);
    };
    async function boot(){
      output('<p>Okul hesabı kontrol ediliyor…</p>');
      let context=window.DOGA_CTX?.();
      if(context?.authReady&&typeof context.authReady.then==='function')await context.authReady;
      ({fb,me}=window.DOGA_CTX?.()||{});
      if(!supported())return;
      if(!fb||!me){
        output('<p>Bir okul hesabıyla giriş yap.</p><a href="#account">Hesap ayarları</a>');
        return;
      }
      profile=(await fb.getDoc(fb.doc(fb.db,'schoolProfiles',me.uid))).data();
      if(!supported())return;
      if(!profile?.approved||!['teacher','student'].includes(profile.role)){
        output('<p>Onaylı öğretmen veya öğrenci hesabı gerekiyor.</p><a href="#account">Hesap ayarları</a>');
        return;
      }
      if(screen){output('<p>Seyirci ekranı açılıyor…</p>');await act(()=>join(screen));}
      else if(gelen&&profile.role==='student'){const k=gelen;gelen='';setup();await act(()=>join(k));}
      else setup();
    }
    boot().catch(()=>{if(supported())output('<p>Okul hesabı bilgileri alınamadı. Sayfayı yenileyip tekrar dene.</p>');});
  }
  window.SPKVERSELIVE={mount};
})();

