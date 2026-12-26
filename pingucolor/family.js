'use strict';
// Preserve all original pc2 keys for the first artist. Each open tab stays bound to its artist.
const pcFamily=(()=>{
 const get=k=>{try{return localStorage.getItem(k)}catch{return null}};
 const ids=()=>{try{const rest=JSON.parse(get('pc-artists')||'[]').filter(x=>/^[a-f0-9]{24}$/.test(x));return rest.length&&get('pc-home-removed')==='1'?rest:['home',...rest]}catch{return ['home']}};
 const current=ids().includes(get('pc-current'))?get('pc-current'):ids()[0];
 const prefix=p=>p==='home'?'':'pc-f-'+p+'-';
 const key=k=>prefix(current)+k;
 const storage={getItem:k=>localStorage.getItem(key(k)),setItem:(k,v)=>localStorage.setItem(key(k),v),removeItem:k=>localStorage.removeItem(key(k))};
 const readAt=(p,k)=>{try{return JSON.parse(get(prefix(p)+'pc2-'+k))}catch{return null}};
 const avatars=['🐧','🐼','🦊','🐸','🦁','🐳'];
 const title=p=>{const a=readAt(p,'artist');return (avatars.includes(a?.face)?a.face:avatars[ids().indexOf(p)%6])+' '+(a?.nick||t('Artista ','Artist ')+(ids().indexOf(p)+1))};
 let db,failed=false;
 const ready=new Promise(resolve=>{
  const timer=setTimeout(()=>resolve(false),4000);
  try{const r=indexedDB.open('pc-artist-drafts',1);
   r.onupgradeneeded=()=>r.result.createObjectStore('pictures');
   r.onsuccess=()=>{clearTimeout(timer);db=r.result;resolve(true)};r.onblocked=r.onerror=()=>resolve(false)
  }catch{resolve(false)}
 });
 async function access(mode,task){
  if(!db&&!(await ready))throw Error('offline');
  return new Promise((ok,no)=>{
   const tx=db.transaction('pictures',mode),r=task(tx.objectStore('pictures'));
   tx.oncomplete=()=>ok(r?.result);tx.onabort=tx.onerror=()=>no(Error('storage'))
  })
 }
 const draftKey=(p,i)=>p+':'+i;
 const draft=i=>access('readonly',a=>a.get(draftKey(current,i))).catch(()=>null);
 let pending=Promise.resolve(),last=readAt(current,'last');
 function attach(canvas,i,box){
  const label=document.createElement('small');label.className='pcAuto';box.after(label);
  let dirty=false,timer,seq=0;
  function flush(){
   if(!dirty)return;dirty=false;clearTimeout(timer);const version=++seq,at=Date.now();
   try{
    const src=canvas.toDataURL('image/webp',.94);
    if(!/^data:image\/(webp|png);base64,/.test(src))throw Error();
    pending=pending.then(()=>access('readwrite',a=>a.put({i,at,src},draftKey(current,i)))).then(()=>{
     failed=false;last=i;try{storage.setItem('pc2-last',String(i))}catch{}
     if(version===seq&&!dirty)label.textContent=t('✓ Borrador guardado en este dispositivo','✓ Draft saved on this device');
     refresh()
    }).catch(warn)
   }catch{warn()}
  }
  function warn(){failed=true;label.textContent=t('No se guardó el borrador. Descarga el PNG.','Draft not saved. Download the PNG.')}
  function change(){dirty=true;label.textContent=t('Guardando…','Saving…');clearTimeout(timer);timer=setTimeout(flush,650)}
  const hide=()=>{if(document.hidden)flush()};
  document.addEventListener('visibilitychange',hide);window.addEventListener('pagehide',flush);
  modal.addEventListener('close',()=>{flush();document.removeEventListener('visibilitychange',hide);window.removeEventListener('pagehide',flush)},{once:true});
  return change
 }
 const valid=i=>Number.isInteger(i)&&i>=0&&i<1576;
 const props=['artist','saved','hide-work','hide-check','category-done','mandala-done','master-done','casual-done','last'];
 const picture=v=>typeof v==='string'&&/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/.test(v);
 function clean(k,v){
  if(k==='last')return valid(v)?v:null;
  if(k==='artist')return {face:avatars.includes(v?.face)?v.face:avatars[0],nick:typeof v?.nick==='string'?v.nick.replace(/[<>&"']/g,'').slice(0,18):''};
  if(props.includes(k))return [...new Set(Array.isArray(v)?v.filter(valid):[])];
  const m=/^(work|mandala-style|practice)-(\d{1,4})$/.exec(k);
  if(!m||!valid(+m[2]))return null;
  return (m[1]==='work'?picture(v):['original','cards','petals','vip'].includes(v))?v:null
 }
 async function pack(){
  await pending;
  if(failed)throw Error('draft');
  const data={},pre=key('pc2-');
  for(let n=0;n<localStorage.length;n++){
   const k=localStorage.key(n);if(!k?.startsWith(pre))continue;
   const field=k.slice(pre.length),v=clean(field,props.includes(field)?readAt(current,field):get(k));if(v!==null)data[field]=v
  }
  const drafts=await access('readonly',a=>a.getAll(IDBKeyRange.bound(current+':',current+':\uffff')));
  return JSON.stringify({format:'PinguColor-1',at:Date.now(),data,drafts})
 }
 function switchTo(p){
  localStorage.setItem('pc-current',p);
  const u=new URL(location.href);u.searchParams.delete('category');u.hash='world';history.replaceState({pcSwitch:true},'',u.href);location.reload()
 }
 async function create(raw){
  await pending;const id=Array.from(crypto.getRandomValues(new Uint8Array(12)),v=>v.toString(16).padStart(2,'0')).join('');
  const keys=[],copy=raw?JSON.parse(raw):{format:'PinguColor-1',data:{artist:{face:avatars[ids().length],nick:''}},drafts:[]};
  if(copy.format!=='PinguColor-1'||!Array.isArray(copy.drafts)||copy.drafts.length>1576||!copy.data)throw Error('invalid');
  if(!raw&&ids().length>=4)throw Error('slots');
  try{
   for(const [k,v] of Object.entries(copy.data)){
    const value=clean(k,v);if(value===null)continue;
    const dest=prefix(id)+'pc2-'+k;
    localStorage.setItem(dest,props.includes(k)?JSON.stringify(value):value);keys.push(dest)
   }
   if(copy.drafts.length){
    if(copy.drafts.some(d=>!valid(d.i)||!picture(d.src)))throw Error('invalid');
    await access('readwrite',a=>{for(const d of copy.drafts)a.put({i:d.i,src:d.src,at:Number(d.at)||0},draftKey(id,d.i))})
   }
   localStorage.setItem('pc-artists',JSON.stringify([...ids().filter(p=>p!=='home'),id]))
  }catch(e){for(const k of keys)localStorage.removeItem(k);throw e}
  switchTo(id)
 }

 function refresh(){
  const root=document.getElementById('pcResume');if(!root)return;
  root.replaceChildren();
  if(!valid(last)||!allowed(last))return;
  const b=pcButton(root,t('Continuar donde lo dejaste','Continue where you left off'),()=>studio(last),'pcGo');
  const img=document.createElement('img');img.alt='';b.prepend(img);
  const caption=document.createElement('small');caption.textContent=title(current)+' · '+names[last];b.append(caption);
  draft(last).then(d=>{if(d?.src)img.src=d.src;else if(savedArtwork(last))img.src=savedArtwork(last);else b.remove()})
 }
 async function removeProfile(){
  if(!ids().includes(current))return;
  const who=title(current);
  if(!confirm(t('¿Seguro que quieres eliminar el perfil de ','Delete the profile of ')+who+t('? Se borrarán sus dibujos, borradores, favoritos y avances de este navegador. La compra, las copias externas y los demás perfiles se conservan. Esta acción no se puede deshacer.','? This permanently removes their artwork, drafts, favourites and progress from this browser. Purchases, external backups and other profiles stay intact.')))return;
  await pending;
  if(failed||!ids().includes(current))throw Error('offline');
  const pre=prefix(current)+'pc2-',keys=Object.keys(localStorage).filter(k=>k.startsWith(pre));
  await access('readwrite',a=>a.delete(IDBKeyRange.bound(current+':',current+':\uffff')));
  const rest=ids().filter(p=>p!==current);
  for(const k of keys)localStorage.removeItem(k);
  if(current==='home'&&rest.length)localStorage.setItem('pc-home-removed','1');
  if(!rest.length)localStorage.removeItem('pc-home-removed');
  localStorage.setItem('pc-artists',JSON.stringify(rest.filter(p=>p!=='home')));
  switchTo(rest[0]||'home')
 }
 function profileMenu(){
  const d=popPC(t('Mi familia','My family'));
  const box=document.createElement('div');box.className='pcFamilyBox';d.append(box);
  const say=s=>{const p=document.createElement('p');p.textContent=s;box.append(p);return p};
  say(t('Cada artista tiene su propio museo, favoritos y progreso. Elige un perfil o añade otro.','Each artist has a museum, favourites and progress. Choose or add a profile.'));
  const older=document.createElement('details'),heading=document.createElement('summary');heading.textContent=t('Más copias importadas','More imported copies');older.append(heading);
  for(const [j,p] of ids().entries()){
   const b=pcButton(j<4||p===current?box:older,title(p)+(current===p?' ✓':'')+' · '+(j+1),()=>switchTo(p),'pcPill');b.disabled=p===current
  }
  if(older.childElementCount>1)box.append(older);
  if(ids().length<4)pcButton(box,t('＋ Crear perfil','＋ New profile'),()=>create().catch(()=>alert(t('No hay espacio disponible.','Storage full.'))),'pcPill');
  say(t('Puedes cambiar el apodo y el avatar en Mi perfil. No uses nombres reales.','Change your nickname and avatar in My profile. Do not use real names.'));
  pcButton(box,t('☁️ Copias y otros dispositivos','☁️ Backups and devices'),()=>{d.close();backups()},'pcPill')
 }
 function backups(){
  const d=popPC(t('Copias en familia','Family backups')),box=document.createElement('div');box.className='pcFamilyBox';d.append(box);
  function say(s){const p=document.createElement('p');p.textContent=s;box.append(p);return p}
  const msg=say(title(current));msg.setAttribute('role','status');
  say(t('Para adultos. La copia incluye las obras, borradores, apodo, favoritos y avances del perfil actual. No incluye la compra. Guarda el archivo en privado.','Adults only. Copies include artwork, drafts, nickname, favourites and progress for this profile, not your purchase. Keep the file private.'));
  const explain=t('En otro dispositivo, recupera tu plan y abre la copia. Se creará un perfil separado sin cambiar los demás.','On another device, restore your plan and open the copy. A separate profile will be created.');
  say(explain);
  const warn=t('Ya tienes cuatro artistas.','You already have four artists.');
  const report=e=>{msg.textContent=e.message==='slots'?warn:e.message==='large'?t('Usa el archivo para copias de más de 3 MB.','Use a file for copies over 3 MB.'):e.message==='full'?t('Hay 8 copias. Descarga o elimina una anterior.','8 copies stored. Download or remove an old one.'):t('No se pudo completar. Comprueba el espacio, el archivo y la conexión.','Could not finish. Check storage, file and connection.');msg.scrollIntoView({block:'nearest'})};
  function button(label,fn,root=box){
   return pcButton(root,label,async e=>{const b=e.currentTarget;b.disabled=true;try{await fn()}catch(err){report(err)}finally{b.disabled=false}},'pcPill')
  }
  button(t('↓ Guardar archivo','↓ Save file'),async()=>{
   const a=document.createElement('a');a.download='PinguColor-'+new Date().toISOString().slice(0,10)+'.pingucolor';
   a.href=URL.createObjectURL(new Blob([await pack()],{type:'application/octet-stream'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
   msg.textContent=t('Guarda el archivo en Archivos, iCloud Drive o tu carpeta privada.','Save in Files, iCloud Drive or your private folder.')
  });
  const input=document.createElement('input');input.type='file';input.hidden=true;box.append(input);
  const restore=async data=>{if(confirm(explain))await create(data)};
  input.onchange=async()=>{try{const file=input.files[0];if(file){if(file.size>128000000)throw Error();await restore(await file.text())}}catch(e){report(e)}input.value=''};
  button(t('↑ Abrir archivo','↑ Open file'),()=>input.click());
  if(!shop.familyReady){
   say(t('La nube requiere confirmar el email del adulto de Plus o Premium. Las copias en archivo funcionan en todos los planes.','Cloud requires verification of a Plus or Premium adult email. File backups work on every plan.'));
   if(shop.recovery)button(t('Confirmar correo','Verify email'),()=>{d.close();families('recover')});return
  }
  say(t('☁️ Nube familiar · Hasta 8 copias de 3 MB por cuenta. Solo se suben al pulsar Guardar en la nube y confirmar. Los dispositivos con ese correo verificado pueden abrirlas.','☁️ Family cloud · 8 copies of 3 MB per account. Only uploaded on confirmation. Devices verified with this email can open them.'));
  const cloud=async(op,extra={})=>{
   const r=await fetch('/api/pingu',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'family-v1',adult:true,op,...extra})});
   const data=await r.json();if(!r.ok)throw Error(data.error);return data
  };
  const list=document.createElement('div');
  async function show(){
   const {items}=await cloud('list');list.replaceChildren();
   if(!items.length)list.textContent=t('Todavía no hay copias.','No backups yet.');
   for(const {id,bytes} of items){
    const row=document.createElement('div');list.append(row);
    row.textContent=new Date(+id.split('-')[0]).toLocaleString(en?'en-GB':'es-ES')+' · '+Math.ceil(bytes/1024)+' KB ';
    button(t('Abrir','Open'),async()=>restore((await cloud('load',{id})).data),row);
    button(t('Eliminar','Delete'),async()=>{if(confirm(t('¿Eliminar esta copia de la nube para siempre?','Permanently remove this cloud copy?'))){await cloud('delete',{id});await show()}},row)
   }
  }
  button(t('☁️ Guardar en la nube','☁️ Save to cloud'),async()=>{
   if(!confirm(t('Soy adulto y quiero guardar este perfil en mi nube familiar. No contiene datos personales de menores.','I am an adult. Save this profile to my family cloud. It contains no personal data of children.')))return;
   const data=await pack();if(new Blob([data]).size>3100000)throw Error('large');
   await cloud('save',{data});msg.textContent=t('✓ Copia guardada','✓ Backup saved');await show()
  });
  button(t('Mis copias en la nube','My cloud backups'),show);box.append(list)
 }
 function init(){
  if(!valid(last)){
   const existing=available().filter(i=>get(key('pc2-work-'+i)));
   if(existing.length===1)last=existing[0]
  }
  if(!valid(last))access('readonly',a=>a.getAll(IDBKeyRange.bound(current+':',current+':\uffff'))).then(pics=>{if(!valid(last)&&pics.length){last=pics.sort((a,b)=>b.at-a.at).find(d=>allowed(d.i))?.i;refresh()}}).catch(()=>{});
  const section=document.createElement('div');section.className='pcFamilyBar';
  document.querySelector('#world .pc-personal').before(section);
  pcButton(section,'👥 '+t('Mi familia','My family')+' · '+title(current),profileMenu,'pcPill').classList.add('pcFamilyName');
  pcButton(section,t('☁️ Copias y dispositivos','☁️ Backups and devices'),backups,'pcPill');
  const root=document.createElement('div');root.id='pcResume';document.getElementById('free').before(root);refresh()
 }
 return {removeProfile,profileMenu,backups,storage,init,attach,draft,wait:()=>pending}
})();
