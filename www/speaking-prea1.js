(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKPREA1=api;})(typeof window!=='undefined'?window:null,function(){
'use strict';
const banks={
en:
`Interview|What is your name?~How old are you?~Where are you from?~What is your favourite colour?~Have you got a pet?~What is your favourite food?~What is your favourite game?~How are you today?
Describe|What colour is your bag?~Is your pencil big or small?~What can you see?~Is the door open or closed?~What colour is the board?~Is your book new or old?~How many chairs can you see?~What is this? Point to it.
Me|What is your name?~How old are you?~Where are you from?~Are you happy today?~What is your favourite colour?~Have you got a brother?~What is your favourite food?~Can you swim?
Things|What is this?~Is this a pen or a pencil?~What colour is this book?~Where is the bag: on or under the chair?~Have you got a ruler?~How many pens can you see?~Is the box big or small?~What is on the table?
Animals|Do you like cats?~Have you got a pet?~Is a dog big or small?~What colour is the bird?~Do you like cats or dogs?~Can a bird fly?~What animal is this?~Can a fish swim?
Food|Do you like apples?~What is your favourite food?~Do you like milk?~Is this bread or rice?~What fruit is this?~Do you like pizza?~What do you drink: water or milk?~What colour is the banana?
Home|How many rooms have you got?~Is your room big or small?~What colour is your door?~Is there a bed in your room?~Where is the sofa?~Have you got a kitchen?~What is on your table?~Is your book in your room?
Body|How many eyes have you got?~What colour are your eyes?~How many hands have you got?~Point to your nose. What is it?~Is your hair long or short?~Have you got two ears?~Where is your hand?~What colour is your hair?
Clothes|What colour is your shirt?~Have you got a hat?~Are your shoes black?~Is this a coat or a shirt?~What colour are your socks?~Is your bag red?~Have you got a blue coat?~What colour is your hat?
Weather|Is it sunny today?~Is it hot or cold?~Is it rainy today?~What is the weather like today?~Is the sky blue?~Is it snowy today?~Do you like sunny days?~Have you got an umbrella?
Days|What day is it today?~Is today Monday?~What day is tomorrow?~Is Sunday a school day for you?~What day comes after Monday?~What day comes before Friday?~Is it morning or evening?~Is today a school day?
Toys|Have you got a ball?~What colour is your ball?~Do you like dolls?~Is this a toy car?~Is your teddy big or small?~How many toys can you see?~What is your favourite toy?~Have you got a kite?
Sports|Do you like football?~Can you swim?~Do you like tennis?~Can you run?~Do you like basketball?~Have you got a ball?~Can you ride a bike?~Do you play football?
Family|Have you got a sister?~Have you got a brother?~Who is this? Point to the family picture.~How many people are in your family?~What is your mum's name?~What is your dad's name?~Is this your grandma?~Have you got a baby brother?
Colours|What colour is this?~Is the pencil red or blue?~What colour is grass?~What is your favourite colour?~Is milk white?~What colour is your bag?~Is the sun yellow in the picture?~Can you point to something green?
Numbers|Can you count to ten?~How many fingers have you got?~What number is this?~Is this number five or six?~How many books can you see?~What is your favourite number?~How many eyes have you got?~Can you count to twenty?
School|What is in your bag?~Have you got a pencil?~What colour is your book?~Is this a ruler?~How many desks can you see?~Where is your chair?~Do you like school?~Have you got a pen?
Abilities|Can you swim?~Can you run?~Can you sing?~Can you dance?~Can you draw a cat?~Can you count to ten?~Can you ride a bike?~Can you play football?`,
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
Giorni|Che giorno è oggi?~Oggi è lunedì?~Che giorno è domani?~Dopo lunedì viene martedì?~Oggi vai a scuola?~Che giorno viene dopo venerdì?~È mattina o sera?~È domenica oggi?`};
function rows(lang){return banks[lang==='it'?'it':'en'].split('\n').map(line=>{const [t,qs]=line.split('|');return {t,qs:qs.split('~')};});}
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