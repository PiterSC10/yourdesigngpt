'use strict';
const pcEditions=[
['Navidad y Año Nuevo','Christmas & New Year','🎄'],
['Aventuras en la naturaleza','Nature adventures','🏔️'],
['Geometría de invierno','Winter geometry','❄️']];
const pcTitles=`El reno de la nariz roja|The red-nosed reindeer
El chocolate de Papá Noel|Santa’s hot chocolate
El muñeco de la bufanda|The striped scarf
Regalos junto al abeto|Gifts under the tree
La estrella del Polo Norte|North Pole star
La casita de jengibre|The gingerbread cottage
Papá Noel prepara el trineo|Santa packs the sleigh
Un regalo para el reno|A gift for the reindeer
El lago helado|The frozen lake
Navidad en una bola de nieve|Christmas in a snow globe
El tren de los juguetes|The toy train
La noche de los renos|Night of the reindeer
El pueblo de las galletas|Cookie village
Las doce campanadas|Midnight bells
Happy New Year!|Happy New Year!
El globo sobre las colinas|Balloon over the hills
Velero al atardecer|Sailing at sunset
La tienda del bosque|Forest tent
El faro del acantilado|Clifftop lighthouse
El molino de los tulipanes|The tulip windmill
La tortuga del arrecife|Reef turtle
Una noche bajo las estrellas|A starry night
La isla del tesoro|Treasure island
La locomotora de montaña|Mountain railway
Un castillo en las nubes|Castle in the clouds
La regata de los tres veleros|Three sails
Viaje por el valle|Valley expedition
La aldea del lago|Lakeside village
El festival de los globos|Balloon festival
La ciudad de los canales|City of canals
Escarcha|Frost
Órbita de hielo|Ice orbit
Copo de seis puntas|Six-point snowflake
Cristal de enero|January crystal
Sol de invierno|Winter sun
Catedral de nieve|Snow cathedral
Rosa de los vientos|Compass rose
Estrella de diamantes|Diamond star
Encaje del norte|Northern lace
Mosaico de medianoche|Midnight mosaic
Arcos de hielo|Ice arches
Luz polar|Polar light
Vidriera de cristal|Glass rosette
Aurora boreal|Northern lights
Gran estrella de invierno|Winter star`.split('\n').map(s=>s.split('|'));
function pcEdition(c,index,col=false){
 const g=c.getContext('2d'),pi=Math.PI,ink='#191831',w='#fff',red='#ed4960',blue='#6fcdee',navy='#3e5793',leaf='#49b489',fir='#228477',sun='#ffce55',rose='#ffacc1',tan='#da905b',sand='#ffe3a2',snow='#e2f6ff',purple='#a590df',skin='#ffcfad';
 const tones=[red,blue,sun,leaf,rose,purple];
 g.save();g.scale(c.width/1000,c.height/1000);g.fillStyle=w;g.fillRect(0,0,1000,1000);
 g.strokeStyle=ink;g.lineJoin=g.lineCap='round';g.lineWidth=index>=30?3.5:4.7;
 function finish(color,p){if(color){g.fillStyle=color===ink||col?color:w;p?g.fill(p):g.fill()}p?g.stroke(p):g.stroke()}
 function path(d,h){finish(h,new Path2D(d))}
 function oval(x,y,r,h=w,s=r,angle=0){g.beginPath();g.ellipse(x,y,r,s,angle,0,2*pi);finish(h)}
 function box(x,y,a,b,h,r=10){g.beginPath();g.roundRect(x,y,a,b,r);finish(h)}
 function at(x,y,k,fn,a=0){g.save();g.translate(x,y);g.rotate(a);g.scale(k,k);g.lineWidth=Math.min(11,g.lineWidth/k);fn();g.restore()}
 function repeat(n,f){for(let i=0;i<n;i++)at(0,0,1,()=>f(i),2*pi*i/n)}
 function star(x,y,r,h=sun,n=5,d=.51){g.beginPath();for(let i=0;i<2*n;i++){let a=pi*i/n,b=i%2?r*d:r;g.lineTo(x+b*Math.sin(a),y-b*Math.cos(a))}g.closePath();finish(h)}
 function flake(x,y,k){at(x,y,k,()=>{repeat(6,()=>path('M-5 -8L-5 -28L-22 -45Q-25 -53 -17 -51L-5 -40V-62Q0 -72 5 -62V-40L17 -51Q25 -53 22 -45L5 -28V-8Z',blue));oval(0,0,12,snow)})}
 function cloud(x,y,k){at(x,y,k,()=>path('M-81 24C-126 22 -118 -36 -75 -28C-73 -81 6 -93 20 -41C56 -65 86 -35 79 -15C120 -18 118 26 86 24Z',w))}
 function horizon(y,h=snow){path('M30 '+y+' Q235 '+(y-80)+' 493 '+y+'T970 '+y+'V941Q970 970 941 970H59Q30 970 30 941Z',h)}
 function sky(night=false){oval(770,182,101,night?sand:sun);cloud(236,163,1.3);cloud(808,262,.89);if(night)for(const [x,y,r] of [[84,116,22],[384,237,17],[550,122,28],[642,284,25],[920,101,14]])star(x,y,r)}
 function mountain(x,y,k){at(x,y,k,()=>{path('M-300 0L-24 -366Q0 -400 24 -366L300 0Z',purple);path('M-106 -257L-24 -366Q0 -400 24 -366L106 -257L46 -280L8 -232L-45 -275Z',snow)})}
 function hills(){mountain(322,644,.96);mountain(644,644,1.05);horizon(572,leaf)}
 function waves(){horizon(634,blue);for(let y=710;y<945;y+=86)for(let x=80+(y%3)*49;x<880;x+=215)at(x,y,1,()=>path('M0 0Q24 -22 48 0T96 0'))}
 function pine(x,y,k,decor=false){at(x,y,k,()=>{
 box(-28,-105,56,105,tan);
 for(let i=0;i<3;i++)at(0,-62-i*101,1-i*.22,()=>path('M0 -240Q-76 -97 -166 -34Q-190 -6 -104 -23Q-50 13 0 -12Q50 13 104 -23Q190 -6 166 -34Q76 -97 0 -240Z',i===1?fir:leaf));
 if(decor){star(0,-400,50);[[-87,-115],[20,-75],[103,-102],[45,-190],[-46,-205],[8,-293]].forEach(([a,b],j)=>oval(a,b,18,tones[j]))}
 })}
 function gift(x,y,k,h=red){at(x,y,k,()=>{box(-93,-130,186,130,h);box(-103,-158,206,42,leaf);box(-17,-158,34,158,sun,3);path('M0 -157C-146 -155 -63 -259 0 -163C63 -259 146 -155 0 -157Z',sun);oval(0,-163,16,red)})}
 function face(y,k=1){at(0,y,k,()=>{for(const a of [-1,1]){oval(a*64,0,16,ink,23);oval(a*64-3,-8,6,w);oval(a*106,37,22,rose,12)}path('M-33 42Q0 80 33 42')})}
 function hat(){path('M-155 -62C-168 -268 107 -349 219 -98Q101 -174 102 -60Z',red);oval(215,-93,44,snow);path('M-164 -42Q0 -103 156 -42Q200 -33 175 -110Q9 -167 -173 -110Q-205 -55 -164 -42Z',w)}
 function santa(x,y,k){at(x,y,k,()=>{
 path('M-200 290Q-288 50 0 42Q288 50 200 290Z',red);box(-210,215,420,53,navy);box(-52,207,104,68,sun);box(-28,222,56,35,navy);
 oval(0,1,170,skin,152);
 path('M-161 14Q-243 98 -158 117Q-183 183 -104 173Q-94 226 -45 196Q0 255 45 196Q94 226 104 173Q183 183 158 117Q243 98 161 14Q2 117 -161 14Z',w);
 oval(0,92,42,red,33);face(-11);
 path('M0 42C-66 3 -77 90 -149 56Q-63 153 0 78Q63 153 149 56C77 90 66 3 0 42Z',snow);
 oval(0,40,38,rose,26);hat()
 })}
 function deer(x,y,k){at(x,y,k,()=>{
 for(const a of [-1,1]){g.save();g.scale(a,1);
 path('M59 -99Q155 -170 110 -263Q97 -302 127 -304Q152 -302 157 -241Q201 -255 198 -304Q216 -339 235 -303Q241 -219 158 -198Q154 -165 137 -144Q214 -157 240 -197Q278 -209 265 -170Q217 -99 110 -107L88 -77Z',tan);
 path('M126 -51Q168 -152 269 -101Q222 -3 126 -15Z',tan);path('M148 -34Q185 -100 231 -84Q196 -34 148 -34Z',rose);
 g.restore()}
 oval(0,181,137,tan,121);box(-143,139,286,62,red,31);oval(0,210,35,sun);path('M-17 215H17M0 215V243');
 oval(0,12,174,tan,157);path('M-62 -125Q-72 -174 3 -159L-7 -138Q31 -167 66 -138L11 -97',sand);
 oval(0,100,103,sand,72);face(-2);oval(0,68,51,red,37);oval(-17,58,14,w,8);path('M-34 119Q0 150 34 119')
 })}
 function snowman(x,y,k){at(x,y,k,()=>{
 for(const d of [-1,1])at(d*148,59,1,()=>path('M-5 50L-13 -98L-40 -137Q-41 -158 -23 -149L-3 -124L10 -159Q34 -169 29 -147L7 -93L17 50Z',tan),d*.9);
 oval(0,143,194,w,179);for(const b of [105,176,248])oval(0,b,15,navy);
 path('M47 24Q129 50 162 188L92 204Q88 105 0 59Z',red);path('M91 166L149 151M87 143L138 128');
 box(-164,1,328,72,red,36);for(let a=-104;a<138;a+=73)path('M'+a+' 1q-23 36 0 72');
 oval(0,-104,154,w,137);face(-100);path('M-7 -88Q-38 -65 -6 -50L89 -53Z','#ff973d');path('M-48 -31Q-10 5 35 -24');
 at(0,-102,.92,hat)
 })}
 function house(x,y,k,candy=false){at(x,y,k,()=>{
 box(78,-346,52,141,tan);box(69,-373,70,42,red);
 path('M-171 0V-211L0 -363L171 -211V0Z',candy?tan:sand);
 path('M-208 -196L-16 -385Q0 -400 16 -385L208 -196Q226 -154 180 -158L0 -329L-180 -158Q-226 -154 -208 -196Z',red);
 if(candy)path('M-169 -181L0 -338L169 -181Q135 -123 106 -173Q62 -108 35 -180Q0 -123 -35 -180Q-62 -108 -106 -173Q-135 -123 -169 -181Z',w);
 else{oval(0,-231,37,blue);path('M0 -268V-194M-37 -231H37')}
 path('M-45 0V-97A45 45 0 0 1 45 -97V0Z',fir);oval(22,-55,8,sun);
 for(const a of [-112,112]){box(a-35,-132,70,85,sun);at(a,-90,1,()=>path('M0 -42V43M-35 0H35'))}
 if(candy)for(let j=-4;j<=4;j++)oval(j*39,-352+Math.abs(j)*38,13,tones[j+4>5?j:4+j])
 })}
 function boat(x,y,k,h=red){at(x,y,k,()=>{box(-8,-363,16,342,tan);path('M9 -350L103 -320L9 -290Z',sun);path('M-24 -316L-24 -82H-177Q-75 -156 -24 -316Z',w);path('M23 -274Q134 -188 166 -81H23Z',h);path('M-205 -57H205L149 12H-139Z',navy);for(let i=-1;i<=1;i++)oval(88*i,-22,17,sun)})}
 function balloon(x,y,k,h=red){at(x,y,k,()=>{path('M-63 -145L-39 -51H39L63 -145Z',w);box(-55,-81,110,81,tan);path('M-54 -153C-430 -529 430 -529 54 -153Z',h);path('M-25 -153C-234 -529 234 -529 25 -153Z',sun);box(-65,-168,130,38,navy);path('M-55 -49H55');star(0,-300,48,w)})}
 function train(x,y,k){at(x,y,k,()=>{box(-294,-125,588,47,navy);box(-268,-318,205,202,red);box(-284,-348,236,40,leaf);box(-230,-282,128,104,blue);box(96,-290,75,126,navy);box(82,-308,103,34,red);box(-63,-232,304,116,leaf,28);box(209,-238,48,128,sun);for(const i of [-164,31,168]){oval(i,-69,65,navy);oval(i,-69,42,red);oval(i,-69,14,sun)}star(74,-177,42);cloud(148,-387,.6)})}
 function burst(x,y,r){at(x,y,r,()=>{repeat(12,i=>{path('M0 -42V-127');star(0,-157,17,tones[i%6],4)});star(0,0,32)})}
 function sparkles(){for(const [x,y,r] of [[93,214,.77],[299,103,.6],[880,145,.86],[862,478,.73],[146,611,.48],[711,311,.5],[128,392,.42],[414,224,.35]])flake(x,y,r)}
 function sled(x,y,k){at(x,y,k,()=>{gift(-185,-128,.91,leaf);santa(42,-238,.59);box(-178,-68,35,75,tan);box(151,-68,35,75,tan);path('M-299 -235Q-138 -252 -56 -167Q173 -81 235 -195C222 -330 400 -198 312 -161Q260 -35 103 -42H-155Q-243 -40 -260 -194Z',red);path('M-275 0H222Q341 0 351 -94Q381 -105 377 -69Q355 35 223 35H-275Z',sun);for(let a=-171;a<210;a+=117)star(a,-106,29,sun)})}
 function clock(x,y,k){at(x,y,k,()=>{oval(0,0,240,sun);oval(0,0,212,w);repeat(12,i=>oval(0,-183,i%3?7:13,red));path('M-7 0L-48 -136L-22 -106L-8 -155Q0 -190 8 -155V0Z',navy);oval(0,0,21,red)})}
 function letters(s,y,fs){g.font='900 '+fs+'px F, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle=col?sun:w;g.fillText(s,500,y,850);g.strokeText(s,500,y,850)}
 function windmill(x,y,k){at(x,y,k,()=>{path('M-108 0L-58 -299H58L108 0Z',sand);box(-29,-92,58,92,tan);path('M-95 -284L0 -384L95 -284Z',red);at(0,-270,1,()=>{repeat(4,()=>{path('M0 0L0 -194H61V-49H0',w);path('M0 -93H61M0 -142H61M30 -49V-194')});oval(0,0,24,sun)},.56)})}
 function tent(x,y,k){at(x,y,k,()=>{path('M-270 0L-75 -267H120L289 0Z',sun);path('M-270 0L-75 -267L91 0Z',red);path('M-197 0L-75 -178L34 0Z',navy);box(-81,-348,12,81,tan);path('M-69 -343L43 -315L-69 -289Z',leaf)})}
 function reef(){for(let i=0;i<12;i++){let x=74+i*76;at(x,894,.55+i%3*.14,()=>path('M0 0C-89 -78 32 -144 -41 -217Q55 -176 14 -75Q54 -130 60 -86L23 0Z',i%2?leaf:fir))}horizon(872,sand)}
 function turtle(x,y,k){at(x,y,k,()=>{for(const s of [-1,1]){g.save();g.scale(s,1);path('M90 0Q331 -20 297 133Q270 188 90 55Z',leaf);g.restore()}oval(-187,-49,88,leaf,79);oval(-216,-64,15,ink);path('M-266 -23Q-240 -6 -211 -23');oval(37,0,188,fir,126);at(37,0,1,()=>{repeat(6,()=>path('M0 -120V-54'));star(0,0,73,sun,6,.86)});path('M-70 74Q-129 266 -201 172Q-210 97 -70 74Z',leaf)})}
 function flower(x,y,k){at(x,y,k,()=>{path('M0 0V-95M0 -22Q-71 -20 -56 -64Q-7 -67 0 -22ZM0 -42Q6 -91 58 -83Q57 -44 0 -42Z',leaf);at(0,-115,1,()=>{repeat(6,()=>oval(0,-32,17,rose,30));oval(0,0,21,sun)})})}
 function village(){house(226,624,.78);house(529,602,.84);house(801,650,.68);pine(385,681,.44);pine(912,675,.53)}
 function field(){for(let a=0;a<7;a++)flower(122+a*126,922-a%2*34,.55+.16*(a%3))}
 function winter(){sparkles();horizon(735);pine(153,775,.61);pine(835,749,.72)}
 function lights(){path('M31 83Q500 365 969 83');for(let i=-4;i<=4;i++)oval(500+i*102,249-i*i*6.66,23,tones[(i+6)%6],31)}
 function tower(x,y,k){at(x,y,k,()=>{path('M-97 0L-61 -376H61L97 0Z',w);path('M-86 -114L69 -297L78 -207L-94 -24ZM-70 -299L-8 -375H60L-80 -209Z',red);box(-68,-480,136,104,sun);box(-94,-395,188,30,navy);path('M-93 -480L0 -572L93 -480Z',red);box(-28,-88,56,88,tan);path('M0 -480V-395')})}
 function castle(){for(const x of [248,500,752])at(x,x===500?562:703,1,()=>{box(-93,-322,186,345,sand);path('M-125 -306L0 -486L125 -306Z',purple);box(-24,-266,48,79,blue,22)});box(178,521,644,224,rose);for(let x=178;x<805;x+=96)box(x,478,68,56,sand);path('M405 745V648A95 95 0 0 1 595 648V745Z',tan);path('M500 553V745');star(500,429,52)}
 function bonus(id){
  const n=Math.floor(id/15),j=id%15,q=j%5,k=Math.floor(j/5);
  function city(){
   for(let p=0;p<7;p++){
    let x=43+p*132,y=245+((p*71+j*67)%271);
    box(x,y,120,670-y,tones[(p+j)%6],4);
    for(let b=y+22;b<604;b+=72)for(let a=0;a<2;a++)box(x+14+a*52,b,38,47,b%2?sun:snow,3)
   }
   horizon(656,'#b3c2d4');path('M30 873H970');for(let x=65;x<916;x+=151)box(x,914,99,15,w,3)
  }
  function stars(){
   for(let a=0;a<10+k*3;a++)star(92+(a*293+31*j)%819,93+(a*151+71*j)%765,18+a%3*9,tones[a%6],a%2?4:5);
   at(211+q*140,194,.86,()=>{oval(0,0,119,purple);oval(0,0,181,sun,31,-.42);oval(-9,-70,24,rose)});
   horizon(820,purple);
   for(let a=0;a<5;a++)oval(129+182*a,891+24*(a%2),58,rose,18)
  }
  function framed(){
   for(let side of [-1,1])at(500+side*388,500,1,()=>{
    path('M0 -396Q-100 -202 0 0T0 398');
    for(let i=0;i<5;i++)at(i<2?-37:i===2?0:37,-347+i*175,.83,()=>{if(n===10||n===21){star(0,0,63,tones[(i+j)%6],6);oval(0,0,21,w)}else{oval(0,0,57,tones[(i+j)%6]);star(0,0,38,sun)}})
   });
   for(let i=-2;i<=2;i++){star(500+i*128,112+17*(i%2),35,tones[i+2],4);star(500+i*128,892-17*(i%2),35,tones[3-i],4)}
  }
  function outdoors(){
   if(q===3)sky(true);else if(q===4){cloud(778,138,1.1);balloon(169,438,.78)}else{oval(157+q*313,175,89,sun);cloud(q?179:720,190,.98)}
   if(n===1){mountain(419,641,1.24);path('M264 423L389 188Q421 174 450 198L584 453L457 344L430 446L349 321Z',red);for(let z=0;z<3;z++)oval(410+z*28,130-z*36,18+z*3,snow)}
   else if(q===2||k===2)mountain(613,565,1.08);
   horizon(552+q*25,q===3?snow:leaf);
   if(q===0||k>0)pine(149,727,1.1);
   if(q===1)house(802,592,.74);
   else if(q===2)windmill(779,579,.63);
   else pine(853,652,.87);
   if(k===2)field();else{flower(126,909,.81);flower(864,908,.94)}
  }
  function sea(){
   if(n===14){sky();waves();if(q%2)boat(744,645,.87);else tower(192,638,.81)}
   else{reef();for(let i=0;i<10;i++)oval(108+i%2*770+(i*29+j*21)%58,121+Math.floor(i/2)*126,14+((i*5+j*13)%26),w);
    if(k>0)star(175+q*139,174,79,sun,5,.43)}
  }
  if(n===20){
   g.restore();g.fillStyle=w;g.fillRect(0,0,1000,1000);g.save();
   const sides=[6,8,7,9,10,8,12,6,9,11,15,12,16,14,18][j];
   g.lineWidth=3.6;
   at(500,500,1,()=>{
    if(q===2||q===4){oval(0,0,469,w);oval(0,0,451,rose)}
    if(q===1||q===3)star(0,0,474,blue,sides,.67);
    for(let b=0;b<3+k;b++){
     const r=444-b*(337/(2+k)),a=pi/sides;
     g.rotate(a);
     repeat(sides,z=>{
      const h=tones[(b+z%2+j)%6],width=2*r*Math.sin(a)*.67;
      at(0,0,1,()=>{
       const d=new DOMMatrix();d.scaleSelf(width/100,r/400);
       const m=new Path2D();m.addPath(new Path2D(['M0 0Q-134 -290 0 -400Q134 -290 0 0Z','M0 0L-57 -294L0 -400L57 -294Z','M0 0Q-132 -233 -38 -341L0 -400L38 -341Q132 -233 0 0Z','M0 0L-70 -276Q-82 -365 0 -394Q82 -365 70 -276Z'][(q+b)%4]),d);finish(h,m)
      });
      if(r>160){
       const rr=Math.min(width*.22,30);
       if(q%2===0)oval(0,-r*.78,rr,w,rr*1.43);else star(0,-r*.76,rr*1.3,sun,4);
       if(k)oval(0,-r*.63,rr*.46,sun)
      }
     });
     if(b%2===1){oval(0,0,r*.64,w);oval(0,0,r*.61,sun)}
    }
    oval(0,0,57,blue);star(0,0,44,sun,sides<10?sides:8)
   });return
  }
  if(n===22){
   const glyphs=[(x,y,r,h)=>star(x,y,r,h),(x,y,r,h)=>oval(x,y,r,h),(x,y,r,h)=>box(x-r,y-r,2*r,2*r,h,4),(x,y,r,h)=>star(x,y,r,h,3,.5),(x,y,r,h)=>star(x,y,r,h,6,.86)];
   let dim=4+k,count=0;
   for(let a=0;a<dim;a++)for(let b=0;b<dim;b++){let f=(a*a+3*b+a*b+j*7+Math.floor(a/2))%5;if(f===q)count++;glyphs[f](140+a*720/(dim-1),272+b*595/(dim-1),220/dim,col&&f===q?sun:w)}
   glyphs[q](161,128,56,sun);g.textAlign='center';g.fillStyle=ink;g.font='bold 46px sans-serif';g.fillText(t('¿Cuántas figuras iguales?','How many match?'),516,143,513);box(810,69,106,108,w);if(col){g.fillStyle=ink;g.fillText(count,862,142)}return
  }
  const base=pcSubject(n,j);
  if(n===4||n===11&&q%2)stars();
  else if(n===7||n===14)sea();
  else if(n===12){if(j%2)lights();else sparkles();horizon(685);if(k>0)pine(823,734,1.06,true);gift(170,895,.76);gift(846,908,.79,purple)}
  else if(n===2||n===15||n===9&&q%2){sky();city()}
  else if(n===3||n===16||n===6||n===17){if(q===2||q===4){sky();castle();horizon(680,leaf)}else{sky(q===1);hills();tower(192,638,.79);pine(833,674,.86)}flower(190,890,.77);flower(830,912,.92)}
  else if(n===13){sky(true);horizon(707,purple);house(216,607,.8);pine(818,685,.96);star(655,145,60,sun,4)}
  else if(n===10||n===19||n===21||n===8&&q%2)framed();
  else if(n===23&&j<5)winter();
  else outdoors();
  const edge=n===10||n===19||n===21||n===8&&q%2;
  const size=edge?610:575+q*23,dx=edge?500:505+(q%3-1)*38,dy=edge?500:n===7?504:565;
  if(!edge&&n!==7&&n!==4&&n!==14)oval(dx,dy+size*.425,size*.49,snow,47);
  const target=Math.min(2100,Math.max(145,Math.round(c.width*size/1000))),pic=picture(base,target),cut=col?colourGuide(pic,base,target):pic;
  const ctx=cut.getContext('2d',{willReadFrequently:true}),pixels=ctx.getImageData(0,0,target,target),data=pixels.data;
  const q2=new Int32Array(target*target);let tail=0;
  function clear(p){let a=4*p;if(data[a+3]&&data[a]>172&&data[a+1]>172&&data[a+2]>172){data[a+3]=0;q2[tail++]=p}}
  for(let u=0;u<target;u++){clear(u);clear(target*u);clear(target*u+target-1);clear(target*(target-1)+u)}
  for(let u=0;u<tail;u++){let p=q2[u];if(p%target)clear(p-1);if(p%target<target-1)clear(p+1);if(p>=target)clear(p-target);if(p<target*(target-1))clear(p+target)}
  ctx.putImageData(pixels,0,0);g.drawImage(cut,dx-size/2,dy-size/2,size,size)
 }
 function polar(j){
  const n=[6,8,6,5,12,8,8,10,9,12,16,10,14,12,16][j],a=pi/n;
  at(500,500,1,()=>{
   if([1,5,9,12,13].includes(j)){oval(0,0,473,snow);oval(0,0,455,w)}
   const point=(m,r)=>[r*Math.sin(m*a),-r*Math.cos(m*a)].join(' ');
   function ray(r,k=1,form=0){
    const R=r*k;
    const d=(m,t)=>point(m*k,r-R+R*t);
    const q=d(0,0),tip=d(0,1);
    if(form===0)return 'M'+q+'Q'+d(-1.6,.6)+' '+tip+'Q'+d(1.6,.6)+' '+q+'Z';
    if(form===1)return 'M'+q+'L'+d(-.9,.54)+'L'+tip+'L'+d(.9,.54)+'Z';
    return 'M'+q+'C'+d(-.2,.7)+' '+d(-1.5,.58)+' '+tip+'C'+d(1.5,.58)+' '+d(.2,.7)+' '+q+'Z'
   }
   const bands=[449,286,141];
   bands.forEach((r,b)=>{
    if(!b&&[0,2,6,11].includes(j))star(0,0,465,blue,n,.47);
    if(b)g.rotate(a);
    const mode=(j+b)%3;
    repeat(n,i=>{
     const h=tones[(i%2+2*b+j)%6];
     path(ray(r,1,mode),h);
     if(j>=3||!b)path(ray(r*.89,.79,(mode+(j%2))%3),b?sun:snow);
     if(b===0){
      if(j%3===1)star(0,-r*.78,Math.min(30,310/n),red,4);
      else oval(0,-r*.76,Math.min(24,206/n),sun,31);
      if(j>=5)at(0,0,1,()=>{path('M0 -242Q-'+Math.round(330/n)+' -358 0 -'+(j%2?402:444)+'Q'+Math.round(330/n)+' -358 0 -242Z',leaf);oval(0,-332,9,w)},a)
     }
    });
    if(b!==2&&j>=4){let rr=b?148:292;oval(0,0,rr+20,blue);repeat(n*2,()=>oval(0,-rr-9,8,w));oval(0,0,rr,w)}
   });
   oval(0,0,57,sun);star(0,0,43,red,j%2?6:8);oval(0,0,13,w)
  },j%2?a/2:0)
 }
function collectionScene(k){
 g.lineWidth=3.6;
 function bell(x,y,s,a){at(x,y,s,()=>{
 oval(0,-153,29,sun);oval(0,116,38,sun);
 path('M-144 106Q-78 46 -88 -46C-91 -179 91 -179 88 -46Q78 46 144 106Z',sun);
 path('M-88 -42Q0 -17 88 -42M-90 22Q0 47 90 22');
 for(let i=-2;i<=2;i++)star(i*33,3-i*i*3,14,red,4);
 box(-154,98,308,31,rose,15);star(0,65,26)
 },a)}
 function garland(){path('M30 56Q500 304 970 56');for(let i=-5;i<=5;i++){let x=i*82,y=180-x*x/1780;box(491+x,y,18,21,tan);oval(500+x,y+35,17,tones[i+5>>1],22)}}
 function gems(n,r,z){repeat(n,i=>{at(0,-r,1,()=>{if(z%3===0)path('M0 -47L31 0L0 47L-31 0Z',leaf);else if(z%3===1)path('M0 -46Q58 0 0 46Q-58 0 0 -46Z',rose);else star(0,0,42,sun,6);oval(0,0,11,snow)})})}
 function wing(s){at(0,0,1,()=>{g.scale(s,1);path('M0 0C135 -293 443 -316 339 -87Q313 -24 193 4C385 47 220 335 78 165Z',blue);path('M24 -6Q328 -325 305 -133Q278 -53 24 -6Z',sun);path('M32 13Q275 15 176 147Q104 173 32 13Z',rose);for(let i=0;i<5;i++){oval(105+i*42,-130-36*Math.sin(i*.65)-i*13,12,snow);oval(91+i*32,45+i*13,10,purple)}path('M0 -95Q43 -192 71 -152');oval(71,-152,10)})}
 if(k>=20){let j=k-20,n=[6,8,9,10,12,8,12,14,16,18][j];at(500,500,1,()=>{
 oval(0,0,464,blue);oval(0,0,443,w);
 repeat(2*n,()=>star(0,-453,9,red,4));
 for(let b=0;b<4;b++){
 const r=436-b*99,m=b<2?n:Math.max(5,Math.min(8,Math.round(n*.6)));
 if((b+j)%2)star(0,0,r,tones[b],m,(r-78)/r);
 at(0,0,1,()=>gems(m,r-49,j+b),b*pi/m);
 if(j>4&&r>180)repeat(m,()=>at(0,0,1,()=>{oval(0,-r+48,13,sun,24);oval(0,-r+48,6,w)},pi/m));
 oval(0,0,r-99,snow)
 }star(0,0,39,sun,8);oval(0,0,12)
 });return}
 box(30,30,940,940,snow,30);g.save();g.clip();
 switch(k){
 case 0:winter();pine(500,944,1.3,true);bell(330,402,1.23,.4);bell(670,402,1.23,-.4);star(500,214,78);break;
 case 1:sky(true);village();snowman(321,616,.83);deer(653,610,.78);for(let i=0;i<11;i++)box(68+i*83,730,25,245,tan);box(30,707,940,44,red);garland();break;
 case 2:winter();house(661,588,1.3,true);train(369,793,.92);for(let i=0;i<6;i++)gift(117+i*149,924,.67,tones[i]);break;
 case 3:sky(true);house(266,597,1,true);santa(635,519,.8);box(30,749,940,221,tan);for(let i=0;i<6;i++)star(117+i*150,850,63,tones[i]);garland();break;
 case 4:winter();deer(266,541,.9);snowman(706,533,.87);for(let i=0;i<5;i++)bell(151+i*174,813,.54,.24*(i-2));garland();break;
 case 5:sparkles();box(465,171,70,692,tan);for(let i=0;i<3;i++){box(211+i*275,323,25,500,sun);deer(224+i*275,572,.58)}box(85,802,830,85,red);for(let i=0;i<8;i++){path('M500 112L'+(76+i*106)+' 339h106Z',tones[i%6]);star(139+i*103,844,32)}star(500,117,69);break;
 case 6:sky(true);village();house(217,821,.9,true);house(784,821,.9,true);pine(499,900,1.2,true);garland();clock(501,323,.92);break;
 case 7:at(500,500,1,()=>{oval(0,0,450,blue);gems(24,391,1);oval(0,0,333,w);repeat(12,()=>path('M0 0V-333'))});sled(495,594,.87);bell(500,286,.42,0);break;
 case 8:winter();for(let i=0;i<3;i++)house(191+i*310,650,.73,true);train(499,881,1.12);garland();break;
 case 9:at(500,500,1,()=>{repeat(16,()=>{oval(0,-348,85,leaf,112,.38);flake(0,-374,.75);oval(0,-269,27,red)});oval(0,0,236,snow)});bell(417,500,.68,.26);bell(583,500,.68,-.26);star(500,332,58);break;
 case 10:sky();hills();house(537,679,1);tent(317,868,.77);pine(811,869,1.3);break;
 case 11:sky();village();waves();boat(295,791,1.16);boat(739,845,.96,leaf);break;
 case 12:sky();hills();windmill(251,624,.78);windmill(681,707,1.13);field();break;
 case 13:sky();waves();pine(132,667,.86);pine(352,682,1.1);tower(220,737,.94);boat(679,833,1.22);break;
 case 14:sky();hills();balloon(295,528,.9);balloon(691,610,.98,leaf);horizon(615,leaf);field();break;
 case 15:sky();hills();waves();field();at(500,453,1.12,()=>{wing(-1);wing(1);oval(0,15,28,tan,124);oval(0,-100,33,sun)});break;
 case 16:reef();turtle(316,384,.79);turtle(712,593,.62);for(let i=0;i<8;i++){oval(730+i%2*65,100+i*44,10+i*2);star(104+i*111,864+32*Math.sin(i),35,rose)}break;
 case 17:sky(true);hills();box(332,405,336,235,tan);path('M305 405A195 195 0 0 1 695 405Z',purple);path('M500 210Q344 267 368 405M500 210Q656 267 632 405');clock(500,514,.42);waves();boat(482,875,.96);pine(174,803,1);pine(860,788,1);break;
 case 18:sky();castle();horizon(685,leaf);field();for(let i=0;i<7;i++)flower(116+i*126,741,.54);break;
 case 19:hills();for(let i=0;i<4;i++)at(154+i*223,161+i%2*112,1,()=>{path('M0 128Q45 199 0 256T0 364');for(let b=0;b<3;b++)at([17,0,-12][b],189+67*b,1,()=>path("M0 0L-28 -18V18L28 -18V18Z",sun));path('M0 -85L86 0L0 128L-86 0Z',tones[i]);path('M0 -85V128M-86 0H86');for(let b=0;b<3;b++)path('M0 0L-28 -18V18L28 -18V18Z',sun)},.31);break;
 }g.restore()
}
 if(index>=500)collectionScene(index-500);else if(index>=30&&index<45)polar(index-30);
 else{
 box(30,30,940,940,col&&[6,8,11,13,14,21].includes(index)?'#5667a2':snow,30);
 g.save();g.clip();
 switch(index){
 case 0:flake(152,540,.75);flake(849,582,.61);flake(500,130,.86);horizon(796);deer(500,508,1.29);break;
 case 1:flake(135,184,.9);flake(791,175,.8);santa(464,469,.98);oval(713,741,121,red,104);oval(713,741,74,w,57);box(219,609,508,306,red,102);oval(473,629,249,w,54);oval(473,630,211,tan,35);star(478,784,89);break;
 case 2:sparkles();horizon(763);snowman(485,516,1.14);break;
 case 3:sparkles();horizon(794);pine(503,847,1.72,true);gift(240,890,1.12);gift(703,913,1.19,purple);gift(469,926,.78,blue);break;
 case 4:sky(true);horizon(776);star(479,413,296,sun,8);star(479,413,213,rose,8);flake(479,413,1.84);pine(193,894,.86);pine(832,891,.88);break;
 case 5:winter();house(493,814,1.63,true);gift(723,875,.72);break;
 case 6:sky(true);horizon(753);pine(836,778,.87,true);sled(460,812,1.21);break;
 case 7:winter();snowman(271,581,.82);deer(691,559,.93);gift(496,918,1.13);break;
 case 8:sky(true);mountain(439,648,1.32);horizon(584);oval(490,831,432,blue,99);snowman(525,553,.84);path('M361 838Q468 864 634 823M409 879Q594 895 696 845');break;
 case 9:lights();oval(500,480,368,blue);pine(653,682,.86,true);snowman(392,555,.67);box(211,759,578,132,red,34);for(let i=-2;i<=2;i++)star(500+108*i,824,36);break;
 case 10:winter();path('M30 832H970M30 878H970');gift(142,812,.83);train(572,836,1.17);break;
 case 11:sky(true);for(let a=0;a<7;a++)pine(75+a*147,953,.43+a%3*.13);path('M530 604Q719 621 814 402M513 620Q710 663 811 428');sled(289,694,.8);deer(749,346,.67);break;
 case 12:sparkles();horizon(559);house(276,624,1.01,true);house(704,639,1.05,true);pine(476,781,.81,true);snowman(244,758,.5);gift(737,885,.94);break;
 case 13:burst(216,210,.87);burst(784,210,.87);clock(500,438,1.2);horizon(772);gift(233,886,.93);gift(765,892,1.1,blue);break;
 case 14:burst(222,224,.93);burst(769,238,1);star(497,195,100);letters('HAPPY',476,166);letters('NEW YEAR!',644,136);horizon(832);gift(245,905,.9);gift(493,939,1.16,leaf);gift(761,912,.92,rose);break;
 case 15:sky();horizon(745,leaf);balloon(449,752,1.43);flower(195,898,1);flower(797,906,1.21);break;
 case 16:sky();waves();boat(460,703,1.61);break;
 case 17:sky();hills();pine(193,726,1.14);pine(832,737,1.31);tent(492,834,1.2);break;
 case 18:sky();waves();path('M30 604Q392 524 538 825L30 922Z',tan);tower(294,637,.91);boat(758,761,.81);break;
 case 19:sky();horizon(629,leaf);windmill(511,745,1.32);field();break;
 case 20:reef();turtle(493,409,1.27);for(let i=0;i<4;i++)oval(154+i*36,305-i*70,15+i*4,w);break;
 case 21:sky(true);hills();pine(208,718,1.04);pine(827,720,1.26);tent(492,855,.92);burst(456,258,.73);break;
 case 22:sky();waves();oval(344,743,276,sand,112);pine(229,691,1.1);box(317,581,197,158,tan,33);box(309,621,213,42,sun);box(391,621,45,63,navy);boat(776,743,.76);break;
 case 23:sky();hills();path('M30 823H970M30 860H970');train(490,826,1.32);break;
 case 24:cloud(142,139,.8);cloud(817,128,.75);castle();horizon(711,leaf);field();break;
 case 25:sky();waves();boat(242,650,.92);boat(694,640,1.15,leaf);boat(462,871,.95,purple);break;
 case 26:sky();hills();tent(283,802,.74);windmill(723,746,.93);field();break;
 case 27:sky();horizon(532,leaf);village();waves();boat(497,836,.68);break;
 case 28:cloud(513,132,1);balloon(239,533,.96);balloon(779,518,.91,purple);balloon(506,712,1.23,leaf);horizon(776,leaf);field();break;
 case 29:sky();village();waves();tower(139,648,.74);boat(377,741,.74);boat(757,864,.89,sun);break;
 default:bonus(index-45)
 }
 g.restore()
 }
 g.restore();return c
}
function pcSubject(n,j){return n<20?n*15+j:n===21?350+j*3:n===23?450+[27,28,29,30,31,9,13,16,18,19,34,41,43,47,49][j]:null}
function pcSourceFor(i){
 if(i<1150||i>=1510)return null;
 return pcSubject(Math.floor((i-1150)/15),(i-1150)%15)
}
const pcDemoIds=[0,15,30,45,60,75,90,300];
function pcArtistTones(){
 const labels=t(['Selección rápida','Rojos','Naranjas','Amarillos','Verdes','Turquesas','Azules','Violetas','Rosas','Tierras y pieles','Blancos y grises','Metalizados'],['Quick picks','Reds','Oranges','Yellows','Greens','Turquoises','Blues','Violets','Pinks','Earth and skin tones','Whites and greys','Metallics']);
 const first='ee3956 ff8131 ffdb25 98d92b 24ac6b 14cebc 39baff 2446c4 8d42df ff73bd ffceac a05e39 572f27 fff7dc ffffff c3c9d1 656679 171723'.split(' ');
 const metal='fff4bf ffd96a e4ac35 bc7819 8a521c 59371f fffeff dce6f3 b3c1cd 8295a8 50607a 293343 ffe8db ffbba9 ec8c68 b86353 844439 572939'.split(' ');
 const ranges=[[352,366],[14,34],[39,57],[82,143],[152,185],[190,229],[242,281],[305,341],[19,34],[220,240]];
 const css=canvas(1).getContext('2d');
 return labels.map((label,j)=>{
  if(!j||j===11)return [label,j?metal:first];
  const [a,b]=ranges[j-1],tones=[];
  for(let r=0;r<3;r++)for(let u=0;u<6;u++){
   const h=Math.round(a+(b-a)*r/2)%360,s=j===10?r*8:j===9?43+r*12:88-r*9,l=j===10?96-u*17:[94,82,69,55,39,23][u];
   css.fillStyle='hsl('+h+','+s+'%,'+l+'%)';tones.push(css.fillStyle.slice(1))
  }
  return [label,tones]
 })
}
function pcBonusName(n,j){
 if(n===20)return t('Rosetón','Rosette')+' '+(j+1);
 if(n===22)return t('Cuenta las figuras','Count the shapes')+' '+(j+1);
 const name=groups[n];
 return name+' · '+(n===12?t('Noche de Navidad','Christmas night'):n===4?t('Entre estrellas','Among stars'):n===7?t('En el arrecife','At the reef'):n===2||n===15?t('En la ciudad','In the city'):n===10||n===19||n===21?t('Marco de fiesta','Festive frame'):t('Escena','Scene'))+' '+(j+1)
}

/* Original adult animal mandalas: fixed, deterministic vector artwork.
   Existing catalogue IDs remain unchanged; these ten use 1576–1585. */
const pcAnimalMandalaTitles=[
 ['Búho de filigrana','Filigree owl'],['Zorro de cristal','Crystal fox'],['Lobo lunar','Lunar wolf'],
 ['León del sol','Solar lion'],['Ciervo boreal','Boreal stag'],['Elefante de encaje','Lace elephant'],
 ['Mariposa caleidoscópica','Kaleidoscope butterfly'],['Tortuga de mosaico','Mosaic turtle'],
 ['Pulpo de las mareas','Tidal octopus'],['Caballo del viento','Wind horse']
];
function pcAnimalMandala(c,kind,col=false){
 const g=c.getContext('2d'),tau=Math.PI*2,ink='#151515',palette=['#e3b8f1','#90d8df','#f8ca75','#eaa0ac','#a8d7a4','#acbcee','#f6e2b3'];
 g.save();g.scale(c.width/1000,c.height/1000);g.fillStyle='#fff';g.fillRect(0,0,1000,1000);g.translate(500,500);g.strokeStyle=ink;g.lineJoin=g.lineCap='round';
 const tone=(n=0)=>col?palette[((n+kind)%palette.length+palette.length)%palette.length]:'#fff';
 function draw(p,n=0,width=2.6){g.fillStyle=tone(n);g.lineWidth=width;g.fill(p);g.stroke(p)}
 function path(d,n=0,width=2.6){draw(new Path2D(d),n,width)}
 function ring(x,y,r,n=0,width=2.6){const p=new Path2D();p.arc(x,y,r,0,tau);draw(p,n,width)}
 function ellipse(x,y,rx,ry,n=0,width=2.6){const p=new Path2D();p.ellipse(x,y,rx,ry,0,0,tau);draw(p,n,width)}
 function polar(r,a){return [r*Math.cos(a),r*Math.sin(a)]}
 function poly(points,n=0,width=2.6){const p=new Path2D();points.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.closePath();draw(p,n,width)}
 function sector(r0,r1,a,b,n){const p=new Path2D(),[x,y]=polar(r0,a);p.moveTo(x,y);p.arc(0,0,r0,a,b);p.lineTo(...polar(r1,b));p.arc(0,0,r1,b,a,true);p.closePath();draw(p,n,2.4)}
 function petal(r0,r1,a,w,n,fac=0.5){const p=new Path2D(),m=(r0+r1)/2;const A=polar(r0,a),B=polar(r1,a),L=polar(m,a-w),R=polar(m,a+w);p.moveTo(...A);p.quadraticCurveTo(...L,...B);p.quadraticCurveTo(...R,...A);p.closePath();draw(p,n,2.4)}
 function mirror(fn){for(const sign of [-1,1]){g.save();g.scale(sign,1);fn();g.restore()}}
 const n=[20,24,18,24,16,24,20,24,20,18][kind],step=tau/n;
 ring(0,0,475,3,3.8);ring(0,0,460,0,2.4);ring(0,0,444,4,2.4);
 for(let j=0;j<n*2;j++){const a=j*step/2;const [x,y]=polar(452,a);ring(x,y,4.2,j,1.8)}
 ring(0,0,440,1);ring(0,0,352,0,3.2);
 for(let j=0;j<n;j++){
  const a=j*step;
  sector(352,440,a-step/2,a+step/2,j+2);
  if(kind%3===0){petal(358,435,a,step*.42,j+3);petal(370,424,a,step*.24,j+5);const x=polar(398,a);ring(...x,5,j+4,2)}
  else if(kind%3===1){const A=polar(358,a),B=polar(434,a),L=polar(396,a-step*.36),R=polar(396,a+step*.36);poly([A,L,B,R],j+3,2.4);poly([polar(371,a),polar(396,a-step*.19),polar(422,a),polar(396,a+step*.19)],j+5,2);ring(...polar(396,a),5,j+4,1.8)}
  else{const [x,y]=polar(396,a);g.save();g.translate(x,y);g.rotate(a);ellipse(0,0,35,Math.min(24,396*step*.32),j+3,2.4);ellipse(0,0,24,Math.min(16,396*step*.21),j+5,2);ring(0,0,6,j+4,1.8);g.restore()}
  const b=a+step/2;const q=polar(362,b),r=polar(430,b),s=polar(397,b-.035),t=polar(397,b+.035);
  poly([q,s,r,t],j+6,1.8)
 }
 ring(0,0,346,0,2.2);ring(0,0,327,1,2.5);
 for(let j=0;j<n;j++){const a=j*step;sector(327,346,a-step/2,a+step/2,j+2)}
 // A second rosette lies behind the animal, visible in the open spaces.
 for(let j=0;j<n;j++){const a=j*step+kind*.021;petal(76,324,a,step*.53,j+2);petal(142,303,a,step*.28,j+4)}
 // Closed patterned cells inside a silhouette; the outer contour seals clipped cells.
 function patterned(d,style=0,base=0){
  const p=new Path2D(d);draw(p,base,3.4);g.save();g.clip(p);
  const u=[44,39,48,42,37][style%5];let k=0;
  if(style%3===0){for(let y=-360;y<360;y+=u)for(let x=-360;x<360;x+=u){const X=x+((Math.round(y/u)&1)?u/2:0);poly([[X,y-u/2],[X+u/2,y],[X,y+u/2],[X-u/2,y]],k++%7,2.1);if((k+kind)%3===0)poly([[X,y-u*.23],[X+u*.23,y],[X,y+u*.23],[X-u*.23,y]],k+2,1.9)}}
  else if(style%3===1){const h=u*Math.sqrt(3)/2;for(let j=-13;j<=13;j++)for(let i=-13;i<=13;i++){const X=i*u*1.5,Y=j*h*2+(i&1)*h;let pts=[];for(let a=0;a<6;a++)pts.push([X+u*.5*Math.cos(a*tau/6),Y+u*.5*Math.sin(a*tau/6)]);poly(pts,k++%7,2.0);if(k%2===0){ring(X,Y,u*.17,k+3,1.8)}}}
  else{for(let y=-360;y<360;y+=u)for(let i=-12;i<=12;i++){const x=i*u+((Math.round(y/u)&1)?u/2:0);const a='M'+(x-u/2)+' '+y+'Q'+x+' '+(y-u*.64)+' '+(x+u/2)+' '+y+'Q'+x+' '+(y+u*.64)+' '+(x-u/2)+' '+y+'Z';path(a,k++%7,2.1);ellipse(x,y,u*.14,u*.22,k+2,1.8)}}
  g.restore();g.lineWidth=3.8;g.stroke(p)
 }
 function eyes(x,y,rx=36,ry=23){
  mirror(()=>{path('M'+(x-rx)+' '+y+' Q'+x+' '+(y-ry*1.6)+' '+(x+rx)+' '+y+' Q'+x+' '+(y+ry*1.45)+' '+(x-rx)+' '+y+'Z',6,3);ring(x,y,ry*.68,2,2.8);ring(x,y,ry*.29,4,2.3)})
 }
 function jewel(x,y,r=22,n=3){poly([[x,y-r],[x+r*.62,y],[x,y+r],[x-r*.62,y]],n,2.5);poly([[x,y-r*.48],[x+r*.29,y],[x,y+r*.48],[x-r*.29,y]],n+2,1.9)}
 switch(kind){
 case 0: // owl, layered plumage and concentric eyes
  patterned('M-177 -123L-190 -249Q-110 -240 -64 -193Q0 -220 64 -193Q110 -240 190 -249L177 -123Q235 -51 201 95Q182 229 66 284L0 302L-66 284Q-182 229 -201 95Q-235 -51 -177 -123Z',2,3);
  mirror(()=>{patterned('M-142 -10Q-257 70 -171 205Q-118 251 -71 204Q-130 144 -142 -10Z',1,5);path('M-165 -227L-151 -149L-96 -181Z',4);ellipse(-78,-83,88,102,5,3.5);ellipse(-78,-83,69,81,1);ring(-78,-83,53,4);for(let j=0;j<12;j++){const a=j*tau/12;ring(-78+46*Math.cos(a),-83+46*Math.sin(a),5,j,1.8)}ring(-78,-83,34,2);ring(-78,-83,19,6);ring(-78,-83,8,4);for(let j=0;j<4;j++)path('M'+(-55+j*16)+' 249q-8 26 6 30q12 -10 8 -28Z',j+2)});
  path('M0 -43L-23 2L0 35L23 2Z',2,3);jewel(0,-170,31);jewel(0,108,31);break;
 case 1: // fox, tapered ears and white cheek panels
  patterned('M-260 -265Q-130 -250 -67 -147Q0 -165 67 -147Q130 -250 260 -265L226 -4Q196 124 102 200Q53 259 0 282Q-53 259 -102 200Q-196 124 -226 -4Z',0,2);
  mirror(()=>{patterned('M-237 -234Q-161 -201 -101 -140L-201 -81Z',1,3);patterned('M-226 -10Q-172 35 -129 32Q-64 75 0 155L0 282Q-104 236 -160 150Q-213 87 -226 -10Z',2,6);path('M-175 5Q-122 -35 -64 9Q-117 51 -175 5Z',6)});
  eyes(117,4,42,20);path('M-32 188Q0 171 32 188L0 221Z',4,3);path('M-47 235Q0 224 47 235Q0 269 -47 235Z',6);jewel(0,-95,47);jewel(0,20,25);break;
 case 2: // wolf, faceted mask and ruff
  patterned('M-211 -271L-124 -165Q0 -197 124 -165L211 -271L221 -78L277 24L233 54L270 122L193 105L219 188L131 171L104 245L0 309L-104 245L-131 171L-219 188L-193 105L-270 122L-233 54L-277 24L-221 -78Z',1,2);
  mirror(()=>{path('M-201 -232L-157 -139L-210 -104Z',1,3);patterned('M-213 -71L-91 -105L-42 -24L-79 58L-149 125L-206 80L-181 31Z',0,4);patterned('M-79 58L0 105L0 251L-80 200L-149 125Z',2,6)});
  eyes(114,-22,43,19);path('M-43 142Q0 126 43 142L28 177L0 190L-28 177Z',4,3);path('M-44 210Q0 202 44 210Q0 248 -44 210Z',6);jewel(0,-128,30);break;
 case 3: // lion, radial mane and facial ornament
  for(let j=0;j<20;j++){const a=j*tau/20;petal(125,318,a,.20,j+2);petal(173,302,a,.10,j+5)}
  patterned('M-147 -155Q-216 -188 -207 -93Q-190 -47 -169 -33L-151 34Q-131 157 -60 210L0 240L60 210Q131 157 151 34L169 -33Q190 -47 207 -93Q216 -188 147 -155Q0 -211 -147 -155Z',2,2);
  mirror(()=>{ellipse(-157,-121,32,40,4);path('M-145 -29Q-94 -44 -55 -8L-81 29L-130 18Z',3);patterned('M-120 36Q-47 20 0 93L0 175Q-75 201 -119 142Q-149 100 -120 36Z',0,6);for(let j=0;j<3;j++)ring(-72-j*17,105+j*15,4,1,2)});
  eyes(94,-13,36,19);path('M-41 80Q0 65 41 80L29 111L0 130L-29 111Z',4,3);path('M-50 166Q0 155 50 166Q0 199 -50 166Z',6);jewel(0,-100,41);break;
 case 4: // stag, antlers with branches and interior filigree
  mirror(()=>{patterned('M-88 -122Q-144 -198 -135 -268L-156 -304L-174 -293L-158 -240L-180 -215L-221 -250L-239 -244L-220 -196L-175 -166L-182 -141L-239 -166L-263 -152L-231 -116L-160 -108L-119 -64Z',0,2);patterned('M-102 -93Q-191 -166 -265 -87Q-183 -14 -107 -22Z',2,4)});
  patterned('M-126 -121Q0 -172 126 -121Q162 -28 106 88Q77 173 45 234Q0 280 -45 234Q-77 173 -106 88Q-162 -28 -126 -121Z',1,4);
  mirror(()=>{path('M-128 -18Q-105 -50 -65 -21L-48 18Q-92 32 -128 -18Z',6);patterned('M-62 38Q0 53 0 198L-45 234Q-77 173 -106 88Z',0,2)});
  eyes(89,-7,31,17);path('M-33 198Q0 188 33 198L24 229L0 240L-24 229Z',4);jewel(0,-83,36);jewel(0,5,26);break;
 case 5: // elephant, broad patterned ears and curved trunk
  mirror(()=>{patterned('M-112 -139Q-190 -235 -274 -156Q-344 -63 -279 71Q-233 156 -134 125L-108 56Z',2,2);patterned('M-153 -91Q-235 -148 -267 -78Q-281 16 -218 71Q-180 85 -137 55Z',0,4)});
  patterned('M-145 -132Q0 -222 145 -132Q178 -65 138 43L84 101L62 206Q47 289 -21 291Q-73 284 -70 248Q-25 256 -13 216L-23 91L-84 101L-138 43Q-178 -65 -145 -132Z',1,3);
  mirror(()=>{path('M-91 46Q-113 136 -173 161Q-137 191 -89 102L-68 64Z',6,3);path('M-128 -23Q-86 -54 -48 -20Q-88 11 -128 -23Z',6)});
  eyes(89,-21,31,15);jewel(0,-121,44);for(let y=-48;y<175;y+=48)jewel(10,y,19,2);break;
 case 6: // butterfly, six independent patterned wing chambers
  mirror(()=>{patterned('M-12 -35Q-105 -296 -281 -271Q-318 -211 -270 -115Q-226 -32 -90 23L-12 39Z',0,1);patterned('M-16 30Q-104 -5 -247 31Q-315 72 -264 177Q-219 272 -129 270Q-41 192 -16 75Z',2,3);patterned('M-45 -38Q-110 -218 -240 -230Q-241 -132 -159 -68Z',1,5);patterned('M-52 62Q-115 18 -228 67Q-246 137 -165 208Q-89 183 -52 62Z',0,6);ellipse(-211,-144,40,64,3);ellipse(-211,-144,26,47,5);ring(-169,137,43,4);ring(-169,137,25,1);jewel(-103,-82,35);jewel(-93,95,22);path('M-8 -123Q-45 -181 -76 -198L-70 -205Q-27 -186 -3 -133Z',2)});
  patterned('M0 -152Q-26 -115 -22 -39L-18 126Q0 171 18 126L22 -39Q26 -115 0 -152Z',1,4);ring(0,-150,22,6);break;
 case 7: // turtle, concentric shell mosaic, flippers and head
  patterned('M-67 -211Q-83 -291 0 -315Q83 -291 67 -211Z',2,3);mirror(()=>{patterned('M-127 -141Q-197 -252 -283 -219Q-312 -158 -234 -78L-170 -44Z',0,2);patterned('M-133 121Q-253 127 -265 226Q-211 268 -141 203L-91 159Z',1,4)});
  path('M-24 251L0 310L24 251Z',5);
  ellipse(0,10,218,263,1,4);ellipse(0,10,194,238,3,3);
  g.save();g.translate(0,10);for(let j=0;j<12;j++){const a=j*tau/12;g.save();g.scale(.82,1);sector(76,232,a-tau/24,a+tau/24,j+2);petal(83,224,a,.22,j+1);petal(107,201,a,.12,j+4);g.restore()}ring(0,0,70,2,3);for(let j=0;j<8;j++)petal(12,65,j*tau/8,.44,j+3);ring(0,0,13,6);g.restore();eyes(25,-270,14,9);break;
 case 8: // octopus, individually patterned arms surrounding the head
  for(let j=0;j<8;j++){g.save();g.rotate(j*tau/8);patterned('M-49 -94Q-133 -151 -101 -232Q-67 -312 7 -284Q83 -260 40 -198Q12 -170 -11 -199Q-34 -229 2 -242Q22 -232 14 -216Q37 -229 24 -249Q-16 -264 -40 -224Q-70 -180 38 -101Z',j%3,j+2);for(let k=0;k<4;k++)ring(-66+k*6,-166-k*22,9,k+2,2);g.restore()}
  ellipse(0,0,129,145,3,3.6);ellipse(0,-12,112,123,1,2.8);for(let j=0;j<12;j++)petal(24,105,j*tau/12,.23,j+2);jewel(0,-61,32);eyes(44,13,28,17);path('M-26 72Q0 99 26 72Q0 111 -26 72Z',6,2.7);break;
 case 9: // horse, flowing mane and sculpted muzzle
  patterned('M-116 -255Q-42 -304 50 -251Q162 -244 235 -120Q273 -64 253 52Q244 140 298 215Q222 224 184 187L191 265Q116 259 62 213L44 302Q-35 273 -56 195L-172 163Q-243 126 -219 48L-160 -57Z',2,3);
  patterned('M-124 -197L-149 -284Q-91 -280 -66 -233Q-13 -246 49 -211Q92 -151 67 -66L8 4L-24 86Q-40 156 -114 196Q-190 208 -239 151Q-254 123 -229 90L-173 6Z',0,2);
  path('M-139 -260L-120 -204L-85 -227Z',4);patterned('M-173 5Q-113 27 -89 82Q-98 144 -137 185Q-201 197 -239 151Q-254 123 -229 90Z',1,6);
  path('M-124 -100Q-82 -133 -40 -105Q-80 -70 -124 -100Z',6,3);ring(-80,-103,15,2);ring(-80,-103,6,4);ellipse(-195,122,22,12,4,3);jewel(-102,-16,28);for(let j=0;j<4;j++)jewel(115+j*26,-95+j*78,25,j+1);break;
 }
 g.restore();return c
}

function pcPortfolio(j){
 const series=(a,n)=>Array.from({length:n},(_,i)=>a+i);
 const old=[series(1105,15).concat(series(1510,9),series(1519,9)),series(1120,15).concat(series(1528,9)),series(1135,15).concat(series(1537,9))][j];
 const scores=[
 [1,4,2,5,3,7,9,10,8,11,12,13,16,14,6,21,19,17,22,18,23,25,20,24,31,34,32,35,37,41,38,33,36,15,28,30,26,39,42,40,29,27,43],
 [3,1,2,7,6,4,9,13,11,10,12,5,18,14,19,27,31,25,32,30,26,29,24,33,8,20,15,16,17,22,21,23,28,34],
 [1,2,4,5,7,8,10,11,13,15,17,19,21,23,25,3,6,9,12,14,16,18,20,22,24,26,27,28,29,30,31,32,33,34]
 ][j];
 const ordered=old.concat(series(1546+j*10,10)).map((id,i)=>({id,score:scores[i]})).sort((a,b)=>a.score-b.score).map(v=>v.id);
 return j===2?ordered.concat(series(1576,pcAnimalMandalaTitles.length)):ordered
}
const pcNewTitles=`Campanas entre ramas|Bells among branches
El balcón de los Reyes|The royal balcony
La estación de los regalos|Gift station
El taller de las estrellas|Star workshop
El concierto del bosque|Forest concert
Carrusel de medianoche|Midnight carousel
El reloj del mercado|Market clock
La vidriera del trineo|Stained-glass sleigh
La calle de los dulces|Candy lane
Corona de porcelana|Porcelain wreath
Refugio en la cumbre|Mountain refuge
Bahía de las velas|Bay of sails
El valle de los molinos|Mill valley
Un faro entre pinos|Lighthouse in the pines
El vuelo de los tulipanes|Tulip flight
Mariposa del río|River butterfly
El arrecife de coral|Coral reef
Observatorio del lago|Lake observatory
Los jardines del castillo|Castle gardens
Festival de cometas|Kite festival
Hexágonos de hielo|Ice hexagons
Diamantes del norte|Northern diamonds
Rosetón de enero|January rose window
Estrella de escarcha|Frost star
Cristales concéntricos|Concentric crystals
Encaje de nieve|Snow lace
Prisma del solsticio|Solstice prism
Mosaico boreal|Boreal mosaic
Rueda de cristal|Crystal wheel
Catedral de hielo|Ice cathedral`.split('\n').map(s=>s.split('|'));
function pcSetupEditions(){
 pcNewTitles.forEach((v,k)=>{names[1546+k]=t(...v);if(tier===2)art.set(1546+k,{edition:true})});
 pcAnimalMandalaTitles.forEach((v,k)=>{names[1576+k]=t(...v);if(tier===2)art.set(1576+k,{edition:true})});
 pcInkNames.forEach((v,k)=>{names[1510+k]=t(...v);if(tier===2||tier===1&&k<9)art.set(1510+k,{ink:k<27})});
 for(let i=1105;i<1510;i++){
  names[i]=i<1150?t(...pcTitles[i-1105]):pcBonusName(Math.floor((i-1150)/15),(i-1150)%15);
  if(tier===2||(tier===1&&i<1120))art.set(i,{edition:true});
 }
 const root=$('#pcEditions'),tabs=$('#pcEditionTabs'),list=$('#pcEditionList');
 const covers=[0,16,42];
 function select(j){
  const close=tabs.children[j].getAttribute('aria-pressed')==='true';
  [...tabs.children].forEach((el,k)=>el.setAttribute('aria-pressed',String(!close&&k===j)));
  list.replaceChildren();if(close)return;
  pcEditionGrid(list,j);root.scrollIntoView({block:'start'})
 }
 pcEditions.forEach(([es,eng],j)=>{
  const b=pcButton(tabs,'',()=>select(j),'pcEditionTab'),name=document.createElement('span');
  name.textContent=t(es,eng)+" · "+pcPortfolio(j).length;const badge=document.createElement("small");badge.textContent=j===0?"PLUS · PREMIUM":"PREMIUM";name.append(badge);b.setAttribute('aria-pressed','false');
  b.append(pcEdition(canvas(210),covers[j],true),name)
 });
}
function pcEditionGrid(list,j){
 const plus=j===0,ids=pcPortfolio(j),start=ids[0],accessible=ids.filter(allowed);
 const menu=document.createElement('div');menu.className='pcEditionMenu';
 const count=document.createElement('strong');menu.append(count);list.append(menu);
 function refresh(){count.textContent=allowed(start)?accessible.filter(artworkDone).length+'/'+ids.length+' '+t('terminados','finished'):ids.length+t(' dibujos · ',' drawings · ')+(plus?'Plus + Premium':'Premium')}
 refresh();
 if(!allowed(start))pcButton(menu,plus?t('Ver plan Plus','See Plus plan'):t('Ver plan Premium','See Premium plan'),()=>families(plus?'plus':'premium'),'outline');
 else pcButton(menu,t('Vista previa PDF','Preview PDF'),e=>pcPreview(e.currentTarget,accessible,t('Estudio PinguColor','PinguColor Studio'),true),'outline');
 menu.append(document.createTextNode(t("De fácil a difícil","Easy to challenging")));
 for(const id of ids){
  const b=tile(list,id,names[id],()=>allowed(id)?studio(id):families(plus&&(id<1120||id>=1510&&id<1519)?'plus':'premium'));
  if(!allowed(id)){b.classList.add('locked');b.lastChild.textContent='🔒 '+names[id]}
 }
 menu.pcRefresh=refresh
}
document.addEventListener('pcProgress',()=>document.querySelectorAll('.pcEditionMenu').forEach(el=>el.pcRefresh?.()));

const pcInks=new Map(),pcAtlas=new Image();
async function pcInk(i){
 if(pcInks.has(i))return;
 const r=await fetch('/api/pingu?collection=ink&id='+i,{cache:'no-store'});
 if(!r.ok)throw Error('ink');
 const im=new Image(); im.src='data:image/webp;base64,'+(await r.json()).ink;
 await im.decode();pcInks.set(i,im);
}
function pcPrint(c,i){
 const x=c.getContext('2d'),w=c.width,k=i-1510;
 x.fillStyle='white';x.fillRect(0,0,w,w);
 if(k<27){
  if(pcInks.has(i))x.drawImage(pcInks.get(i),0,0,w,w);
  else{
   const draw=()=>x.drawImage(pcAtlas,k%6*150,Math.floor(k/6)*150,150,150,0,0,w,w);
   if(pcAtlas.naturalWidth)draw();else {pcAtlas.addEventListener('load',draw,{once:true});if(!pcAtlas.src)pcAtlas.src='/prints77.webp'}
  }
  return c
 }
 const j=k-27,n=[6,8,10,12,8,6,12,10,16][j],a=Math.PI/n;
 x.save();x.translate(w/2,w/2);x.scale(w/1000,w/1000);x.lineWidth=3.6;x.lineJoin='round';
 function ring(r){x.beginPath();x.arc(0,0,r,0,2*Math.PI);x.fill();x.stroke()}
 if(j%2){ring(475);ring(455)}
 for(let l=0;l<4;l++){
  let r=[450,332,222,118][l],style=(j+l*2)%5;
  x.rotate(a*(j%3===0?0:1));
  for(let m=0;m<n;m++){
   x.rotate(2*a);
   for(let scale of [1,.78]){
    let h=r*scale,d=h*Math.tan(a)*.69;
    x.beginPath();x.moveTo(0,0);
    if(style===0){x.lineTo(-d,-.66*h);x.lineTo(0,-h);x.lineTo(d,-.66*h)}
    if(style===1){x.bezierCurveTo(-d,-h*.5,-d,-h,0,-h);x.bezierCurveTo(d,-h*.98,d,-h*.5,0,0)}
    if(style===2){x.lineTo(-d,-.8*h);x.lineTo(-d*.52,-h);x.lineTo(d*.52,-h);x.lineTo(d,-.8*h)}
    if(style===3){x.quadraticCurveTo(-d*1.6,-h*.72,0,-h);x.quadraticCurveTo(d*1.6,-h*.72,0,0)}
    if(style===4){x.lineTo(-d,-.8*h);x.lineTo(-d*.4,-.78*h);x.lineTo(0,-h);x.lineTo(d*.4,-.78*h);x.lineTo(d,-.8*h)}
    x.closePath();x.fill();x.stroke()
   }
  }
  ring(r*.65)
 }
 ring(50);ring(29);x.restore();return c
}
const pcInkNames=`El vuelo de Papá Noel|Santa takes flight
Luces entre las astas|Twinkling antlers
El pingüino pintor|The penguin artist
La fiesta de las galletas|Cookie party
Un regalo con bigotes|A whiskered gift
El petirrojo y el muñeco|The robin and the snowman
El tren de los ositos|Teddy bear train
Una estrella en lo alto|A star on top
Un oso en mi chocolate|A bear in my cocoa
El ciervo del pinar|The pine forest stag
El escaparate nevado|Snowy shop window
Corona de cítricos|Citrus wreath
Un pueblo de cristal|Glass village
La butaca junto al fuego|By the fireside
El expreso de los Alpes|Alpine express
El cascanueces real|Royal nutcracker
Las doce campanadas|Midnight chimes
Patines de invierno|Winter skates
Zorros en canoa|Foxes in a canoe
Pedaleando al molino|Cycling to the mill
El vigía del bosque|Woodland lookout
Cocina de campamento|Campfire cooking
Nutrias entre nenúfares|Otters and water lilies
El mapa del oso|Bear’s map
La cosecha del erizo|Hedgehog’s harvest
Bajo el paraguas de seta|A mushroom umbrella
El mapache astrónomo|Stargazing raccoon
Cristal polar|Polar crystal
Órbita de hielo|Ice orbit
Diez diamantes|Ten diamonds
Reloj de escarcha|Frost clock
Estrella de ocho puntas|Eight-point star
Hexágonos de nieve|Snow hexagons
Rosetón boreal|Northern rose window
Prismas de enero|January prisms
Luz del solsticio|Solstice light`.split('\n').map(s=>s.split('|'));
