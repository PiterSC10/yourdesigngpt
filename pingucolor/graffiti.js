(()=>{
const en=new URLSearchParams(location.search).get('lang')==='en',T=(a,b)=>en?b:a;
const backgrounds=['New York','Málaga · Cercanías','Barcelona · Metro','AVE','OUIGO',T('Bus urbano','City bus'),T('Ladrillo','Brick'),T('Cemento','Concrete'),T('Persiana','Shutter'),T('Metro de Londres','London Underground'),T('Bus de Londres','London bus'),'Portillo · Málaga',T('Avión naranja · easyJet','Orange jet · easyJet'),T('Avión azul · Ryanair','Blue jet · Ryanair'),T('Yate · Marbella','Marbella yacht'),T('Limpieza · Nueva York','NYC sanitation'),T('Limpieza · Málaga','Málaga sanitation'),T('Policía Local · Málaga','Málaga local police')];
const streetURL=n=>n===9?'/london.webp':'/street'+n+'.webp';
const start=document.querySelector('#pcStreet button');
start.onclick=()=>{
 const d=document.createElement('dialog');d.id='streetLab';d.ariaLabel='Graffiti Studio';
 d.innerHTML='<header><strong>Graffiti Studio</strong><div class="line"></div></header><canvas class="scene" width="1440" height="720"></canvas><nav></nav><div class="rack"></div><div class="status" role="status"></div>';
 document.body.append(d);d.showModal();
 const $=q=>d.querySelector(q),scene=$('.scene'),rack=$('.rack'),tip=$('.status'),top=$('header .line'),ctx=scene.getContext('2d');
 function layer(){const a=document.createElement('canvas');a.width=1440;a.height=720;return a}
 const paint=layer(),g=paint.getContext('2d'),bg=layer(),base=bg.getContext('2d'),tag=layer(),tx=tag.getContext('2d');
 let shade=2,family=0,cap=0,width=44,color='#ff4064',surface=-1,tab=0,style=50,word='PINGU',size=.93,center=[720,380],active=null,last,hover,dirty=false,request=0,frame=0;
 const history=[],redo=[];
 function btn(parent,name,fn,cls=''){let b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=fn;b.className=cls;parent.append(b);return b}
 function row(cls='line'){let el=document.createElement('div');el.className=cls;rack.append(el);return el}
 function range(parent,label,min,max,val,set){const l=document.createElement('label'),r=document.createElement('input');r.type='range';r.ariaLabel=label;r.min=min;r.max=max;r.value=val;r.oninput=()=>set(+r.value);l.append(label+' ',r);parent.append(l);if(max===170)pcNib(r,()=>metal?'linear-gradient(#666,#fff,#8995a2)':color)}
 function radio(group,n){[...group.children].forEach((el,k)=>el.setAttribute('aria-pressed',String(n===k)))}
 const panels=[[0,20,360,20,360,137,0,137],[4,166,4,50,9,16,19,8,325,8,342,17,350,112,357,123,357,157,353,157,350,143,339,133,326,132,312,140,305,154,305,165,99,165,96,145,85,134,74,131,62,134,51,146,49,165],[10,139,14,79,23,53,35,48,347,48,355,56,355,138,298,140,295,122,285,114,275,113,265,117,258,128,258,140,94,140,91,122,78,114,66,116,57,127,56,140],[0,10,360,10,360,129,337,134,329,176,0,176],[0,46,24,34,63,25,360,25,360,144,63,144,0,135],[10,85,332,86,352,114,25,114],[74,35,285,35,307,123,74,123],[77,34,289,34,311,117,77,117],[3,151,3,111,12,101,43,86,91,30,111,25,340,23,350,29,357,109,357,151,319,151,315,134,304,123,290,120,273,126,262,142,262,154,84,154,80,137,70,126,55,121,40,124,27,135,23,154]];
 function clipBody(c,n){
  if(n>=9){const pts=panels[n-9];c.beginPath();for(let j=0;j<pts.length;j+=2)c.lineTo(pts[j]*4,pts[j+1]*4);c.closePath();c.clip();return}
  if(n<0||n>5)return;
  c.beginPath();
  if(n===5){
   c.moveTo(0,104);c.lineTo(1440,104);c.lineTo(1440,482);
   c.bezierCurveTo(1340,447,1250,512,1250,608);c.lineTo(1250,653);c.lineTo(221,653);c.lineTo(221,607);
   c.bezierCurveTo(222,498,85,443,0,504);c.closePath()
  }else{
   const [top,bottom]=[[9,568],[104,591],[82,563],[170,613],[123,615]][n];
   c.rect(0,top,1440,bottom-top)
  }
  c.clip()
 }
 let flareKind=0,flareSize=126,flarePower=.94,lightPoint=null;
 function flare(x,u,v,r,k,power){
  x.save();x.translate(u,v);x.scale(r,r);x.globalCompositeOperation='lighter';x.globalAlpha=power;
  const warm=k===2;
  function haloDot(w,h,core,rim,opacity){
   x.save();x.globalAlpha=power*opacity;x.scale(w,h);
   const z=x.createRadialGradient(0,0,0,0,0,1);z.addColorStop(0,core);z.addColorStop(.24,rim);z.addColorStop(1,warm?'#ff8e0000':'#ffffff00');
   x.fillStyle=z;x.fillRect(-1,-1,2,2);x.restore()
  }
  haloDot(1,1,warm?'#fffbd1':'#fff',warm?'#ffac0077':'#ffffff45',k===1?1:.66);
  for(let n=0;n<36;n++){
   x.save();x.rotate(n*2.39996);haloDot(.32+.45*Math.abs(Math.sin(n*17)),.009+.015*(n%3),'#fff',warm?'#ffc12680':'#ffffff80',k===1?.26:.48);x.restore()
  }
  if(k===0)for(let n=0;n<4;n++){x.rotate(Math.PI/4);haloDot(n%2?1:.65,n%2?.052:.024,'white','#ffffffae',.95)}
  if(k===2){
   haloDot(1.75,.066,'white','#ffbe00bc',1);haloDot(1.42,.012,'white','#fffade',1);
   for(let j=1;j<=16;j++){x.save();x.translate(Math.sin(3.92*j)*.68,Math.cos(1.1*j)*.38);haloDot(.025,.025,'white','#ffdf61a0',.85);x.restore()}
  }
  haloDot(k===1?.56:.26,k===1?.56:.26,'white',warm?'#fff69b':'#ffffffca',1);
  haloDot(.15,.15,'white','#fff',1);x.restore()
 }
 function effects(){
  const group=row('choices lights');
  [T('Estrella','Star'),T('Luz suave','Soft glow'),T('Destello dorado','Golden flare')].forEach((label,k)=>{
   const b=btn(group,label,()=>{flareKind=k;radio(group,k)}),c=document.createElement('canvas');c.width=300;c.height=150;
   flare(c.getContext('2d'),150,75,68,k,1);b.prepend(c)
  });radio(group,flareKind);
  const a=row();range(a,T('Tamaño','Size'),15,370,flareSize,v=>flareSize=v);
  range(a,T('Intensidad','Intensity'),10,100,flarePower*100,v=>flarePower=v/100);
  const c=document.createElement('canvas');c.width=600;c.height=150;c.className='pcGlow';rack.append(c);
  function paintLight(){const h=c.getContext('2d');h.clearRect(0,0,600,150);flare(h,300,75,flareSize*.36,flareKind,flarePower)}
  group.addEventListener('click',paintLight);a.addEventListener('input',paintLight);paintLight()
 }

 function render(){
  frame=0;ctx.drawImage(bg,0,0);ctx.save();clipBody(ctx,surface);ctx.globalAlpha=.97;ctx.drawImage(fixed,0,0);ctx.globalAlpha=.87;ctx.drawImage(paint,0,0);ctx.globalAlpha=.97;
  if(tab===3)ctx.drawImage(tag,0,0);if(tab===4&&lightPoint)flare(ctx,...lightPoint,flareSize,flareKind,flarePower);ctx.globalCompositeOperation='multiply';ctx.globalAlpha=.09;ctx.drawImage(bg,0,0);ctx.restore();
  if(hover&&tab===1){
   ctx.save();ctx.translate(...hover);ctx.rotate(.25);ctx.fillStyle=color;ctx.strokeStyle='#fff';ctx.lineWidth=4;
   for(let j=-1;j<2;j++){ctx.beginPath();ctx.setLineDash([6,7]);ctx.moveTo(3,j*4);ctx.lineTo(59,-40+j*2);ctx.stroke()}
   ctx.setLineDash([]);ctx.fillRect(56,-47,19,16);ctx.beginPath();ctx.roundRect?ctx.roundRect(45,-32,45,82,9):ctx.rect(45,-32,45,82);ctx.fill();ctx.stroke();ctx.fillStyle='#25213b';ctx.fillRect(46,-17,43,33);ctx.fillStyle='white';ctx.font='22px F';ctx.fillText('PC',52,8);ctx.restore()
  }
 }
 function update(){if(!frame)frame=requestAnimationFrame(render)}
 function snapshot(){return [g.getImageData(0,0,1440,720),stamps.slice()]}
 function begin(){if(history.length>=7)history.shift();history.push(snapshot());redo.length=0;dirty=true}
 function undo(from,to){if(!from.length)return;to.push(snapshot());let [pixels,items]=from.pop();stamps=items;compose();g.putImageData(pixels,0,0);update()}
 btn(top,'↶',()=>undo(history,redo)).ariaLabel=T('Deshacer','Undo');
 btn(top,'↷',()=>undo(redo,history)).ariaLabel=T('Rehacer','Redo');
 const save=btn(top,'PNG',()=>{hover=null;render();let a=document.createElement('a');a.download='PinguColor-Graffiti.png';a.href=scene.toDataURL();a.click();if(tab!==3)dirty=false},'hot');save.disabled=true;
 function leave(){if(!dirty||confirm(T('¿Salir sin guardar los últimos trazos?','Leave without saving recent strokes?')))d.close()}
 btn(top,'×',leave).ariaLabel=T('Cerrar','Close');d.oncancel=e=>{e.preventDefault();leave()};d.onclose=()=>{cancelAnimationFrame(frame);d.remove()};
 function background(n){
  let token=++request,im=new Image();save.disabled=true;
  im.onload=()=>{if(token!==request)return;surface=n;compose();if(tab===3){const [x,y,w,h]=whole&&trains[surface]||zones[surface];center=[x+w/2,y+h/2];lettering()}base.drawImage(im,0,0,1440,720);save.disabled=false;update();if(tab===0)radio($('.choices'),n)};
  im.onerror=()=>{if(token===request){tip.textContent=T('Prueba otro fondo','Try another backdrop');save.disabled=surface<0}};
  im.src=streetURL(n)
 }
 const tones=[352,22,47,105,163,195,222,273,314,0];
 function hue(f,s){return 'hsl('+tones[f]+' '+(f===9?0:88)+'% '+(f===9?[100,76,51,24,0]:[87,73,58,43,27])[s]+'%)'}
 const kinds=['Skinny','Pink Dot','Flat','Soft','Triple',T('Goma','Eraser')];
 function silver(ctx,y,end){
  const g=ctx.createLinearGradient(0,y,0,end);
  ['#586272','#eff5fc','#fff','#acbac7','#616976','#d2dbe5','#fff','#8993a2'].forEach((v,i)=>g.addColorStop([0,.16,.28,.48,.51,.7,.84,1][i],v));return g
 }
 function paintDot(x,y){
  g.save();g.translate(x,y);let r=width/2;
  g.fillStyle=metal?silver(g,-y,720-y):color;
  if(cap===5)g.globalCompositeOperation='destination-out';
  if(cap===2){g.rotate(-.68);g.fillRect(-r,-r*.18,2*r,.36*r)}
  else if(cap===4){for(let j=-1;j<=1;j++){g.beginPath();g.arc(j*r*.42,j*r*.68,Math.max(1,r*.14),0,7);g.fill()}}
  else{
   r*=cap===0?.28:cap===1?1.32:1;
   if(cap===3){let grad=g.createRadialGradient(0,0,0,0,0,r*1.6);grad.addColorStop(0,metal?'#dce4ef':color);grad.addColorStop(1,'transparent');g.fillStyle=grad;g.globalAlpha=.19;r*=1.6}
   g.beginPath();g.arc(0,0,r,0,7);g.fill();
   if(cap!==5){g.fillStyle=color;g.globalAlpha=.44;for(let j=0;j<20;j++){let a=Math.random()*6.284,m=r*(.84+Math.random()*.54);g.fillRect(Math.cos(a)*m,Math.sin(a)*m,1+Math.random()*2,2)}}
  }
  g.restore()
 }
 function point(e){let r=scene.getBoundingClientRect();return [(e.clientX-r.left)*1440/r.width,(e.clientY-r.top)*720/r.height]}
 const fingers=new Map();
 let anchor=null,sizeBar=null;
 function gesture(){
  const [a,b=a]=fingers.values();
  return {x:(a[0]+b[0])/2,y:(a[1]+b[1])/2,d:Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1])),at:center,z:size}
 }
 function setSize(z){
  size=Math.min(1,Math.max(.15,z));
  if(sizeBar){sizeBar.value=Math.round(size*100);sizeBar.nextElementSibling.textContent=sizeBar.value+'%'}
  lettering(false)
 }
 scene.onpointerdown=e=>{
  if(e.button!==0)return;
  if(tab===4){if(active!==null)return;active=e.pointerId;scene.setPointerCapture(active);lightPoint=point(e);update();return}
  if(tab===3){
   if(fingers.size>=2)return;
   e.preventDefault();scene.setPointerCapture(e.pointerId);fingers.set(e.pointerId,point(e));anchor=gesture();return
  }
  if(active!==null)return;
  if(tab===0||tab===2)show(1);
  active=e.pointerId;scene.setPointerCapture(active);last=point(e);begin();paintDot(...last);hover=last;update()
 };
 scene.onpointermove=e=>{
  const p=point(e);
  if(tab===4){if(e.pointerId===active){lightPoint=p;update()}return}
  if(tab===3){
   if(!fingers.has(e.pointerId))return;
   fingers.set(e.pointerId,p);const v=gesture();
   const [x,y,w,h]=whole&&trains[surface]||zones[surface]||zones[6];center=[Math.max(x,Math.min(x+w,anchor.at[0]+v.x-anchor.x)),Math.max(y,Math.min(y+h,anchor.at[1]+v.y-anchor.y))];
   setSize(anchor.z*v.d/anchor.d);return
  }
  if(tab===1&&e.pointerType==='mouse'){hover=p;update()}
  if(active!==e.pointerId)return;
  let dx=p[0]-last[0],dy=p[1]-last[1],steps=Math.ceil(Math.hypot(dx,dy)/Math.max(1,width*.065));
  for(let j=1;j<=steps;j++)paintDot(last[0]+dx*j/steps,last[1]+dy*j/steps);
  hover=p;last=p;update()
 };
 scene.onpointerup=scene.onpointercancel=scene.onlostpointercapture=e=>{
  if(tab===4&&active===e.pointerId&&lightPoint){if(e.type==='pointerup'){begin();flare(g,...lightPoint,flareSize,flareKind,flarePower)}lightPoint=null}
  if(fingers.delete(e.pointerId)&&fingers.size)anchor=gesture();
  if(e.pointerId===active){active=null;hover=null;update()}
 };
 scene.onpointerleave=()=>{hover=null;update()};

 function piece(c,s,str,ink,custom=false){
  if(s>=50){if(custom)return dreamPiece(c,s,str,fill);
   const prev=[outline,halo,effect,chrome];chrome=false;[,ink,outline,halo,effect]=recipes[s-50];dreamPiece(c,s,str,ink);[outline,halo,effect,chrome]=prev;return}
  if(custom)ink=fill;
  const x=c.getContext('2d'),v=s%10,j=Math.floor(s/10),font=['F','Arial','F','Georgia','monospace','N','F','Impact','Arial','F'][v];
  x.clearRect(0,0,c.width,c.height);x.save();x.scale(c.width/1440,c.height/720);x.translate(720,360);if(custom)ornament(x,effect,halo);
  x.font=(v%3===1?'italic ':'')+'900 230px '+font+', sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin=v%3===1?'bevel':'round';
  let letters=Array.from(str.toUpperCase()),weights=letters.map(l=>x.measureText(l).width+8),total=weights.reduce((a,b)=>a+b,0),scale=Math.min(1.45,1130/(total||1));
  x.scale(scale,Math.min(1.4,scale*1.35));x.transform(1,0,[-.12,-.22,.13,0,-.1,-.28,0,.2,-.25,0][v],1,0,0);
  const dark=custom?outline:'#201334',edge=custom?halo:['#ffffff','#fff467','#60ffe7','#ff94e1','#d2f670'][j];
  let grad=x.createLinearGradient(0,-94,0,87);grad.addColorStop(0,custom&&mixed?topInk:j===2?edge:'white');grad.addColorStop(.28,ink);grad.addColorStop(.53,ink);grad.addColorStop(.54,j===3?edge:ink);grad.addColorStop(1,custom&&mixed?baseInk:j===4?dark:ink);
  for(let pass=0;pass<4;pass++){
   if(custom&&!depth&&pass===0)continue;let left=-total/2;
   letters.forEach((l,k)=>{
    let q=(k+.5)/letters.length-.5,odd=k%2?-1:1;
    x.save();x.translate(left+weights[k]/2,[0,odd*12,q*q*205-22,0,q*65,odd*20,Math.sin(q*7)*34,0,Math.abs(q)*112-22,-q*q*240+30][v]);
    x.rotate([.06*odd,0,q*.55,.16*odd,0,.1*odd,Math.cos(q*7)*.15,-.09,.08*odd,-q*.55][v]);x.scale(1,v===7?1.26:v===9?1.1-.4*Math.abs(q):1);
    let bold=[29,10,23,7,12,23,19,14,16,31][v];
    if(pass<3){x.lineWidth=bold+(custom?[thick*2+10,thick*2+8,thick*2]:[40,28,17])[pass];x.strokeStyle=[dark,edge,dark][pass];x.strokeText(l,pass?0:10,pass?0:18)}
    else{x.lineWidth=bold;x.strokeStyle=x.fillStyle=custom&&chrome?silver(x,-105,105):j===1||custom&&!fade?ink:grad;x.strokeText(l,0,0);x.fillText(l,0,0);if(custom?shine:j===1){x.lineWidth=3;x.strokeStyle='white';x.strokeText(l,0,0)}}
    x.restore();left+=weights[k]
   })
  }
  x.restore()
 }
 const zones=[[55,335,1325,222],[115,363,1220,214],[145,337,1145,206],[55,366,1330,170],[244,267,935,191],[280,388,925,220],[20,18,1400,660],[28,42,1384,610],[92,114,1256,535],...[[396,320,648,220],[28,196,1356,116],[384,332,636,220],[24,256,1284,404],[40,280,1380,244],[104,348,1220,104],[320,168,808,304],[328,160,816,276],[496,128,856,312]]];
 const recipes=[
 ['DREAM · Metro','#39d6ee','#071931','#27a8e1','arrows'],
 ['DREAM · Tram','#39baff','#111b32','#ff7588','bubbles'],
 ['DREAM · Wild','#85e914','#080d25','#337eff','electric'],
 ['DREAM · Candy','#ffffff','#ed3787','#ff95ca','bubbles']];
 let whole=false,metal=false,chrome=false,quick='',fill='#39d6ee',outline='#071931',halo='#27a8e1',effect='arrows',thick=15,shine=true,depth=true,fade=true;
 const glyphs={
 A:'M-54 76L-14 -74 22 -75 60 74M-41 22L40 16',
 B:'M-40 69L-48 -69 -5 -77 38 -65 41 -31 2 -7 -38 1M-4 -5L46 6 49 37 18 68 -38 74',
 C:'M44 -48L20 -74 -31 -57 -52 14 -33 67 15 73 49 42',
 D:'M-36 71L-49 -74 9 -67 53 -28 44 24 -6 65 -36 71',
 E:'M49 -76L-44 -62 -38 71 50 60M-39 1L29 -10',
 F:'M50 -75L-44 -64 -34 75M-40 -1L28 -9',
 G:'M43 -57L14 -78 -35 -53 -49 22 -18 73 40 56 48 3 6 8',
 H:'M-49 -70L-41 75M44 -77L48 68M-44 4L46 -9',
 I:'M-32 -69L33 -75M0 -72L3 71M-28 76L34 68',
 J:'M-19 -69L52 -76M27 -72L32 39 5 74 -44 58 -51 28',
 K:'M-44 -72L-38 76M50 -78L-38 7 55 74',
 L:'M-45 -75L-37 74 53 60',
 M:'M-56 74L-54 -76 0 1 50 -75 57 74',
 N:'M-49 74L-52 -74 47 68 45 -77',
 O:'M-14 -71L29 -74 51 -28 38 39 6 74 -38 59 -51 -8 -33 -59Z',
 P:'M-37 76L-49 -70 13 -77 50 -51 38 -12 -40 13',
 Q:'M-14 -71L29 -74 51 -28 38 39 6 74 -38 59 -51 -8 -33 -59ZM6 28L58 85',
 R:'M-37 74L-52 -74 19 -68 52 -43 34 -19 -38 6 57 73',
 S:'M49 -65L4 -78 -46 -46 -41 -13 40 14 47 44 10 76 -48 60',
 T:'M-55 -62L54 -77M-4 -70L7 75',
 U:'M-51 -67L-42 45 -5 76 41 52 49 -78',
 V:'M-52 -70L-2 76 54 -77',
 W:'M-61 -71L-38 73 1 -2 43 75 58 -77',
 X:'M-50 -72L54 72M49 -78L-52 78',
 Y:'M-55 -71L0 6 53 -77M0 6L5 78',
 Z:'M-50 -61L48 -76 -44 75 51 59'
 };
 const collection=[
 ['Tren turquesa','Turquoise train',50,'59d5de 95eeef 266c99 11152a 4579a0','arrows',-.12],
 ['Azul y blanco','Blue and white',52,'ffffff e9f1fb 708fc4 16264d 356ac6','electric',-.29],
 ['Rosa y verde','Pink and green',50,'ff8b99 ff435e 8c0b38 290e25 26c89f','arrows',.19],
 ['Verde neón','Neon green',53,'e5ff29 7fff00 b1db00 1a0b23 f93290','arrows',-.32],
 ['Plata y rojo','Silver and red',50,'ffffff c3c9cf 757d89 141414 f3231b','none',-.17],
 ['Cósmico neón','Cosmic neon',52,'65ffef fb23c5 772bdf 241244 ffd332','electric',-.37],
 ['Metro rosa','Pink metro',51,'ffffff eae8e7 b1a5ac 171321 db4078','none',0],
 ['Málaga verde','Málaga green',50,'cbff32 89b428 41782f 161f19 e7f1bc','none',-.2],
 ['Verde eléctrico','Electric green',52,'c4ff24 70dd10 147944 101832 176eff','electric',-.22],
 ['Málaga bubble','Málaga bubble',51,'9de4ff 33baf9 1a6fd0 18142c fa8384','bubbles',-.15],
 ['Multicolor','Multicolour',50,'da54da ff7d4a ffe43a 13213d 45d8fc','arrows',.07],
 ['Bajo el puente','Under the bridge',52,'ffffff ffb6e3 fc428e 190f34 21dfff','arrows',-.26],
 ['Telaraña','Spider web',52,'fff8ae ffc835 ff6d11 341122 de262a','web',-.07],
 ['Blackbook 3D','Blackbook 3D',52,'ff8a6c ef2020 861026 281629 58dae7','arrows',.18],
 ['Pompas verdes','Green bubbles',53,'94ffbc 00af7c 006052 10392f f2fff7','bubbles',-.11],
 ['Geométrico','Geometric',50,'fff666 f0b412 c7890e 142530 41b9e8','arrows',.24],
 ['Luna','Moon',52,'fffe9d fbc941 907431 102e32 4cefad','moon',-.34]
 ];
 let edition=-1,topInk='#ffffff',baseInk='#071931',mixed=false;
 function selectDream(n){
  const [es,eng,s,swatches,e]=collection[n];edition=n;style=s;quick='';whole=chrome=false;fade=shine=depth=mixed=true;effect=e;thick=n===13?21:14;
  [topInk,fill,baseInk,outline,halo]=swatches.split(' ').map(v=>'#'+v)
 }
 function dreamThumbs(group){
  const state=[edition,style,quick,whole,chrome,fade,shine,depth,mixed,effect,thick,topInk,fill,baseInk,outline,halo];
  [...group.children].forEach((el,k)=>{selectDream(k);dreamPiece(el.firstChild,style,word||'DREAM',fill)});
  [edition,style,quick,whole,chrome,fade,shine,depth,mixed,effect,thick,topInk,fill,baseInk,outline,halo]=state
 }
 function specialDecor(x,e,col){
  x.save();x.strokeStyle=col;x.lineWidth=5;
  if(e==='web'){
   for(let side of [-1,1]){x.save();x.scale(side,1);x.translate(655,-222);
    for(let i=0;i<8;i++){const a=i*Math.PI/14;x.beginPath();x.moveTo(0,0);x.lineTo(-335*Math.cos(a),335*Math.sin(a));x.stroke()}
    for(let r=56;r<335;r+=53){x.beginPath();x.moveTo(-r,0);for(let i=1;i<=7;i++){const a=i*Math.PI/14,b=a-Math.PI/28;x.quadraticCurveTo(-.87*r*Math.cos(b),.87*r*Math.sin(b),-r*Math.cos(a),r*Math.sin(a))}x.stroke()}
    x.restore()}
  }else{
   x.fillStyle=col;x.shadowColor=col;x.shadowBlur=12;x.beginPath();x.arc(443,-104,137,0,7);x.arc(489,-136,117,0,7);x.fill('evenodd');
   for(let j=0;j<21;j++){let a=j*2.4;x.fillRect(Math.sin(a)*620,Math.cos(a)*240,8,8)}
  }x.restore()
 }

 function ornament(x,e,col){
  if(e==='web'||e==='moon')return specialDecor(x,e,col);
  if(e==='none')return;
  x.save();x.fillStyle=col;x.strokeStyle=col;x.lineWidth=7;x.lineJoin='round';
  for(let k=0;k<2;k++){
   x.save();x.scale(k?-1:1,1);
   if(e==='bubbles'){
    for(let n=0;n<12;n++){
     let u=485+((n*53)%148),v=(n*89)%304-144,r=16+(n*19)%49;
     x.beginPath();x.arc(u,v,r,0,7);x.fill();x.save();x.strokeStyle='#ffffffbd';x.lineWidth=5;x.beginPath();x.arc(u,v,r*.72,3.55,4.78);x.stroke();x.restore()
    }
   }else if(e==='drips'){
    for(let n=0;n<9;n++){let u=18+n*56,h=96+n*69%97;x.beginPath();x.moveTo(u,42);x.lineTo(u,h);x.stroke();x.beginPath();x.arc(u,h,7,0,7);x.fill()}
   }else{
    for(let s of [-1,1]){x.save();x.scale(1,s);x.fill(new Path2D(e==='electric'?'M230 65L432 127 413 85 654 202 480 72 504 128 333 31Z':'M375 42L537 83 592 132 563 151 686 184 632 78 620 110 547 53Z'));x.restore()}
   }
   x.restore()
  }
  x.restore()
 }
 function dreamPiece(c,s,str,ink){
  const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);x.save();x.scale(c.width/1440,c.height/720);x.translate(720,360);
  ornament(x,effect,halo);
  const a=Array.from(str.toUpperCase()),wild=s===52,bubble=s===51||s===53,advance=edition>=0&&bubble?158:141;
  x.scale(Math.min(1.95,1070/(Math.max(1,a.length)*advance)),1.54);
  x.lineJoin=bubble?'round':'miter';x.miterLimit=2.3;x.lineCap=bubble?'round':'butt';
  const grad=x.createLinearGradient(0,-95,0,102);grad.addColorStop(0,mixed?topInk:'#fff');grad.addColorStop(mixed?.49:.25,ink);grad.addColorStop(.55,ink);grad.addColorStop(1,mixed?baseInk:s===53?'#ffbfdf':outline);
  for(let pass=0;pass<4;pass++){
   if(!depth&&pass===0)continue;
   a.forEach((v,k)=>{
    let side=k%2?1:-1,shape=!bubble&&glyphs[v]?new Path2D(glyphs[v]):null;
    x.save();x.translate((k-(a.length-1)/2)*advance,side*(wild?13:6));x.rotate(side*(wild?.19:bubble?.075:.1));x.transform(1,wild?-.14:0,edition>=0?collection[edition][6]:wild?-.34:-.14,1,0,0);if(edition>=0){x.translate(0,Math.sin((k+1)*(edition+1))*9);if(edition===15)x.rotate(side*.15)}
    if(pass===0)x.translate(14,20);
    const color=[outline,halo,outline,chrome?silver(x,-100,100):fade?grad:ink][pass];
    x.lineWidth=(shape?(wild?36:39):s===53?(edition>=0?9:25):10)+[thick*2+9,thick*2+(chrome?23:13),thick*2,0][pass];
    x.strokeStyle=x.fillStyle=color;
    if(pass===3&&edition>=0&&bubble&&v.trim()){x.save();x.strokeStyle=outline;x.lineWidth+=6;x.font='900 198px F,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.strokeText(v,0,0,148);x.restore()}
    if(pass===3&&chrome&&whole&&shine){x.save();x.strokeStyle="#ffffff";x.lineWidth+=10;if(shape)x.stroke(shape);else{x.font="900 198px F,Arial,sans-serif";x.textAlign="center";x.textBaseline="middle";x.strokeText(v,0,0,148)}x.restore()}
    if(shape)x.stroke(shape);else{x.font='900 198px F,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.strokeText(v,0,0,148);x.fillText(v,0,0,148)}
    if(pass===3&&v.trim()){
     if(whole&&chrome&&shine){x.save();x.lineWidth=3.5;x.strokeStyle='#fff';x.lineCap='round';x.beginPath();x.moveTo(-44,-36);x.quadraticCurveTo(-43,-69,-10,-69);x.stroke();x.restore()}
     if(wild&&shape){x.fillStyle=ink;x.fill(new Path2D(side>0?'M-50 -54L-97 -126 -21 -65Z':'M-46 47L-72 129 -16 60Z'))}
     if(shine){x.fillStyle='white';x.beginPath();x.ellipse(-31,-55,13,4,-.54,0,7);x.fill();x.beginPath();x.arc(-12,-63,3.4,0,7);x.fill()}
    }
    x.restore()
   })
  }
  x.restore()
 }
 let sparkle=false,glare=false;
 function glints(c){
  if(!word.trim()||(!sparkle&&!glare))return;
  const [l,t,w,h]=trim(),x=c.getContext('2d');if(w<=0||h<=0)return;
  x.save();x.globalCompositeOperation='source-atop';
  if(glare){
   const v=x.createLinearGradient(0,t,0,t+h);v.addColorStop(0,'#ffffff00');v.addColorStop(.24,'#ffffffbb');v.addColorStop(.36,'#ffffff00');v.addColorStop(.8,'#ffffff00');v.addColorStop(.86,'#ffffff77');v.addColorStop(1,'#ffffff00');x.fillStyle=v;x.fillRect(0,0,c.width,c.height)
  }
  if(sparkle){
   x.globalCompositeOperation='source-over';const px=x.getImageData(0,0,c.width,c.height).data;
   for(const f of [.17,.52,.85]){
    const u=Math.round(l+w*f);let v=Math.max(0,t);while(v<t+h&&px[(v*c.width+u)*4+3]<120)v++;
    if(v>=t+h)continue;
    x.save();x.translate(u,v+13);x.scale(.75,.95);
    const gradient=x.createRadialGradient(0,0,1,0,0,57);gradient.addColorStop(0,'white');gradient.addColorStop(1,'#ffffff00');x.fillStyle=gradient;x.fillRect(-57,-57,114,114);x.fillStyle='white';x.fill(new Path2D('M0 -47Q2 -3 39 0Q2 3 0 47Q-2 3 -39 0Q-2 -3 0 -47Z'));x.restore()
   }
  }
  x.restore()
 }
 const raw=layer(),fixed=layer(),fx=fixed.getContext('2d');
 let stamps=[],bounds;
 function trim(){
  let px=raw.getContext('2d').getImageData(0,0,1440,720).data,l=1440,r=0,t=720,b=0;
  for(let j=3;j<px.length;j+=4)if(px[j]){let n=j>>2,u=n%1440,v=Math.floor(n/1440);if(u<l)l=u;if(u>r)r=u;if(v<t)t=v;if(v>b)b=v}
  return [l,t,r-l+1,b-t+1]
 }
 const trains=[[14,19,1412,539],[12,105,1416,473],[10,90,1420,460],[10,170,1420,427],[10,122,1420,482],[15,111,1410,347],null,null,null,...[[4,84,1432,460],[32,64,1328,452],[96,216,1296,232],[8,44,1416,464],[124,136,1312,408],[104,344,1224,112],[300,144,840,344],[312,140,836,324],[464,104,912,368]]];
 function place(target,img,box,at,z,full){
  const [x,y,w,h]=full&&trains[surface]||zones[surface]||zones[6],bw=box[2],bh=box[3];if(bw<1||bh<1)return;
  const scale=Math.min(w/bw,h/bh)*z,edge=Math.max(0,(z-.93)/.07),hh=full?h*z:bh*scale+(h*z-bh*scale)*edge,ww=full?w*z:Math.min(w*z,bw*scale*(trains[surface]?1.32:1))*(1-edge)+w*z*edge;
  const l=Math.max(x,Math.min(x+w-ww,at[0]-ww/2)),top=Math.max(y,Math.min(y+h-hh,at[1]-hh/2));
  target.drawImage(img,...box,l,top,ww,hh)
 }
 function compose(){fx.clearRect(0,0,1440,720);for(const a of stamps)place(fx,...a)}
 function lettering(rebuild=true){
  if(rebuild){piece(raw,style,word,color,true);glints(raw);bounds=trim()}
  tx.clearRect(0,0,1440,720);place(tx,raw,bounds,center,size,whole);update()
 }
 const looks=[
 ['Plata','Silver',51,'#c7cdd7','#06060a','#fa1425','none'],
 ['Whole Train','Whole Train',51,'#cad2dc','#050508','#ff1526','none'],
 ['Burbuja','Bubble',53,'#ff81cd','#5f157a','#fff9ff','none'],
 ['Pompas','Foam',51,'#54e4fa','#13387d','#bc81fa','bubbles'],
 ['Metro','Metro',50,'#39d6ee','#071931','#27a8e1','arrows'],
 ['Wild','Wild',52,'#85e914','#080d25','#337eff','electric'],
 ['Chicle','Gum',26,'#ff46b5','#581d4c','#ffe361','drips'],
 ['Lava','Lava',34,'#ff5b12','#48152b','#ffca20','electric'],
 ['Hielo','Ice',22,'#87feff','#11134f','#22a1f0','bubbles'],
 ['Oro','Gold',47,'#ffd44a','#22142c','#f89e15','none'],
 ['Neón','Neon',15,'#47ff96','#10213a','#fe47dd','arrows'],
 ['Violeta','Violet',9,'#b670ff','#1e094d','#8affec','drips']
 ];
 function loadLook(n){
  edition=-1;mixed=false;
  const p=looks[n];quick=T(p[0],p[1]);[, ,style,fill,outline,halo,effect]=p;
  whole=n===1;chrome=n<=1;thick=chrome?19:14;depth=!chrome;shine=fade=true
 }
 function miniatures(group){
  const state=[quick,style,fill,outline,halo,effect,whole,chrome,thick,depth,shine,fade,edition,mixed];
  [...group.children].forEach((el,n)=>{loadLook(n);piece(el.firstChild,style,word||'ABC',fill,true)});
  [quick,style,fill,outline,halo,effect,whole,chrome,thick,depth,shine,fade,edition,mixed]=state
 }
 function show(i){
  lightPoint=null;active=null;fingers.clear();anchor=null;sizeBar=null;
  tab=i;hover=null;rack.replaceChildren();rack.scrollTop=0;radio($('nav'),i);update();scene.style.cursor=i===3?'move':i===1?'none':'crosshair';
  tip.textContent=[T('Escenarios recreados para pintar en digital','Recreated scenes for digital art'),T('Desliza sobre la imagen para pintar','Drag to spray'),T('Elige el trazo y pinta arriba','Pick a tip and draw above'),T('Mueve con un dedo, ajusta con dos y pulsa Fijar','Drag, pinch to resize and tap Apply'),T('Toca para colocar un brillo. Arrastra antes de soltar.','Touch and drag to place a glow.')][i];
  if(i===4)effects();
  if(i===0){
   const list=row('choices');list.classList.add('places');backgrounds.forEach((name,n)=>{let b=btn(list,name,()=>background(n)),im=new Image();im.alt='';im.loading='lazy';im.src=n>=9?'/studio-thumb'+n+'.webp':streetURL(n);b.prepend(im)});radio(list,surface)
  }
  if(i===1){
   const tonesBar=row('line tones'),cans=row('line bottles');
   function pick(){radio(tonesBar,metal?12:family===9&&shade===0?10:family===9&&shade===4?11:family);radio(cans,shade);color=metal?'#c3cdd8':hue(family,shade);rack.querySelector('.pcNib')?.refresh?.();[...cans.children].forEach((el,k)=>el.style.color=hue(family,k))}
   tones.forEach((_,n)=>{let b=btn(tonesBar,'',()=>{metal=false;family=n;pick()});b.style.setProperty('--tone',hue(n,2));b.ariaLabel=T(['Rojo','Naranja','Amarillo','Verde','Menta','Cielo','Azul','Violeta','Rosa','Gris'],['Red','Orange','Yellow','Green','Mint','Sky','Blue','Purple','Pink','Grey'])[n]});
   for(let j=0;j<5;j++){
    const b=btn(cans,'',()=>{shade=j;metal=false;if(cap===5){cap=0;show(1)}else pick()});b.ariaLabel=T('Tono ','Shade ')+(j+1);
    b.innerHTML='<svg viewBox="0 0 52 106"><rect x="20" y="2" width="13" height="12" rx="3" fill="currentColor"/><circle cx="26" cy="7" r="2" fill="#222"/><path d="M5 24Q7 14 19 13H33Q45 14 47 24V98Q26 105 5 98Z" fill="#ced4e8" stroke="white" stroke-width="2"/><path fill="currentColor" d="M5 25H47V94H5Z"/><path fill="#201336" d="M5 47L47 33V67L5 81Z"/><text x="12" y="65" font-family="F" font-size="21" fill="white" transform="rotate(-16 24 55)">PC</text><path d="M12 25V94" stroke="white" stroke-opacity=".33" stroke-width="6"/><path d="M43 25V94" stroke="black" stroke-opacity=".16" stroke-width="6"/></svg>'
   }
   for(let j of [0,4]){let b=btn(tonesBar,'',()=>{metal=false;family=9;shade=j;if(cap===5)cap=0;show(1)});b.style.setProperty('--tone',j?'#000':'#fff');b.ariaLabel=j?T('Negro','Black'):T('Blanco','White')}
   btn(tonesBar,'',()=>{metal=true;family=9;shade=2;if(cap===5)cap=0;show(1)},'silver').ariaLabel=T('Plata','Silver');
   pick();const bar=row();btn(bar,T('Efectos','Effects'),()=>show(4));btn(bar,kinds[cap],()=>show(2));range(bar,T('Grosor','Width'),6,170,width,v=>width=v);
   btn(bar,T('Limpiar','Clear'),()=>{if(confirm(T('¿Limpiar la pintura?','Clear paint?'))){begin();stamps=[];compose();g.clearRect(0,0,1440,720);update()}})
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
   btn(bar,T('Fijar','Apply'),()=>{if(!word.trim())return;begin();const im=layer();im.getContext('2d').drawImage(raw,0,0);stamps.push([im,bounds,center,size,whole]);compose();show(1)},'hot');
   range(bar,T('Tamaño','Size'),15,100,100*size,v=>setSize(v/100));
   sizeBar=bar.querySelector('input[type=range]');const pct=document.createElement('output');pct.textContent=sizeBar.value+'%';sizeBar.after(pct);
   btn(bar,T('Hasta el filo','Fit edges'),()=>{const [x,y,w,h]=whole&&trains[surface]||zones[surface]||zones[6];center=[x+w/2,y+h/2];setSize(1)});
   const picker=row(),dreamGroup=row('quickLooks'),quickbar=row('quickLooks');
   let dreamMode=edition>=0;
   function reveal(b){dreamMode=b;dreamGroup.hidden=!b;quickbar.hidden=b;radio(picker,b?0:1);if(b)dreamThumbs(dreamGroup);else miniatures(quickbar)}
   btn(picker,'DREAM · 17',()=>reveal(true));btn(picker,T('Rápidos · 12','Quick · 12'),()=>reveal(false));
   collection.forEach((v,n)=>{
    const b=btn(dreamGroup,(n+1)+' · '+T(v[0],v[1]),()=>{selectDream(n);show(3)});
    const mini=document.createElement('canvas');mini.width=280;mini.height=140;b.prepend(mini);b.setAttribute('aria-pressed',String(edition===n))
   });
   looks.forEach((v,n)=>{
    const b=btn(quickbar,T(v[0],v[1]),()=>{
     loadLook(n);size=whole?1:.93;
     const [x,y,w,h]=whole&&trains[surface]||zones[surface]||zones[6];
     center=[x+w/2,y+h/2];show(3)
    });
    const mini=document.createElement('canvas');mini.width=280;mini.height=140;b.prepend(mini);
    b.setAttribute('aria-pressed',String(quick===T(v[0],v[1])))
   });
   const panel=row('line customize');
   function tint(label,value,set){let l=document.createElement('label'),q=document.createElement('input');q.type='color';q.value=value;q.oninput=()=>{set(q.value);lettering()};l.append(label,q);panel.append(l)}
   tint(T('Relleno','Fill'),fill,v=>{fill=v;chrome=false;quick='';radio(quickbar,-1);metalBtn.setAttribute('aria-pressed','false')});tint(T('Borde','Outline'),outline,v=>outline=v);tint(T('Exterior','Outer'),halo,v=>halo=v);
   function inkStop(side,v){if(side)topInk=v;else baseInk=v;mixed=fade=true;chrome=false;metalBtn.setAttribute('aria-pressed','false');gradBtn.setAttribute('aria-pressed','true')}
   tint(T('Arriba','Top'),topInk,v=>inkStop(true,v));tint(T('Abajo','Bottom'),baseInk,v=>inkStop(false,v));
   range(panel,T('Borde','Outline'),2,27,thick,v=>{thick=v;lettering()});
   const metalBtn=btn(panel,T('Metalizado','Metallic'),()=>{chrome=!chrome;metalBtn.setAttribute('aria-pressed',String(chrome));lettering()});metalBtn.setAttribute('aria-pressed',String(chrome));
   const deco=row('line customize');
   ['none','bubbles','arrows','electric','drips'].forEach((v,n)=>{let b=btn(deco,T(['Liso','Burbujas','Flechas','Rayos','Goteo'],['Plain','Bubbles','Arrows','Bolts','Drips'])[n],()=>{effect=v;radio(deco,n);lettering()});b.setAttribute('aria-pressed',String(effect===v))});
   const extras=row('line customize');
   function toggle(label,read,set){let b=btn(extras,label,()=>{set(!read());b.setAttribute('aria-pressed',String(read()));lettering()});b.setAttribute('aria-pressed',String(read()));return b}
   toggle(T('Vagón entero','Full car'),()=>whole,v=>whole=v);toggle('3D',()=>depth,v=>depth=v);toggle(T('Brillos','Glints'),()=>shine,v=>shine=v);toggle(T('Destellos','Sparkles'),()=>sparkle,v=>sparkle=v);toggle(T('Reflejo','Sheen'),()=>glare,v=>glare=v);const gradBtn=toggle(T('Degradado','Gradient'),()=>fade,v=>fade=v);
   btn(extras,T('Centrar','Centre'),()=>{const [x,y,w,h]=whole&&trains[surface]||zones[surface]||zones[6];center=[x+w/2,y+h/2];lettering(false)});
   const list=row('choices');function refresh(){reveal(dreamMode);lettering();[...list.children].forEach((b,k)=>piece(b.firstChild,(k+50)%54,word||'ABC',color))}
   input.oninput=()=>{word=input.value;refresh()};
   for(let n=0;n<54;n++){let k=(n+50)%54;const b=btn(list,k>=50?recipes[k-50][0]:['Pop','Outline','Ice','Candy','Shadow'][Math.floor(k/10)]+' '+(k%10+1),()=>{style=k;quick='';edition=-1;mixed=false;radio(dreamGroup,-1);radio(quickbar,-1);if(k>=50){chrome=false;whole=false;[,fill,outline,halo,effect]=recipes[k-50];shine=depth=fade=true;show(3)}else{radio(list,n);lettering()}}),c=document.createElement('canvas');c.width=260;c.height=130;b.prepend(c)}
   radio(list,edition>=0?-1:(style+4)%54);refresh()
  }
 }
 ;[T('Fondos','Scenes'),T('Botes','Spray'),T('Boquillas','Tips'),T('Letras','Letters'),T('Efectos','Effects')].forEach((l,i)=>btn($('nav'),l,()=>show(i)));
 show(0);background(9)
}
})();