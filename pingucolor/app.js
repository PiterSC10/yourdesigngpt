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
function pcHelp(){
 if(document.querySelector('dialog.pcGuide[open]'))return;
 const d=popPC(t('Descubre PinguColor','Discover PinguColor'));d.classList.add('pcGuide');
 const intro=document.createElement('div');intro.className='pcHelloGuide';
 const img=document.createElement('img');img.src='pinti.png';img.alt='PinguColor';intro.append(img);
 const welcome=document.createElement('strong');welcome.textContent=t('¡Hola, artista! ¿Qué quieres hacer?','Hi, artist! What would you like to do?');intro.append(welcome);d.append(intro);
 const grid=document.createElement('div');grid.className='pcGuideGrid';d.append(grid);
 const jump=id=>$(id).scrollIntoView({block:'start'});
 const steps=[
 ['🐧','Mi perfil','My profile','En Mi mundo, elige un avatar y un apodo. También puedes pintar directamente sin registrarte.','Choose an avatar and nickname in My world. You can also paint without signing up.',()=>$('#pcArtistProfile').click()],
 ['👨‍👩‍👧‍👦','Mi familia','My family','¿Compartís la tablet? Crea hasta cuatro perfiles. Elige el tuyo antes de pintar para tener tu propio museo.','Sharing a tablet? Create up to four profiles. Pick yours before painting to keep your own museum.',()=>pcFamily.profileMenu()],
 ['🎨','Empieza a pintar','Start painting','Elige uno de los ocho dibujos gratis o pulsa «Sorpréndeme». Las fichas con candado indican qué plan necesitas.','Pick a free sheet or try Surprise me. Locked pictures need a plan.',()=>jump('#samples')],
 ['🖌️','Prueba el pincel','Try the brush','Practica con la jirafa. Elige un color y toca una zona para rellenarla. Arrastra el pincel, amplía con el zoom y usa ↶ para deshacer.','Try the giraffe. Choose a colour and tap an area to fill it. Drag the brush, zoom in or press ↶ to undo.',()=>studio(0)],
 ['💾','Sigue pintando','Keep painting','Espera a ver «Borrador guardado». Al volver, pulsa «Continuar donde lo dejaste». Con Guardar conservas otra versión en este navegador.','Wait for Draft saved. Next time, choose Continue where you left off. Save keeps a separate version in this browser.',()=>$('#pcResume button')?.click()||(!$('#pcResume button')&&jump('#samples'))],
 ['❤️','Mis favoritos','Favourites','Toca el corazón antes o después de pintar. Vuelve a tocarlo para quitar el favorito. Tu museo queda igual.','Tap the heart at any time. Tap again to remove a favourite. Your museum stays the same.',()=>$('#favV3').click()],
 ['🖼️','Mi museo','My museum','Colorea el 60 % del interior y pulsa «Terminar obra». La marca azul muestra u oculta la obra en el museo.','Colour 60% of the inside and press Finish artwork. The blue tick shows or hides it in your museum.',()=>$('#myMuseum').click()],
 ['🏆','Mis grandes logros','My achievements','En Premium, termina 15 dibujos de una colección para lograr su diploma. Reúne los 20 para el certificado final. También hay retos de banderas, mandalas y Master Artist.','With Premium, finish 15 pictures per collection for a diploma. Collect 20 for the final certificate. Try flags, mandalas and Master Artist too.',()=>showV3('categoryAwards')],
 ['📚','Mis cuadernos','My books','Descarga o imprime una ficha desde el editor. Con Plus reúne hasta 20 páginas en un PDF y con Premium hasta 50.','Print a sheet in the studio or create a PDF book with up to 20 pages on Plus or 50 on Premium.',()=>tier?book():families('plus')],
 ['☁️','Copias y dispositivos','Backups and devices','Con un adulto, guarda una copia del perfil y ábrela en otro dispositivo. Se abre por separado. La nube de Plus y Premium requiere verificar el correo y guardar la copia manualmente.','With an adult, save your profile and open it separately on another device. Plus and Premium cloud backups require a verified email and a manual save.',()=>pcFamily.backups()],
 ['⭐','Planes en familia','Family plans','Compara Gratis, Plus y Premium con un adulto. Los ocho dibujos gratuitos incluyen todas las herramientas de pintura.','Compare Free, Plus and Premium with an adult. All eight free pictures include every painting tool.',()=>jump('#planes')],
 ['🔑','Recuperar acceso','Restore access','Pide a un adulto que use el correo de compra o del regalo y abra el enlace en 15 minutos. Para traer los dibujos, abre también tu copia.','Use the adult purchase or gift email and open the link within 15 minutes. Open your backup separately for your artwork.',()=>families('recover')]
 ];
 steps.forEach(([icon,es,eng,body,english,go],j)=>{
  const card=document.createElement('article');card.style.setProperty('--glow',['#6affeb','#ffb8ea','#ffe481','#b5caff'][j%4]);
  const h=document.createElement('h3'),p=document.createElement('p'),symbol=document.createElement('span');
  symbol.textContent=icon;symbol.setAttribute('aria-hidden','true');h.append(symbol,(j+1)+'. '+t(es,eng));p.textContent=t(body,english);card.append(h,p);
  const b=pcButton(card,t('¡Llévame allí!','Take me there')+' →',()=>{d.close();go()},'pcTake');
  b.setAttribute('aria-label',b.textContent+' '+t(es,eng));grid.append(card)
 })
}
$('#help').onclick=pcHelp;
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
function useNewMandala(i){
 try{
  const k='pc2-mandala-style-'+i;
  if(!pcFamily.storage.getItem(k))pcFamily.storage.setItem(k,savedArtwork(i)||mandalaDone.has(i)?'original':'petals');
  return pcFamily.storage.getItem(k)==='petals'
 }catch{return false}
}
// Preserve the geometry of any worksheet already saved on this device.
function newPractice(id){
 if(id<420||id>=450||!allowed(id))return false;
 try{
  const k='pc2-practice-'+id;
  if(!pcFamily.storage.getItem(k))pcFamily.storage.setItem(k,savedArtwork(id)?'original':'cards');
  return pcFamily.storage.getItem(k)==='cards'
 }catch{return false}
}
function practice(c,id,answer=false){
 const ctx=c.getContext('2d'),kind=Math.floor((id-420)/10),level=id%10;
 ctx.save();ctx.scale(c.width/1000,c.height/1000);ctx.fillStyle='white';ctx.fillRect(0,0,1000,1000);
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
 const ink='#222036',tones=['#ffbb40','#54cec0','#fa8196','#93aaff','#badf65','#c69bff'];
 function finish(col){ctx.fillStyle=answer?col:'white';ctx.fill();ctx.strokeStyle=ink;ctx.lineWidth=5;ctx.stroke()}
 function label(s,x,y,n,w,col=ink){ctx.fillStyle=col;ctx.font='bold '+n+'px sans-serif';ctx.fillText(s,x,y,w)}
 function symbol(x,y,r,shape,col){
  ctx.beginPath();
  if(!shape)ctx.arc(x,y,r,0,Math.PI*2);
  else for(let j=0;j<shape;j++){
   const a=j*2*Math.PI/shape-Math.PI/2,d=shape===10&&j%2?r*.52:r;
   ctx.lineTo(x+d*Math.cos(a),y+d*Math.sin(a))
  }
  ctx.closePath();finish(col)
 }
 label([t('Calcula','Solve'),t('Cuenta','Count'),t('Sigue la serie','Continue the pattern')][kind],500,76,65,620);
 symbol(110,75,46,10,tones[level%6]);symbol(890,75,46,10,tones[level%6]);
 for(let j=0;j<6;j++){
  const y=207+137*j,col=tones[(j+level)%6],a=1+(level*3+j*5)%9,b=1+(level+j*3)%7,step=level+1;
  ctx.beginPath();if(ctx.roundRect)ctx.roundRect(45,y-58,910,116,34);else ctx.rect(45,y-58,910,116);finish(col+'25');
  let result;
  if(kind===1){
   result=1+(level*7+j*3)%10;
   for(let z=0;z<result;z++)symbol(115+z*70,y,28,[0,3,4,5,6,10][(level+j)%6],col)
  }else if(kind===0){
   const minus=(level+j)%2;
   label(minus?(a+b)+' − '+b+' =':a+' + '+b+' =',422,y,65,600);
   result=minus?a:a+b
  }else{
   const first=1+j+(level%3)*3;
   label([0,1,2,3].map(n=>first+step*n).join('   ·   '),422,y,57,665);
   result=first+4*step
  }
  ctx.beginPath();if(ctx.roundRect)ctx.roundRect(805,y-46,120,92,24);else ctx.rect(805,y-46,120,92);finish(col);
  if(answer)label(result,865,y,54,104)
 }
 ctx.restore();return c
}

