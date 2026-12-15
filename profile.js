(()=>{
 const root=document.getElementById('capacidades');
 const avatar=root.querySelector('.psc-avatar');
 if(avatar){
   const reduced=matchMedia('(prefers-reduced-motion: reduce)');
   const show=active=>avatar.setAttribute('aria-pressed',String(active));
   avatar.addEventListener('pointermove',e=>{
     if(e.pointerType!=='mouse'||reduced.matches)return;
     const box=avatar.getBoundingClientRect();
     avatar.style.setProperty('--mx',e.clientX-box.left+'px');
     avatar.style.setProperty('--my',e.clientY-box.top+'px');
   });
   avatar.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')show(true)});
   avatar.addEventListener('pointerleave',e=>{
     if(e.pointerType!=='mouse')return;
     show(false);
     avatar.style.removeProperty('--mx');
     avatar.style.removeProperty('--my');
   });
   avatar.addEventListener('click',e=>{
     if(e.pointerType!=='mouse')show(avatar.getAttribute('aria-pressed')!=='true');
   });
   avatar.addEventListener('keydown',e=>{if(e.key==='Escape')show(false)});
   avatar.addEventListener('blur',()=>show(false));
   const caption=avatar.querySelector('.psc-a11y');
   const label=()=>avatar.setAttribute('aria-label','Pedro SC · '+caption.textContent);
   label();
   new MutationObserver(label).observe(caption,{childList:true});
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
