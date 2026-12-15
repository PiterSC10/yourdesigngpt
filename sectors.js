// Fixed catalogue. The heading, CTA and detail also form the sample landing page.
const sectorPicker = (() => {
 const basic = [
 ['office','Empresa y autónomos','NEXO Studio','Tu negocio, con rumbo','Servicios, equipo y contacto directo','Pedir una consulta','#89eeed'],
 ['hair','Peluquería y estética','AMÉLIE','Un corte que habla de ti','Tratamientos, tarifas y citas por WhatsApp','Pedir cita','#fbc5b7'],
 ['food','Restaurante y cafetería','Brasa & Sal','Del mercado a tu mesa','Carta, horarios y reservas por mensaje','Ver la carta','#f8cb83'],
 ['electric','Electricidad y reformas','VOLTA','Tu casa, en buenas manos','Instalaciones, reformas y proyectos realizados','Pedir presupuesto','#ffd667'],
 ['water','Fontanería y reparaciones','Aquafix','Soluciones a domicilio','Averías, zonas de servicio y llamada directa','Llamar ahora','#81d4ff'],
 ['sport','Entrenador personal','PULSO','Entrena a tu ritmo','Planes, método de trabajo y contacto','Consultar planes','#c9fa66'],
 ['law','Abogados y asesorías','Vera Legal','Hablemos de tu caso','Especialidades, despacho y primera consulta','Solicitar consulta','#edcf92'],
 ['clinic','Clínicas y consultas','Clara Salud','Cuidamos de ti','Equipo médico, especialidades y teléfono','Pedir cita','#9df1e6'],
 ['photo','Fotografía y portfolio','MARA / FOTO','Instantes que permanecen','Galería de proyectos, biografía y contacto','Ver portfolio','#ffd9b2'],
 ['flat','Apartamento turístico','Casa Calma','Días lentos junto al mar','Galería, ubicación y enlace a tu plataforma de reservas','Consultar fechas','#fff0c7'],
 ['shop','Comercio local','BARRIO 12','Piezas con historia','Productos destacados, horario y ubicación','Cómo llegar','#feb993'],
 ['other','Otro negocio','FORMA','Tu oficio, tu historia','Presentación, servicios y contacto en una página','Contactar','#dfc8ff']
 ];
 const custom = [
 ['hotel','Hoteles y resorts','MARÉ Hotels','El viaje empieza aquí','Habitaciones, tarifas por temporada y motor de reservas','Ver disponibilidad','#efd69f'],
 ['store','Tienda online','SHIFT','Muévete diferente','Catálogo con variantes, carrito, pagos y envíos','Comprar ahora','#ffafa6'],
 ['tour','Turismo y experiencias','ISLA','El mar a tu manera','Experiencias privadas, itinerarios y plazas disponibles','Explorar rutas','#83ebff'],
 ['lux','Inmobiliaria','TERRA','Encuentra tu lugar','Buscador por zona, filtros, fichas y solicitud de visitas','Ver propiedades','#e6d3ac'],
 ['edu','Academia y formación','IMPULSO','Tu próxima meta','Campus privado, temarios, cuestionarios y progreso','Ver cursos','#d1b3ff'],
 ['app','Aplicación web','AXIS','Tu equipo, conectado','Panel de gestión, permisos e informes personalizados','Abrir panel','#7ae7ee'],
 ['booking','Sistema de reservas','MESA','Hoy cenamos fuera','Disponibilidad en tiempo real, turnos y confirmaciones','Elegir horario','#ffc189'],
 ['ai','Automatización e IA','ORBIT','Menos tareas repetidas','Asistentes, flujos de trabajo e integración con tu CRM','Ver soluciones','#c0aaff']
 ];
 const form=document.querySelector('#ydg-visual-config-form');
 const one=s=>form.querySelector(s);
 const image=id=>id==='tour'?'jetski-sunset.webp':'assets/sectors/'+id+'.webp';
 const tile=([id,name,brand],advanced)=>`
 <div class="sector-tile">
  <button type="button" class="${advanced?'bespoke-type':'ydg-choice-card'} sector-pick ${id==='office'?'is-selected':''}" data-id="${id}" data-type="${name}" aria-pressed="${id==='office'}">
   <span class="sector-photo"><img loading="lazy" decoding="async" alt="" src="${image(id)}"><em>${brand}</em></span>
   <span class="sector-name">${name}</span>
  </button>
  <button type="button" class="sector-preview" data-preview="${id}" aria-label="Ver ejemplo de ${name}">Ver ejemplo</button>
 </div>`;
 one('#basic-cards').innerHTML=basic.map(item=>tile(item,false)).join('');
 one('#bespoke-cards').innerHTML=custom.map(item=>tile(item,true)).join('');
 const options=(list,mode)=>list.map((name,i)=>`<button type="button" class="ydg-mini-choice ${!i&&mode==='base'?'is-selected':''}" data-mode="${mode}" data-function="${name}"><span>${name}</span></button>`).join('');
 one('.ydg-functions-grid').insertAdjacentHTML('afterbegin',
   options(['Contacto','WhatsApp','Galería','Servicios','Carta o tarifas','Mapa','Reseñas','Preguntas frecuentes','Reserva por enlace'],'base')+
   options(['Reservas en tiempo real','Pagos online','Área privada','Catálogo y filtros','Idiomas','Panel de gestión','Automatizaciones','Blog'],'custom'));
 const isCustom=()=>one('#custom-entry').classList.contains('is-selected');
 const active=()=>one('.bespoke-type.is-selected');
 function select(btn){
   form.querySelectorAll('.bespoke-type').forEach(el=>{
     el.classList.toggle('is-selected',el===btn);
     el.setAttribute('aria-pressed',String(el===btn));
   });
 }
 function sync(){
   const bespoke=isCustom();
   form.closest('#configurador').classList.toggle('bespoke-mode',bespoke);
   form.dataset.mode=bespoke?'custom':'base';
   form.elements['Precio'].value=bespoke?'Presupuesto personalizado':'199 € primer año (99 € + 100 €/año)';
   form.elements['Promoción'].disabled=bespoke;
   form.elements['Modalidad'].value=bespoke?'A medida':'Oferta especial';
   one('#custom-entry').setAttribute('aria-expanded',String(bespoke));
   one('#custom-entry .sector-cta').textContent=bespoke?'Continuar a medida →':'Explorar proyectos a medida →';
   one('#route-caption').textContent=bespoke?'A medida · Presupuesto personalizado':'Oferta especial · '+one('.sector-pick.is-selected').dataset.type;
 }
 const dialog=document.querySelector('#sector-demo');
 let chosen;
 function preview(id){
   const item=[...basic,...custom].find(row=>row[0]===id);
   const [,title,brand,heading,detail,action,color]=item;
   chosen=one('[data-id="'+id+'"]');
   dialog.querySelector('h2').textContent=title;
   dialog.querySelector('.demo-detail').textContent=detail+'.';
   dialog.querySelector('.demo-plan').textContent=custom.includes(item)?'A medida · Presupuesto personalizado':'Oferta especial · 199 € el primer año';
   const screen=dialog.querySelector('.demo-screen');
   screen.style.setProperty('--tone',color);
   screen.classList.toggle('editorial',['hair','law','food','flat','photo','hotel','lux','tour','booking'].includes(id));
   screen.innerHTML=`<img alt="" src="${image(id)}"><div><b>${brand}</b><h3>${heading}</h3><span>${action} ↗</span></div>`;
   screen.classList.remove('phone');
   dialog.querySelector('.demo-size').textContent='Vista móvil';
   dialog.showModal();
 }
 dialog.querySelector('.demo-select').onclick=()=>{dialog.close();chosen.click();chosen.focus({preventScroll:true});};
 dialog.querySelector('.demo-close').onclick=()=>dialog.close();
 dialog.querySelector('.demo-size').onclick=e=>{
   const phone=dialog.querySelector('.demo-screen').classList.toggle('phone');
   e.currentTarget.textContent=phone?'Vista amplia':'Vista móvil';
 };
 form.addEventListener('click',e=>{
   const previewBtn=e.target.closest('[data-preview]');
   if(previewBtn)preview(previewBtn.dataset.preview);
 });
 return {sync,isCustom,active,select};
})();
