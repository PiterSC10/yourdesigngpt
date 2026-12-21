const masterDone=new Set((()=>{try{const v=JSON.parse(localStorage.getItem('pc2-master-done')||'[]');return Array.isArray(v)?v.filter(i=>Number.isInteger(i)&&i>=500&&i<520):[]}catch{return []}})());
function masterProgress(){
 const valid=[...masterDone].filter(i=>Number.isInteger(i)&&i>=500&&i<520);
 const count=valid.length;
 $('#masterCount').textContent=count+'/20';
 $('#masterProgress').value=count;
 $('#masterMilestone').textContent=count===20?t('🏆 ¡Diploma Master Artist conseguido!','🏆 Master Artist diploma earned!'):t('Obras que te faltan para el diploma: ','Works left for your diploma: ')+(20-count);
 $('#masterDiploma').hidden=!pcArtistReady();
 $('#masterDiploma').textContent=t('Mi diploma Master Artist','My Master Artist diploma');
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
   card.append(preview);card.onclick=()=>families('premium');
  }
  const label=document.createElement('span');label.textContent=(tier!==2?'🔒 ':'')+names[id];card.append(label);list.append(card);artworkBadge(card,id);
 });
 $('#masterProgressWrap').hidden=tier!==2;
 $('#masterToggle').hidden=tier===2;
 $('#masterToggle').onclick=()=>families('premium');
 masterProgress();
 $('#masterDiploma').onclick=()=>pcAwardEditor('artist');
}

