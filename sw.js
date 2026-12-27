const C='share-wallet',F=['index.html','manifest.json','icon-192.png','icon-512.png'];
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting()));
self.onactivate=e=>e.waitUntil(clients.claim());
self.onfetch=e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.search||u.pathname.endsWith('version.json'))return;
e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(e.request.mode==='navigate'?'index.html':e.request);if(hit)return hit;const r=await fetch(e.request);if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r}))};
