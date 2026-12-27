(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKPREA1=api;})(typeof window!=='undefined'?window:null,function(){
'use strict';
const banks={
it:
`Presentarsi|Come ti chiami?~Quanti anni hai?~Di dove sei?~Come stai?~Qual è il tuo nome?~Sei a scuola?~Hai un amico?~Come si chiama il tuo amico?
Colori|Di che colore è questo?~È rosso o blu?~Qual è il tuo colore preferito?~Di che colore è il tuo zaino?~La neve è bianca?~Di che colore è il cielo?~Vedi qualcosa di verde?~Di che colore sono le tue scarpe?
Animali|Ti piacciono i gatti?~Hai un cane?~Che animale è questo?~Il cane è grande o piccolo?~Ti piacciono i cani o i gatti?~Il pesce può nuotare?~Di che colore è l'uccello?~Hai un animale?
Famiglia|Hai una sorella?~Hai un fratello?~Quante persone ci sono in famiglia?~Come si chiama tua madre?~Come si chiama tuo padre?~Chi è questa persona?~Hai un nonno?~È tua sorella?
Cibo|Ti piacciono le mele?~Qual è il tuo cibo preferito?~Ti piace la pizza?~Bevi acqua o latte?~Che frutto è questo?~Ti piace il pane?~Di che colore è la banana?~Mangi il riso?
Numeri|Sai contare fino a dieci?~Che numero è questo?~Quanti libri vedi?~Quante dita hai?~È cinque o sei?~Qual è il tuo numero preferito?~Quanti occhi hai?~Sai contare fino a venti?
Scuola|Che cosa c'è nello zaino?~Hai una penna?~Hai una matita?~Di che colore è il libro?~È un righello?~Quanti banchi vedi?~Dov'è la sedia?~Ti piace la scuola?
Giochi|Hai una palla?~Di che colore è la palla?~Hai un orsacchiotto?~È una macchinina?~Qual è il tuo gioco preferito?~Ti piace giocare?~Quanti giochi vedi?~La palla è grande?
Tempo|Oggi fa caldo?~Oggi fa freddo?~C'è il sole?~Piove oggi?~Il cielo è blu?~Nevica oggi?~Hai un ombrello?~Ti piace il sole?
Casa|È la tua camera?~La camera è grande o piccola?~Di che colore è la porta?~Hai un letto?~Dov'è il divano?~Che cosa c'è sul tavolo?~Hai una cucina?~Quante camere vedi?
Saluti|Come stai oggi?~Stai bene?~Sei felice?~Buongiorno! Come stai?~Come saluti un amico?~Come ti chiami?~È mattina o sera?~Come dici ciao?
Vestiti|Di che colore è la maglia?~Hai un cappello?~Le scarpe sono nere?~È una giacca?~Di che colore sono i calzini?~Hai un cappotto?~È una gonna o una maglia?~Di che colore è il cappello?
Sport|Ti piace il calcio?~Sai nuotare?~Sai correre?~Ti piace il tennis?~Hai una palla?~Sai andare in bici?~Ti piace il basket?~Giochi a calcio?
Musica|Ti piace cantare?~Sai cantare?~Ti piace la musica?~È un piano?~Sai suonare il piano?~Ti piace ballare?~È una chitarra?~Sai ballare?
Giorni|Che giorno è oggi?~Oggi è lunedì?~Che giorno è domani?~Dopo lunedì viene martedì?~Oggi vai a scuola?~Che giorno viene dopo venerdì?~È mattina o sera?~È domenica oggi?`,
tr:
`Tanışma (Greetings)|Adın ne?~Kaç yaşındasın?~Nerelisin?~Nasılsın?~İyi misin?~Türkçe öğreniyor musun?~Bir arkadaşın var mı?~Arkadaşının adı ne?
Renkler (Colours)|Bu ne renk?~Kırmızı mı mavi mi?~En sevdiğin renk ne?~Çantan ne renk?~Kar beyaz mı?~Gökyüzü ne renk?
Hayvanlar (Animals)|Kedileri sever misin?~Köpeğin var mı?~Bu hangi hayvan?~Köpek büyük mü küçük mü?~Balık yüzebilir mi?~Kuş ne renk?
Aile (Family)|Kız kardeşin var mı?~Erkek kardeşin var mı?~Ailende kaç kişi var?~Annenin adı ne?~Babanın adı ne?
Yemek (Food)|Elma sever misin?~En sevdiğin yemek ne?~Çay mı kahve mi içersin?~Su ister misin?~Ekmek sever misin?~Muz ne renk?
Okul (School)|Çantanda ne var?~Kalemin var mı?~Kitap ne renk?~Okulu sever misin?~Sıra nerede?
Hava (Weather)|Bugün hava sıcak mı?~Bugün hava soğuk mu?~Güneş var mı?~Yağmur yağıyor mu?~Şemsiyen var mı?`};
function rows(lang){return (banks[lang]||banks.it).split('\n').map(line=>{const [t,qs]=line.split('|');return {t,qs:qs.split('~')};});}
function apply(items,lang){
 const clean=items.filter(x=>x.lv!=='Pre-A1'),topics=rows(lang);
 items.splice(0,items.length,...clean,...topics.flatMap(({t,qs})=>qs.map(q=>({u:'gen',t,q,lv:'Pre-A1',src:'sp'}))));
 return items;
}
function similar(topic,lang,used,count){
 const qs=rows(lang).find(x=>x.t===topic)?.qs||[],seen=used||new Set(),out=[];
 for(const q of qs){const key=q.toLowerCase().replace(/\s+/g,' ').trim();if(!seen.has(key)){seen.add(key);out.push(q);if(out.length===(count||5))break;}}
 return out;
}
return {rows,apply,similar};
});