(function(root,factory){const a=factory();if(typeof module==='object'&&module.exports)module.exports=a;if(root)root.SPKFOUNDATION=a;})(typeof window!=='undefined'?window:null,function(){
'use strict';
const defs=[
 ['Be: statements','Olumlu cümleler','I ile am, he/she/it ile is, you/we/they ile are kullanılır. İsimler de özne olabilir.','Subject + am/is/are + complement','I am ready.','Ben hazırım.','She is a student.','O bir öğrenci.','He are tired.','He is tired.'],
 ['Be: negatives','Olumsuz cümleler','Olumsuzluk için am/is/are sonrasına not gelir. Is not ve are not kısaltılabilir.','Subject + am/is/are + not + complement','We are not late.','Geç kalmadık.','It is not cold.','Hava soğuk değil.','They do not are here.','They are not here.'],
 ['Be: questions','Sorular ve kısa cevaplar','Soru yaparken be öznenin önüne geçer. Kısa cevapta özne ve be biçimini tekrar kullan.','Am/Is/Are + subject + complement?','Are you OK? Yes, I am.','İyi misin? Evet, iyiyim.','Is she at home? No, she isn’t.','O evde mi? Hayır.','Does he is a teacher?','Is he a teacher?'],
 ['Be: contractions','Kısa biçimler','Konuşmada I’m, you’re, he’s, she’s, it’s, we’re, they’re yaygındır. Olumsuzda isn’t ve aren’t kullanılır. I am not için I’m not doğaldır.','I am → I’m · is not → isn’t · are not → aren’t','I’m hungry.','Açım.','They’re not ready.','Hazır değiller.','I amn’t busy.','I’m not busy.'],
 ['Be: descriptions and identity','Kimlik ve betimleme','Be isim, sıfat, yaş, meslek, milliyet ve renklerle kullanılır. Mesleklerde tekil sayılabilir isim önüne a/an gelir.','Subject + be + noun/adjective','My sister is a teacher.','Kız kardeşim öğretmen.','Their eyes are blue.','Gözleri mavi.','I have 16 years.','I am 16 years old.'],
 ['Be: time, prices and place','Zaman, fiyat ve konum','Saat, fiyat ve konum bildirirken be kullanılır. Saat için it is, konum için uygun edat kullan.','It is + time/price · Subject + be + place','It is nine o’clock.','Saat dokuz.','The book is on the desk.','Kitap masanın üstünde.','The price are ten pounds.','The price is ten pounds.'],
 ['Be: main verb vs auxiliary','Ana fiil ve yardımcı fiil','Be tek başına durum veya kimlik bildirir. Sürekli zamanda be + fiil-ing yardımcı yapı oluşturur.','She is happy. · She is studying.','He is a doctor.','O doktor.','He is working now.','Şu anda çalışıyor.','She is study English.','She is studying English.']
];
const subjects=[['I','am'],['you','are'],['he','is'],['she','is'],['we','are'],['they','are'],['Maya','is'],['Leo','is'],['the children','are'],['my friends','are'],['my sister','is'],['the students','are'],['our teacher','is'],['Anna and Ben','are'],['my brother','is'],['the boys','are'],['the girls','are'],['the new student','is'],['our team members','are'],['the musician','is']];
const states=['ready','happy','tired','busy','early','late','at school','at home','in class','in the library','on the bus','hungry','thirsty','quiet','cold','nervous','excited','careful','at the station','in the garden'];
const identities=['a teacher','a student','a musician','a writer','a doctor','a cyclist','a parent','a good friend','Turkish','Italian','from London','from Ankara','16 years old','18 years old','20 years old','a beginner','an actor','an artist','a volunteer','a photographer'];
const actions=['studying English','reading a book','writing a letter','making lunch','learning Italian','playing chess','waiting for the bus','talking to a friend','walking home','watching a film','working on a project','listening to music','drawing a picture','practising pronunciation','doing homework','opening the door','cleaning the room','planning a trip','asking a question','checking the answer'];
const timeSubjects=[['the ticket','is'],['the book','is'],['the bag','is'],['the coffee','is'],['the sandwich','is'],['the pencils','are'],['the notebooks','are'],['the shoes','are'],['the chairs','are'],['the flowers','are'],['the museum','is'],['the station','is'],['the library','is'],['the café','is'],['the lesson','is'],['the meeting','is'],['the windows','are'],['the keys','are'],['the buses','are'],['the trains','are']];
const places=['in the city centre','near the station','on the desk','by the window','in the classroom','at the entrance','next to the door','near the library','on the shelf','in the hall','at the café','in the garden','near the school','on the table','in the building','at the bus stop','beside the museum','on the second floor','in the office','near the park'];
const cap=s=>s[0].toUpperCase()+s.slice(1);
function question(i,sub,be,pred,j){
 const x=cap(sub),third=be==='is'?'are':'is',full=x+' '+be+' '+pred;
 if(i===0)return ['mc',x+' ___ '+pred+'.',['am','is','are'],['am','is','are'].indexOf(be),'Özneye göre am/is/are.'];
 if(i===1)return ['gap',x+' ___ not '+pred+'.',[be],'Be + not olumsuzluk kurar.'];
 if(i===2)return ['mc','Make a question: '+full+'.',['Am','Is','Are'],['am','is','are'].indexOf(be),'Be öznenin önüne gelir.'];
 if(i===3){const pron=sub==='I'?'I':sub==='you'?'you':sub==='we'?'we':sub==='they'?'they':sub==='he'?'he':sub==='she'?'she':sub==='Maya'?'she':sub==='Leo'||sub==='my brother'?'he':sub==='my sister'?'she':'they';
  const short={I:'I’m',you:'You’re',we:'We’re',they:'They’re',he:'He’s',she:'She’s'}[pron];
  const answer=short+' '+pred+'.';return ['mc','Replace the subject with a pronoun and use the short form: '+full+'.',[answer,cap(pron)+' not '+be+' '+pred+'.',cap(pron)+' '+be+' not '+pred+'.'],0,'Kısa biçimde be özneye bağlanabilir.'];}
 return ['mc',x+' ___ '+pred+'.',['am','is','are'],['am','is','are'].indexOf(be),i===6?'Be ana fiil veya yardımcı fiil olabilir.':'Özneye uygun be biçimini seç.'];
}
function unit(){
 return {id:'be-foundations',n:0,title:'Verb to Be',tr:'Am, is, are · temel kullanım, sorular ve kısa biçimler',color:'#2979c8',foundation:true,
 topics:defs.map((d,i)=>{
  const [title,tr,rule,formula,e1,t1,e2,t2,bad,good]=d,q=[];
  const subs=i===5?timeSubjects:subjects;
  const preds=i===4?identities:i===5?places:i===6?[...states.slice(0,10),...actions.slice(0,10)]:states;
  for(const [sub,be] of subs)for(const pred of preds)q.push(question(i,sub,be,pred));
  const seen=new Set();return {id:'be-'+i,lv:'A1',title,tr,rules:['<b>'+title+'</b> · '+rule],form:[[tr,formula,e1]],ex:[[e1,t1],[e2,t2]],mist:[[bad,good]],tip:rule,q:q.filter(x=>{if(seen.has(x[1]))return false;seen.add(x[1]);return true;})};
 })};
}
return {unit};
});
