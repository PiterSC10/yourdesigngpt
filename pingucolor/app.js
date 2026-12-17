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
function colourGuide(source,id){
 const n=900,out=canvas(n),ctx=out.getContext('2d');
 ctx.drawImage(source,0,0,n,n);
 const im=ctx.getImageData(0,0,n,n),a=im.data,seen=new Uint8Array(n*n),q=new Int32Array(n*n);
 // One palette per subject, indexed in catalogue order. Primary, shade, highlight.
 const palettes={
  gold:'f6bf55 b46a30 ffe5a0',tan:'d5a272 945c39 fbe1b9',grey:'a8b7c8 667991 e9f3fa',
  ink:'494456 272938 fffaf3',snow:'f7fbff b2cde1 e4f3fc',leaf:'77b953 398c55 c3df77',
  sea:'59b6d4 347ea6 b6edf1',red:'ef5349 b83239 ffa166',pink:'fa92b4 d85489 ffd4e0',
  plum:'967ad7 584198 cfb9fc',orange:'ff9840 c55f2f ffce78',sun:'ffdc54 ffa232 fff19c',
  skin:'ffdab3 b87444 fff1cd',navy:'557bc1 304681 afdbfa',mint:'63c4aa 25877b b4eed5'
 };
 const subjects=[
 'gold snow ink grey leaf tan grey tan grey orange',
 'tan tan orange tan snow mint leaf leaf leaf grey',
 'grey grey mint leaf tan leaf gold sea leaf orange',
 'red sea gold red navy mint sea orange gold red',
 'snow gold tan mint gold pink gold pink leaf pink',
 'red pink sea navy gold pink gold snow pink plum',
 'sun gold sea grey navy grey mint orange sun grey',
 'snow grey navy grey tan leaf sun leaf grey red',
 'pink leaf sea sea red tan leaf leaf sun pink',
 'navy red orange snow red gold plum plum snow tan',
 'tan snow mint leaf leaf sea gold orange pink grey',
 'orange snow mint sea gold pink sea red navy orange',
 'leaf tan tan snow red navy pink gold snow navy',
 'sea red gold snow tan red snow navy red navy',
 'navy leaf mint snow orange tan navy snow red navy',
 'sun leaf plum orange orange red leaf orange tan pink',
 'leaf orange gold sun red grey leaf sea grey tan',
 'navy grey snow navy tan navy gold red mint grey',
 'red tan red red tan leaf red gold tan leaf',
 'red sea red snow gold orange plum snow plum leaf',
 'tan plum tan snow plum orange plum plum grey plum',
 'tan red tan gold ink grey red tan leaf navy',
 'grey mint tan tan gold red navy gold plum pink',
 'navy pink red sea orange plum mint sea red navy',
 'snow pink plum pink snow snow pink tan snow pink',
 'tan snow pink plum mint leaf mint plum leaf red',
 'leaf orange mint red plum mint tan navy leaf gold',
 'snow orange tan gold tan leaf tan leaf mint tan',
 'grey tan grey leaf snow sea gold navy red tan',
 'orange sea navy grey grey red gold mint navy sea'
 ].map(row=>row.split(' '));
 const extras=[
 'pink tan orange tan skin sea tan pink gold orange',
 'sea pink orange red gold tan pink pink sea gold',
 'tan gold tan pink navy grey pink gold navy grey',
 'red orange pink mint sea plum tan snow ink snow',
 'sun navy plum orange red pink sea leaf snow red',
 'gold tan pink sea sun orange sea gold pink sea',
 'orange pink skin sea leaf mint orange leaf tan navy',
 'navy tan red gold sea snow navy tan red grey',
 'pink orange tan leaf gold sea red leaf tan pink',
 'orange sea pink tan leaf red pink leaf sea sun'
 ].map(row=>row.split(' '));
 const key=id<300?subjects[Math.floor(id/10)][id%10]:id>=350&&id<400?extras[Math.floor((id-350)/10)][id%10]:id>=450&&id<500?extras[5+Math.floor((id-450)/10)][id%10]:'navy';
 const radial=id>=520||id>=300&&id<350;
 const hues=palettes[key].split(' ');
 const rings=['315699','42b9be','ffcc68','ea728e','8b70cf','86d8d1'];
 // Landmarks on the 168-unit preview. Match the actual enclosed region.
 const seeds={
  0:[[110,45,'ffc654'],[124,57,'ffe2a2'],[94,85,'ffc654'],[72,115,'ffc654'],[51,146,'ffc654'],[99,145,'ffc654'],[78,145,'ffc654'],[80,26,'ffe0ae'],[138,20,'ffe0ae']],
  15:[[81,96,'72bda3'],[39,76,'c2e6ae'],[58,95,'c2e6ae'],[125,114,'c2e6ae'],[114,61,'e3b266']],
  30:[[43,79,'c5ebfa'],[82,74,'c5ebfa'],[41,125,'a1b2c4'],[90,111,'394759'],[140,111,'394759'],[90,126,'bbc8d3'],[140,126,'bbc8d3'],[130,90,'acb9c9'],[43,36,'ffbc32']],
  45:[[101,75,'ffdbba'],[82,48,'d88a40'],[41,107,'d88a40'],[96,18,'ffce50'],[96,116,'fff1d2'],[127,111,'fff1d2'],[71,124,'ffdbba']],
  60:[[82,77,'ffdd49'],[85,23,'ffa72e'],[93,104,'d66a61']],
  75:[[83,127,'a56738'],[45,120,'bd773e'],[128,110,'bd773e'],[44,109,'84502f'],[126,94,'84502f']],
  90:[[89,58,'ffdab3'],[90,85,'f5faff'],[75,24,'ffd044'],[143,98,'995833'],[141,36,'60dce7'],[26,92,'ffdab3'],[138,86,'ffdab3']]
 };
 const marks=new Map((seeds[id]||[]).map(([x,y,h])=>[Math.floor(y*n/168)*n+Math.floor(x*n/168),h]));
 let end;
 function add(k){if(!seen[k]&&a[k*4]>170){seen[k]=1;q[end++]=k}}
 for(let p=0;p<seen.length;p++){
  end=0;add(p);if(!end)continue;
  for(let j=0;j<end;j++){
   const k=q[j];
   if(k%n)add(k-1);if(k%n<n-1)add(k+1);
   if(k>=n)add(k-n);if(k<n*n-n)add(k+n);
  }
  if(!p||end<7)continue;
  let sx=0,sy=0,mark;
  for(let j=0;j<end;j++){
   const k=q[j];sx+=k%n;sy+=Math.floor(k/n);
   if(marks.size&&!mark)mark=marks.get(k);
  }
  const x=sx/end/n,y=sy/end/n,area=end/n/n;
  let hex=hues[area>.014?0:area>.003?1:2];
  if(radial)hex=rings[Math.round(Math.hypot(x-.5,y-.5)*24)%rings.length];
  else if(id>=400&&id<450)hex='fffdf6';
  else if(id===0)hex=area>.018?'ffc654':area>.0007?'ae6933':'fff4d6';
  else if(id===2)hex=area>.02?'f9fafb':'373640';
  else if(id===75)hex=y>.61&&Math.abs(x-.5)<.12?'985d39':y>.58?'ab6939':y<.38?'89c958':'54a145';
  else if(id>=30&&id<45&&y>.65&&area>.004)hex='485261';
  else if((id>=45&&id<60||id>=135&&id<150||id>=225&&id<240)&&y>.22&&y<.5&&Math.abs(x-.5)<.17&&area>.022)hex='ffd6ae';
  else if(id>=500&&id<520)hex=y<.29?'aeddf3':y>.74?'7fb77a':area>.04?'d4a674':'a57854';
  if((area<.00035||id===60&&area<.004)&&!radial)hex='fffaf2';
  const rgb=(mark||hex).match(/../g).map(h=>parseInt(h,16));
  const crown=id===75&&area>.12;
  for(let j=0;j<end;j++){
   const k=q[j]*4;
   if(crown){
    const u=q[j]%n/n,v=Math.floor(q[j]/n)/n;
    const trunk=v>.51&&Math.abs(u-.49)<.07+Math.max(0,v-.75)*.5;
    const leaf=v<.36?[131,197,72]:[79,162,72];
    if(!trunk){for(let b=0;b<3;b++)a[k+b]*=leaf[b]/255;continue}
   }
   for(let b=0;b<3;b++)a[k+b]*=rgb[b]/255;
  }
 }
 ctx.putImageData(im,0,0);
 return out;
}
function studio(i){
 if(!allowed(i))return families();
 openPanel(names[i],`<div class="studio"><canvas id="art"></canvas><div class="controls">
 <div class="colors"></div><div class="row modes"><button>${t('Rellenar','Fill')}</button><button>${t('Pincel','Brush')}</button><button>${t('Goma','Eraser')}</button></div>
 <input type="range" min="4" max="90" value="24" aria-label="${t('Grosor','Width')}">
 <div class="row"><button id="undo">↶ ${t('Deshacer','Undo')}</button><button id="redo">↷ ${t('Rehacer','Redo')}</button></div>
 ${input}<div class="row"><button class="cta" id="png">${t('Guardar','Save')} PNG</button><button id="pdf">${t('Imprimir','Print')} PDF</button><button id="award">${t('Diploma','Award')}</button></div></div></div>`);
 if(tier>0){
  $('.modes').insertAdjacentHTML('beforeend','<button>'+t('Rotulador','Marker')+'</button>'+(tier===2?'<button>'+'Spray'+'</button>':''));
  $('#title').placeholder=t('Título para imprimir','Print title');
  $('#title').insertAdjacentHTML('afterend','<select id="deco" aria-label="Decoración"><option value="">—</option><option>★</option><option>♥</option><option>✿</option></select>');
 }
 const size=1440,c=picture(i,size),view=canvas(640);
 view.id='art';$('#art').replaceWith(view);
 const premium=tier===2;
 let panButton,zoom=1,ox=0,oy=0,pan=false;
 const stage=document.createElement('div');
 stage.style.cssText='min-width:0;align-self:start;position:relative;background:white;z-index:1;border-radius:16px';
 view.before(stage);stage.append(view);view.style.display='block';
 const tools=document.createElement('div');
 tools.className='row';tools.style.cssText='justify-content:center;flex-wrap:wrap;gap:5px;padding:5px 0';
 stage.append(tools);stage.style.display='grid';stage.style.gridTemplateColumns='minmax(0,1fr) auto';stage.style.alignItems='center';tools.style.flexDirection='column';tools.style.maxWidth='96px';
 function action(label,fn){
  const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;
  b.style.cssText='padding:7px 10px;background:#efe9ff;color:#502b86;border-radius:14px;border:1px solid #d6c6ee;font-weight:bold';tools.append(b);return b;
 }
 const guide=colourGuide(c,i),ref=action('',()=>{});
 ref.style.marginLeft='auto';ref.style.padding='3px';ref.ariaLabel=t('Ampliar ejemplo pintado','Enlarge colour guide');
 guide.style.cssText='display:block;width:clamp(52px,7vw,88px);border-radius:11px';ref.append(guide,t('Ejemplo','Guide'));
 ref.onclick=()=>{
  const d=document.createElement('dialog'),large=canvas(900);
  large.getContext('2d').drawImage(guide,0,0);large.style.cssText='display:block;width:min(78vw,70dvh)';
  d.style.cssText='border:0;border-radius:20px;text-align:center';d.append(large,t('Toca para cerrar','Tap to close'));document.body.append(d);
  d.onclick=()=>d.close();d.onclose=()=>d.remove();d.showModal();
 };
 const fx=document.createElement('select');
 if(premium){
  const box=document.createElement('div');box.style.cssText='justify-content:center;display:flex;align-items:center;gap:5px;flex-wrap:wrap;flex:1';
  const minus=action('−',()=>scale(zoom/1.5)),pct=action('100%',()=>scale(1)),plus=action('+',()=>scale(zoom*1.5)),hand=action('✋',()=>{pan=!pan;hand.ariaPressed=String(pan);hand.style.background=pan?'#ffd36a':'#efe9ff';view.style.cursor=pan?'grab':'crosshair'});
  panButton=hand;box.append(minus,pct,plus,hand);tools.prepend(box);
  hand.ariaLabel=t('Mover dibujo','Pan drawing');pct.title=t('Restablecer','Reset');minus.ariaLabel='Zoom −';plus.ariaLabel='Zoom +';
  const slider=document.createElement('input');slider.type='range';slider.min=100;slider.max=800;slider.value=100;slider.style.width='100%';slider.ariaLabel=t('Zoom de precisión','Precision zoom');slider.oninput=()=>scale(+slider.value/100);box.append(slider);
  tools.update=()=>{slider.value=Math.round(zoom*100);pct.textContent=Math.round(zoom*100)+'%';minus.disabled=zoom===1;plus.disabled=zoom===8};
  fx.ariaLabel=t('Efecto de relleno','Fill effect');fx.style.cssText='width:100%;padding:9px;border-radius:12px;border:1px solid #d6c6ee;font-size:16px';
  t(['Liso','Rayas','Lunares','Difuminado','Degradado','Cuadros','Cebra','Estrellas','Galaxia','Cristal','Leopardo','Corazones'],['Solid','Stripes','Dots','Soft glow','Gradient','Checks','Zebra','Stars','Galaxy','Crystal','Leopard','Hearts']).forEach((v,k)=>fx.add(new Option(t('Relleno · ','Fill · ')+v,k)));
  $('.modes').before(fx);fx.onchange=()=>{if(pan)hand.click();modes[0].click()};
 }
 function scale(z,u=.5,v=.5,x=u,y=v){
  const next=Math.max(1,Math.min(8,z)),limit=1-1/next;
  ox=Math.max(0,Math.min(limit,ox+u/zoom-x/next));oy=Math.max(0,Math.min(limit,oy+v/zoom-y/next));zoom=next;render();
 }
 function render(){
  const target=Math.min(size,Math.max(1,Math.round(view.getBoundingClientRect().width*devicePixelRatio)));
  if(target!==view.width)view.width=view.height=target;
  const ctx=view.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(c,ox*size,oy*size,size/zoom,size/zoom,0,0,target,target);tools.update?.();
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
 modes.forEach((b,j)=>b.onclick=()=>{if(pan)panButton.click();mode=j;select(b)});modes[0].click();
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
 let guard;
 function fill(x,y){
  const img=snap(),a=img.data,p=y*size+x;
  guard??=fillGuard(base,size);
  if(!guard[p])return;
  const radius=Math.min(5,guard[p]-1);
  const rgb=color.match(/../g).map(v=>parseInt(v,16));
  const effect=+fx.value,metallic=tier===2&&special.indexOf(color)>=56;const stack=[p],seen=new Uint8Array(size*size);
  while(stack.length){
    const j=stack.pop(),k=j*4;
    if(seen[j]||!guard[j])continue;
    seen[j]=1;
    const glint=metallic?Math.round(40*Math.cos((j%size+Math.floor(j/size))*.035)):0;
    const X=j%size,Y=Math.floor(j/size),u=X%42-21,v=Y%42-21;
    let mix=0;
    switch(effect){
     case 1:mix=(X+Y)%36<16?.66:0;break;
     case 2:mix=u*u+v*v<95?.85:0;break;
     case 3:mix=.83*Math.min(1,Math.hypot(X-x,Y-y)/220);break;
     case 4:mix=.42*Math.sin((X+Y)*.014);break;
     case 5:mix=((X>>5)^(Y>>5))&1?.64:0;break;
     case 6:mix=Math.sin(X*.13+3*Math.sin(Y*.035+X*.012))>.2?-.76:.24;break;
     case 7:mix=Math.hypot(u,v)<10+5*Math.sin(5*Math.atan2(v,u))?.85:0;break;
     case 8:mix=(X*71+Y*43+X*Y)%197===0?1:-.43+.32*Math.sin(X*.026+Math.sin(Y*.024)*3);break;
     case 10:{const r=Math.hypot(u,v*1.25)+3*Math.sin(u*.32+v*.14);mix=r<9?-.22:r<15?-.78:0;break}
     case 11:mix=(u*u/196+v*v/196-1)**3+u*u*v**3/537824<0?.85:0;break;
     case 9:mix=(Math.floor(X/47)*7+Math.floor(Y/47)*3+(X%47>Y%47?4:0))%9*.1-.36;break;
    }
    for(let b=0;b<3;b++)a[k+b]=rgb[b]*(1-Math.abs(mix))+255*Math.max(0,mix)+glint;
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
  return [at(ox+(e.clientX-r.left)/r.width/zoom),at(oy+(e.clientY-r.top)/r.height/zoom)];
 }
 let last,frame;
 function stroke(pos){
  g.lineWidth=+$('.controls input[type=range]').value;g.lineCap=mode===3?'square':'round';g.strokeStyle=mode===2?'white':'#'+color;
  if(mode===4){
   g.fillStyle='#'+color;g.globalAlpha=.7;
   const steps=Math.ceil(Math.hypot(pos[0]-last[0],pos[1]-last[1])/4)+1;
   for(let j=0;j<steps*g.lineWidth;j++){
    const f=Math.random(),a=Math.random()*6.283,r=Math.sqrt(Math.random())*g.lineWidth*.49;
    g.fillRect(last[0]+(pos[0]-last[0])*f+Math.cos(a)*r,last[1]+(pos[1]-last[1])*f+Math.sin(a)*r,1.8,1.8);
   }
   g.globalAlpha=1;
  }else{g.beginPath();g.moveTo(...last);g.lineTo(pos[0]+.01,pos[1]);g.stroke()}
  const pad=Math.ceil(g.lineWidth/2)+2,x=Math.max(0,Math.min(last[0],pos[0])-pad),y=Math.max(0,Math.min(last[1],pos[1])-pad);
  const area=g.getImageData(x,y,Math.min(size-x,Math.abs(last[0]-pos[0])+2*pad),Math.min(size-y,Math.abs(last[1]-pos[1])+2*pad));
  for(let n=0;n<area.width*area.height;n++){
   const k=((y+Math.floor(n/area.width))*size+x+n%area.width)*4;
   if(base.data[k]<150)area.data.set(base.data.subarray(k,k+3),4*n);
  }
  g.putImageData(area,x,y);last=pos;if(!frame)frame=requestAnimationFrame(()=>{frame=0;render()});
 }
 const pointers=new Map();
 function norm(e){const r=view.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]}
 function gesture(){
  const [a,b=a]=pointers.values();
  return [(a[0]+b[0])/2,(a[1]+b[1])/2,Math.max(.001,Math.hypot(a[0]-b[0],a[1]-b[1]))];
 }
 let navigating=false;
 view.onpointerdown=e=>{
  if(e.button!==0||pointers.size>=(premium?2:1))return;
  view.setPointerCapture(e.pointerId);pointers.set(e.pointerId,norm(e));
  if(pointers.size===2||pan||navigating){
   if(active!==null&&mode){g.putImageData(back.pop(),0,0);sync();render()}
   navigating=true;active=null;return;
  }
  active=e.pointerId;last=point(e);
  if(mode){back.push(snap());stroke(last)}
 };
 view.onpointermove=e=>{
  if(!pointers.has(e.pointerId))return;
  const before=gesture();pointers.set(e.pointerId,norm(e));
  if(navigating){const after=gesture();scale(zoom*after[2]/before[2],before[0],before[1],after[0],after[1]);return}
  if(mode&&active===e.pointerId)stroke(point(e));
 };
 view.onpointerup=view.onpointercancel=view.onlostpointercapture=e=>{
  if(!pointers.delete(e.pointerId))return;
  if(active===e.pointerId){
   if(e.type==='pointerup'){
    if(!mode){back.push(snap());fill(...point(e))}
    if(back.length>9)back.shift();forward.length=0;sync();
   }else if(mode){g.putImageData(back.pop(),0,0);render()}
   active=null;
  }
  if(!pointers.size)navigating=false;
 };
 if(premium)view.onwheel=e=>{if(e.ctrlKey||e.metaKey||!e.shiftKey)return;e.preventDefault();scale(zoom*(e.deltaY<0?1.2:1/1.2),...norm(e))};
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
