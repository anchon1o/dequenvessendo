/* ESTILO · a sala da veciña, 1974
   Formas planas de cartel dos 70, sen contorno negro. Luz arriba á esquerda: cada peza leva dous tons (base e sombra) e, como moito, un brillo.
   Papel pintado distinto en cada fase, moble de madeira abaixo, fotos con bordo dentado. */
const ESTILO={tinta:'#2B1140',papel:'#FFF6E6',ouro:'#F7C331',ouroS:'#DE9A1B',laranxa:'#E8502A',laranxaS:'#B93715',verde:'#19B5B0',verdeS:'#0F8783',rosa:'#F58FB8',rosaS:'#D9628F',vermello:'#C9283E',vermelloS:'#96172F',lila:'#8A63C9',lilaS:'#63419C',madeira:'#A9623A',madeiraS:'#7A4025',madeiraP:'#55291A',pel:'#F2BC94',pelS:'#D98F68',crema:'#F6E3C0',cremaS:'#DDBE90'};
const E=ESTILO;let _n=0;
// dous tons: a sombra queda dentro da peza, sen saír nunca da liña
const dt=(d,c,s,x=-9,y=-7,ex='')=>{const i='k'+(_n++);return`<clipPath id="${i}"><path d="${d}"/></clipPath><path d="${d}" fill="${s}"/><g clip-path="url(#${i})"><path d="${d}" fill="${c}" transform="translate(${x} ${y})"/>${ex}</g>`};
const L=(d,c,w=5,e='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const P=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const C=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const chan='<path d="M22 184c0-7 35-11 78-11s78 4 78 11-35 10-78 10-78-3-78-10z" fill="#1b0a2b" opacity=".28"/>';
const OBX={
quen:()=>chan+dt('M52 96c4-16 14-24 30-24h36c16 0 26 8 30 24l20 72c3 11-3 17-13 17H45c-10 0-16-6-13-17z',E.vermello,E.vermelloS,-10,-6)
 +dt('M20 74c-2-28 26-46 80-46s82 18 80 46c0 9-5 13-14 13h-22c-8 0-12-4-13-11-1-9-10-12-31-12s-30 3-31 12c-1 7-5 11-13 11H34c-9 0-14-4-14-13z',E.vermello,E.vermelloS,-5,-9)
 +C(100,128,37,E.vermelloS)+C(99,126,35,E.crema)+[...Array(10)].map((_,i)=>{const a=-.6-i*.53;return C(99+Math.cos(a)*25,126+Math.sin(a)*25,5.200,E.tinta)}).join('')+C(99,126,12,E.ouro)+L('M34 62c5-12 22-20 46-22','#ffffff88',5)
 +L('M168 160c14 2 14-10 6-10s-8 12 4 13 14-10 6-11',E.tinta,4),
parella:()=>chan+dt('M34 86c-14 26-14 72-6 96h62c8-24 6-70-8-96z',E.verde,E.verdeS,-12,-2)+dt('M32 88c-4-30 6-46 26-46s30 16 27 46z',E.papel,E.cremaS,-9,-4)+[[48,60],[58,54],[68,60],[53,70],[64,71]].map(p=>C(p[0],p[1],2.600,E.tinta)).join('')
 +dt('M112 92c-16 24-16 66-8 90h64c8-28 6-68-10-90z',E.laranxa,E.laranxaS,-12,-2)+dt('M110 94c-4-30 6-46 26-46s28 16 25 46z',E.papel,E.cremaS,-9,-4)+[[128,64],[142,64],[135,74]].map(p=>C(p[0],p[1],2.600,E.tinta)).join('')
 +P('M44 118q6-7 12 0M70 118q6-7 12 0','none')+L('M42 120q6-8 12 0M66 120q6-8 12 0M50 138q10 10 20 0',E.tinta,4)+L('M118 122q6 7 12 0M142 122q6 7 12 0M127 140q8 8 18 0',E.tinta,4)+L('M88 146c8 8 14 8 22 0',E.papel,7),
dilema:()=>chan+dt('M93 34h16l3 148H90z',E.madeira,E.madeiraS,-6,0)+dt('M30 52h112l26 23-26 23H30c-4 0-6-2-6-6V58c0-4 2-6 6-6z',E.ouro,E.ouroS,-4,-7)+dt('M170 108H62l-26 22 26 23h108c4 0 6-2 6-6v-33c0-4-2-6-6-6z',E.verde,E.verdeS,-4,-7)
 +L('M46 70h70M46 82h44',E.tinta,5)+L('M154 124H84M154 137h-42',E.papel,5)+C(101,75,3.500,E.madeiraP)+C(101,130,3.500,E.madeiraP)+dt('M84 34c0-12 7-18 17-18s17 6 17 18z',E.laranxa,E.laranxaS,-5,-3),
escala:()=>chan+dt('M56 92h88l26 78c3 9-1 14-10 14H40c-9 0-13-5-10-14z',E.verde,E.verdeS,-11,-5)+dt('M20 50h160c-6 26-36 38-80 38s-74-12-80-38z',E.ouro,E.ouroS,-8,-7)+P('M88 86h24v10H88z',E.madeiraP)
 +C(100,136,35,E.verdeS)+C(99,134,32,E.papel)+[...Array(9)].map((_,i)=>{const a=-3.6+i*.51;return L(`M${99+Math.cos(a)*27} ${134+Math.sin(a)*27}L${99+Math.cos(a)*21} ${134+Math.sin(a)*21}`,E.tinta,3.500)}).join('')+L('M99 134L116 116',E.vermello,5)+C(99,134,5,E.vermello)
 +dt('M66 50c-4-22 10-32 25-24 15-8 30 4 24 24z',E.vermello,E.vermelloS,-6,-5)+L('M91 27c0-8 4-13 11-15',E.madeiraP,4)+P('M95 20c8-9 18-9 24-3-7 7-16 8-24 3z','#4E9B47'),
cantos:()=>chan+dt('M34 84h132c4 0 6 2 6 6l-5 86c0 5-3 8-8 8H41c-5 0-8-3-8-8l-5-86c0-4 2-6 6-6z',E.madeira,E.madeiraS,-9,-6)+dt('M24 70h152c4 0 6 2 6 6v12c0 4-2 6-6 6H24c-4 0-6-2-6-6V76c0-4 2-6 6-6z','#C47A4A',E.madeiraS,-3,-6)+P('M66 76h68v7H66z',E.madeiraP)
 +`<g transform="rotate(-7 100 50)">${dt('M72 18h56v61H72z',E.papel,E.cremaS,-6,0)}${L('M84 45l11 12 22-25',E.verde,8)}</g>`+C(100,134,24,E.madeiraS)+C(98,132,22,E.ouro)+P('M89 128c0-7 4-11 10-11s10 4 10 10c0 7-7 7-7 14h-7c0-10 6-9 6-14 0-2-1-3-3-3s-3 1-3 4zM94 144h8v7h-8z',E.tinta),
trola:()=>chan.replace('184','186')+L('M16 74c-6-14 0-24 12-22M184 74c6-14 0-24-12-22',E.tinta,8)+C(56,80,37,E.tinta)+C(144,80,37,E.tinta)+C(56,80,27,'#BFE3F5')+C(144,80,27,'#BFE3F5')+L('M90 72q10-7 20 0',E.tinta,10)+L('M42 72q7-9 16-9M130 72q7-9 16-9','#fff',5)
 +L('M26 34q26-16 54 0M120 34q28-16 54 0',E.madeiraP,12)+dt('M88 78c-2 18-14 30-14 44 0 13 11 18 26 18s26-5 26-18c0-14-12-26-14-44z','#F08E6B','#C95F45',-6,-5)+L('M88 112c-3 5-2 10 1 13','#ffffff88',4)
 +dt('M100 142c-10-9-26-8-36 2-8 8-18 9-28 5 5 20 24 30 42 25 10-3 18-9 22-15 4 6 12 12 22 15 18 5 37-5 42-25-10 4-20 3-28-5-10-10-26-11-36-2z',E.madeiraS,E.madeiraP,-5,-6),
titular:()=>chan+dt('M58 20h86v74H58z',E.papel,E.cremaS,-6,0)+L('M70 34h60M70 46h44M70 58h54',E.tinta,4)+dt('M40 78h120c6 0 9 3 9 9v10H31V87c0-6 3-9 9-9z',E.tinta,'#170724',-4,-4)+C(24,88,9,E.ouroS)+C(176,88,9,E.ouroS)+P('M18 84h12v8H18zM170 84h12v8h-12z',E.ouro)
 +dt('M44 96h112l22 74c3 9-1 14-10 14H32c-9 0-13-5-10-14z',E.laranxa,E.laranxaS,-9,-6)+[0,1,2].map(r=>[...Array(7-(r==2?1:0))].map((_,i)=>C(56+i*15-r*4+(r==2?7:0)+r*(i*.9),118+r*18,5.800,E.papel)).join('')).join('')+dt('M66 168h68v8H66z',E.papel,E.cremaS,-3,-2),
autor:()=>chan+`<g transform="rotate(-6 90 130)">${dt('M20 88h134c4 0 6 2 6 6v76c0 4-2 6-6 6H20c-4 0-6-2-6-6V94c0-4 2-6 6-6z',E.papel,E.cremaS,-5,-5)}${P('M16 90l71 52 71-52z',E.cremaS)}${P('M18 88l69 47 69-47z','#FFFDF6')}${dt('M87 122c10-4 21 4 20 15s-11 17-21 15-18-8-17-18 9-14 18-12z',E.vermello,E.vermelloS,-4,-4)}${L('M79 137q8 7 16-3','#ffffff99',3.500)}</g>`
 +dt('M190 14c-46 6-78 40-86 92l-6 22 16-16c44-14 70-46 76-98z',E.verde,E.verdeS,-9,-9)+L('M186 20c-36 24-62 58-86 110l-8 22',E.papel,4)+L('M150 34l4 16M132 54l4 18M116 78l4 16',E.verdeS,4),
cara:()=>chan+dt('M66 40h52l10 22H56z',E.tinta,'#170724',-5,-4)+dt('M28 60h144c8 0 12 4 12 12v98c0 8-4 12-12 12H28c-8 0-12-4-12-12V72c0-8 4-12 12-12z',E.crema,E.cremaS,-6,-6)+P('M16 96h168v50H16z',E.laranxa)+P('M16 108h168v7H16zM16 122h168v7H16z',E.ouro)
 +C(102,122,45,E.madeiraP)+C(99,119,42,E.tinta)+C(99,119,31,'#5A3C86')+C(99,119,20,'#1A0A2C')+P('M78 108c4-10 12-15 22-15-2 9-10 16-22 15z','#ffffffaa')+C(110,131,5,'#ffffff55')+dt('M134 34h38c4 0 6 2 6 6v20h-50V40c0-4 2-6 6-6z','#DDF3FA','#9CCADB',-5,-5)+dt('M30 50h22v12H30z',E.vermello,E.vermelloS,-3,-3)+L('M140 42l10 12M152 42l10 12','#fff',3.500),
pinta:()=>chan+`<g transform="rotate(-14 84 90)">${dt('M78 34h11v80H78z',E.madeira,E.madeiraS,-4,0)}${dt('M75 30h17v14H75z',E.ouro,E.ouroS,-4,0)}${dt('M76 31c-4-14 2-20 8-30 6 10 11 17 7 30z',E.laranxa,E.laranxaS,-4,0)}</g><g transform="rotate(5 104 90)">${dt('M96 26h12v90H96z',E.verde,E.verdeS,-4,0)}${dt('M92 20h20v14H92z',E.crema,E.cremaS,-5,0)}${dt('M92 22c-3-10-2-16 0-22h20c2 6 3 12 0 22z',E.tinta,'#170724',-5,0)}</g><g transform="rotate(20 126 90)">${dt('M122 38h9v80h-9z',E.rosa,E.rosaS,-3,0)}${dt('M119 34h15v12h-15z',E.ouro,E.ouroS,-4,0)}${dt('M120 35c-3-14 3-18 7-26 5 9 9 14 6 26z',E.verde,E.verdeS,-4,0)}</g>`
 +dt('M46 96h104l-8 78c-1 7-5 10-12 10H66c-7 0-11-3-12-10z','#DDF3FA','#9CCADB',-12,0)+P('M49 124h98l-5 50c-1 7-5 10-12 10H66c-7 0-11-3-12-10z','#8A63C9cc')+P('M49 124c18-7 32 5 50 0s32-5 48 0v7c-18 5-32-5-49 0s-32 5-49 0z','#A988DEdd')+L('M62 106l6 60','#ffffff99',6),
relevo:()=>L('M66 60L36 184M134 60l30 124M100 40v-24',E.madeiraS,10)+L('M63 60L33 184',E.madeira,5)+dt('M26 30h148v112H26z',E.papel,E.cremaS,-6,-5)+C(98,82,34,E.pelS)+dt('M66 84c-2-26 12-40 34-40s34 14 32 40c-2 22-14 36-32 36s-32-14-34-36z',E.pel,E.pelS,-8,-3)+C(88,80,4,E.tinta)+C(112,80,4,E.tinta)+L('M88 100q12 9 24-2',E.vermello,5)
 +L('M62 62c8-26 66-30 76 0',E.laranxa,13)+L('M70 58l-8-20 20 8 16-22 18 21 18-10-6 22',E.ouro,8)+L('M100 92c-14-8-26 0-34-8M100 92c14-8 26 0 34-8',E.tinta,8)+L('M152 54l12-10M156 66h14M40 118l10-12',E.verde,7)+dt('M20 140h160v13H20z',E.madeira,E.madeiraS,-3,-4)+L('M44 153v14',E.laranxa,6)+L('M58 153v8',E.verde,6),
cadaver:()=>chan+dt('M66 124h68v28l12 30h-34l-10-28h-4l-10 28H54l12-30z',E.ouro,E.ouroS,-7,0)+L('M56 180h28M116 180h28',E.laranxa,9)+L('M74 138h52',E.ouroS,5)
 +dt('M58 66h84l8 60H50z',E.papel,E.cremaS,-8,0)+P('M55 82h90l1 10H54zM53 102h94l1 10H52z','#2F68BF')+dt('M80 66h40l-20 26z',E.vermello,E.vermelloS,-4,-4)+L('M56 74c-20 6-30 20-30 38M144 74c20 0 30-14 32-32',E.papel,14)+C(26,116,9,E.pel)+C(177,38,9,E.pel)
 +dt('M66 18h68c5 0 8 3 8 8v34c0 5-3 8-8 8H66c-5 0-8-3-8-8V26c0-5 3-8 8-8z',E.verde,E.verdeS,-7,-5)+P('M70 32h22v14H70zM108 32h22v14h-22z',E.papel)+P('M80 34h9v10h-9zM118 34h9v10h-9z',E.tinta)+L('M78 57h44',E.tinta,5)+L('M100 18V6',E.verdeS,5)+C(100,5,5,E.laranxa)};
const obx=(k,c='')=>`<svg class="obx ${c}" viewBox="0 0 200 200" aria-hidden="true">${OBX[k]?OBX[k]():''}</svg>`;
/* A veciña: rulos, lentes de gato, bata de flores e os brazos cruzados no peitoril */
const rulo=(x,y,r,c,s)=>`<g transform="translate(${x} ${y}) rotate(${r})">${dt('M-27-15h54c5 0 8 6 8 15s-3 15-8 15h-54c-5 0-8-6-8-15s3-15 8-15z',c,s,-3,-8)}${L('M-14-13v26M0-14v28M14-13v26',s,3)}</g>`;
const flor=(x,y,c,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${[0,72,144,216,288].map(a=>`<path d="M0-3c-8-6-8-15 0-17 8 2 8 11 0 17z" transform="rotate(${a})" fill="${c}"/>`).join('')}<circle r="4" fill="${E.ouro}"/></g>`;
const VECINA=()=>`<svg class="vec" viewBox="0 0 400 400" aria-hidden="true">
 <g class="vb">${dt('M60 400c-8-70 20-112 84-126l56-12 56 12c64 14 92 56 84 126z',E.verde,E.verdeS,-16,-4,flor(112,330,E.rosa,1.100)+flor(158,382,E.papel)+flor(262,330,E.papel,1.100)+flor(306,372,E.rosa)+flor(90,384,E.papel,.9)+flor(212,344,E.rosa,.9))}
 ${dt('M166 236h68l4 46-38 46-38-46z',E.pelS,'#BF7350',-6,8)}${P('M160 270l40 52 40-52 18 8-58 90-58-90z',E.papel)}${P('M200 368l0-46 40-52 18 8z',E.cremaS)}</g>
 <g class="vh">
 ${dt('M98 168C86 82 134 40 200 40s114 42 102 128c-4 26-20 40-40 40H138c-20 0-36-14-40-40z','#7B3B6E','#54234D',-8,-6)}
 ${dt('M118 176c-18-6-34 4-31 20 3 15 17 22 34 18zM282 176c18-6 34 4 31 20-3 15-17 22-34 18z',E.pel,E.pelS,-4,-4)}
 ${dt('M110 150c2-40 34-60 90-60s88 20 90 60c3 66-34 112-90 112s-93-46-90-112z',E.pel,E.pelS,-13,-6)}
 ${P('M106 172C92 84 140 56 200 56s108 28 94 116c-8-6-8-18-10-26-20-6-32-16-38-30-30 18-88 20-112 4-2 14-6 22-18 28-3 8-2 18-10 24z','#7B3B6E')}
 ${rulo(200,54,0,E.rosa,E.rosaS)}${rulo(134,72,-32,E.ouro,E.ouroS)}${rulo(266,72,32,E.ouro,E.ouroS)}${rulo(98,122,-72,E.rosa,E.rosaS)}${rulo(302,122,72,E.rosa,E.rosaS)}${rulo(200,86,0,E.ouro,E.ouroS)}
 <g class="vce">${L('M136 136c10-9 26-10 38-3','#54234D',7)}${L('M226 126c12-10 28-9 38 1','#54234D',7)}</g>
 ${P('M124 160c16-6 44-6 60 2 2 22-8 36-28 36s-32-14-32-38z','#fff')}${P('M276 160c-16-6-44-6-60 2-2 22 8 36 28 36s32-14 32-38z','#fff')}
 <g class="vo">${C(162,176,11,E.tinta)}${C(250,176,11,E.tinta)}${C(158,172,3.500,'#fff')}${C(246,172,3.500,'#fff')}</g>
 ${P('M122 160c18-8 46-7 63 3l-1 9c-18-7-42-8-61-2zM278 160c-18-8-46-7-63 3l1 9c18-7 42-8 61-2z','#C98B9E')}
 ${L('M122 158c20-8 46-7 63 4 2 24-8 40-29 40-22 0-34-16-34-44zM278 158c-20-8-46-7-63 4-2 24 8 40 29 40 22 0 34-16 34-44zM185 166q15-9 30 0',E.vermello,8)}${P('M120 164l-20-20c14-2 28 2 38 8zM280 164l20-20c-14-2-28 2-38 8z',E.vermello)}
 ${L('M196 184c-4 12-12 20-8 27 5 6 14 6 20 2',E.pelS,6)}
 ${P('M128 214c4-9 20-11 26-2 3 9-6 15-14 14s-14-5-12-12zM248 214c4-9 20-11 26-2 3 9-6 15-14 14s-14-5-12-12z','#EE8F7A')}
 <g class="vm">${P('M172 226c10-8 19-7 28-2 9-5 18-6 28 2-5 13-15 19-28 19s-23-6-28-19z',E.vermello)}${P('M178 228c14 3 30 3 44 0-5 5-12 7-22 7s-17-2-22-7z','#fff')}</g>
 ${C(94,218,8,E.ouro)}${C(306,218,8,E.ouro)}${C(236,212,2.600,'#7B3B6E')}</g>
 <g class="va">${dt('M40 400c0-34 22-52 58-54l104 8c16 2 22 12 20 26l-4 20z',E.verde,E.verdeS,-6,-9,flor(92,384,E.papel,.9)+flor(150,388,E.rosa,.8))}${dt('M360 400c0-34-22-52-58-54l-104 8c-16 2-22 12-20 26l4 20z',E.verde,E.verdeS,-6,-9,flor(312,384,E.rosa,.9)+flor(252,388,E.papel,.8))}</g></svg>`;
/* Papeis pintados: tres tons cada un. Devolve un fondo CSS */
const TOM={'':['#3A1A56','#4C2670','#2B1140'],quen:['#D9451F','#F26A3A','#B8330F'],parella:['#C42B60','#E4578A','#9C1A47'],dilema:['#0B6E75','#17939A','#07525A'],escala:['#4A2C8F','#6A48BA','#341B6E'],cantos:['#1F4FA3','#3B70CC','#143A80'],trola:['#8C1C3F','#B5375D','#69102C'],autor:['#226485','#3B88AD','#154A66'],titular:['#B8620B','#DB8527','#8F4804'],cara:['#B92462','#DD5290','#8F1448'],pinta:['#0F7A4F','#2A9F70','#085B39'],relevo:['#A8330F','#D05A32','#7F2206'],cadaver:['#3A2A78','#5B45A6','#281A5A']};
const PAT={
arcos:(a,b,c)=>[120,120,`<path d="M0 120V60a60 60 0 0 1 120 0v60" fill="${b}"/><path d="M13 120V60a47 47 0 0 1 94 0v60" fill="${a}"/><path d="M25 120V60a35 35 0 0 1 70 0v60" fill="${c}"/><path d="M37 120V60a23 23 0 0 1 46 0v60" fill="${b}"/><path d="M49 120V60a11 11 0 0 1 22 0v60" fill="${a}"/>`],
gotas:(a,b,c)=>[120,160,[[60,0],[60,160],[0,80],[120,80]].map(([x,y])=>`<g transform="translate(${x} ${y})"><path d="M0-72C34-34 48-8 48 14a48 48 0 0 1-96 0C-48-8-34-34 0-72z" fill="${b}"/><path d="M0-50c24 28 34 46 34 62a34 34 0 0 1-68 0c0-16 10-34 34-62z" fill="${c}"/><path d="M0-22c14 16 20 26 20 36a20 20 0 0 1-40 0c0-10 6-20 20-36z" fill="${a}"/></g>`).join('')],
flores:(a,b,c)=>[150,150,[[38,38,1],[113,113,1],[113,38,.5],[38,113,.5]].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})">${[0,60,120,180,240,300].map(r=>`<path d="M0-8C-20-20-20-44 0-48 20-44 20-20 0-8z" transform="rotate(${r})" fill="${b}"/><path d="M0-14C-9-22-9-36 0-39 9-36 9-22 0-14z" transform="rotate(${r})" fill="${c}"/>`).join('')}<circle r="13" fill="${c}"/><circle r="8" fill="${b}"/></g>`).join('')],
aneis:(a,b,c)=>[130,130,[[65,65],[0,0],[130,0],[0,130],[130,130]].map(([x,y],i)=>`<g transform="translate(${x} ${y})"><path d="M-46-30a16 16 0 0 1 16-16h60a16 16 0 0 1 16 16v60a16 16 0 0 1-16 16h-60a16 16 0 0 1-16-16z" fill="${i?b:c}"/><circle r="33" fill="${i?c:b}"/><circle r="20" fill="${a}"/><circle r="9" fill="${i?b:c}"/></g>`).join('')],
ondas:(a,b,c)=>[160,96,[0,32,64].map((y,i)=>`<path d="M0 ${y+8}c40-26 40 26 80 0s40 26 80 0v13c-40 26-40-26-80 0s-40-26-80 0z" fill="${[b,c,b][i]}"/>`).join('')]};
const PAP={'':'arcos',quen:'aneis',parella:'flores',dilema:'ondas',escala:'gotas',cantos:'arcos',trola:'flores',autor:'aneis',titular:'ondas',cara:'gotas',pinta:'flores',relevo:'aneis',cadaver:'gotas'};
const papel=k=>{const t=TOM[k]||TOM[''],[w,h,s]=PAT[PAP[k]||'arcos'](...t);return{cor:t[0],luz:t[1],sombra:t[2],url:`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${t[0]}"/><g opacity=".62">${s}</g></svg>`)}")`,r:w/h}};
