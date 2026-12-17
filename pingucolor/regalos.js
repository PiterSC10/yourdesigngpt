'use strict';
const $=s=>document.querySelector(s);
async function request(data){const r=await fetch('/api/pingu',{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',body:JSON.stringify(data)});if(!r.ok)throw Error('Request failed');return r.json()}
function show(authorized){$('#login').hidden=authorized;$('#manage').hidden=!authorized}
async function status(){try{const result=await request({action:'gift-admin-status'});show(result.authorized===true)}catch{show(false)}}
$('#send').onclick=async e=>{const b=e.target;b.disabled=true;try{await request({action:'gift-admin-start'});$('#loginStatus').textContent='Revisa el correo del administrador.'}catch{$('#loginStatus').textContent='No se pudo enviar el enlace. Inténtalo más tarde.'}finally{b.disabled=false}};
$('#logout').onclick=async()=>{try{await request({action:'gift-admin-logout'});$('#generated').hidden=true;$('#code').textContent='';$('#results').replaceChildren();show(false)}catch{$('#issueStatus').textContent='No se pudo cerrar la sesión.'}};
$('#issue').onsubmit=async e=>{e.preventDefault();const f=e.target,b=f.querySelector('button');b.disabled=true;$('#generated').hidden=true;$('#code').textContent='';$('#issueStatus').textContent='';
 try{const r=await request({action:'gift-invite-issue',email:f.elements.email.value,plan:f.elements.plan.value});$('#code').textContent=r.code;$('#friendLink').value=r.url;$('#generated').hidden=false;$('#lookup').elements.email.value=f.elements.email.value;$('#issueStatus').textContent=r.emailed?'Invitación enviada a tu correo. También puedes copiarla aquí.':'Invitación creada. El correo no pudo enviarse; copia el enlace y el código aquí.'}
 catch{$('#issueStatus').textContent='No se pudo crear el código. Comprueba tu sesión y el correo.'}finally{b.disabled=false}};
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('#friendLink').value+'\nCódigo: '+$('#code').textContent);$('#issueStatus').textContent='Enlace y código copiados.'}catch{$('#issueStatus').textContent='Selecciona y copia el código manualmente.'}};
async function lookup(email){const r=await request({action:'gift-list',email});$('#results').replaceChildren();$('#lookupStatus').textContent=r.gifts.length?r.gifts.length+' regalo(s)':'No hay regalos para este correo.';
 for(const gift of r.gifts){const row=document.createElement('div');row.className='gift-result';const label=document.createElement('span');label.textContent=(gift.plan==='premium'?'Premium':'Plus')+' · '+({pending:'Pendiente',active:'Canjeado',revoked:'Desactivado'}[gift.state]||'Desconocido');row.append(label);
 if(gift.state==='pending'){const button=document.createElement('button');button.className='outline';button.textContent='Desactivar';button.onclick=async()=>{if(!confirm('¿Desactivar este código pendiente? No se podrá canjear.'))return;button.disabled=true;try{await request({action:'gift-revoke',email,id:gift.id});await lookup(email)}catch{$('#lookupStatus').textContent='No se pudo desactivar. Puede que ya se haya canjeado.';button.disabled=false}};row.append(button)}
 $('#results').append(row)}
}
$('#lookup').onsubmit=async e=>{e.preventDefault();try{await lookup(e.target.elements.email.value)}catch{$('#lookupStatus').textContent='No se pudo consultar. Comprueba tu sesión.'}};
(async()=>{if(location.hash.startsWith('#admin=')){const link=location.hash.slice(7);history.replaceState(null,'',location.pathname);try{await request({action:'gift-admin-auth',link});show(true);return}catch{$('#loginStatus').textContent='Enlace caducado o no válido.'}}await status()})();
