// Her yayında sürümü artır.
const C='zirve-v1',A=['./','index.html','app.js','data.js','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png',...['dawn','day','dusk','night','yemek','spor','olcum'].map(x=>'img/'+x+'.webp')];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(x=>new Request(x,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('zirve-')&&k!==C)await caches.delete(k);await self.clients.claim()})()));
const put=(q,r)=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(q,k)).catch(()=>{})}return r};
// Önce ağ (güncelleme gelsin), 3 saniyede yanıt yoksa kayıtlı kopya. Resim ve yazı tipi önce kayıttan.
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 const font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.host);if(!font&&(u.origin!==location.origin||!u.href.startsWith(self.registration.scope)))return;
 const hit=()=>caches.open(C).then(c=>c.match(q,{ignoreSearch:!font}).then(r=>r||(q.mode==='navigate'?c.match('./'):undefined)));
 if(font||/\.(webp|png)$/.test(u.pathname)){e.respondWith(hit().then(r=>r||fetch(q).then(x=>put(q,x))));return}
 const net=fetch(q.url,{cache:'no-cache'}).then(r=>put(q,r));net.catch(()=>{});
 e.respondWith(Promise.race([net,new Promise((_,no)=>setTimeout(no,3000))]).catch(()=>hit().then(r=>r||net)))});
