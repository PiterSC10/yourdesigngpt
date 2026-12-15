/* Blue ignition — isolated splash, no scroll lock or external assets. */
;(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const key = 'ydg-ignition-v1';
  if (!document.body || !document.querySelector('#aurora-home') || reduced.matches ||
      location.hash || scrollY > 8 || document.visibilityState === 'hidden') return;
  try { if (sessionStorage.getItem(key)) return; } catch {}
  const host = document.createElement('div');
  const root = host.attachShadow({mode:'open'});
  host.id = 'ydg-ignition';
  host.style.cssText = 'position:fixed;inset:0;z-index:2147483646;display:block;isolation:isolate;touch-action:manipulation';
  root.innerHTML = `<style>
    div{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 49%,#092445 0%,#041124 37%,#010610 78%)}
    canvas{position:absolute;top:50%;left:50%;width:min(99vw,1040px,160vh);height:auto;transform:translate(-50%,-50%)}
    button{position:absolute;right:5%;bottom:max(25px,env(safe-area-inset-bottom));font:12px system-ui;color:#b1ccdf;background:none;border:0;padding:16px;cursor:pointer;letter-spacing:1px}
    button:focus-visible{outline:2px solid cyan}
    </style><div></div><canvas width="1440" height="760" aria-hidden="true"></canvas><button type="button">Saltar →</button>`;
  const c = root.querySelector('canvas'), ctx = c.getContext('2d');
  if (!ctx) return;
  const bg = root.querySelector('div'), skip = root.querySelector('button');
  const mask = document.createElement('canvas');
  mask.width=1440; mask.height=260;
  const ink=mask.getContext('2d');
  if (!ink) return;
  const clamp=x=>Math.min(1,Math.max(0,x));
  const ease=x=>clamp(x)**2*(3-2*clamp(x));
  const rand=i=>Math.abs(Math.sin(i*81.786+7)*4617)%1;
  const gradient=(g,colors)=>{colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;};
  const monitor=new Path2D('M-34 24 H-58 Q-69 24 -69 12 V-46 Q-69 -57 -57 -57 H57 Q69 -57 69 -46 V3 M-15 24 H15 M0 24 V47 M-30 47 H30');
  const cursor=new Path2D('M16 -19 L72 9 L48 15 L64 42 L51 50 L35 21 L19 39 Z');
  function letters(g) {
    g.font='900 154px Inter,Arial,sans-serif';
    if ('letterSpacing' in g) g.letterSpacing='-6px';
    g.textBaseline='alphabetic';
  }
  function draw(t) {
    ctx.clearRect(0,0,1440,760);
    const fire=ease((t-.35)/.31)*(1-ease((t-1.42)/.38));
    const fill=ease((t-.36)/1.31);
    const y=476-fill*222;
    const wave=x=>y+8*Math.sin(x*.021+t*7)+4*Math.cos(x*.052-t*11)+3*Math.sin(x*.123+t*16);
    ctx.save();
    ctx.translate(720,184);
    ctx.lineWidth=7;ctx.lineJoin=ctx.lineCap='round';
    ctx.strokeStyle='#55eaff';ctx.shadowColor='#07aaff';ctx.shadowBlur=22;
    ctx.setLineDash([540]);ctx.lineDashOffset=540*(1-ease(t/.61));ctx.stroke(monitor);
    ctx.globalAlpha=ease((t-.27)/.32);ctx.fillStyle='#edffff';ctx.fill(cursor);ctx.restore();
    letters(ctx);letters(ink);
    const left=ctx.measureText('YourDesign').width;
    const width=left+ctx.measureText('GPT').width;
    const origin=720-width/2;
    ctx.save();ctx.globalAlpha=ease((t-.1)/.4);
    ctx.strokeStyle='#397aab';ctx.lineWidth=1.6;
    ctx.strokeText('YourDesign',origin,429);ctx.strokeText('GPT',origin+left,429);ctx.restore();
    ink.clearRect(0,0,1440,260);
    ink.fillStyle='#f6fbff';ink.fillText('YourDesign',origin,179);
    ink.fillStyle=gradient(ink.createLinearGradient(origin+left,0,origin+width,0),['#34aaff','#00e6ff','#4ffff0']);
    ink.fillText('GPT',origin+left,179);
    ink.save();ink.globalCompositeOperation='source-atop';
    ink.fillStyle=gradient(ink.createLinearGradient(0,y-256,0,y-175),['#ffffff','#00efff','#006bff','transparent']);
    ink.fillRect(0,y-256,1440,81);
    const sweep=(t-1.62)*2620;
    ink.fillStyle=gradient(ink.createLinearGradient(sweep-120,0,sweep+50,70),['transparent','#ffffff','transparent']);
    ink.fillRect(0,0,1440,260);ink.restore();
    ink.save();ink.globalCompositeOperation='destination-in';ink.beginPath();
    for(let x=0;x<=1440;x+=4) ink.lineTo(x,wave(x)-250);
    ink.lineTo(1440,260);ink.lineTo(0,260);ink.closePath();ink.fill();ink.restore();
    ctx.drawImage(mask,0,250);
    ctx.save();ctx.globalCompositeOperation='lighter';
    if(fire>0){
      const haze=ctx.createRadialGradient(720,y,1,720,y,600);
      haze.addColorStop(0,'#0064d4');haze.addColorStop(1,'transparent');
      ctx.save();ctx.translate(0,y*.81);ctx.scale(1,.19);ctx.globalAlpha=.6*fire;
      ctx.fillStyle=haze;ctx.fillRect(0,y-600,1440,1200);ctx.restore();
      for(let i=0;i<176;i++){
        const x=origin+width*(i+.5)/176, base=wave(x);
        const phase=(rand(i)+t*(1.4+rand(i+9)))%1;
        const h=(12+rand(i+73)*83)*Math.sin(Math.PI*phase);
        const bend=17*Math.sin(x*.03+t*9+phase*2);
        ctx.globalAlpha=fire*(1-phase)*.75;
        ctx.fillStyle=gradient(ctx.createLinearGradient(x,base+6,x,base-h),['#42faff','#007bff','#1228ad','transparent']);
        ctx.beginPath();ctx.moveTo(x-9,base+5);
        ctx.bezierCurveTo(x-8,base-h*.45,x+bend,base-h*.5,x-bend*.6,base-h);
        ctx.bezierCurveTo(x+bend*1.6,base-h*.47,x+8,base-h*.32,x+9,base+5);ctx.fill();
      }
      ctx.globalAlpha=fire;ctx.lineWidth=2;ctx.strokeStyle='#77ffff';ctx.shadowColor='#00bbff';ctx.shadowBlur=10;
      ctx.beginPath();for(let x=origin;x<origin+width;x+=3)ctx.lineTo(x,wave(x));ctx.stroke();
      ctx.shadowBlur=0;
    }
    for(let i=0;i<105;i++){
      const p=(rand(i)+t*(.25+rand(i+900)*.8))%1;
      const x=95+1250*rand(i+22)+14*Math.sin(i+t*4);
      ctx.globalAlpha=(.16+.84*fire)*Math.sin(p*Math.PI);
      ctx.fillStyle=i%3?'#00adff':'#bcffff';
      ctx.fillRect(x,460-360*p,1+rand(i)*2,2+p*4);
    }
    ctx.restore();
    ctx.save();ctx.globalAlpha=ease((t-1.48)/.42);ctx.textAlign='center';
    ctx.fillStyle='#a5eaff';ctx.font='600 25px Arial,sans-serif';
    if('letterSpacing' in ctx)ctx.letterSpacing='8px';
    ctx.fillText('WEB DESIGN & DEVELOPMENT',720,545);
    ctx.fillStyle=gradient(ctx.createLinearGradient(230,0,1210,0),['transparent','#06bce8','transparent']);
    ctx.fillRect(230,491,980,2);ctx.restore();
  }
  let frame, timer, start, target;
  function end(){
    cancelAnimationFrame(frame);clearTimeout(timer);host.remove();
    removeEventListener('keydown',end);removeEventListener('wheel',end);
    removeEventListener('pagehide',end);removeEventListener('touchmove',end);
    reduced.removeEventListener?.('change',end);
  }
  function tick(now){
    try{
      start ??= now;
      const t=(now-start)/1000;
      if(t>=2.95)return end();
      if(t<2.33)draw(t);
      const exit=ease((t-2.27)/.66);
      if(exit>0){
        target ??= document.querySelector('#ydg-brand-home .ydg-wordmark')?.getBoundingClientRect();
        const dx=target?.width ? target.left+target.width/2-innerWidth/2 : 0;
        const dy=target?.width ? target.top+target.height/2-innerHeight/2 : 0;
        const ratio=target?.width ? target.width/(c.offsetWidth*.79) : .6;
        c.style.transform='translate(-50%,-50%) translate('+dx*exit+'px,'+dy*exit+'px) scale('+(1+(ratio-1)*exit)+')';
        c.style.opacity=1-ease((t-2.69)/.24);
        bg.style.opacity=1-exit;skip.style.opacity=1-exit;
      }
      frame=requestAnimationFrame(tick);
    }catch{end();}
  }
  try{sessionStorage.setItem(key,'1');}catch{}
  document.body.append(host);
  host.addEventListener('click',end);
  addEventListener('keydown',end);addEventListener('wheel',end,{passive:true});
  addEventListener('touchmove',end,{passive:true});addEventListener('pagehide',end);
  reduced.addEventListener?.('change',end);
  timer=setTimeout(end,3000);frame=requestAnimationFrame(tick);
})();
/* Aurora presentation only: reuse the original forms, portal and language system. */
(()=>{'use strict';
const copy={
es:{home:'Inicio',services:'Servicios',pricing:'Configura tu web',client:'Área de clientes',eyebrow:'DISEÑO WEB PROFESIONAL · MÁLAGA',headline:'¿Quieres una web',highlight:'para tu negocio?',lead:'Tu web profesional en 2 clics, en 2 pagos y lista en 72 horas. Con reservas por WhatsApp, llamadas y mensajes directos.',year:'/año',priceLabel:'de creación + servicio anual',expiry:'Promoción hasta el 31/01/2027 · Primer año: 199 €',cta:'Quiero mi web',projects:'Ver proyectos',terms:'Dominio .es o .com, hosting, SSL y mantenimiento técnico para mantener tu web operativa. Cambios menores ilimitados durante 12 meses; rediseños y funciones avanzadas, aparte.',example:'Ejemplo de diseño · Tu web se adapta a tu negocio',custom:'Diseño a tu medida',customDesc:'Tu identidad, tus servicios y una imagen que conecta con tus clientes.',mobile:'Tu web, también en móvil',mobileDesc:'Una experiencia cuidada en ordenador, tablet y teléfono.',clientDesc:'Accede a tu espacio de cliente desde un único lugar.',store:'Ver YDG-STORE',about:'CV y experiencia',faq:'Preguntas frecuentes'},
en:{home:'Home',services:'Services',pricing:'Configure your website',client:'Client area',eyebrow:'PROFESSIONAL WEB DESIGN · MÁLAGA',headline:'Want a website',highlight:'for your business?',lead:'Your professional website in 2 clicks and 2 payments, ready in 72 hours. With WhatsApp enquiries, calls and direct messages.',year:'/year',priceLabel:'creation + annual service',expiry:'Offer until 31/01/2027 · First year: €199',cta:'I want my website',projects:'View projects',terms:'A standard .es or .com domain, hosting, SSL and technical maintenance to keep your website running. Unlimited minor changes during the 12-month service period; redesigns and advanced features quoted separately.',example:'Design example · Adapted to your business',custom:'Designed for you',customDesc:'Your identity, your services and a design that connects with your customers.',mobile:'Great on mobile too',mobileDesc:'A polished experience on desktop, tablet and phone.',clientDesc:'Access your dedicated client space.',store:'View YDG-STORE',about:'CV & experience',faq:'Frequently asked questions'},
fr:{home:'Accueil',services:'Services',pricing:'Configurez votre site',client:'Espace clients',eyebrow:'CRÉATION WEB PROFESSIONNELLE · MÁLAGA',headline:'Vous voulez un site',highlight:'pour votre activité ?',lead:'Votre site professionnel en 2 clics et 2 paiements, prêt en 72 heures. Avec WhatsApp, appels et messages directs.',year:'/an',priceLabel:'création + service annuel',expiry:'Offre jusqu’au 31/01/2027 · Première année : 199 €',cta:'Je veux mon site',projects:'Voir les projets',terms:'Domaine standard .es ou .com, hébergement, SSL et maintenance technique pour maintenir votre site opérationnel. Modifications mineures illimitées pendant les 12 mois du service ; refontes et fonctions avancées sur devis.',example:'Exemple de design · Adapté à votre activité',custom:'Un design sur mesure',customDesc:'Votre identité et vos services, dans un site qui parle à vos clients.',mobile:'Aussi sur mobile',mobileDesc:'Une expérience soignée sur ordinateur, tablette et téléphone.',clientDesc:'Accédez à votre espace client.',store:'Voir YDG-STORE',about:'À propos de Pedro SC',faq:'Questions fréquentes'},
it:{home:'Home',services:'Servizi',pricing:'Configura il tuo sito',client:'Area clienti',eyebrow:'WEB DESIGN PROFESSIONALE · MÁLAGA',headline:'Vuoi un sito web',highlight:'per la tua attività?',lead:'Il tuo sito professionale in 2 clic e 2 pagamenti, pronto in 72 ore. Contatti tramite WhatsApp, chiamate e messaggi.',year:'/anno',priceLabel:'creazione + servizio annuale',expiry:'Promozione fino al 31/01/2027 · Primo anno: 199 €',cta:'Voglio il mio sito',projects:'Vedi i progetti',terms:'Dominio standard .es o .com, hosting, SSL e manutenzione tecnica per mantenere il sito operativo. Modifiche minori illimitate durante i 12 mesi di servizio; redesign e funzioni avanzate su preventivo.',example:'Esempio di design · Adattato alla tua attività',custom:'Design su misura',customDesc:'La tua identità e i tuoi servizi, con un’immagine che parla ai clienti.',mobile:'Anche su mobile',mobileDesc:'Un’esperienza curata su computer, tablet e telefono.',clientDesc:'Accedi alla tua area clienti.',store:'Vedi YDG-STORE',about:'Chi è Pedro SC',faq:'Domande frequenti'},
de:{home:'Start',services:'Leistungen',pricing:'Website konfigurieren',client:'Kundenbereich',eyebrow:'PROFESSIONELLES WEBDESIGN · MÁLAGA',headline:'Eine Website',highlight:'für Ihr Unternehmen?',lead:'Ihre professionelle Website in 2 Klicks und 2 Zahlungen, in 72 Stunden fertig. Mit WhatsApp-Anfragen, Anrufen und Nachrichten.',year:'/Jahr',priceLabel:'Erstellung + jährlicher Service',expiry:'Angebot bis 31.01.2027 · Erstes Jahr: 199 €',cta:'Meine Website starten',projects:'Projekte ansehen',terms:'Eine Standard-Domain .es oder .com, Hosting, SSL und technische Wartung, damit Ihre Website funktionsfähig bleibt. Unbegrenzte kleinere Änderungen während der 12-monatigen Laufzeit; Redesigns und erweiterte Funktionen nach Angebot.',example:'Designbeispiel · Passend zu Ihrem Unternehmen',custom:'Design nach Maß',customDesc:'Ihre Identität und Leistungen, passend zu Ihren Kunden.',mobile:'Auch mobil überzeugend',mobileDesc:'Ein gutes Erlebnis auf Computer, Tablet und Smartphone.',clientDesc:'Zugang zu Ihrem persönlichen Kundenbereich.',store:'YDG-STORE ansehen',about:'Über Pedro SC',faq:'Häufige Fragen'}
};
function apply(){const lang=(document.documentElement.lang||'es').slice(0,2),c=copy[lang]||copy.es;document.querySelectorAll('[data-aurora]').forEach(el=>{const v=c[el.dataset.aurora];if(v)el.textContent=v});const toggle=document.getElementById('nav-toggle');if(toggle)toggle.setAttribute('aria-label',lang==='es'?'Abrir menú':'Menu');}
const footer=document.querySelector('footer');if(footer){const links=document.createElement('div');links.id='aurora-footer-links';links.innerHTML='<a href="#tienda" id="aurora-store-toggle" data-aurora="store">Ver YDG-STORE</a><a href="#capacidades" data-aurora="about">Sobre Pedro SC</a><a href="#faq" data-aurora="faq">Preguntas frecuentes</a>';footer.prepend(links);document.getElementById('aurora-store-toggle').addEventListener('click',()=>document.getElementById('tienda')?.classList.add('aurora-store-open'));}
function showStoreHash(){if(location.hash==='#tienda')document.getElementById('tienda')?.classList.add('aurora-store-open');}showStoreHash();addEventListener('hashchange',showStoreHash);
const menu=document.getElementById('nav-content');menu?.querySelectorAll('.aurora-links a').forEach(link=>link.addEventListener('click',()=>{if(innerWidth<1001){menu.classList.add('hidden');menu.classList.remove('flex');document.getElementById('nav-toggle')?.setAttribute('aria-expanded','false');}}));
apply();addEventListener('ydg-language-change',apply);
// Keep all pricing and payment logic in the existing application. The hero follows promo expiry.
if(Date.now()>=new Date('2027-02-01T00:00:00+01:00').getTime()){const offer=document.querySelector('.aurora-offer');if(offer){offer.querySelector('.aurora-price').innerHTML='<strong>495 €</strong><span>+</span><strong>150 €<small data-aurora="year">/año</small></strong>';offer.querySelector('.aurora-expiry').remove();apply();}}
})();

