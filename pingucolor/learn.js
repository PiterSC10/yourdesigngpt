'use strict';
const pcFlags=new Map(),pcFlagJobs=new Map();
async function loadFlag(code){
 if(pcFlags.has(code))return;
 if(!pcFlagJobs.has(code)){
  const im=new Image();im.src='flags/'+code+'.svg';
  pcFlagJobs.set(code,im.decode().then(()=>{pcFlags.set(code,im)}).finally(()=>pcFlagJobs.delete(code)))
 }
 await pcFlagJobs.get(code)
}
function pcButton(parent,label,click,cls='outline'){
 const b=document.createElement('button');b.type='button';b.textContent=label;b.className=cls;b.onclick=click;parent.append(b);return b
}
function popPC(title){
 const d=document.createElement('dialog');d.className='pcSheet';d.setAttribute('aria-label',title);
 const bar=document.createElement('div');bar.className='pcBar';const h=document.createElement('strong');h.textContent=title;bar.append(h);
 pcButton(bar,t('Cerrar ×','Close ×'),()=>d.close());d.append(bar);
 d.onclose=()=>d.remove();document.body.append(d);d.showModal();return d
}
function pcPreview(button,items,title,cover=false,done=()=>{}){
 const d=popPC(t('Vista previa de impresión · A4','Print preview · A4'));
 const controls=document.createElement('div'),page=canvas(840),g=page.getContext('2d');page.height=1188;page.className='paperPC';d.append(page,controls);
 let pageNo=0,token=0;const count=items.length+Number(cover);
 const prev=pcButton(controls,'←',()=>draw(pageNo-1)),label=document.createElement('b');controls.append(label);
 const next=pcButton(controls,'→',()=>draw(pageNo+1));
 prev.ariaLabel=t('Página anterior','Previous page');next.ariaLabel=t('Página siguiente','Next page');
 const save=pcButton(controls,t('Descargar PDF para imprimir','Download PDF to print'),async()=>{if(await pdf(save,items,title,cover))done()},'cta');
 async function draw(n){
  const job=++token;pageNo=n;prev.disabled=!n;next.disabled=n===count-1;label.textContent=' '+(n+1)+' / '+count+' ';
  const front=cover&&!n,item=front?available()[0]:items[n-Number(cover)];
  g.fillStyle='white';g.fillRect(0,0,840,1188);g.textAlign='center';g.fillStyle='#422556';g.font='bold 22px sans-serif';g.fillText('PinguColor',420,1116);
  g.strokeStyle='#41315c';g.lineWidth=1.2;g.beginPath();if(g.roundRect)g.roundRect(36,36,768,1116,20);else g.rect(36,36,768,1116);g.stroke();
  if(front){g.font='bold 40px sans-serif';g.fillText(t('Mi cuaderno de colorear','My colouring book'),420,156,710);g.font='bold 27px sans-serif';g.fillText(t('¡Dale color a tu mundo!','Bring colour to your world!'),420,1040)}
  await document.fonts.ready;if(job!==token||!d.open)return;
  g.drawImage(pcNameStrip(front?title||'PinguColor':typeof item==='number'?names[item]:title),60,front?220:108,720,126);
  try{if(typeof item==='number')await ensureArt([item]);if(job!==token||!d.open)return;
   const img=typeof item==='number'?picture(item,900):item;
   if(front)g.drawImage(img,124,380,592,592);else g.drawImage(img,60,264,720,720)
  }catch{g.fillText(t('Error al cargar la ficha','Unable to load sheet'),420,550,650)}
 }
 draw(0)
}
function pcCompare(c,i){
 const d=popPC(t('Antes y después','Before and after')),original=picture(i,900),show=canvas(900),g=show.getContext('2d'),range=document.createElement('input');
 range.type='range';range.value=50;range.ariaLabel=t('Desliza para comparar','Slide to compare');range.style.width='90%';
 function paint(){const x=range.value*9;g.drawImage(original,0,0);g.save();g.beginPath();g.rect(x,0,900-x,900);g.clip();g.drawImage(c,0,0,900,900);g.restore();g.fillStyle='#9838ec';g.fillRect(x-2,0,4,900)}
 range.oninput=paint;paint();d.append(show,range,document.createElement('br'),t('← Con color · Sin color →','← Colour · Outlines →'))
}
function pcParty(container){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const root=container||(modal.open?modal:document.body);
 for(let j=0;j<24;j++){
  const bit=document.createElement('i');bit.className='pcBit';bit.style.cssText='left:'+((j*37)%98)+'%;background:hsl('+j*43+' 94% 63%);animation-delay:'+j%6*.08+'s';root.append(bit);setTimeout(()=>bit.remove(),2300)
 }
}
function pcStudio(c,i,ref,guide,action){
 const lesson=art.get(i);
 if(lesson?.lesson===11&&lesson.j>=12){
  const game=action(t('🔎 Jugar','🔎 Play'),()=>playRoom(i));ref.before(game);const tips=roomHints(lesson.j-12);let num=0;
  ref.replaceChildren(t('Solución','Solution'));ref.ariaLabel=ref.textContent;
  const tip=action(t('💡 Pista','💡 Hint'),()=>{ping((num+1)+'/5 · '+tips[num]);num=(num+1)%5});ref.before(tip)
 }
 const controls=$('.controls');
 pcButton(controls,t('Antes y después','Before and after'),()=>pcCompare(c,i));

}
function pcDaily(){
 const ids=available().filter(i=>!awardDrawing(i));return ids[Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/86400000)%ids.length]
}
function pcPersonal(){
 const bar=$('#world .pc-personal'),icons=['🐧','🐼','🦊','🐸','🦁','🐳'];
 let artist=read('artist',{})||{};
 const profile=pcButton(bar,'',()=>{
  const d=popPC(t('Mi perfil de artista','My artist profile')),input=document.createElement('input'),choice=document.createElement('div');
  input.placeholder=t('Apodo, sin apellidos','Nickname only');input.ariaLabel=input.placeholder;input.maxLength=18;input.value=artist.nick||'';
  d.append(choice,input);let face=artist.face||icons[0];
  for(const icon of icons){const b=pcButton(choice,icon,()=>{face=icon;for(const btn of choice.children)btn.ariaPressed=String(btn===b)});b.ariaPressed=String(icon===face)}
  pcButton(d,t('Guardar','Save'),()=>{artist={face,nick:input.value.trim()};store('artist',artist);name();d.close()},'cta');
  const p=document.createElement('p');p.textContent=t('Solo en este navegador.','Only in this browser.')+' · ♥ '+[...saved].filter(allowed).length+' · 🖼 '+[...museumIds].filter(i=>!hiddenWorks.has(i)).length+' · 🏆 '+Array.from({length:20},(_,n)=>categoryCount(n)).filter(n=>n===15).length+'/20';d.append(p)
 });
 function name(){profile.textContent=(artist.face||icons[0])+' '+(artist.nick||t('Mi perfil','My profile'))}name();
 const daily=pcButton(bar,'',()=>studio(pcDaily()));
 function update(){daily.textContent=(artworkDone(pcDaily())?'✓ ':'⭐ ')+t('Reto del día','Daily challenge')}
 update();document.addEventListener('pcProgress',update);
 if(tier===2){
  pcButton(bar,t('🌍 Mi pasaporte','🌍 My passport'),()=>{
   const all=available().filter(i=>art.get(i)?.lesson===3),stamps=all.filter(artworkDone);
   const d=popPC(t('Mi pasaporte','My passport')+' · '+stamps.length+'/'+all.length),grid=document.createElement('div');grid.className='pcStamps';d.append(grid);
   for(const i of [...stamps,...all.filter(i=>!artworkDone(i))]){
    const b=pcButton(grid,art.get(i).title,()=>{d.close();studio(i)}),im=new Image();im.loading='lazy';im.alt='';im.src='flags/'+art.get(i).fields[2]+'.svg';b.prepend(im);if(!artworkDone(i))b.classList.add('pcPending')
   }
  });
  pcButton(bar,t('📚 Cuaderno educativo','📚 Learning book'),()=>book(true))
 }
}
const roomPoints=[[92,99,42],[179,100,36],[88,197,36],[371,32,28],[316,239,49],[417,219,55],[105,391,48],[206,440,27],[402,432,20],[402,347,55],[94,603,49],[401,607,58]];
const roomChanges=n=>[0,2,5,7,10].map((x,i)=>(n+x)%12);
function roomHints(n){
 const hints=t(['¿Hace sol?','¿Vuelan pájaros?','Mira abajo a la izquierda de la ventana','Mira encima del reloj','¿Hay libros en la estantería?','Busca una planta','Mira la cabecera de la cama','Fíjate en la manta','Cuenta los pomos','¿Hay luz sobre la mesita?','Busca una pelota','¿Ves una letra en el suelo?'],['Is it sunny?','Are birds flying?','Look at the bottom left of the window','Look above the clock','Any books on the shelf?','Look for a plant','Check the head of the bed','Look at the quilt','Count the drawer knobs','Any light on the bedside table?','Look for a ball','Can you see a letter on the floor?']);
 if(n%2)hints[2]=t('Mira abajo a la derecha de la ventana','Look at the bottom right of the window');return roomChanges(n).map(i=>hints[i])
}
function drawFlag(g,img,guide,size){
 const w=Math.min(1200,Math.max(240,Math.round(size*.76))),h=Math.round(w*.75);
 const temp=canvas(w);temp.height=h;const ctx=temp.getContext('2d');
 ctx.fillStyle='white';ctx.fillRect(0,0,w,h);ctx.drawImage(img,0,0,w,h);
 if(!guide){
  const px=ctx.getImageData(0,0,w,h),src=px.data.slice(),r=Math.max(1,Math.round(w/340));
  px.data.fill(255);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const a=(y*w+x)*4;
   for(const b of [x+r<w?a+r*4:a,y+r<h?a+w*r*4:a]){
    if(Math.abs(src[a]-src[b])+Math.abs(src[a+1]-src[b+1])+Math.abs(src[a+2]-src[b+2])>54){
     px.data[a]=24;px.data[a+1]=33;px.data[a+2]=57;break
    }
   }
  }
  ctx.putImageData(px,0,0)
 }
 g.drawImage(temp,120,260,760,570);g.strokeStyle='#182139';g.strokeRect(120,260,760,570)
}
function pcCertificate(n,width,sample=true,artist=''){
 const sheet=canvas(width);sheet.height=Math.round(width*210/297);
 const g=sheet.getContext('2d'),accent='hsl('+huesV3[n]+' 76% 40%)',ink='#301356',gold='#ffd362';
 g.scale(width/1188,width/1188);g.textAlign='center';g.textBaseline='middle';
 function box(x,y,w,h,r,c){g.fillStyle=c;g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);g.fill()}
 function txt(s,y,size,color=ink,x=594,max=960){g.fillStyle=color;g.font='bold '+size+'px N,sans-serif';g.fillText(s,x,y,max)}
 function star(x,y,r,c){g.beginPath();for(let j=0;j<10;j++){let a=j*Math.PI/5,l=j%2?r*.46:r;g.lineTo(x+l*Math.sin(a),y-l*Math.cos(a))}g.closePath();g.fillStyle=c;g.fill()}
 box(0,0,1188,840,0,'white');box(28,28,1132,784,35,ink);box(37,37,1114,766,29,accent);box(49,49,1090,742,21,'#fffcf3');box(62,62,1064,716,15,'#e8bb5c');box(65,65,1058,710,12,'white');
 box(385,44,418,88,35,ink);box(495,24,198,45,22,gold);txt('PREMIUM',47,26);txt('PinguColor',99,38,'white');
 for(const x of [112,1076])for(const y of [114,726]){star(x,y,36,accent);star(x,y,23,gold)}
 txt('DIPLOMA',192,68);txt(groups[n].toUpperCase(),254,39,accent);
 txt(t('Se otorga a','Awarded to'),313,26);
 txt(sample?['Alex','Daniela','Leo','Martina','Noa'][n%5]:artist||t('Pequeño artista','Little artist'),369,56,ink,594,840);
 box(296,411,596,4,2,gold);
 txt(t('Por completar las 15 fichas de ','For completing all 15 sheets in ')+groups[n],451,29);
 const id=15*n,src=thumbs[Math.floor(id/100)];
 if(sample){if(src?.naturalWidth)g.drawImage(src,id%10*168,Math.floor(id%100/10)*168,168,168,494,476,200,200)}
 else g.drawImage(picture(id,720),494,476,200,200);
 for(const dir of [-1,1]){
  for(let j=0;j<9;j++){g.save();g.translate(594+dir*(144+48*Math.sin(j/4)),660-20*j);g.rotate(dir*(.4+j*.21));g.fillStyle=j%2?gold:accent;g.beginPath();g.ellipse(0,0,19,7,0,0,7);g.fill();g.restore()}
  star(594+dir*291,575,35,accent);star(594+dir*321,542,14,gold)
 }
 txt(t('¡Tu creatividad da color al mundo!','Your creativity brings colour to the world!'),706,30,accent);
 txt(sample?t('Ejemplo de diploma personalizado','Personalised award example'):new Intl.DateTimeFormat(en?'en-GB':'es-ES',{dateStyle:'long'}).format(new Date()),747,20);
 if(sample){g.translate(594,420);g.rotate(-.36);txt(t('MUESTRA','SAMPLE'),0,131,'#63329536',0,850)}
 return sheet
}
function pcGallery(n=0){
 const d=popPC(t('Así son los 20 diplomas','Explore all 20 awards')),slide=document.createElement('div'),nav=document.createElement('div'),grid=document.createElement('div');
 slide.className='pcFocus';grid.className='pcDiplomas';d.append(slide,nav,grid);
 const l=pcButton(nav,'←',()=>pick((n+19)%20)),title=document.createElement('strong');nav.append(title);
 const r=pcButton(nav,'→',()=>pick((n+1)%20));l.ariaLabel=t('Anterior','Previous');r.ariaLabel=t('Siguiente','Next');
 function pick(index){n=index;slide.replaceChildren(pcCertificate(n,1188));title.textContent=(n+1)+'/20 · '+groups[n];for(const [i,b] of [...grid.children].entries())b.ariaPressed=String(i===n);d.scrollTop=0}
 for(let i=0;i<20;i++){const b=pcButton(grid,groups[i],()=>pick(i));b.prepend(pcCertificate(i,300))}
 let x;slide.ontouchstart=e=>x=e.touches[0].clientX;slide.ontouchend=e=>{const delta=e.changedTouches[0].clientX-x;if(Math.abs(delta)>50)pick((n+(delta<0?1:19))%20)};
 d.onkeydown=e=>{if(e.key==='ArrowRight')r.click();if(e.key==='ArrowLeft')l.click()};pick(n)
}
function pcShowcase(){
 const banner=document.createElement('section');banner.id='pcAwards';$('#planes').before(banner);
 banner.innerHTML='<div class="pcFan"></div><div><b>✦ PREMIUM ✦</b><h2>'+t('Así son los 20 diplomas','Explore the 20 awards')+'</h2><p>'+t('Cada colección tiene su diploma. Completa sus 15 dibujos, escribe tu nombre e imprímelo para enmarcarlo.','Finish all 15 drawings in a collection, add your name and print your award.')+'</p></div>';
 const fan=banner.firstChild,blurb=banner.lastChild;
 for(const [j,n] of [1,6,0,3,7].entries()){
  const b=pcButton(fan,'',()=>pcGallery(n),'');b.ariaLabel=groups[n];b.style.setProperty('--pos',j-2);b.style.zIndex=3-Math.abs(j-2);b.append(pcCertificate(n,540))
 }
 pcButton(blurb,t('Ver los 20 diplomas','See all 20 awards'),()=>pcGallery(),'cta');
 pcButton(blurb,tier===2?t('Mi vitrina','My awards'):t('Ver planes en familia','Family plans'),()=>tier===2?showV3('categoryAwards'):$('#planes').scrollIntoView());
 if(location.hash==='#pcAwards')window.pintiReady.then(()=>banner.scrollIntoView({block:'center'}));
 const mascot=document.createElement('span');mascot.className='pcMascot';fan.append(mascot)
}
function playRoom(i){
 const item=art.get(i),n=item.j-12,missing=roomChanges(n),tips=roomHints(n),found=new Set();
 const d=popPC(t('Detective de diferencias','Spot the differences')),board=picture(i,1200),g=board.getContext('2d'),status=document.createElement('p');
 board.style.cursor='crosshair';board.style.width='min(100%,65vh)';board.style.touchAction='manipulation';status.setAttribute('role','status');
 status.textContent=t('Toca lo que cambia en cualquiera de las habitaciones.','Tap a difference in either room.');d.append(board,status);
 let index=0;
 const hint=pcButton(d,t('💡 Pista','💡 Hint'),()=>{if(found.size===5)return;while(found.has(missing[index]))index=(index+1)%5;status.textContent=tips[index];index=(index+1)%5});
 const count=document.createElement('strong');count.textContent='0 / 5';d.append(count);
 board.onclick=e=>{
  if(found.size===5)return;
  const r=board.getBoundingClientRect(),x=(e.clientX-r.left)*1000/r.width,y=(e.clientY-r.top)*1000/r.height;
  const raw=(x-(x<500?19:508))/.94,u=n%2?500-raw:raw,v=(y-144)/.94;
  const hit=missing.find(a=>{const [cx,cy,r]=roomPoints[a];return Math.hypot(u-cx,v-cy)<r+15});
  if(hit==null){status.textContent=t('¡Sigue buscando! Prueba con una pista.','Keep looking! Try a hint.');return}
  if(found.has(hit))return;found.add(hit);count.textContent=found.size+' / 5';
  const [cx,cy,radius]=roomPoints[hit];g.save();g.scale(1.2,1.2);g.strokeStyle='#00835e';g.lineWidth=7;
  for(const origin of [19,508]){g.beginPath();g.arc(origin+.94*(n%2?500-cx:cx),144+.94*cy,.94*radius,0,Math.PI*2);g.stroke()}g.restore();
  status.textContent=t('¡Muy bien!','Great job!');
  if(found.size===5){hint.disabled=true;solvedRoom(i);status.textContent=t('¡Las has encontrado todas!','You found them all!');pcParty(d)}
 }
}

