import {readFileSync as read, writeFileSync as write, mkdirSync, readdirSync} from 'node:fs';
const dir='pingucolor/', out='pc-pages/', url='https://pingucolor.es/';
mkdirSync(out,{recursive:true});
const icon='<link rel="icon" type="image/png" sizes="64x64" href="penguin.png"><link rel="icon" type="image/svg+xml" sizes="any" href="penguin.svg">';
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
