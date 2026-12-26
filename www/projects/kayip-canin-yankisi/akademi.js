'use strict';
const Akademi=(()=>{
 const articles=[
 ['Derslik','learn','Dilbilgisi','Kurallar ve örnek cümleler'],['Derslik','journey','Dil yolculuğu','Dersleri sırayla keşfet'],['Derslik','practice','Karma alıştırma','Konu seç ve test çöz'],['Derslik','exams','Sınav merkezi','LGS, YDS ve YDT'],['Derslik','vocab','Kelime sandığı','Kartlar ve eşleştirme'],['Derslik','dictionary','Sözlük','Sözcükleri araştır'],['Derslik','reading','Okuma','İlgi alanına göre metinler'],['Derslik','literature','Edebiyat','Eserler ve yazarlar'],['Derslik','speak','Konuşma','Çark ve telaffuz'],['Derslik','write','Yazı atölyesi','İpuçları ve örnekler'],['Derslik','roles','Rol oyunları','Günlük diyaloglar'],['Derslik','drama','Drama','Sahne ve canlandırma'],['Derslik','trivia','Genel kültür','Spor, oyunlar ve filmler'],['Derslik','mistakes','Ders yanlışlarım','Eksiklerini gözden geçir'],['Derslik','streak','Günlük seri','Akademi hedeflerin'],['Derslik','progress','Gelişim','Çalışma istatistikleri'],
 ['Atölye','classopat','Sınıf panosu','Puan, takım ve yoklama'],['Atölye','esl-studio','Oyun stüdyosu','Kutu oyunları ve kartlar'],['Atölye','worksheets','Çalışma kâğıdı','Alıştırma hazırla'],['Atölye','activities','Etkinlikler','Ders etkinlikleri'],['Atölye','todo','Ajanda','Yapılacaklar listesi'],['Atölye','pomodoro','Odak saati','Çalışma ve mola'],['Atölye','advisor','Rehberlik','Çalışma planı'],['Atölye','play','Oyun sınıfı','Turnuvalar ve konuşma oyunları'],['Atölye','grammar-verse','Grammar Verse','İngilizce görevler'],['Atölye','maze','Labirent','Doğru cevabın kapısını bul'],['Atölye','home','Tüm Akademi','Speakopat ana sayfası']
 ];
 const games={
 'Seferler':[['bordo2','Kapıdağ Seferi','İkinci hikâye • ayrı kahraman'],['doga-rpg','Destan','Sıra tabanlı savaş'],['doga-krallik','Gramer Krallıkları','Strateji'],['harbour-masters','Liman Ustaları','Ticaret'],['doga-lore','Bandırma Arşivi','Karakter öyküleri'],['okulunu-kur','Okulunu Kur','Yapı ve tasarım'],['doga-run','Koşu','Parkur'],['speako-guys','Engel Yarışı','Çok etaplı yarış'],['speakoblox','Oyun Adası','Mini oyunlar']],
 'Mücadele':[['doga-fighter','Dövüş Kulübü','Karşılaşma'],['doga-stars','Yıldızlar','Takım savaşı'],['boya-baskini','Boya Baskını','Alan kontrolü'],['uc-koridor','Üç Koridor','Takım stratejisi'],['tower-tussle','Kule Kapışması','Savunma'],['doga-kart','Gramer Kartları','Kart düellosu'],['doga-renk','Renk Çatışması','Kart masası'],['doga-tabu','Yasak Kelime','Konuşma'],['orman-mun','MUN','Komite simülasyonu'],['orman-munazara','Münazara','Sözlü mücadele']],
 'Spor':[['bandirma-futbol','Bandırma Futbol','Saha'],['minute-90','Dakika 90','Kariyer'],['grammar-striker','Gramer Golcüsü','Sorulu kariyer'],['doga-kafa','Kafa Topu','Düello'],['bandirma-basketbol','Basketbol','Parke'],['bandirma-voleybol','Voleybol','File'],['bandirma-tenis','Tenis','Kort'],['bandirma-masa-tenisi','Masa tenisi','Raket']]
 };
 const items=[...articles.map(([cat,id,n,info])=>[cat,'index.html#'+id,n,info]),...Object.entries(games).flatMap(([cat,list])=>list.map(([id,n,info])=>[cat,id+'/index.html',n,info]))];
 const root=document.createElement('dialog');root.id='academy';document.body.append(root);
 let section='Derslik',playing=false;
 function list(){
 playing=false;
 root.innerHTML='<header><h2>Bandırma <em>10.5</em>　 /　Akademi</h2><button data-close>Oyuna dön　×</button></header><div class="shelf"><div class="shelfHero"><small>MARMARA　 /　 ÖĞRENİM LİMANI</small><h2>Bugün hangi rotayı izleyeceksin?</h2><p>Dersler, sınıf araçları ve 27 oyun. Seferlerin kayıtları ana kahramanından ayrıdır.</p></div><nav>'+['Derslik','Atölye',...Object.keys(games)].map(k=>'<button data-section="'+k+'" class="'+(k===section?'on':'')+'">'+k+'</button>').join('')+'</nav><div class="shelfGrid">'+items.map(([cat,src,n,info],i)=>cat===section?'<button data-entry="'+i+'"><b>'+n+'</b><span>'+info+'</span></button>':'').join('')+'</div><p class="localNote">Bu bölümler Speakopat’tan açılır. Buradaki ilerlemen Speakopat ile ortaktır.</p></div>'
 }
 function launch(i){
 const [cat,src,n]=items[i];playing=true;
 root.innerHTML='<header><button data-back>‹ '+cat+'</button><h2>'+n+'</h2><button data-close>Oyuna dön　×</button></header><iframe title="'+n+'" allow="fullscreen; microphone" allowfullscreen src="../../'+src+'"></iframe>'
 }
 root.onclick=e=>{const b=e.target.closest('button');if(!b)return;let d=b.dataset;if('close'in d)return root.close();if(d.section)section=d.section;if(d.entry!=null)launch(+d.entry);else list()};
 root.onclose=()=>{root.innerHTML='';playing=false;document.body.classList.remove('learning')};
 function open(sec='Derslik'){section=sec;list();document.body.classList.add('learning');root.showModal()}
 return {open,get active(){return root.open}}
})();
