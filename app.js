let LG=0;
const tx=(k,o)=>{let s=TX[k][LG];if(o)for(const i in o)s=s.replace('{'+i+'}',()=>o[i]);return s};
const setLG=l=>{LG=l;document.documentElement.lang=IDIOMAS[l];try{localStorage.setItem('dqvs-lingua',l)}catch(e){}};
{
const app=document.getElementById('app');let cur=[];
const FLAG=['<rect width="30" height="20" fill="#fff"/><path d="M0 0h6l24 16v4h-6L0 4z" fill="#0099d8"/>',
'<rect width="30" height="20" fill="#c60b1e"/><rect y="5" width="30" height="10" fill="#ffc400"/>',
'<rect width="30" height="20" fill="#fcdd09"/><path d="M0 3.300h30M0 7.800h30M0 12.200h30M0 16.700h30" stroke="#da121a" stroke-width="2.200"/>',
'<rect width="30" height="20" fill="#d52b1e"/><path d="M0 0l30 20M30 0L0 20" stroke="#009b48" stroke-width="3"/><path d="M15 0v20M0 10h30" stroke="#fff" stroke-width="3"/>'];
const fl=i=>`<svg viewBox="0 0 30 20">${FLAG[i]}</svg>`,NOM=['Galego','Castellano','Català','Euskara'];
const clear=()=>{cur.forEach(x=>x.kill&&x.kill());cur=[]};
const hosted=/claude/.test(location.hostname)||location.protocol==='file:'||location.protocol==='blob:'||location.origin==='null';
try{const l=+localStorage.getItem('dqvs-lingua');if(l>=0&&l<4)LG=l}catch(e){}
function saved(){try{const o=JSON.parse(sessionStorage.getItem('dqvs-partida'));return o&&Date.now()-o.t<72e5?o:null}catch(e){return null}}
function proponer(){clear();app.innerHTML=`<main class="home pg"><button class="bk">${IC.back}<span>${tx('back')}</span></button><div class="pf"></div></main>`;pele(app.firstChild,'');app.querySelector('.bk').onclick=()=>history.back();propor(app.querySelector('.pf'));history.pushState({p:1},'');onpopstate=()=>{onpopstate=null;home()}}
const pele=(e,k)=>pintaFondo(e,k,'b');
function home(err){clear();document.documentElement.lang=IDIOMAS[LG];
  app.innerHTML=`<main class="home"><div class="lang"><button class="f0" aria-label="${NOM[LG]}" aria-expanded="false">${fl(LG)}</button><div class="fm" hidden>${[0,1,2,3].filter(i=>i!==LG).map(i=>`<button data-l="${i}" aria-label="${NOM[i]}">${fl(i)}</button>`).join('')}</div></div>
    ${VECINA()}<h1 class="logo">De quen<br>vés sendo</h1><p class="sb">${tx('sub')}</p>
    ${hosted?'':`<form class="cf"><label for="cd">${tx('code')}</label><div class="row"><input id="cd" maxlength="4" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="ABCD"><button class="btn go">${tx('go')}</button></div><p class="err">${err||''}</p></form>
    ${saved()?`<button class="btn go rc">${tx('recover')}</button>`:''}
    <button class="btn alt tvb"><svg viewBox="0 0 48 48"><path d="M16 4l8 9 8-9" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M8 12h32a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4zm3 6v18h26V18z" fill="currentColor" fill-rule="evenodd"/></svg>${tx('isTv')}</button>`}
    <button class="btn ${hosted?'go':'lnk'} dm">${tx('demo')}</button><p class="dn">${tx('demoN')}</p>${hosted?'':`<button class="btn lnk pp">${tx('prop')}</button>`}</main>`;pele(app.firstChild,'');
  const $=s=>app.querySelector(s);$('.f0').onclick=()=>{const m=$('.fm');m.hidden=!m.hidden;$('.f0').setAttribute('aria-expanded',!m.hidden)};
  app.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{setLG(+b.dataset.l);home()});
  if(!hosted){$('.cf').onsubmit=e=>{e.preventDefault();const c=$('#cd').value.toUpperCase().replace(/[^A-Z]/g,'');if(c.length===4)phone(c)};$('.tvb').onclick=()=>tv();const r=saved();if(r)$('.rc').onclick=()=>tv(r)}
  $('.dm').onclick=demo;const pp=$('.pp');if(pp)pp.onclick=proponer}
function tv(o){clear();VOZ.abrir();MUS.abrir();let c=o?.code||'';if(o)setLG(o.lg);while(c.length<4)c+='BCDFHJKLMNPRSTXZ'[Math.random()*16|0];app.innerHTML='<div class="full"></div>';
  cur=[new Tele(app.firstChild,(cb,st)=>busTV(c,cb,st),c)];wake();window.__tv=cur[0];if(o)cur[0].resume(o);
  try{document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{})}catch(e){}
  window.onbeforeunload=e=>{if(cur[0]?.ph==='play'){e.preventDefault();return''}}}
function phone(c){clear();let id;
  // a mesma persoa segue sendo a mesma aínda que abra outra lapela (agás que a primeira siga viva: dous xogadores no mesmo aparello)
  try{id=sessionStorage.getItem('dqvs-id');if(!id){const u=JSON.parse(localStorage.getItem('dqvs-vivo')||'[]'),h=Date.now()-(u[1]||0);if(u[0]&&h>5000&&h<108e5)id=u[0]}if(!id)id=uid();sessionStorage.setItem('dqvs-id',id)}catch(e){id=id||uid()}
  app.innerHTML='<div class="full"></div>';cur=[new Mobil(app.firstChild,(cb,st)=>busPh(c,id,cb,st),id,{sala:c,sair:()=>{try{sessionStorage.removeItem('dqvs-en')}catch(e){}try{history.replaceState(null,'',location.pathname+(LOCAL?'?local=1':''))}catch(e){}home()}})]}
function demo(){clear();VOZ.abrir();MUS.abrir();app.innerHTML='<div class="demo"><div class="dtv"></div><div class="dph"></div><button class="xs" aria-label="'+tx('leave')+'">'+IC.back+'</button></div>';const b=busMem();
  const t=new Tele(app.querySelector('.dtv'),cb=>b.tv(cb),'DEMO',{demo:1});const m=new Mobil(app.querySelector('.dph'),cb=>b.phone('eu',cb),'eu',{demo:1});cur=[t,m];window.__tv=t;app.querySelector('.xs').onclick=()=>home();
  // os de mentira entran cando xa estás dentro, para que mandes ti
  const w=setInterval(()=>{if(!cur.includes(t))return clearInterval(w);if(t.P.length){clearInterval(w);[0,1,2,3].forEach(i=>new Bot(b,i))}},200)}
const s=(location.search.match(/[?&]s=([A-Za-z]{4})/)||[])[1];
if(s)phone(s.toUpperCase());else home();
}