/* Keep the original scrolling homepage shown on first paint. No delayed second layout. */
(()=>{
 if(document.body.classList.contains('ydg-classic-hero'))return;
 const main=document.getElementById('main-content');
 const sections=[...main.children].filter(e=>e.tagName==='SECTION');
 const routes=new Set(['aurora-home','portfolio','configurador','incluye','faq','capacidades','tienda','como-funciona','links-importantes','calidad','servicios-web','opiniones']);
 function show(id,scroll=true){
  if(!routes.has(id))id='aurora-home';
  document.body.dataset.auroraView=id;
  sections.forEach(s=>{s.classList.toggle('aurora-active-section',s.id===id);});
  if(id==='tienda')document.getElementById('tienda')?.classList.add('aurora-store-open');
  const menu=document.getElementById('nav-content');menu?.classList.add('hidden');menu?.classList.remove('flex');
  document.getElementById('nav-toggle')?.setAttribute('aria-expanded','false');
  document.querySelectorAll('.aurora-links a').forEach(a=>{a.toggleAttribute('aria-current',a.hash.slice(1)===id||(id==='aurora-home'&&a.hash==='#main-content'));});
  if(scroll)window.scrollTo({top:0,behavior:'instant'});
 }
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');if(!a)return;
  let id=a.getAttribute('href').slice(1);if(id==='main-content'||id==='hero-section')id='aurora-home';
  if(!routes.has(id))return;
  e.preventDefault();e.stopImmediatePropagation();
  history.pushState(null,'',id==='aurora-home'?location.pathname:'#'+id);
  show(id);
 },true);
 const route=()=>show(location.hash.slice(1)||'aurora-home');
 addEventListener('popstate',route);addEventListener('hashchange',route);
 document.querySelector('.aurora-links a[href="#incluye"]')?.remove();
 document.body.classList.add('aurora-focused');
 route();
})();

