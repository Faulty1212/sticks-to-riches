const C='sticks-to-riches-5',F=['./','index.html','privacy.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
/* versions 1 to 4 had no update button, so reload those pages once */
self.addEventListener('activate',e=>e.waitUntil((async()=>{const k=(await caches.keys()).filter(n=>n.startsWith('sticks-to-riches-')&&n!==C),old=k.some(n=>/-[1-4]$/.test(n));await Promise.all(k.map(n=>caches.delete(n)));await self.clients.claim();if(old)for(const w of await self.clients.matchAll({type:'window'}))w.navigate(w.url).catch(()=>{})})()));
/* always ask the server for the newest copy when online, use the saved copy when offline */
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/.well-known/')||u.pathname.endsWith('/version.json'))return;
 const nav=e.request.mode==='navigate';
 e.respondWith(fetch(nav?new Request(u.href,{cache:'no-cache',credentials:'same-origin'}):new Request(e.request,{cache:'no-cache'})).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(u.origin+u.pathname,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(nav?caches.match('index.html'):Response.error()))))});
