(function(root,factory){const a=factory();if(typeof module==='object'&&module.exports)module.exports=a;if(root)root.SPKADVQUESTIONS=a;})(typeof window!=='undefined'?window:null,function(){
'use strict';
const core=`The office ___ open since Monday.|has been|was|had being|is being
When I called, she ___ dinner.|was preparing|has prepared|will prepare|prepares
By next month, they ___ the bridge.|will have completed|had completed|complete yesterday|have completing
@The seat beside me is ___.|yours|your|you|yourself
The students introduced ___ to each other.|themselves|their|themself|theirs
The researcher spoke to Ali and ___.|me|I|mine|myself
@You ___ submit the form today; the deadline is tomorrow.|needn’t|mustn’t|can’t|shouldn’t have
She knows the route. She ___ have taken it before.|must|must to|can to|should to
Visitors ___ enter this area without permission.|mustn’t|needn’t|don’t have to|might
@The manager had the report ___ before noon.|printed|print|printing|to print
The bridge ___ in 1998.|was built|built it|was build|has building
I will get my laptop ___ tomorrow.|repaired|repair|to repair|repairing
@The team responded ___ to the question.|politely|polite|politeness|more polite
This is the ___ of the two routes.|shorter|shortest|most short|more shorter
The new system works as ___ as the old one.|efficiently|efficient|more efficient|efficiency
@The findings depend ___ the sample size.|on|at|for|to
The speaker apologised ___ the delay.|for|with|from|at
The students are interested ___ the outcome.|in|on|to|by
@The author, ___ lives in Berlin, will speak today.|who|that|which|where
This is the room ___ the interview took place.|where|whose|who|what
The book ___ I borrowed was useful.|that|who|where|what
@If I had more time, I ___ the appendix.|would read|will read|had read|would have read
I wish I ___ the answer now.|knew|know|will know|have known
If the alarm rings, we ___ the building.|will leave|would have left|had left|leaving
@The event was cancelled ___ the storm.|because of|because|although|whereas
The evidence was weak; ___, the claim was repeated.|nevertheless|because of|in order to|despite
The sample was small. ___, the team could identify a pattern.|However|Because|Due to|In order to
@We checked the figures ___ avoid an error.|to|despite|because of|unless
___ the late start, the team finished on time.|Despite|Although|Because|Unless
You cannot enter ___ you have a valid pass.|unless|despite|because of|in spite of
@She is responsible for ___ the data.|checking|check|to check|checked
They decided ___ a second survey.|to conduct|conducting|conduct|conducted
___ the results, the team wrote its summary.|Having reviewed|Have review|To reviewed|Having review
@He asked whether the office ___ open.|was|did|were it|does it
Do you know why the meeting ___ cancelled?|was|did|was it|does
The guide explained that the road ___ closed.|was|did|was it|does
@There are only ___ seats left.|a few|a little|much|little
The report contains too ___ detail.|much|many|several|few
The students have finished, ___?|haven’t they|have they|don’t they|aren’t they`;
const ydt=`The evidence was insufficient to ___ a firm conclusion.|draw|make up|take|put
The team had to ___ the experiment because the equipment failed.|repeat|repeated|repeating|repetition
The word “scarce” is closest in meaning to ___.|limited|abundant|obvious|temporary
@The data were collected in May, ___ the final report appeared in August.|while|because of|despite|in order
The team continued the trial ___ the weather was poor.|although|despite|in spite of|because of
The report will be ready ___ the review ends.|when|despite|during|because of
@“Could you explain the chart?” “___”|Certainly, the blue line shows the totals.|At the station.|For two years.|By next Monday.
“Why did you change the plan?” “___”|The original schedule was impractical.|At three o’clock.|In the blue folder.|For five minutes.
“Have you sent the report?” “___”|Yes, I sent it this morning.|Because it was long.|At the library.|Next to the printer.
@“Few people understood the warning.” Which is closest?|Not many people understood the warning.|Everyone understood the warning.|Nobody issued a warning.|Most people ignored the warning deliberately.
“The result is unlikely to change.” Which is closest?|A change in the result is not very likely.|The result must change.|The result has already changed.|The result cannot be measured.
“The committee postponed the vote.” Which is closest?|The committee moved the vote to a later time.|The committee cancelled all future votes.|The vote took place early.|The committee announced the result.
@The library added evening hours. ___ The change helped students who worked during the day.|More readers could now visit after work.|The library was built centuries ago.|Some books had blue covers.|The town was founded in 1820.
A survey identified a problem. ___ The team then proposed a solution.|The problem affected access to the service.|These solutions had already solved nothing.|The weather was mild that day.|No survey was ever conducted.
The first method was fast but inaccurate. ___|The second was slower but more reliable.|The second method was the name of a town.|The first method had no speed.|Accuracy means being early.
@The club moved online and attendance rose. What can be inferred?|Attendance rose after the move.|The move was certainly the only cause.|Attendance had always been zero.|The club will never meet in person again.
The report says some plants tolerate shade. Which is supported?|Not all plants necessarily tolerate shade.|Every plant requires shade.|No plant tolerates shade.|Shade causes every plant to grow faster.
The author calls the evidence preliminary. What does this suggest?|Further work may be needed.|The claim is permanently proven.|The research was never started.|The results are certainly false.`;
const yds=`The report aims to ___ light on the issue.|shed|throw up|give out|put
The change may ___ a reduction in costs.|lead to|lead for|lead at|lead on
Researchers must ___ the limitations of the method.|acknowledge|announce to|appoint|achieve
@The evidence was incomplete. ___, the authors noted its value.|Nevertheless|Because of|In order to|Unless
The review began ___ the data were available.|after|despite|in spite of|because of
The researchers repeated the procedure ___ verify the finding.|to|although|despite|unless
@The policy could reduce emissions.|Politika salımları azaltabilir.|Politika salımları kesinlikle artırdı.|Politika salımları azaltmak zorundadır.|Salımlar politikayı azalttı.
The data were collected over a decade.|Veriler on yıllık bir süre boyunca toplandı.|Veriler on yıl önce silindi.|Veriler bir günde toplandı.|On yıl verileri topladı.
Although the sample was small, the pattern was clear.|Örneklem küçük olsa da örüntü açıktı.|Örneklem büyük olduğu için örüntü belirsizdi.|Örüntü küçük bir örneklem seçti.|Örneklem ile örüntü ilgisizdi.
@Öneri henüz değerlendirilmedi.|The proposal has not yet been evaluated.|The proposal evaluated the team.|The proposal will never be made.|The team has already evaluated every proposal.
Sonuçlar önceki çalışmayla karşılaştırılmalıdır.|The results should be compared with the earlier study.|The results compared the earlier study yesterday.|The earlier study must have ended.|The results are comparing the study.
Toplantı ertelenmiş olabilir.|The meeting may have been postponed.|The meeting must take place now.|The meeting was definitely cancelled.|The meeting has never been planned.
@The study found an association but did not establish causation. What follows?|A causal link remains unproven.|One factor definitely caused the other.|No association was found.|The study proved every explanation.
Most respondents preferred online access. Which is accurate?|A majority preferred online access.|Every respondent preferred it.|Nobody preferred it.|The survey included no respondents.
The authors call the result tentative. What does this imply?|The conclusion is provisional.|The conclusion is beyond doubt.|The study was never conducted.|The result is a legal requirement.
@The grant was small; ___, the project continued.|however|because of|in order to|due to
The team delayed the launch because ___.|the tests were incomplete|of the tests were incomplete|the tests incomplete being|despite the tests were incomplete
The method was costly. ___ its accuracy, the team adopted it.|Despite|Although|Because|Unless`;
const parse=s=>s.split('@').map(part=>part.trim().split('\n').map(l=>l.split('|')));
return {core:parse(core),ydt:parse(ydt),yds:parse(yds)};
});
