export const QUESTIONS = [
 ["Choose the correct sentence.",["She are happy.","She is happy.","She am happy.","She be happy."],1],
 ["What is the plural of child?",["children","childs","childes","childrens"],0],
 ["I ___ to school every day.",["goes","going","go","gone"],2],
 ["Which word means 'hızlı'?",["slow","heavy","quiet","fast"],3],
 ["They ___ playing football now.",["is","are","am","be"],1],
 ["Past form of go?",["goed","gone","went","going"],2],
 ["Choose the correct article: ___ apple.",["a","an","the an","some an"],1],
 ["Which is a colour?",["green","table","run","water"],0],
 ["There ___ two books on the desk.",["is","am","be","are"],3],
 ["Choose the opposite of early.",["soon","first","late","fast"],2],
 ["My sister ___ coffee.",["like","likes","liking","liked to"],1],
 ["Which sentence asks about the past?",["Where are you?","Where do you live?","Where did you go?","Where will you go?"],2],
 ["I have lived here ___ 2020.",["for","since","during","from"],1],
 ["If it rains, we ___ stay home.",["will","did","have","were"],0],
 ["Which word is a verb?",["beautiful","quickly","happiness","write"],3],
 ["The book ___ by Maya.",["wrote","writing","was written","is write"],2],
 ["Choose the correct comparative.",["more tall","taller","tallest than","tall than"],1],
 ["Which word means 'usually'?",["most of the time","never","yesterday","soon"],0],
 ["You ___ wear a seat belt in a car.",["might not","would","could","must"],3],
 ["She asked me ___ the door.",["close","closing","to close","closed"],2]
];
export const ROUNDS = 5;
export function chooseQuestions(random = Math.random) {
 const ids = QUESTIONS.map((_,i)=>i);
 for(let i=ids.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]];}
 return ids.slice(0,ROUNDS);
}
export function standings(answers) {
 const totals = new Map();
 for(const a of answers){const t=totals.get(a.uid)||{uid:a.uid,points:0,played:0};t.played++;if(a.correct)t.points+=10;totals.set(a.uid,t);}
 return [...totals.values()].sort((a,b)=>b.points-a.points||b.played-a.played||a.uid.localeCompare(b.uid));
}
export function classStandings(classes, students) {
 return classes.map(c=>{const members=students.filter(s=>s.classId===c.id&&s.approved&&s.role==='student');const points=members.reduce((n,s)=>n+s.points,0);return {...c,count:members.length,points,average:members.length?points/members.length:0};}).sort((a,b)=>b.average-a.average||b.points-a.points||a.name.localeCompare(b.name));
}

// Stable display order per match and round. Stored choices retain their original index.
export function displayOrder(code,round){
 let seed=2166136261;for(const c of String(code)+'_'+round){seed^=c.charCodeAt(0);seed=Math.imul(seed,16777619)>>>0;}
 const a=[0,1,2,3];for(let i=3;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;
}
