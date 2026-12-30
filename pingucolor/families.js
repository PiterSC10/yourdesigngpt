// The proposed catalogue is separate from the current free inventory.
let shop={};if(en)document.querySelector('#directory').hidden=true;
const rows=[
 ['Fichas totales','Total sheets',8,145,500],['Master Artist','Master Artist',0,0,20],['Mandalas avanzados','Advanced mandalas',0,0,50],['Diplomas por categoría','Category diplomas',0,0,20],['Categorías principales','Main categories',7,12,20],['Por categoría principal','Per main category',1,10,15],['Mandalas','Mandalas',1,1,50],['Kawaii','Kawaii',0,0,50],['Actividades','Activities',0,0,50],['Temporadas','Seasons',0,0,50],['Colores','Colours',216,216,216],['Paletas','Palettes',12,12,12],['Fichas educativas','Learning sheets',0,0,535],['Lápiz, neón y difuminador','Pencil, neon and blend',true,true,true],['Páginas por cuaderno','Book pages',0,20,50],
 ['Pintar, guardar e imprimir','Paint, save and print',true,true,true],['Favoritos y galería local','Favourites and local gallery',true,true,true],['Sin anuncios','Ad free',true,true,true],['Pinceles especiales','Special brushes',true,true,true],['Acceso permanente','Permanent access',false,true,true],['Tonos claros, intensos y metalizados','Light, vivid and metallic colours',true,true,true],['Ejemplo pintado ampliable','Enlargeable colour guide',true,true,true],['Zoom hasta 800 % y desplazamiento','Zoom up to 800% and pan',true,true,true],['Pincel spray','Spray brush',true,true,true],['Rellenos con efectos','Pattern fills',16,16,16],['Edición coleccionista','Collector’s edition',false,false,true],['Colecciones completas','Full collections',false,false,true]];
