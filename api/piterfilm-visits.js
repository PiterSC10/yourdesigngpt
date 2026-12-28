import { get, put } from '@vercel/blob';
const path='piterfilm/visits-v1.json';
const opts={access:'private',token:process.env.BLOB_READ_WRITE_TOKEN};
async function readCounter(){
  const item=await get(path,{...opts,useCache:false});
  if(!item) return {count:0,etag:null};
  if(item.statusCode!==200||!item.stream||!item.blob?.etag) throw new Error('Unreadable counter');
  const data=await new Response(item.stream).json();
  if(!Number.isSafeInteger(data.count)||data.count<0) throw new Error('Invalid counter');
  return {count:data.count,etag:item.blob.etag};
}
export default async function handler(req,res){
  res.setHeader('Cache-Control','no-store, max-age=0');
  if(req.method!=='GET'&&req.method!=='POST') return res.status(405).json({error:'Método no permitido'});
  if(req.method==='POST'&&(req.headers.origin!=='https://yourdesigngpt.es'&&req.headers.origin!=='https://www.yourdesigngpt.es')) return res.status(403).json({error:'Origen no permitido'});
  try{
    if(req.method==='GET') return res.status(200).json({visits:(await readCounter()).count});
    for(let i=0;i<5;i++){
      const current=await readCounter();
      const next=current.count+1;
      try{
        await put(path,JSON.stringify({count:next}),{...opts,contentType:'application/json',addRandomSuffix:false,allowOverwrite:!!current.etag,...(current.etag?{ifMatch:current.etag}:{})});
        return res.status(200).json({visits:next});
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
