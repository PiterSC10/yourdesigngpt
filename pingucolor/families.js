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
function record(event,id){if(!account.ready)return;fetch('/api/pingu',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'metric',event,id}),keepalive:true}).catch(()=>{})}
function packs(){
 const button=document.createElement('button');
 button.className='outline';
 button.textContent=t('✿ Ver 9 fichas extra gratis','✿ See 9 free bonus sheets');
 button.onclick=()=>showPack(0);
 $('#packs').replaceChildren(button);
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
// The proposed catalogue is separate from the current free inventory.
const rows=[
 ['Dibujos infantiles','Drawings',48,144,300],
 ['Categorías','Categories',12,12,12],
 ['Por categoría','Per category',4,12,25],
 ['Colores','Colours',12,36,60],
 ['Páginas por cuaderno','Pages per book',10,20,50],
 ['Pintar online','Colour online',true,true,true],
 ['Guardar e imprimir','Save and print',true,true,true],
 ['Diplomas','Certificates',true,true,true],
 ['Favoritos','Favourites',true,true,true],
 ['Pinceles especiales','Special brushes',false,true,true],
 ['Personalización avanzada','Advanced customisation',false,true,true],
 ['Purpurina','Glitter',false,false,true],
 ['Descargar colecciones completas','Download full collections',false,false,true]
];
function feature(value){
 if(typeof value==='number')return value;
 return value?'<span class="yes" role="img" aria-label="'+t('Incluido','Included')+'">✓</span>':'<span class="no" role="img" aria-label="'+t('No incluido','Not included')+'">—</span>';
}
function comparison(){
 const lines=rows.map(([es,eng,...values])=>'<tr><th scope="row">'+t(es,eng)+'</th>'+values.map(v=>'<td>'+feature(v)+'</td>').join('')+'</tr>').join('');
 return `<div class="plan-summary">
 <p class="plan-note">${t('Próxima versión · Precios previstos de pago único, sin suscripción. Plus y Premium todavía no están a la venta.','Upcoming release · Planned one-time prices, no subscription. Plus and Premium are not yet on sale.')}</p>
 <table class="plan-grid" aria-label="${t('Comparativa prevista','Planned features')}">
 <thead><tr><th scope="col">${t('Plan previsto','Planned tier')}</th>
 <th scope="col">${t('Gratis','Free')}<b>${t('0 €','€0')}</b></th><th scope="col">Plus<b>${t('3,99 €','€3.99')}</b></th><th scope="col">Premium<b>${t('7,99 €','€7.99')}</b></th></tr></thead>
 <tbody>${lines}</tbody></table>
 <p>${t('Cada plan incluye el anterior. Por ejemplo, en Animales pasarás de 4 dibujos gratis a 12 con Plus o 25 con Premium.','Each plan includes the previous one. For example, Animals will have 4 drawings for free, 12 with Plus or 25 with Premium.')}</p></div>`;
}
function families(){
 openPanel(t('Planes y precios','Plans and pricing'),comparison()+
 '<details class="buy-info"><summary>'+t('¿Cómo funcionará el pago?','How will payment work?')+'</summary><p>'+
 t('Cuando esté disponible, un adulto elegirá el plan, revisará el importe y confirmará el pago en Stripe. Podrá utilizar tarjeta o, en dispositivos compatibles, Apple Pay o Google Pay. Tras la confirmación se desbloquearán los dibujos del plan.','When available, an adult will select a plan, review the price and confirm payment through Stripe using a card or, on compatible devices, Apple Pay or Google Pay. Confirmation will unlock the drawings in that plan.')+
 '</p></details><button class="cta">'+t('Ver dibujos gratis','See free drawings')+'</button>');
 $('#body .cta').onclick=()=>{modal.close();$('#dibujos').scrollIntoView()};
 modal.scrollTop=0;
}
$('#comparison').innerHTML=comparison();
$('#families').onclick=$('#parents').onclick=families;
packs();