function picture(i,size){
 if(i>=1576&&i<1586)return pcAnimalMandala(canvas(size),i-1576);
 if(i>=1546&&i<1576)return pcEdition(canvas(size),500+i-1546);
 if(i>=1510&&i<1546)return pcPrint(canvas(size),i);
 if(i>=1105&&i<1510)return pcEdition(canvas(size),i-1105);

 const c=canvas(size),g=c.getContext('2d',{willReadFrequently:true});
 g.fillStyle='white';g.fillRect(0,0,size,size);
 if(i>=520&&i<570&&allowed(i)&&!pcVintage(i)){
  try{pcFamily.storage.setItem('pc2-mandala-style-'+i,'vip')}catch{}
  return pcMagic(c,i-520)
 }
 if([523,544,548].includes(i)&&allowed(i)&&useNewMandala(i)){
  const petals=({523:8,544:12,548:16})[i];g.translate(size/2,size/2);g.scale(size/1000,size/1000);g.lineWidth=4.4;g.strokeStyle='#171526';
  for(let band=0;band<3;band++){
   const r=80+band*126,slices=petals*(band===2?2:1);
   g.save();g.rotate(band*Math.PI/petals);
   for(let j=0;j<slices;j++){
    const scale=3.14*r/slices;
    for(const f of [1,.52]){
     g.beginPath();g.moveTo(0,-r-59+59*f);g.bezierCurveTo(-scale*f*1.35,-r-30,-scale*f,-r-82,0,-r-59-59*f);g.bezierCurveTo(scale*f,-r-82,scale*f*1.35,-r-30,0,-r-59+59*f);g.stroke()
    }
    g.rotate(Math.PI*2/slices)
   }
   g.restore()
  }
  for(const r of [37,73,202,328,457,468]){g.beginPath();g.arc(0,0,r,0,2*Math.PI);g.stroke()}
  g.resetTransform();return c
 }
 if(newPractice(i))return practice(c,i);
 const img=art.get(i);if(img?.lesson!=null)return worksheet(c,img);
 g.imageSmoothingQuality='high';
 if(typeof img==='string'){
  if(!contours.has(i)){if(contours.size>=40)contours.delete(contours.keys().next().value);contours.set(i,inkPath(img))}
  const path=contours.get(i);
  g.translate(size*.04,size*.04);g.scale(size*.92/600,size*.92/600);g.fillStyle='black';g.fill(path,'evenodd');g.lineJoin='round';g.lineWidth=1.15;g.stroke(path);g.resetTransform();
 }else if(img)g.drawImage(img,size*.04,size*.04,size*.92,size*.92);
 else if(thumbs[Math.floor(i/100)]?.naturalWidth)g.drawImage(thumbs[Math.floor(i/100)],i%10*168,Math.floor(i%100/10)*168,168,168,0,0,size,size);
 if(img&&seams[i]){
  g.setTransform(size/600,0,0,size/600,0,0);g.lineCap='round';g.lineWidth=4.5;
  g.stroke(new Path2D(seams[i]));g.resetTransform();
 }
 return c;
}
// Completion is independent of the stored image and of award eligibility.
const casualDone=new Set((()=>{try{const a=JSON.parse(pcFamily.storage.getItem('pc2-casual-done')||'[]');return Array.isArray(a)?a.filter(i=>Number.isInteger(i)&&i>=0&&i<1586):[]}catch{return []}})());
function savedArtwork(i){try{return pcFamily.storage.getItem('pc2-work-'+i)}catch{return null}}
function awardDrawing(i){return tier===2&&(i<300||i>=500&&i<570)}
function artworkDone(i){
 if(awardDrawing(i))return i<300?categoryDone.has(i):i<520?masterDone.has(i):mandalaDone.has(i);
 return casualDone.has(i)||categoryDone.has(i)||masterDone.has(i)||mandalaDone.has(i);
}
function artworkBadge(el,i){
 if(!allowed(i))return;
 el.dataset.artworkId=String(i);
 const done=museumIds.has(i)&&!hiddenWorks.has(i);
 el.classList.remove('artwork-done');decorateCard(el,i);
 const label=el.querySelector('span')?.textContent||names[i]||'';
 if(done)el.setAttribute('aria-label',label+' · '+t('En Mi museo','In My museum'));
 else el.removeAttribute('aria-label');
}
function refreshArtworkBadges(i){
 document.querySelectorAll('[data-artwork-id="'+i+'"]').forEach(el=>artworkBadge(el,i));
}
function solvedRoom(i){
 if(!allowed(i)||art.get(i)?.lesson!==11||art.get(i).j<12)return;
 casualDone.add(i);store('casual-done',[...casualDone]);museumIds.add(i);refreshArtworkBadges(i);updatePersonal()
}
function tile(parent,i,label,action,tone){
 const b=document.createElement('button');b.className='tile';
 if(tone)b.style.setProperty('--tone',tone);
 const text=document.createElement('span');text.textContent=label;
 const size=parent.matches('.bookgrid')?160:340,img=picture(i,size);b.append(img,text);
 if(art.get(i)?.lesson===3&&!pcFlags.has(art.get(i).fields[2]))ensureArt([i]).then(()=>{if(img.isConnected)img.replaceWith(picture(i,size))}).catch(()=>{});b.onclick=()=>action(b);parent.append(b);if(parent.id!=='groups'&&!parent.matches('.bookgrid'))artworkBadge(b,i);return b;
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
  await ensureArt(items.filter(Number.isInteger));await loadPDF();await document.fonts.ready;
  const doc=new window.jspdf.jsPDF({unit:'mm',format:'a4',compress:true});
  const center=(text,y,size)=>{doc.setFont('helvetica','bold');doc.setFontSize(Math.min(size, size*178/Math.max(1,doc.getTextWidth(text))));doc.text(text,105,y,{align:'center'})};
  function caption(text,y){
   const c=pcNameStrip(text);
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
async function book(education=false){
 education=education===true&&tier===2;
 if(!tier)return families();
 openPanel(t('Crea tu cuaderno','Create your book'),input+'<div class="grid bookgrid"></div><div class="sticky"><button class="cta" disabled></button></div>');
 const chosen=new Set(),save=$('.sticky button');
 function update(){save.disabled=!chosen.size;save.textContent=t('Vista previa PDF','Preview PDF')+' · '+chosen.size+'/'+limit()}
 const ids=available().filter(i=>!education||i>=570&&i<1105),grid=$('.bookgrid'),nav=document.createElement('div');nav.className='row';grid.before(nav);
 function pageAt(start){
  grid.replaceChildren();nav.replaceChildren();
  for(const [label,pos] of [['←',start-24],[(start+1)+' – '+Math.min(start+24,ids.length)+' / '+ids.length,-1],['→',start+24]]){
   const b=document.createElement('button');b.textContent=label;b.className='outline';b.disabled=pos<0||pos>=ids.length;b.onclick=()=>pageAt(pos);nav.append(b)
  }
 ids.slice(start,start+24).forEach(i=>tile(grid,i,names[i],b=>{
   if(chosen.has(i))chosen.delete(i);
   else if(chosen.size<limit())chosen.add(i);
   else return alert(t('Límite de láminas · ','Sheet limit · ')+limit());
   b.ariaPressed=String(chosen.has(i));update();
 }).ariaPressed=String(chosen.has(i)));
 }
 pageAt(0);
 update();save.onclick=()=>pcPreview(save,[...chosen],$('#title').value,true);
}
function colourGuide(source,id,n=900){
 if(newPractice(id))return practice(canvas(n),id,true);
 const out=canvas(n),ctx=out.getContext('2d');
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
  else if(id===1)hex=area>.008?'fffaf0':'34344b';
  else if(id===3)hex=area>.012?'ac9dc2':'dbb6c4';
  else if(id===4)hex=y>.7?'e6dfaa':'75ae55';
  else if(id===6)hex=area>.015?'aec1cd':'e9eff3';
  else if(id===10)hex=area>.01?'cf8544':'ffe6b5';
  else if(id===20||id===21)hex=area>.007?'a9b5c5':'ebc2c6';
  else if(id===60)hex=area>.017?'ffd447':'ff952b';
  else if(id===61)hex=area>.015?'fff0a1':'e7cc7c';
  else if(id===62)hex=area>.15?'62b6ed':'82c576';
  else if(id===70)hex=area>.08?'81cfed':'e4e6ed';
  else if(id===71)hex=area>.05?'e6e3dc':'afa8a5';
  else if(id===81)hex=y>.82?'885a35':'337e4b';
  else if(id===477)hex=y>.6?'765448':'6dbee7';
  else if(id===499)hex=area>.01?'ffdb59':'ff9330';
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
let studioTicket=0;
async function studio(i){
 if(!allowed(i))return families();
 const premium=tier>=1||pcDemoIds.includes(i);
 const ticket=++studioTicket;
 let resumeDraft;try{await ensureArt([i]);await pcFamily.wait();resumeDraft=await pcFamily.draft(i)}catch{alert(t('No se pudo abrir la ficha. Inténtalo otra vez.','Unable to open the sheet. Please try again.'));return}
 if(ticket!==studioTicket)return;
 openPanel(names[i],`<div class="studio"><canvas id="art"></canvas><div class="controls">
 <div class="colors"></div><div class="row modes"><button>${t('Rellenar','Fill')}</button><button>${t('Pincel','Brush')}</button><button>${t('Goma','Eraser')}</button></div>
 <input type="range" min="4" max="90" value="24" aria-label="${t('Grosor','Width')}">
 <div class="row"><button id="undo">↶ ${t('Deshacer','Undo')}</button><button id="redo">↷ ${t('Rehacer','Redo')}</button></div>
 ${input}<div class="row"><button class="cta" id="png">${t('Guardar','Save')} PNG</button><button id="pdf">${t('Vista previa','Preview')} PDF</button><button id="award">${t('Diploma','Award')}</button></div></div></div>`);
 if(premium||tier>0){
  $('.modes').insertAdjacentHTML('beforeend','<button>'+t('Rotulador','Marker')+'</button>'+(premium?'<button>'+'Spray'+'</button>':''));
  $('#title').placeholder=t('Título para imprimir','Print title');
  const decoration=document.createElement('div');decoration.className='pc-print';
  decoration.innerHTML='<span>'+t('Título del PDF','PDF title')+'</span><input type="hidden" id="deco">';
  $('#title').after(decoration);
  for(const item of ['','★','♥','✿']){
   const b=document.createElement('button');b.textContent=item||t('Sin adorno','Plain');b.ariaPressed=String(!item);
   b.onclick=()=>{$('#deco').value=item;for(const el of decoration.querySelectorAll('button'))el.ariaPressed=String(el===b)};
   decoration.append(b)
  }
 }
 const size=1440,c=picture(i,size),view=canvas(640);
 view.id='art';$('#art').replaceWith(view);
 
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
 const guide=i>=1576&&i<1586?pcAnimalMandala(canvas(900),i-1576,true):i>=1510?colourGuide(c,i):i>=1105?pcEdition(canvas(900),i-1105,true):i>=570?worksheet(canvas(900),art.get(i),true):colourGuide(c,i),ref=action('',()=>{});
 ref.style.marginLeft='auto';ref.style.padding='3px';ref.ariaLabel=t('Ampliar ejemplo pintado','Enlarge colour guide');
 guide.style.cssText='display:block;width:clamp(52px,7vw,88px);border-radius:11px';ref.append(guide,t('Ejemplo','Guide'));
 ref.onclick=()=>{
  const d=document.createElement('dialog'),large=canvas(900);
  large.getContext('2d').drawImage(guide,0,0);large.style.cssText='display:block;width:min(78vw,70dvh)';
  d.style.cssText='border:0;border-radius:20px;text-align:center';d.append(large,t('Toca para cerrar','Tap to close'));document.body.append(d);
  d.onclick=()=>d.close();d.onclose=()=>d.remove();d.showModal();
 };
 const fx={value:0},effects=[],samples=[];
 const boxOf=(cls,text='')=>{const el=document.createElement('div');el.className=cls;if(text)el.textContent=text;return el};
 const controls=$('.controls'),historyRow=$('#undo').parentElement,chip=boxOf('pc-chip'),notice=boxOf('pc-active');
 stage.className='pc-stage';controls.classList.add('pc-open');
 const current=boxOf('pc-current');current.setAttribute('role','status');
 for(const b of historyRow.children){b.title=b.textContent;b.setAttribute('aria-label',b.textContent);b.textContent=b.id==='undo'?'↶':'↷'}
 notice.append(chip,current,historyRow);controls.prepend(notice);
 const heading=text=>boxOf('pc-caption',text);
 if(premium){
  const box=document.createElement('div');box.style.cssText='justify-content:center;display:flex;align-items:center;gap:5px;flex-wrap:wrap;flex:1';
  const minus=action('−',()=>scale(zoom/1.5)),pct=action('100%',()=>scale(1)),plus=action('+',()=>scale(zoom*1.5)),hand=action('✋',()=>{pan=!pan;hand.ariaPressed=String(pan);hand.style.background=pan?'#ffd36a':'#efe9ff';updatePointer()});
  panButton=hand;box.append(minus,pct,plus,hand);tools.prepend(box);
  hand.ariaLabel=t('Mover dibujo','Pan drawing');pct.title=t('Restablecer','Reset');minus.ariaLabel='Zoom −';plus.ariaLabel='Zoom +';
  const slider=document.createElement('input');slider.type='range';slider.min=100;slider.max=800;slider.value=100;slider.style.width='100%';slider.ariaLabel=t('Zoom de precisión','Precision zoom');slider.oninput=()=>scale(+slider.value/100);box.append(slider);
  tools.update=()=>{slider.value=Math.round(zoom*100);pct.textContent=Math.round(zoom*100)+'%';minus.disabled=zoom===1;plus.disabled=zoom===8};
  t(['Liso','Rayas','Lunares','Difuminado circular','Degradado vertical','Cuadros','Cebra','Estrellas','Galaxia','Cristal','Leopardo','Corazones'],['Solid','Stripes','Dots','Radial fade','Vertical gradient','Checks','Zebra','Stars','Galaxy','Crystal','Leopard','Hearts']).forEach(v=>effects.push(v));
 }
 function scale(z,u=.5,v=.5,x=u,y=v){
  const next=Math.max(1,Math.min(8,z)),limit=1-1/next;
  ox=Math.max(0,Math.min(limit,ox+u/zoom-x/next));oy=Math.max(0,Math.min(limit,oy+v/zoom-y/next));zoom=next;render();
 }
 function render(){
  const target=Math.min(size,Math.max(1,Math.round(view.getBoundingClientRect().width*Math.min(devicePixelRatio,2.5))));
  if(target!==view.width)view.width=view.height=target;
  const ctx=view.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(c,ox*size,oy*size,size/zoom,size/zoom,0,0,target,target);
  // Repaint contours in display coordinates at high zoom without touching saved pixels.
  if(zoom>1&&typeof art.get(i)==='string'&&contours.has(i)&&!(i>=520&&i<570&&!pcVintage(i))&&!newPractice(i)){
   const k=target*zoom;
   ctx.save();ctx.translate((.04-ox)*k,(.04-oy)*k);ctx.scale(.92*k/600,.92*k/600);
   ctx.lineJoin='round';ctx.lineWidth=1.15;ctx.fillStyle=ctx.strokeStyle='#000';
   ctx.fill(contours.get(i),'evenodd');ctx.stroke(contours.get(i));ctx.restore()
  }
  tools.update?.();
 }
 const observer=new ResizeObserver(render);observer.observe(view);
 modal.addEventListener('close',()=>observer.disconnect(),{once:true});
 render();
 const g=c.getContext('2d'),snap=()=>g.getImageData(0,0,size,size),base=snap();
 const back=[],forward=[],undo=$('#undo'),redo=$('#redo');
 let progressChanged,saveDraft;
 const maxSteps=matchMedia('(pointer:coarse)').matches?5:9;
 function sync(){
  for(const [b,count] of [[undo,back.length],[redo,forward.length]]){
   b.disabled=!count;b.dataset.steps=String(count);
   const name=b===undo?t('Deshacer','Undo'):t('Rehacer','Redo');
   b.title=name+' · '+count;b.setAttribute('aria-label',b.title)
  }
  progressChanged?.();saveDraft?.()
 }
 function restore(from,to){if(from.length){to.push(snap());g.putImageData(from.pop(),0,0);render();sync()}}
 undo.onclick=()=>restore(back,forward);redo.onclick=()=>restore(forward,back);sync();
 let mode=0,color,active=null;
 // Native pointer, independent of the drawing bitmap and its zoom.
 const painter=new Image();
 function updatePointer(){
  if(pan||mode===8||mode===2||mode===13||!color||!painter.naturalWidth){
   view.style.cursor=pan?'grab':'crosshair';return
  }
  const pointer=canvas(48),p=pointer.getContext('2d');
  p.imageSmoothingQuality='high';
  const w=40*1.79,h=w*painter.naturalHeight/painter.naturalWidth;
  p.save();p.beginPath();p.ellipse(28,16,19,13,0,0,Math.PI*2);p.clip();
  p.drawImage(painter,8+(40-w)*1.04,3+(26-h)*.106,w,h);p.restore();
  p.lineCap='round';p.lineJoin='round';
  function line(a,b,x,y,width,ink){
   p.strokeStyle=ink;p.lineWidth=width;p.beginPath();p.moveTo(a,b);p.lineTo(x,y);p.stroke()
  }
  line(8,38,26,20,8,'white');line(8,38,26,20,6,'#27214d');
  line(8,38,26,20,3.5,'#ffb239');line(8,38,13,33,4,'#bdeaff');
  p.beginPath();p.moveTo(2,45);p.quadraticCurveTo(3,30,12,39);p.quadraticCurveTo(13,44,2,45);
  p.closePath();p.fillStyle='#'+color;p.fill();p.strokeStyle='#27214d';p.lineWidth=1.3;p.stroke();
  view.style.cursor='url("'+pointer.toDataURL()+'") 2 45, crosshair'
 }
 painter.onload=updatePointer;
 if(matchMedia('(any-pointer:fine)').matches)painter.src='portada.webp';
 const modes=[...body.querySelectorAll('.modes button')];
 function select(button){
  updatePointer();
  for(const b of modes)if(b)b.ariaPressed=String(b===button);
  for(const b of controls.querySelectorAll('.pc-stamps button'))b.ariaPressed=String(b===button);
  current.textContent=button?.textContent||'';
  for(let n=0;n<samples.length;n++)samples[n].ariaPressed=String((mode===0||mode===9)&&fx.value===n);
  if(mode===0||mode===9)current.textContent=(mode===0?t('Una zona','One area'):t('Mismo color','Same colour'))+(premium?' · '+effects[fx.value]:'');
 }
 modes.forEach((b,j)=>b.onclick=()=>{if(pan)panButton.click();mode=j;select(b)});modes[0].click();
 const free='ef4444 ff913b ffda32 85cc42 19b797 29b9fc 3167df 9848cd f65ab0 955332 303040 ffffff'.split(' ');
 const basic=['ef4444','b91c1c','ff8989','ff913b','d65d13','ffc58b','ffda32','e0ac00','fff0a1','85cc42','358a34','c5e99b','19b797','00796c','9ce7d7','29b9fc','087fbc','b5e9ff','3167df','193d9c','a6baf8','9848cd','64228a','dbb7fa','f65ab0','bd256a','ffc0dd','955332','6e361e','d3a484','303040','15151c','777787','b9b9c5','e4e4eb','ffffff'];
 const palettes=premium?pcArtistTones():[[null,tier===1?basic:free]];
 const colorsRoot=$('.colors');colorsRoot.classList.add('tone-palette');
 let metallicTone=false;
 const moreColors=boxOf('pc-trays'),swatches=[];
 function showColor(hex,metal=false){
  color=hex;metallicTone=metal;controls.querySelector('.pcNib')?.refresh?.();chip.style.background='#'+hex;chip.title='#'+hex;
  updatePointer();
  for(const b of swatches)b.ariaPressed=String(b.dataset.hex===hex&&b.classList.contains('metallic-swatch')===metal);
  if(premium&&samples.length)previewFill()
 }
 palettes.forEach(([label,hues],group)=>{
  const tray=boxOf('pc-tray'),grid=boxOf('palette-swatches');
  tray.style.setProperty('--tone','#'+hues[3]);tray.append(heading(label||t('Colores','Colours')),grid);
  for(const hex of (group?hues:['ffffff','000000',...hues.filter(v=>!['ffffff','000000'].includes(v))])){
   const b=document.createElement('button');b.style.background='#'+hex;b.dataset.hex=hex;b.ariaLabel=(label||'')+' #'+hex;b.title=b.ariaLabel;
   if(group===11)b.classList.add('metallic-swatch');
   b.onclick=()=>{showColor(hex,group===11);if(mode===2||mode===8||mode===13)modes[1].click()};grid.append(b);swatches.push(b)
  }
  (group?moreColors:colorsRoot).append(tray)
 });
 showColor(palettes[0][1][0]);
 const fillTitle=heading(t('🪣 Relleno automático','🪣 Automatic fill'));
 const hint=boxOf('pc-how',t('Elige un color y toca un hueco. Se pinta hasta el borde.','Pick a colour and tap a space to fill it to the edge.'));
 if(!premium){
  $('.modes').before(fillTitle,hint);modes[0].textContent=t('Una zona','One area');
  modes[0].click()
 }
 let mirror=false,stamp='★',hue=0;
 if(premium){
  const area=document.createElement('div');area.className='plus-tools';
  $('.modes').after(area);
  const decorations=boxOf('pc-decor');
  function choice(list,fn){
   const isStamp=list.length===9,group=boxOf(isStamp?'pc-stamps':'pc-frames');
   decorations.append(heading(list[0]),group);
   list.slice(1).forEach((v,j)=>{
    const b=document.createElement('button');b.textContent=v;
    b.onclick=()=>{fn(j+1);if(isStamp){select(b);current.textContent=t('Sello ','Stamp ')+v}};
    group.append(b)
   })
  }
  function button(label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=fn;area.append(b);return b}
  for(const [j,label] of t(['🌈 Arcoíris','🖍 Ceras','💧 Acuarela','🔎 Cuentagotas','Mismo color'],['🌈 Rainbow','🖍 Crayon','💧 Watercolour','🔎 Eyedropper','Same colour']).entries()){
   const b=button(label,()=>{if(pan)panButton.click();mode=j+5;select(b)});modes.push(b)
  }
  for(const [id,title] of [[11,t('✏️ Lápiz','✏️ Pencil')],[12,t('💡 Neón','💡 Neon')],[13,t('🌀 Difuminar','🌀 Blend')]]){
   const b=button(title,()=>{if(pan)panButton.click();mode=id;select(b)});modes[id]=b
  }
  const flip=button(t('↔ Simetría','↔ Mirror'),()=>{mirror=!mirror;flip.ariaPressed=String(mirror)});
  const sample=button(t('🎲 Sorpresa','🎲 Surprise'),()=>{const all=swatches;all[Math.floor(Math.random()*all.length)].click();sample.style.borderColor='#'+color;sample.style.borderWidth='4px'});
  const symbols=[t('Sellos','Stamps'),'★','♥','✿','☀','☾','♬','❄','◆'];
  choice(symbols,j=>{if(pan)panButton.click();stamp=symbols[j];mode=10});
  choice(t(['Marcos','Estrellas','Corazones','Flores','Arcoíris','Doble línea'],['Frames','Stars','Hearts','Flowers','Rainbow','Double line']),j=>{
   back.push(snap());if(back.length>maxSteps)back.shift();forward.length=0;sync();
   g.save();g.fillStyle='white';g.strokeStyle='white';g.lineWidth=86;g.strokeRect(0,0,size,size);
   g.lineWidth=6;g.strokeStyle='#'+color;g.strokeRect(5,5,size-10,size-10);
   if(j===5)g.strokeRect(32,32,size-64,size-64);
   else for(let a=0;a<4;a++){
    g.fillStyle='#'+color;g.font='28px sans-serif';g.textAlign='center';g.textBaseline='middle';
    for(let x=28;x<size-24;x+=48){if(j===4)g.fillStyle='hsl('+x/4+',82%,57%)';g.fillText(j===4?'●':symbols[j],x,26)}
    g.translate(size,0);g.rotate(Math.PI/2)
   }
   g.restore();sync();render()
  });
  t(['Madera','Ladrillo','Hierba','Arena','Agua'],['Wood','Brick','Grass','Sand','Water']).forEach(v=>effects.push(v));
  const actions=$('.modes'),fillModes=boxOf('pc-fill-modes'),patterns=boxOf('pc-patterns'),brushes=boxOf('pc-brushes');
  const width=$('.controls input[type=range]'),widthLabel=document.createElement('label');
  widthLabel.className='pc-width';widthLabel.append(t('Grosor','Width'),width);pcNib(width,()=>'#'+color);
  modes[0].textContent=t('Una zona','One area');
  fillModes.append(modes[0],modes[9]);
  function chooseFill(id){
   if(pan)panButton.click();mode=id;select(modes[id]);
   hint.textContent=id===0?t('Elige un color y toca un hueco. Se pinta hasta el borde.','Pick a colour and tap a space to fill it to the edge.'):t('Toca un color del dibujo. Cambiarán todas las zonas de ese color. El fondo va aparte.','Tap a colour to replace it across the drawing. The background stays separate.')
  }
  modes[0].onclick=()=>chooseFill(0);modes[9].onclick=()=>chooseFill(9);
  effects.forEach((name,n)=>{
   const b=document.createElement('button'),pic=canvas(112);pic.height=44;pic.setAttribute('aria-hidden','true');
   b.append(pic,name);b.onclick=()=>{fx.value=n;chooseFill(mode===9?9:0)};
   samples.push(b);patterns.append(b)
  });
  modes[8].onclick=()=>{if(pan)panButton.click();mode=8;select(modes[8]);current.textContent=t('Toca un color para copiarlo','Tap a colour to copy it')};
  brushes.append(...[1,11,3,6,7,4,12,5,13,2,8].map(n=>modes[n]));
  actions.replaceWith(fillTitle,fillModes,hint,patterns,heading(t('🖌️ Pintar','🖌️ Paint')),widthLabel,brushes);
  area.after(decorations);
  const column=boxOf('pc-column'),wide=matchMedia('(min-width:1050px)');
  const arrange=()=>{
   if(wide.matches){controls.after(column);column.append(colorsRoot,moreColors)}
   else{notice.after(colorsRoot);area.after(moreColors);column.remove()}
  };
  arrange();wide.addEventListener('change',arrange);
  modal.addEventListener('close',()=>wide.removeEventListener('change',arrange),{once:true});
  previewFill();chooseFill(0);
 }
 function tap(x,y){
  if(mode===8){
   color=Array.from(g.getImageData(x,y,1,1).data.slice(0,3),v=>v.toString(16).padStart(2,'0')).join('');
   showColor(color);modes[0].click();return false
  }
  if(mode!==10){
   guard??=fillGuard(base,size);
   if(!guard[y*size+x]&&(mode===9||!mirror||!guard[y*size+size-1-x]))return false
  }
  back.push(snap());
  if(mode===10){
   g.save();g.fillStyle='#'+color;g.font=(45+Number($('.controls input[type=range]').value)*2)+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(stamp,x,y);if(mirror)g.fillText(stamp,size-x,y);g.restore();render()
  }else if(mode===9){
   const im=snap(),a=im.data,p=y*size+x,orig=a.slice(p*4,p*4+3);
   guard??=fillGuard(base,size);
   if(guard[p]){
    // Keep the sheet background separate from enclosed regions.
    const outside=new Uint8Array(size*size),q=new Int32Array(size*size);let n=0;
    function add(k){if(guard[k]&&!outside[k]){outside[k]=1;q[n++]=k}}
    for(let j=0;j<size;j++){add(j);add(size*(size-1)+j);add(j*size);add(j*size+size-1)}
    for(let z=0;z<n;z++){const k=q[z];if(k%size)add(k-1);if(k%size<size-1)add(k+1);if(k>=size)add(k-size);if(k<size*(size-1))add(k+size)}
    const draw=pattern(+fx.value,color,metallicTone,x,y,0,0,size-1,size-1);
    for(let k=0;k<guard.length;k++)if(guard[k]&&outside[k]===outside[p]&&Math.abs(a[4*k]-orig[0])+Math.abs(a[4*k+1]-orig[1])+Math.abs(a[4*k+2]-orig[2])<36)draw(a,4*k,k%size,Math.floor(k/size));
    g.putImageData(im,0,0);render()
   }
  }else{fill(x,y);if(mirror)fill(size-1-x,y)}
  return true
 }
 const drawing=()=>mode>0&&mode<8||mode>=11&&mode<=13;
 function pattern(effect,hex,metallic,cx,cy,xmin,ymin,xmax,ymax){
  const rgb=hex.match(/../g).map(v=>parseInt(v,16)),light=Math.min(...rgb)>215,dark=Math.max(...rgb)<68;
  const radiusMax=Math.max(1,Math.hypot(Math.max(cx-xmin,xmax-cx),Math.max(cy-ymin,ymax-cy)));
  const density=effect===3||effect===4?1:Math.max(1,Math.min(5,84/Math.max(1,Math.min(xmax-xmin,ymax-ymin))));
  return (a,k,X,Y)=>{
    const glint=metallic?Math.round(90*Math.pow(.5+.5*Math.cos((X+Y)*.032),6)-26):0;
    X=Math.floor(X*density);Y=Math.floor(Y*density);
    const u=X%42-21,v=Y%42-21;
    let mix=0;
    switch(effect){
     case 3:{const f=Math.min(1,Math.hypot(X-cx,Y-cy)/radiusMax);mix=.92*f*f*(3-2*f);break}
     case 4:mix=.62-.96*(Y-ymin)/Math.max(1,ymax-ymin);break;
     case 1:mix=(X+Y)%36<16?.66:0;break;
     case 2:mix=u*u+v*v<95?.85:0;break;
     case 5:mix=((X>>5)^(Y>>5))&1?.64:0;break;
     case 6:mix=Math.sin(X*.13+3*Math.sin(Y*.035+X*.012))>.2?-.76:.24;break;
     case 7:{
      const angle=Math.abs(((Math.atan2(v,u)+Math.PI*2.7)%(Math.PI*.4))-Math.PI*.2);
      mix=Math.hypot(u,v)*(Math.cos(angle)+2.25*Math.sin(angle))<18?.85:0;break
     }
     case 8:{
      const gas=Math.sin(X*.026+Math.sin(Y*.024)*3);
      mix=(X*71+Y*43+X*Y)%197===0||Math.abs(u)*Math.abs(v)<2&&Math.abs(u)+Math.abs(v)<6?1:-.43+.4*gas;break
     }
     case 10:{const r=Math.hypot(u,v*1.25)+3*Math.sin(u*.32+v*.14);mix=r<9?-.22:r<15?-.78:0;break}
     case 11:{const h=u/15,k=-v/15;mix=(h*h+k*k-1)**3-h*h*k**3<0?.85:0;break}
     case 12:{const r=Math.hypot((X%390-195)*.22,Y%144-72);mix=.17*Math.sin(.53*r+Math.sin(X*.022)*2)+.09*Math.sin(r*2.7)+(r<10?-.35:0);break}
     case 13:mix=Y%49<5||(X+Math.floor(Y/49)%2*54)%108<5?.8:0;break;
     case 14:{const row=Y%36,col=Math.floor((X+Y-row)/19),u=(X+Y-row)%19;mix=Math.abs(u-8-(36-row)*Math.sin(col*47)*.28)<row*.14?-.28:.15*Math.sin(col*13)+.18*(1-row/36);break}
     case 15:{
      let grain=Math.imul(X,73856093)^Math.imul(Y,19349663);
      grain=Math.imul(grain^(grain>>>16),0x45d9f3b);
      mix=((grain^(grain>>>16))&255)/400-.32;break
     }
     case 16:{const wave=Math.sin(Y*.13+1.6*Math.sin(X*.027+Y*.018));mix=wave>.89?.66:wave*.16+.13*Math.cos(Y*.04+X*.02);break}
     case 9:mix=(Math.floor(X/47)*7+Math.floor(Y/47)*3+(X%47>Y%47?4:0))%9*.1-.36;break;
    }
    if(light&&mix>0)mix*=-.64;
    if(dark&&mix<0)mix*=-.7;
    for(let b=0;b<3;b++)a[k+b]=rgb[b]*(1-Math.abs(mix))+255*Math.max(0,mix)+glint;
  }
 }
 function previewFill(){
  samples.forEach((b,n)=>{
   const ctx=b.firstElementChild.getContext('2d'),im=ctx.createImageData(112,44);
   const draw=pattern(n,color,metallicTone,56,22,0,0,111,43);
   for(let k=0;k<112*44;k++){draw(im.data,4*k,k%112,Math.floor(k/112));im.data[4*k+3]=255}
   ctx.putImageData(im,0,0)
  })
 }
 let guard;
 function fill(x,y){
  const img=snap(),a=img.data,p=y*size+x;
  guard??=fillGuard(base,size);
  if(!guard[p])return;
  const radius=Math.min(5,guard[p]-1);
  const effect=+fx.value,metallic=premium&&metallicTone;
  const stack=[p],seen=new Uint8Array(size*size);
  // Mark queued pixels once. Large areas must not grow an unbounded JS stack.
  seen[p]=2;
  function enqueue(j){if(guard[j]&&!seen[j]){seen[j]=2;stack.push(j)}}
  let ymin=size,ymax=0,xmin=size,xmax=0;

  while(stack.length){
    const j=stack.pop(),k=j*4;
    if(seen[j]===1||!guard[j])continue;
    seen[j]=1;
    const X=j%size,Y=Math.floor(j/size);
    ymin=Math.min(ymin,Y);ymax=Math.max(ymax,Y);xmin=Math.min(xmin,X);xmax=Math.max(xmax,X);
    if(guard[j]<=radius){
     // Only travel towards ink when inside the guard.
     if(j%size&&guard[j-1]<guard[j])enqueue(j-1);
     if(j%size<size-1&&guard[j+1]<guard[j])enqueue(j+1);
     if(guard[j-size]<guard[j])enqueue(j-size);
     if(guard[j+size]<guard[j])enqueue(j+size);
     continue;
    }
    if(j%size)enqueue(j-1);
    if(j%size<size-1)enqueue(j+1);
    if(j>=size)enqueue(j-size);
    if(j<size*(size-1))enqueue(j+size);
  }
  const draw=pattern(effect,color,metallic,x,y,xmin,ymin,xmax,ymax);
  for(let Y=ymin;Y<=ymax;Y++)for(let X=xmin;X<=xmax;X++){
   const j=Y*size+X;if(seen[j]===1)draw(a,4*j,X,Y)
  }
  g.putImageData(img,0,0);render();
 }
 function point(e){
  const r=view.getBoundingClientRect(),at=n=>Math.min(size-1,Math.max(0,Math.floor(n*size)));
  return [at(ox+(e.clientX-r.left)/r.width/zoom),at(oy+(e.clientY-r.top)/r.height/zoom)];
 }
 let last,frame,pressure=1,sprayTimer;
 modal.addEventListener('close',()=>{clearInterval(sprayTimer);cancelAnimationFrame(frame)},{once:true});
 let tipKey='',tip,carry=0;
 function brushTip(kind){
  const key=kind+color;
  if(key===tipKey)return tip;
  tipKey=key;tip=canvas(96);const ctx=tip.getContext('2d');
  ctx.fillStyle='#'+color;
  if(kind===7){
   const wash=ctx.createRadialGradient(48,48,0,48,48,48);
   for(const [p,a] of [[0,'26'],[.56,'20'],[.83,'18'],[.93,'23'],[1,'00']])wash.addColorStop(p,'#'+color+a);
   ctx.fillStyle=wash;ctx.fillRect(0,0,96,96);
   const img=ctx.getImageData(0,0,96,96);
   for(let j=3;j<img.data.length;j+=4)img.data[j]*=.69+.55*Math.random();
   ctx.putImageData(img,0,0)
  }else if(kind===3){
   ctx.globalAlpha=.46;ctx.translate(48,48);ctx.rotate(-.63);ctx.fillRect(-39,-15,78,30)
  }else{
   for(let k=0;k<(kind===4?310:1300);k++){
    const angle=Math.random()*Math.PI*2,r=46*(kind===4?Math.random():Math.sqrt(Math.random()));
    const x=48+Math.cos(angle)*r,y=48+Math.sin(angle)*r;
    ctx.globalAlpha=kind===4?.4+Math.random()*.55:.2+Math.random()*.6;
    if(kind===4){ctx.beginPath();ctx.arc(x,y,.5+Math.random()*1.65,0,2*Math.PI);ctx.fill()}
    else ctx.fillRect(x,y,1+Math.random()*5,1.8)
   }
  }
  return tip
 }
 function stroke(pos,reflected=false){
  const width=+$('.controls input[type=range]').value,dx=pos[0]-last[0],dy=pos[1]-last[1],distance=Math.hypot(dx,dy);
  g.save();g.lineWidth=width;g.lineCap='round';g.strokeStyle=mode===2?'white':'#'+color;
  if(mode===11){
   // Pressure-sensitive graphite, with a coherent grain along each stroke.
   const w=Math.max(2,width*.32*pressure);
   g.lineWidth=w;g.globalAlpha=.38;
   g.beginPath();g.moveTo(...last);g.lineTo(pos[0]+.01,pos[1]);g.stroke();
   for(let j=0;j<22;j++){
    const a=2.4*j,r=w*.52*Math.sqrt(j/22),u=r*Math.cos(a),v=r*Math.sin(a);
    g.lineWidth=Math.max(.65,w*.045);g.globalAlpha=.15+Math.random()*.54;
    g.beginPath();g.moveTo(last[0]+u,last[1]+v);g.lineTo(pos[0]+u+.1,pos[1]+v);g.stroke()
   }
  }else if(mode===12){
   g.beginPath();g.moveTo(...last);g.lineTo(pos[0]+.01,pos[1]);
   for(const [w,alpha] of [[1.95,.09],[1.55,.18],[1.22,.32],[.9,1],[.35,.92]]){
    g.globalAlpha=alpha;g.lineWidth=w*width;if(w<.4)g.strokeStyle='white';g.stroke()
   }
  }else if(mode===13){
   // Mix neighbouring paint within the same enclosed region, excluding ink.
   const r=Math.max(2,Math.round(width/2)),gap=Math.max(2,r*.46),steps=Math.max(1,Math.ceil(distance/gap));
   for(let j=1;j<=steps;j++){
    const x=Math.round(last[0]+dx*j/steps),y=Math.round(last[1]+dy*j/steps);
    const l=Math.max(0,x-r),top=Math.max(0,y-r),w=Math.min(size-l,x+r+1-l),h=Math.min(size-top,y+r+1-top);
    const im=g.getImageData(l,top,w,h),a=im.data,queue=new Int32Array(w*h),seen=new Uint8Array(w*h);
    let count=0,R=0,G=0,B=0;
    function add(k){
     if(seen[k])return;seen[k]=1;
     const X=l+k%w,Y=top+Math.floor(k/w);
     if((X-x)**2+(Y-y)**2>=r*r||base.data[(Y*size+X)*4]<170)return;
     queue[count++]=k;R+=a[4*k];G+=a[4*k+1];B+=a[4*k+2]
    }
    add((y-top)*w+x-l);
    for(let n=0;n<count;n++){const k=queue[n];if(k%w)add(k-1);if(k%w<w-1)add(k+1);if(k>=w)add(k-w);if(k+w<w*h)add(k+w)}
    const mean=[R/count,G/count,B/count];
    for(let n=0;n<count;n++){
     const k=queue[n],f=.68*(1-((l+k%w-x)**2+(top+Math.floor(k/w)-y)**2)/(r*r));
     for(let q=0;q<3;q++)a[4*k+q]+=(mean[q]-a[4*k+q])*f
    }
    if(count)g.putImageData(im,l,top)
   }
  }else if(mode===5){
   const steps=Math.max(1,Math.ceil(distance/5));
   for(let j=0;j<steps;j++){
    g.strokeStyle='hsl('+((hue+j*distance/steps*.86)%360)+',94%,54%)';
    g.beginPath();g.moveTo(last[0]+dx*j/steps,last[1]+dy*j/steps);
    g.lineTo(last[0]+dx*(j+1)/steps+.01,last[1]+dy*(j+1)/steps);g.stroke()
   }
   if(!reflected)hue=(hue+distance*.86)%360
  }else if([3,4,6,7].includes(mode)){
   const sizePx=width*(mode===4?1.9:mode===7?1.35:1),brush=brushTip(mode);
   const gap=Math.max(1,sizePx*(mode===3?.07:mode===4?.12:mode===6?.15:.19));
   let travel=carry;
   while(travel<=distance){
    const f=distance?travel/distance:0;
    g.save();g.translate(last[0]+dx*f,last[1]+dy*f);
    if(mode!==3)g.rotate(Math.random()*6.28);
    g.drawImage(brush,-sizePx/2,-sizePx/2,sizePx,sizePx);g.restore();travel+=gap
   }
   if(!reflected)carry=travel-distance;
  }else{
   if(metallicTone&&mode===1){
    const shine=g.createLinearGradient(0,pos[1]-width/2,0,pos[1]+width/2);
    shine.addColorStop(0,'#'+color);shine.addColorStop(.42,'#fffdf4');shine.addColorStop(.7,'#'+color);shine.addColorStop(1,'#655268');g.strokeStyle=shine
   }
   g.beginPath();g.moveTo(...last);g.lineTo(pos[0]+.01,pos[1]);g.stroke()
  }
  g.restore();const pad=Math.ceil(width)+4,x=Math.max(0,Math.min(last[0],pos[0])-pad),y=Math.max(0,Math.min(last[1],pos[1])-pad);
  const area=g.getImageData(x,y,Math.min(size-x,Math.abs(last[0]-pos[0])+2*pad),Math.min(size-y,Math.abs(last[1]-pos[1])+2*pad));
  for(let n=0;n<area.width*area.height;n++){
   const k=((y+Math.floor(n/area.width))*size+x+n%area.width)*4;
   if(base.data[k]<150)area.data.set(base.data.subarray(k,k+3),4*n);
  }
  g.putImageData(area,x,y);last=pos;if(!frame)frame=requestAnimationFrame(()=>{frame=0;render()});
 }
 function paintStroke(pos){
  const prev=last,oldCarry=carry,oldHue=hue;stroke(pos);
  if(mirror){const next=carry,endHue=hue;carry=oldCarry;hue=oldHue;last=[size-1-prev[0],prev[1]];stroke([size-1-pos[0],pos[1]],true);last=pos;carry=next;hue=endHue}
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
  if(pointers.size===2||pan||navigating){clearInterval(sprayTimer);
   if(active!==null&&drawing()){g.putImageData(back.pop(),0,0);sync();render()}
   navigating=true;active=null;return;
  }
  restored=false;pressure=e.pointerType==='pen'?.45+e.pressure:1;active=e.pointerId;last=point(e);carry=0;
  if(drawing()){
   back.push(snap());paintStroke(last);
   if(mode===4)sprayTimer=setInterval(()=>{
    if(active===null||mode!==4||!modal.open||navigating||!view.isConnected){clearInterval(sprayTimer);return}
    carry=0;tipKey='';paintStroke(last)
   },75)
  }
 };
 view.onpointermove=e=>{
  if(!pointers.has(e.pointerId))return;
  const before=gesture();pointers.set(e.pointerId,norm(e));
  if(navigating){const after=gesture();scale(zoom*after[2]/before[2],before[0],before[1],after[0],after[1]);return}
  if(drawing()&&active===e.pointerId){if(e.pointerType==='pen')pressure=.45+e.pressure;paintStroke(point(e))}
 };
 view.onpointerup=view.onpointercancel=view.onlostpointercapture=e=>{
  if(!pointers.delete(e.pointerId))return;clearInterval(sprayTimer);
  if(active===e.pointerId){
   if(e.type==='pointerup'){
    if(!drawing()&&!tap(...point(e))){active=null;return}
    if(back.length>maxSteps)back.shift();forward.length=0;sync();
   }else if(drawing()){g.putImageData(back.pop(),0,0);render()}
   active=null;
  }
  if(!pointers.size)navigating=false;
 };
 if(premium)view.onwheel=e=>{if(e.ctrlKey||e.metaKey||!e.shiftKey)return;e.preventDefault();scale(zoom*(e.deltaY<0?1.2:1/1.2),...norm(e))};
 $('#png').onclick=()=>{const a=document.createElement('a');a.download='PinguColor.png';a.href=c.toDataURL();a.click();};
 $('#pdf').onclick=async e=>{pcPreview(e.target,[c],premium||tier?[($('#deco').value),$('#title').value||names[i],$('#deco').value].join(' '):$('#title').value||names[i],false);};
 pcStudio(c,i,ref,guide,action);extras(c,i);$('#award').remove();if(!(art.get(i)?.lesson===11&&art.get(i).j>=12))progressChanged=masterStudio(c,i,base);
 // Reopen saved artwork on every plan; reset is deliberately non-destructive.
 let restored=true;const manual=savedArtwork(i),original=resumeDraft?.src||manual;
 const bindDraft=()=>{saveDraft=pcFamily.attach(c,i,notice)};
 if(manual&&resumeDraft?.src&&manual!==resumeDraft.src){
  const copy=document.createElement('button');copy.textContent=t('Abrir la versión guardada','Open saved version');
  copy.onclick=()=>{const old=new Image();old.onload=()=>{if(!view.isConnected)return;restored=false;back.push(snap());forward.length=0;g.drawImage(old,0,0,size,size);render();sync()};old.src=manual};
  $('.controls').append(copy)
 }
 if(original){
  const im=new Image();view.style.pointerEvents='none';
  im.onload=()=>{if(!view.isConnected)return;if(restored&&!back.length&&!forward.length){g.drawImage(im,0,0,size,size);render();sync()}view.style.pointerEvents='';bindDraft()};
  im.onerror=()=>{if(view.isConnected){view.style.pointerEvents='';bindDraft();alert(t('No se pudo abrir la copia.','Could not open the copy.'))}};im.src=original
 }else bindDraft();
 const reset=document.createElement('button');reset.type='button';reset.textContent=t('Volver a colorear desde cero','Colour again from scratch');
 reset.onclick=()=>{restored=false;back.push(snap());if(back.length>maxSteps)back.shift();forward.length=0;g.putImageData(base,0,0);sync();render()};
 $('.controls').append(reset);
 if(premium)pcMobileDesk(controls,notice,stage);
}
const lessons=t(['Abecedario','Números del 1 al 100','Colorea por números','Banderas del mundo','Sistema solar','Cuerpo humano','Aprende inglés','Emociones','Señales de tráfico','Animales y hábitats','Une los puntos','Busca las diferencias'],['Spanish alphabet','Numbers 1–100','Colour by number','World flags','Solar system','Human body','Learn Spanish','Emotions','Road signs','Animals and habitats','Connect the dots','Spot the differences']);
function lessonSticker(k){
 const path=(d,c='none')=>'<path d="'+d+'" fill="'+c+'"/>',dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>',label=(x,y,s,n,c)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'" font-family="F,sans-serif" font-weight="bold" font-size="'+n+'" stroke="none">'+s+'</text>';
 const w='#fffdf5',y='#ffda47',p='#fd7396',b='#59cfff',m='#4ce0b1',v='#ac89ff',d='#301a56';
 const art=[
 '<g transform="rotate(-12 36 42)"><rect x="10" y="13" width="52" height="55" rx="10" fill="'+y+'"/>'+label(36,56,'A',42,d)+'</g><g transform="rotate(10 75 54)"><rect x="54" y="31" width="47" height="47" rx="10" fill="'+p+'"/>'+label(78,66,'B',34,w)+'</g>',
 path('M17 76V25Q17 12 30 12H82Q95 12 95 25V76',w)+path('M18 29H94M18 48H94M18 67H94')+[0,1,2].map(j=>Array.from({length:j+1},(_,i)=>dot(31+i*20,29+j*19,8,[p,b,y][j])).join('')).join(''),
 path('M19 54A36 35 0 1 1 87 49Q84 58 71 55Q54 51 59 66Q62 82 43 77Q24 72 19 54',w)+dot(33,50,6,m)+dot(35,30,6,p)+dot(53,21,6,y)+dot(71,30,6,b)+path('M60 69L94 21Q105 14 103 27L72 74Z',y)+path('M72 74Q68 85 48 81L60 66Z',v),
 path('M26 80V12M15 80H40')+path('M26 17C54 -2 65 34 96 13V60C65 81 54 46 26 64Z',p)+path('M26 29C54 10 65 46 96 25V48C65 69 54 34 26 52Z',y)+dot(26,10,5,y),
 dot(56,44,32,v)+path('M33 25Q54 47 86 37M29 56Q48 72 76 63')+path('M24 42C-34 96 134 34 88 31C154 29 -15 114 24 42Z',y)+dot(81,11,6,p)+dot(20,25,4,b),
 path('M37 74V51L22 59Q9 64 10 51L32 32Q55 25 80 32L102 51Q103 64 90 59L75 51V74Z',b)+dot(56,21,16,'#ffcb94')+path('M56 64C20 39 52 35 56 48C60 35 92 39 56 64Z',p),
 path('M12 12H74Q82 12 82 21V45Q82 53 73 53H39L22 67V53H12Q5 53 5 45V21Q5 12 12 12Z',w)+label(43,42,'Hi!',28,d)+path('M59 40H96Q106 40 106 51V64Q106 73 96 73V83L81 73H59Q50 73 50 64V51Q50 40 59 40Z',m)+label(78,63,'¡Hola!',16,d),
 dot(56,44,36,y)+path('M34 40Q39 29 44 40M68 40Q73 29 78 40')+path('M40 51H72Q57 81 40 51Z',p)+dot(29,48,3,p)+dot(83,48,3,p),
 path('M56 62V82M42 82H70')+'<rect x="35" y="5" width="42" height="66" rx="10" fill="'+d+'"/>'+[p,y,m].map((c,i)=>dot(56,18+20*i,9,c)).join('')+path('M26 17H16L25 28M86 17H96L87 28',y),
 path('M29 57Q56 16 83 57Q97 87 57 75Q15 87 29 57Z',w)+[[18,36],[40,18],[70,18],[94,36]].map(([x,z])=>dot(x,z,10,w)).join(''),
 path('M17 61L39 16L70 43L97 12L84 71L17 61')+[[17,61],[39,16],[70,43],[97,12],[84,71]].map(([x,z],i)=>dot(x,z,8,[y,p,w,m,b][i])).join(''),
 path('M61 52L74 43L103 70Q106 82 93 82Z',p)+dot(48,36,31,w)+dot(48,36,23,b)+path('M34 34Q36 24 46 22')+dot(53,43,5,y)
 ];
 return '<svg class="lesson-art" aria-hidden="true" viewBox="0 0 112 90" fill="none" stroke="'+d+'" stroke-width="3.7" stroke-linecap="round" stroke-linejoin="round">'+art[k]+'</svg>'
}
function school(){
 const root=$('#school');if(!root)return;
 const unlocked=tier===2&&shop.school?.length===12;
 const badge=document.createElement('span');badge.className='learn-badge';badge.textContent='✦  PREMIUM  ✦';root.append(badge);
 const head=document.createElement('h2');head.textContent=t('Aprende con PinguColor','Learn with PinguColor');root.append(head);
 const note=document.createElement('p');note.textContent=t('12 colecciones educativas · 535 fichas','12 educational collections · 535 sheets');root.append(note);
 const list=document.createElement('div'),pages=document.createElement('div');root.append(list,pages);
 list.className='learn-list';pages.className='grid';let id=570,extra=826;
 const original=[27,100,12,18,9,10,24,10,10,12,12,12],counts=[27,100,12,195,9,24,80,10,30,12,12,24];
 const search=document.createElement('input');search.type='search';search.className='pcSearch';search.hidden=true;search.style.display='none';pages.before(search);
 lessons.forEach((name,k)=>{
  const ids=[];
  if(unlocked)shop.school[k].forEach((value,j)=>{
   const fields=String(value).replaceAll('_',' ').split('|'),title=k===6?fields[0]+' · '+fields[1]:fields[+en]||fields[0];
   const key=j<original[k]?id++:extra++;
   names[key]=name+' · '+(k===2?j+1:title);
   art.set(key,{lesson:k,j,fields,title});ids.push(key);
  });
  const button=document.createElement('button');list.append(button);
  const hue=[332,191,43,264,218,162,28,315,178,38,351,202][k];
  button.style.setProperty('--h',hue);
  const number=unlocked?ids.length:counts[k];
  const count=number+t(' fichas',' sheets');
  button.setAttribute('aria-label',name+' · '+count+(unlocked?'':t(' · Premium bloqueado',' · Premium locked')));
  button.innerHTML='<span class="lesson-sky">'+lessonSticker(k)+'<span class="lesson-state" aria-hidden="true">'+(unlocked?'→':'<svg width="16" height="18" viewBox="0 0 20 22" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 10V7a5 5 0 0110 0v3"/><rect x="2" y="9" width="16" height="11" rx="3" fill="currentColor"/><path d="M10 13v4" stroke="#38205a"/></svg>')+'</span></span><span class="lesson-name">'+name+'</span><span class="lesson-count">'+count+'</span>';
  button.setAttribute('aria-pressed','false');
  let sampleList;
  const goal=k===3?document.createElement('div'):null;
  if(goal){
   goal.id='pcFlagProgress';goal.hidden=true;search.before(goal);
   document.addEventListener('pcProgress',()=>{if(!goal.hidden)pcGoal(goal,'flags',pcFlagCount(),195)})
  }
  button.onclick=async()=>{
   const flagPanel=$('#pcFlagProgress');flagPanel.hidden=k!==3;
   if(goal)pcGoal(goal,'flags',pcFlagCount(),195);
   if(!unlocked){
    for(const card of list.children)card.setAttribute('aria-pressed',String(card===button));
    search.hidden=true;search.style.display='none';pages.replaceChildren();
    const status=document.createElement('p');status.textContent=t('Cargando fichas…','Loading sheets…');pages.append(status);
    try{
     if(!sampleList){
      const response=await fetch('samples-'+k+'.json?v=62');
      if(!response.ok)throw Error('preview');
      sampleList=await response.json()
     }
     if(!pages.contains(status))return;
     pages.replaceChildren();
     const more=document.createElement('button');more.className='outline';more.textContent=t('Ver más','Show more');
     const entries=sampleList.slice();
     if(k===3)entries.sort((a,b)=>a[+en].localeCompare(b[+en],en?'en':'es'));
     if(k===11)entries.push(...entries.splice(0,12));
     let next=0;
     function drawBatch(){
      more.remove();
      for(const row of entries.slice(next,next+12)){
       const b=document.createElement('button'),img=new Image(),label=document.createElement('span');
       b.type='button';b.className='tile locked';img.alt='';img.loading='lazy';img.draggable=false;
       if(k===3)pcFlagOutline(img,row[2]);else img.src='data:image/webp;base64,'+row[2];
       label.textContent='🔒 '+row[+en]+' · Premium';
       b.append(img,label);b.onclick=()=>families('premium');pages.append(b)
      }
      next+=12;if(next<entries.length)pages.append(more)
     }
     more.onclick=drawBatch;drawBatch();(goal||pages).scrollIntoView({block:'start'})
    }catch{status.textContent=t('No se pudieron cargar las fichas. Vuelve a tocar la colección.','Could not load sheets. Tap the collection again.')}
    return
   }
   for(const card of list.children)card.setAttribute('aria-pressed',String(card===button));
   pages.replaceChildren();let next=0;
   const more=document.createElement('button');more.className='outline';more.textContent=t('Ver más','Show more');
   if(k===11)ids.sort((a,b)=>(art.get(b).j>=12)-(art.get(a).j>=12));
   if(k===3)ids.sort((a,b)=>names[a].localeCompare(names[b],en?'en':'es'));
   let shown=ids;
   function batch(){more.remove();shown.slice(next,next+12).forEach(i=>tile(pages,i,names[i],()=>studio(i)));next+=12;if(next<shown.length)pages.append(more)}
   search.hidden=ids.length<=20;search.style.display=search.hidden?'none':'block';search.value='';search.placeholder=t('Buscar en ','Search ')+name;search.ariaLabel=search.placeholder;
   const clean=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
   search.oninput=()=>{next=0;pages.replaceChildren();shown=ids.filter(i=>clean(art.get(i).title).includes(clean(search.value.trim())));batch();if(!shown.length)pages.textContent=t('Prueba otra palabra','Try another word')};
   more.onclick=batch;batch();(goal||(search.hidden?pages:search)).scrollIntoView({block:'center'});
  };
 });
}
function worksheet(c,{lesson:k,j,fields:f,title},guide=false){
 const g=c.getContext('2d');g.save();g.scale(c.width/1000,c.width/1000);g.fillStyle='white';g.fillRect(0,0,1000,1000);g.lineWidth=6;g.lineJoin=g.lineCap='round';g.textAlign='center';g.textBaseline='middle';
 const ink='#182139',blue='#4299eb',yellow='#ffcf39',red='#f45652',green='#62bf76',purple='#a380ee',tones=[blue,yellow,red,green,purple];
 function text(s,x,y,n=40,w=900,h=ink){g.fillStyle=h;g.font='bold '+n+'px sans-serif';g.fillText(s,x,y,w)}
 function finish(h){g.strokeStyle=ink;if(h){g.fillStyle=guide?h:'white';g.fill()}g.stroke()}
 function circle(x,y,r,h){g.beginPath();g.arc(x,y,r,0,Math.PI*2);finish(h)}
 function line(points,h){g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));if(h)g.closePath();finish(h)}
 function rect(x,y,w,h,col){g.beginPath();g.rect(x,y,w,h);finish(col)}
 function outline(s,x,y,n,w,h){g.font='900 '+n+'px sans-serif';g.strokeStyle=ink;g.strokeText(s,x,y,w);if(guide)text(s,x,y,n,w,h)}
 const ring=(x,y,r,m,step=1)=>Array.from({length:m},(_,a)=>[x+Math.sin(a*2*Math.PI/m)*r*(a%2?step:1),y-Math.cos(a*2*Math.PI/m)*r*(a%2?step:1)]);
 function artAt(id,x,y,w){const pic=picture(id,Math.min(900,Math.ceil(c.width*w/1000)));g.drawImage(guide?colourGuide(pic,id):pic,x,y,w,w)}
 text(lessons[k],500,65,48);let hint=title;
 if(k===0){outline(title,290,425,490,420,blue);outline(title.toLowerCase(),720,425,420,380,red);
  g.setLineDash([9,10]);for(let a=0;a<4;a++)outline(title,190+a*205,790,146,160,green);hint=t('Colorea y repasa las letras','Colour and trace the letters')}
 if(k===1){outline(title,500,237,240,740,blue);for(let a=0;a<+title;a++)circle(248+a%10*56,397+Math.floor(a/10)*54,21,tones[Math.floor(a/10)%5]);hint=t('Cuenta los círculos','Count the circles')}
 if(k===2){
  const motifs=[
 ['0110110','1111111','1111111','0111110','0011100','0001000','0000000'],
 ['0001000','0011100','1111111','0111110','0011100','0110110','0100010'],
 ['1001001','0100010','0011100','1011101','0011100','0100010','1001001'],
 ['0001000','0011100','0111110','1111111','0001000','0101000','0010000'],
 ['0011111','0010001','0010001','0010001','0110011','1110111','1100110'],
 ['0001000','0011100','0111110','1111111','0111110','0011100','0001000'],
 ['0011100','1011101','0111110','0111110','1011101','0001000','0011000'],
 ['0001000','0010100','0001000','0111110','1001001','1101011','0011100'],
 ['0011100','0110000','1100000','1100000','1100000','0110000','0011100'],
 ['0001000','0011100','0111110','0001000','0011100','0111110','0001000'],
 ['0001000','0011100','0111110','1111111','1101011','0001000','0011100'],
 ['0001000','0001000','0011100','1111111','0001000','0011100','0001000']
  ];
  for(let b=0;b<49;b++){let x=171+b%7*94,y=142+Math.floor(b/7)*94,r=motifs[j][Math.floor(b/7)][b%7]==='1'?2:b%2;rect(x,y,94,94,tones[r]);text(r+1,x+47,y+47,30)}
  hint=t('1 Azul     2 Amarillo     3 Rojo','1 Blue     2 Yellow     3 Red')}
 if(k===3){
  text(title,500,174,60);const flag=pcFlags.get(f[2]);
  if(flag)drawFlag(g,flag,guide,c.width);
  else text(t('Cargando bandera…','Loading flag…'),500,510,36);
  hint=t('Mira el ejemplo y colorea la bandera','Use the guide to colour the flag')
 }
 if(k===4){
  const h=['#ada49e','#efb675',blue,'#d87042','#dda773','#ebc26e','#80e0e3','#3969d3',yellow][j];
  if(j===8)line(ring(500,470,340,32,.7),yellow);
  circle(500,470,226,h);
  for(let a=0;a<6;a++)line(ring(a%2?862:138,201+Math.floor(a/2)*243,22+((a+j)%3)*7,8,.35),yellow);
  if(j===5){g.save();g.translate(500,470);g.rotate(-.27);g.beginPath();g.moveTo(-218,-60);g.bezierCurveTo(-640,8,640,8,218,-60);g.bezierCurveTo(780,94,-780,94,-218,-60);finish('#f2c373');g.restore()}
  if(j===8){circle(424,449,19,ink);circle(576,449,19,ink);g.beginPath();g.moveTo(425,531);g.quadraticCurveTo(500,620,575,531);finish()}
  if(j===2){line([[340,395],[440,310],[500,380],[441,440],[410,580],[365,500]],green);line([[581,400],[681,470],[570,610],[538,511]],green)}
  if(j===1||j===6||j===7)for(let v=0;v<=j%3;v++){const y=385+v*75,dx=Math.sqrt(226**2-(470-y)**2);g.beginPath();g.moveTo(500-dx,y);g.quadraticCurveTo(500,y+100,500+dx,y);finish()}
  if(j===4)for(let y of [-120,-50,60,130]){let dx=Math.sqrt(226**2-y*y);line([[500-dx,470+y],[500+dx,470+y]])}
  if(j===0||j===3)for(let a=0;a<(j===0?5:3);a++)circle(500+125*Math.cos(a*1.25),470+125*Math.sin(a*1.25),20+a*4,h);
  text(title,500,847,64);hint=j===8?t('Nuestra estrella','Our star'):t('Planeta número ','Planet number ')+(j+1)+t(' desde el Sol',' from the Sun')}
 if(k===5&&j>=10&&j<=18){
  const skin='#ffd3aa';circle(213,488,54,skin);circle(787,488,54,skin);circle(500,472,289,skin);
  g.beginPath();g.moveTo(211,454);g.bezierCurveTo(170,44,830,44,789,454);g.quadraticCurveTo(697,391,636,285);g.quadraticCurveTo(520,370,211,454);finish('#964c35');
  for(const x of [387,613]){circle(x,474,36,'white');circle(x,474,18,ink);circle(x-6,467,6,'white');g.beginPath();g.moveTo(x-40,411);g.quadraticCurveTo(x,383,x+40,411);finish();circle(x,563,31,'#ffb49a')}
  line([[499,481],[480,538],[517,538]]);g.beginPath();g.moveTo(420,608);g.quadraticCurveTo(500,707,580,608);finish(red);
  const [x,y]=[[613,474],[794,488],[499,535],[500,626],[613,399],[552,354],[613,563],[500,731],[500,226]][j-10];
  line([[908,y],[x,y]]);circle(x,y,13,red);circle(908,y,19,yellow)
 }
 if(k===5&&(j<10||j>=19)){
  const skin='#ffcf9f';
  for(let side of [-1,1]){
   g.save();g.translate(500,0);g.scale(side,1);
   line([[16,595],[98,595],[94,803],[27,803]],blue);
   g.beginPath();g.moveTo(24,804);g.lineTo(99,804);g.bezierCurveTo(173,816,160,868,121,868);g.lineTo(24,868);g.closePath();finish(red);
   g.beginPath();g.moveTo(117,430);g.lineTo(172,447);g.lineTo(210,557);g.bezierCurveTo(260,643,175,666,159,596);g.lineTo(143,564);g.lineTo(99,488);g.closePath();finish(skin);
   g.restore()
  }
  rect(454,330,92,80,skin);
  line([[448,376],[500,420],[552,376],[657,410],[691,474],[620,506],[603,477],[610,615],[390,615],[397,477],[380,506],[309,474],[343,410]],green);
  circle(366,261,23,skin);circle(634,261,23,skin);circle(500,235,139,skin);
  g.beginPath();g.moveTo(362,235);g.bezierCurveTo(319,50,654,40,638,235);g.quadraticCurveTo(585,208,556,159);g.quadraticCurveTo(468,223,362,235);finish('#994f35');
  for(const x of [449,551]){circle(x,258,14,ink);circle(x-3,254,4,'white')}
  g.beginPath();g.moveTo(463,304);g.quadraticCurveTo(500,343,537,304);finish();
  const [x,y]=[[500,145],[500,384],[611,422],[664,520],[700,596],[508,460],[500,573],[560,695],[560,769],[573,846],...Array(9),[663,526],[688,562],[562,799],[560,645],[585,597]][j];line([[874,y],[x,y]]);circle(x,y,13,red);circle(881,y,21,yellow);hint=title}
 if(k===6)artAt(+f[2],135,118,730);
 if(k===7){
  circle(500,477,324,yellow);
  for(const sign of [-1,1]){
   const x=500+sign*116;
   if(j===5||j===7)line([[x-46,437],[x,419],[x+46,437]]);
   else{circle(x,423,[3,4,7].includes(j)?56:38,'white');circle(x+(j===8?18:0),426,12,ink)}
   const tilt=j===2?-33:[1,4,9].includes(j)?31:j===8?sign*31:0;
   line([[x-sign*49,320-tilt],[x+sign*49,320+tilt]]);
   if(j===6)circle(x+sign*64,530,38,pinkColor());
  }
  if(j===3||j===4)circle(500,622,j===4?42:77,red);
  else{g.beginPath();g.moveTo(385,614);g.quadraticCurveTo(500,[765,510,572,0,0,670,700,797,610,534][j],615,j===8?580:614);if(j===7)g.closePath();finish(j===7?red:null)}
  if(j===1)line([[386,478],[362,538],[387,559],[409,538]],blue);
  if(j===9)line([[693,279],[666,333],[693,356],[715,330]],blue);
  function pinkColor(){return '#ff929b'}
 }
 if(k===8&&j>=10){
  if(j<=12){circle(500,475,325,'#175ab0');g.save();g.translate(500,475);g.rotate([Math.PI,Math.PI/4,Math.PI*.75][j-10]);line([[-220,-44],[50,-44],[50,-144],[230,0],[50,144],[50,44],[-220,44]],'white');g.restore()}
  if(j===13||j===14){circle(500,475,330,red);circle(500,475,264,j===13?'white':'#175ab0');if(j===14)for(const d of [1,-1]){g.save();g.translate(500,475);g.rotate(d*Math.PI/4);rect(-32,-263,64,526,red);g.restore()}}
  if(j===15){rect(192,167,616,616,'#175ab0');outline('P',500,487,473,414,'white')}
  if(j===16||j===17){line(ring(500,478,350,4),'white');line(ring(500,478,262,4),yellow);if(j===17)for(let a=-2;a<=2;a++)line([[330+a*16,648+a*16],[670+a*16,308+a*16]],ink)}
  if(j===18){circle(500,475,329,'#175ab0');outline('30',500,475,252,455,'white')}
  if(j===19){circle(500,475,329,'white');for(let a=-2;a<=2;a++){let d=Math.sqrt(329**2/2-(a*31)**2);line([[500-d+a*31,475+d+a*31],[500+d+a*31,475-d+a*31]])}}
  if(j>=20&&j<=24){
   line([[500,133],[885,786],[115,786]],red);line([[500,265],[769,721],[231,721]],'white');
   if(j===20)for(const s of [-1,1])line([[500+s*112,664],[500+s*112,584],[500+s*52,476],[500+s*52,414],[500+s*23,414],[500+s*23,486],[500+s*82,594],[500+s*82,664]],ink);
   if(j===21){rect(448,390,104,286,ink);[red,yellow,green].forEach((col,a)=>circle(500,443+a*90,37,col))}
   if(j===22||j===23){g.save();g.translate(500,0);g.scale(j===22?1:-1,1);g.beginPath();g.moveTo(-92,656);g.lineTo(-92,549);g.quadraticCurveTo(-92,435,66,424);g.lineTo(66,484);g.quadraticCurveTo(-32,487,-32,549);g.lineTo(-32,656);g.closePath();finish(ink);g.restore()}
   if(j===24){for(const s of [-1,1]){g.save();g.translate(500,553);g.rotate(s*Math.PI/4);rect(-23,-132,46,264,ink);g.restore()}}
  }
  if(j>=25){circle(500,475,329,red);circle(500,475,262,'white');outline(['20','40','60','80','90'][j-25],500,475,252,455,ink)}
 }
 if(k===8&&j<10){
  if(j===0){line(ring(500,478,340,8).map(([x,y])=>[500+(x-500)*.924-(y-478)*.383,478+(x-500)*.383+(y-478)*.924]),red);outline('STOP',500,480,155,510,'white')}
  else if(j===1||j===9){let s=j===1?1:-1;for(let r of [360,272])line([[500,470+340*s*r/360],[500-r,470-258*s*r/360],[500+r,470-258*s*r/360]],r===360?red:'white');if(j===9)outline('!',500,540,248,110,ink)}
  else{circle(500,475,329,[3,4,8].includes(j)?blue:red);
   if(j===2)rect(250,416,500,118,'white');
   if(j===5||j===6){circle(500,475,262,'white');outline(j===5?'30':'50',500,475,252,455,ink)}
   if(j===7){circle(500,475,268,blue);line([[292,307],[334,265],[708,643],[666,685]],red)}
   if(j===3||j===4||j===8)outline(['↑','→','⟲'][j===8?2:j-3],500,470,445,480,'white')
  }
 }
 if(k===9){artAt(+f[2],200,161,600);text(title,500,816,55);hint=f[en?4:3];for(let x of [126,874]){
  if([5,6,7,11].includes(j)){for(let a=0;a<3;a++)circle(x,607-a*91,19+a*6,blue)}
  else if(j===4)line([[x-100,728],[x,477],[x+100,728]],'#acdeff');
  else{rect(x-14,487,28,246,'#a16a38');circle(x,429,89,green);circle(x,347,70,green)}
 }}
 if(k===10){
  const paths=[[[2,8],[2,4],[5,1],[8,4],[8,8],[6,8],[6,5],[4,5],[4,8]],ring(5,5,4,10,.48),[[1,5],[3,3],[6,3],[7,4],[9,2],[9,8],[7,6],[6,7],[3,7]],[[1,6],[5,6],[5,1],[8,5],[6,5],[6,6],[9,6],[7,8],[3,8]],[[5,1],[8,4],[7,4],[9,7],[6,7],[6,9],[4,9],[4,7],[1,7],[3,4],[2,4]],[[2,8],[1,3],[4,5],[5,1],[6,5],[9,3],[8,8]],[[5,9],[1,5],[1,3],[3,1],[5,3],[7,1],[9,3],[9,5]],[[5,1],[7,4],[7,6],[9,9],[6,8],[5,9],[4,8],[1,9],[3,6],[3,4]],[[5,4],[2,1],[1,4],[3,5],[1,7],[3,9],[5,6],[7,9],[9,7],[7,5],[9,4],[8,1]],[[1,4],[5,4],[5,2],[9,5],[5,8],[5,6],[1,6]],[[1,8],[4,2],[5,4],[7,1],[9,8]],ring(5,5,4,16,.59)];
  const pts=paths[j].map(([x,y])=>[100+80*x,85+80*y]);
  if(guide)line(pts,tones[j%5]);pts.forEach(([x,y],a)=>{circle(x,y,7,ink);text(a+1,x+20,y-20,28)});hint=t('Une del 1 al ','Join 1 to ')+pts.length+t(' y vuelve al 1',' and back to 1')
 }
 if(k===11&&j>=12){
  const n=j-12,missing=roomChanges(n);
  for(let side=0;side<2;side++){
   g.save();g.translate(19+side*489,144);g.scale(.94,.94);if(n%2){g.translate(500,0);g.scale(-1,1)}
   const accent=tones[n%5],wood='#d5a071',sky='#abdeff',paper='#fffcf4';
   const has=i=>!side||!missing.includes(i);
   rect(0,0,500,700,paper);rect(0,492,500,208,'#ffe2ba');
   for(let x=70;x<500;x+=100)line([[x,492],[x+(x-250)*.42,700]]);
   rect(0,479,500,17,wood);
   // Window, sky and curtains
   rect(37,44,199,196,wood);rect(49,56,175,172,sky);
   if(has(0)){circle(92,99,23,yellow);for(let a=0;a<8;a++){let x=Math.sin(a*.785),y=Math.cos(a*.785);line([[92+x*30,99+y*30],[92+x*36,99+y*36]])}}
   if(has(1)){line([[155,104],[168,114],[183,104]]);line([[181,88],[192,96],[203,88]])}
   rect(131,56,10,172,wood);rect(49,139,175,10,wood);
   if(has(2)){rect(72,194,33,29,red);line([[64,194],[88,169],[112,194]],accent)}
   rect(23,231,226,13,wood);
   circle(371,100,61,accent);circle(371,100,49,'white');
   line([[371,64],[371,100],[396,105+n*1.6]]);
   if(has(3))line([[358,41],[358,25],[384,25],[384,41]],yellow);
   rect(273,273,197,17,wood);
   if(has(4)){for(let a=0;a<3;a++)rect(286+a*20,201+a*8,20,72-a*8,tones[(n+a)%5])}
   if(has(5)){line([[417,230],[417,184]]);circle(417,186,19,yellow);line([[386,226],[448,226],[439,271],[395,271]],accent)}
   // Bed, pillow and quilt
   rect(28,337,29,206,wood);rect(271,423,26,120,wood);
   rect(57,410,214,99,accent);rect(57,470,214,37,wood);
   if(has(6))rect(62,372,87,38,sky);
   if(has(7))line(ring(206,440,24,10,.5),yellow);
   rect(337,392,131,144,wood);rect(347,406,111,51,sky);rect(347,465,111,56,sky);
   circle(402,490,7,yellow);
   if(has(8))circle(402,432,8,yellow);
   if(has(9)){rect(397,340,12,52,wood);line([[349,351],[370,303],[435,303],[456,351]],accent)}
   g.beginPath();g.ellipse(245,617,155,56,0,0,Math.PI*2);finish(sky);
   if(has(10)){circle(94,603,41,yellow);line([[53,603],[135,603]]);line([[94,562],[94,644]])}
   if(has(11)){rect(358,567,85,80,accent);g.save();g.translate(401,610);if(n%2)g.scale(-1,1);outline(String.fromCharCode(65+n),0,0,53,60,'white');g.restore()}
   if(guide&&side){g.strokeStyle='#c51466';g.lineWidth=7;g.setLineDash([12,6]);for(const idx of missing){const [x,y,r]=roomPoints[idx];g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.stroke()}}
   g.restore()
  }
  hint=t('Rodea las 5 diferencias en la segunda habitación','Circle 5 differences in the second room')
 }
 if(k===11&&j<12){
  for(let a=0;a<2;a++)for(let b=0;b<12;b++){
   let x=107+490*a+145*(b%3),y=222+165*Math.floor(b/3),diff=[j,(j+4)%12,(j+8)%12].includes(b);
   let type=(j*7+b*3+Math.floor(b/3)*(j%3+2)+a*Number(diff))%5;
   if(!type)circle(x,y,49,blue);else line(ring(x,y,58,[0,3,4,5,10][type],type===4?.48:1),tones[type]);
   if(guide&&diff&&a)circle(x,y,67)
  }line([[500,135],[500,820]]);hint=t('Rodea las 3 diferencias','Circle the 3 differences')
 }
 text(hint,500,925,42);g.restore();return c
}


function pcMobileDesk(controls,notice,stage){
 const tabs=document.createElement('nav');tabs.className='pcDesk';tabs.ariaLabel=t('Herramientas','Tools');
 const groups=[
 [t('Color','Colour'),'#973ee5','M12 3a9 9 0 1 0 0 18c4 0-1-6 4-6h2c6 0 3-12-6-12Z','M7 11h.2M10 7h.2M15 8h.2'],
 [t('Relleno','Fill'),'#008a98','M3 13 12 4l8 8-9 9ZM6 3l7 7M5 13h13','M21 17v2'],
 [t('Pincel','Brush'),'#d44771','M9 14 18 3q5-2 3 3L11 16ZM10 15Q4 13 3 21q9 0 7-6Z'],
 [t('Sellos','Stamps'),'#b36906','M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z'],
 [t('Guardar','Save'),'#375cca','M4 13v7h16v-7M12 3v12m-5-5 5 5 5-5']
 ];
 for(const el of controls.children){
  if(el===notice)continue;
  el.dataset.pcPage=el.matches('.colors,.pc-trays')?0:el.matches('.pc-fill-modes,.pc-how,.pc-patterns,.modes')?1:el.matches('.pc-width,.pc-brushes,input[type=range]')?2:el.matches('.pc-decor')?3:el.matches('.pc-caption')?(el.nextElementSibling?.matches('.pc-width')?2:1):4
 }
 function select(i){
  controls.dataset.shelf=i;
  [...tabs.children].forEach((el,k)=>el.setAttribute('aria-pressed',String(i===k)));
  controls.scrollTop=0
 }
 groups.forEach(([label,color,path,dots],i)=>{
  const b=document.createElement('button');b.type='button';b.style.setProperty('--ink',color);
  b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/><path stroke-width="3" d="'+(dots||'')+'"/></svg>'+label;
  b.onclick=()=>select(i);tabs.append(b)
 });
 stage.after(tabs);select(0);
}
function pcNib(r,ink){
 const box=document.createElement('span'),dot=document.createElement('i'),label=document.createElement('span');
 box.className='pcNib';r.parentElement.classList.add('pcRange');
 const refresh=()=>{let px=4+26*(+r.value-r.min)/(r.max-r.min);dot.style.cssText='width:'+px+'px;height:'+px+'px;background:'+ink();label.textContent=r.value};
 box.refresh=refresh;
 for(const step of [-1,1]){
  const b=document.createElement('button');b.type='button';b.textContent=step<0?'−':'+';b.ariaLabel=(step<0?'−':'+')+' '+r.ariaLabel;
  b.onclick=e=>{e.preventDefault();r.value=+r.value+step;r.dispatchEvent(new Event('input',{bubbles:true}))};
  box.append(b);if(step<0){const slot=document.createElement('span');slot.append(dot);box.append(slot,label)}
 }
 r.after(box);r.addEventListener('input',refresh);refresh()
}