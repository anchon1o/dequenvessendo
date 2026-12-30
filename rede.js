/* Rede: Supabase Realtime (só mensaxes; non se garda nada en ningunha táboa).
   Todo vai cifrado (AES-GCM): a tele crea unha chave por partida e dálla a cada móbil cun intercambio ECDH. Por Supabase só pasa texto cifrado, fotos incluídas.
   Canles: dqvs-CODIGO (tele → todos), dqvs-CODIGO-id (tele → un móbil), dqvs-CODIGO-tv (móbiles → tele) */
const SB_URL='https://pmvbllviitutbnoqpnrs.supabase.co';
const SB_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBtdmJsbHZpaXR1dGJub3FwbnJzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk4MTE3NTAsImV4cCI6MjEwNTM4Nzc1MH0.5WMnLv9oY3PXXLjCrxukt6qu2xkNwOvrkbcxYqUrdgo';
const LOCAL=/[?&]local=1/.test(location.search);
const uid=()=>Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-3);
let _sb=null;
const sb=()=>_sb||(_sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:false,autoRefreshToken:false}}));
async function post(topic,payload,tries=3){
  for(let i=0;i<tries;i++){
    try{const r=await fetch(SB_URL+'/realtime/v1/api/broadcast',{method:'POST',headers:{apikey:SB_KEY,Authorization:'Bearer '+SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({messages:[{topic,event:'m',payload,private:false}]})});
      if(r.ok)return true}catch(e){}
    await new Promise(r=>setTimeout(r,500*(i+1)))}
  return false}
function listen(topic,cb,onst){
  if(LOCAL){const b=new BroadcastChannel(topic);b.onmessage=e=>cb(e.data);setTimeout(()=>onst&&onst(true),30);return()=>b.close()}
  if(!window.supabase){setTimeout(()=>onst&&onst(false),0);return()=>{}}
  const S=sb(),ch=S.channel(topic,{config:{broadcast:{self:false,ack:false}}});
  ch.on('broadcast',{event:'m'},({payload})=>cb(payload)).subscribe(s=>{if(s==='SUBSCRIBED')onst&&onst(true);else if(s==='CHANNEL_ERROR'||s==='TIMED_OUT'||s==='CLOSED')onst&&onst(false)});
  return()=>{try{S.removeChannel(ch)}catch(e){}}}
const emit=(topic,m,tries)=>{if(LOCAL){const b=new BroadcastChannel(topic);b.postMessage(m);setTimeout(()=>b.close(),200);return Promise.resolve(true)}return post(topic,m,tries)};
const topic=(code,x)=>'dqvs-'+code+(x?'-'+x:'');
// conexión nova de raíz, por se a anterior quedou morta (móbil bloqueado, cambio de wifi…)
const novaRede=()=>{if(LOCAL||!_sb)return;try{_sb.removeAllChannels();_sb.realtime.disconnect()}catch(e){}_sb=null};
// ---- cifrado
const SUB=window.crypto?.subtle,b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)},de64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const pecha=async(k,m)=>{const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await SUB.encrypt({name:'AES-GCM',iv},k,typeof m==='string'?new TextEncoder().encode(m):m)),u=new Uint8Array(12+c.length);u.set(iv);u.set(c,12);return b64(u)};
const abre=async(k,s)=>{const u=de64(s);return new Uint8Array(await SUB.decrypt({name:'AES-GCM',iv:u.subarray(0,12)},k,u.subarray(12)))};
const parDH=()=>SUB.generateKey({name:'ECDH',namedCurve:'P-256'},false,['deriveKey']),pubDH=async p=>b64(new Uint8Array(await SUB.exportKey('raw',p.publicKey)));
const comun=async(p,s)=>SUB.deriveKey({name:'ECDH',public:await SUB.importKey('raw',de64(s),{name:'ECDH',namedCurve:'P-256'},false,[])},p.privateKey,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
const cola=()=>{let p=Promise.resolve();return f=>p=p.then(f,f)}; // en orde, aínda que cifrar sexa asíncrono
function busTV(code,cb,st){let K,raw,par,pub;const listo=(async()=>{if(!SUB)return;raw=crypto.getRandomValues(new Uint8Array(32));K=await SUB.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt']);par=await parDH();pub=await pubDH(par)})(),ent=cola();let rk=0;
  const sela=async m=>{await listo;return K?{x:await pecha(K,JSON.stringify(m))}:m};
  const off=listen(topic(code,'tv'),m=>ent(async()=>{await listo;if(m?.t==='hs'){emit(topic(code,m.id),K&&m.p?{t:'hk',p:pub,k:await pecha(await comun(par,m.p),raw)}:{t:'hk'});return}
    if(!K){if(!m?.x)cb(m);return}if(!m?.x)return;let d;try{d=JSON.parse(new TextDecoder().decode(await abre(K,m.x)))}catch(e){if(Date.now()-rk>1500){rk=Date.now();emit(topic(code),{t:'rk'})}return}cb(d)}),st);
  return{all:async(m,t)=>emit(topic(code),await sela(m),t),to:async(id,m)=>emit(topic(code,id),await sela(m)),off}}
function busPh(code,id,cb,st){let K=null,par,fin=false,plano=false,ok=false,ul=0,W=[];const ent=cola(),pide=async()=>{if(fin||Date.now()-ul<900)return;ul=Date.now();if(SUB&&!par)par=await parDH();emit(topic(code,'tv'),{t:'hs',id,p:SUB?await pubDH(par):null})};
  const ten=()=>K||plano,iv=setInterval(()=>{if(ok&&!ten()&&W.length)pide()},1500);
  const rx=m=>ent(async()=>{if(fin||!m)return;if(m.t==='rk'){pide();return}
    if(m.t==='hk'){if(!m.k){plano=true}else{try{K=await SUB.importKey('raw',await abre(await comun(par,m.p),m.k),'AES-GCM',false,['encrypt','decrypt'])}catch(e){return}}W.splice(0).forEach(f=>f(true));st&&st(true);return}
    if(plano&&!m.x)return cb(m);if(!m.x)return;if(!K){pide();return}let d;try{d=JSON.parse(new TextDecoder().decode(await abre(K,m.x)))}catch(e){pide();return}cb(d)});
  const a=listen(topic(code),rx,o=>{ok=o;if(o)pide();else st&&st(false)}),b=listen(topic(code,id),rx);
  const chave=()=>ten()?Promise.resolve(true):new Promise(r=>{W.push(r);pide();setTimeout(()=>r(false),4000)});
  return{send:async(m,t)=>{if(!await chave())return false;return emit(topic(code,'tv'),plano?m:{x:await pecha(K,JSON.stringify(m))},t)},off(){fin=true;clearInterval(iv);a();b()}}}
// Modo proba: todo na mesma páxina
function busMem(){const tv=[],ph={};return{tv:(cb)=>{tv.push(cb);return{all:m=>{for(const k in ph)setTimeout(()=>ph[k]&&ph[k](m),0)},to:(id,m)=>setTimeout(()=>ph[id]&&ph[id](m),0),off(){}}},
  phone:(id,cb)=>{ph[id]=cb;return{send:m=>{setTimeout(()=>tv.forEach(f=>f(m)),0);return Promise.resolve(true)},off(){delete ph[id]}}}}}