rows.push(['Nivel avanzado · 24 colecciones','Advanced level · 24 collections',0,0,360],['Estudio para todas las edades','All-ages studio',0,24,121]);
function feature(value){
 if(typeof value==='number')return value;
 return value?'<span class="yes" role="img" aria-label="'+t('Incluido','Included')+'">✓</span>':'<span class="no" role="img" aria-label="'+t('No incluido','Not included')+'">—</span>';
}
rows.push(['Colecciones educativas','Learning collections',0,0,12],['Arcoíris, ceras y acuarela','Rainbow, crayons and watercolour',true,true,true],['Rellenar por color y cuentagotas','Fill by colour and eyedropper',true,true,true],['Texturas, simetría y sellos','Textures, symmetry and stamps',true,true,true],['Color sorpresa y marcos','Random colour and frames',true,true,true]);
const premiumTotal=()=>1516+(shop.masterAvailable?20:0)+(shop.mandalasAvailable?50:0);
rows.push(['Graffiti Studio · 3 estilos, 3 fondos y 1 tren','Graffiti Studio · 3 styles, 3 scenes and 1 train',true,true,true],['Graffiti Studio PRO · catálogo completo','Graffiti Studio PRO · full catalogue',false,false,true]);
function comparison(){
 rows[0][4]=premiumTotal();rows[1][4]=shop.masterAvailable?20:0;rows[2][4]=shop.mandalasAvailable?50:0;
 const action=(plan,label)=>`<button type="button" class="pc-plan-button" data-plan="${plan}" aria-expanded="false" aria-controls="planCheckout" ${shop.ready?"":"disabled"}>${label}</button>`;
 const plus=tier>=1?`<span class="pc-plan-owned">${t("Incluido","Included")}</span>`:action("plus",t("Elegir Plus","Choose Plus"));
 const premium=tier===2?`<span class="pc-plan-owned">${t("Activo","Active")}</span>`:tier===1?action("upgrade",t("Mejorar · 4 €","Upgrade · €4")):action("premium",t("Elegir Premium","Choose Premium"));
 const concise=[0,10,11,22,14,28,12,3,2,rows.length-2,rows.length-1];
 const ordered=[...concise.map(j=>rows[j]),...rows.filter((_,j)=>!concise.includes(j))];
 const lines=ordered.map(([es,eng,...values],i)=>'<tr'+(i>=concise.length?' class="plan-extra" hidden':'')+'><th scope="row">'+t(es,eng)+'</th>'+values.map(v=>'<td>'+feature(v)+'</td>').join('')+'</tr>').join('');
 return `<div class="plan-summary">
 <p class="plan-note">${shop.ready&&shop.live?t('Pago único, sin suscripción.','One-time payment, no subscription.'):t('Pago único, sin suscripción. Las compras aún no están disponibles. Puedes probar 8 fichas gratis.','One-time payment, no subscription. Purchases are not available yet. Try 8 sheets for free.')}</p>
 <table id="pc-plans" class="plan-grid" aria-label="${t('Comparar planes','Compare plans')}">
 <thead><tr><th scope="col">${t('Plan','Plan')}</th>
 <th scope="col">${t('Gratis','Free')}<b>${t('0 €','€0')}</b></th><th scope="col">Plus<b>${t('3,99 €','€3.99')}</b></th><th scope="col">Premium<b>${t('7,99 €','€7.99')}</b></th></tr></thead>
 <tbody>${lines}</tbody><tfoot><tr><th scope="row">${t("Elige tu plan","Choose your plan")}</th><td></td><td>${plus}</td><td>${premium}</td></tr></tfoot></table><button id="pc-more" class="outline" aria-expanded="false" aria-controls="pc-plans">${t("Ver todas las diferencias","Compare all features")}</button>
 <p class="plusPitch">${t('🎁 Plus incluye todo lo de Gratis y el editor completo en las 145 fichas. Si ya tienes Plus, puedes pasar a Premium por 4 €.','🎁 Plus includes everything in Free and the full editor on all 145 sheets. Upgrade from Plus to Premium for €4.')}</p></div>`;
}
let checkoutPending=false;
async function redirectToStripe(plan){
 if(checkoutPending||!shop.ready)throw Error('Checkout unavailable');
 checkoutPending=true;
 try{
  const {url}=await request({action:'checkout',immediate:true,waiver:true,adult:true,plan,lang:en?'en':'es'});
  const target=new URL(url);
  if(target.origin!=='https://checkout.stripe.com'||target.username||target.password)throw Error('Invalid Checkout URL');
  location.assign(target.href);
 }catch(error){checkoutPending=false;throw error}
}
window.addEventListener('pageshow',e=>{
 if(e.persisted&&checkoutPending)location.reload();
});
const planRoutes={plus:'plus',premium:'premium',ampliacion:'upgrade',recuperar:'recover'};
function families(selection){
 if(checkoutPending)return;
 let choice=typeof selection==='string'?selection:'';
 if(!choice){if(modal.open)modal.close();$('#planes').scrollIntoView();return;}
 if(modal.open)modal.close();
 if(tier===1&&choice==='premium')choice='upgrade';
 if((choice==='premium'||choice==='upgrade')&&tier!==2)window.pcTrack?.('premium-intent');
 const checkout=$('#planCheckout');
 checkout.hidden=false;
 $('#comparison').querySelectorAll('[data-plan]').forEach(button=>button.setAttribute('aria-expanded',String(button.dataset.plan===choice)));
 const already=tier===2||tier===1&&choice==='plus';
 const needsPlus=choice==='upgrade'&&tier===0;
 const title=choice==='plus'?'Plus · 3,99 €':choice==='premium'?"Premium · 7,99 €":choice==='upgrade'?'Plus → Premium · 4 €':choice==='recover'?t('Recuperar acceso','Restore access'):'';

 if(choice==='recover'&&shop.recovery){
  checkout.innerHTML=`<article class="pcRestore">
  <button type="button" class="pcExit" aria-label="${t('Cerrar','Close')}">×</button>
  <img src="pinti.png" width="72" height="72" alt="">
  <small>PLUS · PREMIUM</small>
  <h3>${t('Recupera tu acceso','Restore access')}</h3>
  <p>${t('Para familias con una compra o un regalo activado.','For families with a purchase or an activated gift.')}</p>
  <ol><li>✉️ ${t('Tu correo','Email')}</li><li>🔗 ${t('Abre el enlace','Open link')}</li><li>🎨 ${t('¡A pintar!','Colour!')}</li></ol>
  <form><label>${t('Correo del adulto que compró o canjeó el regalo','Email used to buy or redeem the gift')}<input type="email" required maxlength="180" autocomplete="email" autocapitalize="none" placeholder="nombre@ejemplo.com"></label>
  <button class="sendLink">${t('Enviarme el enlace','Send me the link')}</button></form>
  <p role="status" tabindex="-1"></p>
  <button class="retry" hidden>${t('Cambiar correo o reenviar','Change email or resend')}</button>
  <details><summary>${t('¿No llega el correo?','No email?')}</summary>${t('Revisa el correo no deseado y comprueba la dirección. Si recibiste una invitación antigua, abre PinguColor en el navegador donde aún tengas acceso. Si ya no lo tienes, usa el enlace y el código originales una vez y confirma tu correo.','Check spam and the address. For older invitations open PinguColor in your signed-in browser or use the original invitation and code again and confirm your email.')}</details>
  </article>`;
  const form=checkout.querySelector('form'),btn=form.querySelector('button'),input=form.querySelector('input'),status=checkout.querySelector('[role=status]'),retry=checkout.querySelector('.retry');
  checkout.querySelector('.pcExit').onclick=()=>{checkout.hidden=true;checkout.replaceChildren();$('.pc-recovery')?.focus()};
  retry.onclick=()=>{status.textContent='';form.hidden=false;retry.hidden=true;input.focus()};
  form.onsubmit=async e=>{
   e.preventDefault();if(btn.disabled)return;
   btn.disabled=input.disabled=true;status.textContent=t('Un momento…','One moment…');
   try{
    await request({action:'recover',adult:true,email:input.value.trim()});
    form.hidden=true;retry.hidden=false;
    status.textContent=t('📬 Revisa tu correo. Si hay un acceso vinculado, recibirás un enlace personal. Ábrelo en este navegador antes de 15 minutos.','📬 Check your inbox. If you have access, open the personal link in this browser within 15 minutes.');status.focus()
   }catch{status.textContent=t('No hemos podido procesar la solicitud. Inténtalo de nuevo.','We could not process your request. Try again.')}
   finally{btn.disabled=input.disabled=false}
  };
  checkout.scrollIntoView({block:'center'});return
 }
 checkout.innerHTML=
 '<details class="buy-info"><summary>'+t('¿Cómo funciona el pago?','How does payment work?')+'</summary><p>'+
 t('Un adulto elegirá el plan, revisará el importe y confirmará el pago en Stripe. Podrá utilizar tarjeta o, en dispositivos compatibles, Apple Pay o Google Pay. Tras la confirmación se desbloquearán los dibujos del plan.','An adult will select a plan, review the price and confirm payment through Stripe using a card or, on compatible devices, Apple Pay or Google Pay. Confirmation will unlock the drawings in that plan.')+
 '</p></details><button class="outline pc-choice-close">'+t('Cerrar','Close')+'</button>';
 checkout.querySelector('.pc-choice-close').onclick=()=>{checkout.hidden=true;checkout.replaceChildren();$('#comparison').querySelectorAll('[data-plan]').forEach(button=>button.setAttribute('aria-expanded','false'));$('#comparison tfoot').scrollIntoView({block:'center'});};
 const note=document.createElement('section');note.className='pc-choice';
 const label=document.createElement('strong');label.textContent=title||t('Elige tu plan','Choose your plan');
 const msg=document.createElement('p');
 msg.textContent=choice==='recover'?t('Usa el correo de la compra. El enlace caduca en 15 minutos.','Use your purchase email. The link expires in 15 minutes.'):
 already?t('Ya tienes acceso a este plan.','You already have access.'):
 needsPlus?t('Recupera primero tu compra de Plus para pagar solo la diferencia.','Restore Plus first to pay only the difference.'):
 choice==='plus'?t('120 dibujos + 1 mandala + 24 de Navidad y Año Nuevo. Editor completo y cuadernos de hasta 20 páginas.','120 drawings + 1 mandala + 24 Christmas and New Year sheets. Full editor and books of up to 20 pages.'):
 choice?t(premiumTotal()+' fichas, 12 colecciones educativas, 12 paletas con 216 tonos, zoom al 800 %, spray, 16 efectos, cuadernos de hasta 50 páginas, colecciones exclusivas y diplomas de artista.',premiumTotal()+' sheets, 12 educational collections, 12 palettes with 216 shades, 800% zoom, spray, 16 effects, books of up to 50 pages, exclusive collections and artist diplomas.'):
 t('Compara las opciones en familia.','Compare options as a family.');
 note.append(label,msg);
 if(!shop.ready&&choice&&!(shop.recovery&&choice==="recover"))msg.append(' '+t('La tienda está cerrada por ahora.','The store is currently closed.'));
 checkout.prepend(note);
 if(shop.ready||shop.recovery){
  checkout.insertAdjacentHTML('beforeend','<section id="testpay"><h3>Stripe · '+(shop.live?t('Pago único','Single payment'):t('Solo pruebas','Test only'))+'</h3><label><input type="checkbox"> '+(shop.live?t('Soy adulto y quiero comprar el plan seleccionado.','I am an adult purchasing the selected plan.'):t('Soy adulto y quiero probar el pago sin cargos reales.','I am an adult testing checkout without real charges.'))+'</label><div class="row"></div><p role="status"></p></section>');
  $('#testpay .row').insertAdjacentHTML('beforebegin','<label><input id=consent type=checkbox> '+t('Solicito acceso inmediato y reconozco que perderé el derecho de desistimiento cuando comience el suministro.','I request immediate delivery and acknowledge losing my withdrawal right once delivery starts.')+' <a href=info.html#terms target=_blank>'+t('Condiciones','Terms')+'</a></label>');const status=$('#testpay p'), check=$('#testpay input');
  let busy=false;
  const consent=$('#consent'),pay=$('#testpay');
  if(choice)note.after(pay);
  if(!shop.ready||already||needsPlus||choice==='recover'){
   pay.querySelectorAll('h3,label,.row').forEach(el=>el.hidden=true);
  }
  for(const [plan,price] of tier===1?[['upgrade','4 €']]:[['plus','3,99 €'],['premium','7,99 €']]){
   if(!shop.ready||(choice&&choice!==plan)||shop.owned.includes(plan)||shop.owned.includes('premium'))continue;
   const btn=document.createElement('button');btn.className='cta';btn.textContent=t('Continuar a Stripe','Continue to Stripe')+' · '+price;btn.disabled=true;
   const update=()=>btn.disabled=busy||!check.checked||!consent.checked;
   check.addEventListener('change',update);$('#consent').addEventListener('change',update);
   btn.onclick=async()=>{if(!$('#consent').checked){status.textContent=t('Revisa el consentimiento de entrega.','Check delivery consent.');return}if(!check.checked||busy)return;
    busy=true;pay.querySelectorAll('.row button').forEach(b=>b.disabled=true);
    status.textContent=t('Abriendo Stripe…','Opening Stripe…');
    try{await redirectToStripe(plan)}catch{status.textContent=t('No se pudo abrir Stripe. Vuelve a intentarlo.','Could not open Stripe. Try again.');busy=false;check.dispatchEvent(new Event('change'))}
   };
   $('#testpay .row').append(btn);
  }
  if(shop.recovery&&(!shop.ready||!choice||needsPlus||choice==='recover')){
   $('#testpay').insertAdjacentHTML('beforeend','<form><label>'+t('Correo de la compra o del regalo','Purchasing adult’s email')+'<input autocomplete="email" type="email" placeholder="Email" required></label><button>'+t('Recuperar acceso','Restore access')+'</button></form>');
   $('#testpay form').onsubmit=async e=>{e.preventDefault();
    const btn=e.currentTarget.querySelector('button');if(btn.disabled)return;
    btn.disabled=true;status.setAttribute('role','status');status.textContent=t('Buscando tu compra…','Checking your purchase…');
    try{await request({action:'recover',adult:true,email:$('#testpay form input').value.trim()});status.textContent=t('Si hay un acceso vinculado, recibirás un enlace válido durante 15 minutos. Revisa también el correo no deseado.','If you have purchases, check your inbox.')}catch{status.textContent=t('No se pudo enviar el enlace. Comprueba tu conexión e inténtalo otra vez.','Could not send the link. Check your connection and try again.');btn.disabled=false}
   };
  }
 }
 checkout.scrollIntoView({block:'center'});
}
$('#families').onclick=()=>families();