// Count only the enclosed colouring regions, never the white sheet exterior.
// Label the outside once on the original sheet, before any paint or frame.
function pcInterior(base,size){
 const n=size*size,mask=new Uint8Array(n),q=new Int32Array(n);
 for(let i=0;i<n;i++)mask[i]=base.data[i*4]>149?1:0;
 let end=0;
 function add(i){if(mask[i]===1){mask[i]=2;q[end++]=i}}
 for(let x=0;x<size;x++){add(x);add(n-size+x);add(x*size);add(x*size+size-1)}
 for(let j=0;j<end;j++){
  const p=q[j];if(p%size)add(p-1);if(p%size<size-1)add(p+1);
  if(p>=size)add(p-size);if(p<n-size)add(p+size)
 }
 let area=0;
 for(let i=0;i<n;i++){
  if(mask[i]===1&&base.data[i*4]>230)area++;else mask[i]=0
 }
 return {mask,area}
}
function masterCoverage(base,current,size,inside=pcInterior(base,size)){
 const {mask,area}=inside,a=current.data,b=base.data;
 let colour=0;
 for(let i=0;i<mask.length;i++)if(mask[i]){
  const k=i*4;
  if(b[k]-a[k]>=8||b[k+1]-a[k+1]>=8||b[k+2]-a[k+2]>=8)colour++
 }
 return {percent:area?Math.floor(colour*100/area):0,qualified:area>0&&colour*5>=area*3}
}
function masterStudio(c,i,base){
 const challenge=awardDrawing(i);
 const done=!challenge?casualDone:i>=520?mandalaDone:i>=500?masterDone:categoryDone;
 const key=!challenge?"casual":i>=520?"mandala":i>=500?"master":"category";
 const box=document.createElement('div'),status=document.createElement('span'),meter=document.createElement('progress');
 box.className='pcFinish';status.setAttribute('role','status');
 meter.max=100;meter.value=0;meter.ariaLabel=t('Interior coloreado','Coloured interior');
 const button=document.createElement('button');button.className='cta';button.disabled=true;
 button.textContent=t('Terminar obra','Finish artwork');box.append(status,meter,button);
 $('.pc-active').after(box);
 function finished(){
  meter.remove();button.disabled=true;button.textContent=t('✓ Obra completada','✓ Artwork completed');
  status.textContent=t('¡Reto conseguido! Puedes volver a pintar.','Challenge complete! You can paint again.')
 }
 if(done.has(i)){finished();return}
 let inside,timer;
 function check(){
  clearTimeout(timer);
  if(!box.isConnected||!modal.open||done.has(i))return false;
  inside??=pcInterior(base,c.width);
  const result=masterCoverage(base,c.getContext('2d').getImageData(0,0,c.width,c.height),c.width,inside);
  meter.value=result.percent;button.disabled=!result.qualified;
  status.textContent=result.percent+' % · '+(result.qualified?t('¡Ya puedes terminar!','Ready to finish!'):t('Pinta el 60 % del dibujo. El fondo no cuenta.','Colour 60% of the picture. The background does not count.'));
  return result.qualified
 }
 function schedule(){
  clearTimeout(timer);if(done.has(i))return;
  button.disabled=true;timer=setTimeout(check,110)
 }
 button.onclick=()=>{
  if(!check())return;
  try{
   const next=new Set(done);next.add(i);localStorage.setItem('pc2-'+key+'-done',JSON.stringify([...next]));
  }catch{status.textContent=t('No se pudo guardar. Libera espacio y vuelve a intentarlo.','Could not save. Free some space and try again.');return}
  done.add(i);finished();
  try{localStorage.setItem('pc2-work-'+i,c.toDataURL('image/webp',.94))}catch{}
  if(!challenge){
   museumIds.add(i);refreshArtworkBadges(i);updatePersonal();pcParty();
   ping(art.get(i)?.lesson===3?t('¡Sello conseguido!','Stamp collected!'):t('¡Obra terminada!','Artwork complete!'));return
  }
  celebrate(i);updateJourney();
  if(i>=520)advancedProgress();else if(i>=500)masterProgress();else{
   if(!$('#categoryAwards').hidden)categoryAwardsInit();else $('#categoryAwardList').replaceChildren();
   categoryProgress(Math.floor(i/15))
  }
 };
 modal.addEventListener('close',()=>clearTimeout(timer),{once:true});
 schedule();return schedule
}
async function masterDiploma(button,name,count,award=null){
 if(tier!==2)return;
 if(!award)return;
 const n=award.category,grand=award.file==='Gran-Maestro',artist=award.file==='Master-Artist',mandala=award.file==='Maestro-del-Color';
 const eligible=()=>grand?count===300&&pcGrandReady():artist?count===20&&pcArtistReady():mandala?count===50&&pcMandalaReady():Number.isInteger(n)&&n>=0&&n<20&&categoryCount(n)===15;
 if(!eligible())return;
 button.disabled=true;
 try{
  await loadPDF();
  if(!grand&&!artist&&!mandala)await ensureArt([n*15]);
  await Promise.all([document.fonts.ready,pcBrandSource.decode()]);
  if(!eligible())return;
  const page=grand||artist||mandala?pcGrand(3508,name,artist,mandala):pcCertificate(n,2970,false,name);
  const certificate=new window.jspdf.jsPDF({unit:'mm',format:'a4',orientation:'landscape',compress:true});
  certificate.addImage(page.toDataURL('image/jpeg',.98),'JPEG',0,0,297,210);
  certificate.save(grand?'Master-PinguColor.pdf':'PinguColor-'+award.file+'.pdf');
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
 box.innerHTML='<strong>'+t('Diploma de '+groups[n],'Diploma: '+groups[n])+' · '+count+'/15 · '+Math.floor(count*100/15)+' %</strong><progress max="15" value="'+count+'"></progress>';
 const btn=document.createElement('button');btn.className='outline';btn.textContent=t('Abrir diploma','Open award');btn.disabled=count<15;btn.onclick=()=>categoryAward(n);box.append(btn);$('#pages').prepend(box);
}
function categoryAward(n){
 if(categoryCount(n)!==15||tier!==2)return;
 pcAwardEditor(n);
}
function categoryAwardsInit(){
 const el=$('#categoryAwards'),list=$('#categoryAwardList');el.hidden=false;list.replaceChildren();
 awardsV3();
 $('#categoryGrand').onclick=()=>{if(pcGrandReady())pcAwardEditor('grand')};
}
function pcMandalaHint(count){
 return count===50?t('¡Has completado los 50 mandalas mágicos!','You finished all 50 magic mandalas!'):(count>=25?t('🏅 Medalla de mitad de camino · ','🏅 Halfway medal · '):'')+t('Completa 50 mandalas para ganar el diploma Maestro del Color.','Finish 50 mandalas for the Master of Colour diploma.')
}
function advancedProgress(){
 const count=mandalaDone.size;$('#mandalaCount').textContent=count+'/50';$('#mandalaProgress').value=count;
 $('#mandalaMilestone').textContent=pcMandalaHint(count);
 $('#mandalaDiploma').hidden=!pcMandalaReady();
 $('#mandalaDiploma').textContent=t('🏅 Mi diploma Maestro del Color','🏅 My Master of Colour diploma');
 $('#mandalaDiploma').onclick=()=>pcAwardEditor('mandala');
}
function advancedInit(){
 $('#advancedMandalas').hidden=!shop.mandalasAvailable;if(!shop.mandalasAvailable)return;
 const list=$('#mandalaCards');list.replaceChildren();mandalaNames.forEach(([es,eng],j)=>{
 const id=520+j;names[id]=pcVintage(id)?t(...pcOldNames[j]):t(es,eng);
 const b=document.createElement('button');b.className='tile master-card';b.type='button';
 if(tier===2&&allowed(id)){b.append(picture(id,320));b.onclick=()=>studio(id);}
 else{const im=pcMagic(canvas(156),j);im.setAttribute('aria-hidden','true');im.className='master-preview';b.classList.add('locked');b.append(im);b.onclick=()=>families('premium');}
 const label=document.createElement('span');label.textContent=(allowed(id)?'':'🔒 ')+names[id];b.append(label);list.append(b);artworkBadge(b,id);
 });
 $('#mandalaProgressWrap').hidden=tier!==2;$('#mandalaToggle').hidden=tier===2;$('#mandalaToggle').onclick=()=>families('premium');advancedProgress();
}

