(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKBASICS=api;})(typeof window!=='undefined'?window:null,function(){
'use strict';
// Each row contains a topic tag, prompt, correct answer and three distractors.
const banks={
0:[
['study','What is a useful way to review new vocabulary?','Recall it after a delay','Read it once and never return','Copy it without checking','Avoid using it'],
['study','What should you do after noticing a repeated grammar error?','Review the rule and practise it','Ignore every correction','Memorise only the question number','Stop writing sentences'],
['study','Which activity practises listening comprehension?','Listening to a short recording and summarising it','Copying a spelling list','Reading a silent timetable','Writing a title'],
['study','What is a good first step when reading an unfamiliar paragraph?','Identify its main idea','Translate every letter','Skip the heading and all sentences','Count only the commas'],
['study','How can you check whether you can use a new phrase?','Use it in a new sentence','Look at its colour','Count its letters only','Hide the example forever'],
['study','What does spaced practice involve?','Reviewing at intervals','Studying only once','Removing all feedback','Repeating only easy answers'],
['study','When reviewing an error, what is most useful?','Explain the correct form','Memorise the option letter','Change the topic immediately','Delete the explanation'],
['study','Which is a productive language skill?','Speaking','Reading','Listening','Recognising a sound']
],
5:[
['greeting','How do you politely ask someone how they are?','How are you?','Where are you from?','What time is it?','How much is it?'],
['name','Which question asks for a name?','What is your name?','Where do you live?','How old are you?','What do you do?'],
['travel','Which phrase asks for directions?','How do I get to the station?','How much is the station?','When did the station close?','Who owns the station?'],
['restaurant','Which is a polite restaurant order?','Could I have the soup, please?','Where is the soup from?','How old is the soup?','What did the soup say?'],
['shopping','Which question asks about a price?','How much does it cost?','How often does it happen?','How long is the road?','How far is the shop?'],
['requests','Which request is polite?','Could you open the window, please?','You open window now?','Did the window open yesterday?','The window is blue.'],
['opinion','Which phrase expresses agreement?','I see your point.','I disagree completely.','I am not sure of that.','What do you mean by that?'],
['opinion','Which phrase expresses polite disagreement?','I see it differently.','You are absolutely right.','I agree with you.','That is exactly my view.'],
['dialogue','Choose the natural reply to “Nice to meet you.”','Nice to meet you too.','It costs ten pounds.','At half past six.','Turn left at the bank.'],
['travel','Which instruction gives a direction?','Turn left at the corner.','The corner is expensive.','I visited last year.','The road is long.']
],
6:[
['home','A house is a building. What does “home” often emphasise?','The place where you live and feel you belong','Only a building for sale','A public bus','A school subject'],
['jobs','Who treats patients in a hospital?','A doctor','A carpenter','A pilot','A baker'],
['jobs','What does a plumber usually repair?','Pipes and water systems','Aircraft engines only','Clothes','Books'],
['food','Which is a vegetable?','Carrot','Apple','Pear','Peach'],
['food','Which fruit has a peel and is usually yellow when ripe?','Banana','Grape','Strawberry','Cherry'],
['health','Which body part helps you breathe?','Lungs','Elbows','Knees','Fingers'],
['health','What does “headache” mean?','Pain in the head','A broken arm','A sore ankle','A skin colour'],
['numbers','What is the ordinal form of 12?','Twelfth','Twelfty','Twelve times','Twenty'],
['numbers','How do you say 3:30?','Half past three','Quarter to three','Half past two','Quarter past three'],
['numbers','Which is a frequency expression?','Twice a week','The third floor','Twenty students','At six o’clock'],
['dates','Which month comes after April?','May','March','June','February'],
['countries','A person from Italy is called what?','Italian','Italyan','Italyish','Italish'],
['colours','What colour do blue and yellow usually make when mixed as paint?','Green','Orange','Purple','Red'],
['home','What is a room used for cooking called?','Kitchen','Bedroom','Hallway','Balcony']
],
7:[
['sound','Which word begins with the /ʃ/ sound?','Ship','Sip','Tip','Zip'],
['sound','Which pair differs in the vowel /ɪ/ versus /iː/?','Ship and sheep','Book and look','Cat and hat','Sun and fun'],
['sound','Which word begins with the voiced /ð/ sound?','This','Thin','Think','Three'],
['sound','Which word has a silent initial letter?','Knife','Lamp','Door','Seat'],
['stress','In the noun “REcord”, which syllable is stressed?','The first','The second','Both equally','Neither'],
['stress','What does sentence stress often highlight?','Important information','Every letter equally','Only punctuation','Only the final vowel'],
['alphabet','Which letter is usually pronounced /dʒeɪ/?','J','G','Y','I'],
['sound','Which pair is a minimal pair?','Fan and van','Table and chair','Happy and joyful','Book and library']
],
8:[
['punctuation','Which sentence uses a capital letter correctly?','London is in England.','london is in England.','London Is In England.','london is in england.'],
['punctuation','Which mark normally ends a direct question?','Question mark','Comma','Apostrophe','Colon'],
['punctuation','Which sentence shows possession by one student?','The student’s book is new.','The students book is new.','The student,s book is new.','The student is book new.'],
['punctuation','Which mark can introduce a list after a complete clause?','Colon','Apostrophe','Question mark','Hyphen'],
['punctuation','Which sentence correctly separates items in a list?','We bought apples, pears and grapes.','We bought apples pears and grapes?','We bought, apples pears and grapes.','We bought apples pears, and grapes?'],
['punctuation','Which punctuation is used around directly quoted words?','Quotation marks','Parentheses only','Apostrophes only','Hyphens'],
['punctuation','Which mark can join closely related independent clauses?','Semicolon','Apostrophe','Question mark','Hyphen'],
['punctuation','Which word normally begins with a capital letter?','Monday','table','river','window']
],
9:[
['preposition','The meeting starts ___ Monday.','on','in','at','by'],
['preposition','We usually eat dinner ___ seven o’clock.','at','on','in','of'],
['preposition','She was born ___ 2008.','in','on','at','to'],
['preposition','The keys are ___ the drawer.','in','at','on','from'],
['preposition','The picture is hanging ___ the wall.','on','at','in','into'],
['preposition','Wait for me ___ the bus stop.','at','on','into','from'],
['preposition','The café is ___ the bank and the library.','between','during','through','until'],
['preposition','Please send the report ___ Friday at the latest.','by','during','since','from'],
['preposition','I have lived here ___ 2020.','since','for','during','until'],
['preposition','We talked ___ two hours.','for','since','at','on'],
['preposition','They walked ___ the bridge to reach the other side.','across','underneath','beside','behind'],
['preposition','This gift is ___ my sister.','for','since','during','between']
],
29:[
['task','Which response gives a clear reason for an opinion?','I prefer trains because they are comfortable.','Trains are.','Because the.','I prefer.'],
['task','What should a short reading summary include?','The main idea and key details','Every punctuation mark','Only the last word','An unrelated opinion'],
['task','How can you check a partner understood your question?','Ask them to explain it in their own words','Speak over their answer','Change the subject immediately','Repeat only the first letter'],
['task','Which sentence politely asks for clarification?','Could you explain that again?','You are wrong.','Stop talking.','Whatever.'],
['task','Which opening suits a formal email to an unknown recipient?','Dear Sir or Madam,','Hey buddy!','Yo!','Hi mate!'],
['task','In a group discussion, what helps build on an idea?','Refer to the idea and add a relevant example','Interrupt every speaker','Ignore all previous points','Read an unrelated list'],
['task','What is a useful first step when a word is unfamiliar in a passage?','Look at the surrounding sentences','Skip the whole passage','Guess from its length alone','Translate each letter'],
['task','Which sentence expresses a past experience correctly?','I visited my cousin yesterday.','I visit my cousin yesterday.','I am visit my cousin yesterday.','I visiting my cousin yesterday.'],
['task','Which sentence gives directions clearly?','Turn left at the second street.','Street second left at.','Left you street.','At second turn street.'],
['task','How should you prepare for a short presentation?','Organise the main points and practise aloud','Memorise unrelated numbers','Avoid checking the topic','Read without pausing'],
['task','Which response politely disagrees?','I see your point, but I have a different view.','Your idea is stupid.','Shut up.','I refuse to listen.'],
['task','What makes a useful vocabulary example?','A sentence showing the word in context','The word’s page number only','An unrelated list of letters','A random punctuation mark']
],
25:[
['formation','What does the prefix “un-” usually add to “happy”?','A negative meaning','A plural meaning','A past tense','A question'],
['formation','Which suffix often turns “happy” into a noun?','-ness','-ly','-ing','-ed'],
['formation','Which word is an adjective?','Careful','Carefully','Carefulness','Care'],
['phrasal','What does “look after” mean?','Take care of','Search for','Look behind','Wait for'],
['phrasal','What does “give up” mean in “She gave up smoking”?','Stop doing it','Start doing it','Continue doing it','Explain it'],
['phrasal','What does “turn down an offer” mean?','Reject it','Accept it','Write it down','Repeat it'],
['formation','Which word contains a suffix?','Helpful','Unhappy','Rewrite','Misread'],
['phrasal','Where can the pronoun go in “turn off the light”?','Turn it off','Turn off it','It turn off','Off turn it']
],
27:[
['writing','Which opening suits a formal email to an unknown recipient?','Dear Hiring Manager,','Hey buddy!','What’s up?','Hiya mate!'],
['writing','What should an email subject line communicate?','The main purpose','The sender’s entire biography','Every sentence of the email','Unrelated information'],
['writing','Which phrase politely requests a reply?','I would appreciate your response.','Reply right now.','You must answer me!','Why are you silent?'],
['writing','What belongs in a CV’s experience section?','Relevant roles and achievements','A fictional address','Unrelated passwords','A list of friends'],
['writing','Which sentence uses concise professional language?','I managed the project schedule.','I sort of did stuff with the project.','Like, the project was a thing.','Whatever, I did things.'],
['writing','What should you check before sending a CV?','Accuracy and contact details','Whether it contains a password','Whether all dates are invented','Whether the file has no name'],
['writing','Which transition introduces a contrast?','However','Therefore','For example','In addition'],
['writing','Which closing suits a formal email?','Kind regards,','See ya!','Bye-bye dude,','Later!']
],
28:[
['reading','What is an inference in reading?','A conclusion supported by clues','A word copied without context','The page number','A direct quotation only'],
['reading','What should you identify first in a summary?','The central idea','Every adjective','All punctuation marks','The longest word'],
['reading','What does a contrast marker such as “however” signal?','A change or contrast','A date','A definition of a noun','A direct command'],
['listening','What is a useful first listening goal?','Understand the main idea','Write every sound immediately','Ignore the context','Translate the title only'],
['listening','What can you do when you miss one word in a recording?','Use surrounding context','Stop listening permanently','Assume every word is unknown','Ignore the rest'],
['speaking','Which phrase helps clarify a point?','Could you explain what you mean?','That is the end of the world.','The table is wooden.','It costs five pounds.'],
['speaking','How can you make an argument clearer?','Give a relevant example','Repeat an unrelated word','Avoid stating your point','Change topic each sentence'],
['reading','What is skimming used for?','Getting the general idea quickly','Finding every spelling error','Pronouncing each word aloud','Translating a full page word by word'],
['listening','What does listening for specific information involve?','Finding a detail such as a date','Guessing without listening','Ignoring the question','Reading only the title'],
['speaking','Which phrase introduces a qualified opinion?','To some extent, I agree.','I have no opinion at all.','The train leaves at six.','The door is open.']
]
};
function rows(group){return (banks[group]||[]).map(([tag,q,right,...wrong])=>({tag,q:['mc',q,[right,...wrong],0,'Doğru yanıt: '+right]}));}
return {rows};
});