const read=(k,f)=>{try{return JSON.parse(pcFamily.storage.getItem('pc2-'+k)??JSON.stringify(f))}catch{return f}};
function store(k,v){try{pcFamily.storage.setItem('pc2-'+k,JSON.stringify(v))}catch{}}
let tier=0;

const saved=new Set(read('saved',[])),limit=()=>[0,20,50][tier],extraColors=()=>[0,24,204][tier];
const items=n=>Array.from({length:n<20?15:50},(_,j)=>(n<20?n*15:300+(n-20)*50)+j);
const allowed=i=>art.has(i),available=()=>Array.from(art.keys()).sort((a,b)=>a-b);
const thumbs=Array.from({length:5},(_,i)=>{const a=new Image();a.src='preview'+i+'.webp';return a}),art=new Map();
async function request(data){
 const r=await fetch('/api/pingu',data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{cache:'no-store'});
 if(!r.ok)throw Error();
 return r.json();
}
let returnMessage='',unlinked=false;
async function loadAccess(){
 const hash=location.hash;
 if(/^#(paid|access)=/.test(hash)){
  try{const receipt=await request(hash.startsWith('#paid=')?{action:'confirm',session:hash.slice(6)}:{action:'restore',link:hash.slice(8)});
   unlinked=receipt.linked===false;returnMessage=receipt.owned?.length?'ok':'failed';
  }catch{returnMessage='failed'}
  history.replaceState(null,'',location.pathname+location.search);
 }
 shop=await request();if(shop.schoolV2)shop.school=shop.schoolV2;

 tier=shop.owned.includes('premium')?2:shop.owned.includes('plus')?1:0;
 if(!shop.plates||shop.plates.flat().length!==[8,120,500][tier])throw Error();
 if(tier===2&&shop.masterAvailable&&(!Array.isArray(shop.master)||shop.master.length!==20))throw Error('Master Artist unavailable');
 await decode([...shop.plates,...(tier===2&&shop.masterAvailable?[shop.master]:[])]);
 if(tier===1&&!art.has(300)){try{const mandala=shop.freeMandala|| (await (await fetch('sample.json')).json())[20][0];await decode([[mandala]],300)}catch{$('#notice').textContent=t('Recarga para ver el mandala gratis.','Reload to see the free mandala.')}}
 if(tier===2&&shop.mandalasAvailable){
  try{const r=await fetch('/api/pingu?collection=mandalas',{cache:'no-store'});if(!r.ok)throw Error();const v=await r.json();if(v.mandalas?.length!==50)throw Error();await decode([v.mandalas],520);}
  catch{ $('#notice').textContent=t('No se pudieron cargar los mandalas avanzados. Vuelve a cargar para intentarlo.','Advanced mandalas could not load. Reload to try again.');}
 }
}
const packed=new Map(),preparing=new Map();
async function ensureArt(ids){
 for(const i of ids){
  const item=art.get(i);
  if(item?.ink){await pcInk(i);continue}
  if(item?.edition){const base=pcSourceFor(i);if(base!=null)await ensureArt([base]);continue}
  if(item?.lesson===3)await loadFlag(item.fields[2]);
  if(item?.lesson===6||item?.lesson===9)await ensureArt([+item.fields[2]]);
  if(!packed.has(i))continue;
  if(!preparing.has(i))preparing.set(i,decode([[packed.get(i)]],i,true).then(()=>packed.delete(i)).finally(()=>preparing.delete(i)));
  await preparing.get(i)
 }
}
async function decode(rows,offset=null,force=false){
 const jobs=rows.flatMap((row,n)=>row.map((src,j)=>[offset===null?items(n)[j]:offset+j,src]));
 async function next(){
  while(jobs.length){
   const [id,src]=jobs.pop();
   if(!force&&id<500&&![0,15,30,45,60,75,90,300].includes(id)){
    packed.set(id,src);art.set(id,null);continue
   }
   const bytes=Uint8Array.from(atob(src.slice(1)),c=>c.charCodeAt(0));
   const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
   const raw=await new Response(stream).text();
   if(src.startsWith('!'))art.set(id,raw);
   else{
    const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(raw.replaceAll('r="undefined"','r="14"').replace('stroke-width="4"','stroke-width="6"'));
    await img.decode();art.set(id,img)
   }
  }
 }
 await Promise.all(Array.from({length:6},next));
}
const hiddenWorks=new Set([...read('hide-work',[]),...read('hide-check',[])]);store('hide-work',[...hiddenWorks]);store('hide-check',[]);
const museumIds=new Set(),baseMuseum=()=>available().filter(artworkDone);
let noteTimer;
function ping(message){
 document.querySelectorAll('.pc-toast').forEach(n=>n.remove());
 const el=document.createElement('div');el.className='pc-toast';el.setAttribute('role','status');
 (modal.open?modal:document.body).append(el);el.textContent=message;
 clearTimeout(noteTimer);noteTimer=setTimeout(()=>el.remove(),2900)
}
function updatePersonal(){
 const museum=$('#myMuseumCount'),fav=$('#myFavCount');
 if(museum)museum.textContent=Array.from(museumIds).filter(i=>!hiddenWorks.has(i)).length;
 document.dispatchEvent(new Event('pcProgress'));if(fav)fav.textContent=Array.from(saved).filter(allowed).length;
}
function celebrate(i){
 museumIds.add(i);refreshArtworkBadges(i);updatePersonal();
 const diploma=i<300&&categoryCount(Math.floor(i/15))===15;
 if(diploma||i>=500&&i<520&&masterDone.size===20||i>=520&&mandalaDone.size===50)pcParty();
 if(i>=520&&i<570&&pcMandalaReady())return ping(t('🏅 ¡Maestro del Color! Tu diploma está listo.','🏅 Master of Colour! Your diploma is ready.'));
 if(diploma&&pcGrandReady())return ping(t('👑 ¡20 de 20! Abre tu certificado final en Mis grandes logros.','👑 20 of 20! Open your final certificate in My achievements.'));
 if(i>=500&&i<520&&pcArtistReady())return ping(t('🏅 ¡Has ganado el diploma Master Artist!','🏅 You earned the Master Artist diploma!'));
 ping(diploma?t('🏆 ¡Diploma conseguido! Mira tus logros.','🏆 Diploma earned! Check your achievements.'):t('🌟 ¡Obra terminada!','🌟 Artwork complete!'))
}
function museumToggle(i){
 const hide=!hiddenWorks.has(i);
 if(hide)hiddenWorks.add(i);else hiddenWorks.delete(i);
 store('hide-work',[...hiddenWorks]);refreshArtworkBadges(i);updatePersonal();
 if($('#works')&&modal.open)showMuseum();
 ping(hide?t('Toca el ✓ gris de la ficha para devolverla.','Tap the grey ✓ to bring it back.'):t('🖼️ ¡De vuelta en tu museo!','🖼️ Back in your museum!'))
}
function decorateCard(el,i){
 if(!el.parentElement)return;
 let host=el.parentElement;
 if(!host.classList.contains('pc-card')){
  const w=document.createElement('div');w.className='pc-card';el.before(w);w.append(el);host=w
 }
 function tool(cls,label,symbol,pressed,click){
  let b=host.querySelector('.'+cls);
  if(!b){b=document.createElement('button');b.type='button';b.className=cls;host.append(b)}
  b.textContent=symbol;b.title=label;b.setAttribute('aria-label',label+' · '+names[i]);b.setAttribute('aria-pressed',String(pressed));b.onclick=click;return b
 }
 const fav=saved.has(i);
 tool('pc-heart',fav?t('Quitar de favoritos','Remove favourite'):t('Añadir a favoritos','Add favourite'),fav?'♥':'♡',fav,()=>{
  if(fav)saved.delete(i);else saved.add(i);store('saved',[...saved]);refreshArtworkBadges(i);updatePersonal();
  if(!$('#collections').hidden)favorites();
  ping(fav?t('Quitado de favoritos','Removed from favourites'):t('♥ ¡En tus favoritos!','♥ Added to favourites!'))
 });
 const member=museumIds.has(i);
 if(!member)host.querySelector('.pc-check')?.remove();
 else{
  const on=!hiddenWorks.has(i);
  tool('pc-check',on?t('Quitar de Mi museo','Remove from My museum'):t('Volver a Mi museo','Restore to My museum'),'✓',on,()=>museumToggle(i))
 }
}

