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
  const d=popPC(artist.nick?t('Mi perfil · Cambiar nombre','My profile · Rename'):t('Crear perfil','Create profile')),input=document.createElement('input'),choice=document.createElement('div');
  input.placeholder=t('Apodo, sin apellidos','Nickname only');input.ariaLabel=input.placeholder;input.maxLength=18;input.value=artist.nick||'';
  d.append(choice,input);let face=artist.face||icons[0];
  for(const icon of icons){const b=pcButton(choice,icon,()=>{face=icon;for(const btn of choice.children)btn.ariaPressed=String(btn===b)});b.ariaPressed=String(icon===face)}
  input.required=true;
  pcButton(d,artist.nick?t('Guardar cambios','Save changes'):t('Crear perfil','Create profile'),()=>{
   const nick=input.value.trim().replace(/[<>&"']/g,'').trim();
   if(!nick){input.value='';input.reportValidity();return}
   try{pcFamily.storage.setItem('pc2-artist',JSON.stringify({face,nick}))}catch{return alert(t('No se pudo guardar el perfil.','Could not save your profile.'))}
   artist={face,nick};name();d.close();
   const family=document.querySelector('#world .pcFamilyName');if(family)family.textContent='👥 '+t('Mi familia','My family')+' · '+face+' '+nick
  },'cta');
  const p=document.createElement('p');p.textContent=t('Solo en este navegador.','Only in this browser.')+' · ♥ '+[...saved].filter(allowed).length+' · 🖼 '+[...museumIds].filter(i=>!hiddenWorks.has(i)).length+' · 🏆 '+Array.from({length:20},(_,n)=>categoryCount(n)).filter(n=>n===15).length+'/20';d.append(p);pcTransfer(d);
  const del=pcButton(d,t('Eliminar perfil','Delete profile'),()=>pcFamily.removeProfile().catch(()=>alert(t('No se pudo completar la eliminación. Comprueba el almacenamiento del navegador.','Could not finish deleting the profile. Check browser storage.'))),'outline');del.style.cssText='display:block;margin:20px auto 4px;color:#a21c42;border-color:#edb3c2;background:white'
 });
 profile.id='pcArtistProfile';
 function name(){profile.textContent=(artist.face||icons[0])+' '+(artist.nick?t('Mi perfil · ','My profile · ')+artist.nick:t('Crear perfil','Create profile'))}name();
 const daily=pcButton(bar,'',()=>studio(pcDaily()));
 function update(){daily.textContent=(artworkDone(pcDaily())?'✓ ':'⭐ ')+t('Reto del día','Daily challenge')}
 update();document.addEventListener('pcProgress',update);
 if(tier===2){
  pcButton(bar,t('🌍 Mi pasaporte','🌍 My passport'),()=>{
   const all=available().filter(i=>art.get(i)?.lesson===3),stamps=all.filter(artworkDone);
   const d=popPC(t('Mi pasaporte','My passport')+' · '+stamps.length+'/'+all.length),grid=document.createElement('div');grid.className='pcStamps';d.append(grid);
   const trophy=document.createElement('div');grid.before(trophy);pcGoal(trophy,'flags',pcFlagCount(),195);
   for(const i of [...stamps,...all.filter(i=>!artworkDone(i))]){
    const b=pcButton(grid,art.get(i).title,()=>{d.close();studio(i)}),im=new Image();im.loading='lazy';im.alt='';pcFlagOutline(im,art.get(i).fields[2]);b.prepend(im);if(!artworkDone(i))b.classList.add('pcPending')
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
// Show only the printable outline, including while the source SVG loads.
function pcFlagOutline(im,code){
 im.width=240;im.height=180;im.style.height='auto';im.style.opacity='0';
 im.onload=()=>{
  im.onload=null;
  const paper=canvas(320);paper.height=240;
  const g=paper.getContext('2d');
  g.fillStyle='white';g.fillRect(0,0,320,240);
  g.setTransform(.4,0,0,.4,-40,-98);g.lineWidth=10;
  drawFlag(g,im,false,410,true);
  im.onload=()=>{im.onload=null;im.style.removeProperty('opacity')};
  im.src=paper.toDataURL('image/png')
 };
 im.src='flags/'+code+'.svg'
}
function drawFlag(g,img,guide,size,thumbnail=false){
 const w=Math.min(1200,Math.max(240,Math.round(size*.76))),h=Math.round(w*.75);
 const temp=canvas(w);temp.height=h;const ctx=temp.getContext('2d');
 ctx.fillStyle='white';ctx.fillRect(0,0,w,h);ctx.drawImage(img,0,0,w,h);
 if(!guide){
  const px=ctx.getImageData(0,0,w,h),src=px.data.slice(),r=thumbnail?4:Math.max(1,Math.round(w/340));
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
const pcBrandSource=new Image();
pcBrandSource.src='portada.webp';
function pcIssueLine(){
 return new Intl.DateTimeFormat(en?'en-GB':'es-ES',{dateStyle:'long'}).format(new Date())+t(' · Certificado por PinguColor.es',' · Certified by PinguColor.es')
}
function pcBrand(g,x,y,w,bird=false){
 const img=pcBrandSource;if(!img.naturalWidth)return;
 const sw=img.naturalWidth/(bird?1.79:3.34),sh=sw/(bird?1.55:4.85),h=w*sh/sw;
 const sx=(img.naturalWidth-sw)*(bird?1.04:.055),sy=(img.naturalHeight-sh)*(bird?.106:0);
 g.save();g.translate(x,y);g.globalCompositeOperation='multiply';
 if(bird){
  g.beginPath();g.ellipse(0,0,w*.479,h*.496,0,0,Math.PI*2);g.clip()
 }
 g.drawImage(img,sx,sy,sw,sh,-w/2,-h/2,w,h);g.restore();
 if(bird){
  g.save();g.beginPath();g.ellipse(x,y,w*.479,h*.496,0,0,Math.PI*2);g.strokeStyle='#e2b34f';g.lineWidth=3;g.stroke();g.restore()
 }
}
function pcCertificate(n,width,sample=true,artist=''){
 const sheet=canvas(width);sheet.height=Math.round(width*210/297);
 const g=sheet.getContext('2d'),accent='hsl('+huesV3[n]+' 76% 40%)',ink='#301356',gold='#ffd362';
 g.scale(width/1188,width/1188);g.textAlign='center';g.textBaseline='middle';
 function box(x,y,w,h,r,c){g.fillStyle=c;g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);g.fill()}
 function txt(s,y,size,color=ink,x=594,max=960){g.fillStyle=color;g.font='bold '+size+'px N,sans-serif';g.fillText(s,x,y,max)}
 function star(x,y,r,c){g.beginPath();for(let j=0;j<10;j++){let a=j*Math.PI/5,l=j%2?r*.46:r;g.lineTo(x+l*Math.sin(a),y-l*Math.cos(a))}g.closePath();g.fillStyle=c;g.fill()}
 box(0,0,1188,840,0,'white');box(28,28,1132,784,35,ink);box(37,37,1114,766,29,accent);box(49,49,1090,742,21,'#fffcf3');box(62,62,1064,716,15,'#e8bb5c');box(65,65,1058,710,12,'white');
 box(385,44,418,88,35,ink);box(495,24,198,45,22,gold);txt('PREMIUM',47,26);box(431,72,326,56,22,'#fffaf0');pcBrand(g,594,100,253);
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
  if(dir<0){star(594+dir*291,575,35,accent);star(594+dir*321,542,14,gold)}else pcBrand(g,924,572,207,true)
 }
 txt(t('¡Tu creatividad da color al mundo!','Your creativity brings colour to the world!'),706,30,accent);
 txt(pcIssueLine(),747,21);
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
function pcGrandReady(){
 return tier===2&&Array.from({length:20},(_,n)=>categoryCount(n)).every(v=>v===15)
}
function pcArtistReady(){
 return tier===2&&masterDone.size===20&&Array.from({length:20},(_,i)=>masterDone.has(500+i)).every(Boolean)
}
function pcMandalaReady(){
 return tier===2&&mandalaDone.size===50&&Array.from({length:50},(_,i)=>mandalaDone.has(520+i)).every(Boolean)
}
function pcFlagCount(){
 const stamps=new Set();
 if(tier===2)for(const [id,item] of art)if(item?.lesson===3&&item.fields[2]&&casualDone.has(id))stamps.add(item.fields[2]);
 return stamps.size
}
function pcExplorerReady(){return tier===2&&pcFlagCount()===195}
function pcGrand(width,name,artist=false,mandala=false,flags=false){
 if(flags?!pcExplorerReady():mandala?!pcMandalaReady():artist?!pcArtistReady():!pcGrandReady())throw Error('Locked');
 const c=canvas(width);c.height=Math.round(width*210/297);
 const g=c.getContext('2d');g.scale(width/1188,width/1188);
 const ink=flags?'#12376e':mandala?'#471349':artist?'#103350':'#1c1441',violet=flags?'#08655c':mandala?'#982268':artist?'#006465':'#412174',deep=flags?'#092748':mandala?'#380e3f':artist?'#072b39':'#100d30';
 const gold=g.createLinearGradient(0,0,1188,840);
 ['#b77819','#ffed95','#da9933','#fff1ad','#ae6817','#ffdb71','#ac600b'].forEach((v,j)=>gold.addColorStop(j/6,v));
 function box(x,y,w,h,r,col){g.fillStyle=col;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
 function disc(x,y,r,col){g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
 function star(x,y,r,col,m=5){g.fillStyle=col;g.beginPath();for(let i=0;i<2*m;i++){let a=i*Math.PI/m,d=i%2?r*.42:r;g.lineTo(x+d*Math.sin(a),y-d*Math.cos(a))}g.closePath();g.fill()}
 function word(str,x,y,size,col,max=980,f='F'){g.font=''+size+'px '+f+',sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.fillText(str,x,y,max)}
 box(0,0,1188,840,0,'#fffaf0');box(22,22,1144,796,34,ink);box(32,32,1124,776,28,gold);box(37,37,1114,766,24,deep);
 for(let j=0;j<20;j++){const x=119+j*50;star(x,58,11,gold);star(x,782,11,gold)}
 box(64,78,1060,684,42,gold);box(70,84,1048,672,36,'#fffae9');box(84,98,1020,644,28,'#d9b866');box(86,100,1016,640,26,'#fffdf7');
 for(const x of [70,1118])for(const y of [81,759]){disc(x,y,31,gold);disc(x,y,25,violet);star(x,y,20,gold,4)}
 for(const side of [-1,1]){
  g.save();g.translate(594,431);g.scale(side,1);
  for(let i=0;i<19;i++){const a=i*.112-1.01;g.save();g.translate(337+118*Math.cos(a),228*Math.sin(a));g.rotate(a*.8);for(let sign of [-1,1]){g.save();g.rotate(sign*.92);g.fillStyle=gold;g.beginPath();g.ellipse(sign*13,0,16,5.6,0,0,Math.PI*2);g.fill();g.restore()}g.restore()}
  g.restore()
 }
 pcBrand(g,594,132,260);
 box(506,161,176,26,13,ink);word('✦ PREMIUM ✦',594,174,15,'#ffdf84',154);
 if(flags){
  for(const x of [214,974]){
   disc(x,216,62,gold);disc(x,216,56,'#1479b3');
   g.save();g.translate(x,216);g.rotate(-.29);g.strokeStyle='#c9f8ff';g.lineWidth=2;
   for(const a of [18,39,55]){g.beginPath();g.ellipse(0,0,a,55,0,0,2*Math.PI);g.stroke()}
   for(const y of [-30,0,30]){const r=Math.sqrt(55*55-y*y);g.beginPath();g.moveTo(-r,y);g.lineTo(r,y);g.stroke()}
   for(const [u,v] of [[-21,-18],[21,16]]){disc(u,v,10,'#53e4a6');star(u,v,8,'#143869')}
   g.restore();star(x+48,166,19,gold,4)
  }
 }
 if(mandala){
  for(const x of [214,974]){
   g.save();g.translate(x,220);
   for(let i=0;i<16;i++){
    g.rotate(Math.PI/8);g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-27,-36,-8,-57,0,-74);g.bezierCurveTo(8,-57,27,-36,0,0);
    g.fillStyle=['#7b33ac','#dc4588','#199b9e','#f99b36'][i%4];g.fill();g.strokeStyle='#ffdc78';g.lineWidth=2;g.stroke()
   }
   disc(0,0,29,gold);disc(0,0,23,ink);star(0,0,19,gold,8);g.restore()
  }
 }
 word(flags?t('BANDERAS DEL MUNDO','FLAGS OF THE WORLD'):mandala?t('MANDALAS MÁGICOS','MAGIC MANDALAS'):artist?t('DIPLOMA DE HONOR','DIPLOMA OF HONOUR'):t('CERTIFICADO DE EXCELENCIA','CERTIFICATE OF EXCELLENCE'),594,211,24,violet,744,'N');
 word(flags?t('Gran Explorador del Mundo','Great World Explorer'):mandala?t('Maestro del Color','Master of Colour'):artist?'Master Artist':t('Máster PinguColor','PinguColor Master'),594,266,72,ink,flags||mandala?602:764);
 word(t('Se concede a','Awarded to'),594,332,24,violet,500,'N');
 word(name||t('Pequeño artista','Little artist'),594,391,58,'#542787',723);
 box(253,434,682,3,1,gold);
 word(flags?t('Por completar las 195 banderas del mundo,','For completing all 195 flags of the world,'):mandala?t('Por dar vida a los 50 mandalas mágicos','For bringing all 50 magic mandalas to life'):artist?t('Por completar las 20 obras del reto Master Artist','For finishing all 20 Master Artist challenges'):t('Por completar los 300 dibujos de las 20 colecciones','For completing all 300 drawings across 20 collections'),594,479,28,ink,746,'N');
 word(flags?t('país a país y color a color.','country by country, colour by colour.'):mandala?t('con cada trazo, cada forma y cada color.','with every stroke, shape and colour.'):artist?t('con imaginación, paciencia y tu propio estilo.','with imagination, patience and your own style.'):t('y conseguir los 20 diplomas de PinguColor.','and earning all 20 PinguColor diplomas.'),594,516,27,ink,704,'N');
 for(const side of [-1,1]){g.save();g.translate(594,629);g.rotate(-side*.33);box(-19,22,38,77,2,violet);box(-14,22,3,75,1,gold);g.restore()}
 star(594,624,84,gold,42);disc(594,624,75,gold);disc(594,624,66,ink);disc(594,624,60,gold);disc(594,624,57,violet);
 star(594,594,15,gold);word(flags?'195/195':mandala?'50/50':'20/20',594,629,flags?24:31,'#fff5b4');word(flags?t('BANDERAS','FLAGS'):mandala?'MANDALAS':artist?t('OBRAS','WORKS'):t('DIPLOMAS','AWARDS'),594,655,13,'white');
 const date=new Intl.DateTimeFormat(en?'en-GB':'es-ES',{dateStyle:'long'}).format(new Date());
 for(const x of [352,836])box(x-121,652,242,2,1,gold);
 word(date,352,627,21,ink,238,'N');word(t('FECHA DE EMISIÓN','ISSUE DATE'),352,680,16,violet);
 pcBrand(g,836,593,145,true);
 word(t('CERTIFICADO POR','CERTIFIED BY'),836,678,15,violet);word('PinguColor.es',836,707,24,ink);
 return c
}
function pcAwardEditor(n){
 const grand=n==='grand',artist=n==='artist',mandala=n==='mandala',flags=n==='flags',canOpen=()=>flags?pcExplorerReady():mandala?pcMandalaReady():artist?pcArtistReady():grand?pcGrandReady():tier===2&&categoryCount(n)===15;
 if(!canOpen())return;
 const title=flags?t('Gran Explorador del Mundo','Great World Explorer'):mandala?t('Maestro del Color','Master of Colour'):artist?'Master Artist':grand?t('Máster PinguColor','PinguColor Master'):groups[n];
 const draw=(w,v)=>grand||artist||mandala||flags?pcGrand(w,v,artist,mandala,flags):pcCertificate(n,w,false,v);
 const d=popPC(t('Mi diploma · ','My award · ')+title);
 const input=document.createElement('input'),label=document.createElement('label'),preview=document.createElement('div'),buttons=document.createElement('div');
 label.textContent=t('Nombre en el diploma','Name on the award');input.maxLength=48;input.placeholder=t('Escribe tu nombre','Enter your name');input.value=read('artist',{})?.nick||'';
 label.append(input);preview.className='pcFocus';d.append(label,preview,buttons);
 const pdfButton=pcButton(buttons,t('Guardar PDF','Save PDF'),()=>masterDiploma(pdfButton,input.value.trim(),flags?195:mandala?50:artist?20:grand?300:15,flags?{file:'Gran-Explorador-del-Mundo'}:mandala?{file:'Maestro-del-Color'}:artist?{file:'Master-Artist'}:grand?{file:'Gran-Maestro'}:{category:n,file:'Categoria-'+n}),'cta');
 const printButton=pcButton(buttons,t('Imprimir','Print'),()=>{
  if(!canOpen())return;
  const frame=document.createElement('iframe');frame.title=t('Imprimir diploma','Print award');frame.style.cssText='position:fixed;left:-4000px;width:1123px;height:794px;border:0';
  d.append(frame);const doc=frame.contentDocument,style=doc.createElement('style');style.textContent='@page{size:A4 landscape;margin:0}body{margin:0}canvas{display:block;width:100%;height:auto}';doc.head.append(style);
  const c=draw(3508,input.value.trim());doc.body.append(c);
  frame.contentWindow.onafterprint=()=>setTimeout(()=>frame.remove(),300);
  frame.contentWindow.focus();frame.contentWindow.print()
 });
 const imageButton=pcButton(buttons,t('Guardar imagen','Save image'),()=>{
  if(!canOpen())return;
  const a=document.createElement('a');a.download='PinguColor-'+title+'.png';a.href=draw(3508,input.value.trim()).toDataURL();a.click()
 });
 const actions=[pdfButton,printButton,imageButton];actions.forEach(b=>b.disabled=true);
 preview.textContent=t('Preparando tu diploma…','Preparing your award…');
 Promise.all([grand||artist||mandala||flags?Promise.resolve():ensureArt([n*15]),document.fonts.ready,pcBrandSource.decode()]).then(()=>{
  if(!d.open)return;
  const paint=()=>preview.replaceChildren(draw(1188,input.value.trim()));
  let job;input.oninput=()=>{cancelAnimationFrame(job);job=requestAnimationFrame(paint)};
  paint();actions.forEach(b=>b.disabled=false)
 }).catch(()=>{preview.textContent=t('Vuelve a abrir el diploma cuando tengas conexión.','Reconnect and open your award again.')})
}

function pcTransfer(d){
 if(location.origin!=='https://pingucolor.es')return;
 let child;
 const from='https://yourdesigngpt.es',hint=document.createElement('p');hint.setAttribute('role','status');
 pcButton(d,t('Recuperar dibujos de YourDesignGPT','Import artwork from YourDesignGPT'),()=>{
  child=window.open(from+'/traslado-pingucolor.html','_blank','popup,width=530,height=580');
  hint.textContent=child?t('Confirma la copia en la ventana nueva.','Confirm in the new window.'):t('Permite ventanas emergentes para importar.','Allow pop-ups to import.')
 });d.append(hint);
 function receive(e){
  if(!child||!d.open||e.source!==child||e.origin!==from||e.data?.type!=='pc-copy')return;
  try{
   for(const [k,v] of Object.entries(e.data.data)){
    if(typeof v!=='string')continue;
    if(/^pc2-(saved|hide-work|hide-check|category-done|mandala-done|casual-done|master-done)$/.test(k)){
     const arr=JSON.parse(v),prev=JSON.parse(pcFamily.storage.getItem(k)||'[]');
     if(Array.isArray(arr)&&Array.isArray(prev))pcFamily.storage.setItem(k,JSON.stringify([...new Set([...prev,...arr.filter(x=>Number.isInteger(x)&&x>=0&&x<1546)])]))
    }else if(!pcFamily.storage.getItem(k)&&(/^pc2-work-\d{1,4}$/.test(k)&&/^data:image\/(webp|png|jpeg);base64,/.test(v)||/^pc2-(practice|mandala-style)-\d{3}$/.test(k)&&['original','cards','petals','vip'].includes(v)))pcFamily.storage.setItem(k,v)
   }
   child.postMessage('pc-ok',from);child=null;
   hint.textContent=t('Dibujos copiados.','Pictures copied.');pcButton(d,t('Actualizar mi colección','Reload my collection'),()=>location.reload(),'cta')
  }catch{hint.textContent=t('Copia incompleta. Revisa el espacio disponible.','Import incomplete. Check free space.')}
 }
 window.addEventListener('message',receive);d.addEventListener('close',()=>window.removeEventListener('message',receive),{once:true})
}
