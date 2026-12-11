const CACHE='sgh-language-v2';
const FILES=['./','index.html','manifest.json','data-common.js','data-ja.js','data-zh.js','data-ko.js','data-en.js','data-es.js','data-level2.js','data-level3.js','data-conv2.js','dict.json','khqr.png','icons/icon-192.png','icons/icon-512.png','icons/logo-128.png','icons/favicon-48.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{
    if(res.ok&&new URL(e.request.url).origin===location.origin){const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}
    return res;
  }).catch(()=>caches.match('index.html'))))
});
