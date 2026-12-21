(()=>{
const en=new URLSearchParams(location.search).get('lang')==='en',T=(a,b)=>en?b:a;
const backgrounds=['New York','Málaga · Cercanías','Barcelona · Metro','AVE','OUIGO',T('Bus urbano','City bus'),T('Ladrillo','Brick'),T('Cemento','Concrete'),T('Persiana','Shutter')];
const start=document.querySelector('#pcStreet button');
start.onclick=()=>{
 const d=document.createElement('dialog');d.id='streetLab';d.ariaLabel='Graffiti Studio';
 d.innerHTML='<header><strong>Graffiti Studio</strong><div class="line"></div></header><canvas class="scene" width="1440" height="720"></canvas><nav></nav><div class="rack"></div><div class="status" role="status"></div>';
 document.body.append(d);d.showModal();
 const $=q=>d.querySelector(q),scene=$('.scene'),rack=$('.rack'),tip=$('.status'),top=$('header .line'),ctx=scene.getContext('2d');
 function layer(){const a=document.createElement('canvas');a.width=1440;a.height=720;return a}
 const paint=layer(),g=paint.getContext('2d'),bg=layer(),base=bg.getContext('2d'),tag=layer(),tx=tag.getContext('2d');
 let shade=2,family=0,cap=0,width=44,color='#ff4064',surface=-1,tab=0,style=0,word='COLOR',size=1,center=[720,380],active=null,last,hover,dirty=false,request=0,frame=0;
 const history=[],redo=[];
 function btn(parent,name,fn,cls=''){let b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=fn;b.className=cls;parent.append(b);return b}
 function row(cls='line'){let el=document.createElement('div');el.className=cls;rack.append(el);return el}
 function range(parent,label,min,max,val,set){const l=document.createElement('label'),r=document.createElement('input');r.type='range';r.min=min;r.max=max;r.value=val;r.oninput=()=>set(+r.value);l.append(label+' ',r);parent.append(l)}
 function radio(group,n){[...group.children].forEach((el,k)=>el.setAttribute('aria-pressed',String(n===k)))}
 function render(){
  frame=0;ctx.drawImage(bg,0,0);ctx.save();ctx.globalAlpha=.87;ctx.drawImage(paint,0,0);
  if(tab===3)ctx.drawImage(tag,0,0);ctx.globalCompositeOperation='multiply';ctx.globalAlpha=.29;ctx.drawImage(bg,0,0);ctx.restore();
  if(hover&&tab===1){
   ctx.save();ctx.translate(...hover);ctx.rotate(.25);ctx.fillStyle=color;ctx.strokeStyle='#fff';ctx.lineWidth=4;
   for(let j=-1;j<2;j++){ctx.beginPath();ctx.setLineDash([6,7]);ctx.moveTo(3,j*4);ctx.lineTo(59,-40+j*2);ctx.stroke()}
   ctx.setLineDash([]);ctx.fillRect(56,-47,19,16);ctx.beginPath();ctx.roundRect?ctx.roundRect(45,-32,45,82,9):ctx.rect(45,-32,45,82);ctx.fill();ctx.stroke();ctx.fillStyle='#25213b';ctx.fillRect(46,-17,43,33);ctx.fillStyle='white';ctx.font='22px F';ctx.fillText('PC',52,8);ctx.restore()
  }
 }
 function update(){if(!frame)frame=requestAnimationFrame(render)}
 function snapshot(){return g.getImageData(0,0,1440,720)}
 function begin(){if(history.length>=7)history.shift();history.push(snapshot());redo.length=0;dirty=true}
 function undo(from,to){if(!from.length)return;to.push(snapshot());g.putImageData(from.pop(),0,0);update()}
 btn(top,'↶',()=>undo(history,redo)).ariaLabel=T('Deshacer','Undo');
 btn(top,'↷',()=>undo(redo,history)).ariaLabel=T('Rehacer','Redo');
 const save=btn(top,'PNG',()=>{hover=null;render();let a=document.createElement('a');a.download='PinguColor-Graffiti.png';a.href=scene.toDataURL();a.click();if(tab!==3)dirty=false},'hot');save.disabled=true;
 function leave(){if(!dirty||confirm(T('¿Salir sin guardar los últimos trazos?','Leave without saving recent strokes?')))d.close()}
 btn(top,'×',leave).ariaLabel=T('Cerrar','Close');d.oncancel=e=>{e.preventDefault();leave()};d.onclose=()=>{cancelAnimationFrame(frame);d.remove()};
 function background(n){
  let token=++request,im=new Image();save.disabled=true;
  im.onload=()=>{if(token!==request)return;surface=n;base.drawImage(im,0,0,1440,720);save.disabled=false;update();if(tab===0)radio($('.choices'),n)};
  im.onerror=()=>{if(token===request){tip.textContent=T('Prueba otro fondo','Try another backdrop');save.disabled=surface<0}};
  im.src='/street'+n+'.webp'
 }
 const tones=[352,22,47,105,163,195,222,273,314,0];
 function hue(f,s){return 'hsl('+tones[f]+' '+(f===9?0:88)+'% '+(f===9?[99,76,51,24,5]:[87,73,58,43,27])[s]+'%)'}
 const kinds=['Skinny','Pink Dot','Flat','Soft','Triple',T('Goma','Eraser')];
 function paintDot(x,y){
  g.save();g.translate(x,y);let r=width/2;
  g.fillStyle=color;
  if(cap===5)g.globalCompositeOperation='destination-out';
  if(cap===2){g.rotate(-.68);g.fillRect(-r,-r*.18,2*r,.36*r)}
  else if(cap===4){for(let j=-1;j<=1;j++){g.beginPath();g.arc(j*r*.42,j*r*.68,Math.max(1,r*.14),0,7);g.fill()}}
  else{
   r*=cap===0?.28:cap===1?1.32:1;
   if(cap===3){let grad=g.createRadialGradient(0,0,0,0,0,r*1.6);grad.addColorStop(0,color);grad.addColorStop(1,'transparent');g.fillStyle=grad;g.globalAlpha=.19;r*=1.6}
   g.beginPath();g.arc(0,0,r,0,7);g.fill();
   if(cap!==5){g.fillStyle=color;g.globalAlpha=.44;for(let j=0;j<20;j++){let a=Math.random()*6.284,m=r*(.84+Math.random()*.54);g.fillRect(Math.cos(a)*m,Math.sin(a)*m,1+Math.random()*2,2)}}
  }
  g.restore()
 }
 function point(e){let r=scene.getBoundingClientRect();return [(e.clientX-r.left)*1440/r.width,(e.clientY-r.top)*720/r.height]}
 scene.onpointerdown=e=>{if(active!==null||e.button!==0)return;if(tab===0||tab===2)show(1);active=e.pointerId;scene.setPointerCapture(active);last=point(e);if(tab===1){begin();paintDot(...last);hover=last}else{center=last;lettering()}update()};
 scene.onpointermove=e=>{let p=point(e);if(tab===1&&e.pointerType==='mouse'){hover=p;update()}if(active!==e.pointerId)return;
  if(tab===3){center=p;lettering()}else{let dx=p[0]-last[0],dy=p[1]-last[1],steps=Math.ceil(Math.hypot(dx,dy)/Math.max(1,width*.065));for(let j=1;j<=steps;j++)paintDot(last[0]+dx*j/steps,last[1]+dy*j/steps);hover=p}last=p;update()};
 scene.onpointerup=scene.onpointercancel=scene.onlostpointercapture=e=>{if(e.pointerId===active){active=null;hover=null;update()}};
 scene.onpointerleave=()=>{hover=null;update()};

 function piece(c,s,str,ink){
  const x=c.getContext('2d'),v=s%10,j=Math.floor(s/10),font=['F','Arial','F','Georgia','monospace','N','F','Impact','Arial','F'][v];
  x.clearRect(0,0,c.width,c.height);x.save();x.scale(c.width/1440,c.height/720);x.translate(720,360);
  x.font=(v%3===1?'italic ':'')+'900 230px '+font+', sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin=v%3===1?'bevel':'round';
  let letters=Array.from(str.toUpperCase()),weights=letters.map(l=>x.measureText(l).width+8),total=weights.reduce((a,b)=>a+b,0),scale=Math.min(1.45,1130/(total||1));
  x.scale(scale,Math.min(1.4,scale*1.35));x.transform(1,0,[-.12,-.22,.13,0,-.1,-.28,0,.2,-.25,0][v],1,0,0);
  const dark='#201334',edge=['#ffffff','#fff467','#60ffe7','#ff94e1','#d2f670'][j];
  let grad=x.createLinearGradient(0,-94,0,87);grad.addColorStop(0,j===2?edge:'white');grad.addColorStop(.28,ink);grad.addColorStop(.53,ink);grad.addColorStop(.54,j===3?edge:ink);grad.addColorStop(1,j===4?dark:ink);
  for(let pass=0;pass<4;pass++){
   let left=-total/2;
   letters.forEach((l,k)=>{
    let q=(k+.5)/letters.length-.5,odd=k%2?-1:1;
    x.save();x.translate(left+weights[k]/2,[0,odd*12,q*q*205-22,0,q*65,odd*20,Math.sin(q*7)*34,0,Math.abs(q)*112-22,-q*q*240+30][v]);
    x.rotate([.06*odd,0,q*.55,.16*odd,0,.1*odd,Math.cos(q*7)*.15,-.09,.08*odd,-q*.55][v]);x.scale(1,v===7?1.26:v===9?1.1-.4*Math.abs(q):1);
    let bold=[29,10,23,7,12,23,19,14,16,31][v];
    if(pass<3){x.lineWidth=bold+[40,28,17][pass];x.strokeStyle=[dark,edge,dark][pass];x.strokeText(l,pass?0:10,pass?0:18)}
    else{x.lineWidth=bold;x.strokeStyle=x.fillStyle=j===1?ink:grad;x.strokeText(l,0,0);x.fillText(l,0,0);if(j===1){x.lineWidth=3;x.strokeStyle='white';x.strokeText(l,0,0)}}
    x.restore();left+=weights[k]
   })
  }
  x.restore()
 }
 const raw=layer();function lettering(){
  piece(raw,style,word,color);tx.clearRect(0,0,1440,720);tx.drawImage(raw,center[0]-720*size,center[1]-360*size,1440*size,720*size);update()
 }
 function show(i){
  tab=i;hover=null;rack.replaceChildren();rack.scrollTop=0;radio($('nav'),i);update();scene.style.cursor=i===3?'move':i===1?'none':'crosshair';
  tip.textContent=[T('Escenarios recreados para pintar en digital','Recreated scenes for digital art'),T('Desliza sobre la imagen para pintar','Drag to spray'),T('Elige el trazo y pinta arriba','Pick a tip and draw above'),T('Arrastra la palabra y pulsa Fijar','Drag the word and tap Apply')][i];
  if(i===0){
   const list=row('choices');backgrounds.forEach((name,n)=>{let b=btn(list,name,()=>background(n)),im=new Image();im.alt='';im.loading='lazy';im.src='/street'+n+'.webp';b.prepend(im)});radio(list,surface)
  }
  if(i===1){
   const tonesBar=row('line tones'),cans=row('line bottles');
   function pick(){radio(tonesBar,family);radio(cans,shade);color=hue(family,shade);[...cans.children].forEach((el,k)=>el.style.color=hue(family,k))}
   tones.forEach((_,n)=>{let b=btn(tonesBar,'',()=>{family=n;pick()});b.style.setProperty('--tone',hue(n,2));b.ariaLabel=T(['Rojo','Naranja','Amarillo','Verde','Menta','Cielo','Azul','Violeta','Rosa','Gris'],['Red','Orange','Yellow','Green','Mint','Sky','Blue','Purple','Pink','Grey'])[n]});
   for(let j=0;j<5;j++){
    const b=btn(cans,'',()=>{shade=j;if(cap===5){cap=0;show(1)}else pick()});b.ariaLabel=T('Tono ','Shade ')+(j+1);
    b.innerHTML='<svg viewBox="0 0 52 106"><rect x="20" y="2" width="13" height="12" rx="3" fill="currentColor"/><circle cx="26" cy="7" r="2" fill="#222"/><path d="M5 24Q7 14 19 13H33Q45 14 47 24V98Q26 105 5 98Z" fill="#ced4e8" stroke="white" stroke-width="2"/><path fill="currentColor" d="M5 25H47V94H5Z"/><path fill="#201336" d="M5 47L47 33V67L5 81Z"/><text x="12" y="65" font-family="F" font-size="21" fill="white" transform="rotate(-16 24 55)">PC</text><path d="M12 25V94" stroke="white" stroke-opacity=".33" stroke-width="6"/><path d="M43 25V94" stroke="black" stroke-opacity=".16" stroke-width="6"/></svg>'
   }
   pick();const bar=row();btn(bar,kinds[cap],()=>show(2));range(bar,T('Grosor','Width'),6,170,width,v=>width=v);
   btn(bar,T('Limpiar','Clear'),()=>{if(confirm(T('¿Limpiar la pintura?','Clear paint?'))){begin();g.clearRect(0,0,1440,720);update()}})
  }
  if(i===2){
   const group=row('choices');kinds.forEach((k,n)=>{
    const b=btn(group,k,()=>{cap=n;show(1)});
    const sample=document.createElement('canvas');sample.width=220;sample.height=110;const h=sample.getContext('2d');h.fillStyle='#241942';h.fillRect(0,0,220,110);
    h.strokeStyle=n===5?'white':n===1?'#ff71ba':color;h.lineCap='round';h.lineWidth=[4,31,11,30,4,26][n];if(n===3)h.filter='blur(8px)';
    for(let j=0;j<(n===4?3:1);j++){h.beginPath();h.moveTo(32,75-j*10);h.bezierCurveTo(93,1-j*10,100,107-j*10,190,43-j*10);h.stroke()}b.prepend(sample)
   });radio(group,cap)
  }
  if(i===3){
   const bar=row(),input=document.createElement('input');input.maxLength=16;input.value=word;input.ariaLabel=T('Tu palabra','Your word');bar.append(input);
   btn(bar,T('Fijar','Apply'),()=>{if(!word.trim())return;begin();g.drawImage(tag,0,0);show(1)},'hot');
   range(bar,T('Tamaño','Size'),20,155,100*size,v=>{size=v/100;lettering()});
   const list=row('choices');function refresh(){lettering();[...list.children].forEach((b,k)=>piece(b.firstChild,k,word||'ABC',color))}
   input.oninput=()=>{word=input.value;refresh()};
   for(let k=0;k<50;k++){const b=btn(list,['Pop','Outline','Ice','Candy','Shadow'][Math.floor(k/10)]+' '+(k%10+1),()=>{style=k;radio(list,k);lettering()}),c=document.createElement('canvas');c.width=260;c.height=130;b.prepend(c)}
   radio(list,style);refresh()
  }
 }
 ;[T('Fondos','Scenes'),T('Botes','Spray'),T('Boquillas','Tips'),T('Letras','Letters')].forEach((l,i)=>btn($('nav'),l,()=>show(i)));
 show(0);background(6)
}
})();