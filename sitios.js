/* O que pasa nos lugares: reparto, chegada, un imprevisto por lugar (ev_lugar) e o recordo final que cada quen garda no móbil. Datos en lugares.js, debuxos en escenas.js */
const lugN=c=>c.lug==='non'?0:LUG[c.lug]?1:c.min<15?1:c.min<30?2:c.min<45?3:c.min<60?4:5;
// decide que lugares tocan e en que bloques: a..z, co imprevisto en i (antes do último bloque de cada lugar)
function lugares(cfg,B,used={}){let N=Math.min(lugN(cfg),Math.max(1,B>>1)),L;if(!N)return[];
  if(LUG[cfg.lug])L=[cfg.lug];
  else{const d=new Date(),h=d.getMonth()?d.getDate():31+d.getDate(),v=used.lug||[],novos=A=>{const z=mix(A);return[...z.filter(k=>!v.includes(k)),...z.filter(k=>v.includes(k))]};
    // en Nadal, primeiro as datas máis próximas, e logo pola súa orde
    L=cfg.lug==='nadal'?[...LUNADAL].sort((a,b)=>NADAL?Math.abs(LUG[a].d-h)-Math.abs(LUG[b].d-h):0).slice(0,N).sort((a,b)=>LUG[a].d-LUG[b].d):[];
    if(L.length<N)L=[...L,...novos(LUOUT)].slice(0,N);
    if(cfg.lug!=='nadal'){used.lug=[...v.filter(k=>!L.includes(k)),...L].slice(-LUOUT.length+1);try{localStorage.setItem('dqvs-usadas',JSON.stringify(used))}catch(e){}}}
  return L.map((k,j)=>{const a=Math.round(j*B/L.length),z=Math.round((j+1)*B/L.length)-1;return{k,a,z,i:L.length===1?Math.max(a,B>>1):z}})}
