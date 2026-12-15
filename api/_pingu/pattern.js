// Each collection has five radial symmetries and ten different border and petal layouts.
const motifs=[
 '<path d="M0 0 Q-17 -13 0 -29 Q17 -13 0 0Z"/>',
 '<path d="M0 0 L-5 -9 -15 -10 -8 -17 -10 -27 0 -22 10 -27 8 -17 15 -10 5 -9Z"/>',
 '<path d="M0 0C-34 -21 -7 -37 0 -22C7 -37 34 -21 0 0Z"/>',
 '<path d="M0 0 L-13 -15 0 -29 13 -15Z M0 -7L-6 -15 0 -22 6 -15Z"/>',
 '<path d="M-3 0V-8L-11 -15 -8 -18 -3 -14V-27H3V-14L8 -18 11 -15 3 -8V0Z"/>'
];
function repeat(n,r,shape,scale,shift=0){
 return Array.from({length:n},(_,i)=>`<g transform="rotate(${(i+shift)*360/n}) translate(0 -${r}) scale(${scale})">${shape}</g>`).join('');
}
export function pattern(id){
 const group=Math.floor(id/50),v=id%50,n=6+2*Math.floor(v/10), style=v%10;
 const ring=r=>`<circle r="${r}"/>`;
 const petal=motifs[group],accent=motifs[(group+1+style%4)%5];
 const width=style%2?54:63;
 const trim=style===4||style===9?repeat(n,88,ring(2),1,.5):"";
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-128 -128 256 256"><g fill="white" stroke="black" stroke-width="1.25" stroke-linejoin="round">
 ${ring(121)}${ring(116)}
 ${repeat(n*2,94,style<5?accent:petal,.62,style%2/2)}
 ${trim}${ring(91)}${ring(87)}
 ${repeat(n,width,petal,style%2?1.08:.79,style%2/2)}
 ${ring(width)}${ring(width-4)}
 ${repeat(n,23,accent,style%2?.83:1.12,style<5?0:.5)}
 ${ring(23)}${ring(19)}${repeat(6,6,ring(7),.69,0)}${ring(6)}
 </g></svg>`;
}
