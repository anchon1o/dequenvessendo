/* Ferramenta de pintar. Tres capas: base (foto ou debuxo anterior), tinta (o que pintas) e trazo vivo.
   - trazo suavizado que se redebuxa enteiro, sen saltos nin bólas na transparencia
   - dous dedos: zoom e desprazamento (nunca pintan)
   - manter o dedo quieto ao final do trazo: a liña endereitase
   - con lapis (iPad) a palma da man non pinta */
const CORES=['#1b1326','#6b6478','#ffffff','#7a4a2a','#c68642','#f1c27d','#ffdbc4','#e23b2e','#f2762e','#f7c331',
             '#7fc241','#1f8a4c','#19b5b0','#2f7de1','#23408f','#6a3fb5','#c44fc0','#f58fb8','#a81e4d','#bfe3f5'];
const GROSOS=[5,13,30,64];
const ICO={
pen:'<path d="M7 41l4-13L31 8a4.500 4.500 0 0 1 6.400 0l2.600 2.600a4.500 4.500 0 0 1 0 6.400L20 37z" fill="#fff"/><path d="M7 41l4-13 9 9z" fill="var(--col)"/>',
mark:'<path d="M17 6h14v19H17z" fill="#fff"/><path d="M14 25h20l-4 10H18z" fill="#cfc6dc"/><path d="M18 35h12l-2 8-8-3z" fill="var(--col)"/>',
fill:'<path d="M22 6l18 18-15 15a4 4 0 0 1-6 0L8 28a4 4 0 0 1 0-6z" fill="#fff"/><path d="M7 25h32L25 39a4 4 0 0 1-6 0z" fill="var(--col)"/><path d="M42 30q5 7 0 11-5-4 0-11z" fill="var(--col)"/>',
rub:'<path d="M18 40L6 28a4 4 0 0 1 0-5.600L22.400 6a4 4 0 0 1 5.600 0L42 20a4 4 0 0 1 0 5.600L27.600 40z" fill="#fff"/><path d="M18 40L6 28a4 4 0 0 1 0-5.600l5-5L33.800 34 27.600 40z" fill="#f58fb8"/>',
undo:'<path d="M18 9L7 20l11 11v-7h9a7 7 0 0 1 0 14h-9v6h10a13 13 0 0 0 0-27H18z" fill="#fff"/>',
redo:'<path d="M30 9l11 11-11 11v-7h-9a7 7 0 0 0 0 14h9v6H20a13 13 0 0 1 0-27h10z" fill="#fff"/>'};
const svg=(k)=>`<svg viewBox="0 0 48 48" aria-hidden="true">${ICO[k]}</svg>`;
const memPint={tool:'pen',size:1,col:CORES[0]};