Object.assign(Tele.prototype,{
  async chega(k){if(this.toEnd)return;this.lu=k;this.vis=[...(this.vis||[]).filter(x=>x!==k),k];this.cero();this.bg('lugar');this.corner();const P=this.on(),f=LUG[k];this.scr={k:this.scr.k+1,kind:'look',lg:k};this.lq=null;
    this.show(`<div class="chg"><h1>${f.n[LG]}</h1><p>${f.f[LG]}</p></div>`);this.tv.classList.add('cheg');this.es.innerHTML=escena(k,'fo')+`<div class="fila ${P.length>7?'duas':''}" style="--n:${P.length>7?Math.ceil(P.length/2):P.length}">${P.map((p,i)=>this.photo(p.id,{r:0}).replace('style="',`style="--d:${.3+i*.18}s;`)).join('')}</div>`+escena(k,'fr');
    this.push();this.sfx('intro');VOZ.say('lugar_'+k,f.n[LG]+'. '+f.f[LG]);await this.wait(6800);this.ez=null;this.bg('lugar')},
  // suma ou resta sen baixar de cero
  mete(id,n){const p=this.p(id);if(!p||!n)return;n=Math.max(-p.s,Math.round(n));p.s+=n;p.g=(p.g||0)+n},
  nms(L){const a=L.map(i=>this.nm(i));return a.length<2?a.join(''):a.slice(0,-1).join(', ')+[' e ',' y ',' i ',' eta '][LG]+a[a.length-1]},
  grupo(x,cls=()=>''){const on=this.on();return`<div class="wallp rev" ${ancho(on.length,9)}>${on.map(p=>this.photo(p.id,{cls:cls(p.id),x:`<div class="vs">${x(p.id)||''}</div>`})).join('')}</div>`},
  eti(t){return`<span class="chip et">${esc(t)}</span>`},
  mesaG(){const on=this.on();return`<div class="wallp" ${ancho(on.length,9.4)}>${on.map(p=>this.photo(p.id)).join('')}</div>`},
  async evLugar(k){if(this.toEnd)return;this.cero();this.dbl=false;this.lq=null;this.bg('lugar');this.com('sorpresa','',100);if(k==='noite'&&this.cfg.text===false)k='voda';try{await this["e_"+k]()}catch(e){console.error(e)}if(!this.dead){this.scr={k:this.scr.k+1,kind:'look'};this.push()}},
  // O décimo: escolles con quen o compartes e saen as bólas
  async e_lote(){const on=this.on(),R=()=>Math.random()*10|0,W=[R(),R(),R(),R(),R()],w=mix(on)[0],T={},G=mix([1,2,3,4,0,1,2,3,2,1,3,0]);let g=0;
    on.forEach(p=>{if(p===w){T[p.id]=W;return}const c=G[g++%12],t=W.map((d,i)=>i<c?d:R());if(t[c]===W[c])t[c]=(t[c]+1+(Math.random()*8|0))%10;T[p.id]=t});
    this.show(this.title(tx('lo1'),tx('lo1n'))+this.mesaG());const a=await this.ask({f:'suceso',kind:'pick',q:tx('lo1'),note:tx('lo1n')},28);if(this.toEnd)return;
    for(let n=0;n<=5&&!this.toEnd;n++){const vivo=p=>T[p.id].every((d,i)=>i>=n||d===W[i]);
      this.show(`<div class="gordo">${W.map((d,i)=>`<b class="${i<n?'on':''} ${i===n-1?'nov':''}">${i<n?d:''}</b>`).join('')}</div><div class="decs">${on.map(p=>`<div class="dec ${vivo(p)?'':'fora'} ${n===5&&vivo(p)?'win':''}" style="--c:${p.c}">${this.photo(p.id,{nn:1,r:0,nc:1})}<p><b>${esc(p.n)}</b><span>${T[p.id].map((d,i)=>`<i class="${i<n?d===W[i]&&vivo(p)?'si':'no':''}">${d}</i>`).join('')}</span></p></div>`).join('')}</div>`,'g');
      this.sfx(n===5?'fan':n?'pop':'intro');await this.wait(n===0?2200:n===5?1800:1500)}
    if(this.toEnd)return;const v=a[w.id]?.v,o=v&&v!==w.id&&this.p(v),mu=o&&a[v]?.v===w.id,t=tx(!o?'lo3':mu?'lo5':'lo4',{a:esc(w.n),b:o?esc(o.n):''});this.mete(w.id,o&&!mu?150:300);if(o)this.mete(v,mu?300:150);
    this.show(`<h1 class="q">${t}</h1>`+this.grupo(i=>a[i]?this.chip(a[i].v):'',i=>i===w.id||o&&i===v?'win':''));this.sfx('rev');await this.wait(6500)},
  // O amigo invisible: a cada quen tócalle regalar a outra persoa; despois adivíñase de quen era
  async e_noite(){const on=mix(this.on()),n=on.length,priv={},para={};on.forEach((p,i)=>{const o=on[(i+1)%n];para[p.id]=o;priv[p.id]=o.n});
    this.show(this.title(tx('no1'),tx('no3'))+this.mesaG());const a=await this.ask({f:'suceso',kind:'text',q:'',priv,pl:tx('no2'),note:tx('no3'),say:tx('no3'),max:50},45,4000),L=mix(Object.keys(a).filter(i=>(a[i].v||'').trim())).slice(0,3);if(this.toEnd)return;if(!L.length)return this.none();
    for(const id of L){if(this.toEnd)return;this.cero();const o=para[id],x=a[id].v.trim(),cap=(h,g='')=>`<div class="who rg">${this.photo(o.id,{cls:'big',nn:1})}<div><p class="ab">${tx('no2')} ${esc(o.n)}</p><h1>${esc(x)}</h1>${h}</div>${g}</div>`;
      this.show(cap(`<p class="ab">${tx('no4')}</p>`));this.sfx('pop');const v=await this.ask({f:'suceso',kind:'pick',q:tx('no4'),note:tx('no2')+' '+o.n+': '+x},18);if(this.toEnd)return;
      const ok=Object.keys(v).filter(i=>i!==id&&v[i].v===id);ok.forEach(i=>{this.mete(i,i===o.id?130:80);this.count(i,'know')});if(!ok.includes(o.id))this.mete(id,80);
      this.show(cap(`<p class="ab dn2">${tx('no5',{n:this.nm(id)})}</p><div class="vs">${ok.map(i=>this.chip(i)).join('')}</div>`,this.photo(id,{cls:'big win'})));this.sfx('rev');this.album.push({tx:x,cap:tx('no2')+' '+o.n+' · '+this.p(id).n});await this.wait(4600)}},
  // As uvas: doce badaladas con pausas traizoeiras
  async e_finde(){const ts=[];let t=4200;for(let i=0;i<12;i++){ts.push(t);t+=1350+Math.random()*500+(Math.random()<.22?900:0)}ts.forEach((x,i)=>ts[i]=Math.round(x));const on=this.on(),n={};
    this.show(`<div class="uv"><div class="relo">${RELO()}<b>0</b></div><div><h1>${tx('fi1')}</h1><p class="ab">${tx('fi2')}</p></div></div><div class="uvs">${on.map(p=>`<div data-u="${p.id}" style="--c:${p.c}">${this.photo(p.id,{nn:1,r:0})}<p><b>${esc(p.n)}</b><span>${rep(12,()=>'<i></i>')}</span></p></div>`).join('')}</div>`,'g');
    const pon=(i,v)=>{n[i]=v;this.st.querySelectorAll(`[data-u="${i}"] i`).forEach((e,j)=>e.classList.toggle('on',j<v))},tt=ts.map((x,i)=>setTimeout(()=>{if(this.dead||this.toEnd)return;const b=this.st.querySelector('.relo b');if(b){b.textContent=i+1;const r=this.st.querySelector('.relo');r.classList.remove('da');void r.offsetWidth;r.classList.add('da')}this.sfx('campa')},x));
    const pr=this.ask({f:'suceso',kind:'uvas',q:tx('fi1'),note:tx('fi2'),say:tx('fi1'),ts},Math.ceil(t/1000)+1,2500);this.onlive=(i,v)=>{if(typeof v==='number')pon(i,Math.min(12,v))};const a=await pr;tt.forEach(clearTimeout);if(this.toEnd||this.dead)return;
    for(const p of on){const v=Math.min(12,Math.max(0,+(a[p.id]?.v??n[p.id])||0));pon(p.id,v);this.mete(p.id,v*10+(v===12?80:0));if(v===12)this.st.querySelector(`[data-u="${p.id}"]`)?.classList.add('win')}
    const uh=this.st.querySelector('.uv h1');if(uh){uh.textContent=tx('fi6');uh.nextElementSibling.textContent=''}this.st.querySelectorAll('[data-u]').forEach(e=>{const p=this.p(e.dataset.u);if(p?.g)e.insertAdjacentHTML('beforeend',`<em>+${p.g}</em>`)});this.foot();this.sfx('fan');await this.wait(5500)},
  // O roscón: rei e faba escondidos
  async e_reis(){const n=Math.min(10,Math.max(6,this.on().length+1)),[r,f]=mix([...Array(n).keys()]);this.show(`<div class="ros">${ROSCON(n)}<div><h1>${tx('re1')}</h1><p class="ab">${tx('re2')}</p></div></div>`);
    const a=await this.ask({f:'suceso',kind:'opts',let:1,q:tx('re1'),note:tx('re2'),opts:Array(n).fill('')},24),t=this.tally(a),K=t[r]||[],F=t[f]||[];if(this.toEnd)return;K.forEach(i=>this.mete(i,240/K.length));F.forEach(i=>this.mete(i,-100/F.length));
    this.show(`<div class="ros">${ROSCON(n,r,f)}<div><h1>${K.length?tx('re6',{n:this.nms(K)}):tx('re5')}</h1>${F.length?`<p class="ab">${tx('re7',{n:this.nms(F)})}</p>`:''}<div class="cat">${Object.keys(t).map(i=>`<p><b>${String.fromCharCode(65+ +i)}</b> ${t[i].map(z=>this.chip(z)).join(' ')}</p>`).join('')}</div></div></div>`);this.sfx(K.length?'fan':'rev');await this.wait(7000)},
  // O baile: parellas que se escollen
  async e_voda(){this.show(this.title(tx('vo1'),tx('vo2'))+this.mesaG());const a=await this.ask({f:'suceso',kind:'pick',q:tx('vo1'),note:tx('vo2')},28);if(this.toEnd)return;const D=[];
    for(const i in a){const j=a[i].v;if(j===i)this.mete(i,50);else if(a[j]?.v===i){this.mete(i,200);if(i<j)D.push([i,j])}}
    this.show(`<h1 class="q">${D.length?tx('vo4',{n:D.map(d=>this.nms(d)).join(' / ')}):tx('vo3')}</h1>`+this.grupo(i=>!a[i]?'':a[i].v===i?this.eti(tx('voS')):this.chip(a[i].v),i=>D.flat().includes(i)?'win':''));this.sfx(D.length?'fan':'rev');this.com(D.length?'par':'nopar');await this.wait(7000)},
  // A conta: canto pon cadaquén en segredo
  async e_bar(){const on=this.on(),V=[0,25,50,100],C=on.length*50;this.show(this.title(tx('ba1',{n:C}),tx('ba2'))+this.mesaG());
    const a=await this.ask({f:'suceso',kind:'opts',q:tx('ba1',{n:C}),note:tx('ba2'),opts:[tx('ba0'),'25','50','100']},30);if(this.toEnd)return;const x=i=>V[a[i]?.v]||0,S=on.reduce((s,p)=>s+x(p.id),0),ok=S>=C;
    on.forEach(p=>{const v=x(p.id);this.mete(p.id,ok?150-v:v?-v:-100)});
    this.show(`<h1 class="q">${tx(ok?'ba3':'ba4',{n:S})}</h1>`+this.grupo(i=>this.eti(x(i)||'0'),i=>on.every(p=>x(p.id)<=x(i))&&x(i)?'win':''));this.sfx(ok?'fan':'rev');this.com(on.some(p=>!x(p.id))?'raro':'ben');await this.wait(7500)},
  // O ruído: que saia outro
  async e_camping(){this.show(this.title(tx('ca1'),tx('ca2'))+this.mesaG());const a=await this.ask({f:'suceso',kind:'opts',q:tx('ca1'),note:tx('ca2'),opts:[tx('caA'),tx('caB')]},24);if(this.toEnd)return;
    const on=this.on().map(p=>p.id),S=on.filter(i=>a[i]?.v===0);if(!S.length)on.forEach(i=>this.mete(i,-50));else S.forEach(i=>this.mete(i,S.length===1?250:50));
    this.show(`<h1 class="q">${S.length===1?tx('ca3',{n:this.nm(S[0])}):tx(S.length?'ca4':'ca5')}</h1>`+this.grupo(i=>a[i]?this.eti(tx(a[i].v?'caB':'caA')):'',i=>S.includes(i)?'win':''));this.sfx(S.length===1?'fan':'rev');await this.wait(7000)},
  // O exame: unha persoa vixía e o resto decide se copia
  async e_aula(){const p=this.subjSoft(),ou=this.on().filter(x=>x!==p).map(x=>x.id),h=tx('au2',{n:esc(p.n)});this.show(this.who(p,'').replace(/<div><p class="ab">.*<\/h1>/,()=>`<div><p class="ab">${tx('au1')}</p><h1>${h}</h1><p class="ab">${tx('au2n')}</p>`));
    const a=await this.ask({f:'suceso',kind:'opts',q:tx('au2',{n:p.n}),note:tx('au2n'),opts:[tx('auA'),tx('auB')],only:ou},24);if(this.toEnd)return;
    this.show(`<h1 class="q">${tx('au3')}</h1>`+this.mesaG());const b=await this.ask({f:'suceso',kind:'pick',q:tx('au3'),only:[p.id]},18);if(this.toEnd)return;
    const c=b[p.id]?.v,cp=i=>a[i]?.v===0,x=c&&c!==p.id?c:null;ou.forEach(i=>{if(!a[i])return;if(cp(i))this.mete(i,i===x?-100:150);else this.mete(i,i===x?160:60)});if(x&&cp(x))this.mete(p.id,150);
    this.show(`<h1 class="q">${x?tx(cp(x)?'au4':'au5',{a:esc(p.n),b:this.nm(x)}):tx('au6')}</h1>`+this.grupo(i=>i===p.id?this.eti(tx('auP')):a[i]?this.eti(tx(cp(i)?'auC':'auN')):'',i=>i===x?'win':''));this.sfx('rev');this.com(x&&cp(x)?'caza':'fuxe');await this.wait(7000)},
  // Sobra peso: o voto que ninguén quere
  async e_asc(){this.show(this.title(tx('as1'),tx('as2'))+this.mesaG());const a=await this.ask({f:'suceso',kind:'pick',q:tx('as1'),note:tx('as2')},26);if(this.toEnd)return;
    const t=this.tally(a),mx=Math.max(0,...Object.values(t).map(z=>z.length)),W=Object.keys(t).filter(k=>t[k].length===mx),w=W.length===1?W[0]:null,he=w&&a[w]?.v===w;if(!mx)return this.none();
    if(w)this.mete(w,he?200:-100);else this.on().forEach(p=>this.mete(p.id,-50));
    this.show(`<h1 class="q">${w?tx(he?'as3':'as4',{n:this.nm(w)}):tx('as5')}</h1>`+this.grupo(i=>(t[i]||[]).map(z=>this.chip(z)).join(''),i=>i===w?'win':''));this.sfx(he?'fan':'rev');await this.wait(7000)},
  // ---- recordo: un cartel para cada móbil, con título propio e tres imaxes da noite
  async recordos(o){const im=[...this.album.filter(a=>a.img)].sort((a,b)=>(b.n||0)-(a.n||0)).slice(0,3),ims=[];for(const a of im)try{ims.push(await peq(a.img,300))}catch(e){}
    const S=['know','lie','art','star','open'],mx={},us={};S.forEach(k=>mx[k]=Math.max(1,...Object.values(this.stat[k]||{})));const T={};
    // primeiro escolle quen máis destaca; ninguén repite título
    const C=[];o.forEach(p=>S.forEach(k=>{const v=(this.stat[k]||{})[p.id]||0;if(v)C.push([v/mx[k]+Math.random()*.01,p.id,k])}));C.sort((a,b)=>b[0]-a[0]);
    for(const[,id,k]of C){const L=TX['ti_'+k][LG].split(' / ');if(T[id]||(us[k]||0)>=L.length)continue;T[id]=L[us[k]=us[k]||0];us[k]++}const X=mix(TX.ti_x[LG].split(' / '));let j=0;o.forEach(p=>{if(!T[p.id])T[p.id]=X[j++%X.length]});this.titulos=T;
    const lu=(this.vis||[]).map(k=>LUG[k].n[LG]);o.forEach((p,i)=>{const s=[...(this.sab?.[p.id]||[])].sort((a,b)=>b.w-a.w)[0];this.bus.to(p.id,{t:'rec',r:{ti:T[p.id],n:i+1,s:p.s,lu,q:s?.q,a:s?.a,im:ims}})})}
});
const RELO=()=>`<svg viewBox="0 0 200 200" aria-hidden="true">${C(100,100,96,'#96734A')+C(98,98,88,'#FFF3DC')+rep(12,i=>{const a=i*Math.PI/6;return C(+(98+Math.cos(a)*72).toFixed(1),+(98+Math.sin(a)*72).toFixed(1),i%3?4:8,E.tinta)})+L('M98 98V38M98 98V54',E.tinta,8)+C(98,98,8,E.vermello)}</svg>`;
const ROSCON=(n,r,f)=>{const pol=(a,q)=>[200+Math.cos(a)*q,200+Math.sin(a)*q].map(x=>x.toFixed(1)).join(' '),W=Math.PI*2/n;return`<svg class="rosc" viewBox="0 0 400 400" aria-hidden="true">${C(200,212,196,'#D9E3E8')+C(200,206,196,'#fff')}${rep(n,i=>{const a=i*W-Math.PI/2+.025,b=a+W-.05,m=(a+b)/2,o=r===i||f===i,d=o?14:0,g=['#1E9E6A','#C9283E','#F7C331'][i%3];
  return`<g transform="translate(${(Math.cos(m)*d).toFixed(1)} ${(Math.sin(m)*d).toFixed(1)})">${dt(`M${pol(a,172)}A172 172 0 0 1 ${pol(b,172)}L${pol(b,78)}A78 78 0 0 0 ${pol(a,78)}z`,r===i?'#FFE08A':'#E0A04A',r===i?'#F7C331':'#B06F22',-8,-8)}${L(`M${pol(a+.1,156)}A156 156 0 0 1 ${pol(b-.1,156)}`,'#fff',7,'stroke-dasharray="2 14"')}${C(...pol(a+W*.24,104).split(' '),11,g)}${r===i?G(...pol(m,125).split(' '),P('M-26 18l-6-36 16 14L0-26l16 22 16-14-6 36z','#8E1429')):f===i?G(...pol(m,125).split(' '),dt('M-8-24q26-6 26 20t-22 30-16-14q14-8 6-18t6-18z','#7A4025','#4D2208',-5,-4)):cifra(...pol(m,125).split(' ').map((v,k)=>+v+(k?14:0)),String.fromCharCode(65+i),40,'#4D2208')}</g>`})}</svg>`};
