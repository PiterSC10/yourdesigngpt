'use strict';
const locales={es:{enabled:true},en:{enabled:true},pt:{enabled:false},fr:{enabled:false},de:{enabled:false},it:{enabled:false}};
const requestedLanguage=new URLSearchParams(location.search).get('lang');
const language=locales[requestedLanguage]?.enabled?requestedLanguage:'es';
const $=s=>document.querySelector(s), en=language==='en', t=(es,eng,translations={})=>translations[language]??(en?eng:es);
if(en){
 document.documentElement.lang='en';
 document.title='PinguColor · Colour online and print';
 document.querySelectorAll('[data-en]').forEach(e=>e.textContent=e.dataset.en);
 $('h1').innerHTML='Bring <span class="rainbow">colour</span><br>to your world!';
 $('#lang').textContent='EN ▾';$('#lang').ariaLabel='Español';$('#close').ariaLabel='Close';
}
$('#lang').onclick=()=>{const url=new URL(location.href);url.searchParams.set('lang',en?'es':'en');location.href=url.href};
const groups=t(["Animales", "Dinosaurios", "Veh\u00edculos", "Princesas", "Espacio", "Naturaleza", "Fantas\u00eda", "Mundo marino", "Deportes", "Profesiones", "Alimentos", "Robots", "Navidad", "Halloween", "Piratas", "Superh\u00e9roes", "Unicornios", "Dragones", "Mascotas", "Dibujos educativos", "Mandalas", "Kawaii", "Actividades educativas", "Temporadas"],["Animals", "Dinosaurs", "Vehicles", "Princesses", "Space", "Nature", "Fantasy", "Ocean", "Sports", "Jobs", "Food", "Robots", "Christmas", "Halloween", "Pirates", "Superheroes", "Unicorns", "Dragons", "Pets", "School", "Mandalas", "Kawaii", "Learning activities", "Seasons"]),names=[];
const modal=$('dialog'), body=$('#body');
function openPanel(heading,html){
 $('#heading').textContent=heading;body.innerHTML=html;modal.showModal();modal.scrollTop=0;
}
$('#close').onclick=()=>modal.close();
$('#help').onclick=()=>openPanel(t('Cómo funciona','How it works'),t('<p>1. Elige un dibujo o pulsa «Sorpréndeme».</p><p>2. Toca un color y luego una zona blanca. También puedes dibujar con el pincel y borrar tus trazos.</p><p>3. Guarda tu obra en PNG o descarga un PDF para imprimir en A4. Combina tus favoritos en un cuaderno con Plus o Premium.</p><p>Guarda tu dibujo antes de cerrar el estudio.</p>','<p>1. Pick a drawing or press Surprise me.</p><p>2. Choose a colour and tap a white area. Try the brush and eraser too.</p><p>3. Save your art as a PNG or print the A4 PDF. Create books with Plus or Premium.</p><p>Save your art before closing the studio.</p>'));
function canvas(size){
 const c=document.createElement('canvas');c.width=c.height=size;return c;
}
// The catalogue uses closed, absolute M/L/C outlines in a 600-unit square.
// Fit smooth loops at uniform arc intervals, retaining small facial details.
function inkPath(d){
 if(/[^MLC0-9., +\n-]/.test(d))return new Path2D(d);
 const out=new Path2D();
 for(const part of d.split('M').slice(1)){
  const a=part.match(/[CL]|-?[\d.]+/g);
  let x=+a[0],y=+a[1],length=0;
  const points=[[x,y,0]];
  function add(u,v){
   length+=Math.hypot(u-x,v-y);x=u;y=v;points.push([x,y,length]);
  }
  for(let k=2,cmd='L';k<a.length;){
   if(a[k]==='L'||a[k]==='C')cmd=a[k++];
   if(cmd==='L'){add(+a[k++],+a[k++]);continue}
   const X=x,Y=y,b=+a[k++],c=+a[k++],e=+a[k++],f=+a[k++],h=+a[k++],j=+a[k++];
   const steps=Math.ceil((Math.hypot(b-X,c-Y)+Math.hypot(e-b,f-c)+Math.hypot(h-e,j-f))/2);
   for(let l=1;l<=steps;l++){
    const t=l/steps,s=1-t;
    add(s*s*s*X+3*s*s*t*b+3*s*t*t*e+t*t*t*h,s*s*s*Y+3*s*s*t*c+3*s*t*t*f+t*t*t*j);
   }
  }
  if(!Number.isFinite(length)||length>60000)return new Path2D(d);
  add(points[0][0],points[0][1]);
  if(length<45){out.addPath(new Path2D('M'+part+' Z'));continue}
  const n=Math.ceil(length/3.6),loop=[];
  for(let i=0,k=1;i<n;i++){
   const dist=i*length/n;
   while(points[k][2]<=dist)k++;
   const p=points[k-1],q=points[k],t=(dist-p[2])/(q[2]-p[2]);
   loop.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])]);
  }
  const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
  out.moveTo(...mid(loop[n-1],loop[0]));
  loop.forEach((p,i)=>out.quadraticCurveTo(...p,...mid(p,loop[(i+1)%n])));
  out.closePath();
 }
 return out;
}

