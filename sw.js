// Offline cache for La Belle Lucie. Bump VERSION when files change.
const VERSION='lbl-v1';
const FILES=['./', 'index.html', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'cards/AS.png', 'cards/AH.png', 'cards/AD.png', 'cards/AC.png', 'cards/2S.png', 'cards/2H.png', 'cards/2D.png', 'cards/2C.png', 'cards/3S.png', 'cards/3H.png', 'cards/3D.png', 'cards/3C.png', 'cards/4S.png', 'cards/4H.png', 'cards/4D.png', 'cards/4C.png', 'cards/5S.png', 'cards/5H.png', 'cards/5D.png', 'cards/5C.png', 'cards/6S.png', 'cards/6H.png', 'cards/6D.png', 'cards/6C.png', 'cards/7S.png', 'cards/7H.png', 'cards/7D.png', 'cards/7C.png', 'cards/8S.png', 'cards/8H.png', 'cards/8D.png', 'cards/8C.png', 'cards/9S.png', 'cards/9H.png', 'cards/9D.png', 'cards/9C.png', 'cards/10S.png', 'cards/10H.png', 'cards/10D.png', 'cards/10C.png', 'cards/JS.png', 'cards/JH.png', 'cards/JD.png', 'cards/JC.png', 'cards/QS.png', 'cards/QH.png', 'cards/QD.png', 'cards/QC.png', 'cards/KS.png', 'cards/KH.png', 'cards/KD.png', 'cards/KC.png'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(r=>{ const copy=r.clone(); caches.open(VERSION).then(c=>c.put(e.request,copy)); return r; })));
});