class Pintar{
  constructor(root,{w=720,h=720,base=null,paper='#fffdf8',guide=false,onchange=null}={}){
    Object.assign(this,{w,h,paper,onchange,und:[],red:[],z:{s:1,x:0,y:0},strokes:0});
    root.innerHTML=`<div class="pz"><div class="pzin"></div>${guide?'<div class="pzg"></div>':''}</div>
      <div class="pt">${['pen','mark','fill','rub'].map(k=>`<button data-t="${k}" aria-label="${tx(k)}">${svg(k)}</button>`).join('')}
      <i></i>${GROSOS.map((g,i)=>`<button data-s="${i}" aria-label="${g}"><b style="width:${[5,10,17,25][i]}px;height:${[5,10,17,25][i]}px"></b></button>`).join('')}
      <i></i><button data-a="undo" aria-label="${tx('undo')}">${svg('undo')}</button><button data-a="redo" aria-label="${tx('redo')}">${svg('redo')}</button></div>
      <div class="pc">${CORES.map(c=>`<button data-c="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div>`;
    this.root=root;this.zone=root.querySelector('.pz');this.in=root.querySelector('.pzin');
    const mk=o=>{const c=document.createElement('canvas');c.width=w;c.height=h;this.in.append(c);return c.getContext('2d',o)};
    this.b=mk();this.k=mk();this.l=mk();
    this.b.fillStyle=paper;this.b.fillRect(0,0,w,h);
    if(base)this.ready=loadImg(base).then(im=>{const r=Math.max(w/im.width,h/im.height);this.b.drawImage(im,(w-im.width*r)/2,(h-im.height*r)/2,im.width*r,im.height*r)}).catch(()=>{});
    root.querySelector('.pt').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
      if(d.t)memPint.tool=d.t;if(d.s)memPint.size=+d.s;if(d.a)this.hist(d.a);this.ui()};
    root.querySelector('.pc').onclick=e=>{const c=e.target.dataset.c;if(!c)return;memPint.col=c;if(memPint.tool==='rub')memPint.tool='pen';this.ui()};
    this.fit=()=>{const W=this.zone.clientWidth,H=this.zone.clientHeight;if(!W||!H)return;const s=Math.min(W/w,H/h);
      Object.assign(this.in.style,{width:w*s+'px',height:h*s+'px',left:(W-w*s)/2+'px',top:(H-h*s)/2+'px'});
      const g=this.zone.querySelector('.pzg');if(g)Object.assign(g.style,{width:w*s+'px',left:(W-w*s)/2+'px',top:(H+h*s)/2-8+'px'})};
    this.ro=new ResizeObserver(this.fit);this.ro.observe(this.zone);this.fit();
    this.bind();this.ui();
  }
  ui(){this.root.style.setProperty('--col',memPint.col);
    this.root.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===memPint.tool));
    this.root.querySelectorAll('[data-s]').forEach(b=>b.classList.toggle('on',+b.dataset.s===memPint.size));
    this.root.querySelectorAll('[data-c]').forEach(b=>b.classList.toggle('on',b.dataset.c===memPint.col));
    this.root.querySelector('[data-a=undo]').disabled=!this.und.length;this.root.querySelector('[data-a=redo]').disabled=!this.red.length}
  copy(){const c=document.createElement('canvas');c.width=this.w;c.height=this.h;c.getContext('2d').drawImage(this.k.canvas,0,0);return c}
  mark(){this.und.push(this.copy());if(this.und.length>14)this.und.shift();this.red=[]}
  put(c){this.k.globalCompositeOperation='source-over';this.k.clearRect(0,0,this.w,this.h);this.k.drawImage(c,0,0)}
  hist(a){const from=a==='undo'?this.und:this.red,to=a==='undo'?this.red:this.und;if(!from.length)return;
    to.push(this.copy());this.put(from.pop());this.strokes+=a==='undo'?-1:1;this.chg()}
  chg(){this.dirty=true;this.ui();this.onchange&&this.onchange()}
  tf(){const z=this.z,W=this.in.clientWidth,H=this.in.clientHeight;z.s=Math.min(6,Math.max(1,z.s));
    z.x=Math.min(0,Math.max(W-W*z.s,z.x));z.y=Math.min(0,Math.max(H-H*z.s,z.y));
    this.in.style.transform='';for(const c of this.in.children)c.style.transform=`translate(${z.x}px,${z.y}px) scale(${z.s})`}
  path(c,p){c.beginPath();c.moveTo(p[0][0],p[0][1]);
    if(p.length<3)c.lineTo(p[p.length-1][0]+.01,p[p.length-1][1]);
    else{for(let i=1;i<p.length-1;i++)c.quadraticCurveTo(p[i][0],p[i][1],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2);
      c.lineTo(p[p.length-1][0],p[p.length-1][1])}
    c.stroke()}
  live(){const l=this.l,rub=this.st.tool==='rub';l.clearRect(0,0,this.w,this.h);
    if(rub){this.put(this.und[this.und.length-1]);const k=this.k;k.globalCompositeOperation='destination-out';k.lineCap=k.lineJoin='round';k.lineWidth=this.st.sz*1.3;this.path(k,this.st.p);k.globalCompositeOperation='source-over';return}
    l.lineCap=l.lineJoin='round';l.strokeStyle=this.st.col;l.lineWidth=this.st.sz;this.path(l,this.st.p)}
  endStroke(keep){const s=this.st;if(!s)return;clearTimeout(s.hold);this.st=null;this.l.canvas.style.opacity='';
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
      this.st={id:e.pointerId,tool:memPint.tool,col:memPint.col,sz:GROSOS[memPint.size]*(memPint.tool==='mark'?1.5:1)/Math.sqrt(this.z.s),p:[p],c:p.slice()};
      if(this.st.tool==='mark')this.l.canvas.style.opacity=.45;
      this.live()};
    Z.onpointermove=e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,loc(e));
      if(g){if(pts.size<2)return;const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2],s=Math.min(6,Math.max(1,g.s*d/g.d));
        this.z={s,x:m[0]-(g.m[0]-g.x)/g.s*s,y:m[1]-(g.m[1]-g.y)/g.s*s};this.tf();return}
      const s=this.st;if(!s||s.id!==e.pointerId)return;
      const ev=e.getCoalescedEvents?e.getCoalescedEvents():[];
      for(const x of ev.length?ev:[e]){const t=cv(x);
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
  end(){this.ro.disconnect();if(this.st)clearTimeout(this.st.hold)}
}
const loadImg=s=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=s});
// JPEG que nunca pase dun tamaño (a mensaxe ten que caber na rede)
function jpg(c,max){let q=.82,s;do{s=c.toDataURL('image/jpeg',q);q-=.1}while(s.length>max&&q>.25);return s}
function square(src,sw,sh,W){const c=document.createElement('canvas');c.width=c.height=W;const m=Math.min(sw,sh);c.getContext('2d').drawImage(src,(sw-m)/2,(sh-m)*.4,m,m,0,0,W,W);return c}
