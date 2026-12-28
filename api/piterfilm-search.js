const base='https://api.themoviedb.org/3';
const genres={28:'Acción',12:'Aventura',16:'Animación',35:'Comedia',80:'Crimen',99:'Documental',18:'Drama',10751:'Familia',14:'Fantasía',36:'Historia',27:'Terror',10402:'Musical',9648:'Misterio',10749:'Romance',878:'Ciencia ficción',10770:'TV',53:'Thriller',10752:'Bélica',37:'Western'};
const cache=new Map(),calls=[];
export function movie(m){
 const title=String(m.title||m.original_title||'').trim();
 const year=Number(String(m.release_date||'').slice(0,4));
 if(!title||!Number.isInteger(year)||year<1880||year>2100||!Number.isSafeInteger(m.id))return null;
 const genre=(m.genres||((m.genre_ids||[]).map(id=>({name:genres[id]})))).map(g=>g.name).filter(Boolean).join(' · ');
 return {id:String(m.id),title,original:m.original_title||title,year,rating:null,tmdbRating:m.vote_count>0&&Number.isFinite(m.vote_average)?m.vote_average:null,poster:/^\/[\w.-]+\.(jpg|png|webp)$/i.test(m.poster_path||'')?'https://image.tmdb.org/t/p/w500'+m.poster_path:'',genre,synopsis:String(m.overview||'').slice(0,1600),url:'https://www.filmaffinity.com/es/search.php?stype=title&stext='+encodeURIComponent(title),tmdbId:m.id};
}
export default async function handler(req,res){
 res.setHeader('Access-Control-Allow-Origin','*');res.setHeader('X-Content-Type-Options','nosniff');
 if(req.method!=='GET')return res.status(405).json({error:'Método no permitido'});
 const q=typeof req.query.q==='string'?req.query.q.trim():'',id=typeof req.query.id==='string'?req.query.id:'';
 if(id?!/^\d{1,10}$/.test(id):q.length<3||q.length>100)return res.status(400).json({error:'Búsqueda no válida'});
 const token=process.env.TMDB_READ_ACCESS_TOKEN;
 if(!token)return res.status(503).json({error:'El buscador TMDB está pendiente de activación.'});
 const key=id?'id:'+id:'q:'+q.toLowerCase(),now=Date.now(),hit=cache.get(key);
 if(hit&&hit.until>now)return res.status(200).json(hit.value);
 while(calls.length&&now-calls[0]>60000)calls.shift();
 if(calls.length>=45)return res.status(429).json({error:'Demasiadas consultas. Inténtalo más tarde.'});calls.push(now);
 try{
  const path=id?'/movie/'+id+'?language=es-ES':'/search/movie?language=es-ES&include_adult=false&query='+encodeURIComponent(q);
  const r=await fetch(base+path,{headers:{Authorization:'Bearer '+token,Accept:'application/json'},signal:AbortSignal.timeout(9000),redirect:'error'});
  if(!r.ok)throw Error('TMDB HTTP '+r.status);
  const json=await r.json();const item=id?movie(json):null;
  if(id&&!item)return res.status(404).json({error:'Ficha no encontrada.'});
  const value=id?{film:item}:{results:(json.results||[]).filter(m=>!m.adult).map(movie).filter(Boolean).slice(0,12)};
  if(cache.size>=150)cache.delete(cache.keys().next().value);cache.set(key,{value,until:now+600000});
  res.setHeader('Cache-Control','public, s-maxage=600, stale-while-revalidate=120');return res.status(200).json(value);
 }catch(e){console.warn('PiterFilm TMDB:',e.message);return res.status(503).json({error:'No se pudo consultar TMDB. Inténtalo más tarde.'})}
}
