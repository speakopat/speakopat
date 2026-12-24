(function(){
  'use strict';
  const mode=window.V3_MODE,data=window.V3_DATA;
  const config=data.modes[mode],bank=data.questions(mode);
  const params=new URLSearchParams(location.search);
  let n=0,streak=0,branch=null,question=null,attempt=null,lesson=null,speaking=false,lastResult='',checkpoint=null,countdown=null;
  function scoped(which){
    const prefix='grammar-verse-3d:'+mode+':';
    const backing=window[which], memory=new Map();
    return {
      getItem(key){try{return backing.getItem(prefix+key);}catch{return memory.get(key)??null;}},
      setItem(key,value){try{backing.setItem(prefix+key,value);}catch{memory.set(key,String(value));}},
      removeItem(key){try{backing.removeItem(prefix+key);}catch{memory.delete(key);}}
    };
  }
  function pick(){
    const strategy=mode==='decks'?V3.deckTopic:'mixed';
    const filtered=strategy==='vocabulary'?bank.filter(q=>q.text.includes('means')):strategy==='grammar'?bank.filter(q=>!q.text.includes('means')):bank;
    const pool=filtered.length?filtered:bank;
    const q=pool[(n+(V3.team?.()||0)*2)%pool.length],slot=(n+2)%4;
    const choices=q.distractors.slice();choices.splice(slot,0,q.answer);n++;
    return {...q,choices,slot};
  }
  function checkpointQuestion(seq,team=0){
    const offset=mode==="relay"&&team===1?2:0;
    const q=bank[(seq-1+offset)%bank.length],slot=(seq+1+offset)%4;
    const choices=q.distractors.slice();choices.splice(slot,0,q.answer);
    return {...q,choices,slot};
  }
  function nativeQuestion(original){
    if(!original||!bank.length)return original;
    const item=pick();
    const native=original.x?.q;
    const x=original.x?{...original.x,q:Array.isArray(native)?[native[0],native[1],native[2],item.explanation,...native.slice(4)]:native}:original.x;
    return {...original,text:item.text,o:item.choices,a:item.slot,x};
  }
  const V3=window.V3={local:scoped('localStorage'),session:scoped('sessionStorage'),nativeQuestion,checkpointQuestion,deckTopic:'mixed'};
  function make(tag,text,attrs={}){
    const el=document.createElement(tag);
    if(text)el.textContent=text;
    for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
    return el;
  }
  let panel,body,launcher,close;
  function caption(s){body.replaceChildren(make('p',s));}
  function routePanel(){
    body.replaceChildren(make('p','Choose a route. It changes your starting area in the 3D adventure and your quest reward.'));
    for(const candidate of data.branches[mode]){
      const group=make('section',null,{class:'v3-route'});
      const choose=make('button',candidate.name,{type:'button','data-v3-route':candidate.id});
      choose.addEventListener('click',()=>{
        branch=candidate;
        const moved=V3.chooseRoute?.(candidate.id);
        V3.routePending=moved?null:candidate.id;
        caption(candidate.description);
        body.append(make('p',moved?'3D harita: '+candidate.place:'Görev seçildi. Yeni görev eşyasını saha açıldığında kazan.'));
        body.append(taskButton(branch.name==='Find the Lantern Keeper'?'Check your message':'Continue the quest',showQuestion));
      });
      group.append(choose,make('p',candidate.description));body.append(group);
    }
  }
  function taskButton(label,handler){
    const button=make('button',label,{type:'button'});
    button.addEventListener('click',handler);
    return button;
  }
  function showQuestion(){
    speaking=false;question=checkpoint?checkpointQuestion(checkpoint.seq,V3.team?.()||0):pick();attempt=null;delete panel.dataset.v3Awarded;
    body.replaceChildren(make('h3',question.text,{lang:'en'}));
    if(checkpoint&&mode==='relay')body.prepend(make('p','Takım '+((V3.team?.()||0)+1)+' · İngilizce görevi'));
    const choices=make('div',null,{class:'v3-choices'});
    question.choices.forEach((answer,i)=>{
      const button=taskButton(answer,()=>complete(i));
      button.dataset.v3Answer=String(i);choices.append(button);
    });
    body.append(choices);
  }
  function complete(index){
    if(attempt!==null||!question)return;
    attempt=index===question.slot;streak=attempt?streak+1:0;
    for(const button of body.querySelectorAll('[data-v3-answer]')){
      button.disabled=true;
      if(+button.dataset.v3Answer===question.slot)button.className='v3-correct';
      else if(+button.dataset.v3Answer===index)button.className='v3-incorrect';
    }
    body.append(make('p',question.explanation,{lang:'en'}));
    if(checkpoint){
      const live=checkpoint;
      const submit=speaking=>{
        if(checkpoint!==live||live.sent)return;
        live.sent=true;
        live.submit({correct:attempt,choice:index,streak,speaking});
      };
      if(attempt&&config.phrase){
        body.append(make('p','Say aloud: “'+config.phrase+'”',{lang:'en'}));
        body.append(taskButton('Söyledim · devam et',()=>submit(true)));
        body.append(taskButton('Konuşmadan devam et',()=>submit(false)));
      }else{
        body.append(taskButton('Devam et',()=>submit(false)));
        setTimeout(()=>submit(false),1050);
      }
      return;
    }
    if(attempt&&config.phrase){
      body.append(make('p','Say aloud: “'+config.phrase+'”',{lang:'en'}));
      body.append(taskButton('Söyledim · özel şutu doldur',()=>{speaking=true;apply();}));
    }else if(attempt)apply();
    else body.append(taskButton('Yeni soru',showQuestion));
  }
  function apply(){
    if(!question||!attempt)return;
    const awarded=V3.reward?.({streak,speaking,route:branch?.id||'east'})===true;
    panel.dataset.v3Awarded=String(awarded);
    lastResult=awarded?(branch?branch.end:config.reward):'Görev tamamlandı. Bu ödül aktif maç veya sahada uygulanabilir.';
    if(!awarded&&V3.reward){
      body.append(make('p',lastResult,{role:'status'}));
      body.append(taskButton('Sahaya dön',()=>{panel.hidden=true;}));
      return;
    }
    launcher.textContent=streak>1?'İngilizce · '+streak+' doğru':'İngilizce görevi';
    caption(lastResult);body.append(taskButton('Oyuna dön',()=>{panel.hidden=true;}));
  }
  function open(){
    if(checkpoint)return;
    if(V3.openCheckpoint?.())return;
    if(['sprint','shots','clash','relay'].includes(mode)){panel.hidden=false;caption('Soru oyun sırasındaki duraklamada otomatik açılır.');return;}
    panel.hidden=false;
    if(data.branches[mode])return branch?showQuestion():routePanel();
    if(mode==='decks'){
      caption('Kart çağırma, büyü ve tuzak soruları doğrudan 3D düellonun içinde sorulur.');
      for(const [id,label] of [['mixed','Karma strateji'],['vocabulary','Kelime odaklı'],['grammar','Gramer odaklı']]){
        const b=taskButton(label,()=>{V3.deckTopic=id;lastResult=label;for(const child of body.querySelectorAll('button'))child.setAttribute('aria-pressed',String(child===b));});
        b.setAttribute('aria-pressed',String(id===V3.deckTopic));body.append(b);
      }
      return;
    }
    showQuestion();
  }
  function setup(){
    document.title=config.title+' · Grammar Verse';
    document.documentElement.dataset.verseMode=mode;
    const dock=make('aside',null,{id:'v3-dock','aria-label':config.title});
    launcher=taskButton(data.branches[mode]?'İngilizce görev rotası':'İngilizce görevi',open);
    launcher.dataset.v3Open='';
    panel=make('section',null,{id:'v3-lesson','aria-label':'İngilizce görevi'});panel.hidden=true;
    const bar=make('div',null,{class:'v3-bar'});
    close=taskButton('Kapat',()=>{panel.hidden=true;launcher.focus();});
    bar.append(make('strong',config.title),close);body=make('div',null,{class:'v3-question'});panel.append(bar,body);dock.append(launcher,panel);document.body.append(dock);
    V3.showCheckpoint=(seq,deadline,submit)=>{
      checkpoint={seq,deadline,submit,sent:false};panel.hidden=false;close.hidden=true;launcher.hidden=true;panel.dataset.automatic='true';
      showQuestion();clearInterval(countdown);const clock=make('p',null,{'data-v3-clock':'','aria-live':'off'});body.prepend(clock);
      const update=()=>{clock.textContent='Oyun duraklatıldı · '+Math.max(0,Math.ceil((deadline-Date.now())/1000))+' sn'};update();countdown=setInterval(update,250);
      panel.querySelector('[data-v3-answer]')?.focus();
    };
    V3.waitCheckpoint=text=>{caption(text||'Cevabın kaydedildi. Oyun diğer oyuncuların yanıtından sonra devam edecek.');};
    V3.hideCheckpoint=()=>{clearInterval(countdown);countdown=null;checkpoint=null;delete panel.dataset.automatic;close.hidden=false;launcher.hidden=false;panel.hidden=true;};
    panel.addEventListener('keydown',event=>{event.stopPropagation();if(event.key==='Escape'&&!checkpoint){panel.hidden=true;launcher.focus();}});
    panel.addEventListener('keyup',event=>event.stopPropagation());
    panel.addEventListener('pointerdown',event=>event.stopPropagation());
    if(['host','join'].includes(params.get('intent'))){
      const message=make('p','Oyunun çevrimiçi menüsünden oda aç veya kodu gir.',{class:'v3-room-hint'});
      dock.append(message);setTimeout(()=>message.remove(),7000);
      const interval=setInterval(()=>{
        if(window.VERSE_3D_NET?.state()==='wait')return;
        const online=mode==='sprint'?document.getElementById('raceBtn'):[...document.querySelectorAll('button')].find(b=>/^(online|çevrimiçi|canlı oda)\b/i.test(b.textContent.trim())&&b.getClientRects().length);
        if(online&&online.getClientRects().length){clearInterval(interval);online.click();}
      },300);
      setTimeout(()=>clearInterval(interval),9000);
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});
  else setup();
})();
