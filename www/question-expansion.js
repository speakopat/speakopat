(function(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.SPKEXP = api;
})(typeof window !== 'undefined' ? window : null, function() {
  'use strict';
  const norm = s => String(s || '').toLocaleLowerCase().replace(/\s+/g, ' ').trim();
  function rng(seed) {
    let x = 2166136261;
    for (const c of String(seed)) { x ^= c.codePointAt(0); x = Math.imul(x, 16777619); }
    return function() { x = (Math.imul(x, 1664525) + 1013904223) >>> 0; return x / 4294967296; };
  }
  function shuffle(a, random) {
    const b = a.slice();
    for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
    return b;
  }
  const tasks = [
    ['Give one example.', 'Fai un esempio.'],
    ['Explain your answer in two sentences.', 'Spiega la risposta in due frasi.'],
    ['Ask your partner the same question and compare answers.', 'Chiedilo al compagno e confrontate le risposte.'],
    ['Describe a time when this happened.', 'Descrivi un momento in cui è successo.'],
    ['Say what you would recommend and why.', 'Di che cosa consiglieresti e perché.'],
    ['Give a reason for your answer.', 'Spiega il motivo della risposta.'],
    ['Describe the opposite situation.', 'Descrivi la situazione opposta.'],
    ['What might change in the future?', 'Che cosa potrebbe cambiare in futuro?'],
    ['Give an example from your community.', 'Fai un esempio dalla tua comunità.'],
    ['Describe the advantages and disadvantages.', 'Descrivi i vantaggi e gli svantaggi.'],
    ['What would you tell a younger student?', 'Che cosa diresti a uno studente più giovane?'],
    ['Compare your answer with an alternative.', 'Confronta la risposta con un’alternativa.'],
    ['Tell a short story connected to your answer.', 'Racconta una breve storia collegata alla risposta.'],
    ['What is the most important detail?', 'Qual è il dettaglio più importante?'],
    ['Describe a possible misunderstanding.', 'Descrivi un possibile malinteso.'],
    ['Explain how your answer might differ in another country.', 'Spiega come cambierebbe la risposta in un altro paese.'],
    ['Give a practical suggestion.', 'Dai un suggerimento pratico.'],
    ['What question would you ask an expert?', 'Quale domanda faresti a un esperto?'],
    ['Describe a challenge and a way to solve it.', 'Descrivi una difficoltà e una possibile soluzione.'],
    ['Summarize your view in one sentence.', 'Riassumi la tua opinione in una frase.']
  ];
  const contexts = [
    ['In a partner interview', 'In un’intervista a coppie'], ['During a class discussion', 'Durante una discussione in classe'],
    ['In a short podcast', 'In un breve podcast'], ['At a student club meeting', 'A un incontro del club studentesco'],
    ['In a conversation with a new classmate', 'In una conversazione con un nuovo compagno'],
    ['For a class presentation', 'Per una presentazione in classe'], ['In a friendly debate', 'In un dibattito amichevole'],
    ['In a conversation with a visitor', 'In una conversazione con un visitatore'],
    ['For a school radio segment', 'Per una trasmissione della radio scolastica'],
    ['In a small group discussion', 'In una discussione di gruppo'], ['In a speaking exam', 'In una prova orale'],
    ['In a classroom role-play', 'In un gioco di ruolo in classe'], ['For a student magazine interview', 'Per un’intervista al giornale scolastico'],
    ['In a conversation after class', 'In una conversazione dopo le lezioni'],
    ['At a language exchange', 'A uno scambio linguistico'], ['In a two-minute talk', 'In un intervento di due minuti'],
    ['In a conversation with a teacher', 'In una conversazione con un insegnante'],
    ['For a group project', 'Per un progetto di gruppo'], ['In a question and answer session', 'In una sessione di domande e risposte'],
    ['At a classroom speaking contest', 'A una gara di conversazione in classe']
  ];
  function prompts(seeds, lang, seedKey) {
    if (!seeds.length) return [];
    const it = lang === 'it' ? 1 : 0, random = rng(seedKey), out = [], seen = new Set(seeds.map(norm));
    const order = shuffle(Array.from({length: 400}, (_, i) => i), random);
    for (const n of order) {
      const base = seeds[Math.floor(n / 20) % seeds.length];
      const q = contexts[Math.floor(n / 20)][it] + (it ? ', rispondi. ' : ', answer this. ') + base + ' ' + tasks[n % 20][it];
      if (!seen.has(norm(q))) { seen.add(norm(q)); out.push(q); }
    }
    return out;
  }
  const speakingCache = new Map();
  /* İngilizce sorular elle yazılmış bankadan gelir (speaking-bank.js); sarmalama yalnızca İtalyanca içerikte kullanılır. */
  function speakingFor(items, lang) {
    if (lang !== 'it') return [];
    items=items.filter(x=>x.lv!=='Pre-A1');
    if (!items.length) return [];
    const key = lang + ':' + items[0].u + ':' + items[0].t;
    if (speakingCache.has(key)) return speakingCache.get(key);
    const it = lang === 'it' ? 1 : 0, random = rng(key), result = [];
    for (const n of shuffle(Array.from({length:400}, (_,i)=>i),random)) {
      const base = items[Math.floor(n/20) % items.length];
      const q = contexts[Math.floor(n/20)][it] + (it ? ', rispondi. ' : ', answer this. ') + base.q + ' ' + tasks[n%20][it];
      result.push({u:base.u,t:base.t,q,b:base.q,lv:base.lv,src:'practice'});
    }
    if (speakingCache.size >= 24) speakingCache.delete(speakingCache.keys().next().value);
    speakingCache.set(key, result);
    return result;
  }
  function similar(item, lang, used, count) {
    const it = lang === 'it' ? 1 : 0, seen = used || new Set(), out = [];
    const candidates = prompts([item.q], lang, item.u + ':' + item.t + ':' + item.q);
    for (const q of candidates) if (!seen.has(norm(q))) { seen.add(norm(q)); out.push(q); if (out.length === (count || 5)) break; }
    return out;
  }
  function funType(q) {
    return /^(Would you rather|Preferiresti|Preferisci)/i.test(q) ? 'wyr' :
      /^(If |What would|You find|You can|You are stuck|You are a cat|Your |Se |Cosa faresti|Che cosa faresti|Che cosa succederebbe)/i.test(q) ? 'whatif' :
      /^(Argue|Convince|Persuade|Sell|Defend|Pitch|Explain|Deliver|Debate|Make a speech|Write and perform|Design|Plan|Role-play|Gioco di ruolo)/i.test(q) ? 'chal' : 'silly';
  }
  function expandOther(data, lang) {
    const f = data.fun || {}, it = lang === 'it';
    const originalFun = (f.funny || []).slice(), groups = new Map();
    for (const row of originalFun) { const k = funType(row[1]); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(row); }
    for (const [k, rows] of groups) {
      const texts = prompts(rows.map(x => x[1]), lang, 'fun:' + k);
      texts.forEach((q, i) => {
        const base = rows.find(x => q.includes(x[1])) || rows[i % rows.length];
        f.funny.push([base[0], base[1] + ' ' + tasks[i % 20][it ? 1 : 0] + ' (' + contexts[Math.floor(i / 20)][it ? 1 : 0] + ')', base[1]]);
      });
    }
    const facts = (f.facts || []).slice();
    if (facts.length >= 4) {
      const random = rng('facts:' + lang), pairs = [];
      for (let i=0; i<facts.length; i++) for (let j=0; j<facts.length; j++) if (i!==j) pairs.push([i,j]);
      let added=0;
      for (const [i,j] of shuffle(pairs,random)) {
        const a=facts[i], b=facts[j];
        if (!a[3] || !b[3] || !a[3].length || !b[3].length) continue;
        const right=a[2]+' / '+b[2];
        const wrong=[a[3][0]+' / '+b[2],a[2]+' / '+b[3][0],a[3][0]+' / '+b[3][0]];
        if(new Set([right,...wrong].map(norm)).size!==4) continue;
        f.facts.push([a[0]+' '+b[0],(it?'Quali risposte sono corrette?':'Which answers are correct?')+'\n'+a[1]+'\n'+b[1],right,wrong]);
        if(++added===400) break;
      }
    }
    const writing = data.writing || [], types = new Map();
    for (const w of writing) { if (!types.has(w.ty)) types.set(w.ty, []); types.get(w.ty).push(w); }
    for (const [ty, rows] of types) {
      const texts = prompts(rows.map(x => x.p), lang, 'writing:' + ty);
      texts.forEach((p, i) => { const base = rows.find(x=>p.includes(x.p)); writing.push(Object.assign({}, base || rows[i % rows.length], base ? {p, b: base.p} : {p})); });
    }
  }

  const categoryNames = {
    Geography: ['Geography','Geografia'], Science: ['Science','Scienza'], History: ['History','Storia'],
    Sports: ['Sports','Sport'], Arts: ['Arts','Arte'], Technology: ['Technology','Tecnologia'],
    Food: ['Food','Cibo'], Animals: ['Animals','Animali'], Space: ['Space','Spazio'], Language: ['Language','Lingua'],
    Music: ['Music','Musica'], Turkey: ['Turkey','Turchia'], General: ['General','Generale'],
    'Video games': ['Video games','Videogiochi'], Films: ['Films','Cinema'], 'TV series': ['TV series','Serie TV'],
    'Animation & anime': ['Animation & anime','Animazione e anime'], Football: ['Football','Calcio'],
    Literature: ['Literature','Letteratura'], 'People & languages': ['People & languages','Persone e lingue'], Words: ['Words','Parole'], Jobs: ['Jobs','Professioni'], Body: ['Body','Corpo'], Colours: ['Colours','Colori'], Numbers: ['Numbers','Numeri'], 'Teen trivia': ['Teen trivia','Trivia per ragazzi'], Fashion: ['Fashion','Moda']
  };
  function expandTrivia(data, lang, facts) {
    const f = data.fun;
    if (!f) return;
    const original = (f.trivia || []).slice(), it = lang === 'it' ? 1 : 0;
    f.trivia = f.trivia || [];
    for (const [key, names] of Object.entries(categoryNames)) {
      const cat = names[it], existing = original.filter(x => x[0] === cat);
      const rows = (facts[key] || []).map(r => ({q:r[it], a:r[2 + it], lv:'B1'}));
      const seeds = [];
      const qs = new Set();
      for (const x of existing) {
        if (!qs.has(norm(x[2]))) { qs.add(norm(x[2])); seeds.push({q:x[2], a:x[3], lv:x[1], wrong:x[4]}); }
      }
      for (const row of rows) if (!qs.has(norm(row.q))) { qs.add(norm(row.q)); seeds.push(row); }
      if (seeds.length < 9) continue;
      const random = rng('trivia:' + lang + ':' + key), used = new Set();
      let added = 0;
      for (let attempt=0; attempt<30000 && added<400; attempt++) {
        const indexes=[], answers=new Set(), size=random()<0.15?2:3;
        for (let k=0; k<30 && indexes.length<size; k++) {
          const i=Math.floor(random()*seeds.length), answer=norm(seeds[i].a);
          if (!answers.has(answer)) { indexes.push(i); answers.add(answer); }
        }
        if (indexes.length!==size) continue;
        const group = indexes.map(i => seeds[i]);
        const q = (it ? 'Quale serie di risposte corrisponde alle domande?' : 'Which set of answers matches these questions?') +
          '\n' + group.map((x,i) => String.fromCharCode(65+i) + '. ' + x.q).join('\n');
        if (used.has(norm(q))) continue;
        const right = group.map(x => x.a), opts = [right.join(' / ')];
        for (let p = 0; p < group.length; p++) {
          const x = group[p];
          const wrong = shuffle((x.wrong || []).concat(seeds.map(y => y.a)), random).find(a => norm(a) !== norm(x.a));
          if (!wrong) continue;
          const alt = right.slice(); alt[p] = wrong; opts.push(alt.join(' / '));
        }
        if (opts.length < 4 || new Set(opts.map(norm)).size < 4) continue;
        const shuffled = shuffle(opts, random), answer = shuffled.indexOf(opts[0]);
        const lv = group.reduce((a,x) => ['Pre-A1','A1','A2','B1','B2','C1','C2'].indexOf(x.lv) > ['Pre-A1','A1','A2','B1','B2','C1','C2'].indexOf(a) ? x.lv : a, 'Pre-A1');
        f.trivia.push([cat, lv, q, opts[0], shuffled.filter((_,i) => i !== answer), it ? 'Spiega le risposte al tuo compagno.' : 'Explain your answers to your partner.']);
        used.add(norm(q));
        added++;
      }
    }
  }
  const grammarCache = new Map();
  const neutral = [
    ['Emma','Anna','Mia','Sophie','Lena','Sara','Nina','Clara','Eva','Julia'],
    ['Tom','Ben','Leo','Sam','Max','Daniel','Jack','Noah','Adam','Oliver'],
    ['the teacher','the student','the doctor','the manager','the driver','the visitor'],
    ['the teachers','the students','the doctors','the managers','the drivers','the visitors'],
    ['la studentessa','la docente','la collega','la cliente','la vicina'],
    ['lo studente','il docente','il collega','il cliente','il vicino']
  ];
  function grammarBank(topic, generator, lang, italian, cacheKey) {
    const key = lang + ':' + (cacheKey || topic.id);
    if (grammarCache.has(key)) return grammarCache.get(key);
    const random = rng('grammar:' + key), out = [], used = new Set((topic.q || []).map(q => norm(q[1])));
    function add(q) {
      if (!Array.isArray(q) || !['mc','gap'].includes(q[0]) || !q[1] || !Array.isArray(q[2]) || !q[2].length) return;
      if (q[0] === 'mc' && (q[2].length < 2 || !Number.isInteger(q[3]) || q[3] < 0 || q[3] >= q[2].length)) return;
      const k = norm(q[1]); if (used.has(k)) return;
      used.add(k); out.push(q);
    }
    if (lang === 'en' && topic.id === 'aan') {
      const nouns = [
        'apple','orange','egg','umbrella','elephant','artist','engineer','actor','astronaut','owl',
        'hour','honest person','heir','MBA student','FBI agent','MRI scan','ice cream','ocean','island','insect',
        'banana','book','chair','desk','pencil','teacher','doctor','student','dog','cat',
        'bird','house','car','train','bicycle','garden','flower','phone','computer','camera',
        'university','uniform','useful tool','European country','one-way ticket','young athlete','yellow bus','history book','hotel','hospital',
        'pilot','chef','musician','writer','scientist','photographer','journalist','painter','dancer','singer',
        'island hotel','electric car','old building','empty box','early train','interesting story','orange bicycle','excellent idea','unusual event','exciting game',
        'small library','quiet room','large museum','bright lamp','new student','friendly neighbour','beautiful painting','long journey','fresh sandwich','warm coat'
      ];
      const vowel = new Set(nouns.slice(0,20).concat(nouns.slice(60,70)));
      for (const noun of shuffle(nouns, random)) {
        const article = vowel.has(noun) ? 'an' : 'a';
        for (const sentence of ['I can see ___ '+noun+'.','She talked about ___ '+noun+'.','They found ___ '+noun+'.','He asked for ___ '+noun+'.','We heard about ___ '+noun+'.']) {
          add(['mc',sentence,['a','an'],article === 'a' ? 0 : 1,'Use a before a consonant sound and an before a vowel sound.']);
        }
      }
    }
    if (out.length < 400 && (lang === 'it' || lang === 'tr') && italian) {
      for (const q of shuffle(italian.make(topic.id), random)) { add(q); if (out.length >= 400) break; }
    }
    // Konunun kendi cümleleri önce gelir; genel üreteç kalanı tamamlar.
    if (lang === 'en' && typeof SPKGRAMX !== 'undefined') for (const q of shuffle(SPKGRAMX.make(topic.id), random)) add(q);
    // Dersin kendi örnek ve hatalarından sorular.
    if (lang === 'en' && typeof SPKNOTES !== 'undefined') for (const q of shuffle(SPKNOTES.questions(topic), random)) add(q);
    // Başka konuların da karıştığı geniş havuzlar yalnız o karşılaştırmayı işleyen derslerde kullanılır.
    const ids = (generator && generator.forTopic ? generator.forTopic(topic.id) : []).filter(id => lang !== 'en' || fits(id, topic.id));
    // Existing topic generators use Math.random synchronously. Seed it for a stable bank.
    const oldRandom = Math.random;
    try {
      Math.random = random;
      for (const id of ids) for (const q of generator.make(id, 520)) add(q);
    } finally { Math.random = oldRandom; }
    if (out.length < 400) {
      const base = (topic.q || []).concat(out);
      const variants = [];
      for (const q of base) {
        if (!Array.isArray(q) || !q[1]) continue;
        for (const group of neutral) for (const word of group) {
          const re = new RegExp('\\b' + word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'g');
          if (!re.test(q[1])) continue;
          for (const replacement of group) if (replacement !== word) {
            re.lastIndex = 0;
            const replace = s => typeof s === 'string' ? s.replace(re, replacement) : s;
            variants.push(q.map(x => Array.isArray(x) ? x.map(replace) : replace(x)));
          }
        }
      }
      for (const q of shuffle(variants, random)) { add(q); if (out.length >= 400) break; }
    }
    const bank = out.slice(0, 400);
    if (grammarCache.size >= 12) grammarCache.delete(grammarCache.keys().next().value);
    grammarCache.set(key, bank); return bank;
  }
  const WIDE = {'x:conj':[],'x:modal':[],'x:adv':['goodwell'],'x:quant':['quantifiers','amounts'],'x:pron':['personal'],'x:pron2':[],'x:used':['habits','wishvswouldrather'],
    'x:emb':['nounclause'],'x:ger':['gerinf','gerinfsim'],'x:inv':['inv-neg'],'x:prepx':['prepositions','preps2','inonat'],'x:rep':['repchanges'],'x:caus':['causative'],'x:wish':['wish','wishtypes','unrealpast'],
    'x:passrep':['saidto','advpassive'],'x:partc':['participles','partypes','advparticiple'],rel:['defining','rel3'],cond:['cond12'],comp:['comparison'],mm:['manymuch','quantifiers'],
    pass:['passive'],'vs:PS-PC':['present','presentforms'],'tense:PC':['pc'],'tense:PaC':['pastc'],'tense:PP':['ppres'],'tense:PaP':['pastperfs'],'tense:FP':['futperfs'],aan:['aan'],'x:art':['articles','theart']};
  const fits = (pool, id) => !WIDE[pool] || WIDE[pool].includes(id);
  /* Aynı cümlenin farklı görevleri tek sınavda yan yana gelmesin: soruyu temel cümlesine indirger. */
  const baseKey = q => rawKey(q).replace(/["“”‘’']/g, '');
  function rawKey(q) {
    const s = String(q[1]), quoted = s.match(/“([^”]+)”/), why = String(q[0] === 'mc' ? q[4] || '' : q[3] || '');
    const right = q[0] === 'mc' ? q[2][q[3]] : q[2][0];
    if (/^✔ /.test(why)) return norm(why.slice(2).split(' · ')[0]);
    const swap = s.match(/\(([^()]*?) → \?/);
    if (quoted && swap) { const bad = swap[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), all = [...quoted[1].matchAll(new RegExp('(?<![\\p{L}’\'])' + bad + '(?![’\']?\\p{L})', 'giu'))], i = all.length ? all.at(-1).index : -1; if (i >= 0) return norm(quoted[1].slice(0, i) + right + quoted[1].slice(i + swap[1].length)); }
    if (/^Which sentence is correct/.test(s)) return norm(right);
    return norm(s.split('\n')[0].replace(/___/, right));
  }
  /* n soru: önce temel cümlesi farklı olanlar, yetmezse kalanlar. */
  function pickVaried(list, n, random = Math.random) {
    const seen = new Set(), a = [], rest = [];
    for (const q of shuffle(list, random)) { const k = baseKey(q); if (a.length < n && !seen.has(k)) { seen.add(k); a.push(q); } else rest.push(q); }
    return a.concat(rest).slice(0, n);
  }
  return {baseKey, pickVaried, norm, rng, shuffle, prompts, speakingFor, similar, funType, expandOther, expandTrivia, grammarBank};
});
