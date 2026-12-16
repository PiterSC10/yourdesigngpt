const cache='pinti-v2-32',files=['./','app.js?v=28','families.js?v=32','vip.css?v=32','style.css?v=20','intro.js?v=31','sample.json','preview0.webp','preview1.webp','preview2.webp','preview3.webp','preview4.webp','portada.webp','n.woff2','f.woff2','pdf.js','info.html'];
self.oninstall=e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(files)));
self.onfetch=e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!files.some(f=>new URL(f,self.registration.scope).href===u.href))return;e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))};
