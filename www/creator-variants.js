(function(root,factory){const a=factory();if(typeof module==='object'&&module.exports)module.exports=a;if(root)root.SPKCREATORVARIANTS=a;})(typeof window!=='undefined'?window:null,function(){
'use strict';
// Each format changes the learning task, not just its title.
const formats={
 'Classroom':[
 ['Bilgi boşluğu','Prepare A and B cards with different missing details.','Partners ask complete questions without showing their cards.','Compare answers and explain which questions helped.'],
 ['İstasyonlar','Set up three stations with a different task at each.','Groups rotate every three minutes and record one answer.','Compare the answers and discuss useful phrases.'],
 ['Takım rölesi','Give teams a shared prompt and a rotating speaker order.','Each speaker adds one sentence before passing the turn.','Review the final response together.'],
 ['Rol değişimi','Assign two complementary roles around the prompt.','After one exchange, swap roles and change one detail.','Discuss how the language changed with each role.'],
 ['Dinle ve düzelt','Read a short response twice with one changed detail.','Teams identify the change and justify their answer.','Read the corrected version and let teams check it.'],
 ['Fikir savunma','Give pairs two possible responses to the prompt.','Each partner explains one response with two reasons.','Switch positions and summarise the strongest reason.']],
 'Class reel':[
 ['Üç adımda anlat','Open with the prompt as an on-screen question.','Show three short examples with captions.','Finish with a question for classmates to answer live or privately.'],
 ['Yanlış anlaşılma skeci','Write a short exchange in which one detail is misunderstood.','Replay it with a clear clarification question.','Add captions showing the difference in meaning.'],
 ['Sessiz görüntü, sesli anlatım','Film three objects or drawings that illustrate the prompt.','Record an English voice-over describing each one.','Add readable subtitles and a final summary.'],
 ['Hızlı röportaj','Ask two willing classmates the same prompt.','Record short answers or perform them live.','Compare the language used in both answers.'],
 ['Tahmin ve açıklama','Show a question and pause for the audience to guess.','Reveal a response and explain the reason in English.','Include a final example using a different detail.'],
 ['İki farklı ton','Write a brief exchange using the prompt.','Perform it once formally and once casually.','Caption the expressions that changed and explain why.']],
 'Personal reel':[
 ['Üç çekimlik hikâye','Plan an opening, an example and a conclusion.','Film objects or notes and narrate each shot in English.','Add captions and review the result privately.'],
 ['Önce ve sonra','Show a first attempt at the task.','Describe one change and demonstrate the revised version.','Explain what improved using a complete sentence.'],
 ['Bir dakikalık rehber','Introduce the topic in one sentence.','Demonstrate two practical steps with simple examples.','Finish with one tip and a short recap.'],
 ['Sesli günlük','Write three notes about the prompt.','Record a short voice-over over drawings or objects.','Use first, then and finally to organise the story.'],
 ['Mit mi gerçek mi','Present a common assumption about the topic.','Explain a more accurate example in your own words.','End with a question for viewers to consider.'],
 ['İki seçenek karşılaştır','Choose two examples relevant to the prompt.','Describe one similarity and one difference.','Give your preference with a reason.']],
 'Pronunciation':[
 ['Vurgu avı','Choose three useful words connected to the prompt.','Model each word and mark its stressed syllable.','Use each word in a sentence and compare the rhythm.'],
 ['Dinle ve seç','Prepare two clearly different spoken examples.','Read one without showing the text and let partners choose.','Reveal the words and repeat them in context.'],
 ['Tonlama farkı','Choose a short sentence related to the prompt.','Say it as a genuine question and as a statement where appropriate.','Discuss how intonation changes the listener’s interpretation.'],
 ['Bağlı konuşma','Read a short related sentence slowly.','Repeat at a comfortable conversational pace.','Mark linking and stressed words without requiring a particular accent.'],
 ['Kendi kaydını karşılaştır','Record a private first attempt at a short sentence.','Listen for one sound or stress pattern to practise.','Record again and describe the change.'],
 ['Telaffuz istasyonları','Prepare listening, stress and sentence stations.','Rotate through the stations using words from the topic.','Finish with a private intelligibility check.']],
 'Vlog':[
 ['Günlük rutin bölümü','Plan three moments connected to the topic.','Narrate them using sequencing phrases.','Close with a reflection about what you learned.'],
 ['Uzman röportajı','Invent a knowledgeable guest or invite a willing speaker.','Ask three open questions and one follow-up.','Summarise the most useful answer.'],
 ['Görsel rehber','Draw a simple map or diagram related to the topic.','Explain three labelled points in English.','Invite one question and answer it clearly.'],
 ['Karşılaştırmalı vlog','Choose two examples connected to the topic.','Explain a similarity and a difference with visuals.','Finish with a reasoned personal preference.'],
 ['Soru-cevap bölümü','Write three questions a beginner might ask.','Answer each with a concrete example.','Add captions showing the key phrases.'],
 ['Bir süreç anlat','Break the topic into three manageable steps.','Demonstrate the steps with objects or drawings.','Review the sequence using first, next and finally.']],
 'Challenge':[
 ['30 saniye','Give each learner 30 seconds to respond to the prompt.','Allow a second attempt after a partner asks a question.','Compare the clarity of the two attempts.'],
 ['Yasak kelimeler','Choose three obvious words linked to the prompt.','Describe the topic without using those words.','Reveal the words and discuss alternative expressions.'],
 ['Tahmin et ve açıkla','One player prepares three clues about the prompt.','Partners make a guess and explain their reasoning.','Reveal the answer and swap roles.'],
 ['Eksik bilgi','Give each partner a different part of the response.','Partners ask questions to complete the information.','Read the complete response together.'],
 ['Hikâyeyi sürdür','Use the prompt as the opening of a story.','Each speaker adds one connected sentence.','Retell the story with a new ending.'],
 ['Karşılıklı röportaj','Prepare three open questions about the prompt.','Partners interview each other and ask follow-ups.','Summarise one answer with the speaker’s permission.']]
};
const contexts={
 'Classroom':['school club','library','class project','travel planning','weekend plans','school festival','book discussion','imaginary café'],
 'Class reel':['classroom news desk','school club','language fair','library corner','fictional café','student interview','book club','project presentation'],
 'Personal reel':['study diary','hobby tutorial','book review','game review','daily routine','travel memory','learning reflection','creative project'],
 'Pronunciation':['everyday conversation','school presentation','phone call','travel dialogue','café order','interview','short story','class discussion'],
 'Vlog':['study routine','book club','school event','hobby workshop','fictional travel guide','language project','club interview','weekend diary'],
 'Challenge':['pair work','team round','one-minute practice','class warm-up','interview circle','vocabulary review','story circle','speaking station']
};
function generate(base,formatIndex,context,level){
 const fs=formats[base.type]||formats.Challenge,f=fs[((formatIndex%fs.length)+fs.length)%fs.length];
 const scene=String(context||'').trim().slice(0,80);
 return {id:'v-'+base.id+'-'+formatIndex+'-'+scene.toLowerCase().replace(/[^a-z0-9]+/g,'-')+'-'+(level||base.level),type:base.type,
  title:base.title+' · '+f[0],level:level||base.level,minutes:base.minutes,
  prompt:base.prompt+(scene?' Setting: '+scene+'.':''),
  steps:[...(base.steps?.length?[base.steps[0]]:[]),f[1],f[2],f[3]],source:base.id,format:f[0],context:scene};
}
function expand(ideas){
 const variants=[];for(const base of ideas){const c=contexts[base.type]||contexts.Challenge;for(let i=0;i<(formats[base.type]||formats.Challenge).length;i++)variants.push(generate(base,i,c[(Number(base.id)+i)%c.length]));}
 return ideas.concat(variants);
}
return {formats,contexts,generate,expand};
});
