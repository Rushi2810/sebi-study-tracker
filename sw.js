const PREFIX='sebi-pwa:'+self.registration.scope+':';
const CACHE=PREFIX+'1.0-be052201c729';
const CORE=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(p=>new Request(p,{cache:'reload'}))))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url),base=new URL(self.registration.scope);if(r.method!=='GET'||u.origin!==base.origin||!u.pathname.startsWith(base.pathname))return;const rel=u.pathname.slice(base.pathname.length);if(r.mode==='navigate'&&['','index.html'].includes(rel)){event.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match('./index.html')||fetch(r)})());return}if(CORE.includes('./'+rel))event.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match('./'+rel)||fetch(r)})())});