/* Keep configuration directly accessible and restore the brand click gesture. */
(()=>{
 const nav=document.querySelector('.aurora-nav'),menu=document.getElementById('nav-content'),brand=document.getElementById('ydg-brand-home');
 const configure=menu?.querySelector('a[href="#configurador"]');
 if(configure&&nav&&!nav.querySelector('.aurora-config-direct')){configure.className='aurora-config-direct';nav.insertBefore(configure,document.getElementById('nav-toggle'));}
 if(brand){
  brand.classList.add('aurora-click-brand');
  const cursor=document.createElement('span');cursor.className='aurora-brand-cursor';cursor.setAttribute('aria-hidden','true');
  cursor.innerHTML='<svg viewBox="0 0 25 30" width="22" height="27"><path d="M3 2 22 17l-9 1 4 9-5 2-4-10-6 6Z" fill="currentColor" stroke="#07111f" stroke-width="1.4"/></svg>';
  brand.append(cursor);
  function play(){brand.classList.remove('aurora-brand-playing');void brand.offsetWidth;brand.classList.add('aurora-brand-playing');setTimeout(()=>brand.classList.remove('aurora-brand-playing'),1900);}
  document.addEventListener('click',e=>{if(e.target.closest('#ydg-brand-home'))play();},true);
  // The focused navigation handler intercepts links; pointer feedback is independent.
  brand.addEventListener('pointerdown',play);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)play();
 }
})();

