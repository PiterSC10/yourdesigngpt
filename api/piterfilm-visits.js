import { get, put } from '@vercel/blob';
const path='piterfilm/visits-v1.json';
const opts={access:'private',token:process.env.BLOB_READ_WRITE_TOKEN};
const dayKey=(t=Date.now())=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(t));
const validDay=k=>/^\d{4}-\d{2}-\d{2}$/.test(k);
function stats(data){const today=dayKey(),month=today.slice(0,7),start=dayKey(Date.now()-6*86400000),daily=data.daily||{};return {visits:data.count,today:data.startedAt?daily[today]||0:null,week:data.startedAt?Object.entries(daily).filter(([k])=>k>=start&&k<=today).reduce((a,[,n])=>a+n,0):null,month:data.startedAt?Object.entries(daily).filter(([k])=>k.startsWith(month)&&k<=today).reduce((a,[,n])=>a+n,0):null,startedAt:data.startedAt||null};}
function increment(data){const today=dayKey(),daily={...data.daily};daily[today]=(daily[today]||0)+1;const cutoff=dayKey(Date.now()-370*86400000);for(const k of Object.keys(daily))if(k<cutoff)delete daily[k];return {count:data.count+1,daily,startedAt:data.startedAt||today,migrationVersion:1};}
async function readCounter(){
  const item=await get(path,{...opts,useCache:false});
  if(!item) return {count:0,daily:{},startedAt:'2026-12-28',migrationVersion:1,etag:null};
  if(item.statusCode!==200||!item.stream||!item.blob?.etag) throw new Error('Unreadable counter');
  const data=await new Response(item.stream).json();
  if(!Number.isSafeInteger(data.count)||data.count<0) throw new Error('Invalid counter');
  const daily=Object.fromEntries(Object.entries(data.daily||{}).filter(([k,n])=>validDay(k)&&Number.isSafeInteger(n)&&n>=0));
  const launchDay='2026-12-28';
  // The original counter launched on this date; all unclassified legacy visits predate this migration the same day.
  if(!data.migrationVersion){const tracked=Object.values(daily).reduce((a,n)=>a+n,0);daily[launchDay]=(daily[launchDay]||0)+Math.max(0,data.count-tracked)}
  return {count:data.count,daily,startedAt:validDay(data.startedAt||'')&&data.startedAt<launchDay?data.startedAt:launchDay,migrationVersion:1,etag:item.blob.etag};
}
export default async function handler(req,res){
  res.setHeader('Cache-Control','no-store, max-age=0');
  if(req.method!=='GET'&&req.method!=='POST') return res.status(405).json({error:'Método no permitido'});
  if(req.method==='POST'&&(req.headers.origin!=='https://yourdesigngpt.es'&&req.headers.origin!=='https://www.yourdesigngpt.es')) return res.status(403).json({error:'Origen no permitido'});
  try{
    if(req.method==='GET') return res.status(200).json(stats(await readCounter()));
    for(let i=0;i<5;i++){
      const current=await readCounter();
      const next=increment(current);
      try{
        await put(path,JSON.stringify(next),{...opts,contentType:'application/json',addRandomSuffix:false,allowOverwrite:!!current.etag,...(current.etag?{ifMatch:current.etag}:{})});
        return res.status(200).json(stats(next));
      }catch(err){
        if(!/precondition|already exists|conflict|overwrite|etag/i.test(String(err?.name)+' '+String(err?.message))) throw err;
        if(i===4) throw err;
        await new Promise(resolve=>setTimeout(resolve,80+Math.random()*160));
      }
    }
  }catch(err){
    console.error('PiterFilm visitor counter:',err?.name,err?.message);
    return res.status(503).json({error:'Contador temporalmente no disponible'});
  }
}
