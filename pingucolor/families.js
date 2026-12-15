// The proposed catalogue is separate from the current free inventory.
let shop={};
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
 ['Título personalizado','Custom title',false,true,true],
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
 <p class="plan-note">${shop.ready&&shop.live?t('Pago único, sin suscripción.','One-time payment, no subscription.'):t('Próxima versión · Precios previstos de pago único, sin suscripción. Plus y Premium todavía no están a la venta.','Upcoming release · Planned one-time prices, no subscription. Plus and Premium are not yet on sale.')}</p>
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
 if(shop.ready){
  $('#body').insertAdjacentHTML('beforeend','<section id="testpay"><h3>Stripe · '+(shop.live?t('Pago único','Single payment'):t('Solo pruebas','Test only'))+'</h3><label><input type="checkbox"> '+(shop.live?t('Soy adulto y quiero comprar el plan seleccionado.','I am an adult purchasing the selected plan.'):t('Soy adulto y quiero probar el pago sin cargos reales.','I am an adult testing checkout without real charges.'))+'</label><div class="row"></div><p role="status"></p></section>');
  const status=$('#testpay p'), check=$('#testpay input');
  for(const [plan,price] of [['plus','3,99 €'],['premium','7,99 €']]){
   if(shop.owned.includes(plan)||shop.owned.includes('premium'))continue;
   const btn=document.createElement('button');btn.className='outline';btn.textContent=plan+' · '+price;btn.disabled=true;
   check.addEventListener('change',()=>btn.disabled=!check.checked);
   btn.onclick=async()=>{if(!check.checked)return;btn.disabled=true;
    try{location.assign((await request({action:'checkout',adult:true,plan,lang:en?'en':'es'})).url)}catch{status.textContent=t('Error al iniciar el pago.','Checkout failed.');btn.disabled=false}
   };
   $('#testpay .row').append(btn);
  }
  if(shop.recovery){
   $('#testpay').insertAdjacentHTML('beforeend','<form><input type="email" placeholder="Email" required><button>'+t('Recuperar acceso','Restore access')+'</button></form>');
   $('#testpay form').onsubmit=async e=>{e.preventDefault();
    try{await request({action:'recover',adult:true,email:$('#testpay form input').value});status.textContent=t('Si hay compras, recibirás un enlace por correo.','If you have purchases, check your inbox.')}catch{status.textContent='Error'}
   };
  }
 }
 modal.scrollTop=0;
}
$('#comparison').innerHTML=comparison();
$('#families').onclick=$('#parents').onclick=families;

const read=(k,f)=>{try{return JSON.parse(localStorage.getItem('pc-vip-'+k)??JSON.stringify(f))}catch{return f}};
function store(k,v){try{localStorage.setItem('pc-vip-'+k,JSON.stringify(v))}catch{}}
let tier=0;

const saved=new Set(read('saved',[])), count=()=>[4,12,25][tier],limit=()=>[10,20,50][tier],extraColors=()=>24*tier;
const items=n=>Array.from({length:25},(_,k)=>k<4?n*4+k:ids.length+n*21+k-4);
const allowed=i=>i<ids.length||(i-ids.length)%21<count()-4;
const available=()=>Array.from({length:12},(_,n)=>items(n).slice(0,count())).flat();

const thumbs=new Image(),art=new Map();
thumbs.src='thumbs.webp';

async function request(data){
 const r=await fetch('/api/pingu',data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{cache:'no-store'});
 if(!r.ok)throw Error();
 return r.json();
}
async function loadAccess(){
 await thumbs.decode();
 const hash=location.hash;
 if(/^#(paid|access)=/.test(hash)){
  await request(hash.startsWith('#paid=')?{action:'confirm',session:hash.slice(6)}:{action:'restore',link:hash.slice(8)});
  history.replaceState(null,'',location.pathname+location.search);
 }
 shop=await request();
 const level=shop.preview?read('plan',2):shop.owned.includes('premium')?2:shop.owned.includes('plus')?1:0;
 if((level||shop.preview)&&shop.plates){
  await Promise.all(shop.plates.flatMap((row,n)=>row.map(async(src,j)=>{
   const img=new Image();img.src='data:image/png;base64,'+src;await img.decode();art.set(n*21+j,img);
  })));
 }
 tier=shop.plates&&[0,1,2].includes(level)?level:0;
 $('#preview').hidden=!shop.preview;
 $('#comparison').innerHTML=comparison();
}
const access=loadAccess().catch(()=>{$('#inventory').after(document.createTextNode(t('No se pudo verificar el acceso. Recarga para reintentar.','Unable to check access. Reload to retry.')))}).then(refresh);
for(let n=0;n<12;n++)items(n).slice(4).forEach((i,j)=>names[i]=groups[n]+' · '+(j+5));
function scene(g,i,size){
 const k=i-ids.length,img=art.get(k);
 g.imageSmoothingQuality='high';
 if(img&&allowed(i))g.drawImage(img,size*.045,size*.045,size*.91,size*.91);
 else g.drawImage(thumbs,k%21*64,Math.floor(k/21)*64,64,64,0,0,size,size);
}
function card(parent,i){
 const wrap=document.createElement('div');wrap.className='wrap';parent.append(wrap);
 const open=allowed(i);
 const b=tile(wrap,i,names[i],()=>studio(i));
 if(!open){b.classList.add('locked');b.lastChild.textContent='🔒 '+((i-ids.length)%21<8?'Plus':'Premium');return}
 const star=document.createElement('button');star.className='fav';star.ariaLabel=t('Favorito','Favourite');
 function paint(){star.ariaPressed=String(saved.has(i));star.textContent=saved.has(i)?'♥':'♡'}
 star.onclick=()=>{if(saved.has(i))saved.delete(i);else saved.add(i);store('saved',[...saved]);paint();favorites()};
 paint();wrap.append(star);
}
function favorites(){
 $('#saved').replaceChildren();
 for(const i of saved)if(allowed(i))tile($('#saved'),i,names[i],()=>studio(i));
 if(!$('#saved').children.length)$('#saved').textContent=t('Pulsa ♡ para guardar tus dibujos.','Tap ♡ to save your drawings.');
}
function showChildren(n){
 const parent=$('#pages');
 if(tier===2){
  const download=document.createElement('button');download.className='outline';download.textContent='↓ PDF · 25';
  download.onclick=()=>pdf(download,items(n),groups[n],true);parent.append(download);
 }
 items(n).forEach(i=>card(parent,i));
}
function refresh(){
 const plan=[t('Gratis','Free'),'Plus','Premium'][tier];
 document.querySelectorAll('[data-tier]').forEach(b=>b.ariaPressed=String(Number(b.dataset.tier)===tier));
 $('#inventory').textContent=plan+' · '+available().length+' '+t('láminas','sheets');
 $('.banner p').textContent=t('Hasta '+limit()+' páginas por cuaderno.','Up to '+limit()+' pages per book.');
 favorites();
}
document.querySelectorAll('[data-tier]').forEach(b=>b.onclick=()=>{
 if(!shop.preview)return;
 tier=Number(b.dataset.tier);store('plan',tier);refresh();
 if(!$('#gallery').hidden)gallery(groups.indexOf($('#gallery h2').textContent));
});
