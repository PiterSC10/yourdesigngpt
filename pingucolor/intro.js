(()=>{
 const en=new URLSearchParams(location.search).get('lang')==='en';
 const colors=['#f34457','#ff8a2c','#ffcc25','#84c73a','#15bbaf','#4576ed','#a03bcc'];
 let stop;
 function play(){
  if(stop)stop();
  document.documentElement.classList.add('pinti-first');
  const layer=document.createElement('div');
  layer.id='story';
  layer.innerHTML=`<svg viewBox="0 0 640 610" role="img" aria-label="${en?'PinguColor paints a rainbow':'PinguColor pinta un arcoíris'}">
  <defs>
   <pattern id="paper" width="17" height="17" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="1.2" fill="#eadfcb"/></pattern>
   <linearGradient id="coat" x2="0" y2="1"><stop stop-color="#33456b"/><stop offset="1" stop-color="#191736"/></linearGradient>
   <linearGradient id="hat" x2="0" y2="1"><stop stop-color="#cc7af1"/><stop offset="1" stop-color="#8226b2"/></linearGradient>
   <path id="shine" d="M0 -15Q1 -2 12 0Q1 2 0 15Q-2 2 -12 0Q-1 -2 0 -15"/>
  </defs>
  <rect width="640" height="610" fill="url(#paper)"/>
  <g stroke-linecap="round" fill="none">${colors.map((color,i)=>`<path class="arc" stroke="${color}" stroke-width="14" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" d="M${67+i*14} 278A${253-i*14} ${253-i*14} 0 0 1 ${573-i*14} 278"/>`).join('')}</g>
  <g id="sparkles">${Array.from({length:24},(_,i)=>`<use href="#shine" fill="${colors[i%7]}"/>`).join('')}</g>
  <g id="brand" text-anchor="middle" font-family="F,sans-serif"><text x="320" y="231" font-size="63" textLength="341" lengthAdjust="spacingAndGlyphs" stroke="#fff9ed" stroke-width="12" paint-order="stroke">${[...'PinguColor'].map((l,i)=>`<tspan fill="${colors[i%7]}">${l}</tspan>`).join('')}</text>
  <text x="320" y="270" fill="#231747" font-size="29">${en?'Bring colour to your world!':'¡Dale color a tu mundo!'}</text></g>
  <g id="painter">
   <ellipse cx="0" cy="129" rx="100" ry="12" fill="#583973" opacity=".12"/>
   <g stroke="#28193e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
    <g fill="#ffa42f"><ellipse id="foot1" cx="-42" cy="113" rx="37" ry="15"/><ellipse id="foot2" cx="42" cy="113" rx="37" ry="15"/></g>
    <g id="bodyP">
     <ellipse cy="41" rx="84" ry="77" fill="url(#coat)"/>
     <ellipse cy="54" rx="64" ry="60" fill="#fffdf7"/>
     <path fill="#15bbaf" d="M-45 26H45L61 95Q0 130 -61 95Z"/>
     <path d="M-37 72H37Q38 105 0 106Q-38 105 -37 72" fill="#41ded0"/>
     <path id="leftCoat" fill="#7f35ba" d="M-66 7L-2 20V108Q-39 119 -78 91Z"/>
     <path id="rightCoat" fill="#9939ce" d="M66 7L2 20V108Q39 119 78 91Z"/>
     <path id="wingL" fill="url(#coat)" d="M-65 17Q-122 65 -81 87Q-65 89 -51 39"/>
     <g id="headP">
      <ellipse cy="-40" rx="95" ry="86" fill="url(#coat)"/>
      <path d="M0 -53C-47 -135 -113 -19 -61 16Q0 58 61 16C113 -19 47 -135 0 -53Z" fill="#fffdf5" stroke="none"/>
      <g fill="#fa9a91" stroke="none"><ellipse cx="-58" cy="-4" rx="15" ry="8"/><ellipse cx="58" cy="-4" rx="15" ry="8"/></g>
      <g id="eyes" stroke="none">${[-35,35].map(x=>`<ellipse cx="${x}" cy="-28" rx="15" ry="21" fill="#211935"/><circle cx="${x-4}" cy="-36" r="6" fill="white"/><circle cx="${x+5}" cy="-21" r="3" fill="white"/>`).join('')}</g>
      <path d="M-17 -12Q0 -32 17 -12Q0 24 -17 -12" fill="#ffad2e"/><path d="M-13 -10H13" stroke-width="3"/>
      <g transform="rotate(13 0 -109)"><path d="M9 -145Q5 -169 23 -164L17 -143" fill="#9636ce"/>
      <path d="M-94 -99C-126 -149 18 -187 80 -139Q113 -110 73 -87Q-12 -121 -94 -99Z" fill="url(#hat)"/>
      <path d="M-88 -99Q-6 -124 76 -88" fill="none" stroke="#52247e" stroke-width="12"/>
      <use href="#shine" x="37" y="-132" fill="#ffce30" stroke="none"/></g>
     </g>
     <g id="paintArm"><path d="M58 25Q86 3 109 23Q131 51 84 57Q59 52 58 25" fill="url(#coat)"/>
     <g id="brush"><rect x="-7" y="-84" width="14" height="110" rx="7" fill="#ffcd3c"/><path d="M-13 -93H13L8 -68H-8Z" fill="#b9e8fc"/>
     <path d="M-13 -93Q-26 -115 0 -134Q26 -115 13 -93Z" fill="#ec4b75"/></g></g>
    </g>
   </g>
  </g></svg><button id="skip">${en?'Skip':'Saltar'} →</button>`;
  document.body.append(layer);
  const el=id=>layer.querySelector('#'+id),tx=(id,s)=>el(id).setAttribute('transform',s),opacity=(id,v)=>el(id).setAttribute('opacity',v);
  const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),sin=Math.sin,cos=Math.cos;
  const arcs=layer.querySelectorAll('.arc'),stars=layer.querySelectorAll('#sparkles use');
  let frame,start,elapsed=0,watchdog;
  layer.setAttribute("aria-label",en?"PinguColor introduction":"Presentación de PinguColor");
  const reduced=window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  function resume(){
   clearTimeout(watchdog);cancelAnimationFrame(frame);start=undefined;
   if(document.hidden)return;
   watchdog=setTimeout(()=>stop?.(),12500);
   frame=requestAnimationFrame(draw);
  }
  function key(e){if(e.key==='Escape')stop()}
  stop=()=>{clearTimeout(watchdog);cancelAnimationFrame(frame);layer.remove();document.removeEventListener('keydown',key);stop=null;document.removeEventListener('visibilitychange',resume);window.pintiEnter()};
  document.addEventListener('keydown',key);el('skip').onclick=stop;
  function draw(now){
   if(!layer.isConnected)return;
   if(document.hidden)return;
   if(start!==undefined&&now-start<30){frame=requestAnimationFrame(draw);return}
   if(start!==undefined)elapsed+=Math.min(100,Math.max(0,now-start));
   start=now;
   if(reduced&&elapsed>=2400)return stop();
   const t=reduced?9.2:elapsed/1000;
   if(t>=10)return stop();
   const walk=ease(t/2.1),open=ease((t-2.2)/.72),raise=ease((t-2.85)/.62),paint=ease((t-3.5)/3.45),back=ease((t-6.95)/1.12);
   const wobble=sin(t*12)*(1-walk**8);
   const a=Math.PI*(1-paint),x=320+211*cos(a),y=278-211*sin(a);
   // Track the arc with the tip of the brush, then settle below the wordmark.
   const tilt=-20+40*paint;
   const bx=x-93-134*sin(tilt*Math.PI/180),by=y-34+134*cos(tilt*Math.PI/180);
   const blend=raise*(1-back);
   const px=(-130+310*walk)*(1-blend)+bx*blend+140*back;
   const py=(426+46*back-10*Math.abs(wobble))*(1-blend)+by*blend-13*Math.max(0,sin((t-8.15)*7))*clamp((8.65-t)*3);
   tx('painter',`translate(${px} ${py})`);
   tx('bodyP',`rotate(${wobble*6})`);
   for(const [id,d] of [['foot1',1],['foot2',-1]])tx(id,`translate(0 ${-14*Math.max(0,wobble*d)})`);
   tx('headP',`rotate(${4*sin(t*3)-7*raise} 0 -36)`);
   tx('eyes',`translate(0 -28) scale(1 ${1-.96*Math.pow(Math.max(0,cos((t-2)*2.1)),120)}) translate(0 28)`);
   tx('leftCoat',`rotate(${42*open} -66 7)`);tx('rightCoat',`rotate(${-42*open} 66 7)`);
   tx('wingL',`rotate(${open*(47+15*sin(t*7))} -65 17)`);
   tx('brush',`translate(93 34) rotate(${tilt+back*12*sin(t*7)}) scale(${raise})`);
   arcs.forEach(s=>s.setAttribute('stroke-dashoffset',1-paint));
   const reveal=ease((t-6.85)/.95);opacity('brand',reveal);
   tx('brand',`translate(0 ${18*(1-reveal)})`);
   stars.forEach((s,i)=>{const u=clamp((t-6.8-(i%5)*.11)/2.5),angle=i*2.4,r=170+130*u;
    s.setAttribute('transform',`translate(${320+r*cos(angle)} ${233+r*.57*sin(angle)+88*u*u}) rotate(${u*180}) scale(${sin(Math.PI*u)*.85})`)});
   layer.style.opacity=1;
   frame=requestAnimationFrame(draw);
  }
  document.addEventListener('visibilitychange',resume);
  draw(performance.now());resume();
  clearTimeout(window.pintiBackup);
  document.getElementById('pingu-start')?.remove();
 }
 document.addEventListener('DOMContentLoaded',()=>{document.getElementById('play').onclick=play},{once:true});
 window.addEventListener('pageshow',e=>{if(e.persisted&&!document.querySelector('dialog[open]'))play()});
 try{play()}catch(e){if(stop)stop();document.getElementById('story')?.remove();window.pintiEnter()}
})();
