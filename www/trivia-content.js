(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.SPKTRIVIABANK=api;})(typeof window!=='undefined'?window:null,function(){
 'use strict';
 const special=[
  ['Video games','Videogiochi'],['Films','Cinema'],['TV series','Serie TV'],['Sports','Sport'],
  ['Football','Calcio'],['Literature','Letteratura'],['Teen trivia','Trivia per ragazzi'],
  ['Animation & anime','Animazione e anime'],['Fashion','Moda']
 ];
 const countries=`AD Andorra la Vella
AE Abu Dhabi
AF Kabul
AL Tirana
AM Yerevan
AO Luanda
AR Buenos Aires
AT Vienna
AU Canberra
AZ Baku
BA Sarajevo
BD Dhaka
BE Brussels
BG Sofia
BH Manama
BN Bandar Seri Begawan
BR Brasília
BT Thimphu
BW Gaborone
BY Minsk
CA Ottawa
CH Bern
CL Santiago
CN Beijing
CO Bogotá
CR San José
CU Havana
CY Nicosia
CZ Prague
DE Berlin
DK Copenhagen
DO Santo Domingo
DZ Algiers
EC Quito
EE Tallinn
EG Cairo
ES Madrid
ET Addis Ababa
FI Helsinki
FJ Suva
FR Paris
GB London
GE Tbilisi
GH Accra
GR Athens
GT Guatemala City
HN Tegucigalpa
HR Zagreb
HU Budapest
IE Dublin
IN New Delhi
IQ Baghdad
IR Tehran
IS Reykjavík
IT Rome
JM Kingston
JO Amman
JP Tokyo
KE Nairobi
KG Bishkek
KH Phnom Penh
KR Seoul
KW Kuwait City
KZ Astana
LA Vientiane
LB Beirut
LT Vilnius
LU Luxembourg
LV Riga
MA Rabat
MD Chișinău
ME Podgorica
MG Antananarivo
MK Skopje
MM Naypyidaw
MN Ulaanbaatar
MR Nouakchott
MT Valletta
MX Mexico City
MY Kuala Lumpur
NG Abuja
NI Managua
NO Oslo
NP Kathmandu
NZ Wellington
OM Muscat
PA Panama City
PE Lima
PH Manila
PK Islamabad
PL Warsaw
PT Lisbon
PY Asunción
QA Doha
RO Bucharest
RS Belgrade
RU Moscow
SA Riyadh
SE Stockholm
SG Singapore
SI Ljubljana
SK Bratislava
SN Dakar
TH Bangkok
TN Tunis
TR Ankara
UA Kyiv
US Washington, D.C.
UY Montevideo
UZ Tashkent
VE Caracas
VN Hanoi
`;
 // Countries with multiple capitals or disputed capital status are omitted.
 const elements=`H Hydrogen Idrogeno
He Helium Elio
Li Lithium Litio
Be Beryllium Berillio
B Boron Boro
C Carbon Carbonio
N Nitrogen Azoto
O Oxygen Ossigeno
F Fluorine Fluoro
Ne Neon Neon
Na Sodium Sodio
Mg Magnesium Magnesio
Al Aluminium Alluminio
Si Silicon Silicio
P Phosphorus Fosforo
S Sulfur Zolfo
Cl Chlorine Cloro
Ar Argon Argon
K Potassium Potassio
Ca Calcium Calcio
Sc Scandium Scandio
Ti Titanium Titanio
V Vanadium Vanadio
Cr Chromium Cromo
Mn Manganese Manganese
Fe Iron Ferro
Co Cobalt Cobalto
Ni Nickel Nichel
Cu Copper Rame
Zn Zinc Zinco
Ga Gallium Gallio
Ge Germanium Germanio
As Arsenic Arsenico
Se Selenium Selenio
Br Bromine Bromo
Kr Krypton Kripton
Rb Rubidium Rubidio
Sr Strontium Stronzio
Y Yttrium Ittrio
Zr Zirconium Zirconio
Nb Niobium Niobio
Mo Molybdenum Molibdeno
Ru Ruthenium Rutenio
Rh Rhodium Rodio
Pd Palladium Palladio
Ag Silver Argento
Cd Cadmium Cadmio
In Indium Indio
Sn Tin Stagno
Sb Antimony Antimonio
Te Tellurium Tellurio
I Iodine Iodio
Xe Xenon Xeno
Cs Caesium Cesio
Ba Barium Bario
W Tungsten Tungsteno
Pt Platinum Platino
Au Gold Oro
Hg Mercury Mercurio
Pb Lead Piombo
U Uranium Uranio`;
 function shuffle(a,random){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
 const norm=s=>String(s).toLowerCase().replace(/\s+/g,' ').trim();
 function create(original,source,lang,open={},extra={}){
  const it=lang==='it',names=special.map(x=>x[it?1:0]),random=(()=>{let x=918273;return()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296;};})();
  const groups=[{id:'common',title:it?'Trivia generale':'Common Trivia',rows:[]}].concat(names.map((name,i)=>({id:['games','films','series','sports','football','literature','teen','anime','fashion'][i],title:name,rows:[]})));
  const specialIndex=new Map(names.map((n,i)=>[n,i+1]));
  const seen=new Set(),all=[];
  function add(group,row){
   const key=group.id+'|'+norm(row[2]);if(!row[2]||seen.has(key))return false;seen.add(key);group.rows.push(row);return true;
  }
  for(const row of original)add(groups[specialIndex.get(row[0])||0],row);
  function make(cat,q,a,answers){
   const wrong=shuffle([...new Set(answers.filter(v=>norm(v)!==norm(a)))],random).slice(0,3);
   return wrong.length===3?[cat,'B1',q,a,wrong,it?'Spiega la risposta al tuo compagno.':'Explain your answer to a partner.']:null;
  }
  for(const [key,rows] of Object.entries(source)){
   const name=special.find(x=>x[0]===key)?.[it?1:0], index=specialIndex.get(name);
   if(!index)continue;
   const answers=rows.map(r=>r[it?3:2]);
   for(const r of rows){const q=make(name,r[it?1:0],r[it?3:2],answers);if(q)add(groups[index],q);}
  }
  const pools=new Map(),push=(cat,q)=>{if(!q)return;if(!pools.has(cat))pools.set(cat,[]);pools.get(cat).push(q);};
  for(const [key,rows] of Object.entries(source)){
   if(special.some(x=>x[0]===key))continue;
   const answers=rows.map(r=>r[it?3:2]);
   for(const r of rows)push(key,make(groups[0].title,r[it?1:0],r[it?3:2],answers));
  }
  let display;try{display=new Intl.DisplayNames([it?'it':'en'],{type:'region'});}catch{}
  const capIt={'Rome':'Roma','London':'Londra','Paris':'Parigi','Vienna':'Vienna','Athens':'Atene','Brussels':'Bruxelles','Copenhagen':'Copenaghen','Prague':'Praga','Cairo':'Il Cairo','Beijing':'Pechino','Tokyo':'Tokyo','Moscow':'Mosca','Lisbon':'Lisbona','Warsaw':'Varsavia','Bucharest':'Bucarest','Belgrade':'Belgrado','Algiers':'Algeri','Mexico City':'Città del Messico','Havana':'L’Avana','Tehran':'Teheran','Washington, D.C.':'Washington','Hanoi':'Hanoi','Helsinki':'Helsinki'};
  const caps=countries.trim().split('\n').filter(Boolean).map(line=>{const [code,...rest]=line.split(' '),cap=rest.join(' ');return {country:display?display.of(code):code,cap:it?(capIt[cap]||cap):cap};});
  for(const r of caps)push('capitals',make(groups[0].title,it?'Qual è la capitale dello Stato «'+r.country+'»?':'What is the capital of '+r.country+'?',r.cap,caps.map(x=>x.cap)));
  const els=elements.split('\n').map(l=>{const [symbol,en,ita]=l.split(' ');return {symbol,name:it?ita:en};});
  for(const e of els){
   push('elements',make(groups[0].title,it?'Qual è il simbolo chimico di «'+e.name+'»?':'What is the chemical symbol for '+e.name+'?',e.symbol,els.map(x=>x.symbol)));
   push('elements',make(groups[0].title,it?'Quale elemento ha il simbolo '+e.symbol+'?':'Which element has the symbol '+e.symbol+'?',e.name,els.map(x=>x.name)));
  }
  for(let a=2;a<=20;a++)for(let b=2;b<=12;b++){
   if(b>a)continue;const answer=String(a*b),wrong=[String(a*b+a),String(a*b+b),String(a*b+1),String(a*b-1)].filter(x=>x!==answer);
   push('math',make(groups[0].title,it?'Quanto fa '+a+' × '+b+'?':'What is '+a+' × '+b+'?',answer,wrong));
  }
  // Round-robin selection keeps the common set mixed across subjects.
  const lists=[...pools.values()].map(p=>shuffle(p,random));let added=0;
  while(added<400&&lists.some(p=>p.length)){
   for(const p of lists){if(!p.length||added>=400)continue;if(add(groups[0],p.pop()))added++;}
  }
  // Open Trivia DB material is available in English. Keep the original wording and attribution.
  if(!it){
   const ids={'Video games':'games','Films':'films','TV series':'series','Sports':'sports','Literature':'literature','Animation & anime':'anime'};
   const addOpen=(id,entry)=>{
    const g=groups.find(x=>x.id===id);if(!g||g.rows.length>=400)return;
    const [q,a,wrong]=entry;if(!q||!a||!Array.isArray(wrong)||new Set([a,...wrong]).size!==4)return;
    add(g,[g.title,'B1',q,a,wrong,'Explain your answer to a partner.',entry[3]||'Open Trivia DB']);
   };
   const moreIds={...ids,'Football':'football','Teen trivia':'teen'};
   for(const [name,entries] of Object.entries(extra))for(const e of entries)addOpen(moreIds[name],e);
   for(const [name,entries] of Object.entries(open))for(const e of entries)addOpen(ids[name],e);
   const football=/\b(football|soccer|fifa|uefa|premier league|world cup|champions league|la liga|serie a|bundesliga)\b/i;
   for(const e of open['Sports']||[])if(football.test(e[0])&&!/american football|super bowl|nfl|quarterback/i.test(e[0]))addOpen('football',e);
   if(typeof SPKFOOTBALL!=='undefined')for(const e of SPKFOOTBALL.create())addOpen('football',e);
   const youth=shuffle([...(open['Video games']||[]),...(open['Films']||[]),...(open['TV series']||[]),...(open['Animation & anime']||[])],random);
   for(const e of youth)addOpen('teen',e);
  }
  // Retain the original questions and complete their shorter answer lists.
  const fallback=['North','South','East','West','Monday','Tuesday','Wednesday','Thursday'];
  for(const g of groups){
   const answers=g.rows.map(r=>r[3]);
   g.rows=g.rows.map(r=>{
    const wrong=[];for(const a of [...(r[4]||[]),...answers,...fallback]){
     if(norm(a)!==norm(r[3])&&!wrong.some(x=>norm(x)===norm(a)))wrong.push(a);
     if(wrong.length===3)break;
    }
    return [r[0],r[1],r[2],r[3],wrong,r[5],r[6]];
   });
  }
  const rows=[];for(const g of groups){g.indexes=[];for(const r of g.rows){g.indexes.push(rows.length);rows.push(r);}delete g.rows;}
  return {groups,rows,added};
 }
 return {create};
});
