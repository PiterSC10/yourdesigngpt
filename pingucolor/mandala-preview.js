const pcOldNames=[["Loto del alba", "Lotus at dawn"], ["Loto de luz", "Lotus of light"], ["Loto del bosque", "Lotus of the forest"], ["Loto celestial", "Lotus celestial"], ["Loto imperial", "Lotus imperial"], ["Sol del alba", "Sun at dawn"], ["Sol de luz", "Sun of light"], ["Sol del bosque", "Sun of the forest"], ["Sol celestial", "Sun celestial"], ["Sol imperial", "Sun imperial"], ["Cristal del alba", "Crystal at dawn"], ["Cristal de luz", "Crystal of light"], ["Cristal del bosque", "Crystal of the forest"], ["Cristal celestial", "Crystal celestial"], ["Cristal imperial", "Crystal imperial"], ["Brújula del alba", "Compass at dawn"], ["Brújula de luz", "Compass of light"], ["Brújula del bosque", "Compass of the forest"], ["Brújula celestial", "Compass celestial"], ["Brújula imperial", "Compass imperial"], ["Roseta del alba", "Rosette at dawn"], ["Roseta de luz", "Rosette of light"], ["Roseta del bosque", "Rosette of the forest"], ["Roseta celestial", "Rosette celestial"], ["Roseta imperial", "Rosette imperial"], ["Olas del alba", "Waves at dawn"], ["Olas de luz", "Waves of light"], ["Olas del bosque", "Waves of the forest"], ["Olas celestial", "Waves celestial"], ["Olas imperial", "Waves imperial"], ["Estrella del alba", "Star at dawn"], ["Estrella de luz", "Star of light"], ["Estrella del bosque", "Star of the forest"], ["Estrella celestial", "Star celestial"], ["Estrella imperial", "Star imperial"], ["Pétalos del alba", "Petals at dawn"], ["Pétalos de luz", "Petals of light"], ["Pétalos del bosque", "Petals of the forest"], ["Pétalos celestial", "Petals celestial"], ["Pétalos imperial", "Petals imperial"], ["Mosaico del alba", "Mosaic at dawn"], ["Mosaico de luz", "Mosaic of light"], ["Mosaico del bosque", "Mosaic of the forest"], ["Mosaico celestial", "Mosaic celestial"], ["Mosaico imperial", "Mosaic imperial"], ["Aurora del alba", "Aurora at dawn"], ["Aurora de luz", "Aurora of light"], ["Aurora del bosque", "Aurora of the forest"], ["Aurora celestial", "Aurora celestial"], ["Aurora imperial", "Aurora imperial"]];
// Each score describes an outside edge and successive concentric ornaments.
const pcScores=`Loto de seda|Silk lotus|8 L8P8T8
Prisma azul|Blue prism|6 D12S6D6
Encaje de nácar|Pearl lace|10 B20A10L10P5
Círculo de calma|Circle of calm|8 C8T8B8
Estrella polar|North star|8 S8D8S8P8
Abanicos de coral|Coral fans|6 A12L6B6
Órbitas|Orbits|9 O9O9T9
Diamante real|Royal diamond|4 D8D4L4S4
Rosa de viento|Wind rose|12 T12S12T6
Vidriera de miel|Honey glass|6 H12D6H6
Bordado de luna|Moon embroidery|7 L14B7A7T7
Caleidoscopio|Kaleidoscope|10 S20H10D5
Ondas de jade|Jade waves|12 B12B12B6
Corona de luz|Light crown|9 A18D9L9
Azulejo de Granada|Granada tile|8 H16S8H8D8
Anillos de lluvia|Rain rings|6 C18O6P6
Flor de cristal|Crystal bloom|5 P10D5L5
Trenza de oro|Golden braid|16 T16L16T8P8
Sol de mosaico|Mosaic sun|12 D24H12S6
Gotas de rocío|Dew drops|8 O16T8L8T4
Arcos de zafiro|Sapphire arches|8 A8A8O8
Estrella de Oriente|Eastern star|5 S10L5S5
Loto imperial|Imperial lotus|12 L24P12L12P6
Rosetón antiguo|Old rose window|12 C12A12O6L6
Ópalo rosa|Pink opal|7 P14O7D7
Cúpula de plata|Silver dome|10 H10A10P5
Rueda de espejos|Mirror wheel|16 C16D16S8
Pétalos de nieve|Snow petals|6 T12P6T6P6
Cristal de hielo|Ice crystal|6 S12D6S6D6
Cuentas de ámbar|Amber beads|12 O24B12O6
Sello de amatista|Amethyst seal|8 D16A8O8S4
Encaje de Sevilla|Seville lace|8 B24T8A8L8
Ritmo de color|Colour rhythm|9 H18P9T9
Loto de terciopelo|Velvet lotus|5 L10L10P5T5
Círculos de arena|Sand circles|5 C10B5O5
Abanico de seda|Silk fan|7 A14T7S7
Prisma solar|Sun prism|18 S18T18D9
Rosa infinita|Infinite rose|9 P18P9L9P9
Joya de ónice|Onyx jewel|10 D10O10H5
Bóveda de estrellas|Star vault|8 C24S8A8D8
Mandala de brisa|Breeze mandala|14 B14L14B7
Laberinto de luz|Light maze|5 H10H5D5S5
Perlas del alba|Dawn pearls|8 O8L8O4
Llama de cobre|Copper flame|10 T20A10D10T5
Esmeralda tallada|Cut emerald|12 H24D12H6P6
Cinta de arcoíris|Rainbow ribbon|16 A16B16L8
Catedral de cristal|Crystal cathedral|12 C24L12D12A6
Loto de medianoche|Midnight lotus|16 L16A16S8T8
Estrella de filigrana|Filigree star|10 S20B10L10O5
Gran rosetón|Grand rose window|12 B24A12L12S12P6`.split('\n').map(s=>s.split('|'));
const mandalaNames=pcScores.map(a=>a.slice(0,2));
function pcVintage(id){
 if(id<520||id>=570)return false;
 try{return localStorage.getItem('pc2-mandala-style-'+id)!=='vip'&&!!(savedArtwork(id)||mandalaDone.has(id))}catch{return true}
}
function pcMagic(c,j){
 const g=c.getContext('2d'),pi=Math.PI,score=pcScores[j][2],bands=score.match(/[A-Z]\d+/g);
 g.save();g.fillStyle='white';g.fillRect(0,0,c.width,c.height);g.scale(c.width/1000,c.height/1000);g.translate(500,500);
 g.strokeStyle='#171528';g.lineJoin='round';g.lineWidth=bands.length>3?3.5:4.6;
 function shape(){g.closePath();g.fill();g.stroke()}
 function dot(x,y,r){g.beginPath();g.arc(x,y,r,0,2*pi);shape()}
 function star(n,r,h){g.beginPath();for(let i=0;i<2*n;i++){let a=pi*i/n,d=i%2?h:r;g.lineTo(d*Math.sin(a),-d*Math.cos(a))}shape()}
 const paths={
 L:'M0 0 C-35 -28 -145 -42 -70 -77 Q-22 -90 0 -100 Q22 -90 70 -77 C145 -42 35 -28 0 0Z',
 P:'M0 0 Q-193 -65 0 -100 Q193 -65 0 0Z',
 T:'M0 0 C-160 -4 -91 -52 0 -100 C91 -52 160 -4 0 0Z',
 A:'M0 0 L-90 -44 C-90 -87 -25 -74 0 -100 C25 -74 90 -87 90 -44Z',
 B:'M0 0 C-128 -39 -118 -100 0 -100 C118 -100 128 -39 0 0Z',
 D:'M0 0 L-92 -55 L0 -100 L92 -55Z'};
 function motif(k,w,h,y){
  const m=new DOMMatrix();m.translateSelf(0,-y);m.scaleSelf(w/100,h/100);
  let p=new Path2D();p.addPath(new Path2D(paths[k]),m);g.fill(p);g.stroke(p)
 }
 let r=482;
 bands.forEach((b,i)=>{
  let k=b[0],n=+b.slice(1),a=pi/n,inner=i===bands.length-1?36:Math.round(r*(bands.length===3?.61:.705)),d=r-inner;
  if(i)g.rotate(a);
  if(k==='C'||k==='H'||k==='S'){
   let h=k==='H'?r*Math.cos(a):k==='S'?inner+d*.32:r;
   if(k==='C'){dot(0,0,r);dot(0,0,r-16)}else{star(n,r,h);star(n,r-23,h-17)}
   for(let z=0;z<n;z++){g.rotate(2*a);motif(k==='C'?'P':'D',Math.min(r*.52*Math.sin(a),d*.46),d-44,inner+9)}
  }else if(k==='O'){
   dot(0,0,r);let rad=Math.min(d*.43,(r+inner)*.47*Math.sin(a));
   for(let z=0;z<n;z++){g.rotate(2*a);dot(0,-inner-d/2,rad);if(rad>34)dot(0,-d/2-inner,rad*.58)}
  }else{
   let w=(inner+d*.5)*Math.tan(a)*(inner===36?.76:.96);
   for(let z=0;z<n;z++){
    g.rotate(2*a);motif(k,w,d*1.14,inner-d*.14);
    if(w>35)motif(k==='A'?'T':k,w*.61,d*.76,inner);
    if(w>78&&d>115)dot(0,-inner-d*.35,Math.min(w*.18,d*.11))
   }
  }
  dot(0,0,inner+7);if(i<bands.length-1){dot(0,0,inner-7);r=inner-8}
 });
 dot(0,0,25);g.restore();return c
}
