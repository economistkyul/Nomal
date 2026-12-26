const C='gomgom-english-v4',V='gomgom-voice-1';
const CORE=['./','./index.html','./style.css','./data.js','./words.js','./chars.js','./voice/index.js','./speech.js','./app.js','./quiz.js','./ai.js','./anthropic-sdk.js','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('gomgom-english')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).hostname==='api.anthropic.com')return;
  /* 목소리 묶음은 바뀌지 않으니 한 번 받으면 다시 받지 않는다 */
  if(/\/voice\/.*\.bin$/.test(new URL(e.request.url).pathname)){e.respondWith(caches.open(V).then(c=>c.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}))));return}
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
