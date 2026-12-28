const base='https://www.filmaffinity.com/es/';
const decode=s=>String(s||'').replace(/<[^>]*>/g,' ').replace(/&(?:#(\d+)|#x([a-f0-9]+)|([a-z]+));/gi,(m,n,h,k)=>{try{return n?String.fromCodePoint(+n):h?String.fromCodePoint(parseInt(h,16)):({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' ',aacute:'á',eacute:'é',iacute:'í',oacute:'ó',uacute:'ú',ntilde:'ñ',uuml:'ü'}[k]||m)}catch{return m}}).replace(/\s+/g,' ').trim();
const get=(s,re)=>s.match(re)?.[1]||'';
const cls=(s,c)=>get(s,new RegExp('<(?:div|span)[^>]*class="[^"]*\\b'+c+'\\b[^"]*"[^>]*>([\\s\\S]*?)<\\/(?:div|span)>','i'));
const safeImage=s=>get(s,/(https:\/\/pics\.filmaffinity\.com\/[A-Za-z0-9_./%+~()-]+\.(?:jpg|jpeg|png|webp))(?:\s|["',]|$)/i);
const rating=s=>{const n=Number(decode(s).replace(',','.'));return s&&Number.isFinite(n)&&n>=0&&n<=10?n:null};
export function searchCards(html){
 const parts=html.split(/<div\b[^>]*class="[^"]*\bmovie-card\b[^"]*"[^>]*data-movie-id="(\d+)"[^>]*>/i); const films=[];
 for(let i=1;i<parts.length&&films.length<12;i+=2){
  const id=parts[i],p=parts[i+1],title=decode(get(cls(p,'mc-title'),/<a[^>]*>([\s\S]*?)<\/a>/i)),year=Number(decode(cls(p,'mc-year')));
  if(!title||!Number.isInteger(year)||year<1880||year>2100)continue;
  const poster=safeImage(p),director=decode(get(p,/<div[^>]*class="[^"]*\bmc-director\b[^"]*"[^>]*>([\s\S]*?)<\/div>/i));
  films.push({id,title,year,rating:rating(cls(p,'avg')),poster,director,url:base+'film'+id+'.html'});
 }
 return films;
}
const field=(s,label)=>decode(get(s,new RegExp('<dt[^>]*>\\s*'+label+'\\s*<\\/dt>\\s*<dd[^>]*>([\\s\\S]*?)<\\/dd>','i')));
export function detailFilm(html){
 const original=field(html,'Título original'),genre=field(html,'Género'),raw=field(html,'Sinopsis')||decode(get(html,/<[^>]*itemprop="description"[^>]*>([\s\S]*?)<\//i));
 const words=raw.replace(/\(FILMAFFINITY\)/ig,'').trim().split(/\s+/).filter(Boolean);
 const synopsis=words.length?'FilmAffinity: '+words.slice(0,22).join(' ')+(words.length>22?'…':''):'';
 return {original,genre,synopsis};
}
const cache=new Map();let calls=[];
export default async function handler(req,res){
 res.setHeader('Access-Control-Allow-Origin','*');res.setHeader('X-Content-Type-Options','nosniff');
 if(req.method!=='GET')return res.status(405).json({error:'Método no permitido'});
 const q=typeof req.query.q==='string'?req.query.q.trim():'',id=typeof req.query.id==='string'?req.query.id:'';
 if(id?!/^\d{1,10}$/.test(id):q.length<3||q.length>100)return res.status(400).json({error:'Búsqueda no válida'});
 const key=id?'id:'+id:'q:'+q.toLowerCase(),now=Date.now(),hit=cache.get(key);
 if(hit&&hit.until>now)return res.status(200).json(hit.value);
 calls=calls.filter(t=>now-t<60000);if(calls.length>=45)return res.status(429).json({error:'Demasiadas consultas. Inténtalo más tarde.'});calls.push(now);
 try{
  const url=id?base+'film'+id+'.html':base+'search.php?stype=title&stext='+encodeURIComponent(q);
  const r=await fetch(url,{headers:{'User-Agent':'PiterFilm/1.0 (yourdesigngpt.es; user-initiated movie lookup)','Accept':'text/html','Accept-Language':'es-ES,es;q=0.9'},signal:AbortSignal.timeout(9000),redirect:'error'});
  if(!r.ok)throw Error('FilmAffinity HTTP '+r.status);
  const html=await r.text();
  if(html.length>5000000)throw Error('Respuesta demasiado grande');
  const found=id?detailFilm(html):searchCards(html);
  if(id&&!found.original&&!found.genre&&!found.synopsis)throw Error('Ficha no disponible');
  if(!id&&!found.length&&!/resultados|no se han encontrado|no hay resultados/i.test(html))throw Error('Resultados no disponibles');
  const value=id?{film:found}:{results:found};
  if(cache.size>=150)cache.delete(cache.keys().next().value);cache.set(key,{value,until:now+600000});
  res.setHeader('Cache-Control','public, s-maxage=600, stale-while-revalidate=120');return res.status(200).json(value);
 }catch(e){console.warn('PiterFilm lookup:',e.message);return res.status(503).json({error:'FilmAffinity no está disponible en este momento.'})}
}
