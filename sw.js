const CACHE='ensav-son-v1.4.2-20261219-1';const BASE=new URL('./',self.location.href);const shell=['./','./index.html','./sons.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(shell)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(Promise.all([caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ensav-son-')&&k!==CACHE).map(k=>caches.delete(k)))),self.clients.claim()])));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==BASE.origin||!u.pathname.startsWith(BASE.pathname))return;
const asset=(u.pathname.startsWith(BASE.pathname+'sons/')&&u.pathname.endsWith('.wav'))||u.pathname.endsWith('/ENSAV_Pack_Sons_v1.zip');
if(asset){if(r.headers.has('Range'))return;e.respondWith(caches.match(r).then(m=>m||fetch(r).then(resp=>{if(resp.ok&&resp.status===200){const copy=resp.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r,copy)))}return resp})));return}
if(r.mode==='navigate'){e.respondWith(fetch(r).catch(()=>caches.match(u.pathname.endsWith('/sons.html')?'./sons.html':'./index.html')));return}
e.respondWith(caches.match(r).then(m=>m||fetch(r)))});