(()=>{
 const links=document.getElementById('aurora-footer-links');
 if(links){const scan=document.createElement('a');scan.href='#calidad';scan.textContent='Escáner web · Simulación';links.append(scan);}
})();

/* Direct navigation on all screen sizes, without a nested menu. */
(()=>{
 // Language flags stay in the original header, rather than moving after the first paint.
 document.getElementById('nav-toggle')?.remove();
 // Preserve the original clean hero without inserting a second set of feature chips.
})();

/* Final compact pass: plain CTA labels and concise contact benefits. */
(()=>{
 function tidy(){
  document.querySelectorAll('.aurora-primary').forEach(a=>{[...a.childNodes].filter(n=>n.nodeType===3).forEach(n=>{n.textContent=n.textContent.replace(/[↗→]/g,'').trim();});});
  const lang=(document.documentElement.lang||'es').slice(0,2);
  const texts={
   es:['Webs para negocios y profesionales con reservas por WhatsApp, llamadas y mensajes directos.','WhatsApp · Reservas','Llamadas directas','Mensajes'],
   en:['Websites for businesses and professionals, with booking enquiries by WhatsApp, direct calls and messages.','WhatsApp · Bookings','Direct calls','Messages'],
   fr:['Sites pour entreprises et professionnels : demandes de réservation par WhatsApp, appels et messages directs.','WhatsApp · Réservations','Appels directs','Messages'],
   it:['Siti per attività e professionisti: richieste di prenotazione via WhatsApp, chiamate e messaggi diretti.','WhatsApp · Prenotazioni','Chiamate dirette','Messaggi'],
   de:['Websites für Unternehmen: Buchungsanfragen per WhatsApp, direkte Anrufe und Nachrichten.','WhatsApp · Anfragen','Direkte Anrufe','Nachrichten']
  }[lang]||null;
  if(texts){document.querySelectorAll('.aurora-contact-features span').forEach((e,i)=>e.textContent=texts[i+1]||'');}
 }
 tidy();addEventListener('ydg-language-change',tidy);
})();

