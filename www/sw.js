const C='speakopat-v32',F=['./','index.html','app.js','speaking-catalog.js','multi-practice.js','multi-practice-ui.js','trivia-facts.js','trivia-extra.js','italian-grammar.js','question-expansion.js','tournament-core.js','speaking-games.js','cloud.js','firebase-config.js','data.js','data-it.js','packs.js','manifest.json','icon.svg','icon-192.png','icon-512.png','sounds/goal.mp3','sounds/correct.mp3','sounds/tick.mp3','sounds/complete.mp3','sounds/newq.mp3','sounds/points.mp3'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// network first for our own files so updates arrive; cache as fallback for offline use
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(n=>{if(n.ok){const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp))}return n}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
