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
  const label=document.createElement('span');label.textContent=(tier!==2?'🔒 ':'')+names[id];card.append(label);list.append(card);artworkBadge(card,id);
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
function masterCoverage(base,current,size,minRegions=8){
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
 return {percent:area?Math.round(colour/area*100):0,regions,complete,qualified:regions>=minRegions&&colour/area>=.60&&complete/regions>=.55};
}
function masterStudio(c,i,base,render){
 if(tier!==2||(i>=300&&i<500))return;
 const done=i>=520?mandalaDone:i>=500?masterDone:categoryDone;
 const key=i>=520?"mandala":i>=500?"master":"category";
 const status=document.createElement('p');status.className='master-status';status.setAttribute('role','status');
 const button=document.createElement('button');button.className='cta';button.textContent=done.has(i)?t('✓ Obra completada','✓ Artwork completed'):t('Terminar obra','Finish artwork');
 $('.controls').append(status,button);
 status.textContent=t('Colorea al menos el 60 % del interior y más de la mitad de las zonas para completar el reto.','Colour at least 60% of the interior and more than half of the regions to complete the challenge.');
 button.onclick=()=>{
  const result=masterCoverage(base,c.getContext('2d').getImageData(0,0,c.width,c.height),c.width,i<300?1:8);
  if(!result.qualified){status.textContent=t('¡Sigue coloreando! Progreso: ','Keep colouring! Progress: ')+result.percent+'% · '+result.complete+'/'+result.regions+' '+t('zonas','regions');return}
  try{
   const next=new Set(done);next.add(i);localStorage.setItem('pc2-'+key+'-done',JSON.stringify([...next]));done.add(i);refreshArtworkBadges(i);updateJourney();
   // Progress is independent of saved artwork, so hundreds of completions do not exhaust storage.
   if(i>=520)advancedProgress();else if(i>=500)masterProgress();else{if(!$('#categoryAwards').hidden)categoryAwardsInit();else $('#categoryAwardList').replaceChildren();categoryProgress(Math.floor(i/15));}
   status.textContent=t('¡Obra completada! Progreso guardado en este dispositivo.','Artwork completed! Progress saved on this device.');button.textContent='✓ '+t('Completada','Completed');
  }catch{status.textContent=t('No se pudo guardar. Libera espacio y vuelve a intentarlo.','Could not save. Free some space and try again.')}
 };
}
async function masterDiploma(button,name,count,award=null){
 if(tier!==2||count<15&&!award)return;
 button.disabled=true;
 try{
  await loadPDF();
  const doc=new window.jspdf.jsPDF({unit:'mm',format:'a4',orientation:'landscape',compress:true});
  const w=297,h=210,center=(text,y,size,face='bold')=>{doc.setFont('helvetica',face);doc.setFontSize(size);doc.setFontSize(Math.min(size,size*249/Math.max(1,doc.getTextWidth(text))));doc.text(text,w/2,y,{align:'center'})};
  doc.setDrawColor(53,34,88);doc.setLineWidth(1.1);doc.roundedRect(9,9,279,192,6,6);doc.setLineWidth(.38);doc.roundedRect(13,13,271,184,4,4);
  // Four ornamental corners, wreaths, medal and linework remain colourable.
  const star=(x,y,r)=>{const a=[];for(let i=0;i<10;i++){let q=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.46:r;a.push([x+rr*Math.cos(q),y+rr*Math.sin(q)])}doc.lines(a.slice(1).map((p,i)=>[p[0]-a[i][0],p[1]-a[i][1]]),a[0][0],a[0][1],[1,1],'S',true)};
  for(const [x,y] of [[22,22],[275,22],[22,188],[275,188]]){star(x,y,5);doc.circle(x,y,8)}
  if(award?.category!=null){
   doc.setFillColor(65,32,122);doc.roundedRect(92,14,113,18,8,8,'F');
   doc.setFillColor(255,218,101);doc.roundedRect(126,11,45,9,4,4,'F');
   doc.setTextColor(56,28,90);center('PREMIUM',17.2,11);
   doc.setTextColor(255,255,255);center('PINGUCOLOR',27.5,15);
   const colors=[[248,108,159],[255,182,64],[75,204,182],[124,130,243]];
   for(let j=0;j<4;j++){doc.setFillColor(...colors[(j+award.category)%4]);doc.roundedRect(40+54.5*j,5,53,2,1,1,'F')}
  }else{doc.setTextColor(72,34,132);center('PINGUCOLOR',29,15)}
  doc.setTextColor(72,34,132);center(award?.title||(count===20?'MASTER ARTIST':t('DIPLOMA DE ARTISTA','ARTIST DIPLOMA')),45,29);
  doc.setTextColor(59,47,80);center(t('Se otorga este diploma a','This diploma is awarded to'),58,13,'normal');
  name ||= t('Pequeño artista','Little artist');doc.setTextColor(37,25,61);center(name.slice(0,48),77,31);
  doc.setDrawColor(124,83,168);doc.line(70,81,227,81);
  doc.setTextColor(63,49,86);center(award?.reason||t('Por completar '+count+' obras de la colección Master Artist','For completing '+count+' artworks in the Master Artist collection'),93,13,'normal');
  await ensureArt([award?.image??500]);const p=picture(award?.image??500,1000);doc.addImage(p.toDataURL('image/png'),'PNG',118,101,61,61);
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
  doc.save('PinguColor-'+(award?.file||(count===20?'Master-Artist':'Diploma'))+'.pdf');
 }catch{alert(t('No se pudo crear el diploma.','Could not create the diploma.'))}
 finally{button.disabled=false}
}
function giftDialog(invite=''){
 if(typeof invite!=='string')invite='';
 if(!invite&&location.hash.startsWith('#gift='))invite=location.hash.slice(6);

 openPanel(t('Canjear código regalo','Redeem gift code'),'<form id="giftRedeem" class="gift-form"><p>'+t('Introduce el código y el correo electrónico del adulto al que va destinado. Te enviaremos un enlace personal de activación.','Enter the code and the adult recipient’s email. We will email a personal activation link.')+'</p><label>'+t('Código regalo','Gift code')+'<input name="code" required maxlength="30" autocomplete="off" placeholder="Código / Code"></label><label>Email<input name="email" type="email" required maxlength="180" autocomplete="email"></label><label class="gift-adult"><input type="checkbox" required> '+t('Soy adulto y confirmo este acceso gratuito.','I am an adult and confirm this free access.')+'</label><button class="cta">'+t('Canjear código','Redeem code')+'</button><p role="status"></p></form>');
 const form=$('#giftRedeem');
 form.onsubmit=async e=>{e.preventDefault();const button=form.querySelector('button'),status=form.querySelector('[role=status]');button.disabled=true;
 try{await request({action:invite?'gift-invite-claim':'gift-redeem',link:invite,email:form.elements.email.value,code:form.elements.code.value,adult:true});status.textContent=t('Revisa tu correo para activar el regalo.','Check your email to activate your gift.')}
 catch{status.textContent=t('No se pudo canjear. Comprueba el código, el correo asignado y el enlace de invitación.','Could not redeem. Check the code, assigned email and invitation link.')}
 finally{button.disabled=false}
 };
}
const readDone=(key,min,max)=>new Set((()=>{try{const a=JSON.parse(localStorage.getItem('pc2-'+key+'-done')||'[]');return Array.isArray(a)?a.filter(i=>Number.isInteger(i)&&i>=min&&i<max):[]}catch{return []}})());
const categoryDone=readDone('category',0,300),mandalaDone=readDone('mandala',520,570);
const categoryCount=n=>items(n).filter(i=>categoryDone.has(i)).length;
function awardDialog(award,count){
 if(tier!==2)return;
 openPanel(t('Tu diploma PinguColor','Your PinguColor diploma'),'<div class="master-award">'+(award?.category!=null?'<div class="award-heading"><b>✦ PREMIUM ✦</b>'+award.title+'</div>':'')+'<p>'+t('Escribe tu nombre para descargar el diploma.','Enter your name to download the diploma.')+'</p><input id="masterName" maxlength="48" placeholder="'+t('Nombre del artista','Artist name')+'" aria-label="'+t('Nombre del artista','Artist name')+'"><button id="masterDownload" class="cta">'+t('Descargar diploma A4','Download A4 diploma')+'</button></div>');
 $('#masterDownload').onclick=e=>masterDiploma(e.target,$('#masterName').value.trim(),count,award);
}
function categoryProgress(n){
 if(tier!==2||n>=20||$('#gallery').hidden||$('#gallery h2').textContent!==groups[n])return;
 $('#categoryProgress')?.remove();
 const box=document.createElement('div');box.id='categoryProgress';box.className='category-progress';const count=categoryCount(n);
 box.innerHTML='<strong>'+t('Diploma de '+groups[n],'Diploma: '+groups[n])+' · '+count+'/15</strong><progress max="15" value="'+count+'"></progress>';
 const btn=document.createElement('button');btn.className='outline';btn.textContent=t('Descargar diploma','Download diploma');btn.disabled=count<15;btn.onclick=()=>categoryAward(n);box.append(btn);$('#pages').prepend(box);
}
function categoryAward(n){
 if(categoryCount(n)!==15||tier!==2)return;
 awardDialog({title:t('DIPLOMA · ','DIPLOMA · ')+groups[n].toUpperCase(),reason:t('Por completar las 15 fichas de '+groups[n],'For completing all 15 '+groups[n]+' sheets'),category:n,image:n*15,file:'Categoria-'+n},15);
}
function categoryAwardsInit(){
 const el=$('#categoryAwards'),list=$('#categoryAwardList');el.hidden=false;list.replaceChildren();
 awardsV3();
 $('#categoryGrand').onclick=()=>{if(tier!==2||Array.from({length:20},(_,n)=>categoryCount(n)).some(c=>c!==15))return;awardDialog({title:t('GRAN MAESTRO PINGUCOLOR','PINGUCOLOR GRAND MASTER'),reason:t('Por completar 300 dibujos en las 20 categorías principales','For completing 300 drawings across the 20 main categories'),image:500,file:'Gran-Maestro'},300)};
}
function advancedProgress(){
 const count=mandalaDone.size;$('#mandalaCount').textContent=count+'/50';$('#mandalaProgress').value=count;
 $('#mandalaDiploma').hidden=tier!==2||count<25;
 $('#mandalaDiploma').textContent=count===50?t('Certificado maestro de mandalas','Mandala master certificate'):t('Certificado de 25 mandalas','25 mandalas certificate');
 $('#mandalaDiploma').onclick=()=>{if(tier!==2||mandalaDone.size<25)return;const done=mandalaDone.size;awardDialog({title:done===50?t('MAESTRO DE MANDALAS','MANDALA MASTER'):t('ARTISTA DE MANDALAS','MANDALA ARTIST'),reason:t('Por completar '+done+' mandalas avanzados','For completing '+done+' advanced mandalas'),image:520,file:'Mandalas-'+done},done)};
}
function advancedInit(){
 $('#advancedMandalas').hidden=!shop.mandalasAvailable;if(!shop.mandalasAvailable)return;
 const list=$('#mandalaCards');list.replaceChildren();mandalaNames.forEach(([es,eng],j)=>{
 const id=520+j;names[id]=t(es,eng);
 const b=document.createElement('button');b.className='tile master-card';b.type='button';
 if(tier===2&&allowed(id)){b.append(picture(id,320));b.onclick=()=>studio(id);}
 else{const im=new Image();im.src=mandalaPreviews[j];im.alt='';im.className='master-preview';b.classList.add('locked');b.append(im);b.onclick=()=>families();}
 const label=document.createElement('span');label.textContent=(allowed(id)?'':'🔒 ')+names[id];b.append(label);list.append(b);artworkBadge(b,id);
 });
 $('#mandalaProgressWrap').hidden=tier!==2;$('#mandalaToggle').hidden=tier===2;$('#mandalaToggle').onclick=()=>families();advancedProgress();
}

