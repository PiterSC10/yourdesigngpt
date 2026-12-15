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
ready.then(refresh);
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem('pc-vip-'+k)??JSON.stringify(f))}catch{return f}};
function store(k,v){try{localStorage.setItem('pc-vip-'+k,JSON.stringify(v))}catch{}}
let tier=read('plan',2);
if(![0,1,2].includes(tier))tier=2;
const saved=new Set(read('saved',[])), count=()=>[4,12,25][tier],limit=()=>[10,20,50][tier],extraColors=()=>24*tier;
const items=n=>Array.from({length:25},(_,k)=>k<4?n*4+k:ids.length+n*21+k-4);
const allowed=i=>i<ids.length||(i-ids.length)%21<count()-4;
const available=()=>Array.from({length:12},(_,n)=>items(n).slice(0,count())).flat();
const styles=t(['Jardín','Fiesta','Noche','Arcoíris','Corazones','En equipo'],['Garden','Party','Night','Rainbow','Hearts','Together']);
for(let n=0;n<12;n++)items(n).slice(4).forEach((i,j)=>names[i]=j===20?groups[n]+' · '+styles[5]:labels[n*4+j%4]+' · '+styles[j>>2]);
function scene(g,i,size){
 const n=Math.floor((i-ids.length)/21),j=(i-ids.length)%21,style=j>>2;
 g.save();g.scale(size/400,size/400);g.lineWidth=3.6;g.lineJoin='round';g.fillStyle='white';
 const draw=d=>{const p=new Path2D(d);g.fill(p);g.stroke(p)};
 function circle(x,y,r){g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();g.stroke()}
 function star(x,y,r){g.beginPath();for(let k=0;k<10;k++){const a=k*Math.PI/5-Math.PI/2,b=k%2?r*.48:r;g.lineTo(x+b*Math.cos(a),y+b*Math.sin(a))}g.closePath();g.fill();g.stroke()}
 function flower(x,y){for(let k=0;k<6;k++)circle(x+14*Math.cos(k*Math.PI/3),y+14*Math.sin(k*Math.PI/3),10);circle(x,y,9)}
 function art(k,x,y,w){g.save();g.globalCompositeOperation='multiply';g.drawImage(picture(n*4+k,Math.ceil(size*w/400)),x,y,w,w);g.restore()}
 if(style===5){
  for(let k=0;k<4;k++)art(k,10+198*(k%2),10+198*(k>>1),181);
  star(200,200,25);
 }else{
  art(j%4,73,style===3?112:76,254);
  if(style===0){
   circle(62,60,29);draw('M235 55Q221 25 269 29Q300 0 326 32Q390 26 369 60H243Z');
   for(let x=36;x<400;x+=65){draw('M'+x+' 354v34h4v-34Z');flower(x,348)}
   flower(39,233);flower(360,209);
  }else if(style===1){
   for(let x=35;x<390;x+=55)draw('M'+x+' 17h48l-24 47Z');
   for(const x of [40,360]){circle(x,133,30);draw('M'+x+' 163q-20 50 0 94q20 41 0 72q13 -40 -5 -72q-18 -44 5 -94Z')}
   for(let x=44;x<400;x+=62)star(x,358,22);
  }else if(style===2){
   draw('M36 17C129 5 113 114 28 82Q91 62 36 17Z');
   for(const [x,y] of [[152,40],[225,46],[310,32],[359,90],[360,174],[355,295],[35,158],[49,273]])star(x,y,21);
   draw('M14 381Q18 339 74 350Q113 314 178 351Q221 320 284 349Q375 325 386 381Z');
  }else if(style===3){
   for(let k=0;k<4;k++)draw('M'+(33+13*k)+' 154C'+(55+15*k)+' '+(-30+20*k)+' '+(345-15*k)+' '+(-30+20*k)+' '+(367-13*k)+' 154h-13C'+(330-15*k)+' '+(-10+20*k)+' '+(70+15*k)+' '+(-10+20*k)+' '+(46+13*k)+' 154Z');
   for(let x of [40,360]){circle(x,150,29);star(x,250,24);star(x,335,19)}
  }else{
   for(let k=0;k<16;k++){
    const side=k>>2,u=52+98*(k%4);
    g.save();g.translate([u,362,u,38][side],[38,u,362,u][side]);draw('M0 26C-60 -7 -16 -43 0 -18C16 -43 60 -7 0 26Z');g.restore();
   }
  }
 }
 g.restore();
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
 $('#inventory').textContent=plan+' · '+available().length+' '+t('láminas','sheets')+' · '+t('48 ilustraciones base y composiciones derivadas.','48 base illustrations and variations.');
 $('.banner p').textContent=t('Hasta '+limit()+' páginas por cuaderno.','Up to '+limit()+' pages per book.');
 favorites();
}
document.querySelectorAll('[data-tier]').forEach(b=>b.onclick=()=>{
 tier=Number(b.dataset.tier);store('plan',tier);refresh();
 if(!$('#gallery').hidden)gallery(groups.indexOf($('#gallery h2').textContent));
});
