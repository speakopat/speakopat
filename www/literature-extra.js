(function(r,f){const x=f();if(typeof module==='object'&&module.exports)module.exports=x;if(r&&r.SPKLIB)for(const [k,v] of Object.entries(x))r.SPKLIB.lit[k].push(...v);})(typeof window!=='undefined'?window:null,function(){
const rows={
'Türk Edebiyatı':[
'İslamiyet öncesi sözlü gelenek|Koşuk ve sagular sözlü kültürün farklı işlevlerini gösterir.|Sagu ölümün ardından duyulan acıyı dile getirir.',
'Mesnevi|Her beyitte kendi içinde uyaklanan uzun anlatı biçimidir.|Fuzûlî’nin Leylâ vü Mecnun mesnevisi.',
'Şiir-i Hikmet|Düşünce ve ahlakı şiirsel dille işleyen yönelim için kullanılır.|Bir öğüdün nasıl imgeye dönüştüğünü inceleyin.',
'Millî Edebiyat|Sade dil ve ulusal kültür tartışmaları dönemin belirgin yönleridir.|Ömer Seyfettin’in hikâyelerinde anlatıcıya bakın.',
'Garip|Orhan Veli, Melih Cevdet ve Oktay Rifat gündelik dili şiire taşıdı.|Sıradan bir nesnenin şiirsel işlevini düşünün.',
'İkinci Yeni|İmge yoğunluğu ve alışılmadık dil bağlantılarıyla tanınır.|Cemal Süreya ve Turgut Uyar’da imgeyi karşılaştırın.'
],
'İngiliz Edebiyatı':[
'Middle English|Medieval writers used regional forms of English alongside Latin and French.|Chaucer’s pilgrims tell stories in different voices.',
'Metaphysical poetry|Writers combine argument with surprising comparisons.|Donne compares separated lovers to a compass.',
'Augustan satire|Neoclassical writers use formal control to expose social folly.|Pope’s mock-heroic method elevates a small conflict.',
'Victorian fiction|Serial publication helped shape long narratives and recurring suspense.|Dickens connects individual lives with institutions.',
'Postwar writing|War and social change influenced experiments with identity and form.|Beckett makes waiting the central action.',
'Postcolonial writing|Texts examine language, empire and contested histories.|Achebe’s fiction challenges colonial representations.'
],
'Karşılaştırmalı Destanlar':[
'Manas / Dede Korkut|Oral performance can adapt episodes to different audiences.|Compare recurring formulas and the role of the storyteller.',
'Gilgamesh / Beowulf|Both heroes confront mortality and seek lasting recognition.|Compare the meaning of fame after death.',
'Oğuz Kağan / Aeneid|Founding narratives connect individual journeys to collective origins.|Ask how divine signs authorize the journey.',
'Odyssey / Dede Korkut|Home, kinship and recognition can structure heroic stories.|Compare the tests a returning hero faces.'
],
'Mitler':[
'Icarus|The flight and fall can invite readings about limits and invention.|A modern poem may shift sympathy toward the maker.',
'Narcissus|The reflection connects desire with an inaccessible image.|A mirror scene may echo the myth without naming it.',
'Odysseus and the Sirens|The episode explores temptation and deliberate restraint.|Notice how the crew and hero experience sound differently.',
'Arachne|The weaving contest links artistic skill with authority.|Compare the tapestry’s subject with the punishment.',
'Eurydice|The return from the underworld turns on a fragile condition.|Ask how a retelling gives Eurydice a voice.',
'The phoenix|Versions of the bird connect death and renewal.|Check which version a particular text invokes.'
],
'Romanlar':[
'Frankenstein|Nested narratives complicate the reader’s trust in each speaker.|Compare Victor’s account with the creature’s testimony.',
'Jane Eyre|First-person narration follows Jane’s development and independence.|Examine the older narrator’s distance from childhood.',
'Middlemarch|Interwoven plots connect private choices with a provincial community.|Compare Dorothea and Lydgate’s ambitions.',
'Mrs Dalloway|A single day contains shifting memories and viewpoints.|Trace the recurring sound of clocks.',
'Kuyucaklı Yusuf|A young man confronts social hierarchies and injustice.|Observe the contrast between town and outsider.',
'Anayurt Oteli|Narrative form follows a hotel clerk’s isolated routine.|Consider how repetition produces tension.'
],
'Şiirler':[
'Haiku|A short Japanese form often juxtaposes images and a seasonal reference.|English adaptations need not follow a strict syllable count.',
'Blank verse|Unrhymed iambic pentameter is important in English drama.|Listen for variations in the rhythm of Shakespeare’s lines.',
'Limerick|A comic five-line form usually follows an AABBA rhyme pattern.|Notice how the final line delivers the joke.',
'Rubai|A Persian-derived four-line form is used in Turkish classical poetry.|Compare its compressed argument with a sonnet.',
'Enjambment|A sentence continues across a line break without a full stop.|Notice how the break delays an important word.',
'Imagery|Sensory language helps readers imagine an experience.|Identify the sounds and textures in a winter poem.'
],
'Sembolizm ve Numeroloji':[
'Bird|A bird can suggest freedom, prophecy or vulnerability.|Identify its species and setting before interpreting it.',
'Forest|A forest may mark refuge, danger or a space outside society.|Compare a forest journey with a city scene.',
'Door|A threshold can mark a transition or exclusion.|Ask who can cross it and who cannot.',
'Three|Repeated groups of three can organize an oral tale.|A sequence of three tests builds expectation.',
'Twelve|Twelve can evoke calendrical or cultural cycles.|Check whether a text explicitly invokes months or signs.',
'Number interpretation|Numerology studies symbolic associations attributed to numbers.|A repeated number alone does not establish authorial intent.'
],
'Edebiyat Terimleri':[
'Metaphor|A figure that presents one thing in terms of another.|“Time is a river” suggests continuous movement.',
'Metonymy|A related term stands for something larger or associated.|“The crown” can mean royal authority.',
'Synecdoche|A part stands for a whole or the reverse.|“All hands” can refer to workers.',
'Focalization|The perspective through which information is filtered.|A third-person scene can restrict knowledge to one character.',
'Intertextuality|A text gains meaning through relations with other texts.|A novel may allude to an older myth.',
'Unreliable narrator|A narrator whose account invites doubt.|Compare contradictions with details supplied by other characters.',
'Hamartia|An error or misjudgment associated with tragic action.|Avoid assuming it always means a fixed personality flaw.',
'Defamiliarization|A technique that makes familiar things appear unfamiliar.|An unusual description can renew attention.'
],
'Türk Tiyatro Tarihi':[
'Karagöz|Tasvirlerin ışıkla perdeye yansıtıldığı gölge oyunudur.|Hacivat ve Karagöz’ün konuşmaları dil oyunları içerir.',
'Meddah|Tek anlatıcı ses ve hareketlerle farklı kişileri canlandırır.|Anlatıcı doğrudan seyirciye seslenebilir.',
'Ortaoyunu|Pişekâr ve Kavuklu gibi tiplerle açık alanda oynanır.|Yanlış anlamalar komik durum yaratır.',
'Darülbedayi|1914’te kurulan kurum modern Türk tiyatrosunun gelişiminde rol oynadı.|Oyunculuk eğitimi ve repertuvar çalışmalarını inceleyin.',
'Köy seyirlik oyunları|Yerel ritüel ve eğlencelerle ilişkili gösteriler içerir.|Bölgesel farklılıkları göz önünde bulundurun.'
],
'English Drama History':[
'Everyman|A late medieval morality play dramatizes a reckoning with death.|Personified figures embody qualities and choices.',
'University Wits|Late Elizabethan writers developed ambitious public drama.|Marlowe’s Doctor Faustus explores knowledge and limits.',
'Jacobean tragedy|Early seventeenth-century tragedies often examine corruption and revenge.|The Duchess of Malfi links private desire with political power.',
'Comedy of manners|Social performance and witty dialogue expose fashionable hypocrisy.|Congreve’s The Way of the World uses verbal intrigue.',
'Theatre of the Absurd|An umbrella term for plays that question conventional plot and speech.|Waiting for Godot makes repetition central.',
'In-yer-face theatre|A term associated with confrontational British drama of the 1990s.|Sarah Kane’s work challenges audiences through intense staging.'
],
'Comparative Drama':[
'Stage space|Compare the flexible Elizabethan platform with the open playing area of ortaoyunu.|How does a performer establish a fictional location?',
'Voice|Compare meddah narration with a dramatic soliloquy.|Who is addressed, and what does the audience learn?',
'Comic types|Stock figures can expose social tensions in different traditions.|Compare Kavuklu’s misunderstandings with a comedy of manners.',
'Tragic action|A comparison should account for each work’s historical setting.|Compare a Shakespearean tragedy with a modern Turkish play.',
'Adaptation|A new staging changes a story through language, setting and performance.|What happens when an inherited plot moves to a new city?'
]};
return Object.fromEntries(Object.entries(rows).map(([k,a])=>[k,a.map(s=>s.split('|'))]));
});