import {createHmac,randomBytes,randomUUID,timingSafeEqual,createCipheriv,createDecipheriv} from 'node:crypto';
import {put,list} from '@vercel/blob';
import {view,operation,digest} from './_finance/core.js';
const SITE='https://yourdesigngpt.es', ADMIN='pedrosorianocalderon@gmail.com';
const secret=process.env.YDG_FINANCE_SECRET||'';
const ready=()=>/^[a-f0-9]{64}$/.test(secret)&&!!process.env.BLOB_READ_WRITE_TOKEN&&!!process.env.RESEND_API_KEY&&!!process.env.YDG_BUDGET_FROM;
const mac=s=>createHmac('sha256',Buffer.from(secret,'hex')).update(s).digest('hex');
const issue=(purpose,data,ttl)=>{const b=Buffer.from(JSON.stringify({purpose,data,expires:Date.now()+ttl})).toString('base64url');return b+'.'+mac(b)};
function verify(value,purpose){
 try{const [b,s,...rest]=String(value||'').split('.');if(rest.length||!b||!s||!/^[a-f0-9]{64}$/.test(s)||!timingSafeEqual(Buffer.from(s),Buffer.from(mac(b))))return null;const p=JSON.parse(Buffer.from(b,'base64url'));return p.purpose===purpose&&p.expires>Date.now()?p.data:null}catch{return null}
}
const prefix=()=> 'ydg-finance-demo/v1/'+mac('ledger')+'/';
function encrypt(obj){const iv=randomBytes(12),c=createCipheriv('aes-256-gcm',Buffer.from(mac('encryption'),'hex'),iv);return Buffer.concat([iv,c.update(JSON.stringify(obj)),c.final(),c.getAuthTag()]).toString('base64')}
function decrypt(value){const b=Buffer.from(value,'base64'),d=createDecipheriv('aes-256-gcm',Buffer.from(mac('encryption'),'hex'),b.subarray(0,12));d.setAuthTag(b.subarray(-16));return JSON.parse(Buffer.concat([d.update(b.subarray(12,-16)),d.final()]))}
async function blobs(pre){let out=[],cursor;do{const r=await list({prefix:pre,cursor,limit:1000});out.push(...r.blobs);cursor=r.hasMore?r.cursor:undefined}while(cursor);return out}
async function entries(){
 const items=(await blobs(prefix()+'event-')).sort((a,b)=>a.pathname.localeCompare(b.pathname));
 const records=await Promise.all(items.map(async item=>{const r=await fetch(item.url,{cache:'no-store',signal:AbortSignal.timeout(6000)});if(!r.ok)throw Error('Registro no disponible');return decrypt(await r.text())}));
 let head='';for(let i=0;i<records.length;i++){const e=records[i];if(e.seq!==i+1||e.previous!==head||e.hash!==digest({seq:e.seq,previous:e.previous,event:e.event}))throw Error('Registro inconsistente');head=e.hash}
 return records;
}
async function append(action,p){
 for(let attempt=0;attempt<5;attempt++){
  const records=await entries(),events=records.map(x=>x.event);
  const event=operation(events,action,p,randomUUID());
  const record={seq:records.length+1,previous:records.at(-1)?.hash||'',event};record.hash=digest(record);
  try{await put(prefix()+'event-'+String(record.seq).padStart(9,'0'),encrypt(record),{access:'public',addRandomSuffix:false,allowOverwrite:false,contentType:'text/plain'});return event}
  catch(e){if(!/exist|overwrite|conflict/i.test(e.message))throw e;await new Promise(r=>setTimeout(r,150*(attempt+1)))}
 }
 throw Error('Registro ocupado. Inténtalo otra vez.');
}
const cookie=(res,value,age)=>res.setHeader('Set-Cookie','ydg_finance='+value+'; Path=/api/finance; Max-Age='+age+'; Secure; HttpOnly; SameSite=Strict');
const session=req=>verify(req.headers.cookie?.split(/;\s*/).find(x=>x.startsWith('ydg_finance='))?.slice(12),'admin-v2');
async function mailLink(){
 const bucket=Math.floor(Date.now()/600000),token=issue('login-v2',{nonce:mac('login-v2-'+bucket)},600000);
 const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':'finance-login-v2-'+bucket},body:JSON.stringify({from:process.env.YDG_BUDGET_FROM,to:[ADMIN],subject:'Acceso privado · YourDesignGPT Finance',text:'Solicitado un acceso privado de prueba. Caduca en 10 minutos y solo se usa una vez. '+SITE+'/admin/facturacion/#login='+token}),signal:AbortSignal.timeout(7000)});
 if(!r.ok&&r.status!==409)throw Error('No se pudo enviar el acceso');
}
export default async function handler(req,res){
 res.setHeader('Cache-Control','private, no-store');res.setHeader('X-Robots-Tag','noindex, nofollow');res.setHeader('X-Content-Type-Options','nosniff');
 const send=(status,body)=>res.status(status).json(body);
 if(req.method==='GET')return send(200,{mode:'demo',ready:ready(),admin:ready()&&!!session(req)});
 if(req.method!=='POST'||req.headers.origin!==SITE||!req.headers['content-type']?.startsWith('application/json'))return send(403,{error:'Acceso no autorizado'});
 if(!ready())return send(503,{error:'Configuración pendiente'});
 const p=req.body||{};if(JSON.stringify(p).length>12000)return send(413,{error:'Solicitud demasiado grande'});
 try{
  if(p.action==='login'){await mailLink();return send(200,{ok:true})}
  if(p.action==='authenticate'){
   const t=verify(p.token,'login-v2');if(!t)return send(401,{error:'Enlace caducado o no válido'});
   try{await put(prefix()+'login-used-'+t.nonce,'used',{access:'public',addRandomSuffix:false,allowOverwrite:false})}catch{return send(401,{error:'Enlace utilizado o no disponible'})}
   cookie(res,issue('admin-v2',{nonce:randomUUID()},3600000),3600);return send(200,{ok:true});
  }
  if(p.action==='request'){
   const t=verify(p.token,'request');if(!t||t.reference!==p.reference||t.brand!==p.brand)return send(403,{error:'Enlace de solicitud no válido'});
   const event=await append('request',{...p,link:t.nonce});return send(200,{ok:true,id:event.id});
  }
  if(!session(req))return send(401,{error:'Inicia sesión'});
  if(p.action==='logout'){cookie(res,'',0);return send(200,{ok:true})}
  if(p.action==='list'){const records=await entries();const {links,...data}=view(records.map(x=>x.event));return send(200,data)}
  if(p.action==='link'){
   const reference=String(p.reference||'').trim(),brand=String(p.brand||'');
   if(!/^DEMO-[A-Z0-9-]{2,40}$/i.test(reference)||!['YourDesignGPT','PinguColor','Peter App Studio','Pasaporte de Mano','Otros'].includes(brand))return send(400,{error:'Referencia DEMO- y proyecto válidos requeridos'});
   return send(200,{url:SITE+'/factura/#token='+issue('request',{nonce:randomUUID(),brand,reference},86400000)});
  }
  if(['invoice','rectify','void','expense'].includes(p.action)){const event=await append(p.action,p);return send(200,{ok:true,id:event.id})}
  return send(400,{error:'Acción no válida'});
 }catch(e){console.error('Finance request failed',e.name);return send(400,{error:/^(Datos|En pruebas|Proyecto|Importe|Esta solicitud|Solicitud|Referencia|Documento|Acción|Registro|No se pudo)/.test(e.message)?e.message:'No se pudo completar la operación'})}
}
