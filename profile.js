(()=>{
 const root=document.getElementById('capacidades');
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
