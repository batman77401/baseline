const V='base-20',A=['./','index.html','style.css','app.js','plan.js','glow.js','sync.js','manifest.webmanifest','foods.js','train.js','meals.js','icons.js','figure.js','photos.js','progress.js','daily.js','scan.js','body.js','report.js','bodyscan.js','foods-uk.txt','foods-db.txt','app-192.png','app-180.png','app-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A)).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('base-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  // the body reader is large and never changes, so keep one copy across updates
  if(u.pathname.includes('/bodyscan/')){e.respondWith(caches.open('reader-1').then(c=>c.match(u.pathname).then(r=>r||fetch(e.request).then(n=>{if(n.ok)c.put(u.pathname,n.clone());return n}))));return}
  e.respondWith(fetch(u.href,{cache:'no-cache'}).then(r=>{if(r.status>=500)throw 0;if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?c.match('index.html'):Response.error())))))});
