(()=>{
 const root=document.getElementById('capacidades');
 const avatar=root.querySelector('.psc-avatar');
 if(avatar){
   const reduced=matchMedia('(prefers-reduced-motion: reduce)');
   avatar.addEventListener('pointermove',event=>{
     if(event.pointerType!=='mouse'||reduced.matches)return;
     const box=avatar.getBoundingClientRect();
     const angle=60*((event.clientX-box.left)/box.width-.5);
     avatar.style.setProperty('--psc-angle',angle+'deg');
   });
   const show=active=>avatar.setAttribute('aria-pressed',String(active));
   avatar.addEventListener('pointerenter',e=>{if(e.pointerType==="mouse")show(true)});
   avatar.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){avatar.style.removeProperty('--psc-angle');show(false)}});
   avatar.addEventListener('click',()=>show(avatar.getAttribute('aria-pressed')!=='true'));
   avatar.addEventListener('keydown',e=>{if(e.key==='Escape')show(false)});
   avatar.addEventListener('blur',()=>show(false));
   const label=()=>avatar.setAttribute('aria-label','Pedro SC · '+({es:'Holograma',en:'Hologram',it:'Ologramma',de:'Hologramm',fr:'Hologramme'}[document.documentElement.lang]||'Holograma'));
   label();
   new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 }
 const belt=root.querySelector('#psc-belt');
 const control=root.querySelector('.psc-tools button');
 control.addEventListener('click',()=>{
   control.setAttribute('aria-pressed',String(belt.classList.toggle('paused')));
 });
 if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const observer=new IntersectionObserver(entries=>{
   for(const entry of entries)if(entry.isIntersecting){
     entry.target.classList.remove('pending');
     observer.unobserve(entry.target);
   }
 },{threshold:0.08});
 root.querySelectorAll('.psc-rise').forEach(item=>{
   item.classList.add('pending');
   observer.observe(item);
 });
})();
