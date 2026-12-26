(function(){
  'use strict';
  const games={
    sprint:['Syntax Sprint','3D okul parkuru','İngilizce sorularıyla hızlan. Sağ şeridi kullan ve üç doğruyla roketi aç.'],
    shots:['Word Cup','3D kafa topu','Kelime soruları ve söyleme göreviyle karakterinin kendi özel şutunu doldur.'],
    clash:['Combo Clash','3D dövüş arenası','Gramer kombolarıyla güç kazan. Arcade modunda dokuz rakiple karşılaş.'],
    relay:['Signal Relay','3D takım arenası','İngilizce takım görevleriyle cephane ve özel hamle desteği kazan.'],
    story:['Story Quest','3D macera','İngilizce görev rotası seç, okulun odalarını keşfet ve savaş içinde soruları cevapla.'],
    decks:['Deck Tactics','3D kart arenası','Desteni seç. İngilizce cevaplarla kart çağır, büyü kullan ve turnuvaya katıl.'],
    reddertude:['Reddertude','3D hikâye','Reddertude ile iki farklı İngilizce görev rotasından birini seç.']
  };
  const base='#grammar-verse-arcade';
  const online='#grammar-verse-play/';
  const handles=id=>Object.hasOwn(games,id);
  const links=mode=>'<div class="verse-room-links"><a href="'+online+mode+'/host">Oda Aç</a><a href="'+online+mode+'/join">Kodla Katıl</a></div>';
  const cards=e=>'<div class="verse-grid">'+Object.entries(games).map(([id,[name,type,desc]])=>
    '<article class="verse-card"><p class="verse-overline">'+e(type)+'</p><h2>'+e(name)+'</h2><p>'+e(desc)+'</p><a href="'+base+'/'+id+'">3D oyunu aç →</a>'+links(id)+'</article>').join('')+'</div>';
  function mount({root,paint,title,e}){
    const [section,mode,requested]=location.hash.split('/');
    const intent=section==='#grammar-verse-play'&&['host','join'].includes(requested)?requested:'';
    if(!handles(mode)){
      paint(title('3D Arcade')+cards(e));
      return;
    }
    const [name,type,desc]=games[mode];
    const source='grammar-verse-3d/'+mode+'.html'+(intent?'?intent='+intent:'');
    paint('<style>#verse:has(.verse-three-frame){padding:clamp(10px,2vw,23px);}#verse:has(.verse-three-frame) .verse-nav{padding-bottom:7px;margin-bottom:0;}#verse .verse-three-head{display:flex;align-items:center;justify-content:space-between;gap:.5rem .9rem;flex-wrap:wrap;margin:.55rem 0;}#verse .verse-three-head h1{font-size:clamp(1.45rem,4vw,2.45rem);margin:.12rem 0;line-height:1;}#verse .verse-three-head .verse-room-links{margin:0;}#verse .verse-three-head .verse-room-links a,#verse .verse-three-head button{min-height:40px;}#verse .verse-three-head .verse-three-back{margin-right:.45rem;font-size:.9rem;}#verse .verse-three-frame{display:block;width:100%;height:clamp(510px,78dvh,930px);background:#172025;border:1px solid #52657d;border-radius:15px;}#verse .verse-three-frame:fullscreen{width:100%;height:100%;border:0;border-radius:0;}#verse .verse-three-note{margin:.6rem 0 0;}@media(max-width:600px){#verse .verse-three-head{align-items:flex-start;}#verse .verse-three-head h1{margin:.3rem 0 0;}#verse .verse-three-head .verse-room-links{gap:.3rem;}#verse .verse-three-head .verse-room-links a,#verse .verse-three-head button{font-size:.82rem;padding:.4rem .55rem;}}</style>'+
      '<header class="verse-three-head"><div><a class="verse-three-back" href="'+base+'">‹ 3D Arcade</a>'+title(e(name))+'</div>'+
      '<div class="verse-room-links"><a href="'+online+mode+'/host">Oda Aç</a><a href="'+online+mode+'/join">Kodla Katıl</a><button type="button" data-verse-full>Tam ekran</button></div></header>'+
      '<iframe class="verse-three-frame" src="'+source+'" title="'+e(name)+' 3D" allow="fullscreen; autoplay; vibrate" allowfullscreen></iframe>'+
      '<p class="verse-three-note"><strong>'+e(type)+'</strong> · '+e(desc)+'</p>');
    const iframe=root.querySelector('.verse-three-frame');window.SPKKILIT?.cerceve(iframe);
    root.querySelector('[data-verse-full]').addEventListener('click',()=>{
      // iPad ve iPhone'da oyun sayfanın tamamını kaplar, ✕ ile çıkılır
      const fill=()=>{const x=document.createElement('button');x.type='button';x.className='fullexit';x.setAttribute('aria-label','Tam ekrandan çık');x.textContent='✕';const son=()=>{iframe.classList.remove('fillpage');document.documentElement.classList.remove('pdf-full');window.SPKKILIT?.tam(false);x.remove();window.removeEventListener('hashchange',son);};x.onclick=son;window.addEventListener('hashchange',son);iframe.classList.add('fillpage');document.documentElement.classList.add('pdf-full');window.SPKKILIT?.tam(true);document.body.append(x);};
      if(window.SPKOWNFULL||!iframe.requestFullscreen)fill();else iframe.requestFullscreen().catch(fill);iframe.contentWindow?.focus();});
  }
  window.SPKVERSEARCADE={mount,handles,cards};
})();

