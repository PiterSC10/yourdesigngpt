import {createHash} from 'node:crypto';
export const brands=['YourDesignGPT','PinguColor','Peter App Studio','Pasaporte de Mano','Otros'];
export const day=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid'}).format(new Date());
export const money=n=>Number.isSafeInteger(n)&&n>0&&n<=100000000;
export function clean(s,max=180){if(typeof s!=='string'||!s.trim()||s.length>max||/[\u0000-\u001f]/.test(s))throw Error('Datos no válidos');return s.trim()}
export function requestData(p){
 const brand=clean(p.brand,40);if(!brands.includes(brand))throw Error('Proyecto no válido');
 const email=clean(p.email,180);if(!/^[a-z0-9._+-]+@example\.invalid$/i.test(email))throw Error('En pruebas usa un email ficticio @example.invalid');
 const name=clean(p.name),nif=clean(p.nif,30),address=clean(p.address,250),reference=clean(p.reference,120);
 if(![name,nif,address,reference].every(v=>/^DEMO[- ]/i.test(v)))throw Error('En pruebas todos los datos fiscales y referencia deben comenzar por DEMO');
 return {brand,email,name,nif,address,reference};
}
export function split(total,rate=21){if(!money(total)||![0,4,10,21].includes(rate))throw Error('Importe o IVA no válido');const base=Math.round(total*100/(100+rate));return {base,tax:total-base,total,rate}}
export function digest(event){return createHash('sha256').update(JSON.stringify(event)).digest('hex')}
export function view(events){
 const requests=[],invoices=[],links=new Set(),expenses=[];
 for(const e of events){
  if(e.kind==='request'){requests.push({...e.data,id:e.id,date:e.date});links.add(e.data.link)}
  if(e.kind==='invoice'||e.kind==='rectify')invoices.push({...e.data,id:e.id,date:e.date,kind:e.kind,status:'emitida'});
  if(e.kind==='rectify'){const original=invoices.find(v=>v.id===e.data.original);if(original)original.status='rectificada'}
  if(e.kind==='void'){const original=invoices.find(v=>v.id===e.data.original);if(original)original.status='anulada'}
  if(e.kind==='expense')expenses.push({...e.data,id:e.id,date:e.date});
 }
 const issued=new Set(invoices.filter(v=>v.requestId).map(v=>v.requestId));
 return {requests:requests.map(r=>({...r,status:issued.has(r.id)?'emitida':'pendiente'})),invoices,expenses,links};
}
export function operation(events,action,p,id,date=day()){
 const state=view(events);let kind,data;
 const number=series=>series+'-'+date.slice(0,4)+'-'+String(state.invoices.filter(i=>i.number.startsWith(series+'-'+date.slice(0,4)+'-')).length+1).padStart(6,'0');
 if(action==='request'){
  if(state.links.has(p.link))throw Error('Esta solicitud ya fue recibida');
  kind='request'; data={...requestData(p),link:clean(p.link,100)};
 }else if(action==='invoice'){
  const r=state.requests.find(x=>x.id===p.requestId);
  if(p.requestId&&(!r||r.status!=='pendiente'))throw Error('Solicitud no disponible');
  const customer=r?requestData(r):requestData(p);
  if(state.invoices.some(x=>x.kind==='invoice'&&x.reference===customer.reference&&x.brand===customer.brand&&x.status!=='anulada'))throw Error('Referencia ya facturada');
  kind='invoice';data={...customer,...split(p.total,p.rate),number:number('DEMO-F'),requestId:r?.id||null,concept:clean(p.concept,250)};
 }else if(action==='rectify'||action==='void'){
  const o=state.invoices.find(x=>x.id===p.original);
  if(!o||o.kind!=='invoice'||o.status!=='emitida')throw Error('Documento no disponible para esta operación');
  const reason=clean(p.reason,250);
  if(action==='rectify'){kind='rectify';data={...o,number:number('DEMO-R'),original:o.id,originalNumber:o.number,reason,base:-o.base,tax:-o.tax,total:-o.total,requestId:null};delete data.id;delete data.date;delete data.kind;delete data.status}
  else {kind='void';data={original:o.id,originalNumber:o.number,reason}}
 }else if(action==='expense'){
  kind='expense';data={...split(p.total,p.rate),concept:clean(p.concept,250)}
 }else throw Error('Acción no válida');
 return {id,date,kind,data};
}
