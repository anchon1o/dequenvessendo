/* Ferramenta de pintar. Tres capas: base (foto ou debuxo anterior), tinta (o que pintas) e trazo vivo.
   - trazo suavizado que se redebuxa enteiro, sen saltos nin bólas na transparencia
   - dous dedos: zoom e desprazamento (nunca pintan)
   - manter o dedo quieto ao final do trazo: a liña endereitase
   - con lapis (iPad) a palma da man non pinta */
const CORES=['#1b1326','#6b6478','#ffffff','#7a4a2a','#c68642','#f1c27d','#ffdbc4','#e23b2e','#f2762e','#f7c331',
             '#7fc241','#1f8a4c','#19b5b0','#2f7de1','#23408f','#6a3fb5','#c44fc0','#f58fb8','#a81e4d','#bfe3f5'];
// pegatinas: tócase para poñelas, arrástrase para darlles tamaño e xiro
const SELO={
lentes:()=>L('M40 78q10-14 30-14M160 78q-10-14-30-14',E.tinta,7)+dt('M20 74h66c4 26-6 48-32 48S16 102 20 74z',E.tinta,'#170724',-4,-4)+dt('M114 74h66c4 28-8 48-34 48s-36-20-32-48z',E.tinta,'#170724',-4,-4)+L('M84 82q16-10 32 0',E.tinta,8)+P('M32 82h20l-14 26c-5-7-7-16-6-26zM126 82h20l-14 26c-5-7-7-16-6-26z','#ffffff55'),
bigote:()=>dt('M100 88c-14-14-36-12-50 2-12 12-26 14-40 8 6 26 32 40 58 34 14-3 26-11 32-20 6 9 18 17 32 20 26 6 52-8 58-34-14 6-28 4-40-8-14-14-36-16-50-2z',E.madeiraP,'#2E140C',-6,-8),
coroa:()=>dt('M20 60l38 34 42-58 42 58 38-34-16 92H36z',E.ouro,E.ouroS,-10,-6)+P('M36 138h128l-3 16H39z',E.vermello)+C(20,56,9,E.vermello)+C(100,32,10,E.verde)+C(180,56,9,E.vermello)+C(68,122,7,E.verde)+C(100,118,8,E.rosa)+C(132,122,7,E.verde),
nariz:()=>dt('M100 40c40 0 62 28 62 62s-26 60-62 60-62-26-62-60 22-62 62-62z',E.vermello,E.vermelloS,-12,-12)+L('M66 80c5-11 14-18 26-20','#ffffffbb',10),
beizos:()=>dt('M14 98c26-34 58-46 86-24 28-22 60-10 86 24-18 40-50 60-86 60s-68-20-86-60z',E.vermello,E.vermelloS,-5,-12)+P('M34 98c44 10 88 10 132 0-16 20-36 28-66 28s-50-8-66-28z','#fff')+L('M52 76c8-8 18-11 28-9','#ffffff88',7),
ollo:()=>dt('M8 100c30-46 62-62 92-62s62 16 92 62c-30 46-62 62-92 62S38 146 8 100z','#ffffff','#D9D2E6',-4,-8)+C(100,98,42,E.verdeS)+C(98,95,38,E.verde)+C(98,95,20,E.tinta)+C(86,82,9,'#fff')+L('M22 62L10 46M54 38L46 18M100 28V8M146 38l8-20M178 62l12-16',E.tinta,9),
cornos:()=>dt('M60 164C20 140 8 80 34 24c6 40 24 66 60 84z',E.vermello,E.vermelloS,-10,-4)+dt('M140 164c40-24 52-84 26-140-6 40-24 66-60 84z',E.vermello,E.vermelloS,-10,-4),
orellas:()=>dt('M52 184C20 130 20 50 48 14c28 20 44 90 38 162z',E.papel,E.cremaS,-10,0)+P('M56 164c-20-44-20-94-6-122 16 22 24 74 20 116z',E.rosa)+dt('M148 184c32-54 32-134 4-170-28 20-44 90-38 162z',E.papel,E.cremaS,-10,0)+P('M144 164c20-44 20-94 6-122-16 22-24 74-20 116z',E.rosa),
gorro:()=>dt('M30 144C34 70 70 22 126 20c34 0 54 26 50 58-16-14-32-12-38 2 14 18 26 40 32 64z',E.vermello,E.vermelloS,-12,-6)+dt('M24 134h152c12 0 18 9 18 20s-6 20-18 20H24c-12 0-18-9-18-20s6-20 18-20z',E.papel,E.cremaS,-3,-8)+C(178,88,18,E.cremaS)+C(175,85,16,E.papel),
lazo:()=>dt('M100 100C70 60 30 46 14 58c-10 30-8 62 4 88 22 8 56-10 82-46z',E.rosa,E.rosaS,-7,-8)+dt('M100 100c30-40 70-54 86-42 10 30 8 62-4 88-22 8-56-10-82-46z',E.rosa,E.rosaS,-7,-8)+dt('M84 78h32c7 0 10 5 10 22s-3 24-10 24H84c-7 0-10-7-10-24s3-22 10-22z','#FFB3D0',E.rosaS,-4,-5),
corazon:()=>dt('M100 178C30 130 10 96 18 62c8-34 56-42 82-6 26-36 74-28 82 6 8 34-12 68-82 116z',E.vermello,E.vermelloS,-12,-10)+L('M40 74c2-12 10-20 22-21','#ffffffaa',10),
bagoa:()=>dt('M100 14c40 54 60 84 60 114a60 58 0 0 1-120 0c0-30 20-60 60-114z','#5CC1F0','#2F8CC4',-12,-6)+L('M66 130c0 16 8 28 22 34','#ffffffcc',9),
raio:()=>dt('M112 8L36 112h50l-22 80 100-118h-56z',E.ouro,E.ouroS,-8,-6),
bocadillo:()=>dt('M24 26h152c10 0 16 6 16 16v78c0 10-6 16-16 16H94l-42 44 6-44H24c-10 0-16-6-16-16V42c0-10 6-16 16-16z','#ffffff','#D9D2E6',-5,-6)};
const seloUrl={},seloSvg=k=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="400" height="400">${SELO[k]()}</svg>`;
const seloImg=k=>seloUrl[k]||(seloUrl[k]=Object.assign(new Image,{src:'data:image/svg+xml,'+encodeURIComponent(seloSvg(k))}));
const ICO={
pen:'<path d="M7 41l4-13L31 8a4.500 4.500 0 0 1 6.400 0l2.600 2.600a4.500 4.500 0 0 1 0 6.400L20 37z" fill="#fff"/><path d="M7 41l4-13 9 9z" fill="var(--col)"/>',
mark:'<path d="M17 6h14v19H17z" fill="#fff"/><path d="M14 25h20l-4 10H18z" fill="#cfc6dc"/><path d="M18 35h12l-2 8-8-3z" fill="var(--col)"/>',
fill:'<path d="M22 6l18 18-15 15a4 4 0 0 1-6 0L8 28a4 4 0 0 1 0-6z" fill="#fff"/><path d="M7 25h32L25 39a4 4 0 0 1-6 0z" fill="var(--col)"/><path d="M42 30q5 7 0 11-5-4 0-11z" fill="var(--col)"/>',
rub:'<path d="M18 40L6 28a4 4 0 0 1 0-5.600L22.400 6a4 4 0 0 1 5.600 0L42 20a4 4 0 0 1 0 5.600L27.600 40z" fill="#fff"/><path d="M18 40L6 28a4 4 0 0 1 0-5.600l5-5L33.800 34 27.600 40z" fill="#f58fb8"/>',
spray:'<path d="M15 20h16v22a3 3 0 0 1-3 3H18a3 3 0 0 1-3-3z" fill="var(--col)"/><path d="M15 20c0-5 3-7 5-7h6c2 0 5 2 5 7zM20 7h6v5h-6z" fill="#fff"/><path d="M33 9l9-4M34 13h10M33 17l9 4" stroke="var(--col)" stroke-width="3" stroke-linecap="round"/>',
stamp:'<path d="M24 6l5.500 11.500L42 19l-9 9 2 13-11-6-11 6 2-13-9-9 12.500-1.500z" fill="#F7C331"/><path d="M24 6l5.500 11.500L42 19l-9 9 2 13-11-6z" fill="#DE9A1B"/>',
clear:'<path d="M10 14h28l-3 27a3 3 0 0 1-3 3H16a3 3 0 0 1-3-3z" fill="#fff"/><path d="M8 9h11l2-4h6l2 4h11v5H8z" fill="#F58FB8"/><path d="M19 21l1 16M29 21l-1 16" stroke="#8A63C9" stroke-width="3" stroke-linecap="round"/>',
undo:'<path d="M18 7L5 20l13 13v-8h9a7 7 0 0 1 0 14H14v6h13a13 13 0 0 0 0-27h-9z" fill="#fff"/>',
redo:'<path d="M30 7l13 13-13 13v-8h-9a7 7 0 0 0 0 14h13v6H21a13 13 0 0 1 0-27h9z" fill="#fff"/>'};
const svg=(k)=>`<svg viewBox="0 0 48 48" aria-hidden="true">${ICO[k]}</svg>`;
const memPint={tool:'pen',sz:{pen:14,mark:34,spray:70,rub:40},col:CORES[0],selo:'lentes',propia:'#8A63C9'};
const TOOLS=['pen','mark','spray','fill','stamp','rub'];

class Pintar{
  constructor(root,{w=720,h=720,base=null,paper='#fffdf8',guide=false,onchange=null}={}){
    Object.assign(this,{w,h,paper,onchange,und:[],red:[],z:{s:1,x:0,y:0},strokes:0});
    root.innerHTML=`<div class="pz"><div class="pzin"></div><button class="uz" hidden>${tx('unzoom')}</button>${guide?'<div class="pzg"></div>':''}</div>
      <div class="pt">${TOOLS.map(k=>`<button data-t="${k}" aria-label="${tx(k)}">${svg(k)}</button>`).join('')}<i></i>${['undo','redo','clear'].map(k=>`<button data-a="${k}" aria-label="${tx(k)}">${svg(k)}</button>`).join('')}</div>
      <div class="px"></div>
      <div class="pc">${CORES.map((c,i)=>i===19?`<label class="cp" aria-label="+"><input type="color" value="${memPint.propia}"></label>`:`<button data-c="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div>`;
    this.root=root;this.zone=root.querySelector('.pz');this.in=root.querySelector('.pzin');
    const mk=o=>{const c=document.createElement('canvas');c.width=w;c.height=h;this.in.append(c);return c.getContext('2d',o)};
    this.b=mk();this.k=mk();this.l=mk();
    this.b.fillStyle=paper;this.b.fillRect(0,0,w,h);
    if(base)this.ready=loadImg(base).then(im=>{const r=Math.max(w/im.width,h/im.height);this.b.drawImage(im,(w-im.width*r)/2,(h-im.height*r)/2,im.width*r,im.height*r)}).catch(()=>{});
    root.querySelector('.pt').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
      if(d.t)memPint.tool=d.t;if(d.a==='clear'){if(this.strokes>0||this.und.length){this.mark();this.k.clearRect(0,0,this.w,this.h);this.chg()}}else if(d.a)this.hist(d.a);this.ui()};
    root.querySelector('.uz').onclick=()=>{this.z={s:1,x:0,y:0};this.tf()};
    root.querySelector('.cp input').oninput=e=>{memPint.col=memPint.propia=e.target.value;if(/rub|stamp/.test(memPint.tool))memPint.tool='pen';this.ui()};
    root.querySelector('.pc').onclick=e=>{const c=e.target.dataset.c;if(!c)return;memPint.col=c;if(/rub|stamp/.test(memPint.tool))memPint.tool='pen';this.ui()};
    Object.keys(SELO).forEach(seloImg);
    this.fit=()=>{const W=this.zone.clientWidth,H=this.zone.clientHeight;if(!W||!H)return;const s=Math.min(W/w,H/h);
      Object.assign(this.in.style,{width:w*s+'px',height:h*s+'px',left:(W-w*s)/2+'px',top:(H-h*s)/2+'px'});
      const g=this.zone.querySelector('.pzg');if(g)Object.assign(g.style,{width:w*s+'px',left:(W-w*s)/2+'px',top:(H+h*s)/2-8+'px'})};
    this.ro=new ResizeObserver(this.fit);this.ro.observe(this.zone);this.fit();
    this.bind();this.ui();
  }
  ui(){this.root.style.setProperty('--col',memPint.col);
    this.root.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===memPint.tool));
    const X=this.root.querySelector('.px'),t=memPint.tool;if(X.dataset.k!==t){X.dataset.k=t;
      if(t==='stamp'){X.innerHTML=`<div class="sl">${Object.keys(SELO).map(k=>`<button data-k="${k}" aria-label="${k}">${`<svg viewBox="0 0 200 200">${SELO[k]()}</svg>`}</button>`).join('')}</div>`;X.firstChild.onclick=e=>{const b=e.target.closest('button');if(b){memPint.selo=b.dataset.k;this.ui()}}}
      else if(t==='fill')X.innerHTML='';
      else{X.innerHTML=`<label class="gz"><b></b><input type="range" min="0" max="100" aria-label="${tx('size')}"></label>`;const i=X.querySelector('input'),f=v=>Math.round(3*Math.pow(50,v/100));i.value=Math.log(memPint.sz[t]/3)/Math.log(50)*100;i.oninput=()=>{memPint.sz[t]=f(+i.value);this.dot()}}}
    X.querySelectorAll('[data-k]').forEach(b=>b.classList.toggle('on',b.dataset.k===memPint.selo));this.dot();this.root.querySelector('.cp').classList.toggle('on',memPint.col===memPint.propia);
    this.root.querySelectorAll('[data-c]').forEach(b=>b.classList.toggle('on',b.dataset.c===memPint.col));
    this.root.querySelector('[data-a=undo]').disabled=!this.und.length;this.root.querySelector('[data-a=redo]').disabled=!this.red.length}
  dot(){const b=this.root.querySelector('.gz b');if(!b)return;const w=Math.max(4,Math.min(34,memPint.sz[memPint.tool]*this.in.clientWidth/this.w));b.style.width=b.style.height=w+'px';b.style.background=memPint.tool==='rub'?'#fff':memPint.col}
  copy(){const c=document.createElement('canvas');c.width=this.w;c.height=this.h;c.getContext('2d').drawImage(this.k.canvas,0,0);return c}
  mark(){this.und.push(this.copy());if(this.und.length>14)this.und.shift();this.red=[]}
  put(c){this.k.globalCompositeOperation='source-over';this.k.clearRect(0,0,this.w,this.h);this.k.drawImage(c,0,0)}
  hist(a){const from=a==='undo'?this.und:this.red,to=a==='undo'?this.red:this.und;if(!from.length)return;
    to.push(this.copy());this.put(from.pop());this.strokes+=a==='undo'?-1:1;this.chg()}
  chg(){this.dirty=true;this.ui();this.onchange&&this.onchange()}
  tf(){const z=this.z,W=this.in.clientWidth,H=this.in.clientHeight;z.s=Math.min(6,Math.max(1,z.s));
    z.x=Math.min(0,Math.max(W-W*z.s,z.x));z.y=Math.min(0,Math.max(H-H*z.s,z.y));
    this.root.querySelector('.uz').hidden=z.s<1.05;for(const c of this.in.children)c.style.transform=`translate(${z.x}px,${z.y}px) scale(${z.s})`}
  path(c,p){c.beginPath();c.moveTo(p[0][0],p[0][1]);
    if(p.length<3)c.lineTo(p[p.length-1][0]+.01,p[p.length-1][1]);
    else{for(let i=1;i<p.length-1;i++)c.quadraticCurveTo(p[i][0],p[i][1],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2);
      c.lineTo(p[p.length-1][0],p[p.length-1][1])}
    c.stroke()}
  puff(q){const l=this.l,s=this.st,R=s.sz/2,n=Math.min(70,8+R*.7);l.fillStyle=s.col;l.beginPath();for(let i=0;i<n;i++){const a=Math.random()*6.283,d=R*Math.pow(Math.random(),.62),x=q[0]+Math.cos(a)*d,y=q[1]+Math.sin(a)*d,z=.7+Math.random()*1.5;l.moveTo(x+z,y);l.arc(x,y,z,0,6.283)}l.fill()}
  selo(){const l=this.l,[a,b]=this.st.p,im=seloImg(memPint.selo),d=b?Math.hypot(b[0]-a[0],b[1]-a[1]):0;let W=this.w*.34/this.z.s,g=0;if(d>this.w*.05){W=Math.max(this.w*.08,d*2);g=Math.atan2(b[1]-a[1],b[0]-a[0]);if(b[0]<a[0])g+=Math.PI}
    l.clearRect(0,0,this.w,this.h);l.save();l.translate(a[0],a[1]);l.rotate(g);l.drawImage(im,-W/2,-W/2,W,W);l.restore()}
  live(){if(this.st.tool==='stamp')return this.selo();if(this.st.tool==='spray')return;const l=this.l,rub=this.st.tool==='rub';l.clearRect(0,0,this.w,this.h);
    if(rub){this.put(this.und[this.und.length-1]);const k=this.k;k.globalCompositeOperation='destination-out';k.lineCap=k.lineJoin='round';k.lineWidth=this.st.sz*1.3;this.path(k,this.st.p);k.globalCompositeOperation='source-over';return}
    l.lineCap=l.lineJoin='round';l.strokeStyle=this.st.col;l.lineWidth=this.st.sz;this.path(l,this.st.p)}
  endStroke(keep){const s=this.st;if(!s)return;clearTimeout(s.hold);clearInterval(s.iv);this.st=null;this.l.canvas.style.opacity='';
    if(!keep){this.l.clearRect(0,0,this.w,this.h);this.put(this.und.pop());return}
    if(s.tool!=='rub'){this.k.globalAlpha=s.tool==='mark'?.45:1;this.k.drawImage(this.l.canvas,0,0);this.k.globalAlpha=1;this.l.clearRect(0,0,this.w,this.h)}
    this.strokes++;this.chg()}
  bind(){
    const Z=this.zone,pts=new Map();let g=null,pen=false,raf=0;
    const loc=e=>{const r=this.in.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
    const cv=e=>{const r=this.k.canvas.getBoundingClientRect();return[(e.clientX-r.left)*this.w/r.width,(e.clientY-r.top)*this.h/r.height]};
    Z.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
    Z.oncontextmenu=e=>e.preventDefault();
    const draw=()=>{raf=0;if(this.st)this.live()};
    const arm=s=>{clearTimeout(s.hold);s.hold=setTimeout(()=>{if(this.st!==s||s.p.length<6||s.tool==='rub')return;
      const a=s.p[0],b=s.p[s.p.length-1];if(Math.hypot(b[0]-a[0],b[1]-a[1])<this.w*.12)return;s.p=[a,b];s.line=true;this.live();try{navigator.vibrate&&navigator.vibrate(8)}catch(x){}},480)};
    Z.onpointerdown=e=>{e.preventDefault();
      if(e.pointerType==='pen')pen=true;else if(pen&&e.pointerType==='touch'&&this.st)return;
      pts.set(e.pointerId,loc(e));
      if(pts.size===2){if(this.st)this.endStroke(this.st.p.length>25);const[a,b]=[...pts.values()];
        g={d:Math.hypot(a[0]-b[0],a[1]-b[1])||1,m:[(a[0]+b[0])/2,(a[1]+b[1])/2],...this.z};return}
      if(pts.size>2||g||(pen&&e.pointerType==='touch'))return;
      try{Z.setPointerCapture(e.pointerId)}catch(x){}
      const p=cv(e);
      if(memPint.tool==='fill'){if(p[0]<0||p[1]<0||p[0]>=this.w||p[1]>=this.h)return;this.mark();this.flood(p[0]|0,p[1]|0,memPint.col);this.strokes++;this.chg();return}
      this.mark();
      // co zoom posto, o pincel afina: así pódese facer detalle
      this.st={id:e.pointerId,tool:memPint.tool,col:memPint.col,sz:(memPint.sz[memPint.tool]||20)/Math.sqrt(this.z.s),p:[p],c:p.slice()};
      if(this.st.tool==='spray'){const s=this.st;s.now=p;this.puff(p);s.iv=setInterval(()=>this.puff(s.now),32)}
      if(this.st.tool==='mark')this.l.canvas.style.opacity=.45;
      this.live()};
    Z.onpointermove=e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,loc(e));
      if(g){if(pts.size<2)return;const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2],s=Math.min(6,Math.max(1,g.s*d/g.d));
        this.z={s,x:m[0]-(g.m[0]-g.x)/g.s*s,y:m[1]-(g.m[1]-g.y)/g.s*s};this.tf();return}
      const s=this.st;if(!s||s.id!==e.pointerId)return;
      const ev=e.getCoalescedEvents?e.getCoalescedEvents():[];
      for(const x of ev.length?ev:[e]){const t=cv(x);
        if(s.tool==='stamp'){s.p[1]=t;continue}if(s.tool==='spray'){const o=s.now,n=Math.min(12,Math.ceil(Math.hypot(t[0]-o[0],t[1]-o[1])/(s.sz*.3+1)));for(let i=1;i<=n;i++)this.puff([o[0]+(t[0]-o[0])*i/n,o[1]+(t[1]-o[1])*i/n]);s.now=t;continue}
        if(s.line){s.p[1]=t;continue}
        s.c[0]+=(t[0]-s.c[0])*.5;s.c[1]+=(t[1]-s.c[1])*.5;s.t=t;const q=s.p[s.p.length-1];
        if(Math.hypot(s.c[0]-q[0],s.c[1]-q[1])>1.5){s.p.push(s.c.slice());arm(s)}}
      if(!raf)raf=requestAnimationFrame(draw)};
    const up=e=>{pts.delete(e.pointerId);if(!pts.size)g=null;const s=this.st;if(!s||s.id!==e.pointerId)return;
      if(s.t&&!s.line)s.p.push(s.t);this.live();this.endStroke(true)};
    Z.onpointerup=Z.onpointercancel=up;
    Z.onwheel=e=>{e.preventDefault();const[x,y]=loc(e),z=this.z,s=Math.min(6,Math.max(1,z.s*(e.deltaY<0?1.15:1/1.15)));this.z={s,x:x-(x-z.x)/z.s*s,y:y-(y-z.y)/z.s*s};this.tf()};
  }
  // enche ata o contorno e mete 2 px por debaixo del, para que non queden ocos brancos
  flood(x,y,hex){const W=this.w,H=this.h,N=W*H,im=this.k.getImageData(0,0,W,H),d=im.data,n=parseInt(hex.slice(1),16),f=[n>>16&255,n>>8&255,n&255];
    const o=(y*W+x)*4,R=d[o],G=d[o+1],B=d[o+2],A=d[o+3],ok=i=>A<30?d[i+3]<110:d[i+3]>140&&Math.abs(d[i]-R)+Math.abs(d[i+1]-G)+Math.abs(d[i+2]-B)<80;
    let m=new Uint8Array(N);const st=[y*W+x];
    while(st.length){let k=st.pop();if(m[k]||!ok(k*4))continue;const r=(k/W|0)*W;let a=k,b=k;
      while(a>r&&!m[a-1]&&ok((a-1)*4))a--;while(b<r+W-1&&!m[b+1]&&ok((b+1)*4))b++;
      for(let i=a;i<=b;i++){m[i]=1;if(i>=W&&!m[i-W])st.push(i-W);if(i<N-W&&!m[i+W])st.push(i+W)}}
    for(let t=0;t<3;t++){const q=m.slice();for(let k=0;k<N;k++)if(!m[k]){const c=k%W;if((c&&m[k-1])||(c<W-1&&m[k+1])||(k>=W&&m[k-W])||(k<N-W&&m[k+W]))q[k]=2}m=q}
    for(let k=0;k<N;k++)if(m[k]){const i=k*4;if(m[k]===1){d[i]=f[0];d[i+1]=f[1];d[i+2]=f[2]}else{const a=d[i+3]/255;for(let c=0;c<3;c++)d[i+c]=d[i+c]*a+f[c]*(1-a)}d[i+3]=255}
    this.k.putImageData(im,0,0)}
  flat(W,H){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(this.b.canvas,0,0,W,H);x.drawImage(this.k.canvas,0,0,W,H);
    if(this.st&&this.st.tool!=='rub'){x.globalAlpha=this.st.tool==='mark'?.45:1;x.drawImage(this.l.canvas,0,0,W,H)}return c}
  out(){if(this.st)this.endStroke(true);return jpg(this.flat(this.w,this.h),95e3)}
  mini(W=200){return this.flat(W,Math.round(W*this.h/this.w)).toDataURL('image/jpeg',.55)}
  end(){this.ro.disconnect();if(this.st){clearTimeout(this.st.hold);clearInterval(this.st.iv)}}
}
const loadImg=s=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=s});
// JPEG que nunca pase dun tamaño (a mensaxe ten que caber na rede)
function jpg(c,max){let q=.82,s;do{s=c.toDataURL('image/jpeg',q);q-=.1}while(s.length>max&&q>.25);return s}
function square(src,sw,sh,W){const c=document.createElement('canvas');c.width=c.height=W;const m=Math.min(sw,sh);c.getContext('2d').drawImage(src,(sw-m)/2,(sh-m)*.4,m,m,0,0,W,W);return c}
