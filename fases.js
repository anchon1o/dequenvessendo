/* Máis fases. Cada unha é unha función f_* da tele; abaixo van os controis de móbil que precisan (k_*) */
Object.assign(Tele.prototype,{
  // Por orde: todos ordenan ás mesmas persoas; o bo é a orde media do grupo
  async f_orde(){const q=this.L(this.q('orde')),S=mix(this.on()).slice(0,5),ids=S.map(p=>p.id),m=ids.length;
    this.show(this.title(q,tx('ordN'))+`<div class="wallp" ${ancho(m,10)}>${S.map(p=>this.photo(p.id)).join('')}</div>`);
    const a=await this.ask({f:'orde',kind:'order',q,ids,joker:1},34),A=Object.keys(a).filter(i=>a[i].v?.length===m);if(!A.length)return this.none();
    const md=id=>A.reduce((s,i)=>s+a[i].v.indexOf(id),0)/A.length,R=[...ids].sort((x,y)=>md(x)-md(y));
    for(const i of A){const k=R.filter((x,j)=>a[i].v[j]===x).length;this.add(i,k*40+(k===m?50:0),a[i].j);if(k>=m-1)this.count(i,'know')}
    this.sei(R[0],tx('table'),q,1);
    this.show(this.title(q,tx('majority'))+`<div class="od">${R.map((id,i)=>this.photo(id,{r:0,cls:i?'':'win',x:`<b class="pos">${i+1}</b>`}).replace('style="',`style="--d:${(m-1-i)*.7}s;`)).join('')}</div>`,'o');this.sfx('rev');this.com('gana',this.p(R[0])?.n,m*700+500);await this.wait(6000+m*700)},
  // Quen non sabe: unha persoa ten outra palabra e ninguén sabe se é a súa
  async f_infil(){const on=mix(this.on());if(on.length<4)return this.f_telepa();const w=mix(this.L(this.q('infil')).split(' / '));this.lq=null;const x=on[0],priv={};on.forEach(p=>priv[p.id]=p===x?w[1]:w[0]);
    this.show(obx('infil','mid')+this.title(tx('pista')));
    const a=await this.ask({f:'infil',kind:'text',q:'',priv,pl:tx('tupal'),note:tx('pista'),max:30},32,3500),O=mix(on),pi=id=>`<p class="di">${esc((a[id]?.v||'…').trim())}</p>`;if(Object.keys(a).length<3)return this.none();
    this.show(this.title(tx('perdido'))+`<div class="wallp" ${grella(O.length,1,20,3.4)}>${O.map(p=>this.photo(p.id,{r:0,x:pi(p.id)})).join('')}</div>`,'g');this.sfx('rev');
    const v=await this.ask({f:'infil',kind:'pick',q:tx('perdido'),priv,pl:tx('tupal'),joker:1},32),t=this.tally(v),mx=Math.max(0,...Object.values(t).map(z=>z.length)),T=Object.keys(t).filter(k=>t[k].length===mx),caz=mx>0&&T.length===1&&T[0]===x.id;
    for(const i in v)if(i!==x.id&&v[i].v===x.id){this.add(i,100,v[i].j);this.count(i,'know')}if(!caz){this.add(x.id,200);this.count(x.id,'lie',3)}
    this.show(this.title(caz?tx('cazado'):tx('escapou'),tx('eraP',{n:esc(x.n),a:esc(w[1]),b:esc(w[0])}))+`<div class="wallp" ${grella(O.length,1,18,4.8)}>${O.map(p=>this.photo(p.id,{r:0,cls:p===x?'win':t[p.id]?'':'dim',x:pi(p.id)+`<div class="vs">${(t[p.id]||[]).map(z=>this.chip(z,v[z].j)).join('')}</div>`})).join('')}</div>`,'g');this.sfx('rev');this.com(caz?'caza':'fuxe');await this.wait(8000)},
  // A que non te atreves: apostas, reto en vivo e xurado
  async f_reto(){const p=this.subjSoft(),q=this.L(this.q('reto')),ou=this.on().filter(x=>x!==p).map(x=>x.id);
    this.show(this.who(p,q));const a=await this.ask({f:'reto',kind:'opts',q,opts:[tx('siC'),tx('noC')],who:p.id,only:ou,note:tx('capaz',{n:p.n}),joker:1},18);
    const ap=k=>Object.keys(a).filter(i=>a[i].v===k).map(i=>this.chip(i,a[i].j)).join(''),marc=(w)=>`<div class="ops ap">${[0,1].map(k=>`<div class="op ${w===k?'win':w!=null?'dim':''}">${tx(k?'noC':'siC')}<div class="vs">${ap(k)}</div></div>`).join('')}</div>`;if(this.toEnd)return;
    this.show(`<div class="who"><div class="foc">${this.photo(p.id,{cls:'big',nn:1})}</div><div><p class="ab">${tx('agora',{n:esc(p.n)})}</p><h1>${esc(q)}</h1>${marc()}</div></div>`);this.sfx('fan');
    await this.ask({f:'reto',kind:'feito',q,only:[p.id],note:tx('prep')},45,300);if(this.toEnd)return;
    this.show(this.who(p,tx('xulga')));const x=await this.ask({f:'reto',kind:'opts',q:tx('xulga'),opts:[tx('siX'),tx('noX')],only:ou,note:q},16),s=Object.values(x).filter(z=>z.v===0).length,n=Object.keys(x).length,ok=n>0&&s*2>=n;
    if(ok)this.add(p.id,150);Object.keys(a).forEach(i=>{if(a[i].v===(ok?0:1)){this.add(i,80,a[i].j);this.count(i,'know')}});
    this.show(`<div class="who">${this.photo(p.id,{cls:'big'+(ok?' win':''),nn:1})}<div><p class="ab">${esc(q)}</p><h1>${ok?tx('siX'):tx('noX')}</h1>${marc(ok?0:1)}</div></div>`);this.sfx(ok?'fan':'rev');if(ok)this.sei(p.id,tx('siX'),q,2.5);this.com(ok?'ben':'mal');await this.wait(6500)},
  // Teléfono estragado: frase → debuxo → frase
  async f_telef(){const on=mix(this.on()),n=on.length,q=this.L(this.q('telef'));this.lq=null;
    this.show(obx('telef','mid')+this.title(tx('telW'),esc(q)));const a=await this.ask({f:'telef',kind:'text',q:tx('telW'),note:q,max:60},45,4000);if(this.toEnd)return;
    const B=on.map(p=>({o:p.id,t:(a[p.id]?.v||'').trim()||q})),de=i=>on[(i+1)%n].id,le=i=>on[(i+2)%n].id,priv={};B.forEach((b,i)=>priv[de(i)]=b.t);
    const mesa=`<div class="wallp" ${ancho(n,9.4)}>${on.map(p=>this.photo(p.id)).join('')}</div>`;
    this.show(this.title(tx('telD'))+mesa);const d=await this.ask({f:'telef',kind:'paint',q:'',note:tx('telD'),priv,pl:''},75,9000);if(this.toEnd)return;
    const imgs={};B.forEach((b,i)=>{b.d=d[de(i)]?.v;b.db=de(i);if(b.d)imgs[le(i)]=b.d});if(!Object.keys(imgs).length)return this.none();
    this.show(this.title(tx('telR'))+mesa);const r=await this.ask({f:'telef',kind:'desc',q:tx('telR'),imgs,only:Object.keys(imgs),max:60},40,5000);B.forEach((b,i)=>{b.r=(r[le(i)]?.v||'').trim();b.rb=le(i)});
    const L=mix(B.filter(b=>b.d)).slice(0,5),tar=(b,k)=>`<div class="tf">${[`<div class="tc"><p class="li">${esc(b.t)}</p>${this.chip(b.o)}</div>`,`<div class="tc">${this.pic(b.d,{r:0})}${this.chip(b.db)}</div>`,`<div class="tc"><p class="li win">${esc(b.r||'…')}</p>${this.chip(b.rb)}</div>`].slice(0,k).join('<span class="fr">'+FR+'</span>')}</div>`;
    for(const b of L){if(this.toEnd)return;for(const k of[1,2,3]){this.show(tar(b,k));this.st.querySelector('.tc:last-child')?.classList.add('novo');this.sfx(k<3?'pop':'rev');await this.wait([0,1900,2600,3600][k]);if(this.toEnd)return}}
    if(L.length>1){const ta=w=>`<div class="tl3">${L.map((b,i)=>`<div class="tm1 ${w?(w.t[i]?.length===w.mx?'win':'dim'):''}"><b class="let">${String.fromCharCode(65+i)}</b><img src="${b.d}" alt=""><p>${esc(b.t)}<br><strong>${esc(b.r||'…')}</strong></p>${w?`<div class="vs">${(w.t[i]||[]).map(z=>this.chip(z)).join('')}</div>`:''}</div>`).join('')}</div>`;
      this.show(this.title(tx('telB'))+ta(),'g');const v=await this.ask({f:'telef',kind:'opts',let:1,q:tx('telB'),opts:L.map(b=>b.r||b.t)},24),t=this.tally(v),mx=Math.max(1,...Object.values(t).map(x=>x.length));
      L.forEach((b,i)=>new Set([b.o,b.db,b.rb]).forEach(id=>{const k=(t[i]||[]).length;this.add(id,k*50);this.count(id,'art',k)}));this.show(this.title(tx('telB'))+ta({t,mx}),'g');this.sfx('rev')}
    B.filter(b=>b.d).forEach(b=>this.album.push({img:b.d,cap:'«'+b.t+'» → «'+(b.r||'…')+'»'}));this.com('liada');await this.wait(7000)},
  // Dúas certas e unha falsa
  async f_tres(){const q=this.L(this.q('tres'));this.lq=null;this.show(obx('tres','mid')+this.title(q,FASES.tres.h[LG]));
    const a=await this.ask({f:'tres',kind:'three',q,max:60},70,5000),L=mix(Object.keys(a).filter(i=>a[i].v?.length===3)).slice(0,3);if(!L.length)return this.none();
    for(const id of L){if(this.toEnd)return;this.cero();const p=this.p(id),O=mix(a[id].v.map((x,i)=>({x,f:i===2}))),cap=w=>`<div class="who">${this.photo(id,{cls:'big',nn:1})}<div><p class="ab">${tx('about',{n:esc(p.n)})}. ${esc(q)}</p><h1>${tx('cal')}</h1></div></div>`+`<div class="ls t3">${O.map((o,i)=>`<div class="li ${w?o.f?'win':'':''}">${esc(o.x)}${w?`<small>${tx(o.f?'falsa':'certa')}</small><div class="vs">${(w[i]||[]).map(z=>this.chip(z,v[z].j)).join('')}</div>`:''}</div>`).join('')}</div>`;let v={};
      this.show(cap());v=await this.ask({f:'tres',kind:'opts',q:tx('cal'),opts:O.map(o=>o.x),note:tx('about',{n:p.n}),only:this.on().filter(x=>x.id!==id).map(x=>x.id),joker:1},24);const t=this.tally(v),k=O.findIndex(o=>o.f);let ok=0;
      for(const i in v)if(v[i].v===k){ok++;this.add(i,100,v[i].j);this.count(i,'know')}else{this.add(id,50);this.count(id,'lie')}this.count(id,'open',ok);this.sei(id,q,a[id].v[Math.random()*2|0],3.5);
      this.show(cap(t));this.sfx('rev');const N=Object.keys(v).length;this.com(N&&ok*2>=N?'pillada':'colou');await this.wait(6000)}},
  // Faino coa boca: catro segundos de micrófono
  async f_son(){const M=this.on().filter(p=>p.mic!=='no').map(p=>p.id);if(M.length<2)return this.f_quen();const q=this.L(this.q('son')),on=this.on();this.show(obx('son','mid')+this.title(q));
    const a=await this.ask({f:'son',kind:'mic',q,only:M},34,6000),L=mix(Object.keys(a).filter(i=>a[i].v)).slice(0,8);if(!L.length)return this.none();const Lt=i=>String.fromCharCode(65+i);
    while(VOZ.busy)await new Promise(r=>setTimeout(r,100));
    for(let i=0;i<L.length&&!this.toEnd;i++){this.show(this.title(q)+`<div class="ond"><b>${Lt(i)}</b>${[...Array(17)].map((_,j)=>`<i style="--h:${(25+70*Math.abs(Math.sin(j*1.7+i))).toFixed(0)}%;--t:${(.35+(j*37%10)/22).toFixed(2)}s"></i>`).join('')}</div><p class="cta">${L.map((_,j)=>`<i class="${j===i?'on':''}"></i>`).join('')}</p>`);await this.tocar(a[L[i]].v);await this.wait(700)}
    if(this.toEnd)return;let w=null,ego=false;
    const fila=()=>`<div class="wallp" ${grella(L.length,1,18,w?4:1.9)}>${L.map((id,i)=>w?this.photo(id,{r:0,cls:w.t[i]?.length===w.mx?'win':'',x:`<div class="vs">${(w.t[i]||[]).map(z=>this.chip(z)).join('')}</div>`}):`<div class="bola"><b>${Lt(i)}</b></div>`).join('')}</div>`;
    if(L.length>1){this.show(this.title(tx('mellorS'),esc(q))+fila());const v=await this.ask({f:'son',kind:'opts',let:1,q:tx('mellorS'),note:q,opts:L.map(()=>'')},20),t=this.tally(v);ego=Object.keys(v).some(z=>L[v[z].v]===z);w={t,mx:Math.max(1,...Object.values(t).map(x=>x.length))};L.forEach((id,i)=>{const k=(t[i]||[]).length;this.add(id,k*80);this.count(id,'art',k)})}else w={t:{},mx:9};
    this.show(this.title(q)+fila(),'g');this.sfx('rev');const g=L.findIndex((_,i)=>w.t[i]?.length===w.mx);if(g>=0){await new Promise(r=>setTimeout(r,900));await this.tocar(a[L[g]].v)}this.com(ego?'ego':'oido');await this.wait(5500)},
  tocar(u){this.cala=true;return this.tocar0(u).finally(()=>this.cala=false)},
  tocar0(u){return new Promise(r=>{if(this.mute||this.dead)return r();VOZ.stop();const e=VOZ.el||(VOZ.el=new Audio),n=VOZ.n;let f=0;const fin=()=>{if(!f){f=1;clearTimeout(g);r()}},g=setTimeout(fin,5500);e.onended=e.onerror=fin;e.src=u;e.play().catch(fin)})},
  // ---- a veciña mete o fuciño: sucesos entre fases
  async suceso(){const o=[...this.on()].sort((a,b)=>b.s-a.s),n=o.length,[x,y]=mix(o),u=o[n-1],C=['dobre','bote'];if(n>2)C.push('merece');if((NADAL||LUG[this.lu]?.nd)&&!this.ino&&n>2&&o[0].s>0)C.push('inocente');if(n>3)C.push('rivais','alianza','caras');if(n>3&&o[0].s>0)C.push('axuda');if(n>2&&o[0].s-u.s>=250)C.push('roubo');if(n>3&&o[0].s-o[1].s>=120)C.push('agasallo');
    // non se repite ningún ata que saian todos os posibles
    this.evs=this.evs||[];let L=C.filter(c=>!this.evs.includes(c));if(!L.length){this.evs=this.evs.slice(-1);L=C.filter(c=>!this.evs.includes(c))}const k=this.uev&&C.includes(this.uev)?this.uev:mix(L)[0];this.uev=null;this.evs.push(k);
    let A=x,B=y;if(k==='axuda'){A=o[n-2];B=u;A.j++;B.j++}if(k==='roubo'){A=o[0];B=u;A.s-=100;B.s+=100}if(k==='agasallo')A=o[0];
    this.bg('suceso');this.cero();this.dbl=false;this.lq=null;this.scr={k:this.scr.k+1,kind:'look'};this.sfx('fan');const dous=['rivais','alianza','caras','axuda','roubo'].includes(k),
     tar=(h,x)=>`<div class="suc">${VECINA()}<div><p class="ab">${tx('ev')}</p><h1>${h}</h1>${x}</div></div>`,un=p=>`<div class="tu">${this.photo(p.id,{r:-3})}</div>`,h=tx('ev_'+k,{a:esc(A.n),b:esc(B.n)});
    this.show(tar(h,k==='dobre'?'<b class="x2">×2</b>':k==='bote'?'<b class="x2">+200</b>':dous?`<div class="tu">${this.photo(A.id,{r:-3})}${this.photo(B.id,{r:3})}</div>`:k==='agasallo'?un(A):''),'s');this.com('sorpresa','',150);
    if(k==='inocente'){this.ino=1;const S=this.P.map(p=>p.s);this.P.forEach(p=>p.s=0);this.push();await this.wait(5200);this.P.forEach((p,i)=>p.s=S[i]);if(this.dead)return{k,A,B};this.show(tar(tx('ev_ino2'),''),'s');this.sfx('fan');this.push();await this.wait(3200)}
    else if(k==='agasallo'){const ou=o.filter(p=>p!==A),a=await this.ask({f:'suceso',kind:'opts',q:tx('ev_quen'),opts:ou.map(p=>p.n),only:[A.id]},22,1500);if(this.toEnd)return{k,A,B};B=ou[a[A.id]?.v??ou.length-1];A.s-=100;B.s+=100;B.g=100;this.show(tar(tx('ev_da',{a:esc(A.n),b:esc(B.n)}),un(B)),'s');this.sfx('rev');await this.wait(3800)}
    else if(k==='merece'){const a=await this.ask({f:'suceso',kind:'opts',q:tx('ev_mq'),opts:o.map(p=>p.n)},22,1500),t=this.tally(a),mx=Math.max(0,...Object.values(t).map(z=>z.length)),G=o.filter((p,i)=>mx&&t[i]?.length===mx);if(this.toEnd||!G.length)return{k,A,B};
      G.forEach(p=>{p.s+=100;p.g=100});this.show(tar(G.map(p=>tx('ev_ga',{a:esc(p.n),n:100})).slice(0,2).join('<br>'),`<div class="tu">${G.slice(0,4).map(p=>this.photo(p.id,{x:`<div class="vs">${t[o.indexOf(p)].map(z=>this.chip(z)).join('')}</div>`})).join('')}</div>`),'s');this.sfx('rev');if(Object.keys(a).some(z=>o[a[z].v]?.id===z))this.com('ego');await this.wait(5200)}
    else await this.wait(5600);
    if(k==='caras')this.troca(A,B);return{k,A,B}},
  // troca de caras só mentres dura a fase: gárdanse as de verdade, por se alguén volve conectar no medio
  troca(A,B){const pon=(p,c)=>Object.assign(p,c),v=p=>({face:p.face,fc:p.fc,gen:p.gen});if(this.tro){this.tro.forEach(([p,c])=>pon(p,c));this.tro=null}else{const a=v(A),c=v(B);this.tro=[[A,a],[B,c]];pon(A,c);pon(B,a)}
    const m={};[A,B].forEach(p=>{if(p.fc)m[p.id]=p.fc});this.bus.all({t:'faces',f:m});this.push()},
  async remate({k,A,B}){if(k==='caras')return;
    if(k==='bote'){const g=p=>p.s-(p.b0||0),o=this.on(),m=Math.max(0,...o.map(g)),G=o.filter(p=>m>0&&g(p)===m);if(!G.length)return;this.cero();const v=Math.round(200/G.length/10)*10;G.forEach(p=>{p.s+=v;p.g=v});this.bg('suceso');this.show(`<div class="suc fin2"><div><h1>${G.map(p=>tx('ev_ga',{a:esc(p.n),n:v})).slice(0,3).join('<br>')}</h1><div class="tu">${G.slice(0,4).map(p=>this.photo(p.id,{cls:'win'})).join('')}</div></div></div>`,'s');this.sfx('rev');await this.wait(4200);this.cero();return}
    if(k!=='rivais'&&k!=='alianza')return;const ga=A.s-(A.b0||0),gb=B.s-(B.b0||0);this.cero();let t;
    if(k==='alianza'){const m=Math.max(ga,gb);A.s=A.b0+m;B.s=B.b0+m;t=tx('ev_j',{a:esc(A.n),b:esc(B.n),n:m})}
    else if(ga===gb)t=tx('ev_e');else{const[g,p]=ga>gb?[A,B]:[B,A];const v=Math.min(100,Math.max(0,p.s));g.s+=v;p.s-=v;g.g=v;t=tx('ev_g',{a:esc(g.n),b:esc(p.n)}).replace('100',v)}
    this.bg('suceso');this.show(`<div class="suc fin2"><div><h1>${t}</h1><div class="tu">${[A,B].map((p,i)=>this.photo(p.id,{r:i?3:-3,cls:k==='rivais'&&ga!==gb&&(i?gb>ga:ga>gb)?'win':''})).join('')}</div></div></div>`,'s');this.sfx('rev');await this.wait(4200);this.cero()}
});
const FR='<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M5 20h26M21 9l11 11-11 11" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const reMic=()=>window.MediaRecorder&&navigator.mediaDevices?.getUserMedia;
// calquera gravación → WAV pequeno (12 kHz) sen silencios, que soa en todas as teles
async function wav(b){const C=new(window.AudioContext||window.webkitAudioContext)();let B;try{B=await C.decodeAudioData(await b.arrayBuffer())}finally{C.close()}const R=12000,O=new OfflineAudioContext(1,Math.max(1,Math.ceil(Math.min(4.2,B.duration)*R)),R),s=O.createBufferSource();s.buffer=B;s.connect(O.destination);s.start();const x=(await O.startRendering()).getChannelData(0);
  let m=0;for(const v of x)m=Math.max(m,Math.abs(v));if(m<.004)return null;let a=x.findIndex(v=>Math.abs(v)>m*.08),z=x.length-1;while(z>a&&Math.abs(x[z])<m*.05)z--;a=Math.max(0,a-600);z=Math.min(x.length,z+1200);const n=z-a,u=new Uint8Array(44+n*2),d=new DataView(u.buffer),w=(o,t)=>[...t].forEach((c,i)=>u[o+i]=c.charCodeAt(0));
  w(0,'RIFF');d.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,R,true);d.setUint32(28,R*2,true);d.setUint16(32,2,true);d.setUint16(34,16,true);w(36,'data');d.setUint32(40,n*2,true);const g=Math.min(14,.92/m);for(let i=0;i<n;i++)d.setInt16(44+i*2,x[a+i]*g*32767,true);
  let t='';for(let i=0;i<u.length;i+=8192)t+=String.fromCharCode(...u.subarray(i,i+8192));return'data:audio/wav;base64,'+btoa(t)}
Object.assign(Mobil.prototype,{
  k_order(c){this.bd.className='bd an';let v=[];const P=c.ids.map(i=>this.s.pl.find(p=>p.id===i)).filter(Boolean);
    this.bd.innerHTML=this.q({...c,note:tx('ordN')})+`<div class="fs or">${P.map(p=>`<button data-i="${p.id}" style="--c:${p.c}"><span data-f="${p.id}">${this.fimg(p.id)}</span>${esc(p.n)}<b></b></button>`).join('')}</div>`+this.ft(c);
    const u=()=>{this.bd.querySelectorAll('.fs button').forEach(b=>{const k=v.indexOf(b.dataset.i);b.classList.toggle('on',k>=0);b.querySelector('b').textContent=k<0?'':k+1});this.rdy(v.length===P.length)};
    this.fb(()=>v);this.$('.fs').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=b.dataset.i;v=v.includes(i)?v.filter(x=>x!==i):[...v,i];if(v.length===P.length-1)v.push(P.find(p=>!v.includes(p.id)).id);u()}},
  k_feito(c){this.bd.className='bd wt';this.bd.innerHTML=`<div><p class="nt mine">${tx('prep')}</p><h2 class="rt">${esc(c.q)}</h2></div><button class="btn go fe">${tx('feito')}</button>`;this.$('.go').onclick=()=>this.send(1)},
  k_desc(c){const im=this.imgs[c.k];if(!im){this.wimg=Date.now();return this.wait(tx('loading'))}this.wimg=0;this.k_text(c);const i=document.createElement('img');i.className='dsc';i.src=im;i.alt='';this.$('textarea').before(i)},
  k_three(c){this.bd.className='bd an tx';this.bd.innerHTML=this.q(c)+`<div class="tr3">${[0,1,2].map(i=>`<label class="${i===2?'fa':''}"><b>${tx(i===2?'falsa':'certa')}</b><input maxlength="${c.max}" autocomplete="off"></label>`).join('')}</div><div class="fo"><button class="btn go" disabled>${tx('send')}</button></div>`;
    const I=[...this.bd.querySelectorAll('input')];if(this.un===c.k&&this.last?.k===c.k)I.forEach((x,i)=>x.value=this.last.v[i]||'');const get=()=>I.map(x=>x.value.trim()),u=()=>this.rdy(get().every(x=>x.length>1));this.fb(get);I.forEach((x,i)=>{x.oninput=u;x.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();I[i+1]?I[i+1].focus():x.blur()}}});u()},
  k_mic(c){this.bd.className='bd gl';let v=null,rec=false;this.bd.innerHTML=this.q(c)+`<div class="mc"><button class="mb" aria-label="${tx('grava')}">${obx('son')}<svg class="an" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" pathLength="100"/></svg></button><p role="status">${tx('grava')}</p></div><div class="row"><button class="btn alt oi" disabled>${tx('oir')}</button><button class="btn go" disabled>${tx('send')}</button></div><p class="gh">${tx('prC')}</p><button class="btn lnk ps">${tx('pass')}</button>`;
    const $=x=>this.$(x),P=t=>{const e=$('.mc p');if(e)e.textContent=t};let au;$('.go').onclick=()=>{au?.pause();if(v)this.send(v)};$('.ps').onclick=()=>this.send(null);$('.oi').onclick=()=>{au?.pause();au=new Audio(v);au.play().catch(()=>{})};
    if(!reMic()){P(tx('nomic'));return}let R;
    $('.mb').onclick=async()=>{if(rec){R?.state==='recording'&&R.stop();return}rec=true;au?.pause();let st;try{st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:true}})}catch(e){rec=false;this.pm('m','no');P(tx('nomic'));return}
      this.pm('m','ok');
      if(this.scr!==c||this.snt){st.getTracks().forEach(t=>t.stop());return}this.str=st;const D=[],mt=['audio/webm;codecs=opus','audio/mp4'].find(m=>MediaRecorder.isTypeSupported(m));R=new MediaRecorder(st,mt?{mimeType:mt}:{});R.ondataavailable=e=>D.push(e.data);
      R.onstop=async()=>{clearTimeout(g);st.getTracks().forEach(t=>t.stop());if(this.str===st)this.str=null;rec=false;if(this.scr!==c||!$('.mb'))return;$('.mb').classList.remove('on');let w=null;try{w=await wav(new Blob(D,{type:R.mimeType}))}catch(e){}if(this.scr!==c||!$('.mb'))return;P(tx('grava'));if(!w)return;v=w;$('.oi').disabled=$('.go').disabled=false;this.auto=()=>this.send(v)};
      R.start();$('.mb').classList.add('on');P(tx('gravando'));const g=setTimeout(()=>R.state==='recording'&&R.stop(),4000)}}
});
