(async()=>{
 const panel=document.getElementById('pcStats');
 const en=new URLSearchParams(location.search).get('lang')==='en';
 const fmt=new Intl.NumberFormat(en?'en-GB':'es-ES');
 const pendingKey='pc-visit-pending-v2',lastKey='pc-visit-confirmed-v2',windowMs=20*60000;
 let visitId='',counted=history.state?.pcSwitch===true;
 if(counted)history.replaceState(null,'',location.href);
 const getSession=k=>{try{return sessionStorage.getItem(k)}catch{return null}};
 const putSession=(k,v)=>{try{if(v===null)sessionStorage.removeItem(k);else sessionStorage.setItem(k,v)}catch{}};
 const navigation=performance.getEntriesByType?.('navigation')?.[0]?.type;
 let internal=false;try{internal=!!document.referrer&&new URL(document.referrer).origin===location.origin}catch{}

 const pref='pc-consent-v1',box=document.getElementById('pcConsent');
 let choice,funnelConsent=false;
 try{const item=JSON.parse(localStorage.getItem(pref));if(item?.until>Date.now()){choice=item.value;funnelConsent=item.funnel===true}}catch{}
 // Only consented, aggregate events. No identity, URL query, or marketing cookies.
 const sent=new Set(), allowedEvents=new Set(['studio-landing','studio-open','premium-intent']);
 window.pcTrack=async event=>{
  if(choice!=='yes'||!funnelConsent||!allowedEvents.has(event)||sent.has(event))return;
  sent.add(event);
  try{const response=await fetch('/api/pingu',{method:'POST',keepalive:true,cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'funnel-event',event,consent:true})});if(!response.ok||!(await response.json()).enabled)sent.delete(event)}catch{sent.delete(event)}
 };
 const reportLanding=()=>{if(location.pathname==='/graffiti-studio.html')window.pcTrack('studio-landing')};
 const edit=document.getElementById('pcConsentEdit');
 edit.onclick=e=>{e.preventDefault();box.hidden=false;document.getElementById('pcNo').focus()};
 box.hidden=!!choice&&location.hash!=='#cookies'&&(choice!=='yes'||funnelConsent);
 if(choice==='yes'){if(navigation==='navigate'&&internal&&Date.now()-Number(getSession(lastKey))<windowMs)counted=true;const pending=getSession(pendingKey);if(/^[a-f0-9]{32}$/.test(pending||'')){visitId=pending;counted=false}}
 else{putSession(pendingKey,null);putSession(lastKey,null);}
 function decide(value){
   choice=value;funnelConsent=value==='yes';box.hidden=true;
   try{localStorage.setItem(pref,JSON.stringify({value,funnel:funnelConsent,until:Date.now()+180*86400000}))}catch{}
   if(value==='yes'){refresh(true);reportLanding()}else{putSession(pendingKey,null);putSession(lastKey,null);visitId='';refresh(false)}
 }
 document.getElementById('pcYes').onclick=()=>decide('yes');
 document.getElementById('pcNo').onclick=()=>decide('no');
 let observer,serial=0,stamp=0,missing=false,retry,wait=5000;
 const update=()=>{if(!document.hidden&&Date.now()-stamp>60000)refresh(choice==='yes'&&!counted)};
 let away=null,restoring=false;
 function returnVisit(){
  away=null;if(counted)visitId='';counted=false;
  try{const item=JSON.parse(localStorage.getItem(pref));choice=item?.until>Date.now()?item.value:null;funnelConsent=choice==='yes'&&item?.funnel===true}catch{}
  refresh(choice==='yes')
 }
 window.addEventListener('pagehide',()=>{restoring=true});
 document.addEventListener('visibilitychange',()=>{
   if(document.hidden){away??=Date.now();return}
   if(restoring)return;
   if(away!==null&&Date.now()-away>=20*60000)return returnVisit();
   away=null;if(missing&&choice==='yes')refresh(true);else update()
 });
 window.addEventListener('pageshow',e=>{restoring=false;if(e.persisted){if(away!==null&&Date.now()-away>=windowMs)returnVisit();away=null;update()}});
 function retryVisit(){
   clearTimeout(retry);
   if(!missing||counted||choice!=='yes')return;
   retry=setTimeout(()=>{if(!document.hidden&&choice==='yes'&&!counted)refresh(true)},wait);
   wait=Math.min(60000,wait*2)
 }
 window.addEventListener('online',()=>refresh(choice==='yes'));
 window.addEventListener('storage',e=>{if(e.key===pref){
  try{const item=JSON.parse(e.newValue);choice=item?.until>Date.now()?item.value:null;funnelConsent=choice==='yes'&&item?.funnel===true}catch{choice=null;funnelConsent=false}
  if(choice!=='yes'){putSession(pendingKey,null);putSession(lastKey,null);visitId=''}
  box.hidden=!!choice&&(choice!=='yes'||funnelConsent);refresh(choice==='yes');reportLanding()
 }});
 if(panel&&'IntersectionObserver' in window)new IntersectionObserver(items=>{if(items[0].isIntersecting&&Date.now()-stamp>15000)refresh(choice==='yes')}).observe(panel);
 setInterval(()=>{if(!document.hidden&&(missing||(panel&&panel.getBoundingClientRect().top<innerHeight))&&Date.now()-stamp>29000)refresh(choice==='yes')},30000);
 refresh(choice==='yes');reportLanding();
 async function refresh(consent){
 clearTimeout(retry);const turn=++serial;stamp=Date.now();
 let session;
 if(consent&&!counted){
   visitId ||= Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
   session=visitId;putSession(pendingKey,session)
 }
 if(!session&&!panel)return;
 const read=async write=>{
   const r=await fetch('/api/pingucolor-visitas',{cache:'no-store',...(globalThis.AbortSignal?.timeout?{signal:AbortSignal.timeout(28000)}:{}),...(write?{
     method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({session})
   }:{})});
   if(!r.ok)throw Error('stats');
   const data=await r.json();if(write&&typeof data.registrada!=='boolean')throw Error('unconfirmed write');return data;
 };
 try{
   let missed=false;
   const d=await read(session).catch(async()=>{
    if(!session)throw Error('offline');
    missed=true;return read(false)
   });
   if(session&&!missed&&session===visitId&&choice==='yes'){counted=true;wait=5000;putSession(pendingKey,null);putSession(lastKey,String(Date.now()))}
   if(turn!==serial)return;
   missing=!!missed&&!counted;
   if(!panel){retryVisit();return}
   const counts=new Map(d.historial.map(x=>[x.fecha,x.visitas]));
   counts.set(d.fecha,d.hoy);
   const one=86400000,end=Date.parse(d.fecha+'T00:00:00Z');
   const iso=t=>new Date(t).toISOString().slice(0,10);
   const first=[...counts.keys()].sort()[0];
   const days=[];
   for(let t=Date.parse(first+'T00:00:00Z');t<=end;t+=one){
    const date=iso(t);days.push({date,v:counts.get(date)||0,day:new Date(t).getUTCDay()})
   }
   const complete=days.reduce((a,x)=>a+x.v,0)===d.total;
   function sum(from){
    if(!complete&&from<first)return null;
    return days.reduce((a,x)=>a+(x.date>=from?x.v:0),0)
   }
   function months(n){
    const t=new Date(end),m=t.getUTCMonth()-n,y=t.getUTCFullYear();
    return iso(Date.UTC(y,m,Math.min(t.getUTCDate(),new Date(Date.UTC(y,m+1,0)).getUTCDate()))+one)
   }
   const yesterday=iso(end-one);
   const labels=en?['Today','Yesterday','Last 7 days','Last month','Last 3 months','Total']:['Hoy','Ayer','Últimos 7 días','Último mes','Últimos 3 meses','Total'];
   const values=[d.hoy,counts.get(yesterday)??(complete?0:null),sum(iso(end-6*one)),sum(months(1)),sum(months(3)),d.total];
   const previous=panel.querySelector('.pcHistory'),old=panel.querySelector('.pcTimeline');
   const left=old&&old.clientWidth&&old.scrollWidth-old.clientWidth-old.scrollLeft>4?old.scrollLeft:null;
   const expanded=previous?.open;
   const max=days.reduce((n,x)=>Math.max(n,x.v),1);
   const week=en?['Sun','Mon','Tue','Wed','Thu','Fri','Sat']:['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
   panel.innerHTML='<div class="welcome"><div class="portrait" aria-hidden="true"></div><div class="bubble">'+
     (en?'Thanks for visiting!':'¡Gracias por venir!')+'<span>'+(en?'Visits to PinguColor':'Visitas a PinguColor')+'</span></div></div><div class="metrics">'+
     values.map((v,i)=>'<div><strong>'+(v===null?'—':fmt.format(v))+'</strong>'+labels[i]+'</div>').join('')+'</div>'+
     '<details class="pcHistory"><summary>'+(en?'Daily statistics':'Estadísticas por día')+'</summary>'+
     '<div class="pcDaily"><button type="button" aria-label="'+(en?'Earlier days':'Días anteriores')+'">‹</button><span>'+
     (en?'Since ':'Desde el ')+first.split('-').reverse().join('/')+' · '+(en?'Madrid time':'Hora de Madrid')+
     '</span><button type="button" aria-label="'+(en?'Later days':'Días siguientes')+'">›</button></div>'+
     '<div class="pcTimeline" tabindex="0" role="region" aria-label="'+(en?'Visits by day':'Visitas por día')+'">'+
     days.map(({date,v,day})=>'<div class="pcDay" title="'+date+' · '+fmt.format(v)+'"><div><b>'+fmt.format(v)+'</b><i style="height:'+(v?Math.max(4,92*v/max):0)+'px"></i></div>'+week[day]+'<time datetime="'+date+'">'+date.slice(8)+'/'+date.slice(5,7)+'</time></div>').join('')+'</div></details>';
   const details=panel.querySelector('.pcHistory'),strip=panel.querySelector('.pcTimeline');
   const [back,next]=details.querySelectorAll('button');
   function sync(){
    const limit=strip.scrollWidth-strip.clientWidth;
    back.disabled=strip.scrollLeft<1;next.disabled=strip.scrollLeft>=limit-1;
    back.hidden=next.hidden=limit<2
   }
   function move(dir){strip.scrollBy({left:dir*Math.max(55,strip.clientWidth-55),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
   back.onclick=()=>move(-1);next.onclick=()=>move(1);
   strip.onscroll=sync;
   details.ontoggle=()=>{if(details.open){strip.scrollLeft=left??strip.scrollWidth;sync()}};
   if(expanded)details.open=true;
   if(window.ResizeObserver){observer?.disconnect();observer=new ResizeObserver(sync);observer.observe(strip)}
   missing=!!missed&&!counted;
   const note=document.createElement('small');note.style.cssText='display:block;grid-column:1/-1;text-align:center;padding:8px';
   note.textContent=missing?(en?'Count not confirmed. Retrying shortly.':'Registro sin confirmar. Volveremos a intentarlo.'):(en?'With optional statistics, we count entries from outside PinguColor, reloads and returns after 20 minutes away.':'Con estadísticas aceptadas, sumamos entradas desde fuera de PinguColor, recargas y vueltas tras 20 minutos fuera.');
   panel.append(note);panel.hidden=false;retryVisit();
 }catch{if(turn===serial){missing=choice==='yes'&&!counted;retryVisit();if(panel){const note=panel.querySelector('small');if(note)note.textContent=en?'Statistics temporarily unavailable. Retrying.':'Estadísticas temporalmente no disponibles. Reintentando.';else{panel.hidden=false;panel.textContent=en?'Statistics temporarily unavailable':'Estadísticas temporalmente no disponibles'}}}}
 }
})();