const XIR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9a8 8 0 0 1 14-3l2 2M20 3v5h-5M20 15a8 8 0 0 1-14 3l-2-2M4 21v-5h5"/></svg>';
const IC={back:'<svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
const XURO='<svg class="xu" viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="#2B1140" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"><path d="M16 27V13M23 25V8M30 26V11M36 28V18M16 27v7q0 8 10 8t10-9v-6M15 34L8 26"/></g><g fill="none" stroke="#F2BC94" stroke-width="7.500" stroke-linecap="round" stroke-linejoin="round"><path d="M16 27V13M23 25V8M30 26V11M36 28V18M15 34L8 26"/><path d="M17 28v6q0 7 9 7t9-8v-5M24 30v5"/></g></svg>';
const OLLO='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M3 24q21-27 42 0-21 27-42 0z" fill="#fff"/><circle cx="24" cy="24" r="9" fill="#C22B6B"/><circle cx="24" cy="24" r="4" fill="#2B1140"/></svg>';
/* O móbil: pinta o que a tele lle pide. Só se redebuxa cando cambia a pregunta. */
const dentro=v=>{try{if(v==null)return sessionStorage.getItem('dqvs-en');sessionStorage.setItem('dqvs-en',v)}catch(e){return''}};
class Mobil{
  constructor(root,mkbus,id,o={}){Object.assign(this,{root,id,demo:!!o.demo,onout:o.onout,faces:{},imgs:{},n:'',face:null,s:null});
    try{this.n=localStorage.getItem('dqvs-nome')||'';this.face=localStorage.getItem('dqvs-cara')}catch(e){}
    // sen foto nin debuxo, tócache un personaxe ao chou
    this.bo=memCara()||azar();this.auto0=!this.face||(()=>{try{return localStorage.getItem('dqvs-tipo')==='b'}catch(e){return false}})();gardaCara(this.bo);
    root.innerHTML='<div class="mo"><div class="hd"></div><div class="bd"></div></div>';this.hd=root.querySelector('.hd');this.bd=root.querySelector('.bd');this.mo=root.querySelector('.mo');
    this.liga=()=>{this.bus=mkbus(m=>this.msg(m),ok=>{if(ok&&this.in)this.hi();this.netok=ok;this.lost()})};this.liga();
    this.iv=setInterval(()=>this.tick(),250);this.vis=()=>{if(!document.hidden&&this.in)this.hi()};document.addEventListener('visibilitychange',this.vis);
    if(!this.demo){try{history.pushState({dq:1},'')}catch(e){}this.pop=()=>{try{history.pushState({dq:1},'')}catch(e){}if(this.volta)this.volta();else if(!this.in&&o.sair)o.sair()};addEventListener('popstate',this.pop)}
    this.sair=o.sair;this.sala=o.sala||'';this.join();
    // se o navegador recarga a páxina a media partida, volve entrar só
    if(this.sala&&this.n&&dentro()===this.sala)this.$('.go').click()}
  $(s){return this.bd.querySelector(s)}
  hi(){return this.bus.send({t:'hi',id:this.id,n:this.n,face:this.face,pe:this.pe})}
  fondo(){const s=this.in&&this.s;pintaFondo(this.mo,s?s.cu:'',s?s.sk||'b':'b',s?s.lu:null)}
  me(){return this.s?.pl.find(p=>p.id===this.id)}
  col(){this.mo.style.setProperty('--c',this.me()?.c||'#F7C331')}
  // ---- entrada
  join(){this.stop();this.key='join';this.volta=null;this.hd.innerHTML='';this.fondo();this.bd.className='bd join';
    this.bd.innerHTML=`<label for="nm">${tx('name')}</label><input id="nm" maxlength="14" autocomplete="off" value="${esc(this.n)}">
      <div class="fc ft"><div class="im">${this.auto0?cara(this.bo):`<img src="${this.face}" alt="">`}</div>${this.auto0?`<button class="dado" aria-label="${tx('dado')}">${DADO}</button>`:''}</div>
      <div class="row tr"><button class="btn alt" data-a="b">${tx('bone')}</button><button class="btn alt" data-a="s">${tx('photo')}</button><button class="btn alt" data-a="d">${tx('drawing')}</button></div><p class="err"></p><button class="btn go">${tx('join')}</button>`;
    const nm=this.$('#nm');nm.oninput=()=>this.n=nm.value;
    this.$('[data-a=b]').onclick=()=>this.cara(2);const dd=this.$('.fc .dado');if(dd)dd.onclick=()=>{this.bo=azar();gardaCara(this.bo);this.$('.fc .im').innerHTML=cara(this.bo)};this.$('[data-a=s]').onclick=()=>this.cara(0);this.$('[data-a=d]').onclick=()=>this.cara(1);
    this.$('.go').onclick=async()=>{this.n=nm.value.trim();if(!this.n){nm.focus();return}try{localStorage.setItem('dqvs-nome',this.n)}catch(e){}
      if(this.auto0){try{this.setFace(await caraJPG(this.bo),'b')}catch(e){}}this.in=true;this.key='';this.wait(tx('loading'));dentro(this.sala);await this.hi();wake();
      setTimeout(()=>{if(!this.s&&!this.dead){this.in=false;dentro('');this.join();this.$('.err').textContent=this.netok===false?tx('nonet'):tx('nosala')}},7000);if(this.me())this.render(true)}}
  // facer a túa cara: foto ou debuxo, coas dúas á man e sempre con volta atrás
  cara(modo){this.key='cara';this.stop();this.volta=()=>this.join();this.bd.className='bd '+(modo?'pn':'ca');
    this.bd.innerHTML=`<div class="bar"><button class="bk" aria-label="${tx('back')}">${IC.back}<span>${tx('back')}</span></button>${this.tabs(modo,1)}</div><div class="zo"></div>`;
    this.$('.bk').onclick=()=>this.join();this.tabw(m=>this.cara(m));
    const fin=v=>mini(v,480).then(f=>{this.setFace(f);this.join()});if(modo===2){this.bd.className='bd cr2';new Creador(this.$('.zo'),this.bo,o=>{this.bo=o;this.auto0=true;this.join()});return}modo?this.lenzo(fin):this.cam(fin)}
  tabs(m,b){return`<div class="seg tb">${(b?[[2,'bone'],[0,'photo'],[1,'drawing']]:[[0,'photo'],[1,'drawing']]).map(([i,t])=>`<button data-m="${i}" class="${i===m?'on':''}" aria-pressed="${i===m}">${tx(t)}</button>`).join('')}</div>`}
  tabw(f){this.$('.tb').onclick=e=>{const m=e.target.dataset.m;if(m==null||e.target.classList.contains('on'))return;if(this.pt?.strokes>0)this.bor=this.pt.out();f(+m)}}
  // lenzo solto: se xa debuxaras algo e volves, segue aí
  lenzo(cb,live){const z=this.$('.zo');z.innerHTML=`<div class="pnt"></div><button class="btn go">${tx('done')}</button>`;this.pt=new Pintar(z.querySelector('.pnt'),{base:this.bor||null});
    const f=()=>{if(this.key==='cara'&&!this.bor&&!(this.pt.strokes>0)){this.join();return}const v=this.pt.out();this.bor=v;cb(v)};this.auto=f;z.querySelector('.go').onclick=f;if(live)this.lvf=()=>{if(!this.pt?.dirty)return null;this.pt.dirty=false;return this.pt.mini(150)}}
  setFace(v,t='f'){this.face=v;this.auto0=t==='b';try{localStorage.setItem('dqvs-cara',v);localStorage.setItem('dqvs-tipo',t)}catch(e){}}
  stop(){if(this.pt){this.pt.end();this.pt=null}if(this.fx){this.fx.end();this.fx=null}if(this.str){this.str.getTracks().forEach(t=>t.stop());this.str=null}this.auto=null;this.lvf=null}
  // ---- cámara: vista previa con espellos deformantes; tras disparar aínda se poden cambiar
  async cam(cb,live,tras=false){const k=this.key,z=this.$('.zo');
    z.innerHTML=`<div class="view"><p class="pvc">${tx('prC')}</p><p class="tip">${tx('touchfx')}</p></div><div class="ef">${DEF.map((d,i)=>`<button data-d="${i}">${d[LG]}</button>`).join('')}</div><div class="ef fi">${FIL.map((d,i)=>`<button data-f="${i}">${d[LG]}</button>`).join('')}</div><div class="pe"></div>`;
    const V=z.querySelector('.view'),F=this.fx=new Efectos(480);V.prepend(F.c);if(!F.g)z.querySelectorAll('.ef,.tip').forEach(e=>e.remove());
    const u=()=>{z.querySelectorAll('[data-d]').forEach(b=>b.classList.toggle('on',+b.dataset.d===F.m));z.querySelectorAll('[data-f]').forEach(b=>b.classList.toggle('on',+b.dataset.f===F.f));const t=z.querySelector('.tip');if(t)t.classList.toggle('on',F.m>0&&F.m<12&&!this.tipd)};u();
    z.addEventListener('click',e=>{const b=e.target.closest('.ef button');if(!b)return;if(b.dataset.d!=null)F.m=+b.dataset.d;else F.f=+b.dataset.f;u();b.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})});
    F.c.style.touchAction='none';const mv=e=>{if(e.type==='pointermove'&&!e.buttons)return;const r=F.c.getBoundingClientRect();F.p=[Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),Math.min(1,Math.max(0,(e.clientY-r.top)/r.height))];if(F.m){this.tipd=1;u()}};F.c.onpointerdown=F.c.onpointermove=mv;
    const loop=()=>{if(this.fx!==F)return;F.ok=F.draw()||F.ok;F.raf=requestAnimationFrame(loop)};loop();
    const pe=z.querySelector('.pe'),out=()=>{F.draw();return jpg(F.img(480),7e4)};
    const xa=()=>{pe.innerHTML=`<div class="row"><button class="btn alt re">${tx('again2')}</button><button class="btn go ok">${tx('send')}</button></div>`;this.auto=()=>cb(out());
      pe.querySelector('.re').onclick=()=>{const m=F.m,f=F.f;this.stop();this.cam(cb,live,tras).then(()=>{});if(this.fx){this.fx.m=m;this.fx.f=f}};pe.querySelector('.ok').onclick=()=>{const v=out();this.stop();cb(v)};
      if(live)this.lvf=()=>F.img(150).toDataURL('image/jpeg',.5)};
    const file=()=>{F.c.hidden=true;const n=document.createElement('div');n.className='nc';n.innerHTML=`<p>${tx('camoff')}</p><label class="btn">${tx('opencam')}<input type="file" accept="image/*" capture="${tras?'environment':'user'}" hidden></label>`;V.append(n);
      n.querySelector('input').onchange=async e=>{const f=e.target.files[0];if(!f)return;const o=URL.createObjectURL(f),i=await loadImg(o).catch(()=>null);URL.revokeObjectURL(o);if(!i){n.querySelector('p').textContent=tx('malfoto');return}if(this.fx!==F)return;n.remove();F.c.hidden=false;F.src(square(i,i.naturalWidth,i.naturalHeight,720),false);xa()}};
    try{if(!navigator.mediaDevices?.getUserMedia)throw 0;const st=await navigator.mediaDevices.getUserMedia({video:{facingMode:tras?'environment':'user',width:{ideal:960},height:{ideal:960}},audio:false});
      if(this.key!==k||this.fx!==F){st.getTracks().forEach(t=>t.stop());return}
      this.str=st;const v=document.createElement('video');v.playsInline=v.muted=true;v.setAttribute('playsinline','');v.className='ov';V.append(v);v.srcObject=st;await v.play().catch(()=>{});const M=st.getVideoTracks()[0]?.getSettings?.().facingMode,mir=M?M==='user':!tras;F.src(v,mir);
      const xi=document.createElement('button');xi.className='xir';xi.setAttribute('aria-label',tx('xirar'));xi.innerHTML=XIR+`<span>${tx(tras?'caS':'caT')}</span>`;V.append(xi);xi.onclick=()=>{const m=F.m,f=F.f;this.stop();this.cam(cb,live,!tras);if(this.fx){this.fx.m=m;this.fx.f=f}};
      pe.innerHTML=`<button class="shut" aria-label="${tx('shoot')}"></button>`;
      pe.firstChild.onclick=()=>{if(!v.videoWidth)return;const c=document.createElement('canvas'),q=Math.min(v.videoWidth,v.videoHeight),W=Math.min(720,q);c.width=c.height=W;c.getContext('2d').drawImage(v,(v.videoWidth-q)/2,(v.videoHeight-q)/2,q,q,0,0,W,W);F.src(c,mir);xi.remove();
        this.mo.classList.add('flash');setTimeout(()=>this.mo.classList.remove('flash'),250);if(this.str){this.str.getTracks().forEach(t=>t.stop());this.str=null}v.remove();xa()};
      this.pm('c','ok');this.auto=()=>{if(F.ok)cb(out())};if(live)this.lvf=()=>F.ok?F.img(150).toDataURL('image/jpeg',.5):null;
    }catch(e){this.pm('c','no');if(this.key===k&&this.fx===F)file()}}
  live(img,now){if(!img||(!now&&Date.now()-(this.ll||0)<1500))return;this.ll=Date.now();this.bus.send({t:'live',id:this.id,k:this.scr?.k,img:now?img:img},1)}
  // ---- mensaxes
  msg(m){if(this.dead||!m)return;
    if(m.t==='faces'){Object.assign(this.faces,m.f);for(const i in m.f)this.bd.querySelectorAll(`[data-f="${i}"]`).forEach(e=>e.innerHTML=`<img src="${m.f[i]}" alt="">`)}
    else if(m.t==='img'){this.imgs={[m.key]:m.img};if(this.wimg&&this.scr?.k===m.key)this.render(true)}
    else if(m.t==='th'){if(this.ths?.k!==m.k)this.ths={k:m.k,l:[]};this.ths.l[m.i]=m.img;if(this.scr?.k===m.k){const e=this.bd.querySelector(`.os [data-i="${m.i}"] .th`);if(e)e.innerHTML=`<img src="${m.img}" alt="">`}}
    else if(m.t==='ths')m.l.forEach(([i,img])=>this.msg({t:'th',k:m.k,i,img}));
    else if(m.t==='spy'){const e=this.$('.spy');if(e&&this.scr?.k===m.k){e.textContent=m.r.length?tx('spy1')+' '+m.r.map(x=>x[0]+' '+x[1]).join(', '):tx('spy0');if(m.r.length)this.$('.ey')?.remove()}}
    else if(m.t==='mis')this.misGot(m.m);else if(m.t==='rec'){this.rc=m.r;this.key='';if(this.s)this.render()}
    else if(m.t==='full'){this.in=false;dentro('');this.join()}
    else if(m.t==='st'){this.ls=Date.now();if(m.ph==='play'&&this.s?.ph!=='play')this.rc=null;this.s=m;if(m.lang!==LG&&!this.demo)setLG(m.lang);if(!this.in)return;
      if(!this.me()){if(Date.now()-(this.lh||0)>3000){this.lh=Date.now();this.hi()}return}
      this.end=Date.now()+m.left;this.lost();this.render();
      // ao sentarse, proba do móbil (unha vez; en plena pregunta non molesta)
      if(!this.pv&&!this.demo&&!m.ask){this.pv=1;if(m.cfg.foto||m.cfg.mic)this.probar()}}}
  lost(){const l=this.in&&this.s&&Date.now()-(this.ls||0)>13000;this.mo.classList.toggle('lost',!!l);this.mo.dataset.lost=tx('lost')}
  tick(){const n=Date.now();if(this.in&&n-(this.lpg||0)>9000){this.lpg=n;this.bus.send({t:'ping',id:this.id,k:this.scr?.k},1);this.lost()}
    // a tele fala cada 4 s: se leva 10 calada, a conexión morreu e faise outra
    if(this.in&&this.s&&!this.demo&&!document.hidden&&n-this.ls>10000&&n-(this.lr||0)>9000){this.lr=n;this.bus.off();novaRede();this.liga()}
    if(!document.hidden&&!this.demo&&n-(this.lv||0)>2000){this.lv=n;try{localStorage.setItem('dqvs-vivo',JSON.stringify([this.id,n]))}catch(e){}}
    if(!this.s||!this.in)return;const c=this.hd.querySelector('.clk'),pa=this.s.pa;if(pa)this.end+=250;const l=Math.max(0,Math.ceil((this.end-n)/1000));if(c){c.textContent=this.s.ask?l:'';const h=this.s.ask&&l<=10;c.classList.toggle('hot',h);if(h&&l===10&&this.hv!==this.scr?.k&&!this.snt&&!pa){this.hv=this.scr?.k;try{navigator.vibrate&&navigator.vibrate([90,60,90])}catch(e){}}}
    if(this.s.ask&&!pa&&!this.snt&&this.end-n<150&&this.auto){const a=this.auto;this.auto=null;a()}
    if(this.wimg&&this.scr?.th&&this.ths?.k===this.scr.k&&this.ths.l.filter(Boolean).length>=this.scr.th)this.wimg=0;
    if(this.wimg&&n-this.wimg>2500){this.wimg=n;this.bus.send({t:'need',id:this.id})}
    if(this.lvf&&n-(this.ll||0)>1500){const i=this.lvf();if(i)this.live(i)}}
  head(){const p=this.me(),v=this.s.vip===this.id&&this.s.ph==='play';this.hd.innerHTML=`<span class="av" data-f="${this.id}">${this.fimg(this.id)}</span><b>${esc(p.n)}</b><em>${this.s.ph==='play'?p.s:''}</em><span class="clk"></span>${this.mi&&this.s.ph==='play'?`<button class="ms" aria-label="${tx('misT')}">${obx('mision')}</button>`:''}${v?`<button class="vip" aria-label="menú"><svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="2.500"/><circle cx="12" cy="12" r="2.500"/><circle cx="19" cy="12" r="2.500"/></svg></button>`:''}`;this.misHd();this.pmB();
    if(v)this.hd.querySelector('.vip').onclick=()=>{let m=this.mo.querySelector('.menu');if(m){m.remove();return}m=document.createElement('div');m.className='menu';m.innerHTML=[['pause',this.s.pa?'resume':'pause'],['skip','skip'],['reset','volCfg'],['end','endg']].map(([a,k])=>`<button class="btn alt" data-a="${a}">${tx(k)}</button>`).join('');m.onclick=e=>{const x=e.target;if(x.dataset.a==='reset'&&!x.dataset.s){x.dataset.s=1;x.textContent=tx('volSi');return}if(e.target.dataset.a)this.bus.send({t:e.target.dataset.a,id:this.id});m.remove()};this.mo.append(m)}}
  fimg(id){const p=this.s?.pl.find(x=>x.id===id);return this.faces[id]?`<img src="${this.faces[id]}" alt="">`:`<b class="ini" style="background:${p?.c}">${esc(p?.n[0]||'?')}</b>`}
  wait(t,sub,k,cb){this.bd.className='bd wt';this.bd.innerHTML=`<div>${k&&OBX[k]?obx(k):''}<h2>${esc(t)}</h2>${sub?`<p>${esc(sub)}</p>`:''}${cb?`<button class="btn alt ch">${tx('change')}</button>`:''}</div><p class="gan" aria-live="polite"></p>`;this.gan();
    if(cb)this.$('.ch').onclick=cb}
  // o que gañaches nesta rolda
  gan(){const e=this.$('.gan'),p=this.me();if(!e||!p)return;const g=this.s.ask?0:p.g;if(e.dataset.g==g)return;e.dataset.g=g;e.textContent=g?(g>0?'+':'')+g:''}
  send(v,j){this.stop();this.snt=true;const k=this.scr.k,f=async()=>{const ok=await this.bus.send({t:'a',id:this.id,k,v,j});if(!ok&&this.scr.k===k)f()};f();try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}this.last={k,v};this.un=null;this.enviado()}
  enviado(){const c=this.scr;this.wait(tx('sent'),tx('look'),FASES[c.f]?c.f:c.o,c.kind==='uvas'?null:()=>{this.bus.send({t:'un',id:this.id,k:c.k});this.un=c.k;this.snt=false;this.render(true)})}
  render(force){const S=this.s,c=S.scr;this.col();
    if(S.ph==='lobby'||S.ph==='end'){const vip=S.vip===this.id,k='L'+S.ph+vip+LG+JSON.stringify([S.cfg,S.voz,S.plan,S.pl.filter(p=>p.on).map(p=>p.pc+p.pm)]);if(k===this.key)return;
      if(document.activeElement?.id==='oq'){return}this.key=k;this.scr=null;this.volta=null;this.fondo();this.head();return vip?this.vip():this.lob()}
    const key='P'+c.k+S.sk+S.lu;if(key===this.key&&!force){const p=this.me(),e=this.hd.querySelector('em');if(e)e.textContent=p.s;this.gan();return}
    this.stop();this.key=key;this.scr=c;this.wimg=0;const m=this.mo.querySelector('.menu');if(m)m.remove();if(S.ask&&!(c.only&&!c.only.includes(this.id))){this.probarF();this.mo.querySelector('.msh')?.remove()}this.head();this.misAbr();
    this.snt=S.done.includes(this.id)&&this.un!==c.k;
    const f=FASES[c.f],ob=f?c.f:c.o;this.fondo(ob);this.volta=null;
    if(this.snt&&S.ask)return this.enviado();
    if(!S.ask||c.kind==='look'||(c.only&&!c.only.includes(this.id)))return c.lg?this.wait(LUG[c.lg].n[LG],LUG[c.lg].f[LG]):this.wait(f&&c.kind==='look'?f.n[LG]:tx('look'),f&&c.kind==='look'?f.h[LG]:'',ob);
    this['k_'+c.kind](c)}
  lob(){const S=this.s,v=S.pl.find(p=>p.id===S.vip);this.bd.className='bd lb';this.bd.innerHTML=`${VECINA()}<p>${S.ph==='end'?tx('end'):tx('vipW',{n:esc(v?.n||'')})}</p>`+this.recH()+(S.ph==='end'?'<div class="pf"></div>':'')+this.ownH();if(S.ph==='end')propor(this.$('.pf'),this.n);this.ownB();this.recB()}
  ownH(){return this.demo||this.ow>1||this.s.ph==='end'?'':`<div class="own"><label for="oq">${tx('ownq')}</label><div class="row"><input id="oq" maxlength="80" placeholder="${tx('ownp')}"><button class="btn alt oqb">${tx('send')}</button></div><p class="okm"></p></div>`}
  ownB(){const b=this.$('.oqb');if(b)b.onclick=()=>{const i=this.$('#oq'),q=i.value.trim();if(q.length<6)return;this.ow=(this.ow||0)+1;this.bus.send({t:'own',id:this.id,q});i.value='';i.blur();this.$('.okm').textContent=tx('ownok')}}
  vip(){const S=this.s,c=S.cfg,n=S.pl.filter(p=>p.on).length,set=o=>this.bus.send({t:'cfg',id:this.id,cfg:o}),b=(k,v,t)=>`<button data-k="${k}" data-v="${v}" class="${String(c[k])===String(v)?'on':''}">${t}</button>`;
    const no=k=>S.pl.some(p=>p.on&&p[k]==='no'),V={foto:c.foto&&!c.fcam&&no('pc'),mic:c.mic&&!c.fmic&&no('pm')};
    this.bd.className='bd vp';this.bd.innerHTML=`<h3>${tx('time')}</h3><div class="seg">${[10,15,30,45,60].map(m=>b('min',m,m+' min')).join('')}</div>
      <div class="seg two">${b('mode','ice',tx('ice'))}${b('mode','pals',tx('pals'))}</div>
      <h3>${tx('incl')}</h3><div class="seg tg">${[['foto','iPhoto'],['pint','iPaint'],['text','iWrite'],['mic','iMic'],['act','iAct'],['mis','iMis'],['mus','iMus'],...(S.voz?[['voz','iVoz']]:[])].map(([k,t])=>`<button data-g="${k}" class="${c[k]&&!V[k]?'on':''}" aria-pressed="${!!c[k]&&!V[k]}">${tx(t)}</button>`).join('')}</div>
      <div class="sel2">${[['tema','tEs',[['b','tB'],['a','tA'],['c','tC'],['mix','tMix']].map(([v,t])=>[v,tx(t)])],['lug','tLu',[['auto',tx('luAuto')],['nadal',tx('luNadal')],...LUOUT.concat(LUNADAL).map(k=>[k,LUG[k].n[LG]]),['non',tx('luNon')]]]].map(([k,t,O])=>`<label><small>${tx(t)}</small><select data-s="${k}">${O.map(([v,n])=>`<option value="${v}" ${c[k]===v?'selected':''}>${esc(n)}</option>`).join('')}</select></label>`).join('')}</div>
      <p class="pln">${V.foto||V.mic?tx(V.foto&&V.mic?'vtA':V.foto?'vtF':'vtM'):n<3?tx('need3'):S.plan?tx('plan',{b:S.plan.b,m:S.plan.min})+(S.plan.turns?'. '+tx('turns',{k:S.plan.turns===1?tx('once'):tx('times',{n:S.plan.turns})}):''):''}</p>
      ${this.recH()}<button class="btn go" ${n<3?'disabled':''}>${tx(S.ph==='end'?'again':'start')}</button>${this.ownH()}`;
    this.bd.querySelectorAll('[data-k]').forEach(e=>e.onclick=()=>set({[e.dataset.k]:e.dataset.k==='min'?+e.dataset.v:e.dataset.v}));
    this.bd.querySelectorAll('[data-s]').forEach(e=>e.onchange=()=>set({[e.dataset.s]:e.value}));this.recB();this.bd.querySelectorAll('[data-g]').forEach(e=>e.onclick=()=>{const g=e.dataset.g,f=g==='foto'?'fcam':g==='mic'?'fmic':0;set(V[g]?{[f]:true}:{[g]:!c[g],...(f?{[f]:false}:{})})});
    this.$('.go').onclick=()=>this.bus.send({t:'start',id:this.id});this.ownB()}
  // ---- respostas
  q(c){const me=c.who===this.id||c.duo?.includes(this.id);return`<div class="qq">${c.note||me&&c.me?`<p class="nt ${me&&c.me?'mine':''}">${esc(me&&c.me?c.me:c.note)}</p>`:''}${c.q?`<h2>${esc(c.q)}</h2>`:''}${c.priv?.[this.id]?`<p class="pv">${c.pl?`<small>${esc(c.pl)}</small>`:''}${esc(c.priv[this.id])}</p>`:''}</div>`}
  // comodíns: dúas tarxetas co que fan escrito
  ft(c){const p=this.me(),ok=c.joker&&c.who!==this.id&&!c.duo?.includes(this.id),j=ok&&p.j>0,e=ok&&p.e>0;this.jk=false;
    return`<p class="spy" aria-live="polite"></p>${j||e?`<div class="cms">${j?`<button class="cm jo" aria-pressed="false">${XURO}<span><b>${tx('joker')}</b><small>${tx('jokerH')}</small></span><i>${p.j}</i></button>`:''}${e?`<button class="cm ey">${OLLO}<span><b>${tx('spyT')}</b><small>${tx('spyH')}</small></span><i>${p.e}</i></button>`:''}</div>`:''}<div class="fo"><button class="btn go" disabled>${tx('send')}</button></div>`}
  fb(get){const j=this.$('.jo'),g=this.$('.go'),y=this.$('.ey');if(y)y.onclick=()=>this.bus.send({t:'spy',id:this.id,k:this.scr.k});if(j)j.onclick=()=>{this.jk=!this.jk;j.classList.toggle('on',this.jk);j.setAttribute('aria-pressed',this.jk);j.querySelector('i').textContent=this.me().j-(this.jk?1:0)};g.onclick=()=>this.send(get(),this.jk);this.rdy=ok=>{g.disabled=!ok;this.auto=ok?()=>this.send(get(),this.jk):null}}
  k_pick(c,two){this.bd.className='bd an';const pl=this.s.pl.filter(p=>p.on);let v=[];
    this.bd.innerHTML=this.q(c)+`<div class="fs ${pl.length>8?'x':''}">${pl.map(p=>`<button data-i="${p.id}" style="--c:${p.c}"><span data-f="${p.id}">${this.fimg(p.id)}</span>${esc(p.n)}</button>`).join('')}</div>`+this.ft(c);
    this.fb(()=>two?v:v[0]);this.$('.fs').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=b.dataset.i;if(two){v=v.includes(i)?v.filter(x=>x!==i):[...v,i].slice(-2)}else v=[i];this.bd.querySelectorAll('.fs button').forEach(x=>x.classList.toggle('on',v.includes(x.dataset.i)));this.rdy(v.length===(two?2:1))}}
  k_pair(c){this.k_pick(c,true)}
  k_opts(c){this.bd.className='bd an';let v=null;const mine=c.mine?.[this.id]||[],own=c.own?.[this.id]||[],T=c.th?(this.ths?.k===c.k?this.ths.l:[]):null,LUPA='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round"><circle cx="10" cy="10" r="6.500"/><path d="M15 15l6 6"/></svg>';
    this.bd.innerHTML=this.q(c)+`<div class="os ${T?'fo2 n'+(c.ar<1?c.th>8?5:c.th>3?4:3:c.th>9?4:c.th===4||c.th<3?2:3):c.let?'lt':''} ${c.opts.length>4&&!c.let?'sm':''}">${c.opts.map((o,i)=>T?`<div class="${mine.includes(i)?'no':own.includes(i)?'own':''}"><button data-i="${i}" ${mine.includes(i)?'disabled':''} aria-label="${String.fromCharCode(65+i)} ${esc(o)}"><span class="th" style="aspect-ratio:${c.ar}">${T[i]?`<img src="${T[i]}" alt="">`:''}</span><b>${String.fromCharCode(65+i)}</b>${own.includes(i)?`<em>${tx('mine2')}</em>`:''}</button><button class="lu" data-z="${i}" aria-label="+">${LUPA}</button></div>`:`<button data-i="${i}" ${mine.includes(i)?'disabled':''}>${c.let?`<b>${String.fromCharCode(65+i)}</b>`:''}${esc(o)}</button>`).join('')}</div>`+this.ft(c);
    if(T&&T.filter(Boolean).length<c.th)this.wimg=Date.now();
    this.fb(()=>v);this.$('.os').onclick=e=>{const z=e.target.closest('[data-z]');if(z){const x=this.ths?.k===c.k&&this.ths.l[z.dataset.z];if(!x)return;const d=document.createElement('button');d.className='gr';d.innerHTML=`<img src="${x}" alt="">`;d.onclick=()=>d.remove();this.bd.append(d);return}
      const b=e.target.closest('button');if(!b||b.disabled)return;v=+b.dataset.i;this.bd.querySelectorAll('.os [data-i]').forEach(x=>x.classList.toggle('on',x===b));this.rdy(true)}}
  nums(a,b){return`<div class="ns">${[...Array(b-a+1)].map((_,i)=>`<button data-n="${a+i}">${a+i}</button>`).join('')}</div>`}
  k_scale(c){this.bd.className='bd an';let v;const de=[...Array(11)].map((_,i)=>`<button data-n="${i}" tabindex="-1">${i}</button>`).join('');
    this.bd.innerHTML=this.q(c)+`<div class="sld"><output>?</output><div class="rg"><input type="range" min="0" max="10" step="1" value="5" aria-label="0-10"><div class="de">${de}</div></div><p><span>${c.ends?esc(c.ends[0]):tx('min0')}</span><span>${c.ends?esc(c.ends[1]):tx('max10')}</span></p></div>`+this.ft(c);this.fb(()=>v);
    const r=this.$('.sld input'),o=this.$('.sld output'),S=this.$('.sld'),u=()=>{if(v!==+r.value){v=+r.value;try{navigator.vibrate&&navigator.vibrate(6)}catch(e){}}o.textContent=v;S.classList.add('on');S.style.setProperty('--v',v);this.bd.querySelectorAll('.de button').forEach((b,i)=>b.classList.toggle('on',i===v));this.rdy(true)};
    r.oninput=u;r.onpointerup=u;r.onkeyup=e=>{if(e.key.startsWith('Arrow'))u()};this.$('.de').onclick=e=>{const n=e.target.dataset.n;if(n!=null){r.value=n;u()}};if(this.un===c.k&&this.last?.k===c.k){r.value=this.last.v;u()}}
  k_count(c){this.bd.className='bd an';let y=null,n=null;const N=this.s.pl.filter(p=>p.on).length;
    this.bd.innerHTML=this.q(c)+`<div class="seg two yn"><button data-y="1">${tx('yes')}</button><button data-y="0">${tx('no')}</button></div><h3>${tx('howmany')}</h3>`+this.nums(0,N)+this.ft(c);this.fb(()=>({y,n}));
    this.bd.addEventListener('click',this.cl=e=>{const b=e.target.closest('[data-y],[data-n]');if(!b||this.scr!==c)return;const k=b.dataset.y!=null?'y':'n';if(k==='y')y=+b.dataset.y;else n=+b.dataset.n;this.bd.querySelectorAll(`[data-${k}]`).forEach(x=>x.classList.toggle('on',x===b));this.rdy(y!=null&&n!=null)})}
  k_text(c){this.bd.className='bd an tx';const mk=c.marca?.[this.id];this.bd.innerHTML=this.q(c)+(mk!=null?`<div class="mka"><div>${[...Array(11)].map((_,i)=>`<i class="${i===mk?'on':''}">${i===mk?i:''}</i>`).join('')}</div><p><span>${esc(c.ends[0])}</span><span>${esc(c.ends[1])}</span></p></div>`:'')+`<textarea id="ta" maxlength="${c.max||60}" rows="3"></textarea><div class="fo"><button class="btn go" disabled>${tx('send')}</button></div>`;
    const t=this.$('#ta');this.fb(()=>t.value.trim());if(this.un===c.k&&this.last?.k===c.k){t.value=this.last.v;this.rdy(true)}t.oninput=()=>{if(c.one)t.value=t.value.replace(/\s+/g,'');this.rdy(t.value.trim().length>0)};t.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(t.value.trim())this.send(t.value.trim())}}}
  k_photo(c,modo=0){this.stop();const rf=c.ref&&this.imgs[c.k];if(c.ref&&!rf){this.wimg=Date.now();return this.wait(tx('loading'))}this.wimg=0;if(this.bk!==c.k){this.bor=null;this.bk=c.k}this.bd.className='bd '+(modo?'pn':'ca');this.bd.innerHTML=(rf?`<div class="rf"><img src="${rf}" alt=""><h2>${esc(c.q)}</h2></div>`:this.q(c))+`<div class="bar">${this.tabs(modo)}</div><div class="zo"></div>`;this.tabw(m=>this.k_photo(c,m));const f=v=>this.send(v);modo?this.lenzo(f,true):this.cam(f,true,!!c.back)}
  // unha foto do carrete do móbil, sen recortar
  // catro camiños: galería, foto feita agora, debuxo ou (en «Ensina iso») que a poña o xogo. Non se pide ningún permiso ata que se escolle un
  k_gal(c,v=null,cat,xg){const Q=c.cats?.[this.id];if(Q&&!Q.includes(cat))cat=Q[0];this.volta=null;this.bd.className='bd gl';const pon=x=>Q?{img:x,c:cat,...(xg?{x:1}:{})}:x,IC2={g:'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.500 9h.01',c:'M3 8h4l2-3h6l2 3h4v11H3zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',d:'M4 20l1-5L16 4l4 4L9 19zM13 7l4 4',j:'M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8'},ic=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round"><path d="${IC2[k]}"/></svg>`;
    this.bd.innerHTML=(Q?`<div class="qq"><p class="nt">${tx('gaP')}</p></div><div class="seg gct">${Q.map(k=>`<button data-c="${k}" class="${k===cat?'on':''}" aria-pressed="${k===cat}">${esc(GALE[k].n[LG])}</button>`).join('')}</div>`:this.q(c))+(v?`<div class="gv"><img src="${v}" alt=""></div><div class="row"><button class="btn alt gk">${tx('gaK')}</button><button class="btn go">${tx('send')}</button></div>`
      :`<div class="gop ${Q?'':'tr'}"><label class="btn alt gf">${ic('g')}<span>${tx('gaG')}</span><input type="file" accept="image/*" hidden></label><button class="btn alt gcm">${ic('c')}<span>${tx('gaC')}</span></button><button class="btn alt gd">${ic('d')}<span>${tx('gaB')}</span></button>${Q?`<button class="btn alt gj">${ic('j')}<span>${tx('gaJ')}</span></button>`:''}</div><p class="gh">${tx('galH')}</p>${Q?'':`<button class="btn lnk ps">${tx('pass')}</button>`}`);
    const o=(s,f)=>{const e=this.$(s);if(e)e.onclick=f},vai=(x,g)=>{if(this.scr===c&&!this.snt)this.k_gal(c,x,cat,g)};this.auto=v?()=>this.send(pon(v)):null;
    o('.gct',e=>{const b=e.target.closest('button');if(!b||b.dataset.c===cat)return;this.k_gal(c,xg?null:v,b.dataset.c)});o('.go',()=>this.send(pon(v)));o('.gk',()=>this.k_gal(c,null,cat));o('.ps',()=>this.send(null));
    o('.gj',async e=>{e.currentTarget.disabled=true;let x;try{x=await imaxeXogo(cat)}catch(_){e.target.disabled=false;return}vai(x,1)});
    o('.gd',()=>{if(this.gdk!==c.k){this.bor=null;this.gdk=c.k}const z=()=>{if(this.pt?.strokes>0)this.bor=this.pt.out();this.stop();this.k_gal(c,null,cat)};this.volta=z;this.bd.className='bd pn';this.bd.innerHTML=`<div class="bar"><button class="bk" aria-label="${tx('back')}">${IC.back}<span>${tx('back')}</span></button><b class="gdt">${esc(Q?GALE[cat].n[LG]:c.q)}</b></div><div class="zo"></div>`;this.$('.bk').onclick=z;this.lenzo(x=>{this.stop();vai(x)});this.auto=()=>{if(this.pt?.strokes>0)this.send(pon(this.pt.out()))}});
    o('.gcm',()=>{const z=()=>{this.stop();this.k_gal(c,null,cat)};this.volta=z;this.bd.className='bd ca';this.bd.innerHTML=`<div class="bar"><button class="bk" aria-label="${tx('back')}">${IC.back}<span>${tx('back')}</span></button><b class="gdt">${esc(Q?GALE[cat].n[LG]:c.q)}</b></div><div class="zo"></div>`;this.$('.bk').onclick=z;this.cam(x=>{this.stop();vai(x)},false,cat!=='pers')});
    this.bd.querySelectorAll('.gop input').forEach(n=>n.onchange=async()=>{const f=n.files[0];if(!f)return;const u=URL.createObjectURL(f);let i;try{i=await loadImg(u)}catch(x){URL.revokeObjectURL(u);const g=this.$('.gh');if(g){g.textContent=tx('malfoto');g.classList.add('err')}n.value='';return}URL.revokeObjectURL(u);
      const k=Math.min(1,900/Math.max(i.naturalWidth,i.naturalHeight)),t=document.createElement('canvas');t.width=Math.round(i.naturalWidth*k);t.height=Math.round(i.naturalHeight*k);t.getContext('2d').drawImage(i,0,0,t.width,t.height);vai(jpg(t,1.1e5))})}
  // tocar un punto dunha imaxe
  k_tap(c){const im=this.imgs[c.k];if(!im){this.wimg=Date.now();return this.wait(tx('loading'))}this.wimg=0;this.bd.className='bd an tp';let v=this.un===c.k&&this.last?.k===c.k?this.last.v:null;this.bd.innerHTML=this.q(c)+`<div class="tpz"><div><img src="${im}" alt="" draggable="false"><i class="pin" hidden></i></div></div><div class="fo"><button class="btn go" disabled>${tx('send')}</button></div>`;
    const b=this.$('.tpz>div'),n=this.$('.pin'),u=()=>{if(!v)return;n.hidden=false;n.style.left=v[0]*100+'%';n.style.top=v[1]*100+'%';this.rdy(true)};this.fb(()=>v);const mv=e=>{if(e.type==='pointermove'&&!e.buttons)return;const r=b.getBoundingClientRect(),q=(x,m)=>+Math.min(1,Math.max(0,x/m)).toFixed(3);v=[q(e.clientX-r.left,r.width),q(e.clientY-r.top,r.height)];u()};b.onpointerdown=b.onpointermove=mv;u()}
  k_paint(c){const need=Array.isArray(c.needs)&&c.needs.includes(this.id),im=this.imgs[c.k];if(need&&!im){this.wimg=Date.now();return this.wait(tx('loading'))}
    this.wimg=0;this.bd.className='bd pn';this.bd.innerHTML=this.q(c)+(c.strip&&im?`<img class="tail" src="${im}" alt="">`:'')+`<div class="pnt ${c.strip?'st':''}"></div><button class="btn go">${tx('done')}</button>`;
    this.pt=new Pintar(this.$('.pnt'),{h:c.strip?480:720,base:this.un===c.k&&this.last?.k===c.k?this.last.v:c.strip?null:im,guide:c.strip&&c.part<2});
    const f=()=>this.send(this.pt.out());this.auto=f;this.$('.go').onclick=f;
    if(c.live)this.lvf=()=>{if(!this.pt?.dirty)return null;this.pt.dirty=false;return this.pt.mini(200)}}
  kill(){this.dead=true;this.stop();clearInterval(this.iv);document.removeEventListener('visibilitychange',this.vis);if(this.pop)removeEventListener('popstate',this.pop);this.bus.off()}
}
// formulario para propoñer preguntas: van a Supabase e saen cando se aproban
function propor(el,nome=''){const F=['quen','parella','dilema','escala','cantos','trola','titular','autor','cara','pinta','relevo'];let f='quen';
  const ex=()=>{const b=BANCO[f];return b[Math.random()*b.length|0].t[LG]};
  el.innerHTML=`<h2>${tx('prop')}</h2><p>${tx('propH')}</p><label>${tx('propF')}<select class="ps">${F.map(k=>`<option value="${k}">${FASES[k].n[LG]}</option>`).join('')}</select></label><textarea class="pq" maxlength="140" rows="3" aria-label="${tx('propT')}"></textarea><p class="pa"></p><input class="pm" maxlength="20" placeholder="${tx('propN')}" value="${esc(nome)}"><button class="btn go pb" disabled>${tx('send')}</button><p class="pr" role="status"></p>`;
  const $=x=>el.querySelector(x),q=$('.pq'),b=$('.pb'),ok=()=>{const v=q.value.trim();b.disabled=v.length<5||f==='dilema'&&!/\S\s*\/\s*\S/.test(v)},u=()=>{q.placeholder=ex();$('.pa').textContent=f==='dilema'?tx('propAB'):'';ok()};u();
  $('.ps').onchange=e=>{f=e.target.value;u()};q.oninput=()=>{ok();$('.pr').textContent=''};
  b.onclick=async()=>{b.disabled=true;let t=q.value.trim();if(f==='dilema')t=t.split('/').map(x=>x.trim()).slice(0,2).join(' / ');
    try{const r=await fetch(SB_URL+'/rest/v1/dqvs_propostas',{method:'POST',headers:{apikey:SB_KEY,Authorization:'Bearer '+SB_KEY,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({fase:f,texto:t,lingua:IDIOMAS[LG],nome:$('.pm').value.trim()||null})});if(!r.ok)throw 0;q.value='';u();$('.pr').textContent=tx('propOk')}catch(e){$('.pr').textContent=tx('propKo');ok()}}}
let _wl;async function wake(){try{if(!_wl)_wl=await navigator.wakeLock.request('screen'),_wl.addEventListener('release',()=>_wl=null)}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake()});
