/* Modo proba: xogadores de mentira que contestan, poñen caras e garabatean */
const BOTN=['Maruxa','Fuco','Sabela','Breixo'];
const BOTT=[['Un queixo con nome propio','Bailar cos ollos pechados','A culpa foi do can','Tres kilos de patacas','Non me lembro, pero estaba bo'],['Un queso con nombre propio','Bailar con los ojos cerrados','La culpa fue del perro','Tres kilos de patatas','No me acuerdo, pero estaba bueno'],['Un formatge amb nom propi','Ballar amb els ulls tancats','La culpa va ser del gos','Tres quilos de patates','No me\'n recordo, però era bo'],['Izen propioko gazta bat','Begiak itxita dantzatzea','Txakurraren errua izan zen','Hiru kilo patata','Ez naiz gogoratzen, baina ona zegoen']];
const cor=()=>CORES[7+Math.random()*11|0];
const suave=(x,q,pecha)=>{x.beginPath();x.moveTo(...q[0]);for(let i=1;i<q.length-1;i++)x.quadraticCurveTo(q[i][0],q[i][1],(q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2);x.lineTo(...q[q.length-1])};
function garabato(x,pts,c,w){x.strokeStyle=c;x.lineWidth=w;x.lineCap=x.lineJoin='round';const q=pts.map(p=>[p[0]+Math.random()*4-2,p[1]+Math.random()*4-2]);if(pts.length>9)suave(x,q);else{x.beginPath();q.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p))}x.stroke()}
const arco=(cx,cy,rx,ry,a=0,b=6.500,n=22)=>[...Array(n)].map((_,i)=>{const t=a+(b-a)*i/(n-1);return[cx+Math.cos(t)*rx,cy+Math.sin(t)*ry]});
function relleno(x,p,c){x.fillStyle=c;if(p.length>9){suave(x,p);x.fill();return}x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.fill()}
/* Retratos: mesmas regras ca a veciña (dous tons por peza, luz arriba á esquerda, sen contorno negro). Catro persoas, seis xestos */
const XENTE=[
 // Maruxa: melena curta con fita, aros grandes
 {fo:'#BFE3F5',fo2:'#9CCADB',pe:E.pel,ps:E.pelS,ro:E.laranxa,rs:E.laranxaS,ce:'#7A2A1E',me:'#EE8F7A',
  tras:()=>dt('M112 372c-30-60-34-150-14-206 20-56 78-88 142-88s122 32 142 88c20 56 16 146-14 206-30 14-62 10-78-6H190c-16 16-48 20-78 6z','#A33B2A','#742317',-12,-6),
  diante:()=>P('M118 236c-6-84 44-130 122-130s128 46 122 130c-12-10-18-26-20-44-44-2-96-18-126-50-14 34-46 60-80 66-4 10-8 20-18 28z','#A33B2A')+dt('M116 160c30-52 74-74 124-74s94 22 124 74l-20 14c-26-40-60-58-104-58s-78 18-104 58z',E.verde,E.verdeS,-4,-5),
  extra:()=>[-1,1].map(s=>`<circle cx="${240+s*132}" cy="312" r="19" fill="none" stroke="${E.ouro}" stroke-width="8"/>`).join(''),
  roupa:()=>[[150,440],[210,462],[272,440],[332,462],[120,474],[366,440]].map(p=>C(p[0],p[1],11,E.papel)).join('')},
 // Fuco: barba, pucha
 {fo:E.ouro,fo2:E.ouroS,pe:'#C98A55',ps:'#A2683A',ro:'#2F68BF',rs:'#1F4A92',ce:'#2C1A14',me:'#B9653F',barba:1,
  tras:()=>dt('M124 262c-10-70 6-130 116-130s126 60 116 130z','#3A231B','#24130E',-6,-4),
  diante:()=>dt('M112 184c-6-70 48-112 128-112s134 42 128 112c-40-16-84-22-128-22s-88 6-128 22z',E.vermello,E.vermelloS,-12,-7)+[176,240,304].map((x,i)=>L(`M${x} ${i==1?84:98}V${i==1?152:160}`,E.vermelloS,5)).join('')+dt('M102 176c40-20 88-28 138-28s98 8 138 28c6 14 4 26-4 34-40-16-86-24-134-24s-94 8-134 24c-8-8-10-20-4-34z','#E2475A',E.vermelloS,-4,-7)+dt('M212 66c0-16 12-26 28-26s28 10 28 26-12 24-28 24-28-8-28-24z',E.papel,E.cremaS,-6,-5),
  extra:()=>'',roupa:()=>[0,1,2].map(i=>P(`M60 ${424+i*26}h360v11H60z`,'#DDE9FB')).join('')},
 // Sabela: rizos e lentes redondas
 {fo:E.rosa,fo2:E.rosaS,pe:'#F6CFA6',ps:'#DDA474',ro:E.verde,rs:E.verdeS,ce:'#B4561B',me:'#F08E6B',lentes:1,
  tras:()=>[[118,196,58],[106,268,56],[130,334,50],[362,196,58],[374,268,56],[350,334,50],[160,136,58],[240,112,66],[320,136,58]].map(([x,y,r])=>C(x+5,y+6,r,'#B8501A')).join('')+[[118,196,55],[106,268,53],[130,334,47],[362,196,55],[374,268,53],[350,334,47],[160,136,55],[240,112,63],[320,136,55]].map(([x,y,r])=>C(x-2,y-2,r,'#EE7A2C')).join(''),
  diante:()=>[[160,164,34],[200,142,34],[244,136,34],[288,146,33],[324,170,30]].map(([x,y,r])=>C(x+3,y+5,r,'#CF6120')+C(x,y,r-2,'#EE7A2C')+`<path d="M${x-14} ${y-6}a15 15 0 0 1 22-8" fill="none" stroke="#FBA662" stroke-width="6" stroke-linecap="round"/>`).join(''),
  extra:()=>[[176,270],[190,280],[164,282],[304,270],[290,280],[316,282]].map(p=>C(p[0],p[1],3.4,'#C97B4A')).join(''),roupa:()=>L('M170 398c20 34 120 34 140 0',E.ouro,9)+C(240,430,13,E.ouro)},
 // Breixo: cabelo alto e bigote
 {fo:E.verde,fo2:E.verdeS,pe:'#8A5533',ps:'#673A1F',ro:E.lila,rs:E.lilaS,ce:'#1D1216',me:'#A8482F',bigote:1,
  tras:()=>'',
  diante:()=>dt('M120 226c-16-40-14-84 8-112 6-34 44-58 78-52 30-20 78-14 98 12 34 2 60 32 56 64 14 28 12 62 0 88-10-6-14-20-16-38-22-14-40-20-52-40-30 14-80 16-112 2-10 18-24 28-42 36-2 18-6 32-18 40z','#33222B','#1D1216',-9,-8)+L('M170 108c14-14 34-20 54-18M258 92c18-4 36 2 48 14','#5A4150',7),
  extra:()=>'',roupa:()=>P('M196 396l44 52 44-52 24 10-68 74-68-74z',E.papel)+dt('M226 446h28l10 34h-48z',E.vermello,E.vermelloS,-4,0)}];
