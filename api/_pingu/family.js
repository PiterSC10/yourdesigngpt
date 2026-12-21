import {createCipheriv,createDecipheriv,randomBytes} from 'node:crypto';

// Only invoked after explicit adult action and a session verified by email.
export async function familyVault({account,sign,body,token,loader=()=>import('@vercel/blob'),send}){
 const {list,get,put,del}=await loader(),root='family-v1/'+account+'/';
 const key=Buffer.from(sign('family-storage-v1:'+account),'hex');
 const records=async()=> (await list({prefix:root,limit:100,token})).blobs.filter(b=>/^\d{13}-[a-f0-9]{24}$/.test(b.pathname.slice(root.length)));
 const files=await records();
 if(body.op==='list')return send(200,{items:files.map(b=>({id:b.pathname.slice(root.length),bytes:b.size})).sort((a,b)=>b.id.localeCompare(a.id))});
 if(body.op==='save'){
  if(files.length>=8)return send(409,{error:'full'});
  if(typeof body.data!=='string'||Buffer.byteLength(body.data)>3100000)return send(413,{error:'large'});
  const data=JSON.parse(body.data);
  if(data?.format!=='PinguColor-1'||!Array.isArray(data.drafts))return send(400,{});
  const iv=randomBytes(12),path=root+Date.now()+'-'+randomBytes(12).toString('hex');
  const cipher=createCipheriv('aes-256-gcm',key,iv);
  cipher.setAAD(Buffer.from(path));
  const contents=Buffer.concat([iv,cipher.update(body.data,'utf8'),cipher.final(),cipher.getAuthTag()]);
  const opts={addRandomSuffix:false,allowOverwrite:false,token,contentType:'application/octet-stream'};
  try{await put(path,contents,{...opts,access:'private'})}
  catch{await put(path,contents,{...opts,access:'public'})}
  return send(200,{saved:true})
 }
 const file=files.find(b=>b.pathname===root+body.id);
 if(!file)return send(404,{});
 if(body.op==='delete'){await del(file.pathname,{token});return send(200,{removed:true})}
 if(body.op!=='load')return send(400,{});
 const access=file.url?.includes('.private.')?'private':'public';
 const response=await get(file.pathname,{token,access,useCache:false});
 if(response?.statusCode!==200)return send(404,{});
 const bytes=Buffer.from(await new Response(response.stream).arrayBuffer());
 const decipher=createDecipheriv('aes-256-gcm',key,bytes.subarray(0,12));
 decipher.setAAD(Buffer.from(file.pathname));decipher.setAuthTag(bytes.subarray(-16));
 return send(200,{data:Buffer.concat([decipher.update(bytes.subarray(12,-16)),decipher.final()]).toString('utf8')})
}