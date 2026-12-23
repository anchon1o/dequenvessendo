/* Modo proba: xogadores de mentira que contestan, poñen caras e garabatean */
const BOTN=['Maruxa','Fuco','Sabela','Breixo'];
const BOTT=[['Un queixo con nome propio','Bailar cos ollos pechados','A culpa foi do can','Tres kilos de patacas','Non me lembro, pero estaba bo'],['Un queso con nombre propio','Bailar con los ojos cerrados','La culpa fue del perro','Tres kilos de patatas','No me acuerdo, pero estaba bueno'],['Un formatge amb nom propi','Ballar amb els ulls tancats','La culpa va ser del gos','Tres quilos de patates','No me\'n recordo, però era bo'],['Izen propioko gazta bat','Begiak itxita dantzatzea','Txakurraren errua izan zen','Hiru kilo patata','Ez naiz gogoratzen, baina ona zegoen']];
const cor=()=>CORES[7+Math.random()*11|0];
function garabato(x,pts,c,w){x.strokeStyle=c;x.lineWidth=w;x.lineCap=x.lineJoin='round';x.beginPath();pts.forEach((p,i)=>{const X=p[0]+Math.random()*8-4,Y=p[1]+Math.random()*8-4;i?x.lineTo(X,Y):x.moveTo(X,Y)});x.stroke()}
const arco=(cx,cy,rx,ry,a=0,b=6.500,n=22)=>[...Array(n)].map((_,i)=>{const t=a+(b-a)*i/(n-1);return[cx+Math.cos(t)*rx,cy+Math.sin(t)*ry]});
function relleno(x,p,c){x.fillStyle=c;x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.fill()}
function botCara(sem,W=480){const c=document.createElement('canvas');c.width=c.height=W;const x=c.getContext('2d'),k=W/480;x.scale(k,k);const fo=['#bfe3f5','#f7c331','#f58fb8','#19b5b0'][sem%4],pe=['#ffdbc4','#c68642','#f1c27d','#7a4a2a'][sem%4],pl=['#a81e4d','#1b1326','#f2762e','#23408f'][sem%4];
  x.fillStyle=fo;x.fillRect(0,0,480,480);relleno(x,[[90,480],[130,395],[215,370],[265,370],[350,395],[390,480]],cor());
  const pel=sem%2?arco(240,205,140,150,2.700,6.700):[...arco(240,220,155,165,2.400,7.030),[330,420],[150,420]];relleno(x,pel,pl);relleno(x,[[205,330],[275,330],[280,395],[240,412],[200,395]],pe);relleno(x,arco(240,238,108+sem*3,130),pe);garabato(x,arco(240,238,108+sem*3,130),'#1b1326',5);
  relleno(x,[...arco(240,175,118,88,3.250,6.170),[330,150],[250,140],[170,165]],pl);
  for(const s of[-1,1]){garabato(x,arco(240+s*44,228,16,8+Math.random()*12),'#1b1326',5);relleno(x,arco(240+s*44+Math.random()*8-4,230,7,7),'#1b1326');garabato(x,[[240+s*66,196-Math.random()*16],[240+s*44,190-Math.random()*16],[240+s*24,198]],pl,9)}
  garabato(x,[[242,235],[228,276],[246,282]],'#1b1326',5);const m=Math.random();m<.35?garabato(x,arco(240,305,42,22,.2,2.940),'#a81e4d',9):m<.7?(relleno(x,arco(240,318,26,26),'#a81e4d'),garabato(x,arco(240,318,26,26),'#1b1326',5)):garabato(x,[[200,322],[225,312],[250,324],[282,310]],'#a81e4d',9);return c}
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
class Bot{constructor(bus,i){this.id='bot'+i;this.i=i;this.im={};this.b=bus.phone(this.id,m=>this.msg(m));setTimeout(()=>this.b.send({t:'hi',id:this.id,n:BOTN[i],face:botCara(i).toDataURL('image/jpeg',.8)}),500+i*650)}
  msg(m){if(m.t==='img')this.im[m.key]=m.img;if(m.t==='st'&&m.ph==='play'&&m.scr.kind==='look'&&m.scr.k!==this.rk){this.rk=m.scr.k;if(Math.random()<.5)setTimeout(()=>this.b.send({t:'r',id:this.id,v:Math.random()*5|0}),1200+Math.random()*2500)}if(m.t!=='st'||!m.ask||m.scr.k===this.k)return;const c=m.scr;this.k=c.k;if(c.only&&!c.only.includes(this.id))return;
    const R=n=>Math.random()*n|0,on=m.pl.filter(p=>p.on),slow=['paint','text','photo'].includes(c.kind);
    if(c.kind==='photo'||c.live){let n=0;const iv=setInterval(async()=>{if(this.k!==c.k||n++>4)return clearInterval(iv);const s=c.live?(this.w=this.w||{})[c.k]||(this.im[c.k]&&(this.w[c.k]=await botPinta(this.im[c.k],480,480))):botCara(this.i,150).toDataURL('image/jpeg',.6);if(s)this.b.send({t:'live',id:this.id,k:c.k,img:s})},1600+this.i*200)}
    setTimeout(async()=>{let v;const mine=c.mine?.[this.id]||[];
      if(c.kind==='pick')v=on[R(on.length)].id;if(c.kind==='pair')v=mix(on).slice(0,2).map(p=>p.id);
      if(c.kind==='opts'){const o=c.opts.map((_,i)=>i).filter(i=>!mine.includes(i));v=o[R(o.length)]}
      if(c.kind==='scale')v=R(11);if(c.kind==='count')v={y:R(2),n:R(on.length+1)};if(c.kind==='text')v=BOTT[LG][(this.i+c.k)%5];
      if(c.kind==='photo')v=botCara(this.i).toDataURL('image/jpeg',.8);
      if(c.kind==='paint')v=c.strip?await botPinta(null,720,480,c.part):this.w?.[c.k]||await botPinta(this.im[c.k],480,480);
      this.b.send({t:'a',id:this.id,k:c.k,v,j:!!c.joker&&Math.random()<.15})},(slow?7000:2200)+Math.random()*(slow?5000:4000))}}
