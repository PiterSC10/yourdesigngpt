(()=>{
const en=new URLSearchParams(location.search).get('lang')==='en',T=(a,b)=>en?b:a;
const backgrounds=[T("Metro americano","American subway"),T("Cercanías","Commuter rail"),T("Metro español","Spanish metro"),T("AVE","AVE"),T("OUIGO","OUIGO"),T("Bus urbano","City bus"),T("Ladrillo","Brick"),T("Cemento","Concrete"),T("Persiana","Shutter"),T("Metro británico","British underground"),T("Autobús británico","British bus"),T("Autocar","Coach"),T("Avión naranja · easyJet","Orange jet · easyJet"),T("Avión azul · Ryanair","Blue jet · Ryanair"),T("Yate","Yacht"),T("Limpieza americana","American sanitation truck"),T("Servicio de limpieza","Sanitation truck"),T("Policía Local","Local police"),T("Calle japonesa","Japanese street"),T("Muro urbano","Urban wall"),T("Puerto marítimo","Seaport"),T("Tranvía portugués","Portuguese tram"),T("Cabina telefónica","Phone box"),T("Paseo marítimo","Beach promenade"),T("Metro francés","French metro"),T("Camión de refrescos","Soft drink truck"),T("Muro histórico","Historic wall"),T("Chiringuito","Beach bar"),T("Playa mediterránea","Mediterranean beach"),T("Taxi americano","American taxi"),T("Puente urbano","Urban bridge"),T("Furgón de policía","Police van"),T("Taxi británico","British taxi"),T("Furgón blindado","Armored van"),T("Camión de helados","Ice cream truck"),T("Furgón policial","Police transport van"),T("Furgoneta hippie","Retro camper van"),T("Camión japonés","Japanese cargo truck"),T("Autobús escolar","School bus"),T("Furgón francés","French police van"),T("Camión de bomberos","Fire truck"),T("Motocarro italiano","Italian three-wheel truck"),T("Food truck","Food truck"),T("Tráiler de mercancías","Semi-trailer"),T("Ambulancia","Ambulance"),T("Contenedores marítimos","Shipping containers"),T("Nave industrial","Industrial warehouse"),T("Garaje vintage","Vintage garage"),T("Cancha urbana","Street basketball court"),T("Túnel neón","Neon tunnel"),T("Skatepark","Skatepark"),T("Salón recreativo retro","Retro arcade"),T("Azotea al atardecer","Sunset rooftop"),T("Estudio mural","Mural studio")];
 const flags='US ES ES ES ES ES ES ES ES GB GB ES GB IE ES US ES ES JP ES ES PT GB US FR US DE ES ES US US US GB US US ES DE JP US FR US IT US ES ES ES XX XX XX XX XX XX XX XX'.split(' ');
 const countries={ES:T('España','Spain'),US:T('Estados Unidos','United States'),GB:T('Reino Unido','United Kingdom'),DE:T('Alemania','Germany'),FR:T('Francia','France'),IE:T('Irlanda','Ireland'),JP:T('Japón','Japan'),PT:T('Portugal','Portugal'),IT:T('Italia','Italy'),XX:T('Escenarios urbanos','Urban scenes')};
 const sceneOrder=Object.keys(countries).flatMap(code=>backgrounds.map((_,n)=>n).filter(n=>flags[n]===code));sceneOrder.unshift(...sceneOrder.splice(sceneOrder.indexOf(28),1));
 // Stable IDs: preserve the entire catalogue and all saved art.
 const FREE_SCENES=new Set([6,29,31]),FREE_TRAIN=9,FREE_LOOKS=new Set([2,3]),FREE_DREAMS=new Set([9]);
 const premiumAccess=()=>{try{return typeof tier!=='undefined'&&tier===2}catch{return false}};
 const sceneAllowed=n=>premiumAccess()||FREE_SCENES.has(n)||n===FREE_TRAIN;
 const initialSceneKey='pc2-street-last-start-scene';
 let lastInitialScene=-1;
 try{const saved=localStorage.getItem(initialSceneKey);if(saved!==null&&sceneOrder.includes(Number(saved)))lastInitialScene=Number(saved)}catch{}
 function randomInitialScene(){
  const candidates=sceneOrder.filter(n=>n!==lastInitialScene&&![3,1,2,4,0,9,24].includes(n)&&(premiumAccess()||FREE_SCENES.has(n)));
  const next=candidates[Math.floor(Math.random()*candidates.length)];
  lastInitialScene=next;try{localStorage.setItem(initialSceneKey,String(next))}catch{}
  return next
 }
 function miniFlag(code){
  const paths={
   XX:'<path fill="#172b3b" d="M0 0h60v40H0z"/><path fill="#a3ecea" d="M8 32V16h10v16h4V8h16v24h4V19h10v13z"/>',
   ES:'<path fill="#c60b1e" d="M0 0h60v40H0z"/><path fill="#ffc400" d="M0 10h60v20H0z"/><path fill="#b01b27" stroke="white" d="M15 16h8v6q-4 6-8 0z"/><path stroke="#b01b27" stroke-width="2" d="M15 14h8M12 17v7m14-7v7"/>',
   US:'<path stroke="#b22234" stroke-width="3.08" d="M0 1.54h60M0 7.69h60M0 13.85h60M0 20h60M0 26.15h60M0 32.31h60M0 38.46h60"/><path fill="#3c3b6e" d="M0 0h25v21.54H0z"/><path stroke="white" stroke-width="2" stroke-dasharray="2 2" d="M2 3h22M4 7h18M2 11h22M4 15h18M2 19h22"/>',
   GB:'<path fill="#012169" d="M0 0h60v40H0z"/><path stroke="white" stroke-width="9" d="M0 0l60 40M0 40L60 0"/><path stroke="#c8102e" stroke-width="4" d="M0 0l60 40M0 40L60 0"/><path stroke="white" stroke-width="14" d="M30 0v40M0 20h60"/><path stroke="#c8102e" stroke-width="8" d="M30 0v40M0 20h60"/>',
   DE:'<path fill="#000" d="M0 0h60v40H0z"/><path fill="#d00" d="M0 13h60v27H0z"/><path fill="#ffce00" d="M0 27h60v13H0z"/>',
   IT:'<path fill="#009246" d="M0 0h20v40H0z"/><path fill="#ce2b37" d="M40 0h20v40H40z"/>',
   FR:'<path fill="#002395" d="M0 0h20v40H0z"/><path fill="#ed2939" d="M40 0h20v40H40z"/>',
   IE:'<path fill="#169b62" d="M0 0h20v40H0z"/><path fill="#ff883e" d="M40 0h20v40H40z"/>',
   JP:'<circle cx="30" cy="20" r="12" fill="#bc002d"/>',
   PT:'<path fill="#f00" d="M0 0h60v40H0z"/><path fill="#006600" d="M0 0h24v40H0z"/><circle cx="24" cy="20" r="10" fill="none" stroke="#ffdc00" stroke-width="3"/><path fill="white" stroke="#d00" stroke-width="2" d="M18 14h12v8q-6 10-12 0z"/>'
  };
  return '<svg class="pcFlag" aria-hidden="true" viewBox="0 0 60 40"><rect width="60" height="40" fill="white"/>'+paths[code]+'</svg>'
 }
const streetURL=n=>n===9?'/london.webp':'/street'+n+'.webp';
 function tinMarkup(j){return `<span class="pcTin"><svg aria-hidden="true" viewBox="0 0 100 224" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns="http://www.w3.org/2000/svg">
<defs>
<linearGradient id="shell${j}"><stop stop-color="#000" stop-opacity=".58"/><stop offset=".09" stop-color="#000" stop-opacity=".19"/><stop offset=".19" stop-color="white" stop-opacity=".27"/><stop offset=".26" stop-color="white" stop-opacity=".55"/><stop offset=".34" stop-color="white" stop-opacity=".13"/><stop offset=".57" stop-color="white" stop-opacity="0"/><stop offset=".87" stop-color="#09051a" stop-opacity=".48"/><stop offset=".97" stop-color="#05051a" stop-opacity=".63"/><stop offset="1" stop-color="white" stop-opacity=".24"/></linearGradient>
<linearGradient id="rim${j}"><stop stop-color="#242436"/><stop offset=".16" stop-color="#e0e4eb"/><stop offset=".23" stop-color="white"/><stop offset=".46" stop-color="#888aa0"/><stop offset=".61" stop-color="#f8ffff"/><stop offset=".85" stop-color="#4f5064"/><stop offset="1" stop-color="#ccd5df"/></linearGradient>
<radialGradient id="cap${j}" cx=".28" cy=".2" r=".75"><stop stop-color="white" stop-opacity=".85"/><stop offset=".48" stop-color="white" stop-opacity=".04"/><stop offset="1" stop-color="#050314" stop-opacity=".45"/></radialGradient>
<clipPath id="logo${j}"><circle cx="50" cy="134" r="31"/></clipPath>
<path id="dome${j}" d="M8 54Q9 35 33 27H67Q91 35 92 54Q50 64 8 54"/>
<path id="body${j}" d="M7 55Q50 63 93 55V204Q90 214 50 214T7 204Z"/>
</defs>
<ellipse cx="50" cy="214" rx="44" ry="7" fill="#060314" opacity=".58"/>
<use xlink:href="#dome${j}" fill="currentColor"/><use xlink:href="#dome${j}" fill="url(#cap${j})"/>
<path d="M15 47Q21 35 36 33" stroke="white" stroke-width="4" opacity=".6" fill="none" stroke-linecap="round"/>
<g fill="url(#rim${j})" stroke="#141025" stroke-width="1"><rect x="29" y="21" width="42" height="10" rx="5"/><rect x="12" y="199" width="76" height="17" rx="6"/></g>
<rect x="35" y="4" width="30" height="21" rx="4" fill="currentColor"/><rect x="35" y="4" width="30" height="21" rx="4" fill="url(#shell${j})"/>
<ellipse cx="50" cy="5" rx="15" ry="3" fill="currentColor" stroke="#fff9"/>
<circle cx="50" cy="15" r="7" fill="#161222" stroke="#eee"/><circle cx="50" cy="15" r="3" fill="#9ea7b0"/><circle cx="50" cy="15" r="1.6"/>
<use xlink:href="#body${j}" fill="currentColor"/><use xlink:href="#body${j}" fill="url(#shell${j})"/>
<path d="M8 54Q50 61 92 54M10 204Q50 214 90 204" fill="none" stroke="url(#rim${j})" stroke-width="6" stroke-linecap="round"/>
<g text-anchor="middle" fill="white" font-family="Arial,sans-serif" font-weight="900" paint-order="stroke fill" stroke="#140f2d" stroke-linejoin="round">
<text x="50" y="94" font-size="35" stroke-width="6" transform="rotate(-7 50 85)">PC</text><text stroke="none" x="50" y="94" font-size="35" stroke-width="6" transform="rotate(-7 50 85)">PC</text>
<circle cx="50" cy="134" r="33" stroke-width="5"/>
<text x="50" y="183" font-size="12" stroke-width="3">PinguColor</text><text stroke="none" x="50" y="183" font-size="12" stroke-width="3">PinguColor</text>
<text x="50" y="198" font-size="9" stroke-width="2" letter-spacing="1">400 ML</text><text stroke="none" x="50" y="198" font-size="9" stroke-width="2" letter-spacing="1">400 ML</text></g>
<path d="M15 63V198" stroke="white" stroke-width="2" opacity=".37"/>
</svg><img alt="" src="/pinti.png"></span>`}
const street=document.getElementById('pcStreet');
street.querySelector('.dreamStart').onclick=async e=>{const b=e.currentTarget;if(b.disabled)return;b.disabled=true;try{await window.pcShopReady}catch{}finally{b.disabled=false}if(!document.getElementById('streetLab')){openStudio();window.pcTrack?.('studio-open')}};
function openStudio(work){
 const d=document.createElement('dialog');d.id='streetLab';d.ariaLabel='Graffiti Studio';
 d.innerHTML='<header><strong>Graffiti Studio</strong><div class="line"></div></header><canvas class="scene" width="1440" height="720"></canvas><nav></nav><div class="rack"></div><div class="status" role="status"></div>';
 document.body.append(d);d.showModal();
 const $=q=>d.querySelector(q),scene=$('.scene'),rack=$('.rack'),tip=$('.status'),top=$('header .line'),ctx=scene.getContext('2d');
 function layer(){const a=document.createElement('canvas');a.width=1440;a.height=720;return a}
 const paint=layer(),g=paint.getContext('2d'),bg=layer(),base=bg.getContext('2d'),tag=layer(),tx=tag.getContext('2d');
 let shade=2,family=0,cap=0,width=44,color='#ff4064',surface=-1,tab=0,style=50,word='PINGU',size=.93,center=[720,380],active=null,last,hover,dirty=false,request=0,frame=0;
 const history=[],redo=[];
 const bookKey='pc-studio-artist-v1';
 let urbanDecor={},midInk=null,artist={alias:'',crew:'',tag:''},inks=[],pressure=68,reach=50,density=83,paths=[],stroke=null,front=true;
 try{Object.assign(artist,JSON.parse(pcFamily.storage.getItem(bookKey)||'{}'))}catch{}
 const sessions=new Map();
 function pigmentFor(x,i,standard,a=-100,b=100){
  const v=inks[i];if(!v)return standard;
  if(v.mode==='silver')return silver(x,a,b);
  if(v.mode!=='fade')return v.a;
  const gradient=x.createLinearGradient(0,a,0,b);gradient.addColorStop(0,v.a);gradient.addColorStop(1,v.b);return gradient
 }
 function cloneCanvas(src){const out=layer();out.getContext('2d').drawImage(src,0,0);return out}
 const settings=()=>[word,center,size,style,edition,quick,whole,chrome,fade,shine,depth,mixed,effect,thick,topInk,fill,baseInk,outline,halo,shadowInk,bubbleInk,backdrop,weave,extrude,edgeWidth,sparkle,glare,autograph,lights.slice(),radius,bubbleChoice,bubbleChoiceInk,chosenFX&&new Set(chosenFX),accent,outsideSize,inks.map(v=>v&&{...v}),Object.fromEntries(Object.entries(urbanDecor).map(([k,v])=>[k,{...v}])),midInk];
 function restoreSettings(v){
  [word,center,size,style,edition,quick,whole,chrome,fade,shine,depth,mixed,effect,thick,topInk,fill,baseInk,outline,halo,shadowInk,bubbleInk,backdrop,weave,extrude,edgeWidth,sparkle,glare,autograph,lights,radius,bubbleChoice,bubbleChoiceInk,chosenFX,accent,outsideSize,inks,urbanDecor={},midInk=null]=v;
  lights=lights.slice();inks=inks.map(k=>k&&{...k});if(chosenFX)chosenFX=new Set(chosenFX)
 }
 function commitTag(){
  if(!draft)return;
  const [left,top,w,h]=trim(tag);if(w<=0||h<=0){draft=false;return}
  const image=document.createElement('canvas');image.width=w;image.height=h;image.getContext('2d').drawImage(tag,-left,-top);
  stamps.push({image,left,top,config:settings(),name:word,time:performance.now(),look:quick||collection[edition]?.[0],signature:autograph?artist.tag:'',hidden:false});
  draft=false;tx.clearRect(0,0,1440,720);compose()
 }
 function paintStack(c,letters,sprayLayer){
  c.drawImage(front?letters:sprayLayer,0,0);c.drawImage(front?sprayLayer:letters,0,0);
 }
 function layerTools(){
  const old=rack.querySelector('.pcLayerList'),list=row('pcGroup pcLayerList');if(old?.isConnected)old.replaceWith(list);const head=document.createElement('b');head.textContent=T('Capas · de fondo a frente','Layers · back to front');list.append(head);
  const stack=document.createElement('div');stack.className='line';list.append(stack);
  btn(stack,front?T('Spray delante','Spray on top'):T('Spray detrás','Spray behind'),()=>{begin();front=!front;show(3,true);update()});
  btn(stack,T('Borrar spray','Clear spray'),()=>{begin();paths=[];g.clearRect(0,0,1440,720);update();show(3,true)});
  btn(stack,T('Nueva capa','New layer'),()=>{if(!draft)return;begin();seal();inks=[];show(3,true)});
  stamps.forEach((v,i)=>{
   const bar=document.createElement('div');bar.className='line pcStack';list.append(bar);
   const name=document.createElement('b');name.textContent=v.name;bar.append(name);
   const act=fn=>()=>{begin();fn();compose();show(3,true);update()};
   btn(bar,T('Editar','Edit'),act(()=>{if(draft)seal();stamps.splice(i,1);restoreSettings(v.config);lettering()}));
   btn(bar,v.hidden?T('Mostrar','Show'):T('Ocultar','Hide'),act(()=>stamps[i]={...v,hidden:!v.hidden}));
   btn(bar,'↑',act(()=>{stamps.splice(i,1);stamps.splice(i+1,0,v)})).disabled=i===stamps.length-1;
   btn(bar,'↓',act(()=>{stamps.splice(i,1);stamps.splice(i-1,0,v)})).disabled=!i;
   btn(bar,'×',act(()=>stamps.splice(i,1))).ariaLabel=T('Eliminar capa ','Delete layer ')+v.name
  })
 }
 function inkEditor(root){
  root.replaceChildren();
  const letters=document.createElement('div'),tools=document.createElement('div');letters.className=tools.className='line';root.append(letters,tools);
  function choose(i){
   tools.replaceChildren();radio(letters,i);
   const v={mode:'flat',a:fill,b:baseInk,...inks[i]};
   function redraw(){inks[i]={...v};letters.children[i].style.borderColor=v.a;lettering()}
   for(const k of ['a','b']){
    const q=document.createElement('input');q.type='color';q.ariaLabel=k==='a'?T('Color de letra','Letter colour'):T('Degradado final','End colour');q.value=v[k];q.oninput=()=>{v[k]=q.value;if(k==='b')v.mode='fade';else if(v.mode==='silver')v.mode='flat';redraw()};tools.append(q)
   }
   for(const [k,l] of [['flat',T('Liso','Solid')],['fade',T('Degradado','Gradient')],['silver',T('Plata','Chrome')]])btn(tools,l,()=>{v.mode=k;redraw();choose(i)}).setAttribute('aria-pressed',String(inks[i]?.mode===k));
   btn(tools,T('Restaurar','Reset'),()=>{delete inks[i];inkEditor(root);lettering()})
  }
  Array.from(word.toUpperCase()).forEach((ch,i)=>{const b=btn(letters,ch,()=>choose(i));b.disabled=!ch.trim();if(inks[i])b.style.borderColor=inks[i].a});
  const first=Array.from(word).findIndex(c=>c.trim());if(first>=0)choose(first)
 }
 function newStroke(){
  stroke={cap,width,color,metal,reach,density,pressure,time:performance.now(),points:[]};paths.push(stroke);rememberPoint(...last)
 }
 function rememberPoint(x,y,drip=0){
  if(stroke)stroke.points.push([Math.round(x),Math.round(y),Math.round(performance.now()-stroke.time),drip])
 }
 function profile(parent){
  const box=document.createElement('section');box.className='pcIdentity';
  for(const [key,name] of [['alias','Alias'],['crew','Crew'],['tag',T('Firma','Tag')]]){
   const label=document.createElement('label'),q=document.createElement('input');q.maxLength=16;q.placeholder=key==='tag'?T('Tu palabra','Your word'):name;q.value=artist[key]||'';
   q.oninput=()=>{artist[key]=q.value;try{pcFamily.storage.setItem(bookKey,JSON.stringify(artist))}catch{q.title=T('Solo esta sesión','Session only')}};
   label.append(name,q);box.append(label)
  }
  parent.append(box);return box
 }

 const levels=[[1,'Rookie'],[5,'Tagger'],[15,'Writer'],[30,'Style Master'],[50,'King'],[100,'Urban Legend']];
 const week=Math.floor((Date.now()-345600000)/604800000);
 const goal=[[0,7],[2,8],[9,9],[3,0],[6,6],[24,3],[7,10]][week%7];
 function weekly(parent){
  const [id,n]=goal;
  const b=btn(parent,T('Reto semanal · ','Weekly challenge · ')+backgrounds[id]+' × '+looks[n][en?1:0],()=>{
   if(parent.closest('#pcBag'))parent.closest('#pcBag').close();
   if(!entitled()&&(!sceneAllowed(id)||!FREE_LOOKS.has(n)))return premiumPrompt();
   if(draft){begin();seal()}
   const apply=()=>{inks=[];loadLook(n);const [x,y,w,h]=trains[id]||zones[id];center=[x+w/2,y+h/2];size=.93;show(3);lettering()};
   if(surface===id)apply();else background(id,apply)
  },'pcChallenge');return b
 }
 function diploma(rank,total){
  const card=layer(),c=card.getContext('2d');c.fillStyle='#15132d';c.fillRect(0,0,1440,720);
  c.strokeStyle='#ffdd74';c.lineWidth=5;c.strokeRect(26,26,1388,668);c.strokeStyle='#52f0d7';c.lineWidth=1;c.strokeRect(37,37,1366,646);
  c.textAlign='center';
  function line(text,y,size,col){c.fillStyle=col;c.font='bold '+size+'px F, sans-serif';c.fillText(text,720,y,1250)}
  line('PINGUCOLOR   /   GRAFFITI STUDIO PRO',112,32,'#74fce1');
  line(rank.toUpperCase(),254,100,'#ffde81');
  line(artist.alias.trim()||artist.tag.trim()||'Writer',383,88,'white');
  line(artist.crew,450,35,'#c9b3ff');line(total+T(' obras en Mi mochila',' pieces in My bag'),540,42,'white');
  line(T('Certificado por PinguColor.es','Certified by PinguColor.es')+'   ·   '+new Date().toLocaleDateString(en?'en-GB':'es-ES'),634,28,'#ffde81');
  const mascot=new Image();mascot.onload=()=>{c.save();c.beginPath();c.arc(138,124,59,0,7);c.clip();c.drawImage(mascot,79,65,118,118);c.restore();exportArt(card,rank)};mascot.onerror=()=>exportArt(card,rank);mascot.src='/pinti.png'
 }
 function exportArt(c,name){
  c.toBlob(blob=>{if(!blob)return;const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='PinguColor-'+name+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)})
 }
 function rankCard(box,records){
  box.replaceChildren();
  const unique=[...new Map([...records].map(([id,r])=>[r.digest||id,r])).values()],total=unique.length;
  const cities=new Set(),styles=new Map();let won=false;
  for(const item of unique){
   if(item.city)cities.add(item.city);
   if(item.look)styles.set(item.look,(styles.get(item.look)||0)+1);
   if(item.week===week)won=true
  }
  const rank=levels.filter(([goal])=>total>=goal).at(-1)?.[1],next=levels.find(([goal])=>total<goal);
  const title=document.createElement('strong');title.textContent=(rank||'Studio')+' · '+total+T(' obras distintas',' unique pieces')+(won?' · ★ '+T('Reto logrado','Challenge complete'):'');box.append(title);
  const note=document.createElement('p');note.textContent=[cities.size+T(' ciudades',' cities'),...cities].join(' · ')+(styles.size?' / '+T('Favorito','Favourite')+' · '+[...styles].sort((a,b)=>b[1]-a[1])[0][0]:'');box.append(note);
  if(next){const progress=document.createElement('progress');progress.max=next[0];progress.value=total;box.append(progress,' '+next[1]+' '+total+'/'+next[0])}
  const awards=document.createElement('div');box.append(awards);
  for(const [threshold,name] of levels)if(total>=threshold)btn(awards,'★ '+name,()=>diploma(name,total)).title=T('Descargar certificado','Download certificate')
 }
 function cityName(){
  return ({0:'New York',1:'Málaga',2:'Barcelona',3:'Málaga',5:'Málaga',9:'London',10:'London',11:'Málaga',14:'Marbella',15:'New York',16:'Málaga',17:'Málaga',18:'Tokyo',19:'Málaga',20:'Málaga',21:'Lisboa',22:'London',23:'Los Angeles',24:'Paris',26:'Berlin',27:'Ibiza',28:'Ibiza',29:'New York',30:'New York'})[surface]||''
 }
 async function storePiece(blob){
  const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await blob.arrayBuffer())),n=>n.toString(16).padStart(2,'0')).join('');
  const look=draft?(quick||collection[edition]?.[0]):stamps.filter(v=>!v.hidden).at(-1)?.look;
  return bagStore('add',{blob,time:Date.now(),digest,city:cityName(),scene:backgrounds[surface]||T('Mi foto','My photo'),alias:artist.alias,crew:artist.crew,look:look||'Spray',week:surface===goal[0]&&looks[goal[1]].slice(0,2).includes(look)?week:null})
 }
 function ambient(start){
  if(!start||!wake())return ()=>{};
  const bus=ac.createGain(),now=ac.currentTime,nodes=[];bus.gain.value=.18;bus.connect(ac.destination);
  const buf=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),samples=buf.getChannelData(0);
  for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
  for(const [hz,level] of [[150,.95],[840,.22],[2650,.04]]){
   const src=ac.createBufferSource(),bp=ac.createBiquadFilter(),v=ac.createGain(),lfo=ac.createOscillator(),depth=ac.createGain();
   src.buffer=buf;src.loop=true;src.playbackRate.value=.75+Math.random()*.4;bp.type='bandpass';bp.frequency.value=hz;bp.Q.value=1;v.gain.value=level;
   lfo.frequency.value=.11+Math.random()*.25;depth.gain.value=level*.72;lfo.connect(depth);depth.connect(v.gain);
   src.connect(bp);bp.connect(v);v.connect(bus);src.start(now);lfo.start(now);nodes.push(src,lfo)
  }
  if(railIds.includes(surface)){tap(660,.03,.35);tap(880,.025,.5,.34)}
  return ()=>{bus.gain.setTargetAtTime(0,ac.currentTime,.015);nodes.forEach(n=>n.stop(ac.currentTime+.09));setTimeout(()=>bus.disconnect(),140)}
 }
 let stopCity=()=>{},cityOn=false;
 function citySound(on){stopCity();cityOn=on&&enabled;stopCity=ambient(cityOn);for(const b of d.querySelectorAll('.pcCity'))b.setAttribute('aria-pressed',String(cityOn))}

 function preview(mode){
  if(save.disabled)return;quiet();render();
  const pop=document.createElement('dialog'),canvas=layer(),c=canvas.getContext('2d'),bar=document.createElement('section'),footer=document.createElement('section');
  pop.className='pcPreview';pop.ariaLabel=mode;pop.append(bar,canvas,footer);document.body.append(pop);pop.showModal();
  let raf;pop.onclose=()=>{cancelAnimationFrame(raf);pop.remove()};
  btn(bar,T('Volver','Back'),()=>pop.close());
  if(mode==='Replay'){
   const events=[];
   let cursor=0;
   for(const v of paths){
    const pts=v.points;
    pts.forEach((point,i)=>events.push({v,point,prev:pts[i-1],t:v.time+point[2]}))
   }
   for(const v of stamps)if(!v.hidden)events.push({t:v.time,image:v.image,left:v.left,top:v.top});
   if(draft)events.push({t:performance.now(),image:tag});
   events.sort((a,b)=>a.t-b.t);
   let lastTime=events[0]?.t||0,duration=0;
   events.forEach(e=>{duration+=Math.min(400,e.t-lastTime);lastTime=e.t;e.at=duration});
   const backing=layer(),sprays=layer(),ink=sprays.getContext('2d'),letters=layer(),textLayer=letters.getContext('2d');
   if(!paths.length)backing.getContext('2d').drawImage(paint,0,0);
   let speed=1,elapsed=0,previous=0,paused=false;
   const rates=document.createElement('span');bar.append(rates);
   [1,2,5,10].forEach((rate,i)=>btn(rates,rate+'×',()=>{speed=rate;radio(rates,i)}));radio(rates,0);
   const pause=btn(footer,T('Pausa','Pause'),()=>{if(cursor>=events.length){restart();return}paused=!paused;pause.textContent=paused?'▶':T('Pausa','Pause');previous=0;if(!paused)raf=requestAnimationFrame(loop);else cancelAnimationFrame(raf)});
   const finish=railIds.includes(surface)&&fleets[surface]?document.createElement('input'):null;
   if(finish){const label=document.createElement('label');finish.type='checkbox';label.append(finish,T(' Terminar con tren',' Finish with train'));footer.append(label)}
   function loop(now){
    if(!pop.open||paused)return;
    elapsed+=previous?(now-previous)*speed:0;previous=now;
    while(cursor<events.length&&events[cursor].at<=elapsed){
     const {v,point,prev,image,left=0,top=0}=events[cursor++];
     if(image){textLayer.drawImage(image,left,top);continue}
     const [x,y,,drip]=point;
     if(drip){runDrop(ink,x,y,drip,v);continue}
     const [a,b]=prev||point;const steps=Math.max(1,Math.ceil(Math.hypot(x-a,y-b)/Math.max(1,v.width*.065)));
     for(let j=1;j<=steps;j++)paintDot(a+(x-a)*j/steps,b+(y-b)*j/steps,ink,v)
    }
    c.drawImage(bg,0,0);c.save();clipBody(c,surface);c.drawImage(backing,0,0);paintStack(c,letters,sprays);c.restore();
    if(cursor<events.length)raf=requestAnimationFrame(loop);
    else{c.drawImage(scene,0,0);pause.textContent='↻ Replay';if(finish?.checked){pop.close();cinema('single',false,true)}}
   }
   function restart(){cancelAnimationFrame(raf);cursor=elapsed=previous=0;paused=false;pause.textContent=T('Pausa','Pause');ink.clearRect(0,0,1440,720);textLayer.clearRect(0,0,1440,720);raf=requestAnimationFrame(loop)}
   btn(footer,'↻',restart);restart();return
  }
  let ratio=0,look=0,side=0,signed=true;
  const opts=document.createElement('section');pop.insertBefore(opts,footer);
  const formats=document.createElement('span'),angles=document.createElement('span');bar.append(formats,angles);
  ['2:1','4:5','9:16'].forEach((v,i)=>btn(formats,v,()=>{ratio=i;draw()}));
  [T('Frontal','Front'),'◀','▶'].forEach((v,i)=>btn(angles,v,()=>{side=i;draw()}));
  [T('Natural','Natural'),T('Atardecer','Sunset'),T('Noche','Night'),T('Vintage','Vintage')].forEach((v,i)=>btn(opts,v,()=>{look=i;draw()}));
  const signature=btn(footer,T('Firma','Signature'),()=>{signed=!signed;draw()});
  btn(footer,'↓ PNG',()=>exportArt(canvas,'Studio'));bagButton(footer,canvas);
  function draw(){
   radio(formats,ratio);radio(angles,side);radio(opts,look);signature.setAttribute('aria-pressed',String(signed));
   const [w,h]=[[1440,720],[1080,1350],[1080,1920]][ratio];canvas.width=w;canvas.height=h;
   if(ratio){c.save();c.filter='blur(26px)';c.drawImage(scene,-h+w/2,-40,2*h,h+80);c.restore();c.fillStyle='#160b2bc9';c.fillRect(0,0,w,h)}
   const y=(h-w/2)/2;
   if(!side)c.drawImage(scene,0,y,w,w/2);
   else{c.fillStyle='#0b1021';c.fillRect(0,y,w,w/2);
    for(let i=0;i<w;i++){
     let u=i/w;if(side===2)u=1-u;
     const k=1-.29*u,x=u*.71/k;
     c.drawImage(scene,Math.min(1438,(side===2?1-x:x)*1440),0,2,720,i,y+w*(1-k)/4,1.3,w*k/2)
    }
   }
   if(look){
    const grad=c.createLinearGradient(0,0,0,h);
    grad.addColorStop(0,['','#fe735678','#142267ae','#ffd88855'][look]);grad.addColorStop(1,['','#73195236','#04123866','#54201155'][look]);c.fillStyle=grad;c.fillRect(0,0,w,h)
   }
   if(signed){c.save();c.textAlign='right';c.shadowColor='#08041e';c.shadowBlur=8;c.fillStyle='#fff';c.font='bold 30px F, sans-serif';c.fillText([artist.tag||artist.alias,'PinguColor.es'].filter(Boolean).join('   /   '),w-32,h-36,w-64);c.restore()}
  }
  draw()
 }
 function runDrop(c,x,y,ticks,v){
  c.save();c.fillStyle=v.metal?silver(c,0,720):v.color;c.globalAlpha=v.density/100;
  for(let i=0;i<3;i++){
   const len=(ticks-6-i*3)*[4,2.7,1.9][i]*v.pressure/68;if(len<=0)continue;
   const px=x+[0,-1,1][i]*v.width*.12,r=Math.max(1,v.width*.042)*(1-i*.2);
   c.fillRect(px-r,y,r*2,len);c.beginPath();c.arc(px,y+len,r*1.6,0,Math.PI*2);c.fill()
  }c.restore()
 }

 // Closed faces, counterforms and outlines follow the same paths.
 const coast={
 A:'M-75 87L-28 -86L33 -93L75 88L23 92L16 57L-19 57L-28 92ZM-10 15L10 15L1 -39Z',
 B:'M-58 -88L10 -91Q80 -87 47 -8Q94 86 13 90L-58 88ZM-11 -52V-20Q28 -36 -11 -52ZM-11 17V52Q33 41 -11 17Z',
 C:'M58 -76Q-77 -136 -62 19Q-54 125 64 79L54 25Q-23 74 -8 -29Q-5 -54 50 -26Z',
 D:'M-64 -88Q66 -109 66 -2Q64 103 -65 89L-50 47L-50 -43ZM-7 -39L-7 41Q44 0 -7 -39Z',
 E:'M-64 -78L62 -94L43 -38L-9 -38L-10 -12L46 -21L35 20L-9 25L-9 47L70 33L43 91L-63 87L-53 45L-53 -38Z',
 F:'M-57 -86H69L47 -38H-4V-10L52 -20L35 28H-5V83L-58 96Z',
 G:'M57 -76Q-73 -137 -67 10Q-62 116 59 82L66 -7L0 -1L-2 27L18 26L15 48Q-20 50 -16 -12Q-10 -63 47 -27Z',
 H:'M-63 -80L-14 -91V-20H16V-83L64 -91V84L13 90V28H-13V84L-63 93Z',
 I:'M-45 -85L53 -94L39 -49L23 -46L16 43L46 40L38 85L-53 92L-45 50L-29 46L-20 -44L-49 -39Z',
 J:'M-12 -82L65 -93L54 40Q46 121 -66 78L-52 25Q9 63 4 11L7 -44L-25 -37Z',
 K:'M-61 -83L-14 -92V-26L27 -86L78 -89L18 -2L79 90L15 80L-16 31L-16 90L-64 91Z',
 L:'M-55 -80L5 -94L-4 40L72 23L52 88L-61 91Z',
 M:'M-82 89L-68 -85L-29 -92L0 -23L35 -87L72 -95L81 87L28 95L26 8L-3 62L-30 12L-33 86Z',
 N:'M-64 92L-60 -82L-14 -92L20 -6L15 -84L67 -91L59 86L15 93L-15 17L-15 82Z',
 O:'M-64 3Q-66 -98 5 -95Q68 -93 66 3Q65 99 0 94Q-64 95 -64 3ZM-14 3Q-13 79 12 35Q25 -60 -4 -43Q-15 -39 -14 3Z',
 P:'M-66 -75Q53 -124 66 -33Q76 36 -7 40L-5 83L-60 97L-48 -34ZM-6 -47V-2Q42 -31 -6 -47Z',
 Q:'M-62 0Q-60 -107 14 -91Q82 -85 55 42L80 96L31 81Q-66 119 -62 0ZM-14 5Q-13 58 11 31Q25 -56 -5 -41Q-16 -32 -14 5Z',
 R:'M-63 -82Q52 -115 60 -43Q65 -2 23 14L83 85L18 94L-13 31L-11 81L-63 94L-50 -39ZM-9 -48V-8Q38 -33 -9 -48Z',
 S:'M52 -83Q-65 -118 -61 -32Q-59 7 -6 21Q28 54 -55 35L-68 81Q53 118 63 34Q70 -6 3 -30Q-21 -48 42 -35Z',
 T:'M-74 -79L80 -94L62 -38L25 -36L18 83L-35 93L-25 -33L-67 -29Z',
 U:'M-65 -78L-12 -93L-18 17Q-18 56 10 38L17 -82L68 -94L58 65Q-62 143 -66 32Z',
 V:'M-73 -75L-20 -93L-2 21L21 -83L76 -92L21 84L-35 97Z',
 W:'M-85 -82L-34 -93L-31 13L4 -48L30 15L37 -81L86 -96L65 86L20 96L-2 41L-28 93L-74 87Z',
 X:'M-74 -80L-17 -93L0 -43L25 -83L83 -97L29 -2L75 84L13 96L-4 46L-32 89L-83 94L-30 0Z',
 Y:'M-77 -80L-23 -92L0 -29L26 -85L81 -94L20 24L19 85L-33 94L-29 18Z',
 Z:'M-54 -85L75 -91L62 -52L-1 39L73 29L54 85L-77 94L-66 53L3 -43L-67 -31Z'
 };
 function customPiece(x,str,s,ink){
  const letters=Array.from(str.toUpperCase()),round=s===66,cut=s===67;
  const widths=letters.map(ch=>ch===' '?72:ch==='I'?98:'MW'.includes(ch)?156:round?135:129);
  let start=-widths.reduce((a,b)=>a+b,0)/2;
  x.scale(Math.min(2,1120/(140-2*start)),round?1.32:cut?1.56:1.75);
  const items=letters.map((ch,i)=>{
   const key=ch.normalize('NFD')[0],d=(round?throwForms:cut?hand:coast)[key]||coast[key];
   const at=start+widths[i]/2;start+=widths[i];
   return {at,ch,path:d?new Path2D(d+(ch==='Ñ'?' M-38 -103Q-29 -132 3 -118Q20 -109 38 -132L36 -108Q19 -91 0 -101Q-16 -111 -38 -103Z':'')):null}
  });
  x.lineJoin=round?'round':'bevel';x.font='900 179px F,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';
  for(let pass=0;pass<3;pass++)items.forEach(({at,ch,path},i)=>{
   if(!ch.trim()||(!pass&&!depth))return;
   x.save();x.translate(at+(pass?0:extrude*.7),(pass?0:extrude)+(round?8*Math.cos(i*2):cut?14*(i%2?1:-1):0));
   x.transform(1,cut?-.1:0,round?.05:cut?-.37:-.13,1,0,0);
   if(round)x.rotate(i%2?.13:-.13);if(cut)x.rotate(i%2?.15:-.12);
   const draw=(c,w)=>{x.fillStyle=x.strokeStyle=c;x.lineWidth=w||1;
    if(path){if(w)x.stroke(path);x.fill(path,'evenodd')}else{if(w)x.strokeText(ch,0,0,110);x.fillText(ch,0,0,110)}};
   if(pass<2)draw(pass?halo:shadowInk,thick+edgeWidth*2);
   else{
    draw(outline,thick);
    const grad=x.createLinearGradient(0,-95,0,98);
    grad.addColorStop(0,topInk);grad.addColorStop(.51,ink);grad.addColorStop(.53,cut?baseInk:ink);grad.addColorStop(1,baseInk);
    draw(pigmentFor(x,i,chrome?silver(x,-100,100):fade?grad:ink),0);
    if(path&&shine){x.clip(path,'evenodd');x.translate(0,4);x.strokeStyle='#ffffff91';x.lineWidth=4;x.stroke(path)}
   }x.restore()
  })
 }

 function btn(parent,name,fn,cls=''){let b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=fn;b.className=cls;parent.append(b);return b}
 function row(cls='line'){let el=document.createElement('div');el.className=cls;rack.append(el);return el}
 function range(parent,label,min,max,val,set){const l=document.createElement('label'),r=document.createElement('input');r.type='range';r.ariaLabel=label;r.min=min;r.max=max;r.value=val;r.oninput=()=>set(+r.value);l.append(label+' ',r);parent.append(l);if(max===170)pcNib(r,()=>metal?'linear-gradient(#666,#fff,#8995a2)':color)}
 function radio(group,n){[...group.children].forEach((el,k)=>el.setAttribute('aria-pressed',String(n===k)))}
 const panels=[[0,20,360,20,360,137,0,137],[4,166,4,50,9,16,19,8,325,8,342,17,350,112,357,123,357,157,353,157,350,143,339,133,326,132,312,140,305,154,305,165,99,165,96,145,85,134,74,131,62,134,51,146,49,165],[10,139,14,79,23,53,35,48,347,48,355,56,355,138,298,140,295,122,285,114,275,113,265,117,258,128,258,140,94,140,91,122,78,114,66,116,57,127,56,140],[0,10,360,10,360,129,337,134,329,176,0,176],[0,46,24,34,63,25,360,25,360,144,63,144,0,135],[10,85,332,86,352,114,25,114],[74,35,285,35,307,123,74,123],[77,34,289,34,311,117,77,117],[3,151,3,111,12,101,43,86,91,30,111,25,340,23,350,29,357,109,357,151,319,151,315,134,304,123,290,120,273,126,262,142,262,154,84,154,80,137,70,126,55,121,40,124,27,135,23,154]];
 panels.push(...[[59,24,300,24,300,157,59,157],[0,77,360,77,360,167,0,167],[1,54,355,54,355,173,1,173],[20,62,342,62,342,151,20,151],[108,39,250,39,250,180,108,180],[82,1,280,1,280,165,82,165],[0,47,324,47,324,153,0,153],[79,60,349,60,349,113,79,113],[0,79,360,79,360,166,0,166],[94,16,265,16,265,167,94,167],[0,97,135,98,360,104,360,170,0,168],[9,126,17,103,34,96,109,89,151,59,241,59,279,86,343,94,352,133,296,138,285,117,268,109,252,116,237,139,99,139,89,116,69,109,53,117,42,141,11,139],[0,70,360,70,360,169,0,169]]);
 panels.push(...[[90,24,359,24,359,110,90,110],[48,80,359,80,359,117,48,117],[98,12,359,12,359,116,98,116],[95,43,359,43,359,126,95,126],[148,19,359,19,359,106,148,106],[91,28,359,28,359,124,91,124],[61,12,359,12,359,119,61,119],[7,74,359,74,359,131,7,131],[87,20,350,20,350,123,87,123],[101,32,359,32,359,92,101,92],[157,12,348,12,348,119,157,119],[91,31,359,31,359,124,91,124],[127,19,359,19,359,118,127,118],[79,29,359,29,359,119,79,119],[1,8,359,8,359,167,1,167]]);
 function clipBody(c,n){
  if(n===-2)return;if(n>=46){const [x,y,w,h]=zones[n]||zones[6];c.beginPath();c.rect(x,y,w,h);c.clip();return}if(n>=9){const pts=panels[n-9];c.beginPath();for(let j=0;j<pts.length;j+=2)c.lineTo(pts[j]*4,pts[j+1]*4);c.closePath();c.clip();return}
  if(n<0||n>5)return;
  c.beginPath();
  if(n===5){
   c.moveTo(0,104);c.lineTo(1440,104);c.lineTo(1440,482);
   c.bezierCurveTo(1340,447,1250,512,1250,608);c.lineTo(1250,653);c.lineTo(221,653);c.lineTo(221,607);
   c.bezierCurveTo(222,498,85,443,0,504);c.closePath()
  }else{
   const [top,bottom]=[[9,568],[104,591],[82,563],[170,613],[123,615]][n];
   c.rect(0,top,1440,bottom-top)
  }
  c.clip()
 }
 function flare(x,u,v,r,k,power){
  x.save();x.translate(u,v);x.scale(r,r);x.globalCompositeOperation='lighter';x.globalAlpha=power;
  const warm=k===2;
  function haloDot(w,h,core,rim,opacity){
   x.save();x.globalAlpha=power*opacity;x.scale(w,h);
   const z=x.createRadialGradient(0,0,0,0,0,1);z.addColorStop(0,core);z.addColorStop(.24,rim);z.addColorStop(1,warm?'#ff8e0000':'#ffffff00');
   x.fillStyle=z;x.fillRect(-1,-1,2,2);x.restore()
  }
  haloDot(1,1,warm?'#fffbd1':'#fff',warm?'#ffac0077':'#ffffff45',k===1?1:.66);
  for(let n=0;n<36;n++){
   x.save();x.rotate(n*2.39996);haloDot(.32+.45*Math.abs(Math.sin(n*17)),.009+.015*(n%3),'#fff',warm?'#ffc12680':'#ffffff80',k===1?.26:.48);x.restore()
  }
  if(k===0)for(let n=0;n<4;n++){x.rotate(Math.PI/4);haloDot(n%2?1:.65,n%2?.052:.024,'white','#ffffffae',.95)}
  if(k===2){
   haloDot(1.75,.066,'white','#ffbe00bc',1);haloDot(1.42,.012,'white','#fffade',1);
   for(let j=1;j<=16;j++){x.save();x.translate(Math.sin(3.92*j)*.68,Math.cos(1.1*j)*.38);haloDot(.025,.025,'white','#ffdf61a0',.85);x.restore()}
  }
  haloDot(k===1?.56:.26,k===1?.56:.26,'white',warm?'#fff69b':'#ffffffca',1);
  haloDot(.15,.15,'white','#fff',1);x.restore()
 }
 const cursorTin=document.createElement('div');cursorTin.className='pcCursor';cursorTin.innerHTML=tinMarkup('Cursor');cursorTin.hidden=true;const aim=document.createElement('div');
 aim.style.cssText='position:absolute;width:0;height:0;pointer-events:none;overflow:visible;z-index:5;transition:none';
 aim.append(cursorTin);d.append(aim);
 const entitled=premiumAccess;
 // A lock never changes the active canvas, store or navigation.
 function premiumPrompt(){
  if(entitled()||d.querySelector('.pcUpgradeOpen'))return;
  quiet();
  const pop=document.createElement('dialog');pop.className='pcStudioUpgrade pcUpgradeOpen';pop.ariaLabel=T('Graffiti Studio Premium','Graffiti Studio Premium');
  const title=document.createElement('h2');title.textContent='Graffiti Studio PRO';
  const desc=document.createElement('p');desc.textContent=T('Desbloquea los 54 escenarios, todos los estilos, trenes, boquillas y efectos. Incluye también todo PinguColor Premium.','Unlock all 54 scenes, every lettering style, train, spray cap and effect. Includes all PinguColor Premium.');
  const price=document.createElement('strong');price.textContent=typeof tier!=='undefined'&&tier===1?T('Mejora por 4 €','Upgrade for €4'):T('7,99 € · Pago único','€7.99 · One-time payment');
  pop.append(title,desc,price);const actions=document.createElement('div');actions.className='line';pop.append(actions);
  btn(actions,T('Volver a pintar','Keep painting'),()=>pop.close());
  btn(actions,T('Ver Premium en familia','See Premium with family'),()=>{
   if(dirty&&!confirm(T('Antes de continuar, guarda tu obra en PNG o en la mochila. ¿Salir del taller sin guardar los últimos trazos?','Save your art as PNG or in your bag first. Leave without saving recent strokes?')))return;
   pop.close();for(const id of ['pcBag','pcCinema']){const other=document.getElementById(id);if(other?.open)other.close()}d.close();
   if(typeof families==='function')families('premium');else location.hash='planes';
  },'hot');
  d.append(pop);pop.onclose=()=>pop.remove();pop.showModal()
 }
 function lockOption(b,locked=true){
  if(!locked||entitled())return b;
  const action=b.onclick;b.classList.add('pcPremiumLock');b.setAttribute('data-premium','true');
  b.onclick=e=>entitled()?action?.call(b,e):premiumPrompt();
  const label=b.getAttribute('aria-label')||b.textContent;b.setAttribute('aria-label',label+' · Premium');
  return b
 }
 function lockGroup(group){
  if(entitled())return;
  for(const b of group.querySelectorAll('button'))lockOption(b);
  for(const field of group.querySelectorAll('input,select'))field.disabled=true;
  group.classList.add('pcPremiumGroup');
 }
 const pro={night:false,mirror:false,wet:false,texture:0,power:65};
 let composite,silhouette,pattern,photo,dripTimer,alive=true;
 function grain(n){
  if(!n){pattern=null;return}
  pattern=layer();const c=pattern.getContext('2d');
  c.fillStyle='#808080';c.fillRect(0,0,1440,720);
  let seed=73;const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
  const rect=(x,y,w,h,l)=>{c.fillStyle='rgb('+l+','+l+','+l+')';c.fillRect(x,y,w,h)};
  if(n===1)for(let y=0;y<720;y+=62)for(let x=-(y%124?76:0);x<1440;x+=152){
    rect(x,y,152,62,69);rect(x+3,y+3,146,56,184);rect(x+3,y+6,146,53,105+Math.floor(rnd()*48))
  }
  if(n===2||n===4){
   const h=n===2?120:31;
   for(let y=0;y<720;y+=h){
    const grad=c.createLinearGradient(0,y,0,y+h);
    ['#363636','#ececec','#989898','#737373','#464646'].forEach((col,j)=>grad.addColorStop([0,.09,.19,.81,1][j],col));
    c.fillStyle=grad;c.fillRect(0,y,1440,h);
    if(n===2)for(let x=14;x<1440;x+=234){rect(x,y+20,7,7,52);rect(x,y+20,6,3,220)}
   }
  }
  if(n===3)for(let i=0;i<15000;i++){c.fillStyle=rnd()>.5?'#fff1':'#0001';c.fillRect(rnd()*1440,rnd()*720,rnd()*22,rnd()*14)}
  const data=c.getImageData(0,0,1440,720),px=data.data;
  for(let i=0;i<px.length;i+=4)px[i]=px[i+1]=px[i+2]=px[i]+(rnd()-.5)*(n===3?115:n===1?75:25);
  c.putImageData(data,0,0);
  const texture=pattern,im=new Image();
  const [id,x,y,w,h]=[null,[30,0,72,360,95],[20,5,58,344,103],[26,0,82,360,80],[18,62,30,235,118]][n];
  im.onload=()=>{
   if(!alive||texture!==pattern)return;
   const sample=layer(),a=sample.getContext('2d');
   a.drawImage(im,x*4,y*4,w*4,h*4,0,0,1440,720);
   const pixels=a.getImageData(0,0,1440,720),p=pixels.data;
   let sum=0;for(let j=0;j<p.length;j+=4){p[j]=p[j]*.299+p[j+1]*.587+p[j+2]*.114;sum+=p[j]}
   const mean=sum*4/p.length;
   for(let j=0;j<p.length;j+=4)p[j]=p[j+1]=p[j+2]=128+1.6*(p[j]-mean);
   a.putImageData(pixels,0,0);c.save();c.globalAlpha=.58;c.drawImage(sample,0,0);c.restore();update()
  };
  im.src=streetURL(id)
 }
 // Pigment stays attached to the lettering. Surface relief stays attached to the photo.
 function aerosol(c,colour){
  const x=c.getContext('2d'),w=c.width,h=c.height;
  const pixels=x.getImageData(0,0,w,h),a=pixels.data;
  let seed=81231;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const scatter=[];
  for(let i=0;i<a.length;i+=4){
   if(!a[i+3])continue;
   const noise=(random()+random()-1)*29;
   a[i]+=noise;a[i+1]+=noise;a[i+2]+=noise;
   a[i+3]*=.93+random()*.07;
   if(a[i+3]>100&&(!a[i-1]||!a[i+7]||!a[i-w*4+3]||!a[i+w*4+3])){
    const j=i>>2;scatter.push(j%w,Math.floor(j/w))
   }
  }
  x.putImageData(pixels,0,0);
  x.save();x.globalCompositeOperation='destination-over';x.fillStyle=colour;
  for(let i=0;i<scatter.length;i+=2){
   const r=1+Math.pow(random(),3)*18,angle=random()*6.283;
   x.globalAlpha=.46*(1-r/22);
   const d=.65+random()*1.75;
   x.fillRect(scatter[i]+Math.cos(angle)*r,scatter[i+1]+Math.sin(angle)*r,d,d)
  }
  x.restore()
 }
 let relief;
 function readSurface(){
  relief ||=layer();
  const c=relief.getContext('2d'),pixels=base.getImageData(0,0,1440,720),a=pixels.data;
  const lum=new Uint8Array(1440*720);
  for(let j=0;j<lum.length;j++)lum[j]=(a[4*j]*3+a[4*j+1]*6+a[4*j+2])/10;
  for(let j=0;j<lum.length;j++){
   const L=lum[j],local=(lum[j-4]+lum[j+4]+lum[j-5760]+lum[j+5760])/4||L;
   const v=(L-128)*.19+(L-local)*.84;
   a[4*j]=a[4*j+1]=a[4*j+2]=v>0?255:0;a[4*j+3]=Math.min(116,Math.abs(v))
  }
  c.putImageData(pixels,0,0)
 }

 function proArt(onlyLayer=false){
  composite ||= layer();const c=composite.getContext('2d');c.clearRect(0,0,1440,720);
  c.save();paintStack(c,fixed,paint);if(draft)c.drawImage(tag,0,0);
  c.globalCompositeOperation='source-atop';
  if(pro.mirror){
   const [,y,,h]=trains[surface]||zones[6];
   c.fillStyle=silver(c,y,y+h);c.fillRect(0,0,1440,720);
   c.save();c.globalAlpha=.28;c.translate(0,y+h);c.scale(1,-h/720);c.drawImage(bg,0,0);c.restore();
   const gleam=c.createLinearGradient(0,0,1440,360);
   for(const at of [.16,.52,.86]){gleam.addColorStop(at-.09,'#fff0');gleam.addColorStop(at,'#fffa');gleam.addColorStop(at+.05,'#fff0')}
   c.fillStyle=gleam;c.fillRect(0,0,1440,720)
  }
  if(pattern){silhouette ||=layer();const a=silhouette.getContext('2d');a.clearRect(0,0,1440,720);a.drawImage(composite,0,0);c.globalAlpha=pro.power/100;c.globalCompositeOperation='overlay';c.drawImage(pattern,0,0);c.globalCompositeOperation='destination-in';c.globalAlpha=1;c.drawImage(silhouette,0,0)}
  c.restore();
  if(relief){c.save();c.globalCompositeOperation='source-atop';c.drawImage(relief,0,0);c.restore()}
  if(onlyLayer)return composite;
  if(pro.night){

   ctx.save();ctx.globalCompositeOperation='screen';ctx.shadowColor='#16e8ff';ctx.shadowBlur=28;ctx.drawImage(composite,0,0);
   ctx.shadowBlur=9;ctx.shadowColor='#ff3ea2';ctx.drawImage(composite,0,0);ctx.restore()
  }
  ctx.drawImage(composite,0,0)
 }
 let buildTimer;
 function stopDrops(){clearInterval(buildTimer);clearInterval(dripTimer);dripTimer=null;stroke=null}
 function drops(){
  clearInterval(buildTimer);clearInterval(dripTimer);
  if(cap===5)return;
  buildTimer=setInterval(()=>{if(active===null||!stroke)return;paintDot(...last);rememberPoint(...last);update()},65);
  if(!pro.wet)return;
  let anchor=last,ticks=0;
  dripTimer=setInterval(()=>{
   if(active===null||!alive||!entitled()){stopDrops();return}
   if(Math.hypot(anchor[0]-last[0],anchor[1]-last[1])>5){anchor=last;ticks=0;return}
   if(++ticks<7)return;
   runDrop(g,...anchor,ticks,stroke);rememberPoint(...anchor,ticks);update();if(ticks>110)clearInterval(dripTimer)






  },45)
 }
 function importPhoto(file){
  if(!file||!entitled())return;
  if(file.size>20*1024*1024){tip.textContent=T('Elige una imagen de hasta 20 MB','Choose an image up to 20 MB');return}
  const url=URL.createObjectURL(file),im=new Image(),token=++request;
  im.onerror=()=>{URL.revokeObjectURL(url);if(token===request){save.disabled=surface<0;tip.textContent=T('Prueba una imagen JPG, PNG o WebP','Try a JPG, PNG or WebP image')}};
  im.onload=()=>{
   URL.revokeObjectURL(url);if(!alive||token!==request||!entitled())return;
   photo=layer();const c=photo.getContext('2d'),scale=Math.max(1440/im.width,720/im.height),w=im.width*scale,h=im.height*scale;
   c.fillStyle='#fff';c.fillRect(0,0,1440,720);c.drawImage(im,(1440-w)/2,(720-h)/2,w,h);usePhoto()
  };im.src=url
 }
 function usePhoto(){
  if(!photo||!entitled())return;
  ++request;switchCar(-1);surface=-2;base.drawImage(photo,0,0,1440,720);readSurface();compose();save.disabled=false;update();show(4)
 }
 const cars=new Map();
 const railIds=[3,1,2,4,0,9,24],lastCoach=new Map();
 const carKey=(id,i)=>railIds.includes(id)?id*8+i:-1;
 const coachArea=()=>trains[surface]||[0,0,1440,720];
 let coach=0,worldWord='';
 function switchCar(next){
  const prev=carKey(surface,coach);
  if(prev===next)return;
  seal();if(stamps.length||trim(paint)[2]>0){
   sessions.set(prev,{stamps,paths,front,spray:paths.length?cloneCanvas(paint):null});
   const flat=layer(),c=flat.getContext('2d');paintStack(c,fixed,paint);
   cars.set(prev,flat)
  }else{cars.delete(prev);sessions.delete(prev)}
  stamps=[];history.length=redo.length=0;g.clearRect(0,0,1440,720);
  const restored=sessions.get(next);stamps=restored?.stamps||[];paths=restored?.paths||[];front=restored?.front??true;
  if(restored?.spray)g.drawImage(restored.spray,0,0);sessions.delete(next);
  cars.delete(next);if(next>=0){coach=next%8;lastCoach.set(Math.floor(next/8),coach)}compose()
 }
 function chooseCoach(n){
  if(save.disabled||n===coach)return;
  quiet();switchCar(carKey(surface,n));show(5,true);update()
 }
 function sceneCards(list,ids){
  ids.forEach(n=>{
   const code=flags[n],name=backgrounds[n];
   const b=btn(list,'',()=>{if(!sceneAllowed(n))return premiumPrompt();activate(railIds.includes(n)?5:0);background(n)}),im=new Image();
   b.innerHTML=miniFlag(code);b.append(name);b.ariaLabel=countries[code]+' · '+name;b.title=countries[code];im.alt='';
   im.loading=railIds.includes(n)?'eager':'lazy';im.src=n>=9?'/studio-thumb'+n+'.webp':streetURL(n);b.prepend(im);if(fleets[n])b.classList.add("pcMotion");lockOption(b,!sceneAllowed(n))
  });radio(list,ids.indexOf(surface))
 }
 const fleets={
  9:{body:'tube',view:'thames',head:[22,2,1712,298],car:[28,303,1705,284],top:22,track:603},
  0:{body:'ny',view:'manhattan',head:[90,8,1585,280],car:[90,300,1585,280],top:24,track:590},
  2:{body:'bcn',view:'bcnsky',head:[36,10,1684,284],car:[40,310,1680,277],top:24,track:590},
  3:{body:'ave',view:'bay',head:[36,0,1712,308],car:[38,350,1722,248],top:0,track:541}
 };
 function fleetPanel(){
  const rail=row('choices pcRails'),ids=entitled()?railIds:[FREE_TRAIN,...railIds.filter(n=>n!==FREE_TRAIN)];sceneCards(rail,ids);
  if(!railIds.includes(surface))return;
  const selected=rail.children[ids.indexOf(surface)];
  requestAnimationFrame(()=>{rail.scrollLeft=Math.max(0,selected.offsetLeft-rail.clientWidth/2+selected.offsetWidth/2)});
  row('pcHeading').textContent=T('2 · Elige vagón','2 · Choose coach')+' · '+backgrounds[surface];
  const strip=row('pcCoaches pcFleet');
  for(let i=0;i<8;i++){
   const b=btn(strip,String(i+1),()=>chooseCoach(i)),mini=document.createElement('canvas');
   mini.width=240;mini.height=90;
   const c=mini.getContext('2d'),src=i===coach?null:cars.get(carKey(surface,i));
   c.drawImage(bg,...coachArea(),0,0,240,90);
   if(i===coach){c.drawImage(fixed,...coachArea(),0,0,240,90);c.drawImage(paint,...coachArea(),0,0,240,90)}
   else if(src)c.drawImage(src,...coachArea(),0,0,240,90);
   b.prepend(mini);b.ariaLabel=T('Vagón ','Coach ')+(i+1);b.setAttribute('aria-pressed',String(i===coach))
  }
  const actions=row('line pcRailActions');
  btn(actions,T('Pintar vagón ','Paint coach ')+(coach+1),()=>show(1),'hot');
  btn(actions,T('Ver tren entero','View full train'),()=>cinema('single',true));
  lockOption(btn(actions,'World Train',()=>cinema('world',true)));
  if(fleets[surface])btn(actions,T('▶ En movimiento','▶ In motion'),()=>cinema('single',false,true),'pcPlay');
  tip.textContent=T('Cada vagón conserva su dibujo durante esta sesión.','Each coach keeps its drawing during this session.')
 }
 async function cinema(requested,full=false,moving=false){
  if(save.disabled||!railIds.includes(surface))return;
  if(!entitled()&&(surface!==FREE_TRAIN||requested==='world'||requested==='repeat'))return premiumPrompt();
  const model=fleets[surface];if(model&&enabled)wake();
  const line=surface===9?'Mind the gap.':surface===2?'Pròxima parada, Sagrada Família.':'';
  const lang=surface===9?'en-GB':'ca-ES';
  const soundFile=surface===9?'/mind-gap.mp3':'';
  const bytes=soundFile?fetch(soundFile).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null):null;
  let decoded;
  const onRail=railIds.includes(surface),trainName=onRail?backgrounds[surface]:'AVE',selectedCoach=onRail?coach:0;
  quiet();
  const film=document.createElement('dialog'),view=layer(),screen=view.getContext('2d'),controls=document.createElement('div'),label=document.createElement('b');
  film.id='pcCinema';film.ariaLabel=T('Tren completo','Full train');
  label.textContent=T('Preparando el tren…','Preparing train…');
  film.append(label,view,controls);document.body.append(film);
  btn(controls,T('Volver','Back'),()=>film.close());
  let raf;
  let silence=()=>{},playing=false;
  function halt(){cancelAnimationFrame(raf);silence();silence=()=>{};playing=false}
  function hidden(){if(document.hidden&&playing)go(focus)}
  document.addEventListener('visibilitychange',hidden);
  film.onclose=()=>{halt();document.removeEventListener('visibilitychange',hidden);film.remove()};
  film.showModal();
  const art=layer(),a=art.getContext('2d');
  a.save();if(surface>=0)clipBody(a,surface);a.drawImage(proArt(true),0,0);a.restore();
  let rect=trim(art),sample=rect[2]<=0;
  
  const get=name=>new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src='/studio-'+name+'.webp'});
  let train,bay;
  try{if(model)[train,bay]=await Promise.all([get(model.body),get(model.view)])}catch{label.textContent=T('No se pudo cargar el tren','Train unavailable');return}
  if(!film.open||!alive)return;
  view.width=2880;view.height=1440;
  const rail=document.createElement('canvas');rail.width=14400;rail.height=264;
  const p=rail.getContext('2d'),world=layer(),entry=document.createElement('input');p.scale(2.4,2.4);

  let kind=requested||'single',focus=full?-1:selectedCoach;
  entry.maxLength=16;entry.ariaLabel=T('Palabra para todo el tren','Whole train word');
  entry.value=draft?word:worldWord||word;entry.oninput=()=>{worldWord=entry.value;build()};
  function controlRow(title){
   const el=document.createElement('section'),titleEl=document.createElement('strong');
   titleEl.textContent=title;el.append(titleEl);controls.append(el);return el
  }
  const framing=controlRow(T('Vista','View')),design=controlRow(T('Graffiti','Design')),files=controlRow(T('Guardar','Save'));
  design.append(entry);
  const buttons=[];
  for(const [key,name] of [['single',T('Por vagón','By coach')],['repeat',T('Repetir tag','Repeat tag')],['world','World Train']]){
   if(key==='single'&&!onRail)continue;const b=btn(design,name,()=>{kind=key;build()});buttons.push([key,b]);lockOption(b,key!=='single')
  }
  function build(){
   halt();

   entry.hidden=kind!=='world';
   for(const [key,b] of buttons)b.setAttribute('aria-pressed',String(kind===key));
   p.clearRect(0,0,6000,110);
   if(model)p.drawImage(train,...model.head,0,model.top,602,110-model.top);
   p.save();p.translate(6000,0);p.scale(-1,1);if(model)p.drawImage(train,...model.head,0,model.top,602,110-model.top);p.restore();
   let box;
   if(kind==='world'){
    const saved=[chrome,outline,halo,shadowInk,bubbleInk,depth,backdrop,shine,thick,edgeWidth];
    chrome=depth=backdrop=shine=true;outline=shadowInk='#08090b';halo=bubbleInk='#ef1326';thick=19;edgeWidth=8;
    const c=world.getContext('2d');c.clearRect(0,0,1440,720);c.save();c.translate(720,360);c.scale(.84,.84);bullet(c,entry.value.trim()||'PINGU');c.restore();paintCloud(world,bubbleChoiceInk||'#ef1326',.54*outsideSize);
    [chrome,outline,halo,shadowInk,bubbleInk,depth,backdrop,shine,thick,edgeWidth]=saved;
    box=trim(world)
   }
   for(let i=0;i<8;i++){
    const left=600+i*600;
    if(model)p.drawImage(train,...model.car,left-1,24,602,86);
    else p.drawImage(bg,...coachArea(),left+3,24,594,86);
    p.save();p.globalAlpha=.96;
    if(kind==='world')p.drawImage(world,box[0]+i*box[2]/8,box[1],box[2]/8,box[3],left+13,34,574,55);
    else if(kind==='repeat'&&!sample){
     const w=Math.min(570,101*rect[2]/rect[3]),h=Math.min(54,.535*w*rect[3]/rect[2]);
     p.drawImage(art,...rect,left+300-w/2,89-h,w,h)
    }else if(kind==='single'){
     const src=i===coach?(sample?null:art):cars.get(carKey(surface,i));
     if(src){
      const [x,y,w,h]=trim(src),[sx,sy,sw,sh]=coachArea();
      if(w>0&&h>0){
       const H=Math.min(55,110*h/sh,574*h/w*.535),W=H*w/h/.535;
       const dx=(574-W)*Math.max(0,Math.min(1,(x-sx)/Math.max(1,sw-w)));
       const dy=(55-H)*Math.max(0,Math.min(1,(y-sy)/Math.max(1,sh-h)));
       p.drawImage(src,x,y,w,h,left+13+dx,34+dy,W,H)
      }
     }
    }
    if(model){p.globalCompositeOperation='multiply';p.globalAlpha=.14;p.beginPath();p.rect(left+13,34,574,55);p.clip();p.drawImage(train,...model.car,left-1,24,602,86)}
    p.restore()
   }
   draw()
  }
  let scale=1,centre=.5,drag=null;
  const navigatorRow=document.createElement('section');navigatorRow.className='pcNavigator';view.after(navigatorRow);
  function magnify(step){
   halt();if(focus>=0){centre=(focus+(model?1.5:.5))/(model?10:8);scale=4;focus=-1}
   scale=Math.max(1,Math.min(8,scale*step));draw()
  }
  const smaller=btn(navigatorRow,'−',()=>magnify(.5)),numbers=Array.from({length:8},(_,i)=>btn(navigatorRow,String(i+1),()=>go(i))),larger=btn(navigatorRow,'+',()=>magnify(2));
  smaller.ariaLabel=T('Alejar','Zoom out');larger.ariaLabel=T('Acercar','Zoom in');
  numbers.forEach((b,i)=>b.ariaLabel=T('Ver vagón ','View coach ')+(i+1));
  view.onpointerdown=e=>{
   if(playing||drag)return;
   view.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,centre};
  };
  view.onpointermove=e=>{
   if(e.pointerId!==drag?.id||playing||focus>=0||scale===1)return;
   centre=drag.centre+(drag.x-e.clientX)/view.clientWidth/scale;draw()
  };
  view.onpointerup=e=>{
   if(e.pointerId!==drag?.id)return;
   const dx=e.clientX-drag.x;drag=null;if(playing)return;
   if(focus>=0&&Math.abs(dx)>25)go(Math.max(0,Math.min(7,focus-Math.sign(dx))));
   else if(focus<0&&Math.abs(dx)<6){
    const x=(e.clientX-view.getBoundingClientRect().left)/view.clientWidth;
    const i=Math.floor((centre+(x-.5)/scale)*(model?10:8))-(model?1:0);
    if(i>=0&&i<8)go(i)
   }else if(focus<0&&scale===1&&Math.abs(dx)>25){centre=dx<0?.75:.25;magnify(2)}
  };
  view.onpointercancel=()=>{drag=null};
  function draw(travel){
   const far=focus<0;
   centre=Math.max(.5/scale,Math.min(1-.5/scale,centre));
   numbers.forEach((b,i)=>b.setAttribute('aria-pressed',String(focus===i)));
   smaller.disabled=far&&scale===1;larger.disabled=far&&scale===8;
   view.style.cursor=far&&scale>1?'grab':'pointer';
   screen.setTransform(2,0,0,2,0,0);
   if(!model){
    screen.fillStyle='#141327';screen.fillRect(0,0,1440,720);
    if(far)screen.drawImage(rail,1440,56,11520,208,720-1408*scale*centre,360-56*scale,1408*scale,112*scale);
    else screen.drawImage(rail,(focus+1)*1440,56,1440,208,0,120,1440,480)
   }else if(far){
    screen.drawImage(bay,0,0,1440,720);

    screen.fillStyle='#160f20aa';screen.fillRect(36,model.track-4,1368,7);const h=72*scale;screen.drawImage(rail,720-1420*scale*centre,model.track-h+1,1420*scale,h);
   }else{
    if(model.body!=='ave'){
     screen.drawImage(bay,0,0,1440,model.track,0,0,1440,679);
     screen.drawImage(bay,0,model.track,1440,42,0,679,1440,41);
    }else{
    screen.drawImage(bay,0,136,1440,387,0,0,1440,387);
    screen.drawImage(bay,0,460,1440,62,0,387,1440,264);
    screen.drawImage(bay,0,526,1440,36,0,650,1440,47);
    screen.drawImage(bay,0,555,1440,6,0,697,1440,23);}
    const shade=screen.createLinearGradient(0,594,0,665);
    shade.addColorStop(0,'#1c102200');shade.addColorStop(1,'#130f19ef');
    screen.fillStyle=shade;screen.fillRect(0,594,1440,71);
    const pos=travel??(focus+1.5),x=720-1360*pos;
    screen.save();screen.shadowColor='#09070b';screen.shadowBlur=25;screen.fillStyle='#110d18ba';screen.fillRect(x+20,661,13560,13);screen.restore();
    const left=Math.max(0,x),right=Math.min(1440,x+13600);
    screen.drawImage(rail,(left-x)*1440/1360,0,(right-left)*1440/1360,264,left,219,right-left,466);
   }
   if(motion){motion.setAttribute('aria-pressed',String(travel!==undefined));motion.textContent=travel!==undefined?T('Ⅱ Detener','Ⅱ Stop'):T('▶ En movimiento','▶ In motion')}
   const edit=framing.querySelector('.pcEditCoach');if(edit)edit.hidden=far||travel!==undefined;
   fullBtn.setAttribute('aria-pressed',String(far));detailBtn.setAttribute('aria-pressed',String(!far&&travel===undefined));
   label.textContent=travel!==undefined&&line&&travel<(surface===2?1.8:.86)?line:trainName+' · '+(far?T('Tren entero · 8 vagones','Full train · 8 coaches'):travel<1||travel>=9?T('Cabina','Cab'):T('Vagón ','Coach ')+(focus+1)+' / 8')+(sample&&kind==='repeat'?T(' · Pinta primero',' · Paint first'):'')
  }
  function departure(){
   if(!enabled||!wake())return;
   const [baseHz,peak,whistle,pace,rumble]={
    0:[79,485,880,.53,290],2:[110,625,1046,.48,350],
    3:[58,710,660,.35,180],9:[93,540,990,.45,440]
   }[surface];
   const start=ac.currentTime,out=ac.createGain(),nodes=[];
   out.connect(ac.destination);
   function curve(param,points){
    points.forEach(([dt,v],i)=>param[i?'linearRampToValueAtTime':'setValueAtTime'](v,start+dt))
   }
   curve(out.gain,line?[[0,0],[.06,.10],[surface===2?3.22:1.35,.10],[surface===2?3.4:1.5,.53],[14,.53],[16,0]]:[[0,0],[.06,.53],[14,.53],[16,0]]);
   let announcement,stopped=false;
   silence=()=>{
    stopped=true;
    if(announcement)window.speechSynthesis?.cancel();
    const t=ac.currentTime;out.gain.cancelScheduledValues(t);out.gain.setTargetAtTime(0,t,.012);
    nodes.forEach(n=>{try{n.stop(t+.06)}catch{}});
    setTimeout(()=>out.disconnect(),120)
   };
   function speak(){
    if(!line||stopped||!enabled||!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;
    const speech=window.speechSynthesis;
    announcement=new SpeechSynthesisUtterance(line);
    announcement.lang=lang;announcement.rate=.91;announcement.volume=1;
    const voice=speech.getVoices().find(v=>v.lang.toLowerCase().startsWith(lang.toLowerCase()));
    if(voice)announcement.voice=voice;
    announcement.onend=announcement.onerror=()=>{announcement=null};speech.speak(announcement)
   }
   if(bytes){
    decoded??=bytes.then(buf=>buf?new Promise((resolve,reject)=>ac.decodeAudioData(buf,resolve,reject)):null);
    decoded.then(buffer=>{
     if(stopped||!enabled)return;
     if(!buffer)return speak();
     const src=ac.createBufferSource();src.buffer=buffer;src.connect(ac.destination);nodes.push(src);src.start()
    }).catch(speak)
   }else speak();
   function layerSound(source,points,filter){
    const g=ac.createGain();curve(g.gain,points);g.connect(out);
    if(filter){source.connect(filter);filter.connect(g)}else source.connect(g);
    nodes.push(source);source.start(start+points[0][0]);source.stop(start+points.at(-1)[0]+.02)
   }
   function tone(freq,env){const o=ac.createOscillator();curve(o.frequency,freq);layerSound(o,env)}
   const delay=surface===9?1.52:surface===2?3.4:.04;
   [0,.28].forEach((dt,i)=>{const t=delay+dt;
    tone([[t,whistle*(i&&surface===0?.8:1)]],[[t,0],[t+.014,.102],[t+.15,.073],[t+.24,0]])});
   for(const [ratio,volume] of [[.5,.075],[1,.062],[2.013,.028],[3.99,.012]]){
    tone([[0,baseHz],[1.75,baseHz],[3,peak*.36],[5,peak*.67],[8,peak],[12,peak*.81],[16,baseHz]].map(([t,f])=>[t,f*ratio]),
     [[0,0],[1,.002],[2.4,volume],[5,volume*.75],[8,volume*.31],[14,.009],[16,0]])
   }
   const data=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),samples=data.getChannelData(0);
   for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
   function air(freq,q,env){
    const source=ac.createBufferSource(),filter=ac.createBiquadFilter();source.buffer=data;source.loop=true;
    filter.type='bandpass';filter.frequency.value=freq;filter.Q.value=q;
    curve(source.playbackRate,[[0,.72],[8,1.32],[16,.82]]);layerSound(source,env,filter)
   }
   air(2400,.85,[[0,0],[delay+.47,0],[delay+.59,.15],[delay+1.24,0],[5,.025],[9,.047],[16,0]]);
   air(rumble,.69,[[0,.06],[1,.09],[4,.45],[8,.64],[13,.38],[16,0]]);
   air(107,.54,[[0,.16],[6,.94],[11,.88],[16,.05]]);
   const joints=[];
   for(let t=2;t<15.55;t+=pace/(.36+.84*Math.sin(Math.PI*t/16))){
    for(const d of [0,.093])joints.push([t+d,0],[t+d+.009,.34],[t+d+.086,0])
   }
   air(750,1.6,joints);
  }
  function play(){
   if(!model)return;
   focus=selectedCoach;scale=1;centre=.5;
   halt();playing=true;try{departure()}catch{silence()}const start=performance.now();
   function step(now){if(!film.open||!alive)return;
    const t=Math.max(0,Math.min(1,(now-start)/16000)),pos=.50+9*(1-Math.cos(t*Math.PI))/2;
    focus=Math.min(7,Math.max(0,Math.floor(pos)-1));if(t===1){halt();focus=-1;}draw(t<1?pos:undefined);if(t<1)raf=requestAnimationFrame(step)
   }
   raf=requestAnimationFrame(step)
  }
  function go(n){halt();focus=n;scale=1;centre=.5;draw()}
  const fullBtn=btn(framing,T('Tren entero','Full train'),()=>go(-1));
  const detailBtn=btn(framing,T('Vagón','Coach'),()=>go(selectedCoach));
  btn(framing,'‹',()=>go(focus<0?7:(focus+7)%8)).ariaLabel=T('Vagón anterior','Previous coach');
  btn(framing,'›',()=>go((focus+1)%8)).ariaLabel=T('Vagón siguiente','Next coach');
  const motion=model?btn(framing,T('▶ En movimiento','▶ In motion'),()=>motion.getAttribute('aria-pressed')==='true'?go(focus):play(),'pcPlay'):null;
  if(model){
   const audioBtn=btn(framing,soundBtn.textContent,()=>{
    soundBtn.click();if(!enabled)silence();else if(playing)play();
    audioBtn.textContent=soundBtn.textContent;audioBtn.setAttribute('aria-pressed',String(enabled))
   },'pcAudio');
   audioBtn.setAttribute('aria-pressed',String(enabled))
  }
  if(onRail)btn(framing,T('Pintar este vagón','Paint this coach'),()=>{
   halt();film.close();chooseCoach(focus<0?selectedCoach:focus);show(1)
  },'pcEditCoach');
  btn(files,'PNG',()=>{halt();draw();const link=document.createElement('a');link.download='PinguColor-'+trainName+'.png';link.href=view.toDataURL();link.click()});
  bagButton(files,view);
  build();if(moving)play()
 }
 function proPanel(){
  const unlocked=entitled();
  const tools=row('proGrid');
  const presets=[['mirror','Cromado','Chrome'],['wet','Goteo','Drips'],['night','Neón nocturno','Night neon']];
  presets.forEach(([key,es,enLabel])=>{
   const b=btn(tools,T(es,enLabel),()=>{if(!entitled())return;pro[key]=!pro[key];b.setAttribute('aria-pressed',String(pro[key]));dirty=true;update();if(key==='wet'&&pro.wet)show(1)},'pcFinish '+key);
   b.setAttribute('aria-pressed',String(pro[key]));b.disabled=!unlocked
  });
  const mats=row('proGrid materials');
  [T('Original','Original'),T('Ladrillo','Brick'),T('Chapa','Metal'),T('Hormigón','Concrete'),T('Persiana','Shutter')].forEach((name,n)=>{
   btn(mats,name,()=>{if(!entitled())return;grain(n);pro.texture=n;radio(mats,n);dirty=true;update()},'pcFinish mat'+n).disabled=!unlocked
  });radio(mats,pro.texture);
  if(!unlocked){
   const info=row('line proCopy');info.textContent=T('Premium incluye estos acabados y fondos con tus fotos. El metro británico en movimiento está en la demo.','Premium includes these finishes and your own photo backgrounds. The moving British underground is included in the demo.');
   btn(row(),T('Ver plan Premium','See Premium'),premiumPrompt,'hot');return
  }
  const opts=row();range(opts,T('Textura','Texture'),0,100,pro.power,v=>{pro.power=v;update()});
  const actions=row('line proActions'),file=document.createElement('input');file.type='file';file.accept='image/jpeg,image/png,image/webp';file.hidden=true;file.onchange=()=>{importPhoto(file.files[0]);file.value=''};actions.append(file);
  btn(actions,T('Usar una foto','Use a photo'),()=>file.click(),'hot');
  if(photo&&surface!==-2)btn(actions,T('Mi foto','My photo'),usePhoto);if(photo)btn(actions,T('Quitar foto','Remove photo'),()=>{photo=null;if(surface===-2){base.clearRect(0,0,1440,720);background(28)}show(4)});
  btn(actions,T('Restablecer efectos','Reset effects'),()=>{Object.assign(pro,{mirror:false,wet:false,night:false,texture:0,power:65});grain(0);show(4)});
  const info=row('line proCopy');info.textContent=T('Aplica acabados a toda la pintura. Mantén pulsado para que gotee. Tu foto se recorta al centro y se queda en este dispositivo.','Finishes apply to all paint. Hold to drip. Photos are centre-cropped and stay on this device.')
 }
 function render(){
  frame=0;ctx.drawImage(bg,0,0);ctx.save();if(entitled()&&pro.night){ctx.fillStyle='#060b30b8';ctx.fillRect(0,0,1440,720)}clipBody(ctx,surface);ctx.globalAlpha=.96;proArt();ctx.restore();
  const thumbnail=rack.querySelector('.pcFleet [aria-pressed=true] canvas');
  if(thumbnail&&railIds.includes(surface))thumbnail.getContext('2d').drawImage(scene,...coachArea(),0,0,240,90);
  positionJet()
 }
 const mist=document.createElement('canvas'),jet=mist.getContext('2d');
 mist.width=256;mist.height=180;mist.setAttribute('aria-hidden','true');
 mist.style.cssText='position:absolute;top:0;left:0;width:128px;height:90px;pointer-events:none;z-index:4;background:transparent;box-shadow:none;border:0;border-radius:0';
 mist.hidden=true;mist.style.left='-16px';mist.style.top='-60px';aim.append(mist);
 const reduceJet=matchMedia('(prefers-reduced-motion: reduce)');
 let jetFrame=0,jetX=0,jetY=0,opacity=0;
 function stopJet(){
  cancelAnimationFrame(jetFrame);jetFrame=0;mist.hidden=cursorTin.hidden=true
 }
 function positionJet(){
  if(!hover||tab!==1||cap===5||!alive)return stopJet();
  const [u,v]=hover,rect=paintRect(),w=rect.width,h=rect.height;
  if(!w||!h||u<0||u>1440||v<0||v>720)return stopJet();
  const x=u*w/1440,y=v*h/720,can=Math.min(32,Math.max(16,w*.046));
  jetX=can*2.7;jetY=-can*1.04;
  opacity=Math.max(0,Math.min(1,(w-x-jetX-can*.93)/can,(y+jetY-can*.2)/can,(h-y-jetY-can*2.15)/can));
  cursorTin.hidden=opacity===0;mist.hidden=false;
  cursorTin.style.width=can+'px';
  cursorTin.style.opacity=String(opacity*.89);
  const origin=d.getBoundingClientRect();
  aim.style.left=(rect.left-origin.left-d.clientLeft+d.scrollLeft+x)+'px';
  aim.style.top=(rect.top-origin.top-d.clientTop+d.scrollTop+y)+'px';
  cursorTin.style.left=(jetX-can/2)+'px';
  cursorTin.style.top=(jetY-can*.15)+'px';
  cursorTin.style.transform='rotate(-12deg)'
  if(!jetFrame)drawJet(performance.now())
 }
 function drawJet(now){
  jetFrame=0;
  if(!alive||mist.hidden)return;
  const firing=active!==null,animate=firing&&opacity>0&&!reduceJet.matches;
  const clock=animate?now:0;
  jet.setTransform(2,0,0,2,32,120);jet.clearRect(-16,-60,128,90);
  jet.save();jet.translate(jetX,jetY);jet.rotate(Math.atan2(-jetY,-jetX));
  const len=Math.hypot(jetX,jetY),spread=cap===1?10:cap===0?5:8;
  if(firing&&opacity>0){
   const cloud=jet.createRadialGradient(0,0,0,0,0,1);
   cloud.addColorStop(0,color);cloud.addColorStop(1,'transparent');
   jet.fillStyle=cloud;
   for(let j=0;j<12;j++){
    const t=((clock/360+j/12)%1);
    jet.save();jet.translate(t*len,Math.sin(j*3.1+t*7)*t*2);
    jet.scale(6+6*t,2+spread*t);jet.globalAlpha=opacity*.24*Math.sin(t*Math.PI);
    jet.fillRect(-1,-1,2,2);jet.restore()
   }
  }
  jet.lineCap='round';jet.setLineDash([3.5,4.5]);
  for(let i=firing?-1:0;i<=(firing?1:0);i++){
   jet.lineDashOffset=-clock*.072+i*2.2;
   jet.beginPath();jet.moveTo(0,0);jet.lineTo(len-5,i*spread*.75);
   jet.globalAlpha=opacity*(firing ? .35:.18);jet.strokeStyle='#171329';jet.lineWidth=2.2;jet.stroke();
   jet.globalAlpha=opacity*(firing ? .92:.55);jet.strokeStyle=color;jet.lineWidth=1.35;jet.stroke()
  }
  jet.restore();jet.beginPath();jet.arc(0,0,4,0,Math.PI*2);
  jet.strokeStyle='#161424';jet.lineWidth=3;jet.stroke();jet.strokeStyle='#fff';jet.lineWidth=1.4;jet.stroke();
  jet.fillStyle=color;jet.beginPath();jet.arc(0,0,1.5,0,Math.PI*2);jet.fill();
  if(animate)jetFrame=requestAnimationFrame(drawJet)
 }
 function update(){if(!frame&&alive)frame=requestAnimationFrame(render)}
 function snapshot(){return [g.getImageData(0,0,1440,720),stamps.slice(),paths.slice(),front]}
 function begin(){if(history.length>=7)history.shift();history.push(snapshot());redo.length=0;dirty=true}
 function undo(from,to){if(!draft&&!from.length)return;const wasDraft=draft;if(draft)seal();to.push(snapshot());if(wasDraft)stamps.pop();else{let a=from.pop();g.putImageData(a[0],0,0);stamps=a[1];paths=a[2];front=a[3]}compose();dirty=true;show(tab,true);update()}
 let ac,noise,hiss,timer,enabled=true,tail=[];
 try{enabled=localStorage.getItem('pc-spray-audio')!=='0'}catch{}
  // Mohagged, paint_shake_and_spray.wav, CC0, freesound.org/s/707374/
 let clip=null;
 const recording=fetch('/dream-spray.mp3').then(r=>r.ok?r.arrayBuffer():null).catch(()=>null);
 function hit(offset,len,level,delay=0){
  if(!clip||!enabled)return;
  const s=ac.createBufferSource(),v=ac.createGain(),t=ac.currentTime+delay;
  s.buffer=clip;s.playbackRate.value=.945+Math.random()*.11;
  v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(level,t+.002);
  v.gain.setValueAtTime(level,t+len*.72);v.gain.linearRampToValueAtTime(0,t+len);
  s.connect(v);v.connect(ac.destination);s.start(t,offset);s.stop(t+len);
  tail.push(s);s.onended=()=>{tail=tail.filter(a=>a!==s)}
 }
 function shake(){if(!wake())return;stopSound();if(clip)hit(.098,.365,.36);else tap(930,.045,.048)}
 function wake(){
  if(!enabled)return false;
  try{
   if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();recording.then(bytes=>{if(bytes&&alive)ac.decodeAudioData(bytes,b=>{if(alive)clip=b},()=>{})}).catch(()=>{});noise=ac.createBuffer(1,8192,ac.sampleRate);let a=noise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
   if(ac.state!=='running')ac.resume().catch(()=>{});return true
  }catch{return false}
 }
 function tap(hz,vol,len,delay=0){
  let t=ac.currentTime+delay,o=ac.createOscillator(),v=ac.createGain();
  o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(hz*.71,t+len);
  v.gain.setValueAtTime(vol,t);v.gain.exponentialRampToValueAtTime(.0001,t+len);
  o.connect(v);v.connect(ac.destination);o.start(t);o.stop(t+len);tail.push(o);o.onended=()=>{tail=tail.filter(a=>a!==o)}
 }
 function stopSound(ball=false){
  clearTimeout(timer);for(const o of tail)o.stop();tail=[];
  if(!hiss)return;
  let [s,v]=hiss;hiss=null;v.gain.setTargetAtTime(0,ac.currentTime,.009);s.stop(ac.currentTime+.05);
  if(ball&&enabled&&clip)[.09,.24,.347,.423].forEach((t,i)=>hit([.127,.287,.375,.104][i],.075,[.46,.36,.25,.16][i],t+Math.random()*.012))
 }
 function spray(burst=false){
  if(!wake())return;stopSound();
  const s=ac.createBufferSource(),f=ac.createBiquadFilter(),v=ac.createGain();s.buffer=clip||noise;s.loop=true;if(clip){s.loopStart=1.02;s.loopEnd=1.57;s.playbackRate.value=.965+Math.random()*.07}f.type='bandpass';f.frequency.value=burst?5000:3400+cap*390;f.Q.value=.74;
  v.gain.value=0;v.gain.setTargetAtTime(clip ? .92 : .12,ac.currentTime,.016);if(clip)s.connect(v);else{s.connect(f);f.connect(v)}v.connect(ac.destination);s.start(0,clip?1.02:0);hiss=[s,v];if(burst)timer=setTimeout(()=>stopSound(true),270)
 }
 const soundBtn=btn(top,'',()=>{enabled=!enabled;if(!enabled)citySound(false);stopSound();if(enabled&&wake())tap(1400,.04,.045);try{localStorage.setItem('pc-spray-audio',enabled?'1':'0')}catch{}speaker()},'pcAudio');
 function speaker(){
  const label=enabled?'Sound ON':'Sound OFF';
  soundBtn.setAttribute('aria-pressed',String(enabled));soundBtn.ariaLabel=label;soundBtn.textContent=label
 }speaker();
 d.addEventListener('click',e=>{let b=e.target.closest('button');if(b&&b!==soundBtn&&wake()&&!b.closest('.tones,.bottles')){if(clip)hit(.142,.029,.13);else tap(1560,.035,.034)}},true);
 const quiet=()=>{if(document.hidden||!alive)citySound(false);active=null;hover=null;stopJet();stopSound();stopDrops();};window.addEventListener('blur',quiet);document.addEventListener('visibilitychange',quiet);
 btn(top,'↶',()=>undo(history,redo)).ariaLabel=T('Deshacer','Undo');
 btn(top,'↷',()=>undo(redo,history)).ariaLabel=T('Rehacer','Redo');
 const bagIcon='<svg viewBox="0 0 32 34" width="21" height="23" aria-hidden="true"><path d="M11 8V5Q16 -1 21 5V8" fill="none" stroke="#fff" stroke-width="3"/><rect x="1" y="16" width="30" height="14" rx="4" fill="#8444be"/><rect x="4" y="6" width="24" height="26" rx="7" fill="#9d62e4" stroke="white" stroke-width="1.6"/><path d="M8 16Q16 10 24 16" stroke="#fff" fill="none" stroke-width="2"/><rect x="7" y="19" width="18" height="10" rx="3" fill="#6ff3dd"/><path d="M9 22h14" stroke="#163456" stroke-width="2"/></svg>';
 function bagStore(method,key){
  return new Promise((resolve,reject)=>{
   const storage=pcFamily.storage;
   let id=storage.getItem('pc2-street-bag');
   if(!id){id=crypto.randomUUID();storage.setItem('pc2-street-bag',id)}
   const open=indexedDB.open('pc-street-'+id,1);
   open.onupgradeneeded=()=>open.result.createObjectStore('photos',{autoIncrement:true});
   open.onerror=()=>reject(open.error);
   open.onsuccess=()=>{
    const db=open.result,tr=db.transaction('photos',method.startsWith('get')?'readonly':'readwrite'),store=tr.objectStore('photos');
    const req=key===undefined?store[method]():store[method](key);
    tr.oncomplete=()=>{db.close();resolve(req.result)};
    tr.onabort=()=>{db.close();reject(tr.error)}
   }
  })
 }
 function bagButton(where,canvas){
  const label=T('Guardar en mochila','Save to bag');
  const b=btn(where,label,async()=>{
   if(b.disabled)return;
   let freeSave=!entitled();
   if(freeSave){try{if(pcFamily.storage.getItem('pc2-street-free-save-v1')==='1')return premiumPrompt()}catch{}}
   b.disabled=true;
   try{
    if(canvas===scene){if(save.disabled)throw Error();hover=null;render()}
    const blob=await new Promise(r=>canvas.toBlob(r,'image/png'));if(!blob)throw Error();
    await storePiece(blob);
    if(freeSave){try{pcFamily.storage.setItem('pc2-street-free-save-v1','1')}catch{}}
    b.textContent=T('✓ Guardado','✓ Saved');
    if(canvas===scene&&!cars.size)dirty=false;
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&b.animate){
     const from=canvas.getBoundingClientRect(),to=b.getBoundingClientRect();
     const mini=document.createElement('img'),url=URL.createObjectURL(blob);mini.src=url;
     mini.style.cssText='position:fixed;pointer-events:none;z-index:2000;width:112px;border-radius:10px;left:'+(to.left+to.width/2-56)+'px;top:'+(to.top-20)+'px';
     b.closest('dialog').append(mini);
     mini.animate([{transform:'translate('+(from.left+from.width/2-to.left-to.width/2)+'px,'+(from.top+from.height/2-to.top)+'px)'},{transform:'scale(.1) rotate(12deg)',opacity:0}],{duration:540,easing:'ease-in'}).finished.finally(()=>{mini.remove();URL.revokeObjectURL(url)})
    }
   }catch{b.textContent=T('Error al guardar','Save failed')}
   setTimeout(()=>{b.textContent=label;b.disabled=false},1650)
  },'bagSave')
 }
 async function backpack(){
  quiet();
  const bag=document.createElement('dialog');bag.id='pcBag';bag.ariaLabel=T('Mi mochila','My bag');
  const heading=document.createElement('div'),grid=document.createElement('div'),note=document.createElement('p');
  heading.innerHTML=bagIcon+' '+bag.ariaLabel;grid.className='bagGrid';
  btn(heading,T('Volver','Back'),()=>bag.close());
  bag.append(heading,note,grid);document.body.append(bag);bag.showModal();
  const records=new Map(),stats=document.createElement('section');stats.className='pcMilestones';profile(bag);bag.append(stats);weekly(bag);bag.append(note,grid);
  const urls=new Set();bag.onclose=()=>{urls.forEach(u=>URL.revokeObjectURL(u));bag.remove()};
  function count(){rankCard(stats,records);note.textContent=grid.children.length?grid.children.length+T(' · Solo en este navegador',' · Only in this browser'):T('Tu mochila está vacía. Guarda tu primera obra.','Your bag is empty. Save your first piece.')}
  try{
   const keys=await bagStore('getAllKeys');
   for(const id of keys.reverse()){
    if(!bag.open)return;
    const item=await bagStore('get',id);if(!item||!bag.open)continue;
    const tile=document.createElement('article'),photo=new Image(),url=URL.createObjectURL(item.blob);urls.add(url);
    const {blob,...info}=item;records.set(id,info);
    photo.src=url;photo.alt='Graffiti '+id;photo.loading='lazy';
    photo.onclick=()=>tile.classList.toggle('large');
    tile.append(photo,new Date(item.time).toLocaleString(en?'en-GB':'es-ES',{dateStyle:'short',timeStyle:'short'}));
    const caption=document.createElement('p');caption.textContent=[item.alias,item.crew,item.scene,item.look].filter(Boolean).join(' · ');if(caption.textContent)tile.append(caption);
    btn(tile,'PNG',()=>{const link=document.createElement('a');link.download='PinguColor-'+id+'.png';link.href=url;link.click()});
    btn(tile,T('Eliminar','Delete'),async()=>{
     if(!confirm(T('¿Eliminar este graffiti de tu mochila?','Delete this graffiti from your bag?')))return;
     try{await bagStore('delete',id);records.delete(id);tile.remove();URL.revokeObjectURL(url);urls.delete(url);count()}catch{note.textContent=T('No se pudo eliminar','Delete failed')}
    });grid.append(tile)
   }
   count()
  }catch{note.textContent=T('No se puede acceder a la mochila en este navegador.','Bag unavailable in this browser.')}
 }
 const helpLabel=T('¿Cómo funciona?','How to play');
 function openGuide(){
  quiet();
  const topics=[
   ['⭐',T('Tu primer graffiti','Your first graffiti'),T('Prueba a pintar PINGU en un tren. Solo necesitas el dedo o el ratón.','Try painting PINGU on a train. All you need is a finger or a mouse.'),
    ['1 · Trenes','Toca la claqueta 🎬, elige un tren y toca un vagón.','1 · Trains','Tap the clapperboard 🎬, pick a train and tap a coach.'],
    ['2 · Letras','Escribe PINGU y toca un estilo. Arrastra la palabra hasta donde quieras. Pulsa Fijar.','2 · Letters','Type PINGU and tap a style. Drag the word into place and tap Apply.'],
    ['3 · Botes','Elige un color y dibuja una estrella. ¿Te has salido? Toca ↶ para volver a intentarlo.','3 · Spray','Pick a colour and draw a star. Made a mistake? Tap ↶ and try again.'],
    ['4 · Guardar en mochila','Toca este botón antes de salir. Busca tu dibujo en Mi mochila.','4 · Save to bag','Tap this before you leave. Find your picture in My bag.']],
   ['🚇',T('Trenes y fondos','Trains and scenes'),T('El fondo es el lugar donde pintas.','A scene is the place you paint on.'),
    ['Fondos','Desliza las fotos y toca un muro o un vehículo. Guarda tu obra antes de cambiar de lugar.','Scenes','Swipe through the pictures and tap a wall or a vehicle. Save your art before changing places.'],
    ['🎬 Trenes','Elige un tren y luego el número del vagón. Cada vagón recuerda su dibujo mientras sigas en el taller.','🎬 Trains','Choose a train and a coach number. Each coach keeps its drawing while you stay in the studio.'],
    ['Ver tren entero','Mira los ocho vagones juntos. Toca Vagón para verlo de cerca. Usa ‹ y › para pasar al siguiente o al anterior.','Full train','See all eight coaches together. Tap Coach for a closer look. Use ‹ and › to move between coaches.'],
    ['− / +','Aleja o acerca la vista. Pulsa Pintar este vagón para volver al dibujo que has elegido.','− / +','Zoom out or in. Tap Paint this coach to return to the coach you picked.'],
    ['Por vagón','Enseña lo que has pintado en cada uno. Repetir tag copia tu firma. World Train estira una palabra a lo largo del tren.','By coach','Show each drawing. Repeat tag copies your signature. World Train stretches one word across the train.'],
    ['▶ En movimiento','¡Pon el tren en marcha! Pulsa Ⅱ Detener para pararlo. Solo algunos trenes se mueven.','▶ In motion','Start the train! Tap Ⅱ Stop to stop it. Only some trains can move.']],
   ['🎨',T('Botes y boquillas','Spray and tips'),T('La boquilla es la punta del bote. Cámbiala para probar otros trazos.','The tip is where paint comes out. Change it to try different lines.'),
    ['Botes · Grosor','Toca un bote y elige un tono. Mueve la barra hacia + para pintar más ancho. Pinta donde acaba el chorro.','Spray · Width','Tap a can and pick a shade. Slide towards + for a wider line. Paint lands at the end of the spray.'],
    ['Skinny · Skinny Hardcore','Prueba estas puntas finas para dibujar ojos, firmas y bordes.','Skinny · Skinny Hardcore','Try these fine tips for eyes, signatures and outlines.'],
    ['Pink Dot · Fat Cap','Hacen trazos anchos. ¡Perfectos para rellenar zonas grandes!','Pink Dot · Fat Cap','Wide strokes for filling large areas.'],
    ['Calligraphy · Soft · Triple','La primera pinta como una pluma inclinada. Soft deja bordes suaves. Triple hace tres rayas juntas.','Calligraphy · Soft · Triple','Write with a slanted pen, make soft edges or draw three lines at once.'],
    ['Presión · Distancia · Opacidad','Prueba a subir la presión para echar más pintura. A más distancia, el chorro se abre. Baja la opacidad para ver el fondo.','Pressure · Distance · Opacity','Raise pressure for more paint. More distance spreads it out. Lower opacity to see through the paint.'],
    ['Goteo','Actívalo y deja el dedo quieto un momento. ¡Caerán gotitas!','Drips','Turn this on and hold still for a moment. Watch the drops fall!'],
    ['Goma · Limpiar','La goma borra el spray donde pasas. Limpiar quita toda la pintura del dibujo actual si confirmas.','Eraser · Clear','Rub out spray where you touch. Clear removes all paint from this picture if you confirm.']],
   ['🔤',T('Letras y firma','Letters and tags'),T('Un tag es tu firma de artista. Inventa un apodo, como LUNA.','A tag is your artist signature. Make up a nickname like MOON.'),
    ['Estilos ← →','Escribe tu palabra. Desliza los ejemplos y toca el que más te guste.','Styles ← →','Type a word. Swipe through the examples and tap your favourite.'],
    ['Tamaño · Centrar','Arrastra con un dedo o usa las flechas para moverla un poquito. Junta o separa dos dedos para cambiar el tamaño. Centrar la coloca en medio.','Size · Centre','Drag with one finger or use arrows for small steps. Pinch or spread two fingers to resize. Centre puts the word in the middle.'],
    ['Hasta el filo · Vagón entero','Hasta el filo agranda la palabra todo lo que cabe. Vagón entero deja usar más espacio del vagón.','Fit edges · Full car','Fit edges makes the word as big as it can go. Full car lets you use more of the coach.'],
    ['Tag → · Tag ↑','Elige una firma tumbada o de abajo arriba. Mi firma usa la que escribiste en Mi mochila. Sin firma la quita.','Tag → · Tag ↑','Sign across or upwards. My tag uses the name in My bag. No tag hides it.'],
    ['Fijar','Cuando esté a tu gusto, toca Fijar para dejarla en el dibujo. Después puedes pintar encima.','Apply','Happy with your word? Tap Apply to place it. Now you can paint on top.']],
   ['✨',T('Colores y adornos','Colours and decorations'),T('Imagina una letra como una pegatina con dos bordes.','Imagine a letter as a sticker with two outlines.'),
    ['Relleno · Borde · Delineado','El relleno pinta dentro. El borde rodea la letra. El delineado dibuja otra línea por fuera.','Fill · Outline · Keyline','Fill colours the inside. Outline goes around the letter. Keyline adds another line outside.'],
    ['Sombra · 3D · Relieve','Elige el color de la sombra. Activa 3D para que las letras parezcan salir de la pared. Ajusta el filo y el relieve para cambiar el grosor y la profundidad.','Shadow · 3D · Depth','Pick a shadow colour. Try 3D to make letters pop. Adjust the edge and depth to change their thickness.'],
    ['Color por letra','Toca una letra. Liso usa un color. Degradado mezcla dos, de arriba abajo. Plata parece metal. Restaurar devuelve su color de antes.','Letter colour','Tap a letter. Solid uses one colour. Gradient blends two from top to bottom. Chrome looks like metal. Reset brings the original colour back.'],
    ['Burbujas · Exterior','Pon pompas detrás de la palabra. Puedes combinar adornos, cambiar su color y su tamaño o tocar Quitar adornos.','Bubbles · Outside','Put bubbles behind the word. Mix decorations, change their size and colour or tap Clear decor.'],
    ['Brillos · Destellos · Reflejo','Prueba luces sobre las letras. Toca Estrella, Luz suave o Destello dorado. Ajusta la barra Brillo y toca otra vez el efecto para quitarlo.','Glints · Sparkles · Sheen','Try lights on your letters. Tap Star, Soft glow or Golden flare. Adjust Glow and tap the effect again to turn it off.']],
   ['🧩',T('Capas y acabados','Layers and finishes'),T('Las capas son como hojas transparentes. Puedes mover una sin tocar las demás.','Layers are like clear sheets. Move one without touching the others.'),
    ['Nueva capa · Editar','Deja tu palabra en una hoja y prepara otra. Toca Editar junto a una palabra para cambiarla.','New layer · Edit','Place your word on one sheet and get another ready. Tap Edit next to a word to change it.'],
    ['↑ ↓ · Ocultar · Mostrar','Las flechas cambian qué palabra queda encima. Ocultar la esconde y Mostrar la trae de vuelta. La × de la capa la elimina.','↑ ↓ · Hide · Show','Arrows change which word sits on top. Hide makes it disappear and Show brings it back. The layer × deletes it.'],
    ['Spray delante / detrás','Cambia si el spray va encima o debajo de las letras. Borrar spray quita los trazos a mano.','Spray on top / behind','Put the spray over or under your letters. Clear spray removes hand-painted strokes.'],
    ['Acabados · Textura','Prueba Cromado para dar brillo o Neón nocturno para iluminar la noche. Prueba ladrillo, chapa u hormigón. Textura decide cuánto se nota. Original quita la textura.','Finishes · Texture','Try Chrome for shine or Night neon for glowing paint. Try brick, metal or concrete. Texture sets how much you see. Original removes the texture.'],
    ['Usar una foto','Pide ayuda a un adulto para elegir una foto sin datos personales. Quitar foto la retira. Restablecer efectos quita los acabados.','Use a photo','Ask a grown-up to pick a photo without personal details. Remove photo takes it away. Reset effects clears finishes.']],
   ['📸',T('Foto, Replay y sonido','Photo, Replay and sound'),T('Puedes hacer una postal o ver cómo pintaste.','Make a postcard or watch how you painted.'),
    ['Foto','Elige Frontal o las flechas para mirar de lado. Prueba Natural, Atardecer, Noche o Vintage. Cambia el formato y toca Firma para añadir tu nombre de artista.','Photo','Pick Front or the arrows for a side view. Try Natural, Sunset, Night or Vintage. Choose a shape and tap Signature to sign it.'],
    ['▶ Replay','Mira los trazos de esta sesión. ×1 es la velocidad normal. ×2, ×5 y ×10 van más rápido. Ⅱ pausa, ▶ sigue y ↻ empieza otra vez.','▶ Replay','Watch this session’s strokes. ×1 is normal speed. ×2, ×5 and ×10 are faster. Ⅱ pauses, ▶ continues and ↻ starts again.'],
    ['Terminar con tren','Si aparece esta casilla, márcala para ver el tren en marcha al final. Volver te lleva al taller.','Finish with train','Tick this box when available to see the train move at the end. Back returns to the studio.'],
    ['Sound ON / OFF','ON activa el sonido. OFF lo apaga. En Boquillas, Ambiente urbano añade sonidos de la calle.','Sound ON / OFF','ON turns sound on. OFF mutes it. City ambience in Tips adds street sounds.']],
   ['🎒',T('Guardar y deshacer','Save and undo'),T('Guarda tu obra antes de salir. La mochila guarda una imagen, como una foto.','Save before leaving. Your bag keeps a picture, like a photo.'),
    ['↶ Deshacer · ↷ Rehacer','La primera flecha da un paso atrás. La segunda recupera ese paso. La × de arriba cierra el taller.','↶ Undo · ↷ Redo','The first arrow takes one step back. The second brings it back. The top × closes the studio.'],
    ['PNG · Guardar en mochila','PNG descarga una imagen en tu dispositivo. La mochila la guarda solo en este navegador. Si borras sus datos, puedes perderla.','PNG · Save to bag','PNG downloads a picture to your device. Your bag keeps it in this browser only. Clearing browser data can remove it.'],
    ['Mi mochila','Vuelve a ver tus obras, descarga una copia o toca Eliminar si ya no la quieres. Alias es tu apodo, Crew es tu equipo y Firma es tu tag.','My bag','See your art, download a copy or tap Delete if you no longer want it. Alias is your nickname, Crew is your team and Tag is your signature.'],
    ['Reto semanal · ★','Guarda tu dibujo primero. Toca el reto para probar el fondo y el estilo de la semana. Guarda obras diferentes para subir de nivel. Toca una estrella de nivel para descargar tu diploma.','Weekly challenge · ★','Save first. Tap the challenge to try this week’s scene and style. Save different pictures to level up. Tap a level star to download your certificate.']]
  ];
  const guide=document.createElement('dialog');
  guide.className='pcHow';guide.setAttribute('aria-labelledby','pcHowTitle');
  guide.innerHTML='<header><h2 id="pcHowTitle"></h2></header><section></section><article tabindex="-1"></article><footer></footer>';
  guide.querySelector('h2').textContent=helpLabel;
  const back=()=>guide.close(),head=guide.querySelector('header'),menu=guide.querySelector('section'),page=guide.querySelector('article'),foot=guide.querySelector('footer');
  const close=btn(head,'×',back);close.setAttribute('aria-label',T('Cerrar ayuda','Close help'));close.autofocus=true;
  function showTopic(i){
   const [icon,title,intro,...items]=topics[i];
   [...menu.children].forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
   page.replaceChildren();
   const add=(name,value)=>{const node=document.createElement(name);node.textContent=value;page.append(node)};
   add('h3',icon+' '+title);add('p',intro);
   items.forEach(item=>{add('h4',item[en?2:0]);add('p',item[en?3:1])});
   page.scrollTop=0;
   if(guide.open)page.focus({preventScroll:true})
  }
  topics.forEach(([icon,name],i)=>btn(menu,icon+' '+name,()=>showTopic(i)));
  btn(foot,T('Volver a pintar','Back to painting'),back);
  guide.onclose=()=>{guide.remove();help.focus({preventScroll:true})};
  document.body.append(guide);showTopic(0);guide.showModal()
 }
 const help=btn($('header'),helpLabel,openGuide,'pcHowBtn');
 help.setAttribute('aria-haspopup','dialog');$('header').prepend(help);
 const bagBar=document.createElement('div');bagBar.className='bagBar';$('header').append(bagBar);
 const openBag=btn(bagBar,'',backpack);openBag.innerHTML=bagIcon+T('Mi mochila','My bag');bagButton(bagBar,scene);if(!entitled())btn(bagBar,T('👑 Premium','👑 Premium'),premiumPrompt,'hot pcStudioPro');
 lockOption(btn(bagBar,T('Foto','Photo'),()=>preview('Foto'),'pcPhoto'));lockOption(btn(bagBar,'▶ Replay',()=>preview('Replay'),'pcReplay'));

 const save=btn(top,'PNG',()=>{hover=null;render();let a=document.createElement('a');a.download='PinguColor-Graffiti.png';a.href=scene.toDataURL();a.click();if(!cars.size)dirty=false},'hot');save.disabled=true;
 const transparent=btn(top,T('PNG sin fondo','Transparent PNG'),()=>{
  if(save.disabled)return;hover=null;const out=proArt(true);const a=document.createElement('a');a.download='PinguColor-Graffiti-Transparente.png';a.href=out.toDataURL('image/png');a.click()
 });lockOption(transparent);
 function leave(){if(!dirty||confirm(T('¿Salir sin guardar los últimos trazos?','Leave without saving recent strokes?')))d.close()}
 btn(top,'×',leave).ariaLabel=T('Cerrar','Close');d.oncancel=e=>{e.preventDefault();leave()};d.onclose=()=>{alive=false;quiet();photo=pattern=composite=silhouette=null;window.removeEventListener('blur',quiet);document.removeEventListener('visibilitychange',quiet);ac?.close().catch(()=>{});cancelAnimationFrame(frame);d.remove()};
 function background(n,after){
  if(!sceneAllowed(n)&&!(work&&n===work[3]))return premiumPrompt();
  let token=++request,im=new Image();save.disabled=true;
  im.onload=()=>{if(token!==request)return;switchCar(carKey(n,lastCoach.get(n)??0));surface=n;compose();if(!draft){const [x,y,w,h]=trains[surface]||zones[surface];center=[x+w/2,y+h/2]}base.drawImage(im,0,0,1440,720);readSurface();save.disabled=false;update();show(tab,tab!==5);after?.()};
  im.onerror=()=>{if(token===request){tip.textContent=T('Prueba otro fondo','Try another backdrop');save.disabled=surface<0}};
  im.src=streetURL(n)
 }
 const tones=[352,22,47,105,163,195,222,273,314,0];
 function hue(f,s){return 'hsl('+tones[f]+' '+(f===9?0:88)+'% '+(f===9?[100,76,51,24,0]:[87,73,58,43,27])[s]+'%)'}
 const kinds=['Skinny','Pink Dot','Calligraphy','Soft','Triple',T('Goma','Eraser'),'Fat Cap','Skinny Hardcore'];
 function silver(ctx,y,end){
  const g=ctx.createLinearGradient(0,y,0,end);
  ['#586272','#eff5fc','#fff','#acbac7','#616976','#d2dbe5','#fff','#8993a2'].forEach((v,i)=>g.addColorStop([0,.16,.28,.48,.51,.7,.84,1][i],v));return g
 }
 function paintDot(x,y,g=paint.getContext('2d'),v=stroke||{color,width,cap,metal,reach,density,pressure}){
  const {color,width,cap,metal,reach,density,pressure}=v;
  g.save();g.translate(x,y);let r=width*(.24+reach*.0052);
  if(cap!==5)g.globalAlpha=Math.min(1,density/100*(.13+pressure*.009)*(1.26-reach*.006));
  g.fillStyle=metal?silver(g,-y,720-y):color;
  if(cap===5)g.globalCompositeOperation='destination-out';
  if(cap===2){g.rotate(-.68);g.fillRect(-r,-r*.18,2*r,.36*r)}
  else if(cap===4){for(let j=-1;j<=1;j++){g.beginPath();g.arc(j*r*.42,j*r*.68,Math.max(1,r*.14),0,7);g.fill()}}
  else{
   r*=cap===0?.28:cap===1?1.32:cap===6?1.8:cap===7?.13:1;
   if(cap===3){let grad=g.createRadialGradient(0,0,0,0,0,r*1.6);grad.addColorStop(0,metal?'#dce4ef':color);grad.addColorStop(1,'transparent');g.fillStyle=grad;g.globalAlpha*=.22;r*=1.6}
   g.beginPath();g.arc(0,0,r,0,7);g.fill();
   if(cap!==5){g.fillStyle=color;g.globalAlpha*=.45;for(let j=0;j<(cap===7?4:6+reach*.28);j++){let a=Math.random()*6.284,m=r*(.84+Math.random()*(.21+reach*.007));g.fillRect(Math.cos(a)*m,Math.sin(a)*m,1+Math.random()*2,2)}}
  }
  g.restore()
 }
 function paintRect(){
  const r=scene.getBoundingClientRect(),width=Math.min(r.width,r.height*2),height=width/2;
  return {width,height,left:r.left+(r.width-width)/2,top:r.top+(r.height-height)/2}
 }
 function point(e){let r=paintRect();return [(e.clientX-r.left)*1440/r.width,(e.clientY-r.top)*720/r.height]}
 const fingers=new Map();
 let anchor=null,sizeBar=null;
 function gesture(){
  const [a,b=a]=fingers.values();
  return {x:(a[0]+b[0])/2,y:(a[1]+b[1])/2,d:Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1])),at:center,z:size}
 }
 function setSize(z){
  size=Math.min(1,Math.max(.15,z));
  if(sizeBar){sizeBar.value=Math.round(size*100);sizeBar.nextElementSibling.textContent=sizeBar.value+'%'}
  lettering(false)
 }
 scene.onpointerdown=e=>{
  if(e.button!==0)return;
  if(tab===3){
   if(!draft){tip.textContent=T('Elige un estilo o escribe tu nombre','Choose a style or enter your name');return}if(fingers.size>=2)return;
   e.preventDefault();scene.setPointerCapture(e.pointerId);fingers.set(e.pointerId,point(e));anchor=gesture();return
  }
  if(active!==null)return;
  if(tab!==1)activate(1);
  active=e.pointerId;scene.setPointerCapture(active);last=point(e);if(cap!==5)spray();if(draft){begin();seal()}begin();newStroke();paintDot(...last);drops();hover=last;update()
 };
 scene.onpointermove=e=>{
  const p=point(e);
  if(tab===3){
   if(!fingers.has(e.pointerId))return;
   fingers.set(e.pointerId,p);const v=gesture();
   const [x,y,w,h]=trains[surface]||zones[surface]||zones[6];center=[Math.max(x,Math.min(x+w,anchor.at[0]+v.x-anchor.x)),Math.max(y,Math.min(y+h,anchor.at[1]+v.y-anchor.y))];
   setSize(anchor.z*v.d/anchor.d);return
  }
  if(tab===1&&e.pointerType==='mouse'){hover=p;update()}
  if(active!==e.pointerId)return;
  let dx=p[0]-last[0],dy=p[1]-last[1],steps=Math.ceil(Math.hypot(dx,dy)/Math.max(1,width*.065));
  for(let j=1;j<=steps;j++)paintDot(last[0]+dx*j/steps,last[1]+dy*j/steps);
  rememberPoint(...p);hover=p;last=p;update()
 };
 scene.onpointerup=scene.onpointercancel=scene.onlostpointercapture=e=>{
  if(fingers.delete(e.pointerId)&&fingers.size)anchor=gesture();
  if(e.pointerId===active){stopDrops();if(tab===1)stopSound(e.type==='pointerup');active=null;hover=e.type==='pointerup'&&e.pointerType==='mouse'?point(e):null;update()}
 };
 scene.onpointerleave=()=>{hover=null;update()};

 function piece(c,s,str){dreamPiece(c,s,str,fill)}
 const zones=[[55,335,1325,222],[115,363,1220,214],[145,337,1145,206],[55,366,1330,170],[244,267,935,191],[280,388,925,220],[20,18,1400,660],[28,42,1384,610],[92,114,1256,535],...[[396,320,648,220],[28,196,1356,116],[384,332,636,220],[24,256,1284,404],[40,280,1380,244],[104,348,1220,104],[320,168,808,304],[328,160,816,276],[496,128,856,312]]];
 let shadowInk='#321052',bubbleInk='#ff6fc2',backdrop=false,weave=false,extrude=24,edgeWidth=8;
 function freshFinish(){
  shadowInk=outline;bubbleInk=halo;backdrop=effect==='bubbles';if(backdrop)effect='none';
  weave=false;extrude=24;edgeWidth=chrome?12:8
 }
 let whole=false,metal=false,chrome=false,quick='',fill='#39d6ee',outline='#071931',halo='#27a8e1',effect='arrows',thick=15,shine=true,depth=true,fade=true;
 const glyphs={
 A:'M-54 76L-14 -74 22 -75 60 74M-41 22L40 16',
 B:'M-40 69L-48 -69 -5 -77 38 -65 41 -31 2 -7 -38 1M-4 -5L46 6 49 37 18 68 -38 74',
 C:'M44 -48L20 -74 -31 -57 -52 14 -33 67 15 73 49 42',
 D:'M-36 71L-49 -74 9 -67 53 -28 44 24 -6 65 -36 71',
 E:'M49 -76L-44 -62 -38 71 50 60M-39 1L29 -10',
 F:'M50 -75L-44 -64 -34 75M-40 -1L28 -9',
 G:'M43 -57L14 -78 -35 -53 -49 22 -18 73 40 56 48 3 6 8',
 H:'M-49 -70L-41 75M44 -77L48 68M-44 4L46 -9',
 I:'M-32 -69L33 -75M0 -72L3 71M-28 76L34 68',
 J:'M-19 -69L52 -76M27 -72L32 39 5 74 -44 58 -51 28',
 K:'M-44 -72L-38 76M50 -78L-38 7 55 74',
 L:'M-45 -75L-37 74 53 60',
 M:'M-56 74L-54 -76 0 1 50 -75 57 74',
 N:'M-49 74L-52 -74 47 68 45 -77',
 O:'M-14 -71L29 -74 51 -28 38 39 6 74 -38 59 -51 -8 -33 -59Z',
 P:'M-37 76L-49 -70 13 -77 50 -51 38 -12 -40 13',
 Q:'M-14 -71L29 -74 51 -28 38 39 6 74 -38 59 -51 -8 -33 -59ZM6 28L58 85',
 R:'M-37 74L-52 -74 19 -68 52 -43 34 -19 -38 6 57 73',
 S:'M49 -65L4 -78 -46 -46 -41 -13 40 14 47 44 10 76 -48 60',
 T:'M-55 -62L54 -77M-4 -70L7 75',
 U:'M-51 -67L-42 45 -5 76 41 52 49 -78',
 V:'M-52 -70L-2 76 54 -77',
 W:'M-61 -71L-38 73 1 -2 43 75 58 -77',
 X:'M-50 -72L54 72M49 -78L-52 78',
 Y:'M-55 -71L0 6 53 -77M0 6L5 78',
 Z:'M-50 -61L48 -76 -44 75 51 59'
 };
 const collection=[
 ['Tren turquesa','Turquoise train',50,'59d5de 95eeef 266c99 11152a 4579a0','arrows',-.12],
 ['Azul y blanco','Blue and white',52,'ffffff e9f1fb 708fc4 16264d 356ac6','electric',-.29],
 ['Rosa y verde','Pink and green',50,'ff8b99 ff435e 8c0b38 290e25 26c89f','arrows',.19],
 ['Verde neón','Neon green',53,'e5ff29 7fff00 b1db00 1a0b23 f93290','arrows',-.32],
 ['Plata y rojo','Silver and red',50,'ffffff c3c9cf 757d89 141414 f3231b','none',-.17],
 ['Cósmico neón','Cosmic neon',52,'65ffef fb23c5 772bdf 241244 ffd332','electric',-.37],
 ['Metro rosa','Pink metro',51,'ffffff eae8e7 b1a5ac 171321 db4078','none',0],
 ['Málaga verde','Málaga green',50,'cbff32 89b428 41782f 161f19 e7f1bc','none',-.2],
 ['Verde eléctrico','Electric green',52,'c4ff24 70dd10 147944 101832 176eff','electric',-.22],
 ['Málaga bubble','Málaga bubble',51,'9de4ff 33baf9 1a6fd0 18142c fa8384','bubbles',-.15],
 ['Multicolor','Multicolour',50,'da54da ff7d4a ffe43a 13213d 45d8fc','arrows',.07],
 ['Bajo el puente','Under the bridge',52,'ffffff ffb6e3 fc428e 190f34 21dfff','arrows',-.26],
 ['Telaraña','Spider web',52,'fff8ae ffc835 ff6d11 341122 de262a','web',-.07],
 ['Blackbook 3D','Blackbook 3D',52,'ff8a6c ef2020 861026 281629 58dae7','arrows',.18],
 ['Pompas verdes','Green bubbles',53,'94ffbc 00af7c 006052 10392f f2fff7','bubbles',-.11],
 ['Geométrico','Geometric',50,'fff666 f0b412 c7890e 142530 41b9e8','arrows',.24],
 ['Luna','Moon',52,'fffe9d fbc941 907431 102e32 4cefad','moon',-.14],
 ['Cobre','Copper',50,'78401b c47c28 ff5f13 311c13 438251','arrows',.09],
 ['Azul pop','Blue pop',51,'65e7ff 59afee 1946a1 101a38 f4c540','bubbles',-.04],
 ['Menta','Mint',53,'77efa2 029465 036348 ffffff ffa461','bubbles',-.14],
 ['Atardecer','Sunset',50,'38174e d579bd ffe437 83ddff b0e46a','arrows',-.12],
 ['Lima','Lime',52,'64fc42 a8ff15 fff618 13131b ffffff','none',.04],
 ['Puzle','Puzzle',50,'ffc400 ffbf00 db9e0a 091526 ffffff','none',.08]
 ];
 let edition=-1,topInk='#ffffff',baseInk='#071931',mixed=false;
 function selectDream(n){
  const [es,eng,s,swatches,e]=collection[n];edition=n;style=s;quick='';whole=chrome=false;fade=shine=depth=mixed=true;effect=e;thick=n===13?21:14;
  [topInk,fill,baseInk,outline,halo]=swatches.split(' ').map(v=>'#'+v);freshFinish();weave=false;thick=[6,18,19].includes(n)?12:8;edgeWidth=6;extrude=18;shadowInk=['#133549','#1444af','#74172b','#fa6332','#2a1b22','#54074c','#25172e','#284728','#052994','#073563','#185187','#220746','#b31e08','#6e1010','#f2974c','#0daeb8','#155734','#743347','#e45f55','#df7229','#076499','#f87932','#12aaba'][n];if(n===15||n===22)bubbleInk='#0acee1';if(n===17){bubbleInk='#1674de';backdrop=true}if(n===18)bubbleInk='#ff849a';if(n===19)bubbleInk='#ff932c'
 }
 const selection=[1,9,3,15,20,13,6,12];
 const names=['Wild Ice','Bubble Gum','Lima Flow','Tangram','Sunset Cut','Blackbook 3D','Metro Block','Spider Gold'];
 const ordering=[11,12,13,2,0,5,3,4,6,8,9,7,10,1,14,15,16,17,18,19,20,21,22,23];
 function dreamThumbs(group){
  const state=[edition,style,quick,whole,chrome,fade,shine,depth,mixed,effect,thick,topInk,fill,baseInk,outline,halo,shadowInk,bubbleInk,backdrop,weave,extrude,edgeWidth];
  [...group.children].forEach((el,k)=>{selectDream(selection[k]);dreamPiece(el.firstChild,style,word||'DREAM',fill)});
  [edition,style,quick,whole,chrome,fade,shine,depth,mixed,effect,thick,topInk,fill,baseInk,outline,halo,shadowInk,bubbleInk,backdrop,weave,extrude,edgeWidth]=state
 }
 function specialDecor(x,e,col){
  x.save();x.strokeStyle=col;x.lineWidth=5;
  if(e==='web'){
   for(let side of [-1,1]){x.save();x.scale(side,1);x.translate(655,-222);
    for(let i=0;i<8;i++){const a=i*Math.PI/14;x.beginPath();x.moveTo(0,0);x.lineTo(-335*Math.cos(a),335*Math.sin(a));x.stroke()}
    for(let r=56;r<335;r+=53){x.beginPath();x.moveTo(-r,0);for(let i=1;i<=7;i++){const a=i*Math.PI/14,b=a-Math.PI/28;x.quadraticCurveTo(-.87*r*Math.cos(b),.87*r*Math.sin(b),-r*Math.cos(a),r*Math.sin(a))}x.stroke()}
    x.restore()}
  }else{
   x.fillStyle=col;x.shadowColor=col;x.shadowBlur=12;x.beginPath();x.arc(443,-104,137,0,7);x.arc(489,-136,117,0,7);x.fill('evenodd');
   for(let j=0;j<21;j++){let a=j*2.4;x.fillRect(Math.sin(a)*620,Math.cos(a)*240,8,8)}
  }x.restore()
 }

 const hand={
 A:'M-86 94 L-17 -88 32 -112 Q26 -43 78 92 L26 75 13 32 -23 42 -33 75 Z M-12 6 L9 1 4 -39 Z',
 B:'M-71 -88 Q68 -129 56 -39 L29 -7 Q109 42 17 81 L-63 95 Q-43 12 -71 -88Z M-15 -58 L-14 -20 Q35 -52 -15 -58 Z M-13 12 V53 Q56 18 -13 12Z',
 C:'M65 -41 Q38 -119 -37 -79 Q-99 -37 -47 78 L72 90 43 26 Q-37 74 -19 -18 Q-7 -67 65 -41Z',
 D:'M-81 -99 Q60 -83 68 -13 Q76 44 -82 105 L-46 43 Q-38 -23 -81 -99Z M-16 -42 L-7 32 Q60 -19 -16 -42Z',
 E:'M-77 -86 Q-21 -69 73 -101 L45 -48 -19 -42 -11 -13 43 -29 25 6 -8 19 -18 50 Q26 33 73 38 L-37 102 -66 66 -47 13 -78 19 -52 -14Z',
 F:'M-77 -95 Q-13 -76 71 -97 L55 -53 -17 -45 -11 -17 50 -29 34 8 -13 18 -6 76 -67 99 Q-37 14 -77 -95Z',
 G:'M57 -39 Q-14 -78 -21 -7 Q-27 53 24 48 L19 24 -6 28 5 -10 69 -18 53 90 Q-100 117 -60 -42 Q-38 -113 71 -82Z',
 H:'M-79 -76 L-16 -100 -23 -17 16 -24 9 -67 68 -98 50 21 74 87 13 73 18 14 -24 23 -16 83 -68 97 -55 0Z',
 I:'M-59 -91 L57 -80 35 -47 18 -48 24 39 61 48 45 83 -64 94 -41 47 -22 44 -29 -44Z',
 J:'M-55 -77 L68 -97 47 -48 32 -46 Q79 125 -66 81 L-58 20 Q12 90 -11 -43Z',
 K:'M-70 -75 L-14 -96 -23 -14 28 -88 83 -93 10 -3 83 92 14 67 -19 20 -8 81 -67 94 Q-43 22 -70 -75Z',
 L:'M-64 -72 L-2 -103 Q-30 -25 -12 47 L72 13 45 88 -77 96 -53 61Z',
 M:'M-73 93 L-70 -99 1 -21 54 -94 83 101 31 71 21 -10 0 42 -32 -11 -19 78Z',
 N:'M-71 98 L-55 -86 -25 -99 21 6 13 -67 62 -103 51 84 19 96 -22 3 -12 72 Z',
 O:'M-62 -40 Q-36 -119 38 -83 Q89 -52 47 63 Q-33 138 -64 34Z M-19 -29 Q-31 70 4 38 Q42 -83 -19 -29Z',
 P:'M-73 -89 Q50 -104 65 -44 Q75 8 -14 33 L-1 75 -74 99 Q-35 22 -73 -89Z M-20 -50 L-13 -6 Q52 -44 -20 -50Z',
 Q:'M-57 -54 Q-19 -122 43 -75 Q74 -36 38 38 L80 99 11 70 Q-78 133 -57 -54 Z M-19 -45 Q-34 40 -8 42 L-12 10 8 19 Q35 -52 -19 -45Z',
 R:'M-77 -91 Q41 -105 60 -49 Q70 -16 10 3 Q53 24 85 94 L25 74 -19 19 -8 78 -69 97 Q-38 25 -77 -91Z M-22 -52 L-17 -10 Q50 -47 -22 -52Z',
 S:'M63 -38 Q-30 -65 -12 -30 L45 -6 Q115 84 -56 93 L-76 31 Q88 70 -40 8 Q-107 -47 1 -93 L71 -88 Z',
 T:'M-78 -92 Q-18 -81 78 -99 L54 -43 23 -51 35 80 -42 100 Q-12 50 -28 -46 L-63 -32Z',
 U:'M-73 -87 L-12 -98 Q-40 96 10 33 L9 -66 69 -92 46 61 Q-82 155 -61 -33Z',
 V:'M-78 -94 L-19 -79 2 17 20 -83 80 -102 16 81 -32 96 Z',
 W:'M-81 -98 L-37 -72 -25 4 1 -32 26 6 30 -73 76 -99 49 90 9 73 0 34 -30 95 -56 77Z',
 X:'M-80 -98 L-15 -78 3 -29 35 -92 82 -82 22 -3 71 98 18 79 -5 29 -41 94 -79 79 -30 -4 Z',
 Y:'M-75 -99 L-22 -82 1 -28 32 -95 81 -86 20 9 33 73 -42 101 -27 13Z',
 Z:'M-68 -72 L74 -96 54 -49 -7 42 73 13 48 80 -78 97 -59 47 4 -37 -44 -24Z'
 };
 function brushPath(letter,cut){
  let d=hand[letter];if(!d)return null;
  if(cut)d=d.replace(/Q(-?\d+) (-?\d+) (-?\d+) (-?\d+)/g,(_,a,b,c,e)=>'L'+Math.round(.65*a+.35*c)+' '+Math.round(.65*b+.35*e)+' '+c+' '+e);
  return new Path2D(d)
 }
 function mural(x,a,ink){
  const n=edition,round=[9,14,18,19].includes(n),blocks=n===6,cut=[4,5,10,12,15,17,20,22].includes(n),ribbon=n===3||n===16||n===21;
  const step=round?153:blocks?145:132,span=step*a.length;
  x.save();x.scale(Math.min(1.95,1070/Math.max(1,span)),blocks?1.84:ribbon?1.3:1.55);
  x.lineJoin=round?'round':'miter';x.miterLimit=2.3;
  const draw=(k,pass)=>{
   const ch=a[k];if(!ch.trim())return;
   const q=(k+.5)/a.length-.5,side=k%2?-1:1;
   let key=ch.normalize('NFD')[0],path=brushPath(key,cut);
   x.save();x.translate(q*span,blocks?0:ribbon?20*Math.sin(q*7):side*(round?5:12)+Math.cos(k+n)*6);
   if(!blocks){
    x.rotate(n===1?-q*.4:round?.055*side:side*(cut?.14:.095));
    x.transform(1,ribbon?side*.18:0,collection[n][5]+(ribbon?-.19:0),1,0,0);
    if(k===0||k===a.length-1)x.scale(1.05,round?1.02:1.14)
   }
   if(blocks||round||!path){
    path=null;x.font=blocks?'900 205px "Arial Black",Arial,sans-serif':'900 198px F,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle'
   }
   const line=(c,w)=>{x.strokeStyle=c;x.lineWidth=w+(path?0:round?18:12);if(path)x.stroke(path);else x.strokeText(ch,0,0,137)};
   const face=c=>{x.fillStyle=c;if(path)x.fill(path,'evenodd');else{x.fillText(ch,0,0,137);line(c,.5)}};
   let grad=x.createLinearGradient(0,-95,0,100);
   const p=n===5?[topInk,'#fc2dbd','#6dffb0','#ff8433',baseInk]:[topInk,ink,baseInk];
   if(n===10||n===20){grad.addColorStop(0,topInk);grad.addColorStop(.31,topInk);grad.addColorStop(.33,ink);grad.addColorStop(.55,ink);grad.addColorStop(.57,'#ff8528');grad.addColorStop(.79,'#ff8528');grad.addColorStop(.81,baseInk);grad.addColorStop(1,baseInk)}
   else {grad.addColorStop(0,p[n===5?k%5:0]);grad.addColorStop(.5,p[n===5?(k+1)%5:1]);grad.addColorStop(1,p[n===5?(k+2)%5:2])}
   if(pass===0){
    if(depth){
     for(let j=extrude;j>0;j-=5){x.save();x.translate(j*.62,j);line(shadowInk,thick*1.35+edgeWidth);face(shadowInk);x.restore()}
    }
    line(halo,thick*1.26+edgeWidth);face(halo)
   }else{
    line(outline,thick*1.14);face(pigmentFor(x,k,chrome?silver(x,-95,95):fade?grad:ink));
    if(path&&shine){line('#ffffff85',2.2)}
    if(path)x.clip(path,'evenodd');
    if(round){
     for(let m=0;m<6;m++){
      x.fillStyle=m%2?topInk+'95':baseInk+'9a';x.beginPath();x.arc(-48+(29*m+17*k)%94,-46+(23*m+7*k)%100,3+(m*11+k*9)%10,0,7);x.fill()
     }
    }else if(path){
     x.fillStyle='#ffffff38';x.fill(new Path2D('M-108 -87 L84 -119 -91 -12Z M-102 21 L112 -28 -115 47Z'));
     x.fillStyle='#13052836';x.fill(new Path2D('M-77 78 L72 32 30 82 -72 103Z'));
     if(n===15||n===22){
      x.fillStyle=k%2?'#b9c9d4':bubbleInk;x.fill(new Path2D('M-77 -95L75 12 77 51 -76 -44Z'));
      for(let j=-70;j<20;j+=11){x.strokeStyle=outline;x.lineWidth=3;x.beginPath();x.moveTo(j,7);x.lineTo(j-35,65);x.stroke()}
     }
    }
    if(shine){x.strokeStyle='#ffffffc7';x.lineWidth=3;x.lineCap='round';x.beginPath();x.moveTo(-44,-36);x.quadraticCurveTo(-45,-65,-18,-65);x.stroke()}
   }
   x.restore();
   if(pass===1&&key!==ch&&hand[key]){
    x.save();x.translate(q*span,-121);x.strokeStyle=outline;x.lineWidth=14;const d=ch==='Ñ'?'M-28 0 Q-17 -12 0 -4 T30 -8':ch==='Ü'?'M-20 0h8M14 0h8':'M-14 3L17 -13';x.stroke(new Path2D(d));x.strokeStyle=ink;x.lineWidth=7;x.stroke(new Path2D(d));x.restore()
   }
  };
  if(!round&&!blocks){
   for(let j=0;j<a.length;j++){
    if(!a[j].trim())continue;
    x.save();x.translate((j-(a.length-1)/2)*step,0);x.scale(j%2?-1:1,1);
    const fin=new Path2D(ribbon?'M-31 -37 Q-121 -190 81 -73 Q-54 -104 -31 -37Z':'M-29 -31L-99 -126 -60 -107 -71 -146 34 -49Z');
    x.strokeStyle=outline;x.lineWidth=7;x.stroke(fin);x.fillStyle=shadowInk;x.fill(fin);x.restore()
   }
  }
  for(let pass=0;pass<2;pass++)a.forEach((v,k)=>draw(k,pass));
  if(weave||ribbon){
   for(let j=1;j<a.length;j++){
    if(!a[j-1].trim()||!a[j].trim())continue;
    x.save();x.translate((j-a.length/2)*step,0);x.scale(j%2?1:-1,1);
    const band=new Path2D(ribbon?'M-109 88 Q-82 -9 114 -53 Q-20 -9 -78 62 L-57 52Z':'M-73 71 Q-6 33 46 -57 L33 -14 73 -35 Q18 18 -48 60Z');
    x.strokeStyle=outline;x.lineWidth=6;x.stroke(band);x.fillStyle=ink;x.fill(band);x.restore()
   }
  }
  if(n===16||n===1||n===17){
   const w=Math.min(span*.56,span/2+68);x.beginPath();x.moveTo(-w,137);x.quadraticCurveTo(-w*.1,64,w,121);x.lineTo(w-33,144);x.quadraticCurveTo(0,88,-w,137);x.closePath();x.strokeStyle=outline;x.lineWidth=7;x.stroke();x.fillStyle=ink;x.fill()
  }
  x.restore()
 }
 function writer(x,str){
  const letters=Array.from(str.toUpperCase()),w=letters.length*50;if(!w)return;
  x.save();x.scale(Math.min(4,1190/(w+85)),Math.min(4,1420/(w+80)));x.transform(1,-.065,-.19,1,0,0);
  x.translate(-w/2,-36);
  x.lineJoin='round';x.lineCap='round';
  for(const [color,width] of [[halo,22],[outline,15],[fill,8],['#ffffff',1.3]]){
   x.strokeStyle=color;x.lineWidth=width;
   letters.forEach((v,i)=>{
    x.save();x.translate(i*50,i%2?4:0);x.rotate(i%2?.06:-.06);if(width===8)x.strokeStyle=pigmentFor(x,i,color,0,60);
    const d=pen[v.normalize('NFD').charCodeAt(0)-65];
    if(d){x.stroke(new Path2D(d));if(v==='Ñ')x.stroke(new Path2D('M6 -11q8 -8 16 -2t16 -2'))}
    else{x.font='italic 54px sans-serif';x.strokeText(v,0,56,40)}
    x.restore()
   });
   x.beginPath();x.moveTo(-8,88);x.quadraticCurveTo(w*.37,69,w+18,79);x.lineTo(w*.72,97);x.stroke()
  }
  x.restore()
 }
 function bullet(x,str,variant=55){
  const letters=Array.from(str.toUpperCase());if(!letters.length)return;
  const gem=variant===56,stencil=variant===57,wire=variant===58;
  const paths={
   C:'M0 9L9 0H61L70 9V37H44V22H26V78H44V62H70V91L61 100H9L0 91Z',
   F:'M0 0H70V23H26V41H60V63H26V100H0Z',
   H:'M0 0H26V38H44V0H70V100H44V62H26V100H0Z',
   J:'M5 0H70V91L61 100H9L0 91V60H25V78H44V23H5Z',
   K:'M0 0H26V36L44 0H70L47 48L70 100H43L26 61V100H0Z',
   Q:'M0 9L9 0H61L70 9V84L62 92L70 100H9L0 91ZM26 22V78H36L31 66H44V22Z',
   S:'M0 9L9 0H61L70 9V31H44V22H26V40H61L70 49V91L61 100H9L0 91V69H26V78H44V61H9L0 52Z',
   V:'M0 0H25L35 67L45 0H70L52 100H18Z',
   W:'M0 0H21V53L31 22H39L49 53V0H70V100H46L35 65L24 100H0Z',
   X:'M0 0H26L35 25L44 0H70L49 50L70 100H44L35 75L26 100H0L21 50Z',
   Y:'M0 0H26L35 33L44 0H70L48 61V100H22V61Z',
   Z:'M0 0H70V23L31 77H70V100H0V77L39 23H0Z',
   A:'M0 100V9L8 0H62L70 9V100H44V70H26V100ZM26 22V48H44V22Z',
   D:'M0 0H54L70 15V85L54 100H0ZM26 23V77H44V23Z',
   E:'M0 0H70V23H26V39H60V60H26V77H70V100H0Z',
   M:'M0 100V0H24L35 35L46 0H70V100H49V47L39 78H31L21 47V100Z',
   N:'M0 100V0H24L47 50V0H70V100H47L23 51V100Z',
   P:'M0 0H62L70 8V58L62 66H26V100H0ZM26 21V45H45V21Z',
   R:'M0 100V0H62L70 8V51L58 62L70 100H44L33 66H26V100ZM26 21V44H45V21Z',
   I:'M0 0H70V22H48V78H70V100H0V78H22V22H0Z',
   G:'M70 33H44V22H26V78H45V61H35V42H70V92L62 100H8L0 92V8L8 0H62L70 8Z',
   U:'M0 0H26V77H44V0H70V91L61 100H9L0 91Z',
   T:'M0 0H70V24H48V100H22V24H0Z',
   O:'M0 9L9 0H61L70 9V91L61 100H9L0 91ZM26 22V78H44V22Z',
   L:'M0 0H26V76H70V100H0Z',
   B:'M0 0H61L70 8V42L61 49L70 57V92L61 100H0ZM26 20V40H45V20ZM26 60V80H45V60Z'
  };
  x.save();const width=letters.length*78-8;
  x.scale(1360/(width+32),Math.min(5,1500/(width+32)));x.translate(-width/2,-52);
  const metalFill=x.createLinearGradient(0,0,0,100);
  ['#ffffff','#ccd2db','#f5f7fa','#888f9a','#dfe4eb','#b4bbc6'].forEach((col,i)=>metalFill.addColorStop([0,.31,.49,.5,.75,1][i],col));
  if(stencil)x.transform(1,0,-.17,1,9,0);
  x.lineJoin='round';x.font='1000 135px Arial Black,Arial,sans-serif';x.textAlign='center';
  function pass(col,line,dx,dy){
   x.save();x.translate(dx,dy);x.fillStyle=x.strokeStyle=col;x.lineWidth=line||1;
   letters.forEach((ch,i)=>{if(!line||wire&&line===3)x.fillStyle=x.strokeStyle=pigmentFor(x,i,col,0,100);if(paths[ch]){const path=new Path2D(paths[ch]);if(line)x.stroke(path);else{
      x.fill(path,'evenodd');
      if(gem){
       x.save();x.clip(path,'evenodd');
       x.lineJoin='bevel';x.strokeStyle='#02204380';x.lineWidth=9;x.stroke(path);
       x.translate(1,1.8);x.strokeStyle='#ffffffb0';x.lineWidth=2;x.stroke(path);
       x.fillStyle='#ffffff60';x.beginPath();x.moveTo(-2,1);x.lineTo(68,1);x.lineTo(4,14);x.fill();x.restore()
      }
      if(stencil){x.save();x.fillStyle=outline;x.fillRect(0,46,70,6);x.fillRect(33,0,4,100);x.restore()}
    }}
    else if(ch!==' '){x.save();x.scale(68/Math.max(1,x.measureText(ch).width),1);const cx=35*x.measureText(ch).width/68;if(line)x.strokeText(ch,cx,99);else{x.fillText(ch,cx,99);x.lineWidth=4;x.strokeText(ch,cx,99)}x.restore()}
    x.translate(78,0)
   });x.restore()
  }
  const edge=Math.max(2,edgeWidth*.48),stroke=Math.max(3,thick*.34);
  pass(halo,stroke+edge*2,3,5);pass(halo,stroke+edge*2,0,0);
  if(depth)pass(shadowInk,stroke+2,extrude/8,extrude/5);pass(outline,stroke,0,0);
  if(gem){
    const crystal=x.createLinearGradient(0,0,0,100);
    [topInk,'#efffff',fill,baseInk,fill,baseInk].forEach((col,i)=>crystal.addColorStop([0,.12,.43,.51,.53,1][i],col));
    if(depth)for(let k=9;k>0;k--)pass(shadowInk,stroke,k*.56,k);
    pass(outline,stroke,0,0);pass('#f1ffff',2.4,0,0);pass(chrome?metalFill:fade?crystal:fill,0,0);
   }else if(wire){pass(outline,1,0,0);pass(fill,3,0,0);pass('#fff',.8,0,0)}
   else {if(shine)pass('#fff',1.8,0,0);if(mixed&&!chrome&&fade){const grad=x.createLinearGradient(0,0,0,100);grad.addColorStop(0,topInk);grad.addColorStop(.5,fill);grad.addColorStop(1,baseInk);pass(grad,0,0)}else pass(chrome?metalFill:fill,0,0)}x.restore()
 }
 // Two hand-drawn alphabets, with a continuous keyline around the assembled word.
 const throwForms={
 A:'M-75 63Q-54 -92 5 -96Q63 -105 76 63Q77 100 19 87L13 57H-11Q-19 108 -69 84Z M-8 12H10L1 -33Z',
 B:'M-69 -62Q-50 -106 26 -90Q99 -78 48 -7Q108 66 35 88Q-22 105 -69 78Z M-13 -50V-17Q25 -43 -13 -50Z M-13 18V51Q29 36 -13 18Z',
 C:'M66 -66Q80 -25 39 -19Q-1 -54 -6 -3Q-6 44 43 12Q96 29 59 74Q-5 116 -53 66Q-99 4 -48 -67Q3 -117 66 -66Z',
 D:'M-67 -76Q4 -119 56 -55Q102 4 54 62Q9 112 -68 81Q-50 13 -67 -76Z M-9 -34V38Q35 -3 -9 -34Z',
 E:'M60 -85Q86 -66 62 -36L-1 -29L47 -19Q70 0 42 21L-1 27L63 37Q83 68 55 88Q-28 107 -61 75L-65 -65Q-42 -104 60 -85Z',
 F:'M-64 -72Q-39 -110 64 -84Q83 -58 56 -32L0 -29L46 -18Q69 11 42 30H-3Q16 110 -62 85Z',
 G:'M59 -76Q93 -41 40 -21Q-11 -62 -12 7Q-5 59 15 30Q-21 -10 68 -7L66 74Q16 112 -39 78Q-91 45 -68 -31Q-43 -115 59 -76Z',
 H:'M-72 -71Q-45 -112 -10 -79V-24H12V-76Q49 -110 70 -70L66 77Q35 106 9 77V28H-12L-7 80Q-50 108 -70 71Z',
 I:'M-53 -72Q-29 -109 36 -87Q66 -77 50 -43L33 -30L34 36Q72 55 48 81Q-14 110 -55 79Q-74 55 -32 33L-33 -30Q-61 -38 -53 -72Z',
 J:'M-41 -78Q18 -111 66 -75L61 44Q46 108 -39 87Q-92 65 -53 6Q-30 -9 -8 19L-5 -31Q-63 -32 -41 -78Z',
 K:'M-65 -72Q-40 -114 -10 -76V-25Q36 -128 69 -70L34 -4Q100 71 50 91Q19 98 -9 36Q2 109 -66 81Z',
 L:'M-63 -77Q-17 -111 0 -68V26Q89 8 64 79Q14 107 -65 79Z',
 M:'M-76 73L-74 -68Q-56 -119 1 -53Q58 -119 76 -60L76 75Q42 108 25 77L23 10Q-3 68 -24 9L-22 78Q-51 108 -76 73Z',
 N:'M-69 72L-70 -67Q-53 -120 -8 -71L15 -18Q-1 -111 60 -85Q80 -76 70 66Q46 117 7 70L-16 21Q-2 118 -69 72Z',
 O:'M-72 -4Q-70 -104 5 -96Q82 -90 74 9Q71 99 -5 94Q-77 91 -72 -4Z M-9 -27Q-22 38 6 30Q23 -31 -9 -27Z',
 P:'M-70 -61Q-41 -107 30 -89Q88 -72 67 -8Q58 27 -6 33Q17 104 -52 91Q-79 84 -59 15Z M-13 -48L-8 -10Q35 -30 -13 -48Z',
 R:'M-68 -65Q-39 -110 35 -86Q101 -54 41 11Q109 85 43 92Q17 95 -8 41Q2 112 -66 81Z M-11 -49V-12Q31 -37 -11 -49Z',
 S:'M63 -76Q88 -31 35 -30Q-32 -54 12 -23Q100 11 56 70Q12 113 -60 80Q-89 29 -41 25Q29 55 -13 19Q-105 -17 -53 -76Q-9 -112 63 -76Z',
 T:'M-71 -73Q-2 -111 70 -77Q91 -29 34 -30L35 75Q5 111 -32 80L-31 -28Q-89 -23 -71 -73Z',
 U:'M-70 -68Q-47 -115 -8 -77L-11 20Q-4 49 12 23L11 -77Q42 -111 71 -74L69 40Q58 107 -13 92Q-85 89 -68 -5Z',
 V:'M-76 -67Q-54 -117 -15 -73L2 13L20 -74Q55 -112 77 -65L35 77Q3 111 -34 75Z',
 W:'M-78 -71Q-47 -111 -28 -77L-25 -9Q0 -62 26 -6L25 -78Q55 -110 79 -71L71 67Q49 117 0 64Q-55 119 -72 64Z',
 X:'M-69 -59Q-56 -120 0 -52Q53 -118 72 -61L35 0Q108 86 43 91Q19 88 0 49Q-39 121 -74 72L-35 3Z',
 Y:'M-71 -64Q-41 -120 1 -36Q47 -123 73 -63L34 20V77Q0 110 -33 77V18Z',
 Z:'M-61 -80Q0 -111 65 -77Q93 -49 5 31Q92 6 62 81Q-13 108 -66 76Q-88 47 -4 -33Q-91 -14 -61 -80Z'
 };
 throwForms.Q=throwForms.O+' M26 55L77 87Q65 110 17 89Z';
 function pieceStyle(x,str,soft,ink){
  const chars=Array.from(str.toUpperCase()),step=soft?127:133;
  x.save();x.scale(Math.min(1.86,1140/(chars.length*step+110)),1.54);
  x.lineJoin=soft?'round':'miter';x.miterLimit=2.1;
  const pigment=x.createLinearGradient(0,-110,0,105);
  pigment.addColorStop(0,topInk);pigment.addColorStop(.51,ink);pigment.addColorStop(1,baseInk);
  const shapes=chars.map((v,i)=>{
   const key=v.normalize('NFD')[0],d=(soft?throwForms:hand)[key];
   return d?new Path2D(d+(v==='Ñ'?' M-43 -102Q-29 -137 4 -118Q20 -109 41 -132L37 -105Q22 -87 -7 -99Q-29 -110 -43 -92Z':'')):null
  });
  const pass=(layer,dx,dy)=>{
   shapes.forEach((shape,i)=>{
    const dir=i%2?1:-1,q=i-(chars.length-1)/2;
    x.save();x.translate(q*step+dx,dy+dir*(soft?4:9));x.rotate(dir*(soft?.052:.088));
    x.transform(1,soft?0:-.055,soft?-.08:-.25,1,0,0);
    x.font='900 198px F,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';
    function line(color,width){x.strokeStyle=color;x.lineWidth=width;shape?x.stroke(shape):x.strokeText(chars[i],0,0,132)}
    function face(color){x.fillStyle=color;shape?x.fill(shape,'evenodd'):x.fillText(chars[i],0,0,132)}
    if(layer===0){line(halo,thick+edgeWidth*2);face(halo)}
    if(layer===1){line(shadowInk,thick);face(shadowInk)}
    if(layer===2){
     line(outline,thick);face(pigmentFor(x,i,chrome?silver(x,-100,100):fade?pigment:ink));
     if(shine&&shape){
      x.save();x.clip(shape,'evenodd');x.translate(1.5,3);
      line('#fff5d994',3.3);x.restore()
     }
    }
    x.restore()
   })
  };
  const z=depth?extrude:0;
  pass(0,z*.55,z);pass(0,0,0);
  if(depth)for(let k=z;k>0;k-=4)pass(1,k*.55,k);
  pass(2,0,0);x.restore()
 }

 function streetType(x,str,kind,ink){
  const chars=Array.from(str.toUpperCase()),round=kind===60,slab=kind===61,blade=kind===62,neon=kind===63;
  const advance=round?153:slab?148:blade?124:neon?135:143;
  x.save();x.scale(Math.min(2.15,1120/(advance*chars.length+90)),1.54);
  x.lineJoin=round||neon?'round':'bevel';x.lineCap=round||neon?'round':'butt';
  const face=x.createLinearGradient(0,-100,0,100);
  face.addColorStop(0,mixed?topInk:'#fff');face.addColorStop(.38,ink);face.addColorStop(1,mixed?baseInk:ink);
  function stroke(col,weight,shift=0){
   chars.forEach((v,j)=>{
    if(!v.trim())return;
    const pos=j-(chars.length-1)/2,k=j%2?1:-1;
    x.save();x.translate(pos*advance+shift*.6,shift+(slab?0:blade?16*k:round?-23*Math.cos(pos*.86):9*k));
    if(blade){x.rotate(k*.17);x.transform(1,-.12,-.39,1,0,0)}
    else if(round){x.rotate(k*.11);x.scale(1,.92)}
    else if(!slab){x.transform(1,neon?0:k*.12,neon?-.21:.2,1,0,0)}
    x.strokeStyle=arguments[3]?pigmentFor(x,j,col):col;x.lineWidth=weight;
    const path=glyphs[v.normalize('NFD')[0]];
    if(path){
     x.stroke(new Path2D(path));
     if(slab)x.stroke(new Path2D('M-62 -76H-6M6 76H65'));
     if(blade)x.stroke(new Path2D(k===1?'M-42 -63L-86 -111M18 56L75 98':'M37 -68L81 -113M-42 55L-87 105'));
     if(v==='Ñ')x.stroke(new Path2D('M-29 -122q15 -12 29 0t29 0'))
    }else{x.font='900 170px sans-serif';x.textAlign='center';x.textBaseline='middle';x.strokeText(v,0,0,112)}
    x.restore()
   })
  }
  const weight=round?64:neon?22:slab?42:blade?34:37;
  if(depth)for(let k=extrude;k>0;k-=6)stroke(shadowInk,weight+thick+edgeWidth,k);
  stroke(halo,weight+thick+edgeWidth*2);stroke(outline,weight+thick);
  stroke(chrome?silver(x,-100,100):fade?face:ink,weight,0,true);
  if(neon||shine&&kind===64)stroke(neon?'#fff':outline,neon?6:9);
  if(round&&shine)stroke('#ffffff8c',5,-9);
  x.restore()
 }
 let contourMask;
 // Trace only exposed edges of painted lettering, before flares and ornaments.
 function paintCloud(canvas,ink,amount){
  if(!contourMask){contourMask=document.createElement('canvas');contourMask.width=360;contourMask.height=180}
  const mask=contourMask.getContext('2d',{willReadFrequently:true});
  mask.clearRect(0,0,360,180);mask.drawImage(canvas,0,0,360,180);
  const alpha=mask.getImageData(0,0,360,180).data;
  const edge=[];
  function scan(u,v,dx,dy,count){
   for(let i=0;i<count;i++,u+=dx,v+=dy){
    if(alpha[4*(360*v+u)+3]<145)continue;
    edge.push([u*4+2,v*4+2,dx,dy]);break
   }
  }
  for(let i=0;i<360;i+=2){scan(i,0,0,1,180);scan(i,179,0,-1,180)}
  for(let j=0;j<180;j+=2){scan(0,j,1,0,360);scan(359,j,-1,0,360)}
  if(!edge.length)return;
  let seed=15731;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(let i=edge.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[edge[i],edge[j]]=[edge[j],edge[i]]}
  const dots=[],scale=Math.min(1,edge.length/300)*amount;
  // Every disc intersects the actual ink. Smaller lobes fill the gaps between large ones.
  for(const [u,v,dx,dy] of edge){
   const r=(16+random()**1.5*48)*scale;
   const inset=r*(.02+random()*.32),cx=u+dx*inset,cy=v+dy*inset;
   if(dots.some(([a,b,s])=>(cx-a)**2+(cy-b)**2<(.69*(s+r))**2))continue;
   dots.push([cx,cy,r])
  }
  const x=canvas.getContext('2d');
  x.save();x.scale(canvas.width/1440,canvas.height/720);
  x.globalCompositeOperation='destination-over';
  const rgb=[1,3,5].map(i=>parseInt(ink.slice(i,i+2),16));
  const tone=k=>'rgb('+rgb.map(v=>Math.round(k>0?v+(255-v)*k:v*(1+k))).join(',')+')';
  function dot(u,v,r,col){x.fillStyle=col;x.beginPath();x.arc(u,v,r,0,Math.PI*2);x.fill()}
  x.lineCap='round';
  for(const [u,v,r] of dots){
   if(r>30&&random()<.4){
    x.beginPath();x.arc(u,v,r*.8,3.8,4.52);x.lineWidth=r*.08;x.strokeStyle='#ffffffad';x.stroke()
   }
   const shade=x.createLinearGradient(u,v-r,u,v+r),hue=random()*.24-.14;
   shade.addColorStop(0,tone(hue+.17));shade.addColorStop(1,tone(hue-.12));
   dot(u,v,r,shade)
  }
  for(const [u,v,r] of dots)dot(u,v,r+4*scale,tone(-.53));
  for(const [u,v,r] of dots)dot(u,v,r+6*scale,tone(.47));
  x.restore()
 }
  // Urban Collection: original editable glyph geometry, stable style IDs 68–77.
 function urbanPiece(x,str,s,ink){
  const k=s-68,chars=Array.from(str.toUpperCase()),round=k===1||k===2,sharp=k===0||k===5||k===7;
  const step=[117,136,140,125,135,143,118,134,137,142][k],span=step*chars.length;
  x.save();x.scale(Math.min(2.15,1120/Math.max(1,span+80)),[1.60,1.52,1.56,1.72,1.52,1.54,1.67,1.57,1.53,1.58][k]);
  x.lineJoin=round?'round':'bevel';x.lineCap=round?'round':'square';x.miterLimit=3;
  const palettes=[
   ['#dfff3a','#83ee00','#238200','#12dff7','#f818a4'],
   ['#f9fcff','#a2aec4','#181c31','#c5ccdf','#fff'],
   ['#fff0d4','#ffb18e','#e66b78','#ff8691','#822b47'],
   ['#e7c2ff','#7038a1','#2c124a','#edc267','#d087ff'],
   ['#fff66b','#ffcf04','#ff8a00','#00d6ee','#ff229c'],
   ['#bcf7ff','#11b4e9','#07548c','#ff704a','#143f69'],
   ['#fffaf0','#ff322c','#b31314','#ed2020','#fff'],
   ['#fff3a3','#fa4514','#9d1300','#97efff','#00a6df'],
   ['#fff6b8','#ffca43','#9b5100','#ffdf6e','#fff4ae'],
   ['#ffe153','#ff8717','#e83d13','#00c7c9','#f62cc7']
  ][k];
  const items=chars.map((ch,j)=>{
   const key=ch.normalize('NFD')[0],src=k===2?throwForms[key]:k===1?hand[key]:k===5||k===4||k===8||k===9?coast[key]:hand[key];
   let shape=src?new Path2D(src):null;
   if(sharp&&k!==5&&src)shape=brushPath(key,true)||shape;
   if(k===3&&glyphs[key]){
    const gothic={
     D:'M-59 -89L-29 -98 -5 -79 30 -79 59 -39 46 37 10 77 -53 98 -32 63 -32 -54 -53 -73Z M-5 -54V50L14 38 25 -29 12 -52Z',
     R:'M-61 -77L-34 -99 -9 -78 19 -91 58 -57 45 -7 17 8 61 74 40 95 3 48 -10 26 -11 68 -35 91 -62 79 -36 57 -36 -57Z M-10 -52V-9L20 -28 19 -48Z',
     E:'M-62 -76L-37 -99 -9 -80 60 -92 39 -56 7 -67 -9 -53 -9 -15 42 -26 27 6 -9 14 -9 58 51 39 62 70 21 91 -60 87 -35 63 -35 -52Z',
     A:'M-71 77L-38 51 -17 -65 10 -99 38 -71 57 53 76 72 42 98 18 76 13 33 -19 40 -27 73 -48 97Z M-14 8L10 3 4 -44Z',
     M:'M-72 -75L-44 -99 -19 -75 1 -98 25 -72 48 -94 75 -74 61 -55 61 57 78 76 53 96 24 74 34 55 34 -50 12 -28 12 70 -10 91 -31 69 -18 50 -18 -49 -39 -29 -39 55 -24 75 -51 96 -77 76 -63 58 -63 -55Z',
     N:'M-75 -76L-44 -99 -16 -77 28 24 28 -55 13 -75 45 -99 73 -75 56 -54 56 73 35 96 -1 61 -36 -16 -36 55 -18 76 -49 97 -77 76 -60 54Z',
     O:'M-69 -52L-36 -93 20 -95 67 -53 62 51 25 96 -29 88 -67 53Z M-39 -44V46L-13 65 34 40 40 -44 16 -64Z',
     P:'M-62 -75L-34 -99 -10 -78 20 -91 57 -59 47 -5 16 24 -9 30 -9 58 8 76 -22 96 -60 78 -35 57 -35 -54Z M-9 -52V1L20 -23 20 -46Z',
    };
    shape=gothic[key]?new Path2D(gothic[key]):new Path2D(glyphs[key]);
    return {ch,j,shape,strokeOnly:!gothic[key],side:j%2?1:-1}
   }
   if(k===6&&glyphs[key])shape=new Path2D(glyphs[key]);
   return {ch,j,shape,strokeOnly:(k===3||k===6)&&!!glyphs[key],side:j%2?1:-1}
  });
  const transform=({j,side})=>{
   const q=j-(chars.length-1)/2;
   x.translate(q*step,side*[12,6,6,0,9,0,13,7,5,8][k]);
   x.rotate(side*[.13,.08,.07,.015,.11,.015,.14,.08,.055,.10][k]);
   x.transform(1,k===6?-.12:0,[-.27,-.13,-.04,-.05,-.2,-.12,-.36,-.15,-.16,-.19][k],1,0,0);
   if(k===3)x.scale(.85,1.04);if(k===1)x.scale(.98,1+.07*Math.sin(j*2.7));
  };
  function face(p,col,weight=0){
   x.fillStyle=x.strokeStyle=col;
   if(p.strokeOnly){x.lineWidth=(k===3?31:28)+weight;x.stroke(p.shape);return}
   x.lineWidth=weight||.5;
   if(p.shape){if(weight)x.stroke(p.shape);x.fill(p.shape,'evenodd')}
   else{x.font='900 184px F,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';if(weight)x.strokeText(p.ch,0,0,125);x.fillText(p.ch,0,0,125)}
  }
  function gradient(p){
   let g=x.createLinearGradient(-55,-100,55,104);
   if(k===1||chrome){
    const c=['#424b60','#f9fdff','#8999af','#fff','#282c42','#9faec4','#f8fbff','#616b80'];
    c.forEach((v,i)=>g.addColorStop([0,.13,.25,.36,.48,.69,.83,1][i],v));
    if(k===1&&!chrome){g=x.createLinearGradient(-40,-100,55,100);g.addColorStop(0,topInk);g.addColorStop(.24,'#fff');g.addColorStop(.43,ink);g.addColorStop(.59,baseInk);g.addColorStop(.79,'#fff');g.addColorStop(1,ink)}
   }else if(k===7){
    const ice=p.j>=(chars.length-1)/2;
    const c=ice?['#ecffff','#74e6ff','#079cc9','#173e79']:['#fff6a4','#ffad1b','#ff3011','#881000'];
    if(ink!==palettes[1]){c[1]=ink;c[2]=baseInk}c.forEach((v,j)=>g.addColorStop(j/3,v));
   }else if(k===8){[topInk,'#fff9c6',ink,baseInk,'#fff0a0',ink,baseInk].forEach((v,i)=>g.addColorStop([0,.13,.25,.45,.54,.75,1][i],v))}
   else if(k===9){g.addColorStop(0,topInk);g.addColorStop(.49,ink);g.addColorStop(.51,ink);g.addColorStop(.52,baseInk);g.addColorStop(.64,baseInk);g.addColorStop(.65,ink);g.addColorStop(1,baseInk)}
   else {g.addColorStop(0,topInk);g.addColorStop(.35,ink);if(midInk)g.addColorStop(.69,midInk);g.addColorStop(1,baseInk)}
   return pigmentFor(x,p.j,fade||chrome?g:ink,-102,102)
  }
  function poly(d,col,stroke,width=2){const z=new Path2D(d);x.fillStyle=col;x.fill(z);if(stroke){x.strokeStyle=stroke;x.lineWidth=width;x.stroke(z)}}
  if(k===6){
   for(const p of items){if(!p.ch.trim())continue;x.save();transform(p);const path=p.shape;
    if(path){x.lineCap='butt';x.lineJoin='round';
     x.strokeStyle=outline;x.lineWidth=40;x.stroke(path);
     const colors=[ink,topInk,baseInk];for(let q=0;q<15;q++){x.save();x.translate(-14+q*1.95,Math.sin(q*2.1+p.j)*4);x.strokeStyle=pigmentFor(x,p.j,colors[(q+p.j)%3===0?1:0]);x.lineWidth=2+q%5;x.globalAlpha=.83+.17*Math.sin(q);x.stroke(path);x.restore()}
     for(let q=0;q<15;q++){let a=-70+(q*41+p.j*17)%140,b=-115+(q*61)%230;x.fillStyle=q%2?ink:topInk;x.globalAlpha=.58;x.fillRect(a,b,6+q%8,2+q%3)}x.globalAlpha=1;
    }else face(p,pigmentFor(x,p.j,ink),1);
    x.restore();
   }x.restore();return
  }
  // Back-to-front: full word outline then each front face; overlap is deliberate.
  for(let pass=0;pass<3;pass++)for(const p of items){
   if(!p.ch.trim()||(!pass&&!depth))continue;
   x.save();transform(p);
   if(pass===0){const z=Math.max(2,extrude);for(let n=z;n>=0;n-=5){x.save();x.translate(n*(k===5?.96:.61),n);face(p,shadowInk,thick+edgeWidth);x.restore()}}
   else if(pass===1){
    if(k===0||k===4||k===7||k===8||k===9){
     const d=p.side>0?'M-75 -51L-105 -120 -29 -87 -42 -66 92 -117 74 -78 112 -79 62 -40 67 86 103 110 30 88Z':'M-77 -80L-105 -47 -68 -39 -109 102 -30 77 13 113 34 71 112 57 77 23 84 -109 30 -69Z';
     poly(d,halo,outline,6);
    }
    if(k===0){poly(p.side>0?'M-100 -35L-45 -63 -111 -96 -48 -95 -81 -120 39 -89 15 -75 112 -54 25 -22Z':'M-113 65L-28 15 -59 67 83 92 44 108 116 138 40 124 -31 110Z',shadowInk,outline,4)}
    face(p,halo,thick+edgeWidth*2+5);face(p,outline,thick+4);
   }else{
    face(p,outline,thick);
    face(p,gradient(p),0);
    if(p.shape&&!p.strokeOnly){
     x.save();x.clip(p.shape,'evenodd');
     if(k===0||k===4||k===5||k===7||k===9){
      poly('M-115 -96L97 -111 -95 -12Z','#ffffff49');
      poly('M-115 91L103 -18 98 18 -75 110Z','#0a102d35');
     }
     if(k===5||k===7){
      for(let j=0;j<13;j++){const a=-90+(j*47+p.j*11)%180,b=-95+(j*61)%180;poly('M'+a+' '+b+'l38 -17 -11 43Z',j%3===0?'#ffffff64':j%3===1?'#0006294d':'#7efcff30','#ffffff35',1)}
     }
     if([1,2,3,6,8].includes(k)){
      for(let j=0;j<110;j++){const a=-100+(j*53+p.j*17)%200,b=-105+(j*79)%210;x.fillStyle=j%3?'#ffffff38':'#25162b27';x.fillRect(a,b,1+j%4,1+(j*3)%5)}
     }
     if(k===9){for(let j=0;j<3;j++){x.strokeStyle=j%2?halo:baseInk;x.lineWidth=4;x.beginPath();x.moveTo(-100,35+j*20);x.lineTo(105,16+j*20);x.stroke()}}
     if(shine){x.lineWidth=k===1?7:3;x.strokeStyle='#ffffffb0';x.translate(0,4);x.stroke(p.shape)}
     x.restore();
    }
    if(k===1){const g=x.createLinearGradient(-18,65,21,130);g.addColorStop(0,'#fefeff');g.addColorStop(.38,'#5d677c');g.addColorStop(.7,'#e7edf7');g.addColorStop(1,'#737e9a');if(p.j%2===0)poly('M-25 76Q-8 83 -7 111Q-4 137 8 122Q17 111 5 88L15 71Z',g,outline,2)}
    if(k===3){
     // Blackletter-style pointed finials and split hairlines.
     for(const y of [-77,74]){poly('M-15 '+(y-12)+'l15 -10 15 10 -15 20Z',halo,outline,2)}
     x.strokeStyle='#f9d999';x.lineWidth=2.2;if(p.shape)x.stroke(p.shape);
    }
    if(k===6){
     x.strokeStyle=halo;x.lineWidth=2.8;
     for(let q=0;q<7;q++){x.beginPath();x.moveTo(-70+q*7,-94+q*3);x.lineTo(-93+q*5,-111-q*2);x.stroke()}
    }
    if(shine&&k!==6&&k!==3){x.fillStyle='#fff9';x.beginPath();x.ellipse(-31,-47,13,k===1?6:3,-.48,0,7);x.fill()}
    if(p.ch==='Ñ'){x.strokeStyle=outline;x.lineWidth=12;x.stroke(new Path2D('M-35 -116Q-15 -134 0 -119T35 -126'));x.strokeStyle=ink;x.lineWidth=6;x.stroke(new Path2D('M-35 -116Q-15 -134 0 -119T35 -126'))}
   }
   x.restore()
  }
  x.restore()
 }

 function dreamPiece(c,s,str,ink){
  const cloud=bubbleChoice??backdrop;
  letterFace(c,s,str,ink,cloud);
  if(cloud&&str.trim())paintCloud(c,bubbleChoiceInk||bubbleInk,outsideSize)
 }
 function letterFace(c,s,str,ink,cloud){
  const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);x.save();x.scale(c.width/1440,c.height/720);x.translate(720,360);if(cloud)x.scale(.88,.88);
  if(s>=68&&s<=77&&edition<0){urbanPiece(x,str,s,ink);x.restore();return}
  if(s>=65&&edition<0){customPiece(x,str,s,ink);x.restore();return}
  if((s===61||s===62)&&edition<0){pieceStyle(x,str,s===61,ink);x.restore();return}
  if(s>=60&&edition<0){streetType(x,str,s,ink);x.restore();return}
  if(s===59&&edition<0){writer(x,str);x.restore();return}
  if((s>=55&&edition<0)||collection[edition]?.[0]==='Plata y rojo'){bullet(x,str,s);x.restore();return}
  if(edition>=0){mural(x,Array.from(str.toUpperCase()),ink);x.restore();return}
  const a=Array.from(str.toUpperCase()),wild=s===52,bubble=s===51||s===53,advance=bubble&&!chrome?158:141;
  x.scale(Math.min(1.95,1070/(Math.max(1,a.length)*advance)),1.54);
  x.lineJoin=bubble?'round':'miter';x.miterLimit=2.3;x.lineCap=bubble?'round':'butt';
  const grad=x.createLinearGradient(0,-95,0,102);grad.addColorStop(0,mixed?topInk:'#fff');grad.addColorStop(mixed?.49:.25,ink);grad.addColorStop(.55,ink);grad.addColorStop(1,mixed?baseInk:s===53?'#ffbfdf':outline);
  for(let pass=0;pass<4;pass++){
   if(!depth&&pass===0)continue;
   a.forEach((v,k)=>{
    let side=k%2?1:-1,shape=!bubble&&glyphs[v]?new Path2D(glyphs[v]):null;
    x.save();x.translate((k-(a.length-1)/2)*advance,side*(wild?13:6));x.rotate(side*(wild?.19:bubble?.075:.1));x.transform(1,wild?-.14:0,edition>=0?collection[edition][5]:wild?-.34:-.14,1,0,0);if(edition>=0){x.translate(0,Math.sin((k+1)*(edition+1))*9);if(edition===15)x.rotate(side*.15)}
    if(pass===0)x.translate(extrude*.65,extrude);
    const color=pass===3?pigmentFor(x,k,chrome?silver(x,-100,100):fade?grad:ink):[shadowInk,halo,outline,chrome?silver(x,-100,100):fade?grad:ink][pass];
    x.lineWidth=(shape?(wild?36:39):s===53?11:10)+[thick*2+edgeWidth*2,thick*2+edgeWidth*2,thick*2,0][pass];
    x.strokeStyle=x.fillStyle=color;
    if(pass===3&&!chrome&&bubble&&v.trim()){x.save();x.strokeStyle=outline;x.lineWidth+=6;x.font='900 198px F,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.strokeText(v,0,0,148);x.restore()}
    if(pass===3&&chrome&&whole&&shine){x.save();x.strokeStyle="#ffffff";x.lineWidth+=10;if(shape)x.stroke(shape);else{x.font="900 198px F,Arial,sans-serif";x.textAlign="center";x.textBaseline="middle";x.strokeText(v,0,0,148)}x.restore()}
    if(pass===0&&extrude>4){
     for(let step=4;step<extrude;step+=5){x.save();x.translate(-step*.65,-step);if(shape)x.stroke(shape);else{x.font='900 198px F,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.strokeText(v,0,0,148)}x.restore()}
    }
    if(shape)x.stroke(shape);else{x.font='900 198px F,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.strokeText(v,0,0,148);x.fillText(v,0,0,148)}
    if(pass===3&&v.trim()){
     if(whole&&chrome&&shine){x.save();x.lineWidth=3.5;x.strokeStyle='#fff';x.lineCap='round';x.beginPath();x.moveTo(-44,-36);x.quadraticCurveTo(-43,-69,-10,-69);x.stroke();x.restore()}
     if(wild&&shape){x.fillStyle=ink;x.fill(new Path2D(side>0?'M-50 -54L-97 -126 -21 -65Z':'M-46 47L-72 129 -16 60Z'))}
     if(shine){x.fillStyle='white';x.beginPath();x.ellipse(-31,-55,13,4,-.54,0,7);x.fill();x.beginPath();x.arc(-12,-63,3.4,0,7);x.fill()}
    }
    x.restore()
   })
  }
  if(weave){
   for(let j=1;j<a.length;j++){
    if(!a[j].trim()||!a[j-1].trim())continue;
    x.save();x.translate((j-a.length/2)*advance,0);x.scale(j%2?1:-1,1);
    const bridge=new Path2D('M-51 54 Q-8 52 15 14 L45 -33 L36 -4 L58 -18 Q27 42 -35 67 Z');
    x.lineJoin='round';x.lineWidth=9;x.strokeStyle=outline;x.stroke(bridge);x.fillStyle=fade?grad:ink;x.fill(bridge);
    x.lineWidth=3;x.strokeStyle='#ffffffaa';x.stroke(new Path2D('M-39 55 Q-6 49 15 16'));x.restore()
   }
  }
  x.restore()
 }
 let sparkle=false,glare=false;
 function glints(c){
  if(!word.trim()||(!sparkle&&!glare))return;
  const [l,t,w,h]=trim(),x=c.getContext('2d');if(w<=0||h<=0)return;
  x.save();x.globalCompositeOperation='source-atop';
  if(glare){
   const v=x.createLinearGradient(0,t,0,t+h);v.addColorStop(0,'#ffffff00');v.addColorStop(.24,'#ffffffbb');v.addColorStop(.36,'#ffffff00');v.addColorStop(.8,'#ffffff00');v.addColorStop(.86,'#ffffff77');v.addColorStop(1,'#ffffff00');x.fillStyle=v;x.fillRect(0,0,c.width,c.height)
  }
  if(sparkle){
   x.globalCompositeOperation='source-over';const px=x.getImageData(0,0,c.width,c.height).data;
   for(const f of [.17,.52,.85]){
    const u=Math.round(l+w*f);let v=Math.max(0,t);while(v<t+h&&px[(v*c.width+u)*4+3]<120)v++;
    if(v>=t+h)continue;
    x.save();x.translate(u,v+13);x.scale(.75,.95);
    const gradient=x.createRadialGradient(0,0,1,0,0,57);gradient.addColorStop(0,'white');gradient.addColorStop(1,'#ffffff00');x.fillStyle=gradient;x.fillRect(-57,-57,114,114);x.fillStyle='white';x.fill(new Path2D('M0 -47Q2 -3 39 0Q2 3 0 47Q-2 3 -39 0Q-2 -3 0 -47Z'));x.restore()
   }
  }
  x.restore()
 }
 const raw=layer(),fixed=layer(),fx=fixed.getContext('2d');
 let stamps=[],bounds,draft=false;
 function seal(){commitTag();if(rack.querySelector('.pcLayerList')?.isConnected)layerTools()}
 function trim(source=raw){
  let px=source.getContext('2d').getImageData(0,0,1440,720).data,l=1440,r=0,t=720,b=0;
  for(let j=3;j<px.length;j+=4)if(px[j]){let n=j>>2,u=n%1440,v=Math.floor(n/1440);if(u<l)l=u;if(u>r)r=u;if(v<t)t=v;if(v>b)b=v}
  return [l,t,r-l+1,b-t+1]
 }
 const trains=[[0,9,1440,559],[0,104,1440,487],[0,82,1440,481],[0,170,1440,443],[0,123,1440,492],[0,104,1440,352],[0,0,1440,720],[0,0,1440,720],[92,114,1256,535],...[[0,80,1440,468],[32,64,1328,452],[96,216,1296,232],[8,44,1416,464],[124,136,1312,408],[40,344,1368,112],[300,144,840,344],[312,140,836,324],[464,104,912,368]]];
 let autograph=0,lights=[false,false,false],radius=1;
 const pen=['M-2 64L27 -7L43 65M0 39L52 28','M8 3L6 65M-4 12Q58 -18 13 30Q77 34 3 65','M45 6Q14 -9 3 46Q1 75 47 44','M7 3L12 67M-3 2Q82 12 3 64','M48 1L4 10L32 27L1 58L51 48','M9 65L7 6L53 -2M-3 35L41 24','M45 6Q8 -6 3 50Q3 77 44 31L22 35M44 31L50 68','M5 0L8 62M38 2L45 62M-2 41L52 17','M9 9L40 0M23 7L26 59M4 64L46 51','M5 11L54 0M35 7Q48 87 -2 48','M5 3L7 64M46 -3L8 34L56 61','M7 0L4 62L55 43','M0 64L7 -4L24 40L42 1L50 66','M0 64L3 -4L44 59L40 -6','M23 3C-18 25 7 92 39 48Q62 3 16 6','M5 4L12 69M-2 10Q75 -13 9 39','M23 3C-18 25 7 92 39 48Q62 3 16 6M20 39L53 70','M5 4L11 69M-1 8Q74 -9 10 34L57 62','M46 1Q-28 15 24 31T0 65','M-4 12L55 -3M21 7L30 66','M5 2Q-4 105 40 14L47 63','M0 2L15 69L48 -6','M0 3L8 65L26 27L38 65L51 -3','M1 3L49 66M47 -2L0 63','M1 4L22 33L49 -3M22 33L18 72','M-4 10L50 0L0 62L58 46M5 36L46 26'];
 function sign(x,l,t,w,h,vertical,word){
  const a=Array.from(word.trim().toUpperCase()),len=a.length*46;if(!len)return;
  x.save();x.translate(l+w*.978,t+h*.965);if(vertical)x.rotate(-Math.PI/2);
  const k=Math.min((vertical?h*.94:w*.42)/(len+60),(vertical?w*.22:h*.46)/(121+len*.06));
  x.scale(k,k);x.translate(vertical?24:-len-27,-97-len*.06);x.transform(1,-.06,-.16,1,7,len*.06);
  for(const [ink,width] of [['#140e24',15],['#fffbed',6]]){
   x.lineJoin='round';x.lineCap='round';x.lineWidth=width;x.strokeStyle=ink;
   a.forEach((v,i)=>{x.save();x.translate(i*46,i%2?4:0);let path=pen[v.normalize('NFD').charCodeAt(0)-65];if(path){x.stroke(new Path2D(path));if(v==='Ñ')x.stroke(new Path2D('M6 -11q8 -8 16 -2t16 -2'))}else{x.font='italic 54px sans-serif';x.strokeText(v,0,56,42)}x.restore()});
   x.stroke(new Path2D('M-6 85Q'+len*.48+' 63 '+(len+12)+' 73l-28 -8m28 8l-24 13'))
  }x.restore()
 }
 function details(){
  if(!word.trim())return;
  let [l,t,w,h]=bounds,x=raw.getContext('2d');
  
  lights.forEach((on,k)=>{
   if(!on)return;
   const spots=[[[.14,.33],[.5,.78],[.86,.19]],[[.2,.65],[.46,.22],[.81,.56]],[[.23,.22],[.55,.59],[.85,.78]]];
   spots[k].forEach(([u,v])=>flare(x,l+w*u,t+h*v,Math.min(w*.16,h*.3)*radius,k,1))
  });
 }
 zones.push(...[[236,96,964,532],[0,308,1440,360],[4,216,1416,476],[276,452,908,148],[432,156,568,564],[328,4,792,656],[4,216,1168,392],[320,244,856,204],[0,316,1440,348],[376,64,684,604],[0,416,1440,256],[444,368,500,180],[0,280,1440,396]]);trains.push(...[[236,96,964,532],[0,308,1440,360],[4,216,1416,476],[80,248,1288,356],[432,156,568,564],[328,4,792,656],[0,188,1296,424],[316,240,1080,212],[0,316,1440,348],[376,64,684,604],[0,416,1440,256],[444,368,500,180],[0,280,1440,396]]);
 zones.push(...[[360,96,1076,344],[192,320,1244,148],[392,48,1044,416],[380,172,1056,332],[592,76,844,348],[364,112,1072,384],[244,48,1192,428],[28,296,1408,228],[348,80,1052,412],[404,128,1032,240],[628,48,764,428],[364,124,1072,372],[508,76,928,396],[316,116,1120,360],[4,32,1432,636]]);trains.push(...[[360,96,1076,344],[192,320,1244,148],[392,48,1044,416],[380,172,1056,332],[592,76,844,348],[364,112,1072,384],[244,48,1192,428],[28,296,1408,228],[348,80,1052,412],[404,128,1032,240],[628,48,764,428],[364,124,1072,372],[508,76,928,396],[316,116,1120,360],[4,32,1432,636]]);
 zones.push([120,100,1200,520],[175,100,1080,505],[170,110,1100,475],[105,120,1160,455],[190,104,1060,400],[180,135,1080,460],[75,218,1290,375],[170,100,1110,520]);
 function place(target,img,box,at,z,full,mode=autograph,label=word){
  const [x,y,w,h]=trains[surface]||zones[surface]||zones[6],bw=box[2],bh=box[3];if(bw<1||bh<1)return;
  const [,,sw,sh]=zones[surface]||zones[6],scale=Math.min(sw/bw,sh/bh)*Math.min(z,.93)/.93,edge=Math.min(1,Math.max(0,(z-.93)/.07));
  const ww=full?w*z:Math.min(sw,bw*scale*(trains[surface]?1.32:1))*(1-edge)+w*edge,hh=full?h*z:Math.min(sh,bh*scale)*(1-edge)+h*edge;
  const l=Math.max(x,Math.min(x+w-ww,at[0]-ww/2)),top=Math.max(y,Math.min(y+h-hh,at[1]-hh/2));
  if(target===tx)center=[l+ww/2,top+hh/2];
  target.drawImage(img,...box,l,top,ww,hh);if(mode)sign(target,l,top,ww,hh,mode===2,artist.tag.trim()||label)
 }
 function compose(){fx.clearRect(0,0,1440,720);for(const v of stamps)if(!v.hidden)fx.drawImage(v.image,v.left,v.top)}
 let bubbleChoice=false,bubbleChoiceInk=null,chosenFX=null,accent='#ffd339',outsideSize=1,underlay;
 const fxList=[['bubbles','Pompas','Bubbles'],['crown','Corona','Crown'],['stars','Estrellas','Stars'],['splash','Spray','Spray'],['arrows','Flechas','Arrows'],['electric','Rayos','Bolts'],['drips','Goteo','Drips'],['web','Telaraña','Web'],['moon','Luna','Moon'],['wings','Alas','Wings'],
 ['flames','Llamas','Flames'],['ice','Cristales','Ice shards'],['smoke','Humo 3D','3D smoke'],['chain','Cadenas','Chains'],
 ['comic','Explosión cómic','Comic burst'],['multisplash','Manchas multicolor','Multicolour splash'],['galaxy','Galaxia','Galaxy'],['swirls','Remolinos','Swirls'],
 ['cracks','Grietas','Cracks'],['halftone','Semitonos','Halftone'],['diamonds','Diamantes','Diamonds'],['holo','Holográfico','Holographic']];
 function activeFX(){return chosenFX||new Set(effect==='none'?[]:[effect])}
 function exterior(){
  const set=activeFX();
  if(!word.trim()||!set.size||bounds[2]<1)return;
  underlay ||=layer();const t=underlay.getContext('2d'),x=raw.getContext('2d');
  t.clearRect(0,0,1440,720);t.drawImage(raw,0,0);x.clearRect(0,0,1440,720);
  const [l,y,w,h]=bounds,ratio=Math.min(1,1050/w,365/h),W=w*ratio,H=h*ratio;
  x.save();x.translate(720,360);
  const unit=Math.min(1,H/200,W/260)*outsideSize;
  const a=W/2,b=H/2;
  x.lineJoin='round';x.lineCap='round';
  function disk(u,v,r,col){x.fillStyle=col;x.beginPath();x.arc(u,v,r,0,7);x.fill()}
  function badge(path,col){
   x.lineWidth=11;x.strokeStyle='#120e2c';x.stroke(path);x.fillStyle=col;x.fill(path);x.lineWidth=3;x.strokeStyle='#ffffffcf';x.stroke(path)
  }
  function at(u,v,angle,fn){x.save();x.translate(u,v);x.rotate(angle);x.scale(unit,unit);fn();x.restore()}
  if(set.has('splash'))for(let i=0;i<165;i++){
   const k=i*2.39996,dist=(20+i*43%106)*unit;
   const u=Math.sin(k),v=Math.cos(k),f=1/Math.max(Math.abs(u),Math.abs(v));
   disk(u*f*(a+dist),v*f*(b+dist*.86),unit*(2+i*19%10),i%4?accent:'#fff')
  }
  if(set.has('web')||set.has('moon')){
   x.save();x.scale((a+100*unit)/655,(b+85*unit)/222);
   if(set.has('web'))specialDecor(x,'web',accent);
   if(set.has('moon')){x.translate(42,-30);specialDecor(x,'moon',accent)}
   x.restore()
  }
  if(set.has('drips'))for(let j=0;j<13;j++){
   const u=(j/12-.5)*W,r=unit*(5+j%5),v=b+unit*(48+j*51%80);
   x.strokeStyle=accent;x.lineWidth=r*1.35;x.beginPath();x.moveTo(u,b*.42);x.lineTo(u,v);x.stroke();disk(u,v,r,accent)
  }
  for(const side of [-1,1]){
   x.save();x.scale(side,1);
   if(set.has('wings'))at(a-8,0,0,()=>badge(new Path2D('M-28 33Q26 -68 139 -83Q128 -46 74 -23L117 -28Q92 10 55 15L86 21Q54 59 -28 60Z'),accent));
   if(set.has('arrows'))at(a-3,b*.56,.22,()=>badge(new Path2D('M-90 -21H62V-61L141 0 62 57V23H-90Z'),accent));
   if(set.has('electric'))at(a-12,-b*.63,-.23,()=>badge(new Path2D('M-50 13L75 -76 50 -26 144 -69 12 55 31 1 -42 62Z'),accent));
   if(set.has('stars'))for(let j=0;j<3;j++)at(a*(.42+j*.23),-b-unit*(j===1?73:39),j*.3,()=>{
    const p=new Path2D();for(let n=0;n<10;n++){const k=n*.62832,r=(n%2?16:37)*(j===1?1.12:.72);p.lineTo(r*Math.sin(k),-r*Math.cos(k))}p.closePath();badge(p,accent)
   });
   x.restore()
  }
  if(set.has('crown'))at(0,-b-6*unit,-.06,()=>{badge(new Path2D('M-86 12L-116 -95 -47 -47 0 -122 47 -47 116 -95 86 12Z'),accent);for(let i=-1;i<=1;i++)disk(i*112,i?-96:-121,11,'#fff');disk(0,-50,13,'#ec286d')});
  // New exterior artwork. Each is independently toggled; existing effect keys stay intact.
  const withUrbanDecor=(key,fn)=>{
   if(!set.has(key))return;const d=urbanDecor[key]||{},saved=accent;
   x.save();x.translate(d.x||0,d.y||0);x.rotate((d.angle||0)*Math.PI/180);x.scale(d.scale||1,d.scale||1);accent=d.color||saved;
   try{fn()}finally{accent=saved;x.restore()}
  };
  const burst=(n,r1,r2)=>{const p=new Path2D();for(let i=0;i<n*2;i++){const a=i*Math.PI/n,r=i%2?r2:r1;p.lineTo(Math.cos(a)*r,Math.sin(a)*r)}p.closePath();return p};
  const paintShape=(p,c,c2='#fff9')=>{x.fillStyle=c;x.strokeStyle='#151222';x.lineWidth=7;x.stroke(p);x.fill(p);x.strokeStyle=c2;x.lineWidth=2;x.stroke(p)};
  withUrbanDecor('flames',()=>{for(let j=0;j<5;j++)at((j-2)*a*.43,b*.9,.05*(j-2),()=>{
    const p=new Path2D('M-65 25Q-94 -24 -48 -61Q-65 -18 -33 -7Q-45 -65 0 -111Q-15 -62 12 -46Q24 -21 42 -69Q79 -36 66 8Q55 50 0 52Q-42 51 -65 25Z');
    const g=x.createLinearGradient(0,-110,0,50);g.addColorStop(0,'#ffec82');g.addColorStop(.42,accent);g.addColorStop(1,'#fb370c');paintShape(p,g,'#ffd85d');x.fillStyle='#ffec8c';x.fill(new Path2D('M-15 44Q-43 15 0 -32Q-8 -3 13 13Q29 28 15 44Z'))
  });});
  withUrbanDecor('ice',()=>{for(let side of [-1,1])at(side*a*.87,-b*.63,side*.4,()=>{
    for(let i=0;i<5;i++){x.save();x.rotate((i-2)*.31);x.translate((i-2)*20,-8);const p=new Path2D('M-18 20L-12 -42 4 -104 27 -44 30 18 2 48Z'),g=x.createLinearGradient(-18,0,30,0);g.addColorStop(0,'#d7ffff');g.addColorStop(.48,accent);g.addColorStop(1,'#0d70b8');paintShape(p,g);x.strokeStyle='#fff9';x.lineWidth=3;x.stroke(new Path2D('M4 -104L2 48M-18 20L27 -44'));x.restore()}
  });});
  withUrbanDecor('smoke',()=>{for(let side of [-1,1])at(side*a*.8,b*.36,side*.4,()=>{
    for(let i=0;i<5;i++){x.strokeStyle=i%2?accent:'#d5deef';x.globalAlpha=.72-i*.1;x.lineWidth=25-i*4;x.stroke(new Path2D('M-72 '+(36+i*8)+'C-125 -40 13 -59 2 -12S-23 74 72 -38'));}x.globalAlpha=1
  });});
  withUrbanDecor('chain',()=>{for(let side of [-1,1])at(side*a*.75,b*.77,side*.38,()=>{
    for(let i=0;i<5;i++){x.save();x.translate((i-2)*53,Math.sin(i)*10);x.rotate(i%2?.28:-.32);const p=new Path2D();p.roundRect(-41,-19,82,38,19);x.lineWidth=15;x.strokeStyle='#111827';x.stroke(p);x.lineWidth=10;x.strokeStyle=silver(x,-20,20);x.stroke(p);x.lineWidth=2;x.strokeStyle=accent;x.stroke(p);x.restore()}
  });});
  withUrbanDecor('comic',()=>{for(let side of [-1,1])at(side*a*.81,-b*.45,side*.21,()=>{paintShape(burst(12,104,50),accent,'#fff');paintShape(burst(11,70,37),'#fff4c2','#f8269f')});});
  withUrbanDecor('multisplash',()=>{for(let i=0;i<75;i++){let t=i*2.39996;disk(Math.cos(t)*(a+unit*(8+i%5*15)),Math.sin(t)*(b+unit*(8+i%6*13)),unit*(3+i%11),[accent,'#fd2bad','#29e8f4','#ffde38'][i%4])}});
  withUrbanDecor('galaxy',()=>{for(let i=0;i<24;i++){let t=i*2.39996;at(Math.cos(t)*(a+22*unit),Math.sin(t)*(b+50*unit),t,()=>{x.fillStyle=i%2?accent:'#f2cdff';x.fill(burst(4,i%3?16:33,3));})}});
  withUrbanDecor('swirls',()=>{for(let side of [-1,1])at(side*a*.78,b*.1,side*.22,()=>{for(let j=0;j<4;j++){x.strokeStyle=j%2?accent:'#e3c9ff';x.lineWidth=10-j*1.6;x.stroke(new Path2D('M-100 '+(45+j*10)+'C-20 100 110 7 47 -32S-59 -32 -23 2Q5 29 24 0'))}});});
  withUrbanDecor('cracks',()=>{for(let side of [-1,1])at(side*a*.8,b*.65,side*.2,()=>{for(let j=0;j<7;j++){x.rotate(.59);x.strokeStyle=j%2?'#151827':accent;x.lineWidth=3+j%3;x.stroke(new Path2D('M0 0L38 -15 64 -3 96 -36M38 -15L52 -49 76 -63'))}});});
  withUrbanDecor('halftone',()=>{for(let side of [-1,1])at(side*a*.82,-b*.3,side*.2,()=>{for(let j=0;j<8;j++)for(let i=0;i<9;i++){let r=Math.max(1,10-Math.hypot(i-3,j-4)*1.5);disk((i-4)*18,(j-3.5)*18,r,accent)}});});
  withUrbanDecor('diamonds',()=>{for(let side of [-1,1])at(side*a*.83,-b*.70,side*.15,()=>{paintShape(new Path2D('M-61 -25L-35 -59H35L61 -25 0 70Z'),silver(x,-60,70),accent);x.strokeStyle='#edffff';x.lineWidth=3;x.stroke(new Path2D('M-61 -25H61M-35 -59L-23 -25 0 70 23 -25 35 -59M-23 -25L0 -59 23 -25'))});});
  withUrbanDecor('holo',()=>{for(let side of [-1,1])at(side*a*.72,b*.5,side*.1,()=>{let g=x.createLinearGradient(-100,-60,80,70);['#ec4dff',accent,'#7affeb','#ffef71','#a57bff'].forEach((v,i)=>g.addColorStop(i/4,v));x.strokeStyle=g;x.lineWidth=18;x.stroke(new Path2D('M-115 30C-50 -80 60 -60 105 0S-10 95 -80 50'));x.lineWidth=3;x.strokeStyle='#fff9';x.stroke(new Path2D('M-115 30C-50 -80 60 -60 105 0S-10 95 -80 50'))});});
  x.drawImage(underlay,l,y,w,h,-a,-b,W,H);x.restore();bounds=trim()
 }

 function lettering(rebuild=true){
  draft=!!word.trim();dirty=true;
  if(rebuild||!bounds){piece(raw,style,word,color,true);bounds=trim();exterior();aerosol(raw,bubbleChoice?bubbleInk:halo);bounds=trim();glints(raw);if(lights.some(Boolean))details();bounds=trim()}
  tx.clearRect(0,0,1440,720);place(tx,raw,bounds,center,size,whole);update()
 }
 const looks=[
 ['Plata · Bullet Train','Silver · Bullet Train',55,'#c7cdd7','#06060a','#fa1425','none'],
 ['World Train','World Train',55,'#cad2dc','#050508','#ff1526','none'],
 ['PINGU · Crystal','PINGU · Crystal',56,'#11edd4','#080b2e','#b074ff','none'],
 ['Stencil Rush','Stencil Rush',57,'#ffb32a','#180f25','#fff4c0','none'],
 ['Neón Outline','Neon Outline',58,'#6fffea','#100626','#c044f9','none'],
 ['Firma One Line','One Line Tag',59,'#ffed51','#110f2b','#fc4b90','none'],
 ['Pillow Funk','Pillow Funk',60,'#ff639c','#38133e','#85ffed','none'],
 ['Costa Flow','Costa Flow',61,'#ff7851','#241326','#ffdf9a','none'],
 ['Acero Wild','Steel Wild',62,'#c7d7e2','#081727','#1afae8','none'],
 ['Tokyo Tube','Tokyo Tube',63,'#e420ff','#30004f','#6ffff6','none'],
 ['Backspin','Backspin',64,'#22bffe','#151334','#ff845e','none'],
 ['Muelle 33','Dock 33',65,'#17dfce','#111431','#ffb742','none'],
 ['Melón Pop','Melon Pop',66,'#ff5773','#541043','#aaffc4','none'],
 ['Filo Sur','South Cut',67,'#ffae22','#260f21','#ffede2','none'],
 ['Wildstyle Bronx','Wildstyle Bronx',68,'#83ee00','#142019','#12dff7','none'],
 ['Chrome Liquid','Chrome Liquid',69,'#a2aec4','#141728','#f8fbff','none'],
 ['NY Throw-Up','NY Throw-Up',70,'#ffb18e','#78223f','#ff8691','none'],
 ['Gothic Street','Gothic Street',71,'#7038a1','#27132f','#edc267','none'],
 ['Cartoon Explosion','Cartoon Explosion',72,'#ffcf04','#191727','#00d6ee','none'],
 ['Abstract 3D','Abstract 3D',73,'#11b4e9','#173c63','#ff704a','none'],
 ['Samurai Ink','Samurai Ink',74,'#ff322c','#250b12','#fffaf0','none'],
 ['Fire & Ice','Fire & Ice',75,'#fa4514','#161827','#97efff','none'],
 ['Graffiti Gold','Graffiti Gold',76,'#ffca43','#241500','#ffdf6e','none'],
 ['Retro Hip Hop','Retro Hip Hop',77,'#ff8717','#270a46','#f62cc7','none']
 ];
 function loadLook(n){
  edition=-1;mixed=false;
  const p=looks[n];quick=T(p[0],p[1]);[, ,style,fill,outline,halo,effect]=p;
  whole=n===1;chrome=n<=1;thick=chrome?19:14;depth=!chrome;shine=fade=true;freshFinish();weave=false;if(chrome){depth=true;backdrop=true;edgeWidth=8}if(n===2){mixed=true;topInk='#62fff2';baseInk='#007e89';shadowInk='#1b0f42';edgeWidth=5;thick=19;extrude=30}
  if(n===7||n===8){mixed=true;topInk=n===7?'#ffcd68':'#faf8ed';baseInk=n===7?'#cf2849':'#658aa8';shadowInk=n===7?'#690d39':'#0a4165';bubbleInk=n===7?'#35cfba':'#2876ef';thick=15;edgeWidth=7;extrude=17}
  if(n>=11&&n<=13){mixed=true;[topInk,baseInk,shadowInk]=[['#cbfff2','#158ea5','#202247'],['#ffccbe','#cb1669','#781141'],['#fff29a','#fa3318','#650d34']][n-11];thick=12;extrude=14;edgeWidth=6}
  if(n>=14){
   midInk=null;const palette=[
    ['#dfff3a','#238200','#f818a4'],['#f9fcff','#181c31','#777e9a'],['#fff0d4','#e66b78','#822b47'],
    ['#e7c2ff','#2c124a','#edc267'],['#fff66b','#ff8a00','#ff229c'],['#bcf7ff','#07548c','#ff704a'],
    ['#fffaf0','#b31314','#ed2020'],['#fff3a3','#9d1300','#00a6df'],['#fff6b8','#9b5100','#c27b12'],
    ['#ffe153','#00c7c9','#f62cc7']
   ][n-14];
   mixed=true;[topInk,baseInk,shadowInk]=palette;thick=n===17?5:12;extrude=n===19?43:n===15?14:22;edgeWidth=n===16?5:8;
   chrome=n===15;depth=n!==20;shine=true;fade=true;weave=false;backdrop=false;bubbleChoice=false;bubbleChoiceInk=null;chosenFX=null;effect=n===18?'comic':n===22?'crown':'none';
  }
 }
 function miniatures(group){
  const state=[quick,style,fill,outline,halo,effect,whole,chrome,thick,depth,shine,fade,edition,mixed,shadowInk,bubbleInk,backdrop,weave,extrude,edgeWidth,topInk,baseInk,bubbleChoice,bubbleChoiceInk,chosenFX,midInk];
  [...group.children].forEach((el,n)=>{loadLook(ordering[n]);piece(el.firstChild,style,word||'ABC',fill,true)});
  [quick,style,fill,outline,halo,effect,whole,chrome,thick,depth,shine,fade,edition,mixed,shadowInk,bubbleInk,backdrop,weave,extrude,edgeWidth,topInk,baseInk,bubbleChoice,bubbleChoiceInk,chosenFX,midInk]=state
 }
 function navIndex(i){return i===5?4:i===4?0:i}
 function activate(i){if(i!==tab)show(i)}
 function show(i,keep=false){if(bubbleChoice!==null)backdrop=bubbleChoice;if(bubbleChoiceInk)bubbleInk=bubbleChoiceInk;const prevScroll=rack.scrollTop;stopDrops();if(active!==null)stopSound();
  active=null;fingers.clear();anchor=null;sizeBar=null;
  rack.onclick=null;tab=i;hover=null;rack.replaceChildren();rack.scrollTop=0;radio($('nav'),navIndex(i));update();scene.style.cursor=i===3?'move':i===1&&cap!==5?'none':'crosshair';
  tip.textContent=[T('Escenarios recreados para pintar en digital','Recreated scenes for digital art'),T('Desliza sobre la imagen para pintar','Drag to spray'),T('Elige el trazo y pinta arriba','Pick a tip and draw above'),T('Mueve con un dedo, ajusta con dos y pulsa Fijar','Drag, pinch to resize and tap Apply'),T('Elige un acabado o usa una foto','Choose a finish or photo'),T('Elige tren y vagón para pintar','Choose a train and coach to paint')][i];

  function heading(n,name){
   const b=row('pcHeading');b.dataset.group=n;b.textContent=name
  }
  if(i===0){
   heading(0,entitled()?T('Elige un fondo','Choose a scene'):T('3 fondos gratis · 44 fondos con Premium','3 free scenes · 44 scenes with Premium'));
   lockOption(btn(row(),T('Mi foto y acabados','My photo and finishes'),()=>show(4)));
   sceneCards(row('choices places'),sceneOrder.filter(n=>!railIds.includes(n)).sort((a,b)=>entitled()?0:Number(!FREE_SCENES.has(a))-Number(!FREE_SCENES.has(b))))
  }
  if(i===5){heading(5,entitled()?T('Elige tren','Choose train'):T('Metro británico gratis · 7 trenes con Premium','British underground free · 7 trains with Premium'));fleetPanel()}
  if(i===1){
   heading(1,T('Color y grosor','Colour and size'));
   const tonesBar=row('line tones'),cans=row('line bottles');
   function pick(){radio(tonesBar,metal?12:family===9&&shade===0?10:family===9&&shade===4?11:family);radio(cans,shade);cans.classList.toggle("chromePaint",metal);color=metal?'#c3cdd8':hue(family,shade);cursorTin.style.color=metal?'#ced6e2':color;cursorTin.classList.toggle('pcMetal',metal);rack.querySelector('.pcNib')?.refresh?.();[...cans.children].forEach((el,k)=>el.style.color=metal&&k===shade?'#ced6e2':hue(family,k))}
   tones.forEach((_,n)=>{let b=btn(tonesBar,'',()=>{shake();metal=false;family=n;if(!entitled())shade=2;pick()});b.style.setProperty('--tone',hue(n,2));b.ariaLabel=T(['Rojo','Naranja','Amarillo','Verde','Menta','Cielo','Azul','Violeta','Rosa','Gris'],['Red','Orange','Yellow','Green','Mint','Sky','Blue','Purple','Pink','Grey'])[n]});
   for(let j=0;j<5;j++){
    const b=btn(cans,'',()=>{shake();shade=j;metal=false;if(cap===5){cap=0;show(1)}else pick()});b.ariaLabel=T('Tono ','Shade ')+(j+1);
    b.innerHTML=tinMarkup(j);lockOption(b,j!==2)
   }
   for(let j of [0,4]){let b=btn(tonesBar,'',()=>{shake();metal=false;family=9;shade=j;if(cap===5)cap=0;show(1)});b.style.setProperty('--tone',j?'#000':'#fff');b.ariaLabel=j?T('Negro','Black'):T('Blanco','White')}
   const silverButton=btn(tonesBar,'',()=>{shake();metal=true;family=9;shade=2;if(cap===5)cap=0;show(1)},'silver');silverButton.ariaLabel=T('Plata','Silver');lockOption(silverButton);
   pick();const bar=row();range(bar,T('Grosor','Width'),6,170,width,v=>width=v);
   btn(bar,T('Limpiar','Clear'),()=>{if(confirm(T('¿Limpiar la pintura?','Clear paint?'))){seal();begin();paths=[];stamps=[];compose();g.clearRect(0,0,1440,720);update()}})
  }
  if(i===2){
   heading(2,T('Boquillas','Caps'));
   const flow=row('pcFlow');range(flow,T('Presión','Pressure'),5,100,pressure,v=>pressure=v);range(flow,T('Distancia','Distance'),1,100,reach,v=>reach=v);range(flow,T('Opacidad','Opacity'),5,100,density,v=>density=v);lockGroup(flow);
   const env=row('line');lockOption(btn(env,T('Goteo','Drips'),()=>{pro.wet=!pro.wet;show(2,true)},'pcWet')).setAttribute('aria-pressed',String(pro.wet));
   lockOption(btn(env,T('Ambiente urbano','City ambience'),()=>{if(!enabled)soundBtn.click();citySound(!cityOn)},'pcCity')).setAttribute('aria-pressed',String(cityOn));
   const group=row('choices pcCaps');kinds.forEach((k,n)=>{
    const b=btn(group,k,()=>{cap=n;if(wake())hit(.29,.038,.39);show(2,true)});
    const sample=document.createElement('canvas');sample.width=220;sample.height=110;const h=sample.getContext('2d');h.fillStyle='#241942';h.fillRect(0,0,220,110);
    h.strokeStyle=n===5?'white':n===1?'#ff71ba':color;h.lineCap='round';h.lineWidth=[4,31,11,30,4,26,44,2][n];if(n===3)h.filter='blur(8px)';
    for(let j=0;j<(n===4?3:1);j++){h.beginPath();h.moveTo(32,75-j*10);h.bezierCurveTo(93,1-j*10,100,107-j*10,190,43-j*10);h.stroke()}b.prepend(sample);lockOption(b,n!==0&&n!==5)
   });radio(group,cap)
  }
  if(i===3){
   heading(3,T('Letras y posición','Letters and position'));
   const bar=row(),input=document.createElement('input');input.maxLength=16;input.value=word;input.ariaLabel=T('Tu palabra','Your word');input.onfocus=()=>input.select();bar.append(input);
   const applyPiece=(next=1)=>{if(!word.trim())return;if(!draft)lettering();begin();spray(true);seal();show(next)};btn(bar,T('Fijar','Apply'),()=>applyPiece(),'hot');
   range(bar,T('Tamaño','Size'),15,100,100*size,v=>setSize(v/100));
   sizeBar=bar.querySelector('input[type=range]');const pct=document.createElement('output');pct.textContent=sizeBar.value+'%';sizeBar.after(pct);
   btn(bar,T('Hasta el filo','Fit edges'),()=>{const [x,y,w,h]=whole&&trains[surface]||zones[surface]||zones[6];center=[x+w/2,y+h/2];setSize(1)});
   const pad=row('line pcMove');
   [[-1,0,'←','Izquierda','Left'],[0,-1,'↑','Arriba','Up'],[0,1,'↓','Abajo','Down'],[1,0,'→','Derecha','Right']].forEach(([dx,dy,glyph,es,en])=>{
    const b=btn(pad,glyph,()=>{center=[center[0]+dx*10,center[1]+dy*7];lettering(false)});b.ariaLabel=T(es,en)
   });
   btn(pad,T('Centrar','Centre'),()=>{const [x,y,w,h]=trains[surface]||zones[surface]||zones[6];center=[x+w/2,y+h/2];lettering(false)});
   const strip=row('line styleNav');
   const previous=btn(strip,'←',()=>gallery.scrollBy({left:-gallery.clientWidth*.85,behavior:'smooth'}));previous.ariaLabel=T('Estilos anteriores','Previous styles');
   const title=document.createElement('span');title.textContent=entitled()?T('Todos los estilos · Desliza','All styles · Swipe'):T('3 estilos gratis · Más con Premium','3 free styles · More with Premium');strip.append(title);
   const next=btn(strip,'→',()=>gallery.scrollBy({left:gallery.clientWidth*.85,behavior:'smooth'}));next.ariaLabel=T('Más estilos','More styles');
   const inspiration=btn(strip,T('✦ Inspirarme','✦ Inspire me'),()=>{
    if(!entitled())return premiumPrompt();
    const current=style-68,choices=Array.from({length:10},(_,i)=>i).filter(i=>i!==current);
    inks=[];loadLook(14+choices[Math.floor(Math.random()*choices.length)]);size=.93;
    const [x,y,w,h]=zones[surface]||zones[6];center=[x+w/2,y+h/2];show(3,true);lettering();
   });lockOption(inspiration);
   const gallery=row('graffRail'),quickbar=document.createElement('div'),dreamGroup=document.createElement('div');
   gallery.append(quickbar,dreamGroup);
   const urbanJump=btn(strip,T('Urban Collection','Urban Collection'),()=>{const el=gallery.querySelector('.pcUrbanLook');if(el)gallery.scrollLeft=Math.max(0,el.offsetLeft-8)});urbanJump.classList.add('pcUrbanJump');
   function reveal(){dreamThumbs(dreamGroup);miniatures(quickbar);const current=gallery.querySelector('[aria-pressed=true]');if(current)gallery.scrollLeft=Math.max(0,current.offsetLeft-30)}
   selection.forEach((n,j)=>{
    const b=btn(dreamGroup,names[j],()=>{selectDream(n);show(3,true);lettering()});
    const mini=document.createElement('canvas');mini.width=280;mini.height=140;b.prepend(mini);b.setAttribute('aria-pressed',String(edition===n));if(!entitled()&&FREE_DREAMS.has(n))b.style.order='-10';lockOption(b,!FREE_DREAMS.has(n))
   });
   ordering.forEach(n=>{const v=looks[n];
    const b=btn(quickbar,T(v[0],v[1]),()=>{
     
     loadLook(n);size=whole?1:.93;
     const [x,y,w,h]=whole&&trains[surface]||zones[surface]||zones[6];
     center=[x+w/2,y+h/2];show(3,true);lettering()
    });
    if(n>=14){b.style.order='3';b.classList.add('pcUrbanLook')}else if(n>=11)b.style.order='-1';else if(n>=6)b.style.order='2';
    const mini=document.createElement('canvas');mini.width=280;mini.height=140;b.prepend(mini);
    b.setAttribute('aria-pressed',String(quick===T(v[0],v[1])));if(!entitled()&&FREE_LOOKS.has(n))b.style.order='-10';lockOption(b,!FREE_LOOKS.has(n))
   });
   const tags=row('line pcTag');
   [T('Sin firma','No tag'),'Tag →','Tag ↑'].forEach((label,i)=>btn(tags,label,()=>{autograph=i;radio(tags,i);lettering()}));radio(tags,autograph);
   const savedTag=btn(tags,artist.tag||T('Mi firma','My tag'),()=>{if(!artist.tag.trim()){backpack();return}autograph=1;lettering()});savedTag.title=T('Configura tu firma en Mi mochila','Set your tag in My bag');
   const beams=row('line pcLights');
   [T('Estrella','Star'),T('Luz suave','Soft glow'),T('Destello dorado','Golden flare')].forEach((label,i)=>{
    const b=btn(beams,label,()=>{lights[i]=!lights[i];b.setAttribute('aria-pressed',String(lights[i]));lettering()});
    const c=document.createElement('canvas');c.width=90;c.height=64;flare(c.getContext('2d'),45,32,31,i,1);b.prepend(c);b.setAttribute('aria-pressed',String(lights[i]))
   });
   range(beams,T('Brillo','Glow'),30,180,radius*100,v=>{radius=v/100;lettering()});
   const panel=row('line customize pigment');
   function tint(label,value,set){let l=document.createElement('label'),q=document.createElement('input');q.type='color';q.value=value;q.oninput=()=>{set(q.value);lettering()};l.append(label,q);panel.append(l)}
   tint(T('Relleno','Fill'),fill,v=>{fill=v;chrome=false;quick='';radio(quickbar,-1);metalBtn.setAttribute('aria-pressed','false')});tint(T('Borde','Outline'),outline,v=>outline=v);tint(T('Delineado','Keyline'),halo,v=>halo=v);tint(T('Sombra','Shadow'),shadowInk,v=>{shadowInk=v;depth=true;depthBtn.setAttribute('aria-pressed','true')});tint(T('Burbujas','Bubbles'),bubbleInk,v=>{bubbleChoiceInk=bubbleInk=v;bubbleChoice=backdrop=true;bubBtn.setAttribute('aria-pressed','true')});
   function inkStop(side,v){if(side)topInk=v;else baseInk=v;mixed=fade=true;chrome=false;metalBtn.setAttribute('aria-pressed','false');gradBtn.setAttribute('aria-pressed','true')}
   tint(T('Arriba','Top'),topInk,v=>inkStop(true,v));tint(T('Abajo','Bottom'),baseInk,v=>inkStop(false,v));
   const palettes=row('line customize pcUrbanPalettes');
   const colorways=[
    ['Acid', '#e7ff56','#73f400','#08d8fa','#fb278e'],
    ['Solar', '#fff39c','#ffbd27','#ff612b','#861e3e'],
    ['Miami', '#ffd5f4','#ff42a4','#00d4ce','#7837bd'],
    ['Ice', '#e6ffff','#56e2ff','#247bce','#182d7b'],
    ['Royal', '#f9daff','#aa5deb','#bca4ff','#43236f'],
    ['Gold', '#fff5b4','#ffc531','#c27c17','#6b3200'],
    ['Candy', '#ffe4d5','#ff8eb6','#a4a1ff','#53e5e0'],
    ['Noir', '#f4f4f6','#b1becd','#626b7e','#2a2936']
   ];
   for(const [name,a,b,c,e] of colorways){const q=btn(palettes,name,()=>{topInk=a;fill=b;midInk=c;baseInk=e;chrome=false;fade=mixed=true;show(3,true);lettering()});q.style.borderBottom='4px solid '+b;q.style.background='linear-gradient(135deg,'+a+'33,'+c+'44,'+e+'66)';lockOption(q)}
   const extraColor=document.createElement('label'),extraPicker=document.createElement('input');extraPicker.type='color';extraPicker.value=midInk||fill;extraPicker.oninput=()=>{midInk=extraPicker.value;fade=mixed=true;chrome=false;lettering()};extraColor.append(T('Color intermedio','Mid colour'),extraPicker);palettes.append(extraColor);
   btn(palettes,T('Quitar 4.º color','Remove 4th colour'),()=>{midInk=null;lettering()});
   const sizes=row('line customize');
   range(sizes,T('Borde','Outline'),2,27,thick,v=>{thick=v;lettering()});
   range(sizes,T('Filo','Rim'),1,19,edgeWidth,v=>{edgeWidth=v;lettering()});
   range(sizes,T('Relieve','Depth'),1,47,extrude,v=>{extrude=v;depth=true;depthBtn.setAttribute('aria-pressed','true');lettering()});
   const metalBtn=btn(sizes,T('Metalizado','Metallic'),()=>{chrome=!chrome;metalBtn.setAttribute('aria-pressed',String(chrome));lettering()});metalBtn.setAttribute('aria-pressed',String(chrome));
   const deco=row('line customize pcDecor');
   const fxButtons=new Map();
   function syncFX(){for(const [v,b] of fxButtons)b.setAttribute('aria-pressed',String(v==='bubbles'?backdrop:activeFX().has(v)))}
   const icons={
    bubbles:'M12 14a5 5 0 1 1-10 0a5 5 0 1 1 10 0 M22 8a6 6 0 1 1-12 0a6 6 0 1 1 12 0 M20 19a3 3 0 1 1-6 0a3 3 0 1 1 6 0',
    crown:'M4 17L2 6 8 11 12 3 16 11 22 6 20 17ZM5 21H19',
    stars:'M12 2L15 9 22 10 17 15 18 22 12 18 6 22 7 15 2 10 9 9Z',
    splash:'M3 9H9V21H3ZM4 6H8V9M12 6H13M16 3H17M20 6H21M16 9H17M20 12H21',
    arrows:'M2 9H13V4L22 12 13 20V15H2Z',
    electric:'M14 2L4 14H11L9 22 21 9H13Z',
    drips:'M2 4H22M5 4V16Q7 19 9 16V4M14 4V20Q16 23 18 20V4',
    web:'M2 2H22M2 2V22M2 2L18 18M2 10Q7 10 8 8Q10 7 10 2M2 18Q10 18 14 14Q18 10 18 2',
    moon:'M18 18A10 10 0 0 1 8 2A10 10 0 1 0 18 18ZM18 3V9M15 6H21',
    wings:'M12 20Q11 6 2 4L4 11 7 13 5 14 12 20 19 14 17 13 20 11 22 4Q13 6 12 20Z'
   };
   for(const [v,es,eng] of fxList){
    const button=btn(deco,T(es,eng),()=>{
     if(v==='bubbles')bubbleChoice=backdrop=!backdrop;
     else{chosenFX??=new Set(activeFX());if(chosenFX.has(v))chosenFX.delete(v);else chosenFX.add(v)}
     syncFX();lettering()
    });
    button.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+(icons[v]||'M12 2L15 9 22 12 15 15 12 22 9 15 2 12 9 9Z')+'"/></svg>'+T(es,eng);
    fxButtons.set(v,button)
   }
   const bubBtn=fxButtons.get('bubbles');syncFX();
   const adjust=row('line pcAdjust');
   const tintOutside=document.createElement('label'),pickOutside=document.createElement('input');
   pickOutside.type='color';pickOutside.value=accent;pickOutside.oninput=()=>{accent=pickOutside.value;lettering()};
   tintOutside.append(T('Adornos ','Decor '),pickOutside);adjust.append(tintOutside);
   range(adjust,T('Tamaño exterior','Outer size'),60,115,Math.round(outsideSize*100),v=>{outsideSize=v/100;lettering()});
   btn(adjust,T('Quitar adornos','Clear decor'),()=>{chosenFX=new Set();bubbleChoice=backdrop=false;urbanDecor={};syncFX();lettering()});
   const urbanAdjust=row('line pcAdjust');const pick=document.createElement('select');pick.ariaLabel=T('Editar adorno individual','Edit individual decoration');
   for(const [key,es,eng] of fxList.slice(10)){const option=document.createElement('option');option.value=key;option.textContent=T(es,eng);pick.append(option)}urbanAdjust.append(pick);
   const detail=document.createElement('div');detail.className='line';urbanAdjust.append(detail);
   function drawUrbanAdjust(){
    detail.replaceChildren();const key=pick.value,value=urbanDecor[key]||{},updateDecor=(k,v)=>{urbanDecor[key]={...urbanDecor[key],[k]:v};if(!activeFX().has(key)){chosenFX=new Set(activeFX());chosenFX.add(key);syncFX()}lettering()};
    const col=document.createElement('input');col.type='color';col.ariaLabel=T('Color del adorno','Decoration colour');col.value=value.color||accent;col.oninput=()=>updateDecor('color',col.value);detail.append(col);
    range(detail,T('Mover X','Move X'),-300,300,value.x||0,v=>updateDecor('x',v));
    range(detail,T('Mover Y','Move Y'),-180,180,value.y||0,v=>updateDecor('y',v));
    range(detail,T('Giro','Rotation'),-180,180,value.angle||0,v=>updateDecor('angle',v));
    range(detail,T('Escala','Scale'),40,170,(value.scale||1)*100,v=>updateDecor('scale',v/100));
   }pick.onchange=drawUrbanAdjust;drawUrbanAdjust();

   const extras=row('line customize');
   function toggle(label,read,set){let b=btn(extras,label,()=>{set(!read());b.setAttribute('aria-pressed',String(read()));lettering()});b.setAttribute('aria-pressed',String(read()));return b}
   toggle(T('Vagón entero','Full car'),()=>whole,v=>whole=v);const depthBtn=toggle('3D',()=>depth,v=>depth=v);toggle(T('Brillos','Glints'),()=>shine,v=>shine=v);toggle(T('Destellos','Sparkles'),()=>sparkle,v=>sparkle=v);toggle(T('Reflejo','Sheen'),()=>glare,v=>glare=v);const gradBtn=toggle(T('Degradado','Gradient'),()=>fade,v=>fade=v);
   let paintFrame;input.oninput=()=>{word=input.value;inks.length=Array.from(word).length;inkEditor(individual);lettering();cancelAnimationFrame(paintFrame);paintFrame=requestAnimationFrame(()=>{if(gallery.isConnected)reveal()})};
   function block(name,...nodes){
    const group=row('pcGroup'),caption=document.createElement('b');caption.textContent=name;group.append(caption,...nodes)
   }
   const individual=document.createElement('div');inkEditor(individual);block(T('Color por letra','Letter colour'),individual);layerTools();
   block(T('Exterior · combina varios','Outside · mix effects'),deco,adjust,urbanAdjust);
   block(T('Colores','Colours'),panel);block(T('Paletas Urban · 4 colores','Urban palettes · 4 colours'),palettes);
   block(T('Bordes y volumen','Outline and depth'),sizes,extras);
   block(T('Luces y firma','Lights and signature'),beams,tags);
   if(!entitled()){for(const group of rack.querySelectorAll('.pcGroup')){if(!group.contains(panel)&&!group.classList.contains('pcLayerList'))lockGroup(group)}for(const label of [...panel.children].slice(2)){const field=label.querySelector('input');if(field)field.disabled=true}lockOption(btn(row(),T('Desbloquear todos los estilos y efectos','Unlock all styles and effects'),premiumPrompt,'hot'));}
   reveal();
  }
  if(i===4){
   heading(4,T('Acabados y fotos','Finishes and photos'));
   btn(row(),T('← Volver a fondos','← Back to scenes'),()=>show(0));
   proPanel()
  }
  const section=document.createElement('div');section.className='pcPanel pcPanel'+i;
  section.append(...rack.children);rack.append(section);
  if(keep)rack.scrollTop=prevScroll;
  const gallery=rack.querySelector('.graffRail'),chosen=gallery?.querySelector('[aria-pressed=true]');
  if(chosen)gallery.scrollLeft=Math.max(0,chosen.offsetLeft-30)
 }
 ;[T('Fondos','Scenes'),T('Botes','Spray'),T('Boquillas','Tips'),T('Letras','Letters')].forEach((l,i)=>btn($('nav'),l,()=>show(i)));
 const filmKey=btn($('nav'),'',()=>show(5),'filmKey');
 filmKey.ariaLabel=T('Elegir tren y vagón','Choose train and coach');
 filmKey.innerHTML='<svg viewBox="0 0 32 28" aria-hidden="true"><path fill="currentColor" d="M2 7L28 1l1 5L3 12zM3 13h26v12H3Z"/><path stroke="#173046" stroke-width="3" d="M7 6l4 4m4-6 4 4m4-6 4 4"/><path fill="#173046" d="M13 15l7 4-7 4z"/></svg> '+T('Trenes','Trains');
 const symbols=[
 'M3 4H21V20H3ZM3 17L9 10L14 15L17 12L21 16M16 8h1',
 'M8 7V4H14V7M17 4l4-2M17 6h5M8 8H14L17 11V21H5V11ZM5 12H17M5 18H17',
 'M4 20V12L7 9V5H17V9L20 12V20ZM7 9H17M4 14H20M11 7h2M12 2V1',
 'M2 20L9 4H14L20 20M5 15H17M17 4H22M20 2V6'
 ];
 symbols.forEach((path,i)=>$('nav').children[i].insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>'));
 zones[-2]=trains[-2]=[0,0,1440,720];if(work)selectDream(work[2]);else loadLook(2);if(work)word='DREAM';if(work){show(3);background(work[3])}else{show(0);background(randomInitialScene())}
}
})();