(()=>{
 const root=document.getElementById('capacidades');
 const belt=root.querySelector('#psc-belt');
 const control=root.querySelector('.psc-tools button');
 control.addEventListener('click',()=>{
   control.setAttribute('aria-pressed',String(belt.classList.toggle('paused')));
 });
 belt.addEventListener('click',event=>{
   const tile=event.target.closest('li');
   if(!tile||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
   const same=tile.classList.contains('chosen');
   belt.querySelectorAll('.chosen').forEach(item=>item.classList.remove('chosen'));
   if(!same)tile.classList.add('chosen');
   if(belt.classList.contains('paused')===same)control.click();
 });
 control.addEventListener('click',()=>{
   if(!belt.classList.contains('paused'))belt.querySelectorAll('.chosen').forEach(item=>item.classList.remove('chosen'));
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

(()=>{
 const rail=document.getElementById('psc-projects');
 if(!rail)return;
 const list=rail.querySelector('ul');
 const button=document.querySelector('[aria-controls="psc-projects"]');
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');
 for(let i=0;i<2;i++){
   const copy=list.cloneNode(true);
   copy.setAttribute('aria-hidden','true');
   copy.querySelectorAll('a').forEach(a=>a.tabIndex=-1);
   rail.append(copy);
 }
 let frame, last, offset=0, visible=false, touching=false, hovering=false;
 function move(now){
   const width=list.getBoundingClientRect().width;
   if(width){
     offset=(offset+Math.min(64,now-last)*.037)%width;
     rail.scrollLeft=offset;
   }
   last=now;
   frame=requestAnimationFrame(move);
 }
 function update(){
   cancelAnimationFrame(frame);
   if(reduce.matches){rail.scrollLeft=0;return;}
   if(!visible || touching || hovering || rail.matches(':has(:focus-visible)') || button.getAttribute('aria-pressed')==='true')return;
   offset=rail.scrollLeft;
   last=performance.now();
   frame=requestAnimationFrame(move);
 }
 button.addEventListener('click',()=>{
   button.setAttribute('aria-pressed',String(button.getAttribute('aria-pressed')!=='true'));
   update();
 });
 rail.addEventListener('pointerenter',e=>{hovering=e.pointerType==='mouse';update()});
 rail.addEventListener('pointerleave',()=>{hovering=false;update()});
 rail.addEventListener('touchstart',()=>{clearTimeout(delay);touching=true;update()},{passive:true});
 let delay;
 function resume(){clearTimeout(delay);delay=setTimeout(()=>{touching=false;update()},1800)}
 ['touchend','touchcancel'].forEach(event=>rail.addEventListener(event,resume));
 rail.addEventListener('focusin',update);
 rail.addEventListener('focusout',()=>requestAnimationFrame(update));
 reduce.addEventListener('change',update);
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(rail);
})();