const XESTO=6;
function botCara(sem,xe){const x=XENTE[sem%4],g=(typeof xe==='number'&&xe<XESTO)?xe:0,T=E.tinta;
  // ollos: 0 sorriso · 1 gargallada · 2 susto · 3 picardía · 4 lingua fóra · 5 noxo
  const ol=[-1,1].map(s=>{const X=240+s*52,Y=232;
    if(g===1||(g===4&&s<0))return L(`M${X-22} ${Y+6}q22-26 44 0`,T,9);
    const r=g===2?29:25,dx=g===3?9:g===5?-7:3,dy=g===5?5:0,pr=g===2?9:13;
    return C(X,Y,r,'#fff')+C(X+dx,Y+dy,pr,T)+C(X+dx-4,Y+dy-5,4.5,'#fff')+(g===3||g===5?`<path d="M${X-r-2} ${Y-4}a${r+2} ${r+2} 0 0 1 ${2*r+4} 0z" fill="${x.ps}"/>`:'')}).join('');
  const ce=[-1,1].map(s=>{const X=240+s*54,up=g===2?-20:g===1?-8:0,inc=g===5?14*s*-1:g===3&&s>0?-14:0,y=190+up;return L(`M${X-24} ${y+(s<0?4:-0)-inc*.5}q24-16 48 ${s<0?-2:4+inc*.0}`,x.ce,11,`transform="rotate(${g===5?s*-16:g===3&&s>0?-10:0} ${X} ${y})"`)}).join('');
  const by=316,bo=[`<path d="M196 ${by-8}q44 44 88 0" fill="none" stroke="#8E1F2D" stroke-width="10" stroke-linecap="round"/>`,
    P(`M184 ${by-14}h112c2 40-22 62-56 62s-58-22-56-62z`,'#6E1424')+P(`M192 ${by-14}h96v13q-48 8-96 0z`,'#fff')+P(`M206 ${by+34}q34-24 68 0-14 14-34 14t-34-14z`,'#F0707E'),
    P(`M240 ${by-18}c17 0 25 14 25 31s-9 31-25 31-25-14-25-31 8-31 25-31z`,'#6E1424')+P(`M222 ${by+32}q18-13 36 0-7 12-18 12t-18-12z`,'#F0707E'),
    `<path d="M204 ${by+4}q34 14 74-16" fill="none" stroke="#8E1F2D" stroke-width="10" stroke-linecap="round"/><path d="M282 ${by-22}q8 8 4 18" fill="none" stroke="${x.ps}" stroke-width="7" stroke-linecap="round"/>`,
    P(`M190 ${by-10}h100c0 30-20 44-50 44s-50-14-50-44z`,'#6E1424')+P(`M198 ${by-10}h84v10q-42 6-84 0z`,'#fff')+dt(`M222 ${by+12}h40v34c0 14-8 22-20 22s-20-8-20-22z`,'#F5808C','#D9576A',-5,-3)+L(`M242 ${by+18}v26`,'#D9576A',4),
    `<path d="M192 ${by+10}q12-18 24 0t24 0 24 0 24 0" fill="none" stroke="#8E1F2D" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`][g];
  const cab='M130 236c0-88 46-122 110-122s110 34 110 122c0 86-44 146-110 146S130 322 130 236z';
  const s=`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="480" viewBox="0 0 480 480"><path d="M0 0h480v480H0z" fill="${x.fo}"/><circle cx="240" cy="250" r="206" fill="${x.fo2}" opacity=".55"/>${x.tras()}
   ${dt('M48 490c0-66 40-98 124-108h136c84 10 124 42 124 108z',x.ro,x.rs,-12,-5,x.roupa())}${dt('M196 340h88v58c-10 26-78 26-88 0z',x.ps,x.ps,0,0)}
   ${dt('M134 228c-22-8-38 6-34 30 4 22 24 34 42 28zM346 228c22-8 38 6 34 30-4 22-24 34-42 28z',x.pe,x.ps,-4,-4)}${dt(cab,x.pe,x.ps,-13,-6,x.barba?P('M122 262c18 20 34 28 56 26 20-14 104-14 124 0 22 2 38-6 56-26l10 130H112z','#3A231B')+P('M322 280c16-4 26-10 36-18l4 130H250c44-14 66-54 72-112z','#24130E'):'')}
   ${C(168,284,17,x.me+'88')}${C(312,284,17,x.me+'88')}${x.extra()}${ol}${x.diante()}${ce}
   ${x.lentes?`<circle cx="188" cy="232" r="36" fill="none" stroke="#7B3B6E" stroke-width="9"/><circle cx="292" cy="232" r="36" fill="none" stroke="#7B3B6E" stroke-width="9"/>${L('M225 226q15-9 30 0M152 226l-20-8M328 226l20-8','#7B3B6E',8)}`:''}
   ${P('M236 236c-6 16-18 28-14 40 6 12 30 12 36 2 4-12-8-18-10-42z',x.ps)}${C(233,268,6,x.pe)}
   ${x.barba?P(`M184 ${by-26}q56-22 112 0 8 56-56 70-64-14-56-70z`,x.ps)+P(`M176 ${by-14}q32-32 64-14 32-18 64 14-34 2-64-4-30 6-64 4z`,'#3A231B'):''}${bo}${x.bigote?P(`M176 ${by-12}c14-24 44-28 64-12 20-16 50-12 64 12-22 6-46 4-64-6-18 10-42 12-64 6z`,'#1D1216'):''}</svg>`;
  return'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)}
async function botPinta(img,W,H,part){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.fillStyle='#fffdf8';x.fillRect(0,0,W,H);
  if(part==null){const i=await loadImg(img);x.drawImage(i,0,0,W,H);const k=W/480;x.scale(k,k);const r=Math.random()*4|0;
    if(r===0){const p=[[120,110],[110,20],[180,75],[240,5],[300,75],[370,20],[360,110]];relleno(x,p,'#f7c331');garabato(x,[...p,p[0]],'#1b1326',8)}
    if(r===1){garabato(x,[[240,290],[190,300],[140,270],[130,240]],'#1b1326',14);garabato(x,[[240,290],[290,300],[340,270],[350,240]],'#1b1326',14)}
    if(r===2){for(const s of[-1,1])garabato(x,arco(240+s*50,230,42,38),'#1b1326',14);garabato(x,[[226,225],[254,225]],'#1b1326',12)}
    if(r===3){const p=[[90,110],[390,110],[330,85],[310,0],[170,0],[150,85]];relleno(x,p,'#1b1326');garabato(x,[[165,75],[315,75]],'#e23b2e',18)}
    for(let i=0;i<3;i++)garabato(x,arco(40+Math.random()*60+(i%2)*330,60+Math.random()*340,12,12),cor(),9)}
  else{const q=cor(),k=W/480;x.scale(k,k);const h=320;
    if(part===0){relleno(x,arco(240,150,95,110),cor());garabato(x,arco(240,150,95,110),'#1b1326',9);for(const s of[-1,1]){garabato(x,arco(240+s*36,130,15,15),'#1b1326',7);garabato(x,[[240+s*60,60],[240+s*110,10]],'#1b1326',9)}garabato(x,arco(240,185,45,22,.2,2.900),'#a81e4d',10);garabato(x,[[205,255],[200,h+6]],'#1b1326',9);garabato(x,[[275,255],[280,h+6]],'#1b1326',9)}
    if(part===1){const p=[[200,0],[120,60],[150,310],[330,310],[360,60],[280,0]];relleno(x,p,q);garabato(x,p,'#1b1326',9);garabato(x,[[125,70],[40,160],[70,250]],'#1b1326',10);garabato(x,[[355,70],[440,130],[430,30]],'#1b1326',10);for(let i=0;i<4;i++)garabato(x,arco(240,70+i*62,9,9),'#1b1326',7)}
    if(part===2){for(const s of[-1,1]){garabato(x,[[240+s*70,0],[240+s*80,130],[240+s*62,265]],q,34);garabato(x,[[240+s*62,275],[240+s*130,290]],'#1b1326',30)}}}
  return jpg(c,9e4)}
class Bot{constructor(bus,i){this.id='bot'+i;this.i=i;this.im={};this.b=bus.phone(this.id,m=>this.msg(m));setTimeout(()=>this.b.send({t:'hi',id:this.id,n:BOTN[i],face:botCara(i)}),500+i*650)}
  msg(m){if(m.t==='img')this.im[m.key]=m.img;if(m.t!=='st'||!m.ask||m.scr.k===this.k)return;const c=m.scr;this.k=c.k;if(c.only&&!c.only.includes(this.id))return;
    const R=n=>Math.random()*n|0,on=m.pl.filter(p=>p.on),slow=['paint','text','photo','gal'].includes(c.kind);
    if(c.kind==='photo'||c.live){let n=0;const iv=setInterval(async()=>{if(this.k!==c.k||n++>4)return clearInterval(iv);const s=c.live?(this.w=this.w||{})[c.k]||(this.im[c.k]&&(this.w[c.k]=await botPinta(this.im[c.k],480,480))):botCara(this.i,1+Math.random()*5|0);if(s)this.b.send({t:'live',id:this.id,k:c.k,img:s})},1600+this.i*200)}
    setTimeout(async()=>{let v;const mine=c.mine?.[this.id]||[];
      if(c.kind==='pick')v=on[R(on.length)].id;if(c.kind==='pair')v=mix(on).slice(0,2).map(p=>p.id);
      if(c.kind==='opts'){const o=c.opts.map((_,i)=>i).filter(i=>!mine.includes(i));v=o[R(o.length)]}
      if(c.kind==='scale')v=R(11);if(c.kind==='count')v={y:R(2),n:R(on.length+1)};if(c.kind==='text')v=BOTT[LG][(this.i+c.k)%5];
      if(c.kind==='gal')v=await botPinta(null,720,480,this.i%3);if(c.kind==='text'&&c.f==='telepa')v=['Toalla','Toallas','Sombrilla','A toalla'][this.i];if(c.kind==='photo')v=botCara(this.i,1+Math.random()*5|0);
      if(c.kind==='paint')v=c.strip?await botPinta(null,720,480,c.part):this.w?.[c.k]||await botPinta(this.im[c.k],480,480);
      this.b.send({t:'a',id:this.id,k:c.k,v,j:!!c.joker&&Math.random()<.15})},(slow?7000:2200)+Math.random()*(slow?5000:4000))}}
