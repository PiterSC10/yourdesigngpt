const cache='pingucolor-v106',files=['./','graffiti.js?v=106','graffiti.css?v=106','penguin.png','penguin.svg','pinti.png','manifest.webmanifest','family.js?v=105','atelier.js?v=105','app.js?v=105','master-preview.js?v=48','mandala-preview.js?v=61','master-client.js?v=75','learn.css?v=105','learn.js?v=105','families.js?v=105','vip.css?v=37','style.css?v=72','intro.js?v=78','sample.json','preview0.webp','preview1.webp','preview2.webp','preview3.webp','preview4.webp','portada.webp','n.woff2','f.woff2','pdf.js','info.html'];
self.oninstall=e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(files)));
self.onfetch=e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!files.some(f=>new URL(f,self.registration.scope).href===u.href))return;if(u.searchParams.has('v')){e.respondWith(caches.open(cache).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));return}e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))};


self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>/^pingucolor-v[0-9]+$/.test(k)&&k!==cache).map(k=>caches.delete(k)))));
