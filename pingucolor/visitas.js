(async()=>{
 const panel=document.getElementById('pcStats');
 const en=new URLSearchParams(location.search).get('lang')==='en';
 const fmt=new Intl.NumberFormat(en?'en-GB':'es-ES');
 let visitId='',counted=history.state?.pcSwitch===true;
 if(counted)history.replaceState(null,'',location.href);
 try{sessionStorage.removeItem('pingucolor.visit.v1')}catch{}
 const pref='pc-consent-v1',box=document.getElementById('pcConsent');
 let choice;
 try{const item=JSON.parse(localStorage.getItem(pref));if(item?.until>Date.now())choice=item.value}catch{}
 const edit=document.getElementById('pcConsentEdit');
 edit.onclick=e=>{e.preventDefault();box.hidden=false;document.getElementById('pcNo').focus()};
 box.hidden=!!choice&&location.hash!=='#cookies';
 function decide(value){
   choice=value;box.hidden=true;
   try{localStorage.setItem(pref,JSON.stringify({value,until:Date.now()+180*86400000}))}catch{}
   if(value==='yes')refresh(true);else{refresh(false)}
 }
 document.getElementById('pcYes').onclick=()=>decide('yes');
 document.getElementById('pcNo').onclick=()=>decide('no');
 let serial=0,stamp=0,missing=false;
 const update=()=>{if(!document.hidden&&Date.now()-stamp>60000)refresh(missing&&choice==='yes')};
 let away=null,restoring=false;
 function returnVisit(){
  away=null;visitId='';counted=false;
  try{const item=JSON.parse(localStorage.getItem(pref));choice=item?.until>Date.now()?item.value:null}catch{}
  refresh(choice==='yes')
 }
 window.addEventListener('pagehide',()=>{restoring=true});
 document.addEventListener('visibilitychange',()=>{
   if(document.hidden){away??=Date.now();return}
   if(restoring)return;
   if(away!==null&&Date.now()-away>=20*60000)return returnVisit();
   away=null;update()
 });
 window.addEventListener('pageshow',e=>{restoring=false;if(e.persisted)returnVisit()});
 setInterval(()=>{if(missing||panel.getBoundingClientRect().top<innerHeight)update()},65000);
 refresh(choice==='yes');
 async function refresh(consent){
 const turn=++serial;stamp=Date.now();
 let session;
 if(consent&&!counted){
   visitId ||= Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
   session=visitId
 }
 const read=async write=>{
   const r=await fetch('/api/pingucolor-visitas',{cache:'no-store',...(write?{
     method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({session})
   }:{})});
   if(!r.ok)throw Error('stats');
   return r.json();
 };
 try{
   let missed=false;
   const d=await read(session).catch(async()=>{
    if(!session)throw Error('offline');
    missed=true;return read(false)
   });
   if(turn!==serial)return;
   if(session&&!missed)counted=true;
   const counts=new Map(d.historial.map(x=>[x.fecha,x.visitas]));
   const labels=en?['Today','This month','Total']:['Hoy','Este mes','Total'];
   panel.innerHTML='<div class="welcome"><div class="portrait" aria-hidden="true"></div><div class="bubble">'+
     (en?'Thanks for visiting!':'¡Gracias por venir!')+'<span>'+(en?'Visits to PinguColor':'Visitas a PinguColor')+'</span></div></div><div class="metrics">'+
     [d.hoy,d.mes,d.total].map((v,i)=>'<div><strong>'+fmt.format(v)+'</strong>'+labels[i]+'</div>').join('')+'</div>';
   const metrics=panel.querySelector('.metrics');
   const charts=document.createElement('div');charts.className='pc-charts';panel.append(charts);
   for(const n of [7,30]){
     const days=Array.from({length:n},(_,i)=>{
       const date=new Date(Date.parse(d.fecha+'T00:00:00Z')-(n-1-i)*86400000).toISOString().slice(0,10);
       return [date.slice(5).split('-').reverse().join('/'),counts.get(date)||0];
     });
     const max=Math.max(1,...days.map(x=>x[1]));
     const box=document.createElement('details');
     box.innerHTML='<summary>'+(en?'Last '+n+' days':'Últimos '+n+' días')+' · '+fmt.format(days.reduce((a,x)=>a+x[1],0))+'</summary>'+
       '<div class="bars" aria-hidden="true">'+days.map(([day,v])=>'<i title="'+day+' · '+v+'" style="height:'+(v?Math.max(3,100*v/max):0)+'%"></i>').join('')+'</div>'+
       '<small>'+days[0][0]+' – '+days[n-1][0]+' · Europe/Madrid</small>'+
       '<div class="data" tabindex="0"><table>'+days.reverse().map(([day,v])=>'<tr><th scope="row">'+day+'</th><td>'+fmt.format(v)+'</td></tr>').join('')+'</table></div>';
     const metric=document.createElement('div');
     const value=document.createElement('strong');
     value.textContent=fmt.format(days.reduce((a,x)=>a+x[1],0));
     metric.append(value,n+(en?' days':' días'));
     metrics.insertBefore(metric,metrics.lastElementChild);
     box.open=true;
     const rows=box.querySelector('.data'),more=document.createElement('details');
     more.innerHTML='<summary>'+(en?'Daily breakdown':'Ver por día')+'</summary>';more.append(rows);box.append(more);
     charts.append(box);
   }
   missing=!!missed;
   const note=document.createElement('small');note.style.cssText='display:block;grid-column:1/-1;text-align:center;padding:8px';
   note.textContent=missing?(en?'Count not confirmed. Retrying shortly.':'Registro sin confirmar. Volveremos a intentarlo.'):(en?'With optional statistics, we count entries, reloads and returns after 20 minutes away.':'Con estadísticas aceptadas, sumamos entradas, recargas y vueltas tras 20 minutos fuera.');
   panel.append(note);panel.hidden=false;
 }catch{if(turn===serial){missing=choice==='yes'&&!!consent;panel.hidden=false;panel.textContent=en?'Statistics temporarily unavailable':'Estadísticas temporalmente no disponibles'}}
 }
})();