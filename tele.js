/* A tele: manda na partida. O guión lese de arriba abaixo, cunha función por fase. */
const COL=['#F7C331','#2FB7E8','#F58FB8','#7FC241','#F2762E','#B58CF0','#19B5B0','#E8505B','#C9D3E6','#D9A066','#5B7BF0','#E8E04A'];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const mix=a=>{a=a.slice();for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const rot=()=>(Math.random()*7-3.5).toFixed(1);
// ancho das fotos segundo cantas son; a partir de 7 van en dúas filas parellas
const ancho=(n,max,one)=>{if(one)return`style="--fw:${Math.min(max,54/n-1.1).toFixed(1)}em"`;const w=n<=6?Math.min(max,54/n-1.2):Math.min(max*.62,6.2);return`style="--fw:${w.toFixed(1)}em;--mw:${n<=6?60:(Math.ceil(n/2)*(w+1.15)+.5).toFixed(1)}em" data-n="${n>6?2:1}"`};
// ancho máximo para que n imaxes caiban á vez nun oco de A x H: proba con 1, 2 e 3 filas e queda coa máis grande
const grella=(n,ar=1,H=20,ex=1.9,A=53)=>{let b=[0,1];for(let r=1;r<=3;r++){const c=Math.ceil(n/r),w=Math.min((A-(c-1)*1.1)/c,((H-(r-1)*.9)/r-.9-ex)*ar+1.24);if(w>b[0])b=[w,c]}return`style="--fw:${b[0].toFixed(2)}em;--mw:${(b[1]*(b[0]+1.1)+.3).toFixed(1)}em"`};
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
const NEED={foto:['cara','pinta','relevo','carrete'],pint:['pinta','relevo','cadaver','telef'],text:['trola','titular','autor','telepa','infil','telef','tres','punto','partir','palabra'],mic:['son'],act:['reto']};
const DUR={punto:n=>48+31*Math.min(3,n),partir:n=>56+14*Math.min(6,n),palabra:n=>62,orde:n=>50,infil:n=>78,reto:n=>92,telef:n=>195+8*Math.min(5,n),tres:n=>66+32*Math.min(3,n),son:n=>62+5*Math.min(8,n),telepa:n=>43,tieu:n=>34,carrete:n=>62+27*Math.min(4,n),quen:n=>32,parella:n=>36,dilema:n=>33,escala:n=>33,cantos:n=>38,trola:n=>92,titular:n=>80+n,autor:n=>62+28*Math.min(3,n-1),cara:n=>78+n*2.4,pinta:n=>153+n*2.4,relevo:n=>203+n*4.4,cadaver:n=>235+n*7};
const SUBJ=['dilema','escala','trola'];

// Reparte as fases segundo tempo, xente e opcións; cada persoa é protagonista as mesmas veces
function planear(cfg,n){
  let ok=Object.keys(FASES).filter(k=>Object.keys(NEED).every(x=>cfg[x]!==false||!NEED[x].includes(k))&&!((k==='parella'||k==='infil'||k==='palabra')&&n<4));
  const curta=cfg.min<=15,final=mix(curta?['pinta','gale','espello','cazaf']:['pinta','pinta','cadaver','relevo']).find(k=>ok.includes(k))||'quen',abre=mix(['cantos','quen','parella','telepa','tieu']).find(k=>ok.includes(k)&&k!==final),heavy=['cara','pinta','relevo','cadaver','carrete','telef','gale','cazaf','espello'],size={punto:1,partir:1,palabra:n<7?2:1,orde:2,infil:n<7?2:1,reto:2,telef:1,tres:1,son:1,telepa:2,tieu:3,carrete:1,gale:1,cazaf:1,espello:1,meme:1,quen:3,parella:2,dilema:2,escala:2,cantos:2,trola:n<6?2:1,titular:1,autor:1,cara:1,pinta:1,relevo:1,cadaver:1};
  const mis=cfg.mis===false?0:cfg.min<15?70:110,T=cfg.min*60-100-mis-lugN(cfg)*62,over=k=>14+(heavy.includes(k)?0:4);
  let bag=[],pl=[{k:abre,n:2}],t=DUR[abre](n)*2+over(abre)+DUR[final](n)*(final==='quen'?3:1)+over(final);
  const slots=()=>pl.reduce((a,b)=>a+(SUBJ.includes(b.k)?b.n:0),0),falta=()=>curta?0:Math.max(0,n-slots());
  for(let g=0;g<200;g++){
    if(!bag.length){bag=mix(ok.filter(k=>k!==abre||g>6));if(final!=='quen'&&bag.length>5)bag=[...bag.filter(k=>k!==final),final]}
    const last=pl[pl.length-1].k,i=Math.max(0,bag.findIndex(k=>k!==last&&!(heavy.includes(k)&&heavy.includes(last)))),k=bag.splice(i,1)[0];
    const d=DUR[k](n)*size[k]+over(k);
    if(t+d+falta()*33>T){if(bag.length)continue;break}
    if(k===last)continue;
    pl.push({k,n:size[k]});t+=d}
  let f=falta(),D=pl.filter(b=>b.k==='dilema'||b.k==='escala');
  
  if(f&&!D.length){const b={k:'dilema',n:0};pl.splice(Math.min(2,pl.length),0,b);D=[b];t+=18}
  for(let i=0;f>0;f--,i++){let b=D.filter(x=>x.n<4).sort((a,c)=>a.n-c.n)[0];if(!b){b={k:D[D.length-1].k==='dilema'?'escala':'dilema',n:0};D.push(b);pl.push(b);t+=18}b.n++;t+=33}
  while(pl.length>2&&pl[pl.length-1].k===final){const x=pl.pop();pl.splice(pl.length>>1,0,x)}
  // se dúas iguais quedan pegadas, sepáraas
  for(let i=2;i<pl.length;i++)if(pl[i].k===pl[i-1].k){const j=pl.findIndex((b,j)=>j>i&&b.k!==pl[i].k);if(j>0)[pl[i],pl[j]]=[pl[j],pl[i]]}
  {const m=pl.findIndex(b=>b.k==='meme'),f=pl.findIndex(b=>['cara','cazaf','espello'].includes(b.k));if(m>=0&&f>m){const x=pl.splice(m,1)[0];pl.splice(f,0,x)}}
  pl.push({k:final,n:final==='quen'?3:1,last:true});
  const s=slots();return{pl,min:Math.round((t+100+mis+Math.min(lugN(cfg),pl.length>>1)*62)/60),turns:Math.floor(s/n)}}

// agrupa imaxes en mensaxes de menos de 120 kB (o tope do servizo son 256 kB, xa cifradas)
const paquetes=L=>{const o=[];let a=[],n=0;for(const x of L){if(!x[1])continue;if(a.length&&n+x[1].length>12e4){o.push(a);a=[];n=0}a.push(x);n+=x[1].length}if(a.length)o.push(a);return o};
class Tele{
  constructor(root,mkbus,code,o={}){
    Object.assign(this,{root,code,demo:!!o.demo,P:[],ph:'lobby',scr:{k:0},ans:{},used:{},own:[],album:[],stat:{},cfg:{min:15,mode:'ice',foto:true,pint:true,text:true,voz:true,mic:true,act:true,mis:true,mus:true,tema:'b',lug:NADAL?'nadal':'auto'},left:0});
    try{this.used=JSON.parse(localStorage.getItem('dqvs-usadas'))||{}}catch(e){}
    root.innerHTML=`<div class="tv"><div class="esc"></div><div class="cab"></div><div class="tvin"><div class="stage"></div><div class="feet"></div></div><div class="corner"></div><div class="say"><p aria-live="polite"></p>${VECINA()}</div></div>`;
    this.st=root.querySelector('.stage');this.feet=root.querySelector('.feet');this.cor=root.querySelector('.corner');this.tv=root.querySelector('.tv');this.cab=root.querySelector('.cab');this.es=root.querySelector('.esc');
    this.liga=()=>{this.bus=mkbus(m=>{this.lm=Date.now();this.msg(m)},on=>{this.net=on;if(this.ph==='lobby')this.lobby()})};this.liga();
    this.sy=root.querySelector('.say');this.syp=root.querySelector('.say p');this.lobby();this.props();this.iv=setInterval(()=>this.tick(),250);
    this.sala=o.lang;}
  L(q){return q.t[LG]}
  p(id){return this.P.find(x=>x.id===id)}
  on(){return this.P.filter(x=>x.on)}
  nm(id){return esc(this.p(id)?.n||'?')}
  msg(m){if(!m||this.dead)return;const p=this.p(m.id);
    if(p){p.seen=Date.now();if(!p.on){p.on=true;this.push()}}
    if(m.t==='hi'){
      if(!p){if(this.P.length>=12){this.bus.to(m.id,{t:'full'});return}
        const used=this.P.map(x=>x.c),c=COL.find(c=>!used.includes(c));
        this.P.push({id:m.id,n:String(m.n||'?').slice(0,14),c,face:m.face||null,s:0,j:3,e:1,on:true,seen:Date.now(),sub:0,r:rot()});this.sfx('in');if(this.ph==='lobby')this.com('entra',m.n,500)}
      else{p.n=String(m.n||p.n).slice(0,14);if(m.face)p.face=m.face}
      const q=this.p(m.id);if(m.pe){q.cam=m.pe.c;q.mic=m.pe.m}if(q.face)mini(q.face,110).then(f=>{q.fc=f;this.bus.all({t:'faces',f:{[q.id]:f}})});
      const fs={};this.P.forEach(x=>{if(x.fc&&x!==q)fs[x.id]=x.fc});if(Object.keys(fs).length)this.bus.to(m.id,{t:'faces',f:fs});
      if(this.scr.imgs?.[m.id])this.bus.to(m.id,{t:'img',key:this.scr.k,img:this.scr.imgs[m.id]});
      if(this.ph==='play'&&!this.misF){const z=this.p(m.id);if(z.mi||this.P.some(x=>x.mi))this.misDar(z)}
      this.push();if(this.ph==='lobby')this.lobby();else this.foot()}
    else if(!p)return;
    else if(m.t==='perm'){p.cam=m.c;p.mic=m.m;this.push();if(this.ph==='lobby')this.lobby()}
    else if(m.t==='mis')this.misMsg(p,m);
    else if(m.t==='ping'){if(m.k!==this.scr.k)this.push()}
    else if(m.t==='need'){const i=this.scr.imgs?.[m.id];if(i)this.bus.to(m.id,{t:'img',key:this.scr.k,img:i});if(this.th&&this.scr.th)paquetes(this.th.map((x,i)=>[i,x])).forEach(l=>this.bus.to(m.id,{t:'ths',k:this.scr.k,l}))}
    else if(m.t==='a'){if(m.k!==this.scr.k||!this.asking||this.ans[m.id])return;this.ans[m.id]={v:m.v,j:!!m.j&&p.j>0};if(m.j&&p.j>0)p.j--;this.sfx('pop');this.foot();this.push()}
    else if(m.t==='un'){const a=this.ans[m.id];if(a&&this.asking&&m.k===this.scr.k){if(a.j)p.j++;delete this.ans[m.id];this.foot();this.push()}}
    else if(m.t==='live'){if(m.k===this.scr.k&&this.onlive)this.onlive(m.id,m.img)}
    else if(m.t==='spy'){if(!this.asking||m.k!==this.scr.k||!p.e||!this.scr.joker)return;const c={};for(const i in this.ans)if(i!==this.scr.who){let v=this.ans[i].v;if(this.scr.kind==='count')v=v.n;(Array.isArray(v)?v:[v]).forEach(x=>c[x]=(c[x]||0)+1)}
      const r=Object.keys(c).sort((a,b)=>c[b]-c[a]).slice(0,3).map(x=>[this.scr.kind==='opts'?this.scr.opts[x]:/pick|pair/.test(this.scr.kind)?this.p(x)?.n:x,c[x]]);if(r.length)p.e--;this.bus.to(m.id,{t:'spy',k:m.k,r})}
    else if(m.t==='own'){if(m.q)this.own.push({c:false,t:Array(4).fill(String(m.q).slice(0,90)),id:m.id})}
    else if(this.P.find(x=>x.on)?.id===m.id){ // manda a primeira persoa que entrou
      if(m.t==='cfg'){Object.assign(this.cfg,m.cfg);this.vz();this.push();this.lobby()}
      if(m.t==='lang'&&this.ph==='lobby'){setLG(m.l);this.push();this.lobby()}
      if(m.t==='start'&&(this.ph==='lobby'||this.ph==='end')&&this.on().length>=3)this.play();
      if(m.t==='pause'){this.paused=!this.paused;this.tv.classList.toggle('paused',this.paused);if(this.paused)VOZ.stop();this.push()}
      if(m.t==='skip'){this.skip=true}
      if(m.t==='reset'&&this.ph==='play'){this.reini=true;this.paused=false;this.tv.classList.remove('paused');this.toEnd=true;this.skip=true}
      if(m.t==='end'){this.toEnd=true;this.skip=true}}}
  pub(){const s=this.scr;return{t:'st',lang:LG,sk:this.sk,cu:this.cur,lu:this.lz,ph:this.ph,vip:this.P.find(x=>x.on)?.id,voz:VOZ.hai(),cfg:this.cfg,pa:!!this.paused,pl:this.P.map(p=>({id:p.id,n:p.n,c:p.c,s:p.s,g:this.asking?0:p.g||0,j:p.j,e:p.e,on:p.on,pc:p.cam||'?',pm:p.mic||'?'})),
    plan:this.ph==='lobby'&&this.on().length>2?(({pl,min,turns})=>({b:pl.length,min,turns}))(this.plan()):null,
    scr:{...s,imgs:undefined,needs:s.imgs?Object.keys(s.imgs):0},left:this.asking?this.left:0,done:Object.keys(this.ans),ask:!!this.asking}}
  // se alguén prefire non usar cámara ou micro, esas fases non saen, agás que quen manda as meta igual
  veto(){const o=this.on();return{c:!this.cfg.fcam&&o.some(p=>p.cam==='no'),m:!this.cfg.fmic&&o.some(p=>p.mic==='no')||o.filter(p=>p.mic!=='no').length<2}}
  plan(){const v=this.veto(),k=JSON.stringify([this.cfg,this.on().length,v]);if(this._pk!==k){this._pk=k;this._pl=planear({...this.cfg,cam:!v.c,mic:this.cfg.mic&&!v.m},this.on().length)}return this._pl}
  push(){clearTimeout(this.pt);this.pt=setTimeout(()=>{this.lp=Date.now();this.bus.all(this.pub(),2)},Math.max(40,(this.lp||0)+(this.P.length>5?350:150)-Date.now()))}
  tick(){const n=Date.now(),d=n-(this.lt||n);this.lt=n;this.musica();
    if(!this.demo)this.P.forEach(p=>{if(p.on&&n-p.seen>30000){p.on=false;this.push();if(this.ph==='lobby')this.lobby();else this.foot()}});
    if(n-(this.lp||0)>4000)this.push();
    // se hai xente e leva moito sen chegar nada, a conexión morreu: faise outra
    if(!this.demo&&this.on().length&&n-(this.lm||n)>21000&&n-(this.lr||0)>20000){this.lr=n;this.bus.off();novaRede();this.liga();this.push()}
    if(!this.paused&&this.wt>0)this.wt-=d;
    if(this.asking&&!this.paused){this.left-=d;const s=Math.ceil(this.left/1000);const el=this.cor.querySelector('.clk');
      if(el){el.textContent=Math.max(0,s);const av=this.secs>18?10:5;el.classList.toggle('hot',s<=av);if(s!==this.ls){if(s===10&&this.secs>18)this.sfx('aviso');else if(s<=5&&s>0)this.sfx('tic');else if(s===0)this.sfx('tope')}}if(s===9&&s!==this.ls&&this.secs>25&&!VOZ.busy)this.com('presa');this.ls=s}}
  // música: a da fase, baixiña se fala a veciña ou se se está mirando, e muda se hai que oír a xente
  musica(){const s=this.scr,k=this.ph==='lobby'?'quen':this.ph==='end'?'album':this.mk||'quen',m=MUS.TEMA[k];if(this.mute||!this.cfg.mus||this.paused||this.dead||m===null||s.kind==='uvas'||s.kind==='mic'||s.kind==='feito'||this.cala){MUS.pon(null,0);return}
    MUS.pon(m||'vecina',VOZ.busy?.2:this.asking||this.ph!=='play'?.62:.45,this.asking&&this.secs>18&&this.left<10500&&this.left>0,!!LUG[this.lu]?.nd||NADAL&&this.ph!=='play')}
  // ---- guión
  wait(ms){this.wt=ms;this.foot();this.push();return new Promise(r=>{const i=setInterval(()=>{if(this.wt<=0&&!((VOZ.busy||this.cola)&&this.wt--> -75)||this.skip||this.dead){if(this.skip)VOZ.stop();this.skip=this.toEnd||false;clearInterval(i);r()}},80)})}
  ask(spec,secs,grace=1800){ // pregunta aos móbiles e agarda por todos ou polo reloxo
    if(this.toEnd)return Promise.resolve({});
    this.ans={};this.scr={k:(this.scr.k||0)+1,o:this.cur,...spec};this.left=secs*1000;this.secs=secs;this.sy.className='say';if(this.lq){VOZ.say(this.lq.k,spec.say||(spec.who&&!VOZ.pack().length?tx('about',{n:this.p(spec.who).n})+'. ':'')+(spec.q||''));this.lq=null}this.asking=true;this.skip=false;this.foot();this.corner(true);this.push();
    if(spec.imgs)for(const id in spec.imgs)this.bus.to(id,{t:'img',key:this.scr.k,img:spec.imgs[id]});
    const ini=this.P.map(p=>p.id),need=()=>this.on().filter(p=>ini.includes(p.id)&&(!spec.only||spec.only.includes(p.id)));
    return new Promise(r=>{const i=setInterval(()=>{
      if(need().every(p=>this.ans[p.id])&&!(VOZ.busy&&secs*1000-this.left<9000)||this.left<-grace||this.skip||this.dead){clearInterval(i);this.skip=this.toEnd||false;this.asking=false;this.onlive=null;this.scr={k:this.scr.k+1,kind:'look',o:this.cur};this.corner();this.push();const a=this.ans;this.ans={};this.foot();r(a)}},120)})}
  add(id,n,j){const p=this.p(id);if(!p||!n)return;n=Math.round(n*(j?2:1)*(this.dbl?2:1));p.s+=n;p.g=(p.g||0)+n;if(j)p.gj=true}
  cero(){this.P.forEach(p=>{p.g=0;p.gj=false})}
  count(id,k,n=1){(this.stat[k]=this.stat[k]||{})[id]=(this.stat[k][id]||0)+n}
  // o que se vai sabendo de cadaquén; sae ao final. w: canto conta (o máis persoal, primeiro)
  sei(id,q,a,w=1){(this.sab=this.sab||{})[id]=[...(this.sab[id]||[]),{q,a,w:w+Math.random()*.9}]}
  q(k){const all=BANCO[k],u=this.used[k]=this.used[k]||[],lu=this.lu,na=NADAL||LUG[lu]?.nd,ok=i=>(!all[i].c||this.cfg.mode==='pals')&&(!all[i].nd||na)&&(!all[i].lu||all[i].lu===lu)&&!!all[i].t[LG];
    if(k==='quen'&&this.own.length&&Math.random()<.7)return (this.lq={k:'x'},this.own.splice(Math.random()*this.own.length|0,1)[0]);
    let f=all.map((_,i)=>i).filter(i=>ok(i)&&!u.includes(i));const ml=lu?f.filter(i=>all[i].lu===lu):[],nd=f.filter(i=>all[i].nd);if(ml.length&&Math.random()<.92)f=ml;else if(nd.length&&Math.random()<.35)f=nd;if(!f.length){this.used[k]=u.filter(i=>all[i]?.lu&&all[i].lu!==lu);f=all.map((_,i)=>i).filter(ok)}
    const i=f[Math.random()*f.length|0];this.used[k].push(i);this.lq={k:all[i].pub?'x':all[i].k||k+'_'+i};try{localStorage.setItem('dqvs-usadas',JSON.stringify(this.used))}catch(e){}return all[i]}
  vz(){VOZ.on=!this.mute&&this.cfg.voz}
  // comentario da presentadora: óese e sae escrito; vai en cola
  com(c,name,ms=700){clearTimeout(this.ct);const t0=Date.now(),ph=this.ph;this.cola=true;const f=()=>{if(this.dead||this.paused||this.asking&&c!=='presa'||Date.now()-t0>9000||this.skip&&c!=='fin'){this.cola=false;return}
    // nunca corta a frase anterior: agarda a que remate (se entra moita xente de golpe, só saúda á última)
    if(VOZ.busy||Date.now()-(this.lc||0)<1800){this.ct=setTimeout(f,120);return}
    this.cola=false;this.lc=Date.now();const l=VOZ.line(c,name);VOZ.say(l.key,l.text);this.syp.textContent=l.text;this.sy.className='say on';clearTimeout(this.ch);this.ch=setTimeout(()=>this.sy.className='say',5500)};this.ct=setTimeout(f,ms)}
  snap(pl,i){const o={t:Date.now(),lus:this.lus,vis:this.vis,ino:this.ino,code:this.code,lg:LG,cfg:this.cfg,pl,i,stat:this.stat,sab:this.sab,own:this.own,P:this.P.map(({id,n,c,face,fc,s,j,e,sub,r,mi,cam,mic})=>({id,n,c,face,fc,s,j,e,sub,r,mi,cam,mic}))};
    if(this.demo)return;try{sessionStorage.setItem('dqvs-partida',JSON.stringify({...o,album:this.album.filter(a=>!a.pv)}))}catch(e){try{sessionStorage.setItem('dqvs-partida',JSON.stringify(o))}catch(e){}}}
  async resume(o){this.cfg=o.cfg;this.stat=o.stat;this.sab=o.sab||{};this.lus=o.lus||[];this.vis=o.vis||[];this.ino=o.ino;this.own=o.own||[];this.album=o.album||[];this.P=o.P.map(p=>({...p,on:false,seen:0,d:0}));this.ph='play';this.scr={k:Date.now()%1e6*100,kind:'look'};this.vz();this.bg();this.corner();this.foot();this.push();
    this.show(`<div class="intro"><h1>${tx('lost')}</h1></div>`);for(let i=0;i<60&&this.on().length<this.P.length;i++)await new Promise(r=>setTimeout(r,250));if(!this.dead)this.play(o)}
  subject(){const o=mix(this.on()).sort((a,b)=>a.sub-b.sub);const p=o[0];p.sub++;return p}
  bg(k=''){if(k!=='lugar')this.mk=k;this.cur=TOM[k]?k:'';this.lz=this.lu&&(FASES[k]||k==='lugar'||k==='rank'||k==='suceso')?this.lu:null;this.sk=mundo(k==='lugar'?'quen':this.cur,this.cfg.tema);pintaFondo(this.tv,this.cur,this.sk,this.lz);this.tv.classList.remove('cheg');this.tv.classList.toggle('nlu',!!this.lz);if(this.lz!==this.ez){this.ez=this.lz;this.es.innerHTML=this.lz?escena(this.lz,'fo'):''}this.cab.textContent=k==='lugar'?LUG[this.lu].n[LG]:FASES[k]?FASES[k].n[LG]:k==='mision'?tx('misT'):'De quen vés sendo'}
  // cando sae todo o grupo xunto, os retratos fan de mesa, de atril ou de portada, e a tira de abaixo sobra
  show(h,cls=''){this.st.className='stage '+cls;this.st.innerHTML=h;const qe=this.st.querySelector(':scope>.q');if(qe&&qe.textContent===this.cab.textContent)qe.classList.add('rp');const w=this.st.querySelector(':scope>.wallp:not(.gal)'),n=w?w.querySelectorAll('.ft[data-p]').length:0,T=!!w&&n>1&&n<=8&&n===w.children.length&&n>=Math.min(this.on().length,3)&&!w.querySelector('.di');this.tv.classList.toggle('todos',T);if(T)w.style.cssText=`--n:${n};--fw:${Math.min(11.6,57/n-.5).toFixed(1)}em`;this.foot()}
  photo(id,o={}){const p=this.p(id);if(!p)return'';return`<figure class="ft ${o.cls||''}" data-p="${p.id}" style="--r:${o.r??p.r}deg;--c:${p.c}"><div class="im">${p.face?`<img src="${p.face}" alt="">`:`<b class="ini">${esc(p.n[0]||'?')}</b>`}</div>${this.lz&&!o.nc?complem(this.lz,this.P.indexOf(p)):''}${o.nn?'':`<figcaption>${esc(p.n)}</figcaption>`}${o.nn?'':`<i class="mk">${p.s}</i>`}${o.x||''}</figure>`}
  chip(id,j){const p=this.p(id);return p?`<span class="chip${j?' jk':''}" style="--c:${p.c}">${j?XURO:''}${esc(p.n)}</span>`:''}
  pic(src,o={}){return`<figure class="ft pic ${o.cls||''}" style="--r:${o.r??rot()}deg;--c:#fff"><div class="im" ${o.ar?`style="aspect-ratio:${o.ar}"`:''}>${src?`<img src="${src}" alt="">`:''}</div>${o.l?`<b class="let">${o.l}</b>`:''}${o.cap?`<figcaption>${o.cap}</figcaption>`:''}${o.x||''}</figure>`}
  who(p,q){return`<div class="who">${this.photo(p.id,{cls:'big',nn:1})}<div><p class="ab">${tx('about',{n:esc(p.n)})}</p><h1>${esc(q)}</h1></div></div>`}
  gn(p){return p.g&&!this.asking?`<em class="gn">${p.gj?XURO:''}${p.g>0?'+':''}${p.g}</em>`:''}
  foot(){if(this.ph==='lobby'||this.ph==='end'){this.feet.innerHTML='';return}
    this.feet.classList.toggle('mm',this.P.length>8);this.feet.classList.toggle('es',!!this.asking);this.feet.innerHTML=this.P.map(p=>`<div class="fp ${this.ans[p.id]?'ok':''} ${p.on?'':'off'}" style="--c:${p.c}">${p.face?`<img src="${p.face}" alt="">`:`<b>${esc(p.n[0])}</b>`}${this.gn(p)}<span>${esc(p.n)}</span></div>`).join('');
    if(this.tv.classList.contains('todos'))this.st.querySelectorAll('.wallp>.ft').forEach(f=>{const p=this.p(f.dataset.p);if(!p)return;f.classList.toggle('ok',!!this.ans[p.id]);const g=f.querySelector('.gn'),h=this.gn(p);if(!h)g?.remove();else if(!g){f.insertAdjacentHTML('beforeend',h);const m=f.querySelector('.mk');if(m)m.textContent=p.s}})}
  corner(clk){const j=this.ph==='lobby'||this.demo?'':`<span class="cc ${this.P.length>8?'mm':''}"><i>${esc(location.host)}</i> <b>${this.code}</b></span>`;
    this.cor.innerHTML=j+(clk?`<span class="clk">${Math.ceil(this.left/1000)}</span>`:'')+`<button class="mu" aria-label="son">${this.mute?'<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9z"/><path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2.500"/></svg>':'<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9z"/><path d="M16 8q3 4 0 8M19 5q5 7 0 14" fill="none" stroke="currentColor" stroke-width="2.200"/></svg>'}</button>`;
    this.cor.querySelector('.mu').onclick=()=>{this.mute=!this.mute;this.vz();if(this.mute)VOZ.stop();this.corner(this.asking)}}
  lobby(){if(this.ph!=='lobby')return;this.bg();this.corner();const url=location.origin+location.pathname+'?'+(LOCAL?'local=1&':'')+'s='+this.code;let qr='';
    if(!this.demo){const q=qrcode(0,'M');q.addData(url);q.make();qr=`<div class="qr">${q.createSvgTag({scalable:true,margin:1})}<p>${tx('scan')}</p><p>${tx('orgo')} <b>${esc(location.host)}</b></p><p class="code">${this.code}</p></div>`}
    const on=this.on(),n=on.length,pl=n>2?this.plan():null;
    this.show(`<div class="lob"><div class="lt"><h1 class="logo">De quen<br>vés sendo</h1><p class="sb">${tx('sub')}</p>${this.net===false&&!this.demo?`<p class="warn">${tx('nonet')}</p>`:''}</div>${qr}
      <div class="wallp ${n>3?'m':''} ${n>10?'mx':''}">${on.map(p=>this.photo(p.id,{x:permIc(p)})).join('')||`${VECINA()}<p class="wp">${tx('waitP')}</p>`}</div>
      <p class="inf">${n<1?'':n<3?tx('need3'):tx('vipW',{n:esc(on[0].n)})+(pl?'. '+tx('plan',{b:pl.pl.length,m:pl.min}):'')}</p><p class="pvt">${tx('prTv')}</p></div>`,'')}
  // preguntas propostas pola xente e xa aprobadas
  async props(){if(this.demo||LOCAL||this.pr)return;this.pr=1;try{const j=await(await fetch(SB_URL+'/rest/v1/dqvs_propostas?select=fase,texto,lingua&aprobada=eq.true&limit=1000',{headers:{apikey:SB_KEY,Authorization:'Bearer '+SB_KEY}})).json();
    j.forEach(x=>{const t=['','','',''],i=IDIOMAS.indexOf(x.lingua);if(i<0||!BANCO[x.fase]||x.fase==='dilema'&&x.texto.split(' / ').length!==2)return;t[i]=x.texto;BANCO[x.fase].push({t,pub:1})})}catch(e){}}
  async play(o){let pl,i0=0;
    this.ph='play';this.toEnd=false;this.dbl=false;this.vz();
    if(o){pl=o.pl;i0=o.i}else{this.album=[];this.stat={};this.sab={};this.P=this.P.filter(p=>p.on);this.P.forEach(p=>{p.s=0;p.j=3;p.e=1;p.sub=0;p.d=0;p.mi=null});this.mv=0;this.lu=null;this.vis=[];this.ino=0;pl=this.plan().pl;this.lus=lugares(this.cfg,pl.length,this.used);this._pk=0;
      this.bg();this.foot();this.corner();this.scr={k:this.scr.k+1,kind:'look'};this.push();this.show(`<div class="wallp" ${ancho(this.P.length,11)}>${this.P.map(p=>this.photo(p.id)).join('')}</div>`);this.com('inicio','',100);await this.wait(4200);if(this.cfg.mis&&!this.dead&&!this.toEnd)await this.proba('misIni')}
    for(let n=i0;n<pl.length;n++){if(this.dead)return;if(this.toEnd)break;if(!await this.agarda())break;
      {const v=this.veto(),x=pl[n];if(v.c&&NEED.cam.includes(x.k)||v.m&&x.k==='son')pl[n]={...x,n:2,k:mix(['quen','cantos','dilema']).find(k=>k!==pl[n-1]?.k&&k!==pl[n+1]?.k)||'quen'}}
      const b=pl[n];this.snap(pl,n);
      const lg=this.lus?.find(c=>n>=c.a&&n<=c.z);if(lg&&n===lg.a)await this.proba('chega',lg.k);else if(lg)this.lu=lg.k;
      let ev=null;if(lg&&n===lg.i&&this.on().length>2)await this.proba('evLugar',lg.k);else if(n>0&&n%3===2&&!b.last&&n!==lg?.a&&this.on().length>2)try{ev=await this.suceso()}catch(e){ev=null;await this.apuro(e,'suceso')}if(this.dead)return;if(this.toEnd)break;this.dbl=!!b.last||ev?.k==='dobre';this.P.forEach(p=>p.b0=p.s);await this.proba('intro',b.k,b.last);
      for(let i=0;i<b.n&&!this.toEnd&&!this.dead;i++){this.cero();if(!await this.agarda())break;try{await this['f_'+b.k]()}catch(e){await this.apuro(e,b.k)}}
      if(this.tro)try{this.troca(ev.A,ev.B)}catch(e){this.tro.forEach(([p,c])=>Object.assign(p,c));this.tro=null}if(ev&&!this.toEnd&&!this.dead)try{await this.remate(ev)}catch(e){await this.apuro(e,'remate')}this.scr={k:this.scr.k+1,kind:'look'};
      if(!b.last&&!this.toEnd&&n%2===1)await this.proba('rank')}
    if(this.tro){this.tro.forEach(([p,c])=>Object.assign(p,c));this.tro=null}
    if(this.reini&&!this.dead){this.reini=this.toEnd=this.skip=this.dbl=false;this.lu=null;this.mk='';this.ph='lobby';this.P.forEach(p=>{p.s=0;p.mi=null});this.cero();this._pk=0;this.scr={k:this.scr.k+1,kind:'look'};this.sy.className='say';try{sessionStorage.removeItem('dqvs-partida')}catch(e){}this.foot();this.lobby();this.push();return}
    if(!this.dead)try{await this.misFin()}catch(e){await this.apuro(e,'mision')}if(!this.dead)try{await this.fin()}catch(e){console.error('fin',e);this.ph='end';this.bg('rank');this.push();this.corner();this.foot();this.show(`<div class="alb"><h2>${tx('end')}</h2><div class="rk mini">${[...this.P].sort((a,b)=>b.s-a.s).map((p,i)=>`<div class="rr" style="--c:${p.c}"><b>${i+1}. ${esc(p.n)}</b><em>${p.s}</em></div>`).join('')}</div></div>`)}}
  // se unha fase falla, a partida segue coa seguinte
  async proba(f,...a){try{return await this[f](...a)}catch(e){await this.apuro(e,f)}}
  async apuro(e,k){console.error('fase',k,e);this.asking=false;this.onlive=null;this.th=null;this.ans={};this.skip=this.toEnd||false;this.scr={k:(this.scr.k||0)+1,kind:'look'};this.corner();this.push();await this.wait(300)}
  // se cae a conexión de case todos, agarda ata cinco minutos en vez de rematar
  async agarda(){const t=Date.now();if(this.demo||this.on().length>1)return true;this.show(`<div class="intro"><h1>${tx('lost')}</h1></div>`);while(this.on().length<2&&!this.toEnd&&!this.dead&&Date.now()-t<3e5)await new Promise(r=>setTimeout(r,300));if(this.on().length>1)await new Promise(r=>setTimeout(r,1500));return this.on().length>1&&!this.toEnd}
  async intro(k,last){this.cero();this.bg(k);const f=FASES[k];this.scr={k:this.scr.k+1,kind:'look',f:k};this.foot();this.corner();this.push();this.sfx('intro');
    this.show(`<div class="intro fa">${obx(k)}<div><h1>${f.n[LG]}</h1><p>${f.h[LG]}</p>${last?`<p class="lst">${tx('last')}</p>`:''}</div></div>`);VOZ.say('fase_'+k,(f.n[LG]+'. '+f.h[LG]).replace('?.','?'));await this.wait(4500);if(last){this.com('final','',0);await this.wait(3000)}}
  async rank(){this.cero();this.bg('rank');const o=[...this.P].sort((a,b)=>b.s-a.s),mx=Math.max(1,o[0].s),nm=this.P.filter(p=>p.mi?.v).length;this.sfx('intro');
    this.show(`<h2>${tx('rank')}</h2><div class="rk">${o.map(p=>`<div class="rr" style="--c:${p.c}">${this.photo(p.id,{nn:1,r:0})}<b>${esc(p.n)}</b><i style="width:${8+Math.max(0,p.s)/mx*62}%"></i><em>${p.s}</em></div>`).join('')}</div>${this.P.some(p=>p.mi)?`<p class="qs">${tx('misS',{n:nm,m:this.P.filter(p=>p.mi).length})}</p>`:''}`);this.P.forEach(p=>p.d=0);this.com(nm>(this.mv||0)?'raro':'rango',o[0].n);this.mv=nm;await this.wait(6500)}
  // con moita xente, no resultado saen só as persoas votadas
  rv(on,t,k){return on.length<7?on:on.filter(p=>t[p.id]||p.id===k)}
  tally(a,f){const r={};for(const id in a){const ks=f?f(a[id].v):[a[id].v];ks.forEach(k=>(r[k]=r[k]||[]).push(id))}return r}
  title(q,sub){return`<h1 class="q">${esc(q)}</h1>${sub?`<p class="qs">${sub}</p>`:''}`}
  none(){this.show(`<div class="intro"><h1>${tx('nobody')}</h1></div>`);return this.wait(2200)}
  // ---- fases
  async f_quen(){const q=this.L(this.q('quen')),on=this.on();
    this.show(this.title(q)+`<div class="wallp" ${ancho(on.length,9.4)}>${on.map(p=>this.photo(p.id)).join('')}</div>`);
    const a=await this.ask({f:'quen',kind:'pick',q,joker:1},22),t=this.tally(a),mx=Math.max(0,...Object.values(t).map(x=>x.length));if(!mx)return this.none();
    const w=Object.keys(t).filter(k=>t[k].length===mx);
    this.show(this.title(q)+`<div class="wallp rev" ${ancho(this.rv(on,t).length,9.4)}>${this.rv(on,t).map(p=>this.photo(p.id,{cls:w.includes(p.id)?'win':t[p.id]?'':'dim',x:`<div class="vs">${(t[p.id]||[]).map(i=>this.chip(i,a[i].j)).join('')}</div>`})).join('')}</div>`);this.sfx('rev');
    if(w.length===1)this.sei(w[0],tx('table'),q,1);w.forEach(k=>{t[k].forEach(i=>{this.add(i,100,a[i].j);this.count(i,'know')});this.count(k,'star')});const N=Object.keys(a).length;this.com(w.length>1?'empate':t[w[0]].length===N&&N>2?'una':'gana',this.p(w[0])?.n);await this.wait(6500)}
  async f_parella(){const q=this.L(this.q('parella')),on=this.on();
    this.show(this.title(q,tx('two'))+`<div class="wallp" ${ancho(on.length,9.4)}>${on.map(p=>this.photo(p.id)).join('')}</div>`);
    const a=await this.ask({f:'parella',kind:'pair',q,note:tx('two'),joker:1},26),t=this.tally(a,v=>v);if(!Object.keys(t).length)return this.none();
    const pr=this.tally(a,v=>[[...v].sort().join('+')]);const o=Object.keys(pr).sort((x,y)=>pr[y].length-pr[x].length||this.sum(t,y)-this.sum(t,x)),w=o[0].split('+');
    for(const i in a){const n=a[i].v.filter(x=>w.includes(x)).length;this.add(i,n*75,a[i].j);if(n===2)this.count(i,'know')}w.forEach(k=>this.count(k,'star'));
    this.show(`<div class="who pa"><div class="duo">${w.map((id,i)=>this.photo(id,{cls:'big',r:i?4:-4})).join('')}</div><div><p class="ab">${tx('majority')}</p><h1>${esc(q)}</h1><div class="vs">${Object.keys(a).filter(i=>a[i].v.some(x=>w.includes(x))).map(i=>this.chip(i,a[i].j)).join('')}</div></div></div>`);this.sfx('rev');this.com('gana',this.p(w[0])?.n);await this.wait(6500)}
  sum(t,k){return k.split('+').reduce((s,x)=>s+(t[x]?.length||0),0)}
  async f_dilema(){const p=this.subject(),o=this.L(this.q('dilema')).split(' / ');
    this.show(`<div class="who">${this.photo(p.id,{cls:'big',nn:1})}<div><p class="ab">${tx('guess',{n:esc(p.n)})}</p><div class="ops">${o.map(x=>`<div class="op">${esc(x)}</div>`).join('')}</div></div></div>`);
    const a=await this.ask({f:'dilema',kind:'opts',q:'',say:(VOZ.pack().length?'':tx('guess',{n:p.n})+' ')+o.join(', '+['ou','o','o','edo'][LG]+' ')+'?',opts:o,who:p.id,note:tx('guess',{n:p.n}),me:tx('youpick'),joker:1},22);if(!a[p.id])return this.none();
    const v=a[p.id].v,t=this.tally(a);let ok=0;this.sei(p.id,o.join(' / '),o[v],2);for(const i in a)if(i!==p.id&&a[i].v===v){ok++;this.add(i,100,a[i].j);this.count(i,'know')}this.add(p.id,ok*40);this.count(p.id,'open',ok);
    this.show(`<div class="who">${this.photo(p.id,{cls:'big',nn:1})}<div><p class="ab">${tx('about',{n:esc(p.n)})}</p><div class="ops">${o.map((x,i)=>`<div class="op ${i===v?'win':'dim'}">${esc(x)}<div class="vs">${(t[i]||[]).filter(z=>z!==p.id).map(z=>this.chip(z,a[z].j)).join('')}</div></div>`).join('')}</div></div></div>`);this.sfx('rev');this.acerto(ok,Object.keys(a).length-1);await this.wait(6500)}
  acerto(ok,n){if(n>0&&ok===n)this.com('todos');else if(!ok)this.com('nadie')}
  async f_escala(){const p=this.subject(),q=this.L(this.q('escala'));
    this.show(this.who(p,q)+this.rule());
    const a=await this.ask({f:'escala',kind:'scale',q,who:p.id,note:tx('about',{n:p.n}),me:tx('yourself'),joker:1},22);if(!a[p.id])return this.none();
    const v=a[p.id].v;this.sei(p.id,q,tx('of10',{n:v}),2);for(const i in a)if(i!==p.id){const d=Math.abs(a[i].v-v);this.add(i,[120,50][d]||0,a[i].j);if(d<2){this.count(i,'know');this.count(p.id,'open')}if(!d)this.add(p.id,30)}
    this.show(this.who(p,q)+this.rule(v,this.tally(a),a,p.id));this.sfx('rev');this.acerto(Object.keys(a).filter(i=>i!==p.id&&a[i].v===v).length,Object.keys(a).length-1);await this.wait(6500)}
  rule(v,t,a,me){return`<div class="rl">${[...Array(11)].map((_,i)=>`<div class="${v===i?'win':v!=null&&Math.abs(v-i)===1?'cer':''}"><b>${i}</b>${v==null?'':`<small>${v===i?'+120':Math.abs(v-i)===1?'+50':''}</small>`}<div class="vs">${((t||{})[i]||[]).filter(z=>z!==me).map(z=>this.chip(z,a[z].j)).join('')}</div></div>`).join('')}</div>`}
  async f_cantos(){const q=this.L(this.q('cantos'));this.show(obx('cantos','mid')+this.title(q,tx('secret')));
    const a=await this.ask({f:'cantos',kind:'count',q,joker:1},28),ids=Object.keys(a);if(!ids.length)return this.none();
    const n=ids.filter(i=>a[i].v.y).length;ids.forEach(i=>{const d=Math.abs(a[i].v.n-n);this.add(i,d===0?120:d===1?50:0,a[i].j);if(!d)this.count(i,'know')});
    this.show(this.title(q)+`<div class="cnt">${ids.map((_,i)=>`<i style="--d:${i*.25}s" class="${i<n?'y':''}"></i>`).join('')}</div><p class="big3" style="--d:${ids.length*.25}s">${tx('real',{n})}</p><div class="vs c late" style="--d:${ids.length*.25+.5}s">${ids.filter(i=>a[i].v.n===n).map(i=>this.chip(i,a[i].j)).join('')}</div>`);this.sfx('rev');this.com('conta','',ids.length*250+900);await this.wait(6500+ids.length*250)}
  async f_trola(){const p=this.subject(),q=this.L(this.q('trola'));this.show(this.who(p,q));
    const a=await this.ask({f:'trola',kind:'text',q,who:p.id,note:tx('about',{n:p.n})+'. '+tx('lie'),me:tx('truth'),max:50},50,4000);
    const tr=(a[p.id]?.v||'').trim();if(!tr)return this.none();this.sei(p.id,q,tr,4);
    let L=[{x:tr,by:[],ok:1}];for(const i in a){const x=(a[i].v||'').trim();if(i===p.id||!x)continue;const e=L.find(l=>norm(l.x)===norm(x)&&norm(x));if(e){e.by.push(i);if(e.ok)this.add(i,150)}else L.push({x,by:[i]})}
    if(L.length<2)return this.none();L=mix(L);
    this.show(this.who(p,q)+`<div class="ls">${L.map(l=>`<div class="li">${esc(l.x)}</div>`).join('')}</div>`);
    const mine={};L.forEach((l,i)=>l.by.forEach(b=>mine[b]=[i]));
    const v=await this.ask({f:'trola',kind:'opts',q,opts:L.map(l=>l.x),mine,only:this.on().filter(x=>x.id!==p.id).map(x=>x.id),note:tx('pickT'),joker:1},28);
    const t=this.tally(v),k=L.findIndex(l=>l.ok);for(const i in v){if(v[i].v===k){this.add(i,150,v[i].j);this.add(p.id,40);this.count(i,'know');this.count(p.id,'open')}else L[v[i].v].by.forEach(b=>{this.add(b,80);this.count(b,'lie')})}
    this.show(this.who(p,q)+`<div class="ls">${L.map((l,i)=>`<div class="li ${l.ok?'win':t[i]?'':'dim'}">${esc(l.x)}<small>${l.ok?tx('was'):l.by.map(b=>tx('by',{n:this.nm(b)})).join(', ')}</small><div class="vs">${(t[i]||[]).map(z=>this.chip(z,v[z].j)).join('')}</div></div>`).join('')}</div>`);this.sfx('rev');
    this.album.push({tx:tr,cap:q+' · '+p.n});this.com(t[k]?'pillada':'colou','',900);await this.wait(8500)}
  async f_titular(){const p=this.subjSoft(),q=this.L(this.q('titular'));this.show(this.who(p,q));
    const a=await this.ask({f:'titular',kind:'text',q,note:tx('about',{n:p.n}),who:p.id,max:70},50,4000);
    const L=mix(Object.keys(a).filter(i=>(a[i].v||'').trim()).map(i=>({by:i,x:a[i].v.trim()})));if(L.length<2)return this.none();
    this.show(this.who(p,q)+`<div class="ls">${L.map(l=>`<div class="li">${esc(l.x)}</div>`).join('')}</div>`);
    const v=await this.ask({f:'titular',kind:'opts',q,opts:L.map(l=>l.x),note:tx('best')},26),t=this.tally(v),mx=Math.max(0,...Object.values(t).map(x=>x.length));
    L.forEach((l,i)=>this.add(l.by,(t[i]||[]).length*70));
    this.show(this.who(p,q)+`<div class="ls">${L.map((l,i)=>`<div class="li ${mx&&t[i]?.length===mx?'win':''}">${esc(l.x)}<small>${tx('by',{n:this.nm(l.by)})}</small><div class="vs">${(t[i]||[]).map(z=>this.chip(z)).join('')}</div></div>`).join('')}</div>`);this.sfx('rev');
    const w=L.find((l,i)=>t[i]?.length===mx);this.com(Object.keys(v).some(z=>L[v[z].v]?.by===z)?'ego':'arte');if(w)this.album.push({tx:w.x,cap:q+' · '+p.n});await this.wait(7500)}
  async f_autor(){const q=this.L(this.q('autor'));this.show(obx('autor','mid')+this.title(q));
    const a=await this.ask({f:'autor',kind:'text',q,note:tx('hide'),max:70},55,4000),L=mix(Object.keys(a).filter(i=>(a[i].v||'').trim())).slice(0,3);if(L.length<2)return this.none();
    for(const id of L){if(this.toEnd)return;this.cero();const x=a[id].v.trim(),on=this.on();this.sei(id,q,x,3);
      this.show(`<p class="qs">${esc(q)}</p><blockquote class="li quo">${esc(x)}</blockquote><div class="wallp" ${ancho(on.length,7)}>${on.map(p=>this.photo(p.id)).join('')}</div>`);if(!VOZ.pack().length)this.lq={k:'x'};
      const v=await this.ask({f:'autor',kind:'pick',q:'«'+x+'»',say:x+'. '+tx('wrote'),note:tx('wrote'),joker:1,only:on.filter(p=>p.id!==id).map(p=>p.id)},20),t=this.tally(v);
      const ok=(t[id]||[]).length,N=Object.keys(v).length;for(const i in v)if(v[i].v===id){this.add(i,100,v[i].j);this.count(i,'know')}else this.add(id,40);this.count(id,'open',ok);if(N-ok)this.count(id,'lie',N-ok);
      this.show(`<blockquote class="li quo">${esc(x)}</blockquote><div class="wallp rev" ${ancho(this.rv(on,t,id).length,8.6)}>${this.rv(on,t,id).map(p=>this.photo(p.id,{cls:p.id===id?'win':t[p.id]?'':'dim',x:`<div class="vs">${(t[p.id]||[]).map(i=>this.chip(i,v[i].j)).join('')}</div>`})).join('')}</div>`);this.sfx('rev');
      if(N)ok?ok===N?this.com('todos'):this.com('letra'):this.com('nadie');this.album.push({tx:x,cap:q+' · '+this.p(id)?.n});await this.wait(5500)}}
  // Telepatía: todos escriben unha palabra; puntúa coincidir
  async f_telepa(){const q=this.L(this.q('telepa'));this.show(obx('telepa','mid')+this.title(q,tx('telN')));
    const a=await this.ask({f:'telepa',kind:'text',q,note:tx('telN'),max:26},28,3500);
    const G={};for(const i in a){const x=(a[i].v||'').trim();if(!x)continue;const k=raiz(x);(G[k]=G[k]||{x,by:[]}).by.push(i)}
    const L=Object.values(G).sort((x,y)=>y.by.length-x.by.length);if(!L.length)return this.none();const mx=L[0].by.length;
    L.forEach(l=>l.by.forEach(i=>{if(l.by.length>1){this.add(i,Math.min(250,(l.by.length-1)*60));this.count(i,'know')}}));
    this.show(this.title(q)+`<div class="tl ${L.length>8?'p':''}">${L.map((l,i)=>`<div class="tb ${l.by.length>1?l.by.length===mx?'win':'xx':'dim1'}" style="--d:${i*.12}s;--z:${(1+Math.min(4,l.by.length-1)*.28).toFixed(2)}"><strong>${esc(l.x)}</strong><div class="vs">${l.by.map(i=>this.chip(i)).join('')}</div></div>`).join('')}</div>`);this.sfx('rev');this.com(mx>1?'telep':'notel');await this.wait(6500)}
  // Ti ou eu: dúas persoas contestan por separado e o resto adiviña o que dirán
  async f_tieu(){this.tn=this.tn||{};const pr=mix(this.on()).sort((a,b)=>(this.tn[a.id]||0)-(this.tn[b.id]||0)).slice(0,2);if(pr.length<2)return this.none();pr.forEach(p=>this.tn[p.id]=(this.tn[p.id]||0)+1);
    const q=this.L(this.q('tieu')),ids=pr.map(p=>p.id),duo=(f=()=>'',c=()=>'')=>`<div class="tu">${pr.map((p,i)=>this.photo(p.id,{cls:'big '+c(p,i),r:i?3:-3,x:f(p,i)})).join('<b class="ou">'+['ou','o','o','ala'][LG]+'</b>')}</div>`;
    this.show(this.title(q,tx('guess2',{a:esc(pr[0].n),b:esc(pr[1].n)}))+duo());
    const a=await this.ask({f:'tieu',kind:'opts',q,opts:[pr[0].n,pr[1].n,tx('noagree')],mine:{[ids[0]]:[2],[ids[1]]:[2]},duo:ids,note:tx('guess2',{a:pr[0].n,b:pr[1].n}),me:tx('youtwo'),joker:1},22);
    if(!a[ids[0]]||!a[ids[1]])return this.none();const x=a[ids[0]].v,y=a[ids[1]].v,ok=x===y,v=ok?x:2,t=this.tally(a),pub=k=>(t[k]||[]).filter(i=>!ids.includes(i));
    if(ok)ids.forEach(i=>{this.add(i,100);this.count(i,'know')});pub(v).forEach(i=>{this.add(i,100,a[i].j);this.count(i,'know')});if(ok)this.sei(ids[v],pr[0].n+' + '+pr[1].n,q,1.5);
    this.show(this.title(q)+duo((p,i)=>`<p class="di">${tx('saysT',{n:esc(pr[a[p.id].v].n)})}</p><div class="vs">${pub(i).map(z=>this.chip(z,a[z].j)).join('')}</div>`,(p,i)=>ok&&i===v?'win':'')+`<div class="op ${ok?'':'win'} nc">${tx('noagree')}<div class="vs">${pub(2).map(z=>this.chip(z,a[z].j)).join('')}</div></div>`,'g');this.sfx('rev');this.com(ok?'par':'nopar');await this.wait(6800)}
  // Do meu carrete: cadaquén ensina unha foto do seu móbil e hai que adiviñar de quen é
  async f_carrete(){const q=this.L(this.q('carrete'));this.show(obx('carrete','mid')+this.title(q,tx('galH')));
    const a=await this.ask({f:'carrete',kind:'gal',q},58,7000),L=mix(Object.keys(a).filter(i=>a[i].v)).slice(0,4);if(!L.length)return this.none();
    for(const id of L){if(this.toEnd)return;this.cero();const img=a[id].v,on=this.on(),im=await loadImg(img),R=Math.max(.6,Math.min(1.6,im.width/im.height)),W=Math.min(26,20*R),pan=(w,g)=>this.show(`<div class="cr"><div style="--iw:${W.toFixed(1)}em">${this.pic(img,{ar:R.toFixed(3),r:-1.5,cap:esc(q)})}</div><div>${g?'':`<h1 class="q">${tx('whoseP')}</h1>`}<div class="wallp" ${grella(w.length,1,g?22:16,g?3.4:1.9,26)}>${w.map(p=>this.photo(p.id,g?g(p):{})).join('')}</div></div></div>`,'c');
      pan(on);const v=await this.ask({f:'carrete',kind:'pick',q:tx('whoseP'),note:q,joker:1,only:on.filter(p=>p.id!==id).map(p=>p.id)},20),t=this.tally(v),ok=(t[id]||[]).length,N=Object.keys(v).length;
      for(const i in v)if(v[i].v===id){this.add(i,100,v[i].j);this.count(i,'know')}else this.add(id,40);this.count(id,'open',ok);
      pan(this.rv(on,t,id),p=>({cls:p.id===id?'win':t[p.id]?'':'dim',x:`<div class="vs">${(t[p.id]||[]).map(i=>this.chip(i,v[i].j)).join('')}</div>`}));this.sfx('rev');
      if(N&&ok===N)this.com('todos');else if(N&&!ok)this.com('nadie');else this.com('carre');this.album.push({img,pv:1,ar:R.toFixed(3),n:ok,cap:q+' · '+this.p(id)?.n});await this.wait(6000)}}
  subjSoft(){this.so=this.so||{};const p=mix(this.on()).sort((a,b)=>(this.so[a.id]||0)-(this.so[b.id]||0))[0];this.so[p.id]=(this.so[p.id]||0)+1;return p}
  async f_cara(){const q=this.L(this.q('cara')),on=this.on();
    this.show(this.title(q)+`<p class="lv">${tx('live')}</p><div class="wallp live" ${grella(on.length,1,17.5)}>${on.map(p=>`<div data-l="${p.id}">${this.photo(p.id)}</div>`).join('')}</div>`,'g');
    const pr=this.ask({f:'cara',kind:'photo',q},24,6000);this.onlive=(id,img)=>{const e=this.st.querySelector(`[data-l="${id}"] .im`);if(e)e.innerHTML=`<img src="${img}" alt="">`};
    const a=await pr;await this.gallery(q,Object.keys(a).filter(i=>a[i].v).map(i=>({by:[i],img:a[i].v,cap:q})),true)}
  // vota entre imaxes; names: vese de quen é cada unha antes de votar
  // pódese votar calquera imaxe, tamén a propia: no resultado vese quen votou a quen. grupo: debuxos feitos entre varios
  // antes de votar, cada imaxe sae soa e en grande o mesmo tempo; despois todas xuntas, tan grandes como caiban. No móbil vótase vendo as imaxes
  async gallery(q,G,names,grupo,vistas){if(G.length<2)return this.none();if(!names)G=mix(G);const n=G.length,ar=G[0].ar,AR=ar?.5:1,Lt=i=>String.fromCharCode(65+i),cap=g=>names?this.nm(g.by[0]):g.t?esc(g.t):'';
    if(!vistas)for(let i=0;i<n&&!this.toEnd&&!this.skip;i++){const g=G[i];this.show(`<div class="solo">${this.pic(g.img,{l:Lt(i),ar,cap:cap(g),r:i%2?1.2:-1.2})}<p class="cta">${G.map((_,j)=>`<i class="${j===i?'on':''}"></i>`).join('')}</p></div>`);this.sfx('pop');await this.wait(n>7?1900:2400)}
    if(this.toEnd)return;
    this.show(this.title(q)+`<div class="wallp gal" ${grella(n,AR,20,cap(G[0])?1.9:.4)}>${G.map((g,i)=>this.pic(g.img,{l:Lt(i),ar,cap:cap(g),r:0})).join('')}</div>`,'g');this.sfx('rev');
    const own={};if(!grupo)G.forEach((g,i)=>g.by.forEach(b=>(own[b]=own[b]||[]).push(i)));
    const pr=this.ask({f:'gal',kind:'opts',let:1,th:n,ar:ar?.5:1,q,opts:G.map((g,i)=>names?this.p(g.by[0])?.n||'?':g.t||''),own,note:tx('best')},30),k=this.scr.k;
    Promise.all(G.map(g=>peq(g.img,ar?190:300).catch(()=>null))).then(async X=>{if(this.scr.k!==k)return;this.th=X;for(const l of paquetes(X.map((x,i)=>[i,x]))){if(this.scr.k!==k)return;this.bus.all({t:'ths',k,l});await new Promise(r=>setTimeout(r,250))}});
    const v=await pr;this.th=null;const t=this.tally(v),mx=Math.max(0,...Object.values(t).map(x=>x.length)),filas=Math.max(1,...Object.values(t).map(x=>Math.ceil(x.length/2)));
    G.forEach((g,i)=>g.by.forEach(b=>{const n=(t[i]||[]).length;this.add(b,n*(g.by.length>1?50:80));this.count(b,'art',n)}));
    // no resultado, con moitas imaxes, saen só as máis votadas (ata 6) para que se vexan ben
    const R=n>6&&mx?G.map((_,i)=>i).filter(i=>t[i]).sort((a,b)=>t[b].length-t[a].length).slice(0,6).sort((a,b)=>a-b):G.map((_,i)=>i);
    this.show(this.title(q)+`<div class="wallp gal" ${grella(Math.max(3,R.length),AR,20,1.9+Math.min(3,filas)*1.5)}>${R.map(i=>[G[i],i]).map(([g,i])=>this.pic(g.img,{ar,r:0,cls:mx&&t[i]?.length===mx?'win':'',cap:g.by.map(b=>this.nm(b)).join(' + '),x:`<div class="vs">${(t[i]||[]).map(z=>this.chip(z)).join('')}</div>`})).join('')}</div>`,'g');this.sfx('rev');
    G.forEach((g,i)=>this.album.push({img:g.img,ar:g.ar,n:(t[i]||[]).length,cap:g.cap+' · '+g.by.map(b=>this.p(b)?.n).join(' + ')}));this.com(!grupo&&Object.keys(v).some(z=>G[v[z].v]?.by.includes(z))?'ego':'arte');await this.wait(8000)}
  async faceOf(p){return p.face||(p.gen=p.gen||iniFace(p))}
  async f_pinta(){const q=this.L(this.q('pinta')),on=mix(this.on()),imgs={},tg={};for(let i=0;i<on.length;i++){const o=on[(i+1)%on.length];tg[on[i].id]=o;imgs[on[i].id]=await this.faceOf(o)}
    this.show(this.title(q)+`<div class="wallp" ${ancho(on.length,9.4)}>${on.map(p=>this.photo(p.id)).join('')}</div>`);
    const a=await this.ask({f:'pinta',kind:'paint',q,imgs},80,9000);
    await this.gallery(q,on.filter(p=>a[p.id]?.v).map(p=>({by:[p.id],img:a[p.id].v,cap:q,t:tg[p.id].n})))}
  async f_relevo(){const on=mix(this.on()),n=on.length,sh=[];for(const p of on)sh.push({p,img:await this.faceOf(p),by:[]});
    const R=Math.min(3,n-1);for(let r=0;r<R&&!this.toEnd;r++){const q=this.L(this.q('relevo')),imgs={},m={};
      on.forEach((p,i)=>{const s=sh[(i+r+1)%n];m[p.id]=s;imgs[p.id]=s.img});
      this.show(this.title(q)+`<p class="lv">${tx('live')}</p><div class="wallp live" ${grella(sh.length,1,17.5)}>${sh.map((s,i)=>`<div data-s="${i}">${this.pic(s.img,{r:s.p.r,cap:this.nm(s.p.id)})}</div>`).join('')}</div>`,'g');
      const pr=this.ask({f:'relevo',kind:'paint',q,note:tx('over'),imgs,live:1},50,9000);
      this.onlive=(id,img)=>{const e=this.st.querySelector(`[data-s="${sh.indexOf(m[id])}"] img`);if(e)e.src=img};
      const a=await pr;for(const id in a)if(a[id].v&&m[id]){m[id].img=a[id].v;m[id].by.push(id)}}
    await this.gallery(FASES.relevo.n[LG],sh.filter(s=>s.by.length).map(s=>({by:s.by,img:s.img,t:s.p.n,cap:s.p.n})),false,true)}
  async f_cadaver(){const on=mix(this.on()),n=on.length,C=on.map(()=>({s:[],by:[]}));const name=FASES.cadaver.n[LG];
    for(let r=0;r<3&&!this.toEnd;r++){const q=TX.part[LG][r],imgs={},m={};this.lq={k:'parte_'+r};
      for(let i=0;i<n;i++){const c=C[(i+r)%n];m[on[i].id]=c;if(r&&c.s[r-1])imgs[on[i].id]=await tail(c.s[r-1])}
      this.show(this.title(q,r<2?tx('edge'):'')+`<div class="cad">${[0,1,2].map(i=>`<i class="${i<r?'ok':i===r?'now':''}"></i>`).join('')}</div>`);
      const a=await this.ask({f:'cadaver',kind:'paint',q,note:r<2?tx('edge'):'',strip:1,part:r,imgs:r?imgs:null},65,9000);
      for(const id in a)if(a[id].v&&m[id]){m[id].s[r]=a[id].v;m[id].by.push(id)}}
    const G=[];for(const c of C)if(c.by.length){const w=await join3(c.s);G.push({by:[...new Set(c.by)],img:w,ar:'1/2',cap:name});}
    for(const g of G){if(this.toEnd)break;this.show(`<div class="unr">${this.pic(g.img,{ar:'1/2',r:0,cls:'roll'})}</div>`);this.sfx('roll');await this.wait(5200)}
    if(this.toEnd)return;await this.gallery(name,G,false,true,true)}
  async fin(){this.lu=null;this.toEnd=false;this.skip=false;this.dbl=false;this.bg('album');const o=[...this.P].sort((a,b)=>b.s-a.s),top=k=>{const s=this.stat[k]||{},b=Object.keys(s).sort((x,y)=>s[y]-s[x])[0];return b&&s[b]?b:null};
    this.scr={k:this.scr.k+1,kind:'look'};this.push();this.sfx('intro');
    this.show(`<div class="intro"><h1>${tx('end')}</h1></div>`);this.com('fin','',300);try{sessionStorage.removeItem('dqvs-partida')}catch(e){}await this.wait(4500);if(this.dead)return;
    const aw=['know','lie','art','star','open'].map(k=>[k,top(k)]).filter(x=>x[1]&&this.p(x[1]));
    // resumo: unha cousa de cada persoa
    const sb=o.filter(p=>this.sab?.[p.id]?.length).map(p=>[p,[...this.sab[p.id]].sort((a,b)=>b.w-a.w)[0]]);
    if(sb.length>1){this.cero();this.show(`<h2>${tx('learn')}</h2><div class="sab n${sb.length>8?3:2} ${sb.length>6?'p':''}">${sb.map(([p,x],i)=>`<div class="sb1" style="--d:${.4+i*.5}s">${this.photo(p.id,{nn:1,r:i%2?2:-2})}<p><b>${esc(p.n)}</b><small>${esc(x.q)}</small><strong>${esc(x.a)}</strong></p></div>`).join('')}</div>`);
      sb.forEach(([p,x])=>this.album.push({tx:x.a,cap:x.q+' · '+p.n}));this.com('apren','',200);await this.wait(5500+sb.length*1500);if(this.dead)return}
    this.bg('rank');for(const[k,id]of aw){VOZ.say('premio_'+k,tx('aw_'+k)+(VOZ.pack().length?'':': '+this.p(id).n));this.show(`<div class="duo one">${this.photo(id,{cls:'big win'})}</div><h1 class="q">${tx('aw_'+k)}</h1>`);this.sfx('rev');await this.wait(3800);if(this.dead)return}
    this.show(`<div class="pod">${[1,0,2].map(i=>o[i]?`<div class="pp p${i}">${this.photo(o[i].id,{cls:i?'':'win'})}<div style="--c:${o[i].c}"><b>${i+1}</b><em>${o[i].s}</em></div></div>`:'').join('')}</div>`);this.sfx('fan');await this.wait(8000);if(this.dead)return;
    this.ph='end';this.bg('album');this.recordos(o);this.com('adeus');this.foot();this.push();this.corner();
    this.show(`<div class="alb"><h2>${tx('album')}</h2>${this.demo||!this.album.some(a=>a.img&&!a.pv)?'':`<button class="btn sv">${tx('save')}</button>`}<div class="roller"><div class="rin">${this.album.map(a=>a.img?this.pic(a.img,{ar:a.ar,cap:esc(a.cap)}):`<div class="li"><b>${esc(a.tx)}</b><small>${esc(a.cap)}</small></div>`).join('')||''}</div></div>
      <div class="rk mini">${o.map((p,i)=>`<div class="rr" style="--c:${p.c}"><b>${i+1}. ${esc(p.n)}</b><em>${p.s}</em></div>`).join('')}</div></div>`);
    const s=this.st.querySelector('.sv');if(s)s.onclick=()=>this.saveAlbum();
    const r=this.st.querySelector('.roller');let d=1;const ai=setInterval(()=>{if(!r.isConnected){clearInterval(ai);return}r.scrollLeft+=d;if(r.scrollLeft<=0)d=1;if(r.scrollLeft+r.clientWidth>=r.scrollWidth-2)d=-1},30)}
  async saveAlbum(){const A=this.album.filter(a=>a.img&&!a.pv),n=Math.ceil(Math.sqrt(A.length*1.3)),W=420,H=500,c=document.createElement('canvas'),R=Math.ceil(A.length/n);c.width=n*W;c.height=R*H+130;const x=c.getContext('2d');
    x.fillStyle='#E3006D';x.fillRect(0,0,c.width,c.height);x.fillStyle='#fff';x.font='60px "DQ Cabeceira",sans-serif';x.fillText('De quen vés sendo',30,90);
    for(let i=0;i<A.length;i++){const im=await loadImg(A[i].img),X=i%n*W+20,Y=(i/n|0)*H+130;x.fillStyle='#fff';x.fillRect(X,Y,W-40,H-30);const s=Math.min(360/im.width,400/im.height);x.drawImage(im,X+(380-im.width*s)/2,Y+10,im.width*s,im.height*s);x.fillStyle='#2B1140';x.font='18px "DQ Texto",sans-serif';x.fillText(A[i].cap.slice(0,44),X+12,Y+445,356)}
    c.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='de-quen-ves-sendo.jpg';a.click()},'image/jpeg',.88)}
  // ---- son
  sfx(k){if(this.mute)return;try{const A=this.ac=this.ac||MUS.ctx()||new(window.AudioContext||window.webkitAudioContext)();if(A.state==='suspended'){A.resume();}
    const n=(f,t,d,ty='triangle',v=.12)=>{const o=A.createOscillator(),g=A.createGain(),T=A.currentTime+t;o.type=ty;o.frequency.setValueAtTime(f,T);g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(v,T+.012);g.gain.exponentialRampToValueAtTime(.0001,T+d);o.connect(g).connect(A.destination);o.start(T);o.stop(T+d+.02)};
    ({in:()=>[392,587].forEach((f,i)=>n(f,i*.09,.25)),campa:()=>{n(392,0,1.6,'sine',.2);n(784,0,1.1,'sine',.1);n(1050,0,.7,'triangle',.05)},pop:()=>n(520+Math.random()*300,0,.1,'sine',.1),tic:()=>{n(1175,0,.09,'square',.09);n(587,0,.12,'triangle',.14)},aviso:()=>[0,.17,.34].forEach((t,i)=>{n(i<2?784:1047,t,i<2?.16:.5,'triangle',.22);n(i<2?1568:2093,t,i<2?.1:.3,'sine',.07)}),tope:()=>{n(196,0,.7,'triangle',.26);n(147,.02,.9,'sine',.24);n(392,0,.25,'square',.05)},intro:()=>[262,330,392,523].forEach((f,i)=>n(f,i*.1,.35)),rev:()=>[523,659,784,1047].forEach((f,i)=>n(f,i*.06,.5)),roll:()=>[...Array(9)].forEach((_,i)=>n(220+i*30,i*.45,.12,'square',.03)),fan:()=>[523,523,523,698,880,784,880,1047].forEach((f,i)=>n(f,[0,.14,.28,.42,.7,.98,1.120,1.260][i],i>6?1.2:.3))})[k]?.()}catch(e){}}
  kill(){this.dead=true;MUS.fin();VOZ.stop();clearInterval(this.iv);this.bus.off()}
}
// imaxes auxiliares
async function peq(src,W){const i=await loadImg(src),c=document.createElement('canvas');c.width=W;c.height=Math.round(W*i.height/i.width);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,c.height);x.drawImage(i,0,0,W,c.height);return c.toDataURL('image/jpeg',.68)}
async function mini(src,W){const i=await loadImg(src);return square(i,i.width,i.height,W).toDataURL('image/jpeg',.7)}
const iniFace=p=>caraJPG(azar(semente(p.id)));
async function tail(s){const i=await loadImg(s),c=document.createElement('canvas'),h=Math.round(i.height*.075);c.width=i.width;c.height=h;c.getContext('2d').drawImage(i,0,i.height-h,i.width,h,0,0,i.width,h);return c.toDataURL('image/jpeg',.8)}
async function join3(s){const c=document.createElement('canvas');c.width=480;c.height=960;const x=c.getContext('2d');x.fillStyle='#fffdf8';x.fillRect(0,0,480,960);for(let i=0;i<3;i++)if(s[i])x.drawImage(await loadImg(s[i]),0,i*320,480,320);return jpg(c,2e5)}
