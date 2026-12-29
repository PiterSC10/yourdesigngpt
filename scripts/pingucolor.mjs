import {readFileSync as read, writeFileSync as write, mkdirSync, readdirSync} from 'node:fs';
const dir='pingucolor/', out='pc-pages/', url='https://pingucolor.es/';
mkdirSync(out,{recursive:true});
const icon='<link rel="icon" type="image/png" sizes="192x192" href="https://pingucolor.es/pinti.png">';
const adapt=s=>s.replaceAll('https://yourdesigngpt.es/pingucolor/',url).replaceAll('"/pingucolor/','"/');
for(const name of readdirSync(dir).filter(n=>n.endsWith('.html'))){
 const raw=read(dir+name,'utf8');
 const page=raw.replace(/<link rel="icon"[^>]*>/gi,'').replace(/<meta[^>]*charset[^>]*>|<title>/i,m=>m.startsWith('<title')?icon+m:m+icon);
 write(dir+name,page);
 write(out+name,adapt(page));
}
for(const name of ['manifest.webmanifest','families.js'])write(out+name,adapt(read(dir+name,'utf8')));
const entries=read('sitemap.xml','utf8').match(/<url>\s*<loc>https:\/\/yourdesigngpt\.es\/pingucolor\/[^<]*<\/loc>[\s\S]*?<\/url>/g);
if(!entries?.length)throw Error('Missing PinguColor sitemap entries');
write(out+'sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+adapt(entries.join('\n'))+'\n</urlset>');
write(out+'robots.txt','User-agent: *\nDisallow: /api/\nDisallow: /regalos.html\nSitemap: '+url+'sitemap.xml\n');

const flagDir=dir+'flags/',flagBase='node_modules/flag-icons/';
mkdirSync(flagDir,{recursive:true});
for(const code of 'es it fr de nl at be ie pl ua jp se dk fi bg hu ee ng af al dz ad ao ag ar am au az bs bh bd bb by bz bj bt bo ba bw br bn bf bi cv kh cm ca cf td cl cn co km cg cd cr ci hr cu cy cz dj dm do ec eg sv gq er sz et fj ga gm ge gh gr gd gt gn gw gy ht hn is in id ir iq il jm jo kz ke ki kp kr kw kg la lv lb ls lr ly li lt lu mg mw my mv ml mt mh mr mu mx fm md mc mn me ma mz mm na nr np nz ni ne mk no om pk pw ps pa pg py pe ph pt qa ro ru rw kn lc vc ws sm st sa sn rs sc sl sg sk si sb so za ss lk sd sr ch sy tj tz th tl tg to tt tn tr tm tv ug ae gb us uy uz vu va ve vn ye zm zw'.split(' ')){
 const svg=read(flagBase+'flags/4x3/'+code+'.svg','utf8');
 if(!svg.includes('<svg'))throw Error('Missing flag '+code);
 write(flagDir+code+'.svg',svg);
}
const licence=readdirSync(flagBase).find(n=>/^licen[cs]e/i.test(n));
write(flagDir+'LICENSE.txt',read(flagBase+licence));

write('sitemap.xml',read('sitemap.xml','utf8').replace(/<url>\s*<loc>https:\/\/yourdesigngpt\.es\/pingucolor\/[^<]*<\/loc>[\s\S]*?<\/url>/g,''));
write('index.html',read('index.html','utf8').replaceAll('href="/pingucolor/','href="https://pingucolor.es/'));
write(out+'sitemap.xml',read(out+'sitemap.xml','utf8').replace(/(<loc>https:\/\/pingucolor\.es\/<\/loc><lastmod>)[^<]+/,'$1'+'2026-12-23'));

// Generate isolated, crawlable SEO pages after the existing build.
await import('./pingucolor-seo.mjs');

// Apply the same optional, first-party visit counter to every public page in the sitemap.
// Never add it to private/admin pages or repeat the homepage controls.
const visitHome=read(out+'index.html','utf8');
const visitConsent=visitHome.match(/<aside id="pcConsent"[\s\S]*?<\/aside>/)?.[0];
const visitStyle=visitHome.match(/<style>#pcConsent:not\(\[hidden\]\)[\s\S]*?<\/style>/)?.[0];
if(!visitConsent||!visitStyle)throw Error('Missing visit consent UI');
for(const m of read(out+'sitemap.xml','utf8').matchAll(/<loc>https:\/\/pingucolor\.es\/([^<]+\.html)<\/loc>/g)){
 const name=m[1];if(!/^[a-z0-9-]+\.html$/.test(name))continue;
 const path=out+name,html=read(path,'utf8');
 if(html.includes('id="pcConsent"'))continue;
 const assets=visitStyle+'<script defer src="/visitas.js?v=105"></script>';
 const controls='<p style="text-align:center;padding:12px"><a id="pcConsentEdit" href="#cookies">Configurar cookies</a></p>'+visitConsent;
 // Older category pages use valid optional HTML head/body end tags.
 const withAssets=html.includes('</head>')?html.replace('</head>',assets+'</head>'):html.replace('</title>','</title>'+assets);
 const updated=withAssets.includes('</body>')?withAssets.replace('</body>',controls+'</body>'):withAssets.replace('</html>',controls+'</html>');
 if(!updated.includes('id="pcConsent"')||!updated.includes('visitas.js?v=105'))throw Error('Missing visit controls: '+name);
 write(path,updated);
}
