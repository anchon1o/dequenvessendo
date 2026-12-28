/* Modo proba: xogadores de mentira que contestan, poñen caras e garabatean */
const BOTN=['Maruxa','Fuco','Sabela','Breixo'];
const BOTT=[['Un queixo con nome propio','Bailar cos ollos pechados','A culpa foi do can','Tres kilos de patacas','Non me lembro, pero estaba bo'],['Un queso con nombre propio','Bailar con los ojos cerrados','La culpa fue del perro','Tres kilos de patatas','No me acuerdo, pero estaba bueno'],['Un formatge amb nom propi','Ballar amb els ulls tancats','La culpa va ser del gos','Tres quilos de patates','No me\'n recordo, però era bo'],['Izen propioko gazta bat','Begiak itxita dantzatzea','Txakurraren errua izan zen','Hiru kilo patata','Ez naiz gogoratzen, baina ona zegoen']];
const cor=()=>CORES[7+Math.random()*11|0];
const suave=(x,q,pecha)=>{x.beginPath();x.moveTo(...q[0]);for(let i=1;i<q.length-1;i++)x.quadraticCurveTo(q[i][0],q[i][1],(q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2);x.lineTo(...q[q.length-1])};
function garabato(x,pts,c,w){x.strokeStyle=c;x.lineWidth=w;x.lineCap=x.lineJoin='round';const q=pts.map(p=>[p[0]+Math.random()*4-2,p[1]+Math.random()*4-2]);if(pts.length>9)suave(x,q);else{x.beginPath();q.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p))}x.stroke()}
const arco=(cx,cy,rx,ry,a=0,b=6.500,n=22)=>[...Array(n)].map((_,i)=>{const t=a+(b-a)*i/(n-1);return[cx+Math.cos(t)*rx,cy+Math.sin(t)*ry]});
function relleno(x,p,c){x.fillStyle=c;if(p.length>9){suave(x,p);x.fill();return}x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.fill()}
/* Os de mentira: catro personaxes do xerador de caras, con xesto */
const XENTE=[{pe:1,fo:0,fp:1,ca:0,pelo:7,co:3,ol:3,ce:0,na:0,bo:2,ba:0,le:0,ex:3,or:1,ro:5,rc:0,de:0},{pe:4,fo:1,fp:0,ca:2,pelo:1,co:0,ol:0,ce:1,na:1,bo:0,ba:3,le:0,ex:2,or:0,ro:4,rc:5,de:0},{pe:0,fo:2,fp:4,ca:1,pelo:5,co:4,ol:1,ce:4,na:3,bo:0,ba:0,le:1,ex:0,or:2,ro:2,rc:2,de:1},{pe:5,fo:3,fp:2,ca:4,pelo:3,co:0,ol:2,ce:0,na:2,bo:3,ba:2,le:0,ex:0,or:0,ro:8,rc:4,de:0}];
const botCara=(i,xe=0)=>caraURL(XENTE[i%4],xe);
async function botPinta(img,W,H,part){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.fillStyle='#fffdf8';x.fillRect(0,0,W,H);
  if(part==null){const i=await loadImg(img);x.drawImage(i,0,0,W,H);const k=W/480;x.scale(k,k);const r=Math.random()*4|0;
    if(r===0){const p=[[120,110],[110,20],[180,75],[240,5],[300,75],[370,20],[360,110]];relleno(x,p,'#f7c331');garabato(x,[...p,p[0]],'#1b1326',8)}
    if(r===1){garabato(x,[[240,290],[190,300],[140,270],[130,240]],'#1b1326',14);garabato(x,[[240,290],[290,300],[340,270],[350,240]],'#1b1326',14)}
    if(r===2){for(const s of[-1,1])garabato(x,arco(240+s*50,230,42,38),'#1b1326',14);garabato(x,[[226,225],[254,225]],'#1b1326',12)}
    if(r===3){const p=[[90,110],[390,110],[330,85],[310,0],[170,0],[150,85]];relleno(x,p,'#1b1326');garabato(x,[[165,75],[315,75]],'#e23b2e',18)}
    for(let i=0;i<3;i++)garabato(x,arco(40+Math.random()*60+(i%2)*330,60+Math.random()*340,12,12),cor(),9)}
  else{const q=cor(),k=W/480;x.scale(k,k);const h=320;
    if(part===0){relleno(x,arco(240,150,95,110),cor());garabato(x,arco(240,150,95,110),'#1b1326',9);for(const s of[-1,1]){garabato(x,arco(240+s*36,130,15,15),'#1b1326',7);garabato(x,[[240+s*60,60],[240+s*110,10]],'#1b1326',9)}garabato(x,arco(240,185,45,22,.2,2.900),'#a81e4d',10);garabato(x,[[205,255],[200,h+6]],'#1b1326',9);garabato(x,[[275,255],[280,h+6]],'#1b1326',9)}
    if(part===1){const p=[[200,0],[120,60],[150,310],[330,310],[360,60],[280,0]];relleno(x,p,q);garabato(x,p,'#1b1326',9);garabato(x,[[125,70],[40,160],[70,250]],'#1b1326',10);garabato(x,[[355,70],[440,130],[430,30]],'#1b1326',10);for(let i=0;i<4;i++)garabato(x,arco(240,70+i*62,9,9),'#1b1326',7)}
    if(part===2){for(const s of[-1,1]){garabato(x,[[240+s*70,0],[240+s*80,130],[240+s*62,265]],q,34);garabato(x,[[240+s*62,275],[240+s*130,290]],'#1b1326',30)}}}
  return jpg(c,9e4)}
