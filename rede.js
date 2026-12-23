/* Rede: Supabase Realtime (só mensaxes; non se garda nada en ningunha táboa).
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
  const ch=sb().channel(topic,{config:{broadcast:{self:false,ack:false}}});
  ch.on('broadcast',{event:'m'},({payload})=>cb(payload)).subscribe(s=>{if(s==='SUBSCRIBED')onst&&onst(true);else if(s==='CHANNEL_ERROR'||s==='TIMED_OUT'||s==='CLOSED')onst&&onst(false)});
  return()=>sb().removeChannel(ch)}
const emit=(topic,m,tries)=>{if(LOCAL){const b=new BroadcastChannel(topic);b.postMessage(m);setTimeout(()=>b.close(),200);return Promise.resolve(true)}return post(topic,m,tries)};
const topic=(code,x)=>'dqvs-'+code+(x?'-'+x:'');
const busTV=(code,cb,st)=>{const off=listen(topic(code,'tv'),cb,st);return{all:(m,t)=>emit(topic(code),m,t),to:(id,m)=>emit(topic(code,id),m),off}};
const busPh=(code,id,cb,st)=>{const a=listen(topic(code),cb,st),b=listen(topic(code,id),cb);return{send:(m,t)=>emit(topic(code,'tv'),m,t),off(){a();b()}}};
// Modo proba: todo na mesma páxina
function busMem(){const tv=[],ph={};return{tv:(cb)=>{tv.push(cb);return{all:m=>{for(const k in ph)setTimeout(()=>ph[k]&&ph[k](m),0)},to:(id,m)=>setTimeout(()=>ph[id]&&ph[id](m),0),off(){}}},
  phone:(id,cb)=>{ph[id]=cb;return{send:m=>{setTimeout(()=>tv.forEach(f=>f(m)),0);return Promise.resolve(true)},off(){delete ph[id]}}}}}
