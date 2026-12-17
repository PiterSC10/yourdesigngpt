const masterDone=new Set((()=>{try{const v=JSON.parse(localStorage.getItem('pc2-master-done')||'[]');return Array.isArray(v)?v.filter(i=>Number.isInteger(i)&&i>=500&&i<520):[]}catch{return []}})());
function masterProgress(){
 const valid=[...masterDone].filter(i=>Number.isInteger(i)&&i>=500&&i<520);
 const count=valid.length;
 $('#masterCount').textContent=count+'/20';
 $('#masterProgress').value=count;
 $('#masterMilestone').textContent=count>=20?t('🏆 Master Artist · Colección completa','🏆 Master Artist · Collection complete'):count>=15?t('🏅 Diploma de artista desbloqueado','🏅 Artist diploma unlocked'):count>=10?t('🥈 Artista de plata · Próximo reto: 15','🥈 Silver artist · Next goal: 15'):count>=5?t('🥉 Artista de bronce · Próximo reto: 10','🥉 Bronze artist · Next goal: 10'):t('Próximo reto: 5 obras terminadas','Next goal: 5 finished pictures');
 $('#masterDiploma').hidden=tier!==2||count<15;
 return count;
}
function masterInit(){
 const section=$('#masterCollection');
 if(!shop.masterAvailable){section.hidden=true;return}
 section.hidden=false;
 const list=$('#masterCards');list.replaceChildren();
 masterNames.forEach(([es,eng],j)=>{
  const id=500+j;names[id]=t(es,eng);
  const card=document.createElement('button');card.className='tile master-card';card.type='button';
  if(tier===2&&allowed(id)){
   card.append(picture(id,440));
   card.onclick=()=>studio(id);
  }else{
   const preview=new Image();preview.src=masterPreviews[j];preview.alt='';preview.className='master-preview';card.classList.add('locked');
   card.append(preview);card.onclick=()=>families();
  }
  const label=document.createElement('span');label.textContent=(tier!==2?'🔒 ':masterDone.has(id)?'✓ ':'')+names[id];card.append(label);list.append(card);
 });
 $('#masterProgressWrap').hidden=tier!==2;
 $('#masterToggle').hidden=tier===2;
 $('#masterToggle').onclick=()=>families();
 masterProgress();
 $('#masterDiploma').onclick=()=>{
  if(tier!==2||masterProgress()<15)return;
  openPanel(t('Tu diploma PinguColor','Your PinguColor diploma'),'<div class="master-award"><p>'+t('¡Enhorabuena! Escribe tu nombre para descargar el diploma.','Congratulations! Enter your name to download the diploma.')+'</p><input id="masterName" maxlength="48" placeholder="'+t('Nombre del artista','Artist name')+'" aria-label="'+t('Nombre del artista','Artist name')+'"><button id="masterDownload" class="cta">'+t('Descargar diploma A4','Download A4 diploma')+'</button></div>');
  $('#masterDownload').onclick=e=>masterDiploma(e.target,$('#masterName').value.trim(),masterProgress());
 };
}

