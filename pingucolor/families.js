'use strict';
const extras={},packKeys=['flowers','stars','hearts','gems','snow'];
const titles=t(['Flores','Estrellas','Corazones','Diamantes','Copos'],['Flowers','Stars','Hearts','Diamonds','Snowflakes']);
let account={owned:[]},chosenPack=0;
const has=key=>account.owned.includes(key);
const access=n=>has('premium')||has(packKeys[n])||(n<2&&has('plus'));
const limit=()=>has('premium')?50:has('plus')?15:10;
const extraColors=()=>has('premium')?48:has('plus')?24:0;
async function api(data,id){
 const r=await fetch('/api/pingu'+(id===undefined?'':'?id='+id),{cache:'no-store',...(data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{})});
 if(!r.ok)throw Error('Unavailable');
 return r.json();
}
function record(event,id){fetch('/api/pingu',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'metric',event,id}),keepalive:true}).catch(()=>{})}
function packs(){
 $('#packs').replaceChildren();
 titles.forEach((name,n)=>{
  const b=document.createElement('button');
  b.innerHTML='<b>'+['✿','✦','♥','◇','❄'][n]+'</b>'+name+'<small>'+(access(n)?'50':n===0?t('9 gratis','9 free'):'🔒')+'</small>';
  b.onclick=()=>access(n)||!n?showPack(n):locked();
  $('#packs').append(b);
 });
 $('.banner p').textContent=t('Elige hasta '+limit()+' láminas y descarga tu PDF para imprimir.','Choose up to '+limit()+' sheets and download your printable PDF.');
}
function locked(){
 openPanel(t('Colección familiar','Family collection'),t('<p>Este cuaderno está en la zona de familias.</p>','<p>This book is in the family area.</p>')+'<button class="cta">'+t('Volver a los dibujos','Back to drawings')+'</button>');
 $('#body button').onclick=()=>modal.close();
}
async function loadGroup(n){
 const length=access(n)?50:n===0?9:0;
 if(!length)return [];
 const result=Array.from({length},(_,i)=>ids.length+50*n+i);
 if(result.every(i=>extras[i]))return result;
 const response=await fetch('/api/pingu?pack='+n,{cache:'no-store'});
 if(!response.ok)throw Error();
 const {drawings}=await response.json();
 if(drawings.length!==length)throw Error();
 await Promise.all(drawings.map(async(svg,k)=>{
   const i=result[k],img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
   await img.decode();extras[i]=img;names[i]=titles[n]+' '+(k+1);
 }));
 return result;
}
async function showPack(n){
 const target=$('#gallery');target.hidden=false;$('#gallery h2').textContent=t('Preparando…','Loading…');
 $('#pages').replaceChildren();target.scrollIntoView();
 chosenPack=n;
 try{
  const result=await loadGroup(n);
  if(chosenPack!==n||$('#pages').children.length)return;
  $('#gallery h2').textContent=titles[n];
  result.forEach(i=>tile($('#pages'),i,names[i],()=>studio(i)));
 }catch{$('#gallery h2').textContent=t('No se pudo abrir la colección. Vuelve a intentarlo.','Collection unavailable. Please retry.')}
}
async function bookPatterns(){
 try{return await loadGroup(chosenPack)}catch{return []}
}
function families(){
 const note=t('Entorno de pruebas · No se realizan cargos reales.','Test environment · No real charges.');
 openPanel(t('Zona de familias','Family area'),'<p class="notice">'+note+' '+(!account.ready?t('Stripe pendiente de conexión.','Stripe connection pending.'):'')+'</p>'+
 t('<p>El estudio gratuito incluye 16 ilustraciones, 9 mandalas, letras y números. Las colecciones añaden variantes geométricas en cinco estilos. Cada pago es único, sin renovación.</p>','<p>The free studio includes 16 illustrations, 9 mandalas, letters and numbers. Collections add geometric variations in five styles. One-time payments only.</p>')+
 '<div class="offers"></div><h3>'+t('Colecciones individuales · 50 variantes por estilo','Single collections · 50 variations per style')+'</h3><div id="single" class="row"></div><div id="review"></div><hr><div id="restore"></div><p role="status"></p>');
 const offer=(key,name,detail,price,container,owned)=>{
  const div=document.createElement('div'),b=document.createElement('button');
  div.innerHTML='<h3>'+name+'</h3>'+detail;
  b.className='outline';b.disabled=owned;
  b.textContent=owned?t('Incluido','Included'):price;
  b.onclick=()=>review(key,name,price);div.append(b);$(container).append(div);
 };
 offer('free',t('Gratis','Free'),t('25 dibujos · 12 colores · 10 páginas','25 pictures · 12 colours · 10 pages'),'0 €','.offers',true);
 offer('plus','Plus',t('Flores y estrellas · 100 mandalas · 36 colores · 15 páginas','Flowers and stars · 100 mandalas · 36 colours · 15 pages'),'3,99 €','.offers',has('plus')||has('premium'));
 offer('premium','Premium',t('Las cinco colecciones · 250 mandalas · 60 colores · 50 páginas','All five collections · 250 mandalas · 60 colours · 50 pages'),'7,99 €','.offers',has('premium'));
 titles.forEach((name,n)=>offer(packKeys[n],name,'','1,99 €','#single',access(n)));
 if(account.recovery){
  $('#restore').innerHTML='<form class="row"><input type="email" placeholder="Email" required><button class="outline">'+t('Recuperar acceso','Restore access')+'</button></form>';
  $('#restore form').onsubmit=async e=>{
   e.preventDefault();
   try{await api({action:'recover',adult:true,email:$('#restore input').value});$('#body [role=status]').textContent=t('Si hay compras, recibirás un enlace válido durante 15 minutos.','If there are purchases you will receive a link valid for 15 minutes.')}catch{failure()}
  };
 }
 if(account.owned.length){
  const out=document.createElement('button');out.textContent=t('Cerrar sesión','Sign out');
  out.onclick=async()=>{await api({action:'logout'});location.reload()};$('#restore').append(out);
 }
}
function failure(){const msg=$('#body [role=status]');if(msg)msg.textContent=t('No se ha podido verificar la operación.','Could not verify this operation.')}
function review(plan,name,price){
 const review=$('#review');
 review.innerHTML='<h3>'+name+' · '+price+'</h3><label class="consent"><input type="checkbox"> '+t('Soy adulto y quiero probar el pago único por el importe indicado.','I am an adult and want to test the one-time payment shown.')+'</label><button class="cta" disabled>'+t('Probar pago con Stripe','Test Stripe checkout')+'</button>';
 const b=$('#review button');
 $('#review input').onchange=e=>b.disabled=!e.target.checked||!account.ready;
 b.onclick=async()=>{
  b.disabled=true;
  try{const r=await api({action:'checkout',plan,adult:true,lang:en?'en':'es'});location.assign(r.url)}catch{failure();b.disabled=false}
 };
 review.scrollIntoView({block:'nearest'});
}
$('#families').onclick=$('#parents').onclick=families;
(async()=>{
 const hash=location.hash;
 if(/^#(paid=|access=|cancel)/.test(hash))history.replaceState(null,'',location.pathname+location.search);
 try{
  account=await api();
  if(hash.startsWith('#paid=')||hash.startsWith('#access=')){
   const r=await api(hash.startsWith('#paid=')?{action:'confirm',session:hash.slice(6)}:{action:'restore',link:hash.slice(8)});
   account.owned=r.owned;families();
  }
  if(hash==='#cancel')families();
 }catch{if(/^#(paid=|access=)/.test(hash)){families();failure()}}
 packs();record('visit');
})();
