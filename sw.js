// Aara Live service worker: works offline after the first visit. Bump VERSION when files change.
const VERSION='aara-v13';
const FILES=['./','index.html','css/app.css','js/core.js','js/art.js','js/aara-art.js','art/aara/girl-neutral.webp','art/aara/girl-talk.webp','art/aara/girl-blink.webp','art/aara/girl-wave.webp','art/aara/girl-think.webp','art/aara/girl-explain.webp','art/aara/girl-cheer.webp','art/aara/girl-dance.webp','art/aara/girl-happy.webp','js/sidekicks.js','js/speech.js','js/variants.js','js/app.js','content/episodes/ep01-pips-lost-feathers.json','content/episodes/ep02-bunnys-lost-carrots.json','content/episodes/ep03-ballus-banana-hunt.json','content/episodes/ep04-jumbos-balloon-party.json','content/episodes/ep05-lunas-lost-stars.json','manifest.webmanifest','art/icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))));self.clients.claim()});
// Network first, so new versions show up; cache when offline.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(VERSION).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
