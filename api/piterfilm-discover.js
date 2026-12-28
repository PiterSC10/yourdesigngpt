const base='https://api.themoviedb.org/3/discover/movie';
const genres={28:'Acción',12:'Aventura',16:'Animación',35:'Comedia',80:'Crimen',99:'Documental',18:'Drama',10751:'Familia',14:'Fantasía',36:'Historia',27:'Terror',10402:'Musical',9648:'Misterio',10749:'Romance',878:'Ciencia ficción',53:'Thriller',10752:'Bélica',37:'Western'};
let cached=null,expires=0,inflight=null;
const dateISO=d=>d.toISOString().slice(0,10);
function movie(m){
 const title=String(m.title||m.original_title||'').trim(),year=Number(String(m.release_date||'').slice(0,4));
 if(m.adult||!title||!Number.isSafeInteger(m.id)||!Number.isInteger(year)||year<1880||year>2100||!Number.isFinite(m.vote_average)||m.vote_average<0||m.vote_average>10||!Number.isSafeInteger(m.vote_count)||m.vote_count<1||!/^\/[\w.-]+\.(jpg|png|webp)$/i.test(m.poster_path||''))return null;
 return {tmdbId:m.id,title,original:m.original_title||title,year,releaseDate:m.release_date,tmdbRating:m.vote_average,voteCount:m.vote_count,poster:'https://image.tmdb.org/t/p/w500'+m.poster_path,genre:(m.genre_ids||[]).map(id=>genres[id]).filter(Boolean).join(' · '),synopsis:String(m.overview||'').slice(0,1600)};
}
async function discover(token,params){
 const url=base+'?'+new URLSearchParams({language:'es-ES',include_adult:'false',include_video:'false',...params});
 const r=await fetch(url,{headers:{Authorization:'Bearer '+token,Accept:'application/json'},signal:AbortSignal.timeout(9000),redirect:'error'});
 if(!r.ok)throw Error('TMDB HTTP '+r.status);
 const data=await r.json();return (data.results||[]).map(movie).filter(Boolean);
}
async function getFeed(token){
 const now=new Date(),today=dateISO(now),past=dateISO(new Date(+now-120*86400000)),since=dateISO(new Date(+now-3*365*86400000));
 const recent={region:'ES',with_release_type:'3|2','release_date.gte':past,'release_date.lte':today,'vote_average.gte':'6.5','vote_count.gte':'20',sort_by:'popularity.desc'};
 const top={'primary_release_date.gte':since,'primary_release_date.lte':today,'vote_average.gte':'7.3','vote_count.gte':'150',sort_by:'vote_average.desc'};
 const suspense={...top,with_genres:'27|53|9648','vote_average.gte':'7','vote_count.gte':'70'};
 const [a,b,c]=await Promise.all([discover(token,recent),discover(token,top),discover(token,suspense)]);
 return {recent:a,top:b,suspense:c,updatedAt:now.toISOString()};
}
export default async function handler(req,res){
 res.setHeader('Access-Control-Allow-Origin','*');res.setHeader('X-Content-Type-Options','nosniff');
 if(req.method!=='GET')return res.status(405).json({error:'Método no permitido'});
 const token=process.env.TMDB_READ_ACCESS_TOKEN;if(!token)return res.status(503).json({error:'TMDB no disponible'});
 try{
  if(!cached||Date.now()>expires){if(!inflight)inflight=getFeed(token).then(data=>{cached=data;expires=Date.now()+21600000;return data}).finally(()=>inflight=null);await inflight}
  res.setHeader('Cache-Control','public, s-maxage=21600, stale-while-revalidate=3600');return res.status(200).json(cached);
 }catch(e){if(cached){res.setHeader('Cache-Control','public, s-maxage=60');return res.status(200).json({...cached,stale:true})}console.warn('PiterFilm discover:',e.message);return res.status(503).json({error:'No se pudieron consultar novedades de TMDB'})}
}