/* Restore the original gradient wordmark and click signature in the main brand. */
(()=>{
 const brand=document.getElementById('ydg-brand-home');
 if(!brand)return;
 const label=brand.querySelector('span:not(.aurora-brand-cursor)');
 if(label)label.innerHTML='<span class="ydg-wordmark">YourDesignGPT</span><small>WEB DESIGN & DEVELOPMENT</small>';
 brand.querySelector('.aurora-brand-cursor')?.remove();
 const cursor=document.createElement('span');cursor.className='ydg-click-cursor';cursor.setAttribute('aria-hidden','true');
 cursor.innerHTML='<svg viewBox="0 0 25 30" width="24" height="28"><path d="M3 2 22 17l-9 1 4 9-5 2-4-10-6 6Z" fill="currentColor" stroke="#07111f" stroke-width="1.4"/></svg>';
 brand.append(cursor);
 const ring=document.createElement('span');ring.className='ydg-click-ring';ring.setAttribute('aria-hidden','true');brand.append(ring);
})();

/* Full visible site navigation, with editorial footer links. */
(()=>{
 const links=document.querySelector('.aurora-links');
 const items=[['#main-content','Inicio'],['#portfolio','Proyectos'],['#incluye','Qué incluye'],['#como-funciona','Cómo trabajamos'],['#calidad','Escáner web'],['#capacidades','CV y experiencia'],['#tienda','YDG Store'],['#faq','Preguntas frecuentes'],['#links-importantes','Contacto']];
 // Preserve the original five navigation tabs; do not rebuild them after paint.
 document.getElementById('aurora-footer-links')?.remove();
 const scan=document.getElementById('calidad');
 if(scan&&!document.getElementById('ydg-scan-scope')){
  const note=document.createElement('p');note.id='ydg-scan-scope';note.textContent='Demostración visual del proceso de revisión. Los resultados de esta animación son orientativos y no constituyen una auditoría técnica en tiempo real.';
  scan.querySelector('.ydg-status-actions')?.before(note);
 }
 const price=document.querySelector('.aurora-offer');
 // Keep the original purple price card unchanged; no late-added badge.
})();

