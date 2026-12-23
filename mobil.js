const REAC=['😂','👏','😱','🔥','🙈'];
/* O móbil: pinta o que a tele lle pide. Só se redebuxa cando cambia a pregunta. */
class Mobil{
  constructor(root,mkbus,id,o={}){Object.assign(this,{root,id,demo:!!o.demo,onout:o.onout,faces:{},imgs:{},n:'',face:null,s:null});
    try{this.n=localStorage.getItem('dqvs-nome')||'';this.face=localStorage.getItem('dqvs-cara')}catch(e){}
    root.innerHTML='<div class="mo"><div class="hd"></div><div class="bd"></div></div>';this.hd=root.querySelector('.hd');this.bd=root.querySelector('.bd');this.mo=root.querySelector('.mo');
    this.bus=mkbus(m=>this.msg(m),ok=>{if(ok&&this.in)this.hi();this.netok=ok;this.lost()});
    this.iv=setInterval(()=>this.tick(),250);this.vis=()=>{if(!document.hidden&&this.in)this.hi()};document.addEventListener('visibilitychange',this.vis);
    this.join()}
  $(s){return this.bd.querySelector(s)}
  hi(){return this.bus.send({t:'hi',id:this.id,n:this.n,face:this.face})}
  me(){return this.s?.pl.find(p=>p.id===this.id)}
  col(){this.mo.style.setProperty('--c',this.me()?.c||'#F7C331')}
  // ---- entrada
  join(){this.key='join';this.hd.innerHTML='';this.bd.className='bd join';
    this.bd.innerHTML=`<label for="nm">${tx('name')}</label><input id="nm" maxlength="14" autocomplete="off" value="${esc(this.n)}">
      <div class="fc ft"><div class="im">${this.face?`<img src="${this.face}" alt="">`:`<b class="ini">?</b>`}</div></div>
      <div class="row"><button class="btn alt" data-a="s">${tx('selfie')}</button><button class="btn alt" data-a="d">${tx('drawme')}</button></div><p class="err"></p><button class="btn go">${tx('join')}</button>`;
    const nm=this.$('#nm');nm.oninput=()=>this.n=nm.value;
    this.$('[data-a=s]').onclick=()=>this.cam(tx('face'),v=>{this.setFace(v);this.join()});
    this.$('[data-a=d]').onclick=()=>{this.bd.className='bd pn';this.bd.innerHTML='<div class="pnt"></div><button class="btn go">'+tx('done')+'</button>';this.pt=new Pintar(this.$('.pnt'));this.$('.go').onclick=()=>{const v=this.pt.out();this.stop();mini(v,480).then(f=>{this.setFace(f);this.join()})}};
    this.$('.go').onclick=async()=>{this.n=nm.value.trim();if(!this.n){nm.focus();return}try{localStorage.setItem('dqvs-nome',this.n)}catch(e){}
      this.in=true;this.key='';this.wait(tx('loading'));await this.hi();wake();
      setTimeout(()=>{if(!this.s&&!this.dead){this.in=false;this.join();this.$('.err').textContent=this.netok===false?tx('nonet'):tx('nosala')}},7000);if(this.me())this.render(true)}}
  setFace(v){this.face=v;try{localStorage.setItem('dqvs-cara',v)}catch(e){}}
  stop(){if(this.pt){this.pt.end();this.pt=null}if(this.str){this.str.getTracks().forEach(t=>t.stop());this.str=null}this.auto=null;this.lvf=null}
  // ---- cámara con permiso e vista previa; se non hai, a do sistema
  async cam(q,cb,live){this.bd.className='bd ca';this.bd.innerHTML=`<div class="view"><video playsinline muted autoplay></video></div><button class="shut" aria-label="${tx('shoot')}"></button>`;
    const v=this.$('video'),k=this.key;let got=null;
    const fin=c=>{got=jpg(c,7e4);this.lvf=null;const w=this.$('.view');w.innerHTML=`<img src="${got}" alt="">`;if(live)this.live(got,true);
      const b=this.$('.shut');b.outerHTML=`<div class="row"><button class="btn alt re">${tx('retake')}</button><button class="btn go ok">${tx('send')}</button></div>`;
      this.auto=()=>cb(got);this.$('.re').onclick=()=>{this.stop();this.cam(q,cb,live)};this.$('.ok').onclick=()=>{this.stop();cb(got)}};
    const file=()=>{this.$('.view').innerHTML=`<div class="nc"><p>${tx('camoff')}</p><label class="btn">${tx('opencam')}<input type="file" accept="image/*" capture="user" hidden></label></div>`;const s=this.$('.shut');if(s)s.remove();
      this.$('.nc input').onchange=async e=>{const f=e.target.files[0];if(!f)return;const u=URL.createObjectURL(f),i=await loadImg(u);URL.revokeObjectURL(u);const c=square(i,i.naturalWidth,i.naturalHeight,480);const sh=document.createElement('button');sh.className='shut';this.bd.append(sh);fin(c)}};
    try{if(!navigator.mediaDevices?.getUserMedia)throw 0;const st=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:960},height:{ideal:960}},audio:false});
      if(this.key!==k||!v.isConnected){st.getTracks().forEach(t=>t.stop());return}
      this.str=st;v.srcObject=st;await v.play().catch(()=>{});
      const grab=W=>{const c=square(v,v.videoWidth,v.videoHeight,W),x=document.createElement('canvas');x.width=x.height=W;const y=x.getContext('2d');y.translate(W,0);y.scale(-1,1);y.drawImage(c,0,0);return x};
      const shoot=()=>{if(!v.videoWidth)return;const c=grab(480);this.mo.classList.add('flash');setTimeout(()=>this.mo.classList.remove('flash'),250);if(this.str){this.str.getTracks().forEach(t=>t.stop());this.str=null}fin(c)};
      this.$('.shut').onclick=shoot;this.auto=()=>{if(v.videoWidth)cb(jpg(grab(480),7e4))};
      if(live)this.lvf=()=>v.videoWidth?grab(150).toDataURL('image/jpeg',.5):null;
    }catch(e){if(v.isConnected)file()}}
  live(img,now){if(!img||(!now&&Date.now()-(this.ll||0)<1500))return;this.ll=Date.now();this.bus.send({t:'live',id:this.id,k:this.scr?.k,img:now?img:img},1)}
  // ---- mensaxes
  msg(m){if(this.dead||!m)return;
    if(m.t==='faces'){Object.assign(this.faces,m.f);for(const i in m.f)this.bd.querySelectorAll(`[data-f="${i}"]`).forEach(e=>e.innerHTML=`<img src="${m.f[i]}" alt="">`)}
    else if(m.t==='img'){this.imgs={[m.key]:m.img};if(this.wimg&&this.scr?.k===m.key)this.render(true)}
    else if(m.t==='spy'){const e=this.$('.spy');if(e&&this.scr?.k===m.k){e.textContent=m.r.length?tx('spy1')+' '+m.r.map(x=>x[0]+' '+x[1]).join(', '):tx('spy0');if(m.r.length)this.$('.ey')?.remove()}}
    else if(m.t==='full'){this.in=false;this.join()}
    else if(m.t==='st'){this.ls=Date.now();this.s=m;if(m.lang!==LG&&!this.demo)setLG(m.lang);if(!this.in)return;
      if(!this.me()){if(Date.now()-(this.lh||0)>3000){this.lh=Date.now();this.hi()}return}
      this.end=Date.now()+m.left;this.lost();this.render()}}
  lost(){const l=this.in&&this.s&&Date.now()-(this.ls||0)>13000;this.mo.classList.toggle('lost',!!l);this.mo.dataset.lost=tx('lost')}
  tick(){const n=Date.now();if(this.in&&n-(this.lpg||0)>9000){this.lpg=n;this.bus.send({t:'ping',id:this.id,k:this.scr?.k},1);this.lost()}
    if(!this.s||!this.in)return;const c=this.hd.querySelector('.clk'),pa=this.s.pa;if(pa)this.end+=250;const l=Math.max(0,Math.ceil((this.end-n)/1000));if(c){c.textContent=this.s.ask?l:'';c.classList.toggle('hot',l<=5)}
    if(this.s.ask&&!pa&&!this.snt&&this.end-n<150&&this.auto){const a=this.auto;this.auto=null;a()}
    if(this.wimg&&n-this.wimg>2500){this.wimg=n;this.bus.send({t:'need',id:this.id})}
    if(this.lvf&&n-(this.ll||0)>1500){const i=this.lvf();if(i)this.live(i)}}
  head(){const p=this.me(),v=this.s.vip===this.id&&this.s.ph==='play';this.hd.innerHTML=`<span class="av" data-f="${this.id}">${this.fimg(this.id)}</span><b>${esc(p.n)}</b><em>${this.s.ph==='play'?p.s:''}</em><span class="clk"></span>${v?`<button class="vip" aria-label="menú"><svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="2.500"/><circle cx="12" cy="12" r="2.500"/><circle cx="19" cy="12" r="2.500"/></svg></button>`:''}`;
    if(v)this.hd.querySelector('.vip').onclick=()=>{let m=this.mo.querySelector('.menu');if(m){m.remove();return}m=document.createElement('div');m.className='menu';m.innerHTML=[['pause',this.s.pa?'resume':'pause'],['skip','skip'],['end','endg']].map(([a,k])=>`<button class="btn alt" data-a="${a}">${tx(k)}</button>`).join('');m.onclick=e=>{if(e.target.dataset.a)this.bus.send({t:e.target.dataset.a,id:this.id});m.remove()};this.mo.append(m)}}
  fimg(id){const p=this.s?.pl.find(x=>x.id===id);return this.faces[id]?`<img src="${this.faces[id]}" alt="">`:`<b class="ini" style="background:${p?.c}">${esc(p?.n[0]||'?')}</b>`}
  wait(t,sub){this.bd.className='bd wt';this.bd.innerHTML=`<div><h2>${esc(t)}</h2>${sub?`<p>${esc(sub)}</p>`:''}</div>${this.s?.ph==='play'&&this.in?`<div class="re" role="group" aria-label="${tx('react')}">${REAC.map((r,i)=>`<button data-r="${i}">${r}</button>`).join('')}</div>`:''}`;
    const r=this.$('.re');if(r)r.onclick=e=>{const v=e.target.dataset.r;if(v==null||Date.now()-(this.rt||0)<450)return;this.rt=Date.now();this.bus.send({t:'r',id:this.id,v:+v},1);try{navigator.vibrate&&navigator.vibrate(8)}catch(x){}}}
  send(v,j){this.stop();this.snt=true;const k=this.scr.k,f=async()=>{const ok=await this.bus.send({t:'a',id:this.id,k,v,j});if(!ok&&this.scr.k===k)f()};f();try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}this.wait(tx('sent'),tx('look'))}
  render(force){const S=this.s,c=S.scr;this.col();
    if(S.ph==='lobby'||S.ph==='end'){const vip=S.vip===this.id,k='L'+S.ph+vip+LG+JSON.stringify([S.cfg,S.plan,S.pl.filter(p=>p.on).length]);if(k===this.key)return;
      if(document.activeElement?.id==='oq'){return}this.key=k;this.scr=null;this.head();return vip?this.vip():this.lob()}
    const key='P'+c.k;if(key===this.key&&!force){const p=this.me(),e=this.hd.querySelector('em');if(e)e.textContent=p.s;return}
    this.stop();this.key=key;this.scr=c;this.wimg=0;const m=this.mo.querySelector('.menu');if(m)m.remove();this.head();
    this.snt=S.done.includes(this.id);
    const f=FASES[c.f];this.mo.style.setProperty('--bg',f?f.bg:'#2B1140');
    if(this.snt)return this.wait(tx('sent'),tx('look'));
    if(!S.ask||c.kind==='look'||(c.only&&!c.only.includes(this.id)))return this.wait(f&&c.kind==='look'?f.n[LG]:tx('look'),f&&c.kind==='look'?f.h[LG]:'');
    this['k_'+c.kind](c)}
  lob(){const S=this.s,v=S.pl.find(p=>p.id===S.vip);this.bd.className='bd lb';this.bd.innerHTML=`<p>${S.ph==='end'?tx('end'):tx('vipW',{n:esc(v?.n||'')})}</p>`+this.ownH();this.ownB()}
  ownH(){return this.demo||this.ow>1||this.s.ph==='end'?'':`<div class="own"><label for="oq">${tx('ownq')}</label><div class="row"><input id="oq" maxlength="80" placeholder="${tx('ownp')}"><button class="btn alt oqb">${tx('send')}</button></div><p class="okm"></p></div>`}
  ownB(){const b=this.$('.oqb');if(b)b.onclick=()=>{const i=this.$('#oq'),q=i.value.trim();if(q.length<6)return;this.ow=(this.ow||0)+1;this.bus.send({t:'own',id:this.id,q});i.value='';i.blur();this.$('.okm').textContent=tx('ownok')}}
  vip(){const S=this.s,c=S.cfg,n=S.pl.filter(p=>p.on).length,set=o=>this.bus.send({t:'cfg',id:this.id,cfg:o}),b=(k,v,t)=>`<button data-k="${k}" data-v="${v}" class="${String(c[k])===String(v)?'on':''}">${t}</button>`;
    this.bd.className='bd vp';this.bd.innerHTML=`<h3>${tx('time')}</h3><div class="seg">${[10,15,30,45,60].map(m=>b('min',m,m+' min')).join('')}</div>
      <div class="seg two">${b('mode','ice',tx('ice'))}${b('mode','pals',tx('pals'))}</div>
      <h3>${tx('incl')}</h3><div class="seg tg">${[['foto','iPhoto'],['pint','iPaint'],['text','iWrite'],['voz','iVoz']].map(([k,t])=>`<button data-g="${k}" class="${c[k]?'on':''}" aria-pressed="${c[k]}">${tx(t)}</button>`).join('')}</div>
      <p class="pln">${n<3?tx('need3'):S.plan?tx('plan',{b:S.plan.b,m:S.plan.min})+(S.plan.turns?'. '+tx('turns',{k:S.plan.turns===1?tx('once'):tx('times',{n:S.plan.turns})}):''):''}</p>
      <button class="btn go" ${n<3?'disabled':''}>${tx(S.ph==='end'?'again':'start')}</button>${this.ownH()}`;
    this.bd.querySelectorAll('[data-k]').forEach(e=>e.onclick=()=>set({[e.dataset.k]:e.dataset.k==='min'?+e.dataset.v:e.dataset.v}));
    this.bd.querySelectorAll('[data-g]').forEach(e=>e.onclick=()=>set({[e.dataset.g]:!c[e.dataset.g]}));
    this.$('.go').onclick=()=>this.bus.send({t:'start',id:this.id});this.ownB()}
  // ---- respostas
  q(c){const me=c.who===this.id;return`<div class="qq">${c.note||me&&c.me?`<p class="nt ${me&&c.me?'mine':''}">${esc(me&&c.me?c.me:c.note)}</p>`:''}${c.q?`<h2>${esc(c.q)}</h2>`:''}</div>`}
  ft(c){const j=c.joker&&c.who!==this.id&&this.me().j>0;this.jk=false;const e=c.joker&&c.who!==this.id&&this.me().e>0;return`<p class="spy" aria-live="polite"></p><div class="fo">${j?`<button class="jo" aria-pressed="false" title="${tx('jokerH')}">x2 <small>${'●'.repeat(this.me().j)}</small></button>`:''}${e?`<button class="jo ey" aria-label="${tx('spy')}" title="${tx('spy')}"><svg viewBox="0 0 48 48"><path d="M3 24q21-27 42 0-21 27-42 0z" fill="#fff"/><circle cx="24" cy="24" r="9" fill="#C22B6B"/><circle cx="24" cy="24" r="4" fill="#2B1140"/></svg></button>`:''}<button class="btn go" disabled>${tx('send')}</button></div>`}
  fb(get){const j=this.$('.jo:not(.ey)'),g=this.$('.go'),y=this.$('.ey');if(y)y.onclick=()=>this.bus.send({t:'spy',id:this.id,k:this.scr.k});if(j)j.onclick=()=>{this.jk=!this.jk;j.classList.toggle('on',this.jk);j.setAttribute('aria-pressed',this.jk)};g.onclick=()=>this.send(get(),this.jk);this.rdy=ok=>{g.disabled=!ok;this.auto=ok?()=>this.send(get(),this.jk):null}}
  k_pick(c,two){this.bd.className='bd an';const pl=this.s.pl.filter(p=>p.on);let v=[];
    this.bd.innerHTML=this.q(c)+`<div class="fs ${pl.length>8?'x':''}">${pl.map(p=>`<button data-i="${p.id}" style="--c:${p.c}"><span data-f="${p.id}">${this.fimg(p.id)}</span>${esc(p.n)}</button>`).join('')}</div>`+this.ft(c);
    this.fb(()=>two?v:v[0]);this.$('.fs').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=b.dataset.i;if(two){v=v.includes(i)?v.filter(x=>x!==i):[...v,i].slice(-2)}else v=[i];this.bd.querySelectorAll('.fs button').forEach(x=>x.classList.toggle('on',v.includes(x.dataset.i)));this.rdy(v.length===(two?2:1))}}
  k_pair(c){this.k_pick(c,true)}
  k_opts(c){this.bd.className='bd an';let v=null;const mine=c.mine?.[this.id]||[];
    this.bd.innerHTML=this.q(c)+`<div class="os ${c.let?'lt':''} ${c.opts.length>4&&!c.let?'sm':''}">${c.opts.map((o,i)=>`<button data-i="${i}" ${mine.includes(i)?'disabled':''}>${c.let?`<b>${String.fromCharCode(65+i)}</b>`:''}${esc(o)}</button>`).join('')}</div>`+this.ft(c);
    this.fb(()=>v);this.$('.os').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;v=+b.dataset.i;this.bd.querySelectorAll('.os button').forEach(x=>x.classList.toggle('on',x===b));this.rdy(true)}}
  nums(a,b){return`<div class="ns">${[...Array(b-a+1)].map((_,i)=>`<button data-n="${a+i}">${a+i}</button>`).join('')}</div>`}
  k_scale(c){this.bd.className='bd an';let v;this.bd.innerHTML=this.q(c)+this.nums(0,10)+this.ft(c);this.fb(()=>v);this.$('.ns').onclick=e=>{const b=e.target.closest('button');if(!b)return;v=+b.dataset.n;this.bd.querySelectorAll('.ns button').forEach(x=>x.classList.toggle('on',x===b));this.rdy(true)}}
  k_count(c){this.bd.className='bd an';let y=null,n=null;const N=this.s.pl.filter(p=>p.on).length;
    this.bd.innerHTML=this.q(c)+`<div class="seg two yn"><button data-y="1">${tx('yes')}</button><button data-y="0">${tx('no')}</button></div><h3>${tx('howmany')}</h3>`+this.nums(0,N)+this.ft(c);this.fb(()=>({y,n}));
    this.bd.addEventListener('click',this.cl=e=>{const b=e.target.closest('[data-y],[data-n]');if(!b||this.scr!==c)return;const k=b.dataset.y!=null?'y':'n';if(k==='y')y=+b.dataset.y;else n=+b.dataset.n;this.bd.querySelectorAll(`[data-${k}]`).forEach(x=>x.classList.toggle('on',x===b));this.rdy(y!=null&&n!=null)})}
  k_text(c){this.bd.className='bd an tx';this.bd.innerHTML=this.q(c)+`<textarea id="ta" maxlength="${c.max||60}" rows="3"></textarea><div class="fo"><button class="btn go" disabled>${tx('send')}</button></div>`;
    const t=this.$('#ta');this.fb(()=>t.value.trim());t.oninput=()=>this.rdy(t.value.trim().length>0);t.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(t.value.trim())this.send(t.value.trim())}}}
  k_photo(c){this.cam(c.q,v=>this.send(v),true).then(()=>{});this.bd.insertAdjacentHTML('afterbegin',this.q(c))}
  k_paint(c){const need=Array.isArray(c.needs)&&c.needs.includes(this.id),im=this.imgs[c.k];if(need&&!im){this.wimg=Date.now();return this.wait(tx('loading'))}
    this.wimg=0;this.bd.className='bd pn';this.bd.innerHTML=this.q(c)+(c.strip&&im?`<img class="tail" src="${im}" alt="">`:'')+`<div class="pnt ${c.strip?'st':''}"></div><button class="btn go">${tx('done')}</button>`;
    this.pt=new Pintar(this.$('.pnt'),{h:c.strip?480:720,base:c.strip?null:im,guide:c.strip&&c.part<2});
    const f=()=>this.send(this.pt.out());this.auto=f;this.$('.go').onclick=f;
    if(c.live)this.lvf=()=>{if(!this.pt?.dirty)return null;this.pt.dirty=false;return this.pt.mini(200)}}
  kill(){this.dead=true;this.stop();clearInterval(this.iv);document.removeEventListener('visibilitychange',this.vis);this.bus.off()}
}
let _wl;async function wake(){try{if(!_wl)_wl=await navigator.wakeLock.request('screen'),_wl.addEventListener('release',()=>_wl=null)}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake()});
