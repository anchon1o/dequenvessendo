/* Tres fases máis (En que punto?, Partir a mesa, Unha soa palabra) e a misión secreta, que dura toda a partida */
const extr=e=>`<div class="ex"><b>${esc(e[0])}</b><i></i><b>${esc(e[1])}</b></div>`;
Object.assign(Tele.prototype,{
  // En que punto?: todos teñen o mesmo par de extremos e un punto distinto; escriben unha pista e o resto atópao
  async f_punto(){const e=this.L(this.q('punto')).split(' / '),on=this.on(),marca={};let D=mix([0,1,2,3,4,5,6,7,8,9,10]);on.forEach((p,i)=>marca[p.id]=D[i%11]);
    this.show(this.title(tx('punW'))+extr(e)+this.rule());
    const a=await this.ask({f:'punto',kind:'text',q:'',say:e.join(', '+['ou','o','o','edo'][LG]+' '),note:tx('punN'),marca,ends:e,max:40},45,4000);this.pun=this.pun||{};
    const L=mix(Object.keys(a).filter(i=>(a[i].v||'').trim())).sort((x,y)=>(this.pun[x]||0)-(this.pun[y]||0)).slice(0,3);if(!L.length)return this.none();
    for(const id of L){if(this.toEnd)return;this.cero();this.pun[id]=(this.pun[id]||0)+1;const p=this.p(id),x=a[id].v.trim(),v=marca[id],cab=`<div class="who">${this.photo(id,{cls:'big',nn:1})}<div><p class="ab">${tx('punD',{n:esc(p.n)})}</p><h1>${esc(x)}</h1></div></div>`;
      this.show(cab+extr(e)+this.rule(),'pun');const r=await this.ask({f:'punto',kind:'scale',q:x,ends:e,note:tx('punD',{n:p.n}),only:this.on().filter(z=>z.id!==id).map(z=>z.id),joker:1},22),I=Object.keys(r);if(this.toEnd)return;
      let ok=0;for(const i of I){const d=Math.abs(r[i].v-v);this.add(i,[120,50][d]||0,r[i].j);if(d<2){ok++;this.count(i,'know')}this.add(id,[60,25][d]||0)}
      this.show(cab+extr(e)+this.rule(v,this.tally(r),r,id),'pun');this.sfx('rev');if(I.length)this.com(ok*2>=I.length?'fina':'torta');await this.wait(6000)}},
  // Partir a mesa: rematas a frase e puntúas máis canto máis igualados queden os sis e os nons
  async f_partir(){const q=this.L(this.q('partir'));this.show(obx('partir','mid')+this.title(q,tx('parW')));
    const a=await this.ask({f:'partir',kind:'text',q,note:tx('parW'),max:60},50,4000);this.par=this.par||{};
    const L=mix(Object.keys(a).filter(i=>(a[i].v||'').trim())).sort((x,y)=>(this.par[x]||0)-(this.par[y]||0)).slice(0,6);if(!L.length)return this.none();L.forEach(i=>this.par[i]=(this.par[i]||0)+1);
    const T=L.map(i=>a[i].v.trim().replace(/^(pero|però|baina)\s+/i,''));this.show(this.title(q,tx('parV'))+`<div class="ls">${T.map(t=>`<div class="li">${esc(t)}</div>`).join('')}</div>`);
    const v=await this.ask({f:'partir',kind:'cards',q,cards:T},22+L.length*6,3500);if(this.toEnd)return;let mello=0;
    for(let k=0;k<L.length&&!this.toEnd;k++){this.cero();const S=[1,0].map(y=>Object.keys(v).filter(i=>v[i].v[k]===y)),N=S[0].length+S[1].length,d=Math.abs(S[0].length-S[1].length),m=N%2,pt=N<2?0:Math.round(200*(1-(d-m)/Math.max(1,N-m))/10)*10;
      this.add(L[k],pt);mello=Math.max(mello,pt);this.count(L[k],'art',pt/100);
      this.show(`<p class="qs">${esc(q)}</p><blockquote class="li quo">${esc(T[k])}</blockquote><div class="pm" style="--a:${S[0].length+.001};--b:${S[1].length+.001}">${S.map((s,i)=>`<div class="${i?'nn':'ss'}"><b>${tx(i?'parN':'parS')} ${s.length}</b><div class="vs">${s.map(z=>this.chip(z)).join('')}</div></div>`).join('')}</div><p class="pmp">${this.chip(L[k])} ${pt?'+'+pt*(this.dbl?2:1):'0'}</p>`);
      this.sfx(pt>=200?'fan':'rev');this.com(pt>=200?'metade':'unanime','',500);await this.wait(5200)}},
  // Unha soa palabra: pistas dunha palabra; as repetidas bórranse
  async f_palabra(){this.pal=this.pal||{};const on=this.on(),p=mix(on).sort((a,b)=>(this.pal[a.id]||0)-(this.pal[b.id]||0))[0];this.pal[p.id]=(this.pal[p.id]||0)+1;
    const ou=on.filter(x=>x!==p),quen=Math.random()<.45,O=mix(quen?mix(ou).slice(0,8).map(x=>x.n):[this.L(this.q('palabra')),...mix(BANCO.palabra.filter(b=>b.t[LG]&&(!b.c||this.cfg.mode==='pals')&&(!b.nd||NADAL)&&(!b.lu||b.lu===this.lu)).map(b=>b.t[LG]))].filter((x,i,A)=>A.indexOf(x)===i).slice(0,6)),
     // no caso das palabras, a boa é a que saíu do banco; coas persoas, unha calquera
     X=quen?mix(O)[0]:this.L(BANCO.palabra[this.used.palabra[this.used.palabra.length-1]]),priv={};this.lq=null;ou.forEach(x=>priv[x.id]=X);
    const cab=(h,s)=>`<div class="who">${this.photo(p.id,{cls:'big',nn:1})}<div><h1>${h}</h1><p class="ab">${s}</p></div></div>`;
    this.show(cab(tx('palT',{n:esc(p.n)}),tx('palR')));
    const a=await this.ask({f:'palabra',kind:'text',q:'',priv,pl:tx(quen?'palQ':'palX',{n:p.n}),note:tx('palN'),only:ou.map(x=>x.id),max:20,one:1},32,3500);if(this.toEnd)return;
    const G={},prohi=norm(X);for(const i in a){const x=(a[i].v||'').trim();if(!x)continue;const n=raiz(x);(G[n]=G[n]||{x,by:[],mal:0}).by.push(i);if(prohi.includes(norm(x))&&norm(x).length>2)G[n].mal=1}
    const L=mix(Object.values(G)),boa=g=>g.by.length===1&&!g.mal;if(!L.length)return this.none();const V=L.filter(boa),nR=L.length-V.length;
    // primeiro saen tapadas as repetidas, sen dicir cales eran
    const tar=(t)=>`<div class="tl">${L.map((g,i)=>t||boa(g)?`<div class="tb ${boa(g)?'xx':'dim1 bor'}" style="--d:${i*.15}s;--z:1.25"><strong>${esc(g.x)}</strong>${t?`<div class="vs">${g.by.map(z=>this.chip(z)).join('')}</div>`:''}</div>`:`<div class="tb dim1 bor" style="--d:${i*.15}s;--z:1.25"><strong>${tx('palB')}</strong></div>`).join('')}</div>`;
    this.show(cab(tx('palP',{n:esc(p.n)}),nR?tx('palR'):'')+tar());if(nR)this.com('repe','',300);this.sfx('rev');await this.wait(nR?3200:1400);if(this.toEnd)return;
    const r=await this.ask({f:'palabra',kind:'opts',q:tx(quen?'palQ2':'palX2'),opts:O,only:[p.id],who:p.id,note:V.map(g=>g.x).join(' · ')||tx('palB')},30,1500);if(this.toEnd)return;
    const c=r[p.id]?.v,ok=c!=null&&O[c]===X;if(ok){this.add(p.id,150);this.count(p.id,'know',2);V.forEach(g=>{this.add(g.by[0],60);this.count(g.by[0],'know')})}
    this.show(cab(ok?tx('palS',{x:esc(X)}):tx('palF',{x:esc(X)}),c==null?'':ok?'':tx('palD',{n:esc(p.n),x:esc(O[c])}))+tar(1));this.sfx(ok?'fan':'rev');this.com(ok?'ben':'torta');await this.wait(6500)},
  // ---- a misión secreta: cada móbil ten a súa toda a partida
  misNova(p){const u=this.P.map(x=>x.mi?.t[0]);let q;for(let i=0;i<9;i++){q=this.q('mision');if(!u.includes(q.t[0]))break}this.lq=null;return{t:q.t,v:null,c:p.mi?0:1}},
  misDar(p){if(!p.mi)p.mi=this.misNova(p);this.misEnv(p)},
  misEnv(p){this.bus.to(p.id,{t:'mis',m:p.mi||null})},
  misMsg(p,m){if(!p.mi||this.misF)return;if(m.a==='ok'&&m.v!==p.id&&this.p(m.v))p.mi.v=m.v;if(m.a==='no')p.mi.v=null;if(m.a==='cam'&&p.mi.c&&!p.mi.v)p.mi=this.misNova(p);this.misEnv(p)},
  async misIni(){this.misF=false;this.on().forEach(p=>this.misDar(p));this.bg('mision');this.sfx('intro');this.show(`<div class="intro fa">${obx('mision')}<div><h1>${tx('misT')}</h1><p>${tx('misH')}</p></div></div>`);this.com('mision','',100);await this.wait(7000)},
  async misFin(){const T=this.P.filter(p=>p.mi);this.misF=true;if(!T.length)return;T.forEach(p=>this.bus.to(p.id,{t:'mis',m:null}));
    const curto=this.toEnd;this.toEnd=false;this.skip=false;this.dbl=false;this.cero();this.bg('mision');const F=mix(T.filter(p=>p.mi.v&&this.p(p.mi.v))),txt=p=>p.mi.t[LG];
    if(!curto){this.scr={k:this.scr.k+1,kind:'look',o:'mision'};this.push();this.show(`<div class="intro fa">${obx('mision')}<div><h1>${tx('misR')}</h1><p>${tx(F.length===1?'misC1':'misC',{n:F.length})}</p></div></div>`);this.sfx('intro');this.com(F.length?'misfin':'misnada','',200);await this.wait(4800);
      for(const p of F.slice(0,6)){if(this.toEnd||this.dead)break;this.cero();const vi=this.p(p.mi.v),on=this.on();
        this.show(`<p class="qs">${tx('misQ')}</p><blockquote class="li quo">${esc(txt(p))}</blockquote><div class="wallp" ${ancho(on.length,7)}>${on.map(x=>this.photo(x.id)).join('')}</div>`);
        const a=await this.ask({f:'mision',kind:'pick',q:tx('misQ'),note:txt(p)},20),B=Object.keys(a).filter(i=>i!==p.id),ok=B.filter(i=>a[i].v===p.id);if(this.toEnd)break;
        const cab=(h,s,w)=>`<div class="who"><div class="foc">${this.photo(p.id,{cls:'big'+(w?' win':'')})}</div><div><p class="ab">${esc(txt(p))}</p><h1>${h}</h1>${s||''}</div></div>`;
        this.show(cab(tx('misE',{a:esc(p.n),b:esc(vi.n)}),`<p class="ab">${tx('misK',{n:esc(vi.n)})}</p>`));this.sfx('rev');
        const s=vi.on?await this.ask({f:'mision',kind:'opts',q:tx('misE',{a:p.n,b:vi.n}),note:txt(p),opts:[tx('misSi'),tx('misNo')],only:[vi.id]},14,300):{},val=s[vi.id]?.v!==1,pill=B.length>0&&ok.length*2>=B.length;if(this.toEnd)break;
        ok.forEach(i=>{this.add(i,80);this.count(i,'know')});if(val){this.add(p.id,pill?100:200);this.count(p.id,'lie',pill?1:2);this.sei(p.id,tx('misT'),txt(p),3)}
        this.show(cab(tx(!val?'misX':pill?'misP':'misG'),ok.length?`<div class="vs">${ok.map(i=>this.chip(i)).join('')}</div>`:'',val));this.sfx(val&&!pill?'fan':'rev');this.com(!val?'mal':pill?'caza':'fuxe');await this.wait(5200)}
      if(this.dead)return;this.cero();F.slice(6).forEach(p=>this.add(p.id,100))}
    this.toEnd=false;this.skip=false;this.scr={k:this.scr.k+1,kind:'look',o:'mision'};this.push();this.show(`<h2>${tx('misL')}</h2><div class="sab n${T.length>8?3:2} ${T.length>6?'p':''}">${T.map((p,i)=>`<div class="sb1" style="--d:${.2+i*.2}s">${this.photo(p.id,{nn:1,r:i%2?2:-2})}<p><b>${esc(p.n)}</b><strong>${esc(txt(p))}</strong><small>${F.includes(p)?tx('misE1',{b:esc(this.p(p.mi.v).n)}):tx('misN')}</small></p></div>`).join('')}</div>`);await this.wait(4500+T.length*900);T.forEach(p=>p.mi=null)}
});
const raiz=x=>norm(x.replace(/^\s*(os|as|o|a|un|unha|unhas|uns|el|la|los|las|una|unos|unas|els|les|l['’]|en|na|no)\s+/i,'')).replace(/(es|s)$/,'')||norm(x)||x.trim();
Object.assign(Mobil.prototype,{
  // tarxetas de si ou non, dunha en dunha
  k_cards(c){this.bd.className='bd an';const v=[];const p=()=>{const i=v.length;if(i>=c.cards.length){this.auto=null;return this.send(v)}
      this.bd.innerHTML=this.q(c)+`<div class="crd"><p>${esc(c.cards[i])}</p></div><p class="cta">${c.cards.map((_,j)=>`<i class="${j===i?'on':''}"></i>`).join('')}</p><div class="row sn"><button class="btn" data-y="1">${tx('parS')}</button><button class="btn alt" data-y="0">${tx('parN')}</button></div>`;
      this.bd.querySelectorAll('[data-y]').forEach(b=>b.onclick=()=>{v.push(+b.dataset.y);p()});if(i)this.auto=()=>this.send(v)};p()},
  // a misión vive na cabeceira: un selo que se toca para ler e para dicir que xa caeu alguén
  misHd(){const b=this.hd.querySelector('.ms');if(!b)return;b.onclick=()=>this.misVer();b.classList.toggle('ok',!!this.mi?.v)},
  misVer(pick){const o=this.mo.querySelector('.msh');if(o){o.remove();if(!pick&&pick!==0)return}const m=this.mi;if(!m)return;const d=document.createElement('div');d.className='msh';const pl=this.s.pl.filter(p=>p.on&&p.id!==this.id),vn=this.s.pl.find(p=>p.id===m.v)?.n;
    d.innerHTML=`<div>${`<p class="nt mine">${tx('misT')}</p><h2>${esc(m.t[LG])}</h2>`}${pick===1?`<h3>${tx('misW')}</h3><div class="os sm mq">${pl.map(p=>`<button data-v="${p.id}">${esc(p.n)}</button>`).join('')}</div>`:m.v?`<p class="hec">${tx('misD',{n:esc(vn||'?')})}</p><button class="btn alt" data-a="no">${tx('misU')}</button>`:`<p>${tx('misI')}</p><button class="btn" data-p>${tx('misO')}</button>${m.c?`<button class="btn alt" data-a="cam">${tx('misM')}</button>`:''}`}<button class="btn lnk" data-x>${tx('misZ')}</button></div>`;
    d.onclick=e=>{const b=e.target.closest('button');if(e.target===d||b?.dataset.x!=null)return d.remove();if(!b)return;if(b.dataset.p!=null)return this.misVer(1);if(b.dataset.v)this.misSend({a:'ok',v:b.dataset.v});if(b.dataset.a)this.misSend({a:b.dataset.a});this.misAb=1};this.mo.append(d)},
  // a primeira vez ábrese soa, en canto o móbil non teña que contestar
  misAbr(){if(this.mn&&this.mi&&this.s?.ph==='play'&&!this.s.ask){this.mn=0;this.misVer()}},
  misSend(o){this.bus.send({t:'mis',id:this.id,...o})},
  misGot(m){this.mn=m?this.mn||!this.mi:0;this.mi=m;const o=this.mo.querySelector('.msh');if(!m){o?.remove()}else if(o)this.misVer(0);if(this.s&&this.in&&this.s.ph==='play'&&this.me()){this.head();this.misAbr()}}
});