function card(parent,i){
 const wrap=document.createElement('div');wrap.className='wrap';parent.append(wrap);
 const open=allowed(i);
 const rank=Math.min(2,Math.floor((i<300?i%15:(i-300)%50)/(i<300?5:17)));const b=tile(wrap,i,names[i]+' · '+t(['4+ Fácil','6+ Medio','9+ Difícil'],['4+ Easy','6+ Medium','9+ Hard'])[rank],()=>studio(i));
 if(!open){
  const plus=i<180&&i%15<10;
  b.onclick=()=>families(plus?'plus':'premium');b.classList.add('locked');
  b.lastChild.textContent='🔒 '+names[i]+' · '+(plus?'Plus':'Premium');return
 }

}
function favorites(){
 $('#saved').replaceChildren();
 for(const i of saved)if(allowed(i))tile($('#saved'),i,names[i],()=>studio(i));
 if(!$('#saved').children.length)$('#saved').textContent=t('Pulsa ♡ para guardar tus dibujos.','Tap ♡ to save your drawings.');
}
function showChildren(n){
 const parent=$('#pages');
 if(tier===2){
  const download=document.createElement('button');download.className='outline';download.textContent='↓ PDF · ';
  download.textContent+=items(n).length;download.onclick=()=>pcPreview(download,items(n),groups[n],true);parent.append(download);
 }
 items(n).forEach(i=>card(parent,i));
}
const special=Array.from({length:84},(_,i)=>{
 const c=canvas(1).getContext('2d');c.fillStyle='hsl('+(i%28)*360/28+' '+(i<28?'100% 52%':i<56?'86% 82%':'27% 56%')+')';return c.fillStyle.slice(1)
});
function gallery(n){
 panels.forEach(key=>$('#'+key).hidden=true);
 $('#gallery').hidden=false;$('#gallery h2').textContent=groups[n];
 const icon=iconIDs[n],source=thumbs[Math.floor(icon/100)],face=$('#gallery .pcFace');
 $('#gallery').style.setProperty('--light','hsl('+huesV3[n]+' 95% 70%)');
 face.replaceChildren();
 if(source?.naturalWidth){
  const pic=canvas(168);pic.getContext('2d').drawImage(source,icon%10*168,Math.floor(icon%100/10)*168,168,168,0,0,168,168);
  face.append(colourGuide(pic,icon,168))
 }else face.textContent='🎨';
 const pages=$('#pages');pages.replaceChildren();
 const share=document.createElement('button');share.className='outline';share.textContent=t('Compartir colección','Share collection');
 share.onclick=async()=>{const url=location.origin+location.pathname+'?category='+n+(en?'&lang=en':'');try{if(navigator.share)await navigator.share({title:'PinguColor · '+groups[n],text:'PinguColor · '+groups[n],url});else{await navigator.clipboard.writeText(url);share.textContent=t('Enlace copiado','Link copied')}}catch{share.textContent=url}};
 $('#pcLevelTabs')?.remove();
 const tabs=document.createElement('div');tabs.id='pcLevelTabs';pages.before(tabs);
 function choose(extra){
  pages.replaceChildren();
  tabs.children[0].setAttribute('aria-pressed',String(!extra));tabs.children[1].setAttribute('aria-pressed',String(extra));
  if(extra){$('#categoryProgress')?.remove();$('#pcGalleryPlan')?.remove();pcEditionGrid(pages,1150+n*15)}
  else{pages.append(share);showChildren(n);categoryProgress(n)}
 }
 pcButton(tabs,t('Colección','Collection')+' · '+items(n).length,()=>choose(false));
 pcButton(tabs,t('✦ Avanzado · 15','✦ Advanced · 15'),()=>choose(true));
 choose(false);$('#gallery').scrollIntoView()
}
function extras(c,i){
 const add=(name,action)=>{const b=document.createElement('button');b.textContent=name;b.onclick=action;$('.controls').append(b)};
 add(t('Guardar en este dispositivo','Save on device'),e=>{
 try{pcFamily.storage.setItem('pc2-work-'+i,c.toDataURL('image/webp',.94));ping(t('Dibujo guardado en este dispositivo.','Drawing saved on this device.'));e.target.textContent='✓ '+t('Guardado','Saved')}catch{alert(t('Sin espacio. Guarda en PNG.','Storage full. Save a PNG.'))}});
 add(t('Tarjeta de cumpleaños','Birthday card'),()=>{
 const a=canvas(1200);a.height=1500;const g=a.getContext('2d');g.fillStyle='#fff4cb';g.fillRect(0,0,1200,1500);g.fillStyle='#5e249a';g.textAlign='center';g.font='86px F';g.fillText(t('¡Feliz cumpleaños!','Happy birthday!'),600,130,1100);g.drawImage(c,70,200,1060,1060);g.fillText($('#title').value||'PinguColor',600,1400,1100);const link=document.createElement('a');link.download='PinguColor.png';link.href=a.toDataURL();link.click()});
 add(t('Compartir dibujo','Share drawing'),()=>c.toBlob(async b=>{const files=[new File([b],'PinguColor.png',{type:'image/png'})];if(navigator.canShare?.({files})){try{await navigator.share({title:'PinguColor',files})}catch{}}else $('#png').click()}));
 if(i>=300&&i<350||i>=520&&i<570)add(t('Modo relax','Relax mode'),()=>modal.classList.toggle('relax'));
 
}
modal.addEventListener('close',()=>modal.classList.remove('relax'));
$('#museum').onclick=showMuseum;
function showMuseum(){
 openPanel(t('Mi museo','My museum'),'<p class="works-note">'+t('Toca ✓ para quitar una obra. Toca el ✓ gris de la ficha para devolverla. Tus dibujos y diplomas se conservan.','Tap ✓ to remove a picture. Tap the grey ✓ on its card to bring it back. Your artwork and awards are safe.')+'</p><div id="works" class="grid"></div>');
 const list=$('#works');
 for(const i of museumIds){
  if(hiddenWorks.has(i))continue;
  const src=savedArtwork(i);
  const wrap=document.createElement('div');wrap.className='work-entry';
  const card=document.createElement('button');card.className='tile';card.type='button';
  if(src){const img=new Image();img.src=src;img.alt='';img.loading='lazy';card.append(img)}
  else {
   const pic=picture(i,220);card.append(pic);
   if(art.get(i)?.lesson===3&&!pcFlags.has(art.get(i).fields[2]))ensureArt([i]).then(()=>{if(pic.isConnected)pic.replaceWith(picture(i,220))}).catch(()=>{})
  }
  const label=document.createElement('span');label.textContent=names[i]+(!src?' · '+t('Ficha terminada','Finished sheet'):'');card.append(label);card.onclick=()=>studio(i);wrap.append(card);list.append(wrap);artworkBadge(card,i);
  if(src){
   const actions=document.createElement('div');actions.className='work-actions';
   const a=document.createElement('a');a.href=src;a.download='PinguColor.webp';a.textContent=t('Descargar','Download');
   const del=document.createElement('button');del.type='button';del.textContent=t('Eliminar copia','Delete copy');
   del.onclick=()=>{if(confirm(t('¿Borrar la copia guardada? El progreso de la ficha se conserva.','Delete the saved copy? Sheet progress is kept.'))){try{pcFamily.storage.removeItem('pc2-work-'+i);if(!artworkDone(i))museumIds.delete(i);refreshArtworkBadges(i);updatePersonal();showMuseum()}catch{}}};
   actions.append(a,del);wrap.append(actions);
  }
  list.append(wrap);
 }
 if(!list.children.length)list.textContent=t('Termina una obra o toca el ✓ gris en una ficha terminada.','Finish a picture or tap the grey ✓ on a finished sheet.');
};
let music,timer;
$('#music').onclick=async()=>{
 if(timer){clearInterval(timer);timer=null;await music.close();$('#music').ariaPressed='false';return}
 music=new AudioContext();await music.resume();let j=0;
 function note(){const o=music.createOscillator(),v=music.createGain(),now=music.currentTime;o.frequency.value=[261.63,392,329.63,493.88,440,329.63,293.66,392][j++%8];v.gain.setValueAtTime(0,now);v.gain.linearRampToValueAtTime(.047,now+.22);v.gain.exponentialRampToValueAtTime(.0001,now+3);o.connect(v).connect(music.destination);o.start();o.stop(now+3)}
 note();timer=setInterval(note,950);$('#music').ariaPressed='true'
};
async function start(){
 const images=Promise.allSettled(thumbs.map(a=>a.decode()));
 try{await loadAccess()}catch{packed.clear();art.clear();tier=0;shop={};art.clear();await decode(await (await fetch('sample.json')).json());$('#notice').textContent=t('Modo gratuito. Si has comprado, recupera el acceso en Planes cuando tengas conexión.','Free mode. Restore your purchase under Plans when connected.')}
 await images;
 if(tier){
  const open=document.querySelector('.hero .cta');
  open.textContent=t('Ver mis dibujos','My drawings');open.href='#dibujos';
 }
 if(location.hash==='#cancel')$('#notice').textContent=t('Compra cancelada.','Purchase cancelled.');
 school();
 pcSetupEditions();
 $('#inventory').textContent=[t('Gratis','Free'),'Plus','Premium'][tier]+' · '+art.size+' '+t('fichas','sheets');
 $('#comparison').innerHTML=comparison();
 $('#pc-more').onclick=e=>{
  const btn=e.currentTarget,expand=btn.getAttribute('aria-expanded')!=='true';
  document.querySelectorAll('.plan-extra').forEach(row=>row.hidden=!expand);
  btn.setAttribute('aria-expanded',String(expand));
  btn.textContent=expand?t('Ver resumen','Show summary'):t('Ver todas las diferencias','Compare all features');
  $('#pc-plans').scrollIntoView({block:'start'})
 };
 $('#comparison').querySelectorAll('[data-plan]').forEach(button=>button.onclick=()=>families(button.dataset.plan));
 if(shop.recovery){
  const recovery=document.createElement('a');recovery.className='pc-recovery';recovery.href='#recuperar';
  recovery.innerHTML='<span>🔑 '+t('¿Ya tienes Plus o Premium?','Already have Plus or Premium?')+'</span><b>'+t('Recuperar acceso','Restore access')+' →</b>';
  recovery.onclick=e=>{e.preventDefault();families('recover')};
  $('#comparison').append(recovery);
 }
 $('.banner p').textContent=t('Plus · 20 páginas. Premium · 50 páginas.','Plus · 20 pages. Premium · 50 pages.');
 groups.forEach((name,n)=>{
 const seq=items(n),i=seq[0];
 seq.forEach((id,j)=>names[id]=(n===22?[t('Laberinto','Maze'),t('Laberinto','Maze'),t('Calcula','Calculate'),t('Cuenta','Count'),t('Completa','Complete')][Math.floor(j/10)]:name)+' · '+(j+1));

 });
 masterNames.forEach((v,j)=>names[500+j]=t(...v));mandalaNames.forEach((v,j)=>names[520+j]=t(...(pcVintage(520+j)?pcOldNames[j]:v)));homeV3();
 $('#giftRedeemButton').hidden=!shop.giftReady;
 $('#giftRedeemButton').onclick=giftDialog;
 $('.launch h2').textContent=t(premiumTotal()+' fichas creativas por descubrir',premiumTotal()+' creative sheets to discover');$('.launch p').textContent=t('500 originales · 481 fichas de estudio · 535 educativas'+(shop.masterAvailable?' · 20 retos Master Artist':'')+(shop.mandalasAvailable?' · 50 mandalas avanzados':'')+'.','500 original · 481 studio sheets · 535 learning sheets'+(shop.masterAvailable?' · 20 Master Artist challenges':'')+(shop.mandalasAvailable?' · 50 advanced mandalas':'')+'.');
 const first=pcDemoIds.filter(allowed);
 first.forEach(i=>tile($('#free'),i,names[i],()=>studio(i)));
 $('#dice').onclick=()=>studio(available()[Math.floor(Math.random()*art.size)]);
 $('#challenge').onclick=()=>{const w=Math.floor((Date.now()+259200000)/604800000);studio(available()[w%art.size]);$('#heading').textContent=t('Reto · ','Challenge · ')+t(['Usa solo tres colores','Pinta con tonos fríos','Inventa un animal dorado','Pinta al atardecer'],['Use three colours','Try cool colours','Imagine a golden animal','Paint at sunset'])[w%4]};
 $('#book').onclick=$('#make').onclick=book;
 function route(){
  const key=location.hash.slice(1);
  if(key==='guia')return pcHelp();
  if(panels.includes(key))return showV3(key);
  if(key==='pcEditions'&&!$('#pcEditionList').childElementCount)$('#pcEditionTabs button').click();
  if(['world','dibujos','planes','samples','pcEditions'].includes(key))$('#'+key).scrollIntoView();
  if(key.startsWith('gift='))giftDialog(key.slice(5));
  else if(Object.hasOwn(planRoutes,key))families(planRoutes[key]);
  else if(key==='cancel'||returnMessage){
   const ok=returnMessage==='ok'&&tier>0;
   const message=key==='cancel'?t('Compra cancelada','Purchase cancelled'):ok?t('Acceso confirmado','Access confirmed'):t('No se pudo verificar el acceso','Could not verify access');
   openPanel(message,'<p>'+(ok?$('#inventory').textContent+(unlinked?t(' · Guarda tu invitación. No se pudo vincular el correo todavía.',' · Keep your invitation. Email linking is pending.'):''):key==='cancel'?t('Conservas tu plan actual.','You keep your current plan.'):t('Solicita otro enlace para tu compra o regalo.','If you paid, restore access by email before buying again.'))+'</p><button class="cta">'+(ok?t('Ver dibujos','See drawings'):key==='cancel'?t('Volver a los planes','Back to plans'):t('Recuperar acceso','Restore access'))+'</button>');
   $('#body .cta').onclick=()=>{if(ok){modal.close();$('#dibujos').scrollIntoView()}else families(key==='cancel'?'':'recover')};
   returnMessage='';
  }
 }
 pcFamily.init();
 await window.pintiReady;
 window.addEventListener('hashchange',route);route();
 const cat=new URLSearchParams(location.search).get('category');if(!modal.open&&cat!==null&&groups[+cat])gallery(+cat);
}
const huesV3=[332,164,205,283,45,146,265,190,25,220,349,180,355,32,271,211,313,155,40,198,265,342,42,158];
const iconIDs=[0,16,30,45,60,75,90,105,126,135,150,165,180,195,210,225,240,255,270,286,300,350,410,450];
const lockV3='<svg width="16" height="18" viewBox="0 0 20 22" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 10V7a5 5 0 0110 0v3"/><rect x="2" y="9" width="16" height="11" rx="3" fill="currentColor"/><path d="M10 13v4" stroke="#38205a"/></svg>';
function vCard(parent,title,sub,hue,icon,action,locked=false,tag=''){
 const b=document.createElement('button');b.type='button';b.style.setProperty('--h',hue);
 b.setAttribute('aria-label',[title,sub,tag,locked?t('Bloqueado','Locked'):''].filter(Boolean).join(' · '));
 b.innerHTML='<span class="lesson-sky" aria-hidden="true">'+(tag?'<span class="v-tag">'+tag+'</span>':'')+'<span class="lesson-art medallion"></span><span class="lesson-state">'+(locked?lockV3:'→')+'</span></span><span class="lesson-name"></span><span class="lesson-count"></span>';
 b.querySelector('.lesson-name').textContent=title;b.querySelector('.lesson-count').textContent=sub;
 const face=b.querySelector('.medallion');
 if(typeof icon==='number'){
  const img=canvas(168),id=iconIDs[icon],ctx=img.getContext('2d');if(thumbs[Math.floor(id/100)].naturalWidth)ctx.drawImage(thumbs[Math.floor(id/100)],id%10*168,Math.floor(id%100/10)*168,168,168,0,0,168,168);
  face.append(colourGuide(img,id,168))
 }else face.innerHTML=icon;
 b.onclick=action;parent.append(b);return b
}
function prizeCup(n){
 const id='pcGold'+n;
 return `<svg viewBox="0 0 160 145" aria-hidden="true"><defs><linearGradient id="${id}"><stop stop-color="#aa4709"/><stop offset=".18" stop-color="#ffbf27"/><stop offset=".36" stop-color="#fffab4"/><stop offset=".62" stop-color="#ffce34"/><stop offset=".84" stop-color="#dc7508"/><stop offset="1" stop-color="#fff289"/></linearGradient></defs>
 <g fill="url(#${id})" stroke="#984813" stroke-width="2" stroke-linejoin="round">
 <path fill="none" stroke="url(#${id})" stroke-width="9" d="M47 29H16Q14 71 60 74M113 29H144Q146 71 100 74"/>
 <path d="M72 78H88Q82 109 105 112H55Q78 109 72 78"/>
 <path d="M34 17H126C126 118 34 118 34 17Z"/>
 <rect x="29" y="12" width="102" height="12" rx="6"/><path d="M45 31Q46 55 56 65" stroke="#fffad5" stroke-width="5" stroke-linecap="round" fill="none"/>
 <path d="M80 30L86 44L102 45L90 56L94 71L80 63L66 71L70 56L58 45L74 44Z" fill="#fff5a8" stroke="#e28c16"/>
 <rect x="47" y="108" width="66" height="10" rx="5"/><rect x="34" y="116" width="92" height="24" rx="5" fill="#542255"/><rect x="43" y="120" width="74" height="16" rx="4"/>
 </g><path d="M127 1L130 12L142 15L130 18L127 30L124 18L113 15L124 12Z" fill="white"/></svg>`
}
function awardsV3(){
 const list=$('#categoryAwardList');list.replaceChildren();
 const locked=tier!==2,counts=groups.slice(0,20).map((_,n)=>locked?0:categoryCount(n));
 const completed=counts.filter(x=>x===15).length;
 const order=counts.map((_,n)=>n).sort((a,b)=>Number(counts[b]===15)-Number(counts[a]===15));
 for(const n of order){
  const value=counts[n],done=value===15;
  const card=document.createElement('div');card.className='pcPrize'+(done?' earned':'');
  const b=document.createElement('button');b.type='button';b.className='pcOpenGroup';
  const percent=Math.floor(value*100/15);
  b.ariaLabel=groups[n]+' · '+percent+' % · '+t('Abrir colección','Open collection');
  b.innerHTML='<span class="pcStand" aria-hidden="true">'+(done?prizeCup(n):'<span class="pcCoin"></span>')+'</span><span class="pcPlate"><strong>'+groups[n]+'</strong><progress max="15" value="'+value+'"></progress><span>'+value+'/15 · '+percent+' %</span></span>';
  if(!done){
   const coin=b.querySelector('.pcCoin'),id=15*n,src=thumbs[Math.floor(id/100)],im=canvas(168);
   if(src?.naturalWidth){im.getContext('2d').drawImage(src,id%10*168,Math.floor(id%100/10)*168,168,168,0,0,168,168);coin.append(colourGuide(im,id,168))}
   coin.style.setProperty('--progress',value*24+'deg');
  }
  b.onclick=()=>gallery(n);card.append(b);
  const cert=pcButton(card,(done?'🏅 ':'🔒 ')+t('Diploma','Award'),()=>categoryAward(n),'pcClaim');
  cert.disabled=!done;cert.ariaLabel=t('Diploma de ','Award for ')+groups[n];
  pcButton(card,t("Vista previa","Preview"),()=>pcGallery(n),"pcMiniSample");
  list.append(card)

 }
 updateJourney();
 $('#categoryAwardCount').textContent='🏆 '+completed+' / 20 '+t('diplomas','awards');
 $('#pcFinals').hidden=false;
 pcGoal($('#pcFlagPlace'),'flags',pcFlagCount(),195);
 pcGoal($('#pcGrandPlace'),'grand',completed,20);
 if(shop.masterAvailable)pcGoal($('#pcArtistPlace'),'artist',masterDone.size,20);
 if(shop.mandalasAvailable)pcGoal($('#pcMandalaPlace'),'mandala',mandalaDone.size,50);
}
function pcGoalSample(kind,title){
 if(typeof kind==='number')return pcGallery(kind);
 const d=popPC(t('Muestra · ','Sample · ')+title);
  const stage=document.createElement('div');stage.className='pcMockStage';
  stage.innerHTML='<div class="pcMockSheet"><div class="pcMockBrand" role="img" aria-label="PinguColor"></div><div class="pcMockBird" role="img" aria-label="PinguColor"></div><div class="pcMockCopy"><small>✦ PREMIUM ✦</small>'+t('Máster<br>PinguColor','PinguColor<br>Master')+'<i>✦ ★ ✦</i></div><div class="pcMockSeal">★</div><div class="pcMockTag">'+t('MUESTRA','SAMPLE')+'</div></div>';
  if(kind==='flags')stage.classList.add('pcWorldSample');
  const credit=document.createElement('div');credit.className='pcMockCredit';credit.textContent=pcIssueLine();stage.firstChild.append(credit);
  stage.querySelector('.pcMockCopy').replaceChildren(stage.querySelector('small'),document.createTextNode(title));
  const note=document.createElement('p');
  note.textContent=kind==='flags'?t('Completa las 195 banderas para descubrir tu certificado de Gran Explorador del Mundo.','Finish all 195 flags to reveal your Great World Explorer certificate.'):kind==='grand'?t('Consigue los 20 diplomas de las 300 fichas para descubrir tu certificado final.','Earn 20 diplomas across 300 drawings to reveal the final certificate.'):kind==='artist'?t('Completa los 20 retos Master Artist para descubrir tu diploma.','Finish all 20 Master Artist challenges to reveal your diploma.'):t('Completa los 50 mandalas mágicos para descubrir tu diploma.','Finish all 50 magic mandalas to reveal your diploma.');
  d.append(stage,note)
}
function pcGoal(box,kind,amount,max){
 const grand=kind==='grand',artist=kind==='artist',mandala=kind==='mandala';
 const flags=kind==='flags';
 const title=flags?t('Gran Explorador del Mundo','Great World Explorer'):grand?t('Máster PinguColor','PinguColor Master'):artist?'Master Artist':mandala?t('Maestro del Color','Master of Colour'):groups[kind];
 const count=tier===2?amount:0,percent=Math.floor(count*100/max);
 const won=tier===2&&count===max&&(flags?pcExplorerReady():grand?pcGrandReady():artist?pcArtistReady():mandala?pcMandalaReady():categoryCount(kind)===15);
 box.hidden=false;box.className='pcGoal';
 box.innerHTML='<div class="pcScore"><b></b><span aria-live="polite"></span></div><div class="pcTrack" role="progressbar" aria-valuemin="0"><i></i></div><div class="pcControls"></div>';
 box.querySelector('b').textContent=title;
 box.querySelector('span').textContent=count+'/'+max+' · '+percent+' %';
 const bar=box.querySelector('.pcTrack');bar.setAttribute('aria-valuenow',count);bar.setAttribute('aria-valuemax',max);bar.setAttribute('aria-label',title);bar.firstChild.style.width=percent+'%';
 const buttons=box.querySelector('.pcControls');
 pcButton(buttons,t('✦ Vista previa','✦ Preview'),()=>pcGoalSample(kind,title),'pcPreviewTab');
 const earn=pcButton(buttons,(won?'🏅 ':'🔒 ')+(flags?t('Certificado','Certificate'):grand?t('Certificado final','Final certificate'):won?t('Abrir diploma','Open diploma'):t('Diploma','Diploma')),()=>pcAwardEditor(kind),'pcEarn');
 earn.disabled=!won;
 if(box.id==='masterProgressWrap'||box.id==='mandalaProgressWrap'||grand)earn.id=grand?'categoryGrand':artist?'masterDiploma':'mandalaDiploma';
 if(grand||mandala&&count>=25&&count<50){
  const hint=document.createElement('div');hint.className='pcHalf';
  hint.textContent=grand?(tier===2?categoryDone.size:0)+'/300 '+t('dibujos · 20 diplomas para el certificado final','drawings · 20 diplomas for the final certificate'):t('🏅 Medalla de mitad de camino','🏅 Halfway medal');box.append(hint)
 }

}
const panels=['categoryAwards','school','masterCollection','advancedMandalas','collections'];
function showV3(id){
 for(const key of panels)$('#'+key).hidden=key!==id;
 $('#gallery').hidden=true;
 if(id==='masterCollection'&&!$('#masterCards').childElementCount)masterInit();
 if(id==='advancedMandalas'&&!$('#mandalaCards').childElementCount){
  advancedInit();$('.pcRosette').replaceChildren(colourGuide(pcMagic(canvas(550),0),520,550))
 }
 if(id==='categoryAwards')categoryAwardsInit();
 if(id==='collections')favorites();
 const panel=$('#'+id);if(!panel)return;

 panel.scrollIntoView({block:'start'})
}
function deckV3(page=0){
 const deck=$('#groups');deck.replaceChildren();
 for(let n=page*8;n<page*8+8;n++){
  const seq=items(n),have=seq.filter(allowed).length;
  vCard(deck,groups[n],seq.length+t(' dibujos · 15 extra',' drawings · 15 extra'),huesV3[n],n,()=>gallery(n),!have)
 }
 const nav=$('#pageV3');nav.replaceChildren();nav.setAttribute('role','navigation');nav.ariaLabel=t('Páginas de colecciones','Collection pages');
 function go(j){
  if(j<0||j>2||j===page)return;
  deckV3(j);$('#dibujos').scrollIntoView({block:'start'});
  nav.querySelector('[aria-pressed=true]').focus({preventScroll:true})
 }
 function add(label,j,aria){
  const btn=document.createElement('button');btn.type='button';btn.textContent=label;btn.disabled=j<0||j>2;btn.onclick=()=>go(j);
  if(aria){btn.ariaLabel=aria;btn.className='pcDir'}else btn.setAttribute('aria-pressed',String(j===page));
  nav.append(btn)
 }
 add('‹',page-1,t('Página anterior','Previous page'));
 for(let j=0;j<3;j++)add((8*j+1)+'–'+(8*j+8),j);
 add('›',page+1,t('Página siguiente','Next page'));
 nav.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();go(page+(e.key==='ArrowRight'?1:-1))}}
 let x,y;
 nav.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY};
 nav.ontouchend=e=>{let dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-y)*1.6)go(page+(dx<0?1:-1))};

}
function updateJourney(){
 const bar=$('#pc-journey');if(!bar||tier!==2)return;
 const count=categoryDone.size,total=Array.from({length:20},(_,i)=>categoryCount(i)).filter(n=>n===15).length;
 const cabinet=$('#pcCabinet');
 if(cabinet){
  cabinet.querySelector('.lesson-sky').classList.toggle('pcWon',total>0||masterDone.size===20||mandalaDone.size>=25);
  cabinet.querySelector('.lesson-count').textContent=total+'/20 '+t('diplomas','awards')
 }
 bar.innerHTML='<span>🎨 '+count+'/300 '+t('obras','artworks')+'</span><progress aria-label="'+t('Obras terminadas','Finished artwork')+'" value="'+count+'" max="300"></progress><span>🏆 '+total+'/20 '+t('diplomas','awards')+'</span>';
}
function homeV3(){
 deckV3();
 const deck=$('#worldList');
 baseMuseum().forEach(i=>museumIds.add(i));updatePersonal();document.querySelectorAll("[data-artwork-id]").forEach(el=>artworkBadge(el,+el.dataset.artworkId));pcPersonal();pcShowcase();
 $('#myMuseum').onclick=()=>$('#museum').click();
 $('#myFamily').onclick=()=>families();
 $('#myFamily').hidden=tier===2;
 for(const [id,target] of [['pcEntryMandala','pcWorldMandalas'],['pcEntryLearn','pcWorldLearn']]){const link=$('#'+id);if(link)link.onclick=e=>{const targetButton=$('#'+target);if(targetButton){e.preventDefault();targetButton.click()}}}
 for(const id of ['pcEntryPremium','pcStudioUpgradeCTA']){const button=$('#'+id);if(button){button.hidden=tier===2;button.textContent=tier===1?t('Mejorar a Premium · 4 €','Upgrade to Premium · €4'):t('Desbloquear Premium · 7,99 €','Unlock Premium · €7.99');button.onclick=()=>families('premium')}}
 if(tier===2){const label=$('#pcStreet .pcPitch small');if(label)label.textContent=t('TALLER PREMIUM','PREMIUM WORKSHOP');const desc=$('#pcStreet .pcDemoInfo');if(desc)desc.textContent=t('Todos los fondos, letras, trenes y efectos desbloqueados.','All scenes, letters, trains and effects unlocked.');const start=$('#pcStreet .dreamStart');if(start)start.textContent=t('Entrar a pintar →','Start painting →')}
 if(tier===2){
  deck.insertAdjacentHTML('beforebegin','<button type="button" id="pc-journey"></button>');
  $('#pc-journey').onclick=()=>showV3('categoryAwards');updateJourney()
 }
 const data=[
 [t('Mis grandes logros','My achievements'),t('20 diplomas','20 diplomas'),42,'🏆','categoryAwards'],
 [t('Reto de artistas','Artist challenge'),'Master Artist',334,'🎨','masterCollection'],
 [t('Mandalas mágicos','Magic mandalas'),t('50 mandalas','50 mandalas'),263,'🌸','advancedMandalas'],
 [t('Aprende con PinguColor','Learn with PinguColor'),t('535 fichas','535 sheets'),166,'📚','school'],
 [t('Crea tu libro','Make a book'),t('Hasta ','Up to ')+(tier===1?20:50)+t(' páginas',' pages'),203,'📖','book'] ];
 data.forEach(([title,subtitle,hue,icon,key],n)=>{
  if(key==='masterCollection'&&!shop.masterAvailable||key==='advancedMandalas'&&!shop.mandalasAvailable)return;
  const entry=vCard(deck,title,subtitle,hue,icon,()=>key==='book'?book():showV3(key),n<4?tier!==2:n===4&&!tier,n<4?'PREMIUM':n===4?'PLUS + PREMIUM':'');
  if(key==='categoryAwards'){entry.id='pcCabinet';updateJourney()}if(key==='advancedMandalas')entry.id='pcWorldMandalas';if(key==='school')entry.id='pcWorldLearn';
 });
 for(const key of [...panels,'gallery']){
  const panel=$('#'+key);panel.hidden=true;
  const back=document.createElement('button');back.className='v-back';back.textContent=t('← Volver','← Back');
  back.onclick=()=>{panel.hidden=true;$(key==='gallery'?'#dibujos':'#world').scrollIntoView()};
  panel.prepend(back)
 }
 $('#favV3').onclick=()=>showV3('collections');
}
window.pcShopReady=start();
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});

$('#sharePC').onclick=async e=>{
 const button=e.currentTarget,url='https://yourdesigngpt.es/pingucolor/';
 const title=t('PinguColor | Dibujos para colorear e imprimir','PinguColor | Colour online and print');
 try{
  if(navigator.share){await navigator.share({title,text:title,url});return}
  await navigator.clipboard.writeText(url);
  button.textContent=t('✓ Enlace copiado','✓ Link copied');
  setTimeout(()=>button.textContent=t('Compartir PinguColor','Share PinguColor'),2200)
 }catch(err){if(err.name!=='AbortError')window.prompt(t('Copia el enlace','Copy the link'),url)}
};