// un asubío sintético para probar a fase do micrófono
function botSon(i){const R=12000,n=R*1.4|0,u=new Uint8Array(44+n*2),d=new DataView(u.buffer),w=(o,t)=>[...t].forEach((c,k)=>u[o+k]=c.charCodeAt(0));w(0,'RIFF');d.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,R,true);d.setUint32(28,R*2,true);d.setUint16(32,2,true);d.setUint16(34,16,true);w(36,'data');d.setUint32(40,n*2,true);let f=0;for(let k=0;k<n;k++){const t=k/R;f+=(220+i*90+160*Math.sin(t*(5+i*3)))/R;d.setInt16(44+k*2,(f%1<.5?1:-1)*7000*Math.min(1,(1.4-t)*5),true)}let t='';for(let k=0;k<u.length;k+=8192)t+=String.fromCharCode(...u.subarray(k,k+8192));return'data:audio/wav;base64,'+btoa(t)}
// unha escena do xogo fai de foto de galería
async function botFoto(n){const k=Object.keys(ESC)[n%Object.keys(ESC).length],s=(escena(k,'fo').replace(/<svg[^>]*>/,'')+escena(k,'fr').replace(/<svg[^>]*>/,'')).replace(/<\/svg>/g,''),i=await loadImg('data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="80 0 1440 900">${s}</svg>`)),c=document.createElement('canvas');c.width=800;c.height=500;c.getContext('2d').drawImage(i,0,0);return jpg(c,9e4)}
class Bot{constructor(bus,i){this.id='bot'+i;this.i=i;this.im={};this.b=bus.phone(this.id,m=>this.msg(m));setTimeout(()=>this.b.send({t:'hi',id:this.id,n:BOTN[i],face:botCara(i)}),500+i*650)}
  msg(m){if(m.t==='mis'){if(m.m&&!this.mt){this.mt=1;if(this.i!==1)setTimeout(()=>{this.mt=0;this.b.send({t:'mis',id:this.id,a:'ok',v:'bot'+(this.i+1)%4})},(window.MISB||60000)*(1+this.i*.6))}return}if(m.t==='img')this.im[m.key]=m.img;if(m.t!=='st'||!m.ask||m.scr.k===this.k)return;const c=m.scr;this.k=c.k;if(c.only&&!c.only.includes(this.id))return;
    const R=n=>Math.random()*n|0,on=m.pl.filter(p=>p.on),slow=['paint','text','photo','gal','three','feito','desc'].includes(c.kind);
    if(c.kind==='photo'||c.live){let n=0;const iv=setInterval(async()=>{if(this.k!==c.k||n++>4)return clearInterval(iv);const s=c.live?(this.w=this.w||{})[c.k]||(this.im[c.k]&&(this.w[c.k]=await botPinta(this.im[c.k],480,480))):botCara(this.i,1+Math.random()*5|0);if(s)this.b.send({t:'live',id:this.id,k:c.k,img:s})},1600+this.i*200)}
    if(c.kind==='uvas')c.ts.forEach((t,i)=>setTimeout(()=>this.k===c.k&&i<7+this.i&&this.b.send({t:'live',id:this.id,k:c.k,img:i+1}),t+400+this.i*150));
    setTimeout(async()=>{let v;const mine=c.mine?.[this.id]||[];
      if(c.kind==='pick')v=on[R(on.length)].id;if(c.kind==='pair')v=mix(on).slice(0,2).map(p=>p.id);
      if(c.kind==='opts'){const o=c.opts.map((_,i)=>i).filter(i=>!mine.includes(i));v=o[R(o.length)]}
      if(c.kind==='scale')v=R(11);if(c.kind==='count')v={y:R(2),n:R(on.length+1)};if(c.kind==='text')v=BOTT[LG][(this.i+c.k)%5];
      if(c.kind==='order')v=mix(c.ids);if(c.kind==='feito')v=1;if(c.kind==='desc')v=BOTT[LG][(this.i+c.k)%5];if(c.kind==='three')v=[0,1,2].map(i=>BOTT[LG][(this.i+i)%5]);if(c.kind==='mic')v=botSon(this.i);if(c.kind==='cards')v=c.cards.map(()=>R(2));if(c.kind==='text'&&c.f==='palabra')v=['Festa','Festa','Ruído','Cedo'][this.i];if(c.kind==='text'&&c.f==='infil')v=['Lémbrame ao verán','Hai na casa da avoa','Depende do día','Mellor con xente'][this.i];if(c.kind==='uvas')v=5+R(8);if(c.kind==='gal')v=c.cats?{img:await botFoto(this.i+c.k),c:c.cats[this.id][0]}:await botPinta(null,720,480,this.i%3);if(c.kind==='text'&&c.f==='telepa')v=['Toalla','Toallas','Sombrilla','A toalla'][this.i];if(c.kind==='photo')v=botCara(this.i,1+Math.random()*5|0);
      if(c.kind==='paint')v=c.strip?await botPinta(null,720,480,c.part):this.w?.[c.k]||await(this.im[c.k]?botPinta(this.im[c.k],480,480):botPinta(null,720,480,(this.i+c.k)%3));
      this.b.send({t:'a',id:this.id,k:c.k,v,j:!!c.joker&&Math.random()<.15})},c.kind==='uvas'?c.ts[11]+1500:(slow?7000:2200)+Math.random()*(slow?5000:4000))}}