Object.assign(Mobil.prototype,{
  // as uvas: só conta o ritmo do propio móbil, así o atraso da rede non penaliza
  k_uvas(c){this.bd.className='bd an uvm';let e=0,r=0,m=0,fin=0;const t0=performance.now();this.bd.innerHTML=`<div class="qq"><p class="nt">${esc(c.note)}</p></div><p class="ue" role="status">${tx('fi4')}</p><button class="uvb" aria-label="${tx('fi3')}"><svg viewBox="0 0 200 200">${bola(100,104,82,'#9CCB4A','#6A9A28')+L('M100 24q2-14 16-20',E.madeiraP,10)}</svg></button><div class="ug">${rep(12,()=>'<i></i>')}</div>`;
    const b=this.$('.uvb'),s=this.$('.ue'),I=[...this.bd.querySelectorAll('.ug i')],u=()=>{const n=performance.now()<m;b.classList.toggle('ya',e<r&&!n);b.classList.toggle('mal',n);s.textContent=n?tx('fi5'):e<r?tx('fi3'):tx('fi4');I.forEach((x,i)=>x.classList.toggle('on',i<e))};
    b.onpointerdown=()=>{const n=performance.now();if(n<m||fin)return;if(e<r){e++;try{navigator.vibrate&&navigator.vibrate(15)}catch(x){}this.bus.send({t:'live',id:this.id,k:c.k,img:e})}else{m=n+1500;try{navigator.vibrate&&navigator.vibrate([40,40,90])}catch(x){}}u()};
    const iv=setInterval(()=>{if(this.scr!==c||this.snt||!b.isConnected||this.dead)return clearInterval(iv);const t=performance.now()-t0,k=c.ts.filter(x=>x<=t).length;if(k!==r){r=k;b.classList.remove('to');void b.offsetWidth;b.classList.add('to')}u();if(t>c.ts[11]+1700&&!fin){fin=1;clearInterval(iv);this.send(e)}},50);this.auto=()=>{fin=1;this.send(e)};u()},
  recH(){return this.rc&&this.s.ph==='end'?`<button class="btn rcb">${tx('rec')}</button>`:''},
  recB(){const b=this.$('.rcb');if(b)b.onclick=async()=>{const c=await this.cartel(),d=document.createElement('div');d.className='msh rcm';const u=c.toDataURL('image/jpeg',.9);d.innerHTML=`<div><img src="${u}" alt=""><button class="btn go">${tx('recG')}</button><button class="btn lnk">${tx('back')}</button></div>`;d.querySelector('.lnk').onclick=()=>d.remove();
      d.querySelector('.go').onclick=()=>c.toBlob(async x=>{const f=new File([x],'de-quen-ves-sendo.jpg',{type:'image/jpeg'});try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e.name==='AbortError')return}const a=document.createElement('a');a.href=URL.createObjectURL(x);a.download=f.name;a.click()},'image/jpeg',.92);this.mo.append(d)}},
  async cartel(){const R=this.rc,W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');await Promise.all(['900 80px "DQ Cabeceira"','900 80px "DQ Titular"','700 40px "DQ Texto"'].map(f=>document.fonts.load(f).catch(()=>{})));
    const col=this.me()?.c||'#F7C331',lin=(t,X,Y,w,h,max=3)=>{const p=String(t).split(' ');let l='',L=[];for(const q of p){if(l&&x.measureText(l+' '+q).width>w){L.push(l);l=q}else l=l?l+' '+q:q}L.push(l);if(L.length>max){L=L.slice(0,max);L[max-1]=L[max-1].replace(/\s*\S*$/,'')+'…'}L.forEach((s,i)=>x.fillText(s,X,Y+i*h));return L.length*h};
    x.fillStyle='#fff';x.fillRect(0,0,W,H);x.fillStyle='#E8472B';x.fillRect(0,0,W,150);x.fillStyle='#fff';x.font='900 82px "DQ Cabeceira",sans-serif';x.letterSpacing='-4px';x.fillText('De quen vés sendo',44,104);x.letterSpacing='0px';
    x.save();x.translate(300,430);x.rotate(-.045);x.fillStyle=col;x.fillRect(-250,-230,500,500);const f=await loadImg(this.face);x.drawImage(f,-230,-210,460,460);x.restore();
    x.fillStyle='#111';x.font='800 46px "DQ Texto",sans-serif';const w=x.measureText(this.n).width;x.fillRect(60,650,w+48,72);x.fillStyle='#fff';x.fillText(this.n,84,701);
    x.fillStyle='#111';x.font='900 118px "DQ Titular","Arial Narrow",sans-serif';lin(R.ti,600,310,440,108,4);x.fillStyle='#E8472B';x.font='800 38px "DQ Texto",sans-serif';x.fillText(tx('recP',{n:R.n,s:R.s}),600,700);
    let y=770;if(R.a){x.fillStyle='#FFE100';x.fillRect(0,y,W,190);x.fillStyle='#111';x.font='600 30px "DQ Texto",sans-serif';lin(R.q,44,y+52,990,36,1);x.font='900 74px "DQ Titular","Arial Narrow",sans-serif';lin(R.a,44,y+140,990,70,1);y+=190}
    const n=R.im.length;if(n){const s=312,g=(W-n*s)/(n+1);y+=34;for(let i=0;i<n;i++){const m=await loadImg(R.im[i]),k=Math.min((s-20)/m.width,236/m.height),mw=m.width*k,mh=m.height*k,X=g+i*(s+g);x.save();x.translate(X+s/2,y+122);x.rotate([-.03,.02,-.015][i]);x.fillStyle='#111';x.fillRect(-mw/2-8,-mh/2-8,mw+16,mh+16);x.drawImage(m,-mw/2,-mh/2,mw,mh);x.restore()}}
    x.fillStyle='#111';x.fillRect(0,H-76,W,76);x.fillStyle='#fff';x.font='700 28px "DQ Texto",sans-serif';lin([(d=>LG===3?[d.getFullYear(),d.getMonth()+1,d.getDate()].join('/'):[d.getDate(),d.getMonth()+1,d.getFullYear()].join('/'))(new Date()),...R.lu].join('  ·  '),44,H-28,990,30,1);return c}
});
