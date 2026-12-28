// guarda o jogo no aparelho: usa a internet quando houver e a cópia quando não houver
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('jogo').then(c=>c.add('./')))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const chave=e.request.mode==='navigate'?'./':e.request;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open('jogo').then(k=>k.put(chave,c))}return r}).catch(()=>caches.match(chave)))});