// Additional ink in artwork coordinates. These paths also print and export.
const seams={
 0:'M323 148 Q328 126 345 112 M410 182 Q387 195 395 213 M349 97 Q359 90 373 90 M389 90 Q406 85 424 91 M165 405 Q186 434 228 464 M285 452 Q308 455 330 429',
 15:'M341 192 Q347 184 360 183 M346 274 Q361 282 378 285 M405 250 Q423 216 484 194 M351 427 L361 423 M269 442 Q263 433 249 429',
 45:'M248 256 Q250 272 263 283 M195 213 Q182 212 179 221 M246 225 Q239 235 242 248 M491 470 L504 475',
 60:'M128 260 L156 269 M127 353 L152 345 M172 435 L190 418 M251 482 L257 456 M348 481 L345 457 M431 440 L410 424 M476 359 L455 351 M483 263 L455 271 M436 179 L410 192 M357 137 L349 159 M260 136 L266 157 M176 180 L197 193',

 75:'M260 274 Q288 249 324 268',
 90:'M251 227 Q244 218 244 206 M174 392 L171 410 M421 342 L425 356'
};
// A narrow guard around ink blocks small breaks during flood fill.
// Grow colour back to the original contour without changing the printed line.
function fillGuard(base,size){
 const dist=new Uint8Array(size*size);
 for(let k=0;k<dist.length;k++){
  dist[k]=base.data[4*k]<150?0:Math.min(7,k%size?dist[k-1]+1:7,k>=size?dist[k-size]+1:7);
 }
 for(let k=dist.length-1;k>=0;k--){
  dist[k]=Math.min(dist[k],k%size<size-1?dist[k+1]+1:7,k+size<dist.length?dist[k+size]+1:7);
 }
 return dist;
}
const contours=new Map();
function picture(i,size){

 const c=canvas(size),g=c.getContext('2d',{willReadFrequently:true});
 g.fillStyle='white';g.fillRect(0,0,size,size);
 const img=art.get(i);
 g.imageSmoothingQuality='high';
 if(typeof img==='string'){
  if(!contours.has(i))contours.set(i,inkPath(img));
  const path=contours.get(i);
  g.translate(size*.04,size*.04);g.scale(size*.92/600,size*.92/600);g.fillStyle='black';g.fill(path,'evenodd');g.lineJoin='round';g.lineWidth=1.15;g.stroke(path);g.resetTransform();
 }else if(img)g.drawImage(img,size*.04,size*.04,size*.92,size*.92);
 else g.drawImage(thumbs[Math.floor(i/100)],i%10*168,Math.floor(i%100/10)*168,168,168,0,0,size,size);
 if(img&&seams[i]){
  g.setTransform(size/600,0,0,size/600,0,0);g.lineCap='round';g.lineWidth=4.5;
  g.stroke(new Path2D(seams[i]));g.resetTransform();
 }
 return c;
}
// Completion is independent of the stored image and of award eligibility.
const casualDone=new Set((()=>{try{const a=JSON.parse(localStorage.getItem('pc2-casual-done')||'[]');return Array.isArray(a)?a.filter(i=>Number.isInteger(i)&&i>=0&&i<570):[]}catch{return []}})());
function savedArtwork(i){try{return localStorage.getItem('pc2-work-'+i)}catch{return null}}
function awardDrawing(i){return tier===2&&(i<300||i>=500)}
function artworkDone(i){
 if(awardDrawing(i))return i<300?categoryDone.has(i):i<520?masterDone.has(i):mandalaDone.has(i);
 return casualDone.has(i)||!!savedArtwork(i)||categoryDone.has(i)||masterDone.has(i)||mandalaDone.has(i);
}
function artworkBadge(el,i){
 if(!allowed(i))return;
 el.dataset.artworkId=String(i);
 const done=artworkDone(i);
 el.classList.toggle('artwork-done',done);
 const label=el.querySelector('span')?.textContent||names[i]||'';
 if(done)el.setAttribute('aria-label',label+' · '+t('Obra terminada','Artwork completed'));
 else el.removeAttribute('aria-label');
}
function refreshArtworkBadges(i){
 document.querySelectorAll('[data-artwork-id="'+i+'"]').forEach(el=>artworkBadge(el,i));
}
function markCasualDone(i){
 // Saving a challenge must not bypass the 60% rule.
 if(!allowed(i)||awardDrawing(i))return;
 casualDone.add(i);
 try{localStorage.setItem('pc2-casual-done',JSON.stringify([...casualDone]))}catch{}
 refreshArtworkBadges(i);
}
function tile(parent,i,label,action,tone){
 const b=document.createElement('button');b.className='tile';
 if(tone)b.style.setProperty('--tone',tone);
 const text=document.createElement('span');text.textContent=label;
 b.append(picture(i,parent.matches(".bookgrid")?160:440),text);b.onclick=()=>action(b);parent.append(b);if(parent.id!=='groups'&&!parent.matches('.bookgrid'))artworkBadge(b,i);return b;
}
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
   caption(title||'PinguColor',55);doc.addImage(picture(available()[0],1100).toDataURL('image/jpeg',.98),'JPEG',31,95,148,148);
   center(diploma?t('¡Gracias por dar color al mundo!','Thanks for colouring our world!'):t('¡Dale color a tu mundo!','Bring colour to your world!'),260,19);
  }
  items.forEach((item,index)=>{
   if(index||cover)doc.addPage();
   page();caption(typeof item==='number'?names[item]:title,27);
   const img=typeof item==='number'?picture(item,1800):item;
   doc.addImage(img.toDataURL('image/jpeg',.98),'JPEG',15,66,180,180);
  });
  doc.save('PinguColor.pdf');return true;
 }catch{alert(t('No se pudo crear el PDF. Vuelve a intentarlo.','Could not create PDF. Please retry.'));return false}
 finally{button.disabled=false;button.textContent=old}
}
const input='<input id="title" maxlength="32" aria-label="'+t('Nombre opcional','Optional name')+'" placeholder="'+t('Nombre opcional','Optional name')+'">';
async function book(){
 if(!tier)return families();
 openPanel(t('Crea tu cuaderno','Create your book'),input+'<div class="grid bookgrid"></div><div class="sticky"><button class="cta" disabled></button></div>');
 const chosen=new Set(),save=$('.sticky button');
 function update(){save.disabled=!chosen.size;save.textContent=t('Descargar PDF','Download PDF')+' · '+chosen.size+'/'+limit()}
 available().forEach(i=>tile($('.bookgrid'),i,names[i],b=>{
   if(chosen.has(i))chosen.delete(i);
   else if(chosen.size<limit())chosen.add(i);
   else return alert(t('Límite de láminas · ','Sheet limit · ')+limit());
   b.ariaPressed=String(chosen.has(i));update();
 }).ariaPressed='false');
 update();save.onclick=()=>pdf(save,[...chosen],$('#title').value,true);
}
function studio(i){
 if(!allowed(i))return families();
 openPanel(names[i],`<div class="studio"><div class="pc-art-area" style="min-width:0"><div id="pc-art-scroll" style="overflow:auto;max-height:75vh"><canvas id="art"></canvas></div></div><div class="controls">
 <div class="colors"></div><div class="row modes"><button>${t('Rellenar','Fill')}</button><button>${t('Pincel','Brush')}</button><button>${t('Goma','Eraser')}</button></div>
 <input type="range" min="4" max="90" value="24" aria-label="${t('Grosor','Width')}">
 <div class="row"><button id="undo">↶ ${t('Deshacer','Undo')}</button><button id="redo">↷ ${t('Rehacer','Redo')}</button></div>
 ${input}<div class="row"><button class="cta" id="png">${t('Guardar','Save')} PNG</button><button id="pdf">${t('Imprimir','Print')} PDF</button><button id="award">${t('Diploma','Award')}</button></div></div></div>`);
 if(tier>0){
  $('.modes').insertAdjacentHTML('beforeend','<button>'+t('Rotulador','Marker')+'</button>'+(tier===2?'<button>'+t('Spray','Spray')+'</button>':''));
  $('#title').placeholder=t('Título para imprimir','Print title');
  $('#title').insertAdjacentHTML('afterend','<select id="deco" aria-label="Decoración"><option value="">—</option><option>★</option><option>♥</option><option>✿</option></select>');
 }
 const size=1440,c=picture(i,size),view=canvas(640);
 view.id='art';$('#art').replaceWith(view);
 const ref=picture(i,440),rg=ref.getContext('2d'),ri=rg.getImageData(0,0,440,440),ra=ri.data;
 const visited=new Uint8Array(440*440),queue=new Int32Array(440*440),tones=[[255,191,110],[130,211,242],[175,226,160],[247,164,193],[195,174,244],[255,224,130]];
 let region=0;
 for(let p=0;p<visited.length;p++){
  if(visited[p]||ra[p*4]<200)continue;
  let head=0,tail=1,edge=false;queue[0]=p;visited[p]=1;
  while(head<tail){const q=queue[head++],x=q%440,y=Math.floor(q/440);if(!x||x===439||!y||y===439)edge=true;
   for(const n of [x?q-1:-1,x<439?q+1:-1,y?q-440:-1,y<439?q+440:-1])if(n>=0&&!visited[n]&&ra[n*4]>=200){visited[n]=1;queue[tail++]=n}
  }
  if(!edge&&tail>12){const rgb=tones[region++%tones.length];for(let j=0;j<tail;j++){const k=queue[j]*4;ra[k]=rgb[0];ra[k+1]=rgb[1];ra[k+2]=rgb[2]}}
 }
 rg.putImageData(ri,0,0);
 const reference=document.createElement('details');reference.open=true;reference.style.cssText='min-width:0;margin:8px 0;text-align:center';
 const summary=document.createElement('summary');summary.textContent=t('Ejemplo de color','Colour example');reference.append(summary,ref);ref.style.cssText='width:100%;max-width:180px;height:auto;display:block;margin:auto';
 const area=$('.pc-art-area');area.style.cssText='min-width:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(75px,24%);gap:8px;align-items:start';area.append(reference);
 if(tier===2){const label=document.createElement('label');label.textContent=t('Zoom de precisión','Precision zoom')+' ';const z=document.createElement('input');z.type='range';z.min=100;z.max=300;z.step=25;z.value=100;z.setAttribute('aria-label',t('Zoom','Zoom'));const output=document.createElement('span');output.textContent='100%';label.append(z,output);area.before(label);label.style.gridColumn='1/-1';z.oninput=()=>{view.style.setProperty('width',z.value+'%','important');view.style.setProperty('max-width','none','important');output.textContent=z.value+'%';render()}}

 function render(){
  const target=Math.min(size,Math.max(1,Math.round(view.getBoundingClientRect().width*devicePixelRatio)));
  if(target!==view.width)view.width=view.height=target;
  const ctx=view.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(c,0,0,target,target);
 }
 const observer=new ResizeObserver(render);observer.observe(view);
 modal.addEventListener('close',()=>observer.disconnect(),{once:true});
 render();
 const g=c.getContext('2d'),snap=()=>g.getImageData(0,0,size,size),base=snap();
 const back=[],forward=[],undo=$('#undo'),redo=$('#redo');
 function sync(){undo.disabled=!back.length;redo.disabled=!forward.length}
 function restore(from,to){if(from.length){to.push(snap());g.putImageData(from.pop(),0,0);render();sync()}}
 undo.onclick=()=>restore(back,forward);redo.onclick=()=>restore(forward,back);sync();
 let mode=0,color,active=null;
 const modes=[...body.querySelectorAll('.modes button')];
 function select(button){for(const b of button.parentNode.children)b.ariaPressed=String(b===button)}
 modes.forEach((b,j)=>b.onclick=()=>{mode=j;select(b)});modes[0].click();
 const free='ef4444 ff913b ffda32 85cc42 19b797 29b9fc 3167df 9848cd f65ab0 955332 303040 ffffff'.split(' ');
 const basic=['ef4444','b91c1c','ff8989','ff913b','d65d13','ffc58b','ffda32','e0ac00','fff0a1','85cc42','358a34','c5e99b','19b797','00796c','9ce7d7','29b9fc','087fbc','b5e9ff','3167df','193d9c','a6baf8','9848cd','64228a','dbb7fa','f65ab0','bd256a','ffc0dd','955332','6e361e','d3a484','303040','15151c','777787','b9b9c5','e4e4eb','ffffff'];
 const palettes=tier===0?[[null,free]]:tier===1?[[null,basic]]:[[t('Básicos · 36','Basic · 36'),basic],[t('Neón · 28','Neon · 28'),special.slice(0,28)],[t('Pastel · 28','Pastel · 28'),special.slice(28,56)],[t('Metalizados · 28','Metallic · 28'),special.slice(56)]];
 const colorsRoot=$('.colors');colorsRoot.classList.add('tone-palette');
 palettes.forEach(([label,hues],group)=>{
  if(label){const h=document.createElement('strong');h.className='palette-title';h.textContent=label;colorsRoot.append(h)}
  const grid=document.createElement('div');grid.className='palette-swatches';colorsRoot.append(grid);
  hues.forEach((hex,j)=>{
   const b=document.createElement('button');b.style.background='#'+hex;b.ariaLabel=(label?label+' · ':'')+'#'+hex;b.title=b.ariaLabel;grid.append(b);
   if(group===3)b.classList.add('metallic-swatch');
   b.onclick=()=>{color=hex;colorsRoot.querySelectorAll('button').forEach(x=>x.ariaPressed=String(x===b));if(mode===2)modes[1].click()};if(!group&&!j)b.click();
  });
 });
 let guard,pattern='solid';
 if(tier===2){const select=document.createElement('select');select.setAttribute('aria-label',t('Patrón de relleno','Fill pattern'));for(const [v,es,eng] of [['solid','Liso','Solid'],['lines','Líneas','Lines'],['dots','Lunares','Dots'],['gradient','Difuminado','Gradient']]){const o=document.createElement('option');o.value=v;o.textContent=t(es,eng);select.append(o)}select.onchange=()=>{pattern=select.value;modes[0].click()};colorsRoot.after(select)}
 function fill(x,y){
  const img=snap(),a=img.data,p=y*size+x;
  guard??=fillGuard(base,size);
  if(!guard[p])return;
  const radius=Math.min(5,guard[p]-1);
  const rgb=color.match(/../g).map(v=>parseInt(v,16)),orig=a.slice(p*4,p*4+3);
  const metallic=tier===2&&special.indexOf(color)>=56;const stack=[p],seen=new Uint8Array(size*size);
  while(stack.length){
    const j=stack.pop(),k=j*4;
    if(seen[j]||!guard[j])continue;
    seen[j]=1;
    if(Math.abs(a[k]-orig[0])+Math.abs(a[k+1]-orig[1])+Math.abs(a[k+2]-orig[2])>85)continue;
    const glint=metallic?Math.round(40*Math.cos((j%size+Math.floor(j/size))*.035)):0;
    const px=j%size,py=Math.floor(j/size),mix=pattern==='lines'?((px+py)%32<9?.55:0):pattern==='dots'?(Math.hypot(px%36-18,py%36-18)<6?.65:0):pattern==='gradient'?.65*py/size:0;
    for(let ch=0;ch<3;ch++)a[k+ch]=(rgb[ch]+glint)*(1-mix)+255*mix;
    if(guard[j]<=radius){
     // Only travel towards ink when inside the guard.
     if(guard[j-1]<guard[j])stack.push(j-1);
     if(guard[j+1]<guard[j])stack.push(j+1);
     if(guard[j-size]<guard[j])stack.push(j-size);
     if(guard[j+size]<guard[j])stack.push(j+size);
     continue;
    }
    if(j%size)stack.push(j-1);
    if(j%size<size-1)stack.push(j+1);
    if(j>=size)stack.push(j-size);
    if(j<size*(size-1))stack.push(j+size);
  }
  g.putImageData(img,0,0);render();
 }
 function point(e){
  const r=view.getBoundingClientRect(),at=n=>Math.min(size-1,Math.max(0,Math.floor(n*size)));
  return [at((e.clientX-r.left)/r.width),at((e.clientY-r.top)/r.height)];
 }
 let last,frame;
 function stroke(pos){
  g.lineWidth=+$('.controls input[type=range]').value;g.lineCap=mode===3?'square':'round';g.strokeStyle=mode===2?'white':'#'+color;
  if(mode!==4){g.beginPath();g.moveTo(...last);g.lineTo(pos[0]+.01,pos[1]);g.stroke();}
  if(mode===4){
   g.fillStyle='#'+color;
   for(let j=0;j<55;j++){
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
  g.putImageData(area,x,y);last=pos;if(!frame)frame=requestAnimationFrame(()=>{frame=0;render()});
 }
 view.onpointerdown=e=>{
  if(active!==null||e.button!==0)return;
  back.push(snap());if(back.length>9)back.shift();forward.length=0;sync();
  last=point(e);if(!mode)return fill(...last);
  active=e.pointerId;view.setPointerCapture(active);stroke(last);
 };
 view.onpointermove=e=>{if(active===e.pointerId)stroke(point(e))};
 view.onlostpointercapture=()=>active=null;
 $('#png').onclick=()=>{const a=document.createElement('a');a.download='PinguColor.png';a.href=c.toDataURL();a.click();markCasualDone(i);};
 $('#pdf').onclick=async e=>{if(await pdf(e.target,[c],tier?[($('#deco').value),$('#title').value||names[i],$('#deco').value].join(' '):$('#title').value||names[i]))markCasualDone(i);};
 extras(c,i);$('#award').remove();masterStudio(c,i,base,render);
 // Reopen saved artwork on every plan; reset is deliberately non-destructive.
 let restored=true;const original=savedArtwork(i);
 if(original){const im=new Image();im.onload=()=>{if(restored&&!back.length){g.drawImage(im,0,0,size,size);render()}};im.src=original}
 const reset=document.createElement('button');reset.type='button';reset.textContent=t('Volver a colorear desde cero','Colour again from scratch');
 reset.onclick=()=>{restored=false;back.push(snap());if(back.length>9)back.shift();forward.length=0;g.putImageData(base,0,0);sync();render()};
 $('.controls').append(reset);
}