/* Sector previews: independent buttons, accessible native dialog, original selection logic. */
(()=>{
 const cards=[...document.querySelectorAll('#configurador .ydg-choice-card[data-type]')];
 if(!cards.length)return;
 const examples=[
 {brand:'NEXO / STUDIO',title:'Ideas claras.<br>Negocios que crecen.',tag:'CONSULTORÍA & ESTRATEGIA',desc:'Tu próximo paso empieza con una buena conversación.',cta:'Hablemos de tu proyecto',theme:'business',detail:'Servicios, presentación de empresa y contacto directo.',body:'<div class="mp-metrics"><b>01<small>Estrategia</small></b><b>02<small>Diseño</small></b><b>03<small>Resultados</small></b></div>'},
 {brand:'BRASA & SAL',title:'El Mediterráneo,<br>en cada mesa.',tag:'COCINA DE TEMPORADA',desc:'Sabores de aquí. Momentos para quedarse.',cta:'Reservar mesa',theme:'restaurant',detail:'Carta visual, horarios y solicitudes de reserva por WhatsApp.',body:'<div class="mp-food"><i></i><span>Producto fresco · Cocina con alma</span></div><div class="mp-minirow"><b>La carta</b><b>El espacio</b><b>Reserva</b></div>'},
 {brand:'CASA AZUL / BOUTIQUE',title:'Desconecta.<br>Ya has llegado.',tag:'TU REFUGIO JUNTO AL MAR',desc:'Habitaciones con calma y días sin prisa.',cta:'Consultar disponibilidad',theme:'hotel',detail:'Habitaciones, servicios y acceso a reservas o contacto.',body:'<div class="mp-booking"><span>Llegada<big>12 JUN</big></span><span>Salida<big>15 JUN</big></span><span>Huéspedes<big>2 adultos</big></span></div>'},
 {brand:'ALEX / CREATIVE',title:'Diseño con intención.<br>Ideas con carácter.',tag:'PORTFOLIO PERSONAL',desc:'Identidad visual, experiencias digitales y proyectos propios.',cta:'Explora mi trabajo',theme:'personal',detail:'Presentación, proyectos, experiencia y redes profesionales.',body:'<div class="mp-work"><div>TYPE<br><b>Aa</b></div><div>BRAND<br><b>✳</b></div><div>DIGITAL<br><b>↗</b></div></div>'},
 {brand:'LA PAUSA / JOURNAL',title:'Historias que<br>merecen un café.',tag:'CULTURA · VIAJES · IDEAS',desc:'Una mirada curiosa a las pequeñas cosas.',cta:'Leer la última historia',theme:'blog',detail:'Artículos, categorías y una lectura cómoda en cualquier pantalla.',body:'<div class="mp-stories"><article><i></i><small>ESCAPADAS</small><b>El lujo de ir despacio</b></article><article><i></i><small>INSPIRACIÓN</small><b>Una idea para cada día</b></article></div>'},
 {brand:'PULSE / AUDIO',title:'Menos ruido.<br>Más tú.',tag:'DESCUBRE TU NUEVO RITMO',desc:'Una página. Un producto. Todo el protagonismo.',cta:'Descubrir Pulse',theme:'landing',detail:'Propuesta de valor, beneficios y una llamada a la acción clara.',body:'<div class="mp-product"><div class="mp-headphones"><i></i><i></i></div><span>Diseñado para acompañarte.</span></div>'},
 {brand:'ORBIT / LAB',title:'Tu idea no cabe<br>en una plantilla.',tag:'PROYECTOS A MEDIDA',desc:'Experiencias digitales con personalidad propia.',cta:'Cuéntanos tu idea',theme:'custom',detail:'Una referencia creativa para definir contigo un proyecto a medida.',body:'<div class="mp-orbit"><span>IDEA</span><span>DISEÑO</span><span>ACCIÓN</span></div>'},
 {brand:'IMPULSO / ACADEMY',title:'Tu siguiente meta,<br>más cerca.',tag:'APRENDE · PRACTICA · AVANZA',desc:'Tu temario y tus cuestionarios, en un solo lugar.',cta:'Explorar los cursos',theme:'academy',detail:'Temarios, cuestionarios y progreso: funciones según el alcance contratado.',body:'<div class="mp-dashboard"><div><small>MI PROGRESO</small><b>68%</b><i></i></div><ul><li>Temario organizado <b>12 temas</b></li><li>Practica a tu ritmo <b>Test</b></li><li>Tu próxima sesión <b>Continuar</b></li></ul></div>'}
 ];
 const dialog=document.createElement('dialog');dialog.id='ydg-example-dialog';dialog.setAttribute('aria-labelledby','ydg-example-title');
 dialog.innerHTML='<div class="mp-dialog-head"><div><p>INSPÍRATE PARA TU PROYECTO</p><h2 id="ydg-example-title"></h2></div><button type="button" class="mp-close" aria-label="Cerrar ejemplo">×</button></div><p class="mp-description"></p><div class="mp-stage"></div><p class="mp-note">Ejemplo orientativo con marca ficticia. Adaptamos el diseño a tu negocio; las funciones se acuerdan según el alcance.</p><div class="mp-dialog-actions"><button type="button" class="mp-choose">Elegir este tipo</button><button type="button" class="mp-back">Seguir mirando</button></div>';
 document.body.append(dialog);
 let chosen=0,opener=null,previousOverflow='';
 function close(){dialog.close();}
 function render(ex,mobile=false){return '<div class="mp-screen '+ex.theme+(mobile?' mp-phone-screen':'')+'"><div class="mp-site-nav"><b>'+ex.brand+'</b><span>Inicio &nbsp; Colección &nbsp; Contacto</span></div><div class="mp-content"><div class="mp-copy"><small>'+ex.tag+'</small><h3>'+ex.title+'</h3><p>'+ex.desc+'</p><span class="mp-visual-cta">'+ex.cta+' ↗</span></div>'+ex.body+'</div><div class="mp-site-bottom">HECHO PARA TU MARCA <span>Diseño · Experiencia · Conexión</span></div></div>';}
 function open(i,btn){
  chosen=i;opener=btn;const ex=examples[i];
  dialog.querySelector('h2').textContent=cards[i].dataset.type;
  dialog.querySelector('.mp-description').textContent=ex.detail;
  dialog.querySelector('.mp-stage').innerHTML='<div class="mp-desktop"><div class="mp-browser-bar"><i></i><i></i><i></i><span>Vista de ordenador · Ejemplo de diseño</span></div>'+render(ex)+'</div><div class="mp-phone" aria-hidden="true"><div class="mp-notch"></div>'+render(ex,true)+'</div>';
  previousOverflow=document.body.style.overflow;document.body.style.overflow='hidden';dialog.showModal();dialog.querySelector('.mp-close').focus();
 }
 cards.forEach((card,i)=>{
  const wrap=document.createElement('div');wrap.className='ydg-example-choice';card.before(wrap);wrap.append(card);
  const btn=document.createElement('button');btn.type='button';btn.className='ydg-example-open';btn.textContent='Ver ejemplo';btn.setAttribute('aria-label','Ver ejemplo de '+card.dataset.type);btn.setAttribute('aria-haspopup','dialog');btn.addEventListener('click',()=>open(i,btn));wrap.append(btn);
 });
 dialog.querySelector('.mp-close').addEventListener('click',close);
 dialog.querySelector('.mp-back').addEventListener('click',close);
 dialog.querySelector('.mp-choose').addEventListener('click',()=>{cards[chosen].click();close();cards[chosen].focus();});
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();}});
 dialog.addEventListener('close',()=>{document.body.style.overflow=previousOverflow;opener?.focus();});
})();

