(function(root, factory) {
 const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKITGRAM=api;
})(typeof window!=='undefined'?window:null,function(){
 'use strict';
 const rows={
 'i-aggettivi':[
 ['Le ragazze sono molto ___ (allegro).','allegre','allegri|allegra|allegro'],['I libri sono ___ (nuovo).','nuovi','nuove|nuova|nuovo'],['La borsa è ___ (rosso).','rossa','rossi|rosse|rosso'],['Gli esercizi sono ___ (facile).','facili','facile|facila|facilo'],['Le finestre sono ___ (aperto).','aperte','aperti|aperta|aperto']],
 'i-cece':[
 ['Sul tavolo ___ un quaderno.','c’è','ci sono|sono|hai'],['In biblioteca ___ molti libri.','ci sono','c’è|è|ha'],['Oggi ___ il sole.','c’è','ci sono|sono|hanno'],['In questa strada ___ due negozi.','ci sono','c’è|è|ha'],['Nel frigorifero ___ del latte.','c’è','ci sono|sono|hanno']],
 'i-pronomisoggetto':[
 ['Signora, come ___ oggi?','sta','stai|stanno|sono'],['Io e Marta ___ a casa.','siamo','siete|sono|è'],['Tu e Luca ___ pronti?','siete','siamo|sono|sei'],['I ragazzi arrivano. ___ hanno fame.','Loro','Lei|Noi|Voi']],
 'i-presente-isc':[
 ['Io ___ (capire) la domanda.','capisco','capisci|capisce|capiamo'],['Tu ___ (finire) il lavoro.','finisci','finisco|finisce|finite'],['Marta ___ (preferire) il tè.','preferisce','preferisco|preferisci|preferiamo'],['Noi ___ (pulire) la cucina.','puliamo','pulisco|puliscemo|puliscono'],['I ragazzi ___ (costruire) un modello.','costruiscono','costruisce|costruisci|costruiamo']],
 'i-modali':[
 ['Non ___ (sapere, io) nuotare.','so','sa|sanno|sai'],['Domani dobbiamo ___ presto.','partire','partiamo|partiamo di|partiti'],['Tu ___ aiutarmi? (potere)','puoi','posso|può|possono'],['Marta ___ (volere) un tè.','vuole','vuoi|voglio|vogliono'],['Noi ___ (dovere) studiare.','dobbiamo','dovete|devono|devo']],
 'i-riflessivi':[
 ['Io ___ sveglio alle sette.','mi','ti|si|ci'],['Tu ___ lavi le mani.','ti','mi|si|vi'],['Marta ___ veste in fretta.','si','mi|ti|ci'],['Noi ___ incontriamo alla stazione.','ci','vi|si|mi'],['Voi ___ preparate per la scuola.','vi','ci|ti|si']],
 'i-prep-semplici':[
 ['Abito ___ Roma.','a','in|da|di'],['Vengo ___ Milano.','da','a|su|tra'],['Il quaderno ___ Luca è qui.','di','da|su|fra'],['Vado a scuola ___ autobus.','in','a|di|su'],['Vengo ___ Roma.','da','a|in|su'],['Partiamo ___ due giorni.','tra','di|su|da']],
 'i-pron-diretti':[
 ['Vedi il film? Sì, ___ vedo.','lo','la|li|gli'],['Conosci Anna? Sì, ___ conosco.','la','lo|le|gli'],['Compri le mele? Sì, ___ compro.','le','li|la|gli'],['Leggi i giornali? Sì, ___ leggo.','li','le|lo|gli'],['Aspetti me? Sì, ___ aspetto.','ti','mi|ci|vi']],
 'i-ci-ne':[
 ['Vai a Roma? Sì, ___ vado domani.','ci','ne|lo|la'],['Vuoi del pane? Sì, ___ voglio un po’.','ne','ci|lo|gli'],['Pensi al viaggio? Sì, ___ penso.','ci','ne|la|le'],['Quanti libri hai? ___ ho tre.','Ne','Ci|Li|Gli'],['Sei stato in biblioteca? Sì, ___ sono stato.','ci','ne|la|lo']],
 'i-imperativo':[
 ['(tu) ___ la porta! (chiudere)','Chiudi','Chiuda|Chiude|Chiudete'],['(voi) ___ qui! (aspettare)','Aspettate','Aspetta|Aspetti|Aspettano'],['(Lei) ___ pure. (entrare)','Entri','Entra|Entrate|Entrano'],['(tu) non ___! (correre)','correre','corri|corre|correte'],['(noi) ___ insieme! (partire)','partiamo','partite|partono|parti']],
 'i-possessivi':[
 ['___ padre lavora qui. (mio)','Mio','Il mio|La mia|I miei'],['___ amici arrivano domani. (tuo)','I tuoi','Le tue|Il tuo|Tuo'],['La ___ borsa è blu. (mio)','mia','mio|miei|mie'],['I ___ libri sono nuovi. (suo)','suoi','sue|suo|sua'],['___ madre è italiana. (nostro)','Nostra','Il nostro|Nostro|I nostri']],
 'i-comparativi':[
 ['Luca è più alto ___ Marco.','di','che|come|a'],['È più utile leggere ___ guardare la TV.','che','di|da|a'],['Questo è il ___ bello della classe.','più','molto|tanto|di'],['Anna è meno timida ___ sua sorella.','di','che|come|a'],['È tanto gentile ___ sua madre.','quanto','che|di|come a']],
 'i-ipotetico':[
 ['Se ___ (avere, io) tempo, leggerei di più.','avessi','avrò|ho|abbia'],['Se studiassi, ___ (passare, tu) l’esame.','passeresti','passi|passerai|passavi'],['Se fosse qui, ___ (potere) aiutarci.','potrebbe','può|potrà|potesse'],['Se fossimo ricchi, ___ (viaggiare).','viaggeremmo','viaggiamo|viaggeremo|viaggiavamo'],['Se avessi fame, ___ (mangiare, io).','mangerei','mangio|mangerò|mangiavo']],
 'i-passivo':[
 ['Il libro ___ letto da Anna.','è','ha|sono|hanno'],['Le lettere ___ state spedite ieri.','sono','è|ha|hanno'],['In Italia ___ parla italiano.','si','ci|ne|gli'],['Qui si ___ pane fresco.','vende','vendono|vendere|vendete'],['Le porte ___ aperte dal custode.','sono','è|ha|hanno']],
 'i-remoto':[
 ['Dante ___ (nascere) a Firenze.','nacque','nascé|nasce|nascito'],['Nel racconto, io ___ (vedere) il castello.','vidi','vedrò|vedevo|veduto'],['Lui ___ (andare) a Roma.','andò','andava|andrà|andato'],['I viaggiatori ___ (partire) all’alba.','partirono','partivano|partiranno|partito'],['La principessa ___ (dire) la verità.','disse','dice|dirà|detto']],
 'i-discorso':[
 ['“Sono stanco.” → Ha detto che ___ stanco.','era','è stato sia|sarà|essere'],['“Vengo domani.” → Ha detto che sarebbe venuto ___ dopo.','il giorno','ieri il|oggi il|domani il'],['“Ho mangiato.” → Ha detto che ___.','aveva mangiato','ha mangiare|mangiarebbe|aveva mangiare'],['“Dove vai?” → Mi ha chiesto dove ___.','andavo','vai tu ieri|andare|andrò ieri'],['“Verrò.” → Ha detto che ___.','sarebbe venuto','sarà venire|viene ieri|sarebbe venire']],
 'i-connettivi':[
 ['Piove; ___, usciamo lo stesso.','tuttavia','perché|infatti|dunque'],['Non esco ___ sono stanco.','perché','nonostante|oppure|mentre che'],['Ho studiato; ___ ho superato l’esame.','quindi','tuttavia|benché|oppure'],['___ piova, usciamo.','Benché','Perché di|Dunque|Oppure'],['Porta una penna ___ un quaderno.','e','sebbene|però di|affinché']],
 'i-vs-sapere-conoscere':[
 ['___ parlare italiano? (tu)','Sai','Conosci|Conosciamo|Sanno'],['Io ___ bene questa città.','conosco','so|sai|conosce'],['Non ___ dove abita. (io)','so','conosco|sa|conoscono'],['Marta ___ il professore.','conosce','sa|sai|sapere'],['Noi ___ nuotare.','sappiamo','conosciamo|sa|conosce']],
 'i-vs-cie-e':[
 ['Qui ___ una farmacia.','c’è','è|ci sono|sono'],['La farmacia ___ aperta.','è','c’è|ci sono|sono'],['Sul tavolo ___ tre bicchieri.','ci sono','c’è|è|sono un'],['Roma ___ in Italia.','è','c’è|ci sono|sono'],['In cucina ___ un gatto.','c’è','è|ci sono|sono']],
 'i-vs-ci-ne':[
 ['Credi a questa storia? Sì, ___ credo.','ci','ne|la|lo'],['Quanti studenti ci sono? ___ sono venti.','Ce ne','Ci ne|Ne ci|Gli ne'],['Pensi al problema? Sì, ___ penso.','ci','ne|lo|la'],['Parli del viaggio? Sì, ___ parlo.','ne','ci|lo|gli'],['Vuoi del caffè? Sì, ___ prendo un po’.','ne','ci|gli|li']],
 'i-vs-da-per':[
 ['Vivo qui ___ dieci anni e ci vivo ancora.','da','per|fa|tra'],['Ho studiato ___ due ore e poi ho smesso.','per','da|fa|tra'],['Ci conosciamo ___ lunedì.','da','per|tra|fra'],['Abbiamo camminato ___ tutta la mattina.','per','da|tra|fra'],['Studio italiano ___ settembre.','da','per|tra|fra']],
 'i-vs-buono-bene':[
 ['Il pane è molto ___.','buono','bene|bravo|meglio di'],['Cucini molto ___.','bene','buono|bravo|bello'],['È un ___ insegnante.','bravo','bene|bravamente|meglio'],['Questo quadro è molto ___.','bello','bene|bravamente|buon'],['Oggi sto ___.','bene','buono|bello|bravo']]
 };
 const names=['Luca','Marco','Paolo','Andrea','Giulia','Anna','Sara','Elena','Marta','Davide'];
 const settings=['a scuola','in biblioteca','durante una lezione','in un messaggio','in una chat','durante un dialogo','in una lettera','in un racconto','in un’intervista','in un esercizio'];
 function make(id){
  const items=rows[id]||[], out=[];
  for(const row of items)for(const name of names)for(const setting of settings){
   const opts=[row[1],...row[2].split('|')];
   out.push(['mc',name+' '+setting+': «'+row[0]+'»',opts,0,'Completa la frase con la forma corretta.']);
  }
  return out;
 }
 return {make};
});
