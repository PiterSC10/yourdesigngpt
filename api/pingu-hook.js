import {createHmac,timingSafeEqual} from 'node:crypto';
import {valid} from './pingu.js';
export const config={api:{bodyParser:false}};
export function signed(raw,header,key){
 const parts=String(header).split(','),t=parts.find(v=>v.startsWith('t='))?.slice(2);
 if(!key||!/^\d+$/.test(t)||Math.abs(Date.now()/1000-Number(t))>300)return false;
 const mac=createHmac('sha256',key).update(t+'.').update(raw).digest();
 return parts.some(v=>/^v1=[a-f0-9]{64}$/.test(v)&&timingSafeEqual(mac,Buffer.from(v.slice(3),'hex')));
}
export default async function webhook(req,res){
 if(req.method!=='POST')return res.status(405).end();
 const e=process.env,live=e.VERCEL_ENV==='production',chunks=[];let size=0;
 for await(const b of req){if((size+=b.length)>1048576)return res.status(413).end();chunks.push(Buffer.from(b))}
 const raw=Buffer.concat(chunks);
 if(!signed(raw,req.headers['stripe-signature'],e.PINGU_WEBHOOK_SECRET))return res.status(400).end();
 const event=JSON.parse(raw),id=event.data?.object?.id;
 if(!['checkout.session.completed','checkout.session.async_payment_succeeded'].includes(event.type)||event.livemode!==live||event.data.object.metadata?.shop!=='pingu-v1'||!/^cs_(live|test)_\w+$/.test(id))return res.status(200).end();
 const r=await fetch('https://api.stripe.com/v1/checkout/sessions/'+id+'?expand[]=payment_intent.latest_charge',{headers:{Authorization:'Bearer '+(live?e.PINGU_STRIPE_LIVE_KEY:e.PINGU_STRIPE_TEST_KEY)}});
 if(!r.ok)return res.status(502).end();
 const s=await r.json();
 if(!valid(s,live)||s.metadata.consent!=='adult-immediate-waiver-v2')return res.status(200).end();
 const mail=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+e.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':'pc-'+id},body:JSON.stringify({from:e.YDG_BUDGET_FROM,to:[s.customer_details.email],subject:'PinguColor · Compra confirmada / Purchase confirmed',text:'PinguColor '+s.metadata.plan+' · '+(s.amount_total/100).toFixed(2)+' EUR. Pago único. Has solicitado acceso inmediato y reconocido que al comenzar el suministro pierdes el derecho de desistimiento. Recupera el acceso con este correo en Planes. / One payment. You requested immediate access and acknowledged losing the right to withdraw once delivery starts. Restore access with this email under Plans. https://yourdesigngpt.es/pingucolor/#planes'})});
 return res.status(mail.ok?200:502).end();
}