/* Modern FAQs: preserve original answers and translations, native keyboard-friendly disclosure. */
(()=>{
 const section=document.getElementById('faq');if(!section)return;
 const old=[...section.querySelectorAll('.faq-item')];if(!old.length)return;
 const groups=[[4,6],[1,2,3,5,7,8,9,17],[10,13,15],[11,12,14,16,18]];
 const wording={
 es:['Todo claro antes de empezar','Resuelve tus dudas y da el siguiente paso con confianza.','Todas','Precio y pagos','Diseño y entrega','Dominio y mantenimiento','Cambios y cancelación','¿Cuánto cuesta?','¿Qué incluye?','¿Y después del primer año?','¿Te queda alguna duda?','Habla con nuestro asistente o prepara tu proyecto.','Abrir asistente','Configurar mi web','PREGUNTAS FRECUENTES'],
 en:['Everything clear before you start','Find the answers and take your next step with confidence.','All','Pricing & payments','Design & delivery','Domain & maintenance','Changes & cancellation','How much does it cost?','What is included?','After the first year?','Still have a question?','Ask our assistant or prepare your project.','Open assistant','Configure my website','FREQUENTLY ASKED QUESTIONS'],
 fr:['Tout savoir avant de commencer','Les réponses pour avancer en toute confiance.','Tout','Prix et paiement','Design et livraison','Domaine et maintenance','Modifications et résiliation','Quel est le prix ?','Que comprend le service ?','Après la première année ?','Une autre question ?','Contactez notre assistant ou préparez votre projet.','Ouvrir l’assistant','Configurer mon site','QUESTIONS FRÉQUENTES'],
 it:['Tutto chiaro prima di iniziare','Trova le risposte e fai il prossimo passo con fiducia.','Tutte','Prezzi e pagamenti','Design e consegna','Dominio e manutenzione','Modifiche e cancellazione','Quanto costa?','Cosa è incluso?','Dopo il primo anno?','Hai ancora dubbi?','Chiedi al nostro assistente o prepara il progetto.','Apri assistente','Configura il mio sito','DOMANDE FREQUENTI'],
 de:['Alles klar vor dem Start','Antworten für Ihren nächsten Schritt.','Alle','Preise & Zahlung','Design & Lieferung','Domain & Wartung','Änderungen & Kündigung','Was kostet es?','Was ist enthalten?','Nach dem ersten Jahr?','Noch eine Frage?','Fragen Sie unseren Assistenten oder planen Sie Ihr Projekt.','Assistent öffnen','Website konfigurieren','HÄUFIGE FRAGEN']
 };
 const shell=document.createElement('div');shell.className='ydg-faq-modern';
 shell.innerHTML='<header class="fq-heading"><p data-fq="14"></p><h2 data-fq="0"></h2><div data-fq="1"></div></header><div class="fq-quick" aria-label="Consultas destacadas"><button type="button" data-fq-jump="4"><span>01</span><b data-fq="7"></b></button><button type="button" data-fq-jump="3"><span>02</span><b data-fq="8"></b></button><button type="button" data-fq-jump="11"><span>03</span><b data-fq="9"></b></button></div><div class="fq-filters" role="group" aria-label="Filtrar preguntas"></div><div class="fq-list"></div><div class="fq-help"><div><h3 data-fq="10"></h3><p data-fq="11"></p></div><div><button type="button" class="fq-assistant" data-fq="12"></button><a href="#configurador" data-fq="13"></a></div></div>';
 const filters=shell.querySelector('.fq-filters');
 for(let n=0;n<5;n++){const b=document.createElement('button');b.type='button';b.dataset.fqCategory=n;b.dataset.fq=n+2;b.setAttribute('aria-pressed',String(n===0));filters.append(b);}
 const list=shell.querySelector('.fq-list'),details=[];
 old.forEach((item,i)=>{
  const number=i+1,q=item.querySelector('.faq-question'),answer=item.querySelector('.faq-answer');if(!q||!answer)return;
  const d=document.createElement('details');d.className='fq-card';d.id='ydg-faq-'+number;d.dataset.category=groups.findIndex(g=>g.includes(number))+1;
  const summary=document.createElement('summary');summary.dataset.langKey=q.dataset.langKey;summary.innerHTML=q.querySelector('span')?.innerHTML||q.textContent.trim();d.append(summary);
  const body=document.createElement('div');body.className='fq-answer';while(answer.firstChild)body.append(answer.firstChild);
  if([2,3,4,5,7].includes(number)){const a=document.createElement('a');a.href=[3].includes(number)?'#incluye':'#configurador';a.className='fq-inline-link';a.textContent=number===3?'Ver qué incluye':'Configurar mi web';body.append(a);}
  d.append(body);list.append(d);details.push(d);
  d.addEventListener('toggle',()=>{if(d.open)details.forEach(other=>{if(other!==d)other.open=false;});});
 });
 section.replaceChildren(shell);
 function filter(category){details.forEach(d=>{d.hidden=category!==0&&+d.dataset.category!==category;if(d.hidden)d.open=false;});filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.fqCategory===category)));}
 filters.addEventListener('click',e=>{const b=e.target.closest('button');if(b)filter(+b.dataset.fqCategory);});
 shell.querySelectorAll('[data-fq-jump]').forEach(b=>b.addEventListener('click',()=>{filter(0);const d=document.getElementById('ydg-faq-'+b.dataset.fqJump);details.forEach(x=>x.open=x===d);d?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'center'});d?.querySelector('summary').focus({preventScroll:true});}));
 shell.querySelector('.fq-assistant').addEventListener('click',()=>{const launch=document.getElementById('ya-launch');if(launch?.getAttribute('aria-expanded')!=='true')launch?.click();});
 function translate(){const t=wording[(document.documentElement.lang||'es').slice(0,2)]||wording.es;shell.querySelectorAll('[data-fq]').forEach(el=>el.textContent=t[+el.dataset.fq]);shell.querySelectorAll('.fq-inline-link').forEach(a=>{a.textContent=t[13];});}
 translate();addEventListener('ydg-language-change',translate);
})();

