// guarda o jogo no aparelho: abre na hora pela cópia salva e atualiza em segundo plano
const CAIXA='jogo';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CAIXA).then(c=>c.add('./')))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 // a versão de teste nunca é guardada, para não tomar o lugar do jogo
 if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('/teste.html'))return;
 // o jogo e o index.html são a mesma cópia; cada outro arquivo tem a sua
 const raiz=new URL('./',location).pathname;
 const chave=u.pathname===raiz||u.pathname===raiz+'index.html'?raiz:u.pathname;
 const nova=fetch(e.request.url,{cache:'no-cache'}).then(async r=>{
  if(r.ok&&!r.redirected){const c=await caches.open(CAIXA);await c.put(chave,r.clone()).catch(()=>{})}
  return r});
 e.waitUntil(nova.catch(()=>{}));
 e.respondWith(caches.open(CAIXA).then(c=>c.match(chave)).then(salva=>salva||nova))});