// Count only the enclosed colouring regions, never the white sheet exterior.
function masterCoverage(base,current,size){
 const n=300,len=n*n,white=new Uint8Array(len),painted=new Uint8Array(len),seen=new Uint8Array(len);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const p=y*n+x,k=(Math.floor((y+.5)*size/n)*size+Math.floor((x+.5)*size/n))*4;
  white[p]=Math.min(base.data[k],base.data[k+1],base.data[k+2])>230?1:0;
  painted[p]=white[p]&&Math.min(current.data[k],current.data[k+1],current.data[k+2])<210?1:0;
 }
 let area=0,colour=0,regions=0,complete=0;
 for(let p=0;p<len;p++){
  if(!white[p]||seen[p])continue;
  const stack=[p];seen[p]=1;let total=0,filled=0,outside=false;
  while(stack.length){const j=stack.pop(),x=j%n,y=Math.floor(j/n);total++;filled+=painted[j];if(x===0||x===n-1||y===0||y===n-1)outside=true;
   const visit=q=>{if(white[q]&&!seen[q]){seen[q]=1;stack.push(q)}};
   if(x>0)visit(j-1);if(x<n-1)visit(j+1);if(y>0)visit(j-n);if(y<n-1)visit(j+n);
  }
  if(outside||total<20)continue;
  regions++;area+=total;colour+=filled;if(filled/total>=.45)complete++;
 }
 return {percent:area?Math.round(colour/area*100):0,regions,complete,qualified:regions>=8&&colour/area>=.60&&complete/regions>=.55};
}
function masterStudio(c,i,base,render){
 if(tier!==2||i<500)return;
 const status=document.createElement('p');status.className='master-status';status.setAttribute('role','status');
 const button=document.createElement('button');button.className='cta';button.textContent=masterDone.has(i)?t('✓ Obra completada','✓ Artwork completed'):t('Terminar obra','Finish artwork');
 $('.controls').append(status,button);
 status.textContent=t('Colorea al menos el 60 % del interior y más de la mitad de las zonas para completar el reto.','Colour at least 60% of the interior and more than half of the regions to complete the challenge.');
 button.onclick=()=>{
  const result=masterCoverage(base,c.getContext('2d').getImageData(0,0,c.width,c.height),c.width);
  if(!result.qualified){status.textContent=t('¡Sigue coloreando! Progreso: ','Keep colouring! Progress: ')+result.percent+'% · '+result.complete+'/'+result.regions+' '+t('zonas','regions');return}
  try{
   const savedCanvas=canvas(800);savedCanvas.getContext('2d').drawImage(c,0,0,800,800);
   localStorage.setItem('pc2-work-'+i,savedCanvas.toDataURL('image/webp',.94));masterDone.add(i);
   localStorage.setItem('pc2-master-done',JSON.stringify([...masterDone]));
   masterInit();status.textContent=t('¡Obra completada! Progreso guardado en este dispositivo.','Artwork completed! Progress saved on this device.');button.textContent='✓ '+t('Completada','Completed');
  }catch{status.textContent=t('No se pudo guardar. Libera espacio y vuelve a intentarlo.','Could not save. Free some space and try again.')}
 };
 const saved=localStorage.getItem('pc2-work-'+i);
 if(saved){const im=new Image();im.onload=()=>{c.getContext('2d').drawImage(im,0,0,c.width,c.height);render()};im.src=saved}
}
async function masterDiploma(button,name,count){
 if(tier!==2||count<15)return;
 button.disabled=true;
 try{
  await loadPDF();
  const doc=new window.jspdf.jsPDF({unit:'mm',format:'a4',orientation:'landscape',compress:true});
  const w=297,h=210,center=(text,y,size,face='bold')=>{doc.setFont('helvetica',face);doc.setFontSize(size);doc.setFontSize(Math.min(size,size*249/Math.max(1,doc.getTextWidth(text))));doc.text(text,w/2,y,{align:'center'})};
  doc.setDrawColor(53,34,88);doc.setLineWidth(1.1);doc.roundedRect(9,9,279,192,6,6);doc.setLineWidth(.38);doc.roundedRect(13,13,271,184,4,4);
  // Four ornamental corners, wreaths, medal and linework remain colourable.
  const star=(x,y,r)=>{const a=[];for(let i=0;i<10;i++){let q=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.46:r;a.push([x+rr*Math.cos(q),y+rr*Math.sin(q)])}doc.lines(a.slice(1).map((p,i)=>[p[0]-a[i][0],p[1]-a[i][1]]),a[0][0],a[0][1],[1,1],'S',true)};
  for(const [x,y] of [[22,22],[275,22],[22,188],[275,188]]){star(x,y,5);doc.circle(x,y,8)}
  doc.setTextColor(72,34,132);center('PINGUCOLOR',29,15);center(count===20?'MASTER ARTIST':t('DIPLOMA DE ARTISTA','ARTIST DIPLOMA'),45,29);
  doc.setTextColor(59,47,80);center(t('Se otorga este diploma a','This diploma is awarded to'),58,13,'normal');
  name ||= t('Pequeño artista','Little artist');doc.setTextColor(37,25,61);center(name.slice(0,48),77,31);
  doc.setDrawColor(124,83,168);doc.line(70,81,227,81);
  doc.setTextColor(63,49,86);center(t('Por completar '+count+' obras de la colección Master Artist','For completing '+count+' artworks in the Master Artist collection'),93,13,'normal');
  const p=picture(500,1000);doc.addImage(p.toDataURL('image/png'),'PNG',118,101,61,61);
  doc.setDrawColor(82,60,117);doc.setLineWidth(.6);
  for(let side of [-1,1]){
   const x=148.5+side*64;
   doc.line(x,111,x+side*11,160);
   for(let j=0;j<6;j++){const y=117+j*7;doc.ellipse(x+side*(j*1.6+1),y,3.8,1.9);doc.ellipse(x+side*(j*1.6+8),y+2,3.8,1.9)}
   star(x+side*24,137,8);
  }
  for(const [x,y] of [[113,160],[184,160]])star(x,y,4.7);
  doc.setTextColor(72,34,132);center(count===20?t('¡Colección completa!','Collection complete!'):t('¡Tu creatividad da color al mundo!','Your creativity brings colour to the world!'),174,15);
  doc.setTextColor(74,65,86);center(new Intl.DateTimeFormat(en?'en-GB':'es-ES',{dateStyle:'long'}).format(new Date()),185,10,'normal');
  doc.save('PinguColor-'+(count===20?'Master-Artist':'Diploma')+'.pdf');
 }catch{alert(t('No se pudo crear el diploma.','Could not create the diploma.'))}
 finally{button.disabled=false}
}
function giftDialog(){
 openPanel(t('Canjear código regalo','Redeem gift code'),'<form id="giftRedeem" class="gift-form"><p>'+t('Introduce el código y el correo electrónico del adulto al que va destinado. Te enviaremos un enlace personal de activación.','Enter the code and the adult recipient’s email. We will email a personal activation link.')+'</p><label>'+t('Código regalo','Gift code')+'<input name="code" required maxlength="30" autocomplete="off" placeholder="PINTI-…"></label><label>Email<input name="email" type="email" required maxlength="180" autocomplete="email"></label><label class="gift-adult"><input type="checkbox" required> '+t('Soy adulto y confirmo este acceso gratuito.','I am an adult and confirm this free access.')+'</label><button class="cta">'+t('Canjear código','Redeem code')+'</button><p role="status"></p></form>');
 const form=$('#giftRedeem');
 form.onsubmit=async e=>{e.preventDefault();const button=form.querySelector('button'),status=form.querySelector('[role=status]');button.disabled=true;
 try{await request({action:'gift-redeem',email:form.elements.email.value,code:form.elements.code.value,adult:true});status.textContent=t('Revisa tu correo para activar el regalo.','Check your email to activate your gift.')}
 catch{status.textContent=t('No se pudo canjear. Comprueba el código y el correo asignado.','Could not redeem. Check the code and assigned email.')}
 finally{button.disabled=false}
 };
}