/* Motion for the homepage. Native scroll, no changes to navigation or layout. */
;(() => {
  function start() {
    const hero = document.querySelector('#aurora-home .aurora-visual');
    if (!hero || !window.IntersectionObserver || !hero.animate) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = matchMedia('(min-width: 900px) and (hover: hover) and (pointer: fine)');
    const gallery = document.querySelector('#portfolio-mobile-carousel');
    const seen = new WeakSet();
    const running = new Set();
    const observer = new IntersectionObserver(entries => {
      let order = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        observer.unobserve(el);
        if (reduce.matches || seen.has(el)) continue;
        seen.add(el);
        if (el.contains(document.activeElement) || entry.boundingClientRect.top < 0) continue;
        const delay = Math.min(order++, 3) * 55;
        const distance = desktop.matches ? 24 : 12;
        const animation = el.animate([
          { opacity: .48, translate: '0 ' + distance + 'px' },
          { opacity: 1, translate: '0 0' }
        ], { delay, duration: desktop.matches ? 620 : 420,
             easing: 'cubic-bezier(.2,.72,.24,1)', fill: 'backwards' });
        running.add(animation);
        animation.onfinish = animation.oncancel = () => running.delete(animation);
      }
    }, { rootMargin: '0px 0px -3% 0px' });
    const targets = document.querySelectorAll(
      '.aurora-benefit, #servicios-web h2, #config-title, #portfolio-title, ' +
      '#portfolio .portfolio-card, #included-title, #incluye .included-item, ' +
      '#como-funciona h2, #metodologia h2, #faq h2, .ydg-cap-head, #ydg-store-title'
    );
    let frame = 0;
    function paint() {
      frame = 0;
      const rect = hero.getBoundingClientRect();
      if (rect.top > innerHeight || rect.bottom < -40) return;
      const progress = Math.min(1, Math.max(0, scrollY / innerHeight));
      hero.style.translate = '0 ' + (progress * 32).toFixed(2) + 'px';
      hero.style.scale = String(1 - progress * .048);
    }
    function scroll() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    const glow = document.createElement('span');
    glow.setAttribute('aria-hidden', 'true');
    glow.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:2;border-radius:inherit;background:radial-gradient(230px circle at var(--x) var(--y),rgba(34,211,238,.18),transparent 100%)';
    function highlight(event) {
      const cover = event.target.closest('.portfolio-cover');
      if (!cover || event.pointerType === 'touch') return glow.remove();
      const bounds = cover.getBoundingClientRect();
      glow.style.setProperty('--x', event.clientX - bounds.left + 'px');
      glow.style.setProperty('--y', event.clientY - bounds.top + 'px');
      if (glow.parentNode !== cover) cover.append(glow);
    }
    const clear = () => glow.remove();
    function sync() {
      observer.disconnect();
      running.forEach(animation => animation.cancel());
      cancelAnimationFrame(frame);
      frame = 0;
      removeEventListener('scroll', scroll);
      removeEventListener('resize', scroll);
      gallery?.removeEventListener('pointermove', highlight);
      gallery?.removeEventListener('pointerleave', clear);
      clear();
      hero.style.removeProperty('translate');
      hero.style.removeProperty('scale');
      if (reduce.matches) return;
      targets.forEach(el => { if (!seen.has(el)) observer.observe(el); });
      if (!desktop.matches) return;
      addEventListener('scroll', scroll, { passive: true });
      addEventListener('resize', scroll);
      gallery?.addEventListener('pointermove', highlight);
      gallery?.addEventListener('pointerleave', clear);
      scroll();
    }
    reduce.addEventListener?.('change', sync);
    desktop.addEventListener?.('change', sync);
    sync();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
