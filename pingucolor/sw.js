const cache='pinti-v2-1',files=['./','app.js?v=20','families.js?v=20','vip.css?v=20','style.css?v=20','intro.js','sample.json','v2.webp','portada.webp','n.woff2','f.woff2','pdf.js','info.html'];
self.oninstall=e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(files)));
self.onfetch=e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!files.some(f=>new URL(f,self.registration.scope).href===u.href))return;e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))};
