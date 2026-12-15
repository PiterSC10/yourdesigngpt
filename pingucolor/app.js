'use strict';
const $=s=>document.querySelector(s), en=new URLSearchParams(location.search).get('lang')==='en', t=(es,eng)=>en?eng:es;
if(en){
 document.documentElement.lang='en';
 document.title='PinguColor · Colour online and print';
 document.querySelectorAll('[data-en]').forEach(e=>e.textContent=e.dataset.en);
 $('h1').innerHTML='Bring <span class="rainbow">colour</span><br>to your world!';
 $('#lang').textContent='EN ▾';$('#lang').ariaLabel='Español';$('#close').ariaLabel='Close';
}
$('#lang').onclick=()=>location.href=en?'./':'?lang=en';
const groups=t('Animales|Dinosaurios|Fantasía|Espacio|Mar|Vehículos|Frutas|Navidad|Deportes|Princesas|Robots|Mascotas|Letras|Números','Animals|Dinosaurs|Fantasy|Space|Ocean|Vehicles|Fruit|Christmas|Sports|Princesses|Robots|Pets|Letters|Numbers').split('|');
const labels=t('León|Elefante|Gatito|Pinti|Cuello largo|Triceratops|T. rex|Estegosaurio|Unicornio|Castillo|Hada|Dragón|Cohete|Saturno|Astronauta|Platillo volante|Ballena|Tortuga|Pulpo|Pez|Coche|Tren|Avión|Velero|Fresa|Piña|Sandía|Manzana|Muñeco de nieve|Árbol de Navidad|Regalo|Manopla','Lion|Elephant|Kitten|Pinti|Long neck|Triceratops|T. rex|Stegosaurus|Unicorn|Castle|Fairy|Dragon|Rocket|Saturn|Astronaut|Flying saucer|Whale|Turtle|Octopus|Fish|Car|Train|Plane|Sailboat|Strawberry|Pineapple|Watermelon|Apple|Snowman|Christmas tree|Present|Mitten').split('|');
labels.push(...t('Fútbol|Baloncesto|Boxeo|Trofeo|Princesa|Corona|Carroza|Espejo|Bip|Bot|Roboperro|Ala|Cachorro|Conejo|Hámster|Periquito','Football|Basketball|Boxing|Trophy|Princess|Crown|Carriage|Mirror|Beep|Bot|Robo dog|Wings|Puppy|Bunny|Hamster|Parakeet').split('|'));
const more=new Image();more.src='extra.webp';
const alpha=Array.from(t('ABCDEFGHIJKLMNÑOPQRSTUVWXYZ','ABCDEFGHIJKLMNOPQRSTUVWXYZ'));
const names=[...labels,...alpha,...'0123456789'];
const ids=names.map((_,i)=>i), tones=['#ffbfd2','#bdeaab','#e5c4ff','#ffe58c','#ace9ff','#ffc599','#fad6ec','#a8f0da','#fbcf92','#ffcced','#acddfe','#edbcff'];
const modal=$('dialog'), body=$('#body'), sheet=new Image();
sheet.src='hojas.webp';const world=new Image();world.src='mundo.webp';
function openPanel(heading,html){
 $('#heading').textContent=heading;body.innerHTML=html;modal.showModal();modal.scrollTop=0;
}
$('#close').onclick=()=>modal.close();
$('#help').onclick=()=>openPanel(t('Cómo funciona','How it works'),t('<p>1. Elige un dibujo o pulsa «Sorpréndeme».</p><p>2. Toca un color y luego una zona blanca. También puedes dibujar con el pincel y borrar tus trazos.</p><p>3. Guarda tu obra en PNG o descarga un PDF para imprimir en A4. En «Cuadernos» puedes combinar hasta diez láminas.</p><p>Guarda tu dibujo antes de cerrar el estudio.</p>','<p>1. Pick a drawing or press Surprise me.</p><p>2. Choose a colour and tap a white area. Try the brush and eraser too.</p><p>3. Save your art as a PNG or print the A4 PDF. Books can hold up to ten sheets.</p><p>Save your art before closing the studio.</p>'));
function canvas(size){
 const c=document.createElement('canvas');c.width=c.height=size;return c;
}
function picture(i,size){
 const c=canvas(size),g=c.getContext('2d',{willReadFrequently:true});
 g.fillStyle='white';g.fillRect(0,0,size,size);
 if(i>=ids.length){scene(g,i,size)}else if(i<16){
   // Individual white gutters on the original drawing sheet.
   const y=[0,319,624,939,1254],r=i>>2, x=[[0,302,628,940,1254],[0,295,624,925,1254],[0,295,623,928,1254],[0,299,625,922,1254]][r],j=i%4;
   const w=x[j+1]-x[j],h=y[r+1]-y[r],k=size*.94/Math.max(w,h);
   g.imageSmoothingQuality='high';
   g.drawImage(sheet,x[j],y[r],w,h,(size-w*k)/2,(size-h*k)/2,w*k,h*k);
   // Connect the lion’s mane to the right ear at every output resolution.
   if(i===0){
     g.save();g.scale(size/800,size/800);g.beginPath();
     g.moveTo(580,120);g.quadraticCurveTo(587,126,590,137);
     g.lineCap="round";g.lineWidth=11;g.strokeStyle="#000";g.stroke();g.restore();
   }
 }else if(i<32){
   const row=(i-16)>>2,col=i%4;
   const x=[[0,321,630,937,1254],[0,310,620,951,1254],[0,315,617,949,1254],[0,315,617,949,1254]][row];
   const y=[0,316,634,947,1254],w=x[col+1]-x[col],h=y[row+1]-y[row],k=size*.92/Math.max(w,h);
   g.imageSmoothingQuality='high';
   g.drawImage(world,x[col],y[row],w,h,(size-w*k)/2,(size-h*k)/2,w*k,h*k);
 }else if(i<48){
   const n=i-32,r=n>>2,j=n%4,x=[0,313,625,942,1254],y=[0,305,638,945,1254];
   const w=x[j+1]-x[j],h=y[r+1]-y[r],k=size*.92/Math.max(w,h);
   g.drawImage(more,x[j],y[r],w,h,(size-w*k)/2,(size-h*k)/2,w*k,h*k);
 }else{
   g.textAlign='center';g.textBaseline='middle';g.font=size*.84+'px F';g.lineWidth=size*.013;g.strokeText(names[i],size/2,size*.53,size*.9);
 }
 // Thin seams follow the anatomy. Coordinates refer to a 200-unit square.
 const seams={
  1:'M64 70 Q54 107 73 114 M73 115 Q97 130 122 119',
  6:'M69 121 Q85 128 104 125 M101 125 Q89 142 101 157',
  16:'M96 155 Q92 134 107 138 M132 157 Q149 135 145 104',
  18:'M60 116 Q100 136 143 115',
  '4:4':'M50 146 Q54 95 94 86 M115 88 Q139 86 148 76',
  '4:10':'M46 86 Q69 105 115 90 M78 130 Q100 119 105 131',
  '4:23':'M52 136 Q66 110 104 103 M121 105 Q140 103 146 84',
  '0:18':'M109 105 Q123 114 142 110',
  '0:7':'M122 88 Q148 93 164 138',
  '11:2':'M44 126 Q57 134 77 133 M107 133 Q131 134 146 126',
  '0:10':'M66 109 Q93 124 132 108 M95 126 Q72 126 80 156'
 };
 const k=i-ids.length, seam=seams[k<0?i:Math.floor(k/21)+':'+(k%21+4)];
 if(seam&&allowed(i)){
  g.save();g.scale(size/200,size/200);g.lineWidth=1.65;g.lineCap='round';g.strokeStyle='#000';g.stroke(new Path2D(seam));g.restore();
 }
 return c;
}
function tile(parent,i,label,action,tone){
 const b=document.createElement('button');b.className='tile';
 if(tone)b.style.setProperty('--tone',tone);
 const text=document.createElement('span');text.textContent=label;
 b.append(picture(i,parent.matches(".bookgrid")?128:300),text);b.onclick=()=>action(b);parent.append(b);return b;
}
function gallery(n){
 $('#gallery').hidden=false;$('#gallery h2').textContent=groups[n];$('#pages').replaceChildren();
 if(n<12)showChildren(n);
 else ids.filter(i=>i>=48&&(i<48+alpha.length?12:13)===n).forEach(i=>tile($('#pages'),i,names[i],()=>studio(i)));
 $('#gallery').scrollIntoView();
}
const ready=Promise.all([sheet.decode(),world.decode(),more.decode(),document.fonts.load('36px F')]);
ready.then(()=>access).then(()=>{
 tones.forEach((tone,n)=>tile($('#groups'),4*n,groups[n],()=>gallery(n),tone));
 $('#letters').onclick=()=>gallery(12);$('#numbers').onclick=()=>gallery(13);
 $('#dice').onclick=()=>studio(available()[Math.floor(Math.random()*available().length)]);
 $('#book').onclick=$('#make').onclick=book;
}).catch(()=>$('#groups').textContent=t('Recarga para ver los dibujos.','Reload to view the drawings.'));
let library;
function loadPDF(){
 return library ||= new Promise((resolve,reject)=>{
  const s=document.createElement('script');s.src='pdf.js';s.onload=resolve;s.onerror=()=>{library=null;reject()};document.head.append(s);
 });
}
async function pdf(button,items,title,cover=false,diploma=false){
 const old=button.textContent;button.disabled=true;button.textContent=t('Preparando…','Preparing…');
 try{
  await loadPDF();
  const doc=new window.jspdf.jsPDF({unit:'mm',format:'a4',compress:true});
  const center=(text,y,size)=>{doc.setFont('helvetica','bold');doc.setFontSize(Math.min(size, size*178/Math.max(1,doc.getTextWidth(text))));doc.text(text,105,y,{align:'center'})};
  function caption(text,y){
   const c=canvas(1800);c.height=315;const g=c.getContext('2d');g.fillStyle='white';g.fillRect(0,0,c.width,c.height);g.strokeStyle='black';g.textAlign='center';g.font='210px F';g.lineWidth=5;g.strokeText(text,900,232,1740);
   doc.addImage(c.toDataURL('image/jpeg',.97),'JPEG',15,y,180,31.5);
  }
  function page(){doc.setDrawColor(65,49,92);doc.roundedRect(9,9,192,279,5,5);center('PinguColor',279,13)}
  if(cover||diploma){
   page();center(diploma?t('Diploma de artista','Artist award'):t('Mi cuaderno de colorear','My colouring book'),39,30);
   caption(title||'PinguColor',55);doc.addImage(picture(3,1100).toDataURL('image/jpeg',.98),'JPEG',31,95,148,148);
   center(diploma?t('¡Gracias por dar color al mundo!','Thanks for colouring our world!'):t('¡Dale color a tu mundo!','Bring colour to your world!'),260,19);
  }
  items.forEach((item,index)=>{
   if(index||cover)doc.addPage();
   page();caption(typeof item==='number'?names[item]:title,27);
   const img=typeof item==='number'?picture(item,1200):item;
   doc.addImage(img.toDataURL('image/jpeg',.98),'JPEG',15,66,180,180);
  });
  doc.save('PinguColor.pdf');
 }catch{alert(t('No se pudo crear el PDF. Vuelve a intentarlo.','Could not create PDF. Please retry.'))}
 finally{button.disabled=false;button.textContent=old}
}
const input='<input id="title" maxlength="32" aria-label="'+t('Nombre opcional','Optional name')+'" placeholder="'+t('Nombre opcional','Optional name')+'">';
async function book(){
 const more=available().filter(i=>i>=ids.length);
 openPanel(t('Crea tu cuaderno','Create your book'),input+'<div class="grid bookgrid"></div><div class="sticky"><button class="cta" disabled></button></div>');
 const chosen=new Set(),save=$('.sticky button');
 function update(){save.disabled=!chosen.size;save.textContent=t('Descargar PDF','Download PDF')+' · '+chosen.size+'/'+limit()}
 [...ids,...more].forEach(i=>tile($('.bookgrid'),i,names[i],b=>{
   if(chosen.has(i))chosen.delete(i);
   else if(chosen.size<limit())chosen.add(i);
   else return alert(t('Límite de láminas · ','Sheet limit · ')+limit());
   b.ariaPressed=String(chosen.has(i));update();
 }).ariaPressed='false');
 update();save.onclick=()=>pdf(save,[...chosen],$('#title').value,true);
}
function studio(i){
 if(!allowed(i))return families();
 openPanel(names[i],`<div class="studio"><canvas id="art"></canvas><div class="controls">
 <div class="colors"></div><div class="row modes"><button>${t('Rellenar','Fill')}</button><button>${t('Pincel','Brush')}</button><button>${t('Goma','Eraser')}</button></div>
 <input type="range" min="4" max="90" value="24" aria-label="${t('Grosor','Width')}">
 <div class="row"><button id="undo">↶ ${t('Deshacer','Undo')}</button><button id="redo">↷ ${t('Rehacer','Redo')}</button></div>
 ${input}<div class="row"><button class="cta" id="png">${t('Guardar','Save')} PNG</button><button id="pdf">${t('Imprimir','Print')} PDF</button><button id="award">${t('Diploma','Award')}</button></div></div></div>`);
 if(tier>0){
  $('.modes').insertAdjacentHTML('beforeend','<button>'+t('Rotulador','Marker')+'</button>'+(tier===2?'<button>'+t('Purpurina','Glitter')+'</button>':''));
  $('#title').placeholder=t('Título para imprimir','Print title');
  $('#title').insertAdjacentHTML('afterend','<select id="deco" aria-label="Decoración"><option value="">—</option><option>★</option><option>♥</option><option>✿</option></select>');
 }
 const size=800,c=picture(i,size);c.id='art';$('#art').replaceWith(c);
 const g=c.getContext('2d'),snap=()=>g.getImageData(0,0,size,size),base=snap();
 const back=[],forward=[],undo=$('#undo'),redo=$('#redo');
 function sync(){undo.disabled=!back.length;redo.disabled=!forward.length}
 function restore(from,to){if(from.length){to.push(snap());g.putImageData(from.pop(),0,0);sync()}}
 undo.onclick=()=>restore(back,forward);redo.onclick=()=>restore(forward,back);sync();
 let mode=0,color,active=null;
 const modes=[...body.querySelectorAll('.modes button')];
 function select(button){for(const b of button.parentNode.children)b.ariaPressed=String(b===button)}
 modes.forEach((b,j)=>b.onclick=()=>{mode=j;select(b)});modes[0].click();
 const hues='ef4444 ff913b ffda32 85cc42 19b797 29b9fc 3167df 9848cd f65ab0 955332 303040 ffffff'.split(' ');
 for(let j=0;j<extraColors();j++){const v=j*2.39996; hues.push([0,2.1,4.2].map(a=>Math.round(125+105*Math.cos(v+a)).toString(16).padStart(2,'0')).join(''))}
 const colors=t('Rojo Naranja Amarillo Verde Turquesa Celeste Azul Morado Rosa Marrón Negro Blanco','Red Orange Yellow Green Turquoise Sky Blue Purple Pink Brown Black White').split(' ');
 hues.forEach((hex,j)=>{
  const b=document.createElement('button');b.style.background='#'+hex;b.ariaLabel=colors[j]||'#'+hex;$('.colors').append(b);
  b.onclick=()=>{color=hex;select(b);if(mode===2)modes[1].click()};if(!j)b.click();
 });
 function fill(x,y){
  const img=snap(),a=img.data,p=y*size+x;
  if(base.data[p*4]<150)return;
  const rgb=color.match(/../g).map(v=>parseInt(v,16)),orig=a.slice(p*4,p*4+3);
  const stack=[p],seen=new Uint8Array(size*size);
  while(stack.length){
    const j=stack.pop(),k=j*4;
    if(seen[j]||base.data[k]<150)continue;
    seen[j]=1;
    if(Math.abs(a[k]-orig[0])+Math.abs(a[k+1]-orig[1])+Math.abs(a[k+2]-orig[2])>85)continue;
    a[k]=rgb[0];a[k+1]=rgb[1];a[k+2]=rgb[2];
    if(j%size)stack.push(j-1);
    if(j%size<size-1)stack.push(j+1);
    if(j>=size)stack.push(j-size);
    if(j<size*(size-1))stack.push(j+size);
  }
  g.putImageData(img,0,0);
 }
 function point(e){
  const r=c.getBoundingClientRect(),at=n=>Math.min(size-1,Math.max(0,Math.floor(n*size)));
  return [at((e.clientX-r.left)/r.width),at((e.clientY-r.top)/r.height)];
 }
 let last;
 function stroke(pos){
  g.lineWidth=+$('.controls input[type=range]').value;g.lineCap=mode===3?'square':'round';g.strokeStyle=mode===2?'white':'#'+color;
  g.beginPath();g.moveTo(...last);g.lineTo(pos[0]+.01,pos[1]);g.stroke();
  if(mode===4){
   g.fillStyle='white';
   for(let j=0;j<7;j++){
    const a=Math.random()*6.28,r=Math.random()*g.lineWidth*.44;
    g.fillRect(pos[0]+Math.cos(a)*r,pos[1]+Math.sin(a)*r,2,2);
   }
  }
  const pad=Math.ceil(g.lineWidth/2)+2,x=Math.max(0,Math.min(last[0],pos[0])-pad),y=Math.max(0,Math.min(last[1],pos[1])-pad);
  const area=g.getImageData(x,y,Math.min(size-x,Math.abs(last[0]-pos[0])+2*pad),Math.min(size-y,Math.abs(last[1]-pos[1])+2*pad));
  for(let n=0;n<area.width*area.height;n++){
   const k=((y+Math.floor(n/area.width))*size+x+n%area.width)*4;
   if(base.data[k]<150)area.data.set(base.data.subarray(k,k+3),4*n);
  }
  g.putImageData(area,x,y);last=pos;
 }
 c.onpointerdown=e=>{
  if(active!==null||e.button!==0)return;
  back.push(snap());if(back.length>12)back.shift();forward.length=0;sync();
  last=point(e);if(!mode)return fill(...last);
  active=e.pointerId;c.setPointerCapture(active);stroke(last);
 };
 c.onpointermove=e=>{if(active===e.pointerId)stroke(point(e))};
 c.onlostpointercapture=()=>active=null;
 $('#png').onclick=()=>{const a=document.createElement('a');a.download='PinguColor.png';a.href=c.toDataURL();a.click();};
 $('#pdf').onclick=e=>pdf(e.target,[c],tier?[($('#deco').value),$('#title').value||names[i],$('#deco').value].join(' '):$('#title').value||names[i]);
 $('#award').onclick=e=>pdf(e.target,[],$('#title').value,false,true);
}
