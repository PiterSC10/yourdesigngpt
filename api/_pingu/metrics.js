import {randomUUID} from 'node:crypto';
const folder='pingu-preview/v1/';
const day=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid'}).format(new Date());
// Only a date, event category and optional sheet number. No user identifiers.
export async function metric(event,id,sign){
 const {put}=await import('@vercel/blob');
 const code=event==='draw'?'draw-'+id:event;
 await put(folder+day()+'/'+sign(code)+'/'+randomUUID(),'1',{access:'public',addRandomSuffix:false});
}
export async function activity(stats,sign){
 const {list}=await import('@vercel/blob');
 const codes=new Map(['visit','png','pdf',...Array.from({length:320},(_,i)=>'draw-'+i)].map(c=>[sign(c),c]));
 let cursor;
 do{
  const result=await list({prefix:folder,cursor});
  for(const item of result.blobs){
   const [date,key]=item.pathname.slice(folder.length).split('/');
   if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!codes.has(key))continue;
   const row=stats[date]??={opened:0,paid:0,cents:0},code=codes.get(key);
   row[code]=(row[code]||0)+1;
  }
  cursor=result.cursor;
 }while(cursor);
}

// Production funnel: anonymous event totals, separate from preview metrics.
const liveFolder='pingu-funnel/v1/';
export const funnelEvents=['studio-landing','studio-open','premium-intent'];
export async function funnelMetric(event,sign){
 if(!funnelEvents.includes(event))throw Error('Invalid event');
 const {put}=await import('@vercel/blob');
 await put(liveFolder+day()+'/'+sign(event)+'/'+randomUUID(),'1',{access:'public',addRandomSuffix:false});
}
export async function funnelTotals(sign,days){
 const {list}=await import('@vercel/blob');
 const code=new Map(funnelEvents.map(c=>[sign(c),c]));
 const totals=Object.fromEntries(funnelEvents.map(c=>[c,0]));
 const wanted=new Set(days);let cursor;do{const result=await list({prefix:liveFolder,cursor});for(const item of result.blobs){const [date,key]=item.pathname.slice(liveFolder.length).split('/');const event=code.get(key);if(wanted.has(date)&&event)totals[event]++}cursor=result.cursor}while(cursor);
 return totals;
}
