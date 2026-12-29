const cache=new Map();
export default async function handler(req,res){
res.setHeader('Access-Control-Allow-Origin','*');res.setHeader('Cache-Control','public, s-maxage=3600');
if(req.method!=='GET')return res.status(405).json({error:'Método no permitido'});
const ids=String(req.query.ids||'').split(',').filter(Boolean);
if(ids.length<1||ids.length>12||ids.some(x=>!/^tt\d{7,10}$/.test(x)))return res.status(400).json({error:'Identificadores inválidos'});
const token=process.env.TMDB_READ_ACCESS_TOKEN;if(!token)return res.status(503).json({error:'TMDB no disponible'});
const result={};
await Promise.all([...new Set(ids)].map(async id=>{try{const hit=cache.get(id);if(hit&&hit.until>Date.now()){result[id]=hit.rating;return}const r=await fetch('https://api.themoviedb.org/3/find/'+id+'?external_source=imdb_id&language=es-ES',{headers:{Authorization:'Bearer '+token,Accept:'application/json'},signal:AbortSignal.timeout(6000)});if(!r.ok)return;const data=await r.json();const m=data.movie_results?.[0]||data.tv_episode_results?.[0];if(m&&m.vote_count>0&&Number.isFinite(m.vote_average)){const rating=Math.round(m.vote_average*10)/10;result[id]=rating;if(cache.size>500)cache.clear();cache.set(id,{rating,until:Date.now()+3600000})}}catch(e){}}));
return res.status(200).json({ratings:result});
}