// One filled silhouette per glyph prevents internal construction lines in rounded fonts.
function pcNameStrip(value){
 const sheet=canvas(1800);sheet.height=315;
 const g=sheet.getContext('2d');g.fillStyle='white';g.fillRect(0,0,1800,315);
 const letters=Array.from(String(value).normalize('NFC').trim());
 if(!letters.length)return sheet;
 g.font='207px F, "Arial Rounded MT Bold", sans-serif';g.lineJoin='round';g.lineCap='round';
 const widths=letters.map(ch=>g.measureText(ch).width),gap=19;
 const total=widths.reduce((a,b)=>a+b,0)+gap*(letters.length-1);
 const ratio=Math.min(1,1720/total);
 g.translate(900,158);g.scale(ratio,ratio);
 const metrics=g.measureText(letters.join(''));
 const y=((metrics.actualBoundingBoxAscent||150)-(metrics.actualBoundingBoxDescent||40))/2;
 g.lineWidth=Math.min(15,9/ratio);g.strokeStyle='#171526';g.fillStyle='white';
 let x=-total/2;
 letters.forEach((ch,j)=>{g.strokeText(ch,x,y);g.fillText(ch,x,y);x+=widths[j]+gap});
 return sheet
}
function pcAwardEditor(n){
 if(tier!==2||categoryCount(n)!==15)return;
 const d=popPC(t('Mi diploma · ','My award · ')+groups[n]);
 const input=document.createElement('input'),label=document.createElement('label'),preview=document.createElement('div'),buttons=document.createElement('div');
 label.textContent=t('Nombre en el diploma','Name on the award');input.maxLength=48;input.placeholder=t('Escribe tu nombre','Enter your name');input.value=read('artist',{})?.nick||'';
 label.append(input);preview.className='pcFocus';d.append(label,preview,buttons);
 const pdfButton=pcButton(buttons,t('Guardar PDF','Save PDF'),()=>masterDiploma(pdfButton,input.value.trim(),15,{category:n,file:'Categoria-'+n}),'cta');
 const printButton=pcButton(buttons,t('Imprimir','Print'),()=>{
  if(categoryCount(n)!==15||tier!==2)return;
  const frame=document.createElement('iframe');frame.title=t('Imprimir diploma','Print award');frame.style.cssText='position:fixed;left:-4000px;width:1123px;height:794px;border:0';
  d.append(frame);const doc=frame.contentDocument,style=doc.createElement('style');style.textContent='@page{size:A4 landscape;margin:0}body{margin:0}canvas{display:block;width:100%;height:auto}';doc.head.append(style);
  const c=pcCertificate(n,2376,false,input.value.trim());doc.body.append(c);
  frame.contentWindow.onafterprint=()=>setTimeout(()=>frame.remove(),300);
  frame.contentWindow.focus();frame.contentWindow.print()
 });
 const imageButton=pcButton(buttons,t('Guardar imagen','Save image'),()=>{
  if(categoryCount(n)!==15||tier!==2)return;
  const a=document.createElement('a');a.download='PinguColor-'+groups[n]+'.png';a.href=pcCertificate(n,2376,false,input.value.trim()).toDataURL();a.click()
 });
 const actions=[pdfButton,printButton,imageButton];actions.forEach(b=>b.disabled=true);
 preview.textContent=t('Preparando tu diploma…','Preparing your award…');
 Promise.all([ensureArt([n*15]),document.fonts.ready]).then(()=>{
  if(!d.open)return;
  const paint=()=>preview.replaceChildren(pcCertificate(n,1188,false,input.value.trim()));
  let job;input.oninput=()=>{cancelAnimationFrame(job);job=requestAnimationFrame(paint)};
  paint();actions.forEach(b=>b.disabled=false)
 }).catch(()=>{preview.textContent=t('Vuelve a abrir el diploma cuando tengas conexión.','Reconnect and open your award again.')})
}
