/* Música de fondo, feita no momento (sen ficheiros). Catro temas con melodía clara, por graos conxuntos:
   vecina (votar), pensar (escribir e deducir), festa (debuxar e fotos) e muineira (final).
   Un tema por fase: baixa cando fala a veciña, cala cando hai que oír á xente e acelera cando se acaba o tempo. */
const MUS=(()=>{
const N={C:0,D:2,E:4,F:5,G:7,A:9,B:11},midi=s=>{const m=/^([A-G])([#b]?)(\d)$/.exec(s);return 12*(+m[3]+1)+N[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)},hz=m=>440*2**((m-69)/12);
// compás a compás: "acorde: nota+duración en corcheas …" (- é silencio)
const T={
vecina:{bpm:108,ts:8,sw:.16,lead:'clar',beat:'paseo',m:`G: B4.2 A4.1 G4.1 A4.2 B4.2|Am: C5.3 B4.1 A4.4|D7: A4.2 B4.1 C5.1 D5.2 C5.2|G: B4.3 A4.1 G4.4|C: E5.3 D5.1 C5.2 D5.2|G: D5.3 C5.1 B4.4|D7: C5.2 B4.1 A4.1 B4.1 A4.1 G4.1 F#4.1|G: G4.6 -.2
Em: E4.2 F#4.1 G4.1 A4.2 B4.2|Bm: B4.3 A4.1 F#4.4|C: G4.2 A4.1 B4.1 C5.2 B4.2|D: A4.6 -.2|Em: E4.2 F#4.1 G4.1 A4.2 B4.2|Bm: D5.3 C#5.1 B4.4|C: C5.2 D5.1 E5.1 D5.2 C5.2|D7: B4.2 A4.4 -.2`,o:'AABA'},
pensar:{bpm:92,ts:8,sw:.2,lead:'marimba',beat:'dedos',m:`Dm: D4.2 E4.1 F4.1 E4.2 D4.2|Dm: E4.1 F4.1 G4.2 F4.2 -.2|Gm: G4.2 A4.1 Bb4.1 A4.2 G4.2|A7: A4.4 G4.2 E4.2|Dm: F4.2 G4.1 A4.1 G4.2 F4.2|Bb: F4.2 E4.1 D4.1 E4.2 F4.2|A7: E4.2 F4.1 E4.1 D4.2 C#4.2|Dm: D4.4 -.4
F: A4.3 Bb4.1 C5.2 A4.2|C: G4.3 A4.1 Bb4.2 G4.2|Dm: F4.3 G4.1 A4.2 F4.2|A7: E4.5 -.3|Bb: D5.3 C5.1 Bb4.2 A4.2|F: C5.3 Bb4.1 A4.2 G4.2|A7: G4.2 A4.1 Bb4.1 A4.2 C#5.2|Dm: D5.4 -.4`,o:'AABA'},
festa:{bpm:124,ts:8,sw:0,lead:'acor',beat:'cumbia',m:`C: E5.2 F5.1 G5.1 G5.2 F5.2|Am: E5.3 D5.1 C5.4|F: A4.2 B4.1 C5.1 D5.2 C5.2|G: B4.3 C5.1 D5.4|C: E5.2 F5.1 G5.1 A5.2 G5.2|Am: F5.2 E5.1 D5.1 E5.4|G7: D5.2 E5.1 D5.1 C5.2 B4.2|C: C5.6 -.2
F: C5.3 D5.1 C5.2 A4.2|C: G4.2 A4.1 B4.1 C5.4|G: B4.3 C5.1 B4.2 A4.2|C: G4.6 -.2|F: C5.3 D5.1 E5.2 F5.2|C: E5.3 D5.1 C5.4|Dm: D5.2 E5.1 F5.1 E5.2 D5.2|G7: D5.6 -.2`,o:'AABA'},
muineira:{bpm:116,ts:6,sw:0,lead:'gaita',beat:'muin',m:`G: B4.2 C5.1 D5.2 B4.1|C: C5.1 B4.1 A4.1 G4.2 A4.1|G: B4.2 C5.1 D5.2 B4.1|D: A4.1 B4.1 A4.1 A4.3|G: B4.2 C5.1 D5.2 E5.1|C: E5.1 D5.1 C5.1 B4.2 C5.1|D: D5.1 C5.1 B4.1 A4.1 B4.1 F#4.1|G: G4.3 G4.3
G: D5.2 E5.1 D5.2 B4.1|C: C5.1 D5.1 C5.1 E5.3|G: D5.2 E5.1 D5.2 B4.1|D: A4.1 B4.1 C5.1 A4.3|G: D5.2 E5.1 D5.2 B4.1|C: E5.1 F#5.1 G5.1 E5.2 C5.1|D: D5.1 C5.1 B4.1 A4.2 F#4.1|G: G4.6`,o:'AABB'}};
const ac=s=>{const m=/^([A-G][b#]?)(m?)(7?)$/.exec(s),r=midi(m[1]+'3'),t=m[2]?3:4;return{r:r>54?r-12:r,n:[r,r+t,r+7,...(m[3]?[r+10]:[])].map(x=>x<55?x+12:x)}};
for(const k in T){const t=T[k],[A,B]=t.m.split('\n').map(p=>p.trim().split('|').map(b=>{const[c,...n]=b.trim().split(/:?\s+/);let i=0;return{c:ac(c),n:n.map(x=>{const[p,d]=x.split('.'),e={i,d:+d,m:p==='-'?null:midi(p)};i+=+d;return e}),L:i}}));
  t.bars=[...t.o].flatMap(x=>x==='A'?A:B)}
// que tema vai con cada fase; null: silencio, porque hai que oír a xente
const TEMA={autor:'pensar',trola:'pensar',titular:'pensar',tres:'pensar',infil:'pensar',punto:'pensar',palabra:'pensar',telepa:'pensar',mision:'pensar',partir:'pensar',
  cara:'festa',pinta:'festa',relevo:'festa',cadaver:'festa',telef:'festa',carrete:'festa',gale:'festa',cazaf:'festa',espello:'festa',meme:'festa',rank:'festa',album:'muineira',son:'festa',reto:'festa'};
let A,out,mel,res,bz,cur=null,want=null,i=0,t=0,vol=0,pr=0,iv,nadal=false;
const setup=(a,dst)=>{A=a;out=A.createGain();out.gain.value=0;const c=A.createDynamicsCompressor();c.threshold.value=-16;c.ratio.value=3;out.connect(c).connect(dst);mel=A.createGain();mel.gain.value=1;mel.connect(out);res=A.createGain();res.gain.value=1;res.connect(out);
  // un eco curto dálle sala sen emborronar
  const d=A.createDelay(.5),g=A.createGain(),f=A.createBiquadFilter();d.delayTime.value=.19;g.gain.value=.16;f.type='lowpass';f.frequency.value=2200;mel.connect(d);d.connect(f).connect(g).connect(out);g.connect(d);
  bz=A.createBuffer(1,A.sampleRate,A.sampleRate);const x=bz.getChannelData(0);let s=7;for(let k=0;k<x.length;k++){s=s*16807%2147483647;x[k]=s/1073741824-1}};
const env=(g,T,a,v,d,r)=>{g.gain.setValueAtTime(.0001,T);g.gain.linearRampToValueAtTime(v,T+a);g.gain.setValueAtTime(v,Math.max(T+a,T+d-r));g.gain.exponentialRampToValueAtTime(.0001,T+d+r*.4)};
const osc=(ty,f,T,d,to,det=0)=>{const o=A.createOscillator();o.type=ty;o.frequency.value=f;o.detune.value=det;o.connect(to);o.start(T);o.stop(T+d);return o};
const perc=(f,T,v,d,ty='sine',to=res)=>{const g=A.createGain();g.gain.setValueAtTime(.0001,T);g.gain.linearRampToValueAtTime(v,T+.004);g.gain.exponentialRampToValueAtTime(.0001,T+d);g.connect(to);return osc(ty,f,T,d+.02,g)};
const ruido=(T,v,d,f,q=1,ty='bandpass')=>{const s=A.createBufferSource(),b=A.createBiquadFilter(),g=A.createGain();s.buffer=bz;b.type=ty;b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,T);g.gain.exponentialRampToValueAtTime(.0001,T+d);s.connect(b).connect(g).connect(res);s.start(T,Math.random()*.5);s.stop(T+d+.02)};
const bombo=(T,v=.5)=>{const o=perc(130,T,v,.2);o.frequency.setValueAtTime(130,T);o.frequency.exponentialRampToValueAtTime(48,T+.09)};
const LEAD={
 clar(m,T,d){const g=A.createGain(),f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=1500+hz(m);f.Q.value=.6;f.connect(g).connect(mel);env(g,T,.025,.17,d*.94,.05);const o=osc('square',hz(m),T,d+.1,f),l=A.createOscillator(),lg=A.createGain();l.frequency.value=5.2;lg.gain.setValueAtTime(0,T);lg.gain.linearRampToValueAtTime(d>.5?9:0,T+Math.min(d,.45));l.connect(lg).connect(o.detune);l.start(T);l.stop(T+d+.1)},
 marimba(m,T,d){perc(hz(m),T,.42,.75,'sine',mel);perc(hz(m)*3.95,T,.09,.12,'sine',mel);perc(hz(m)*2,T,.07,.3,'triangle',mel)},
 acor(m,T,d){const g=A.createGain(),f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=2600;f.connect(g).connect(mel);env(g,T,.03,.085,d*.92,.05);osc('sawtooth',hz(m),T,d+.1,f,-7);osc('sawtooth',hz(m),T,d+.1,f,8);osc('square',hz(m)/2,T,d+.1,f)},
 gaita(m,T,d){const g=A.createGain(),f=A.createBiquadFilter();f.type='bandpass';f.frequency.value=1500;f.Q.value=.5;f.connect(g).connect(mel);env(g,T,.012,.17,d*.97,.03);osc('sawtooth',hz(m),T,d+.1,f);osc('square',hz(m),T,d+.1,f,5);if(d>.35)perc(hz(m+2),T,.05,.05,'triangle',mel)}};
const baixo=(m,T,d,v=.34)=>{const g=A.createGain(),f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=620;f.connect(g).connect(res);g.gain.setValueAtTime(.0001,T);g.gain.linearRampToValueAtTime(v,T+.01);g.gain.exponentialRampToValueAtTime(.0001,T+d);osc('triangle',hz(m),T,d+.02,f);osc('sawtooth',hz(m),T,d+.02,f).detune.value=3};
const raspa=(c,T,d,v=.045)=>c.n.forEach((m,k)=>perc(hz(m),T+k*.006,v,d,'triangle'));
const BEAT={
 paseo(k,c,T,e){if(k%4===0){baixo(c.r-(k===4?5:0),T,e*2.2);bombo(T,.3)}if(k%4===2){raspa(c,T,.16);ruido(T,.09,.07,2600,.8)}ruido(T,k%2?.018:.032,.035,8200,1,'highpass')},
 dedos(k,c,T,e){if(k===0||k===3||k===4)baixo(c.r+(k===4?7:0),T,e*1.7,.3);if(k%4===2){ruido(T,.12,.05,1700,3);raspa(c,T,.12,.03)}if(k===0)bombo(T,.26);if(k%2)ruido(T,.022,.03,7600,1,'highpass')},
 cumbia(k,c,T,e){if(k===0||k===4||k===6)baixo(c.r+(k===6?7:k===4?(c.n[1]-c.n[0])%12:0),T,e*1.7);if(k%4===0)bombo(T,.4);if(k%4===2){ruido(T,.16,.1,1900,.7);raspa(c,T,.17)}if(k%4===3)raspa(c,T,.1,.028);ruido(T,k%2?.045:.02,k%2?.07:.03,6400,1.5)},
 muin(k,c,T,e){if(k%3===0){baixo(c.r+(k?7:0),T,e*2.4);bombo(T,k?.3:.42)}if(k%3===2)raspa(c,T,.13);ruido(T,k%3?.05:.12,.06,k%3?6800:3200,1.4);if(!k)perc(hz(55),T,.05,e*5.6,'sawtooth')}};
// campaíñas por riba de todo cando o lugar é de Nadal
const axoujere=T=>{for(const f of[5200,6700,8100])perc(f,T,.012,.09,'triangle')};
const nota=()=>{const s=T[cur],e=60/s.bpm/(s.ts===6?3:2)/(1+.22*pr),k=i%s.ts,b=s.bars[(i/s.ts|0)%s.bars.length],Tn=t+(k%2&&s.sw?e*s.sw:0);
  BEAT[s.beat](k,b.c,Tn,e);const n=b.n.find(n=>n.i===k);if(n&&n.m!=null)LEAD[s.lead](n.m,Tn,n.d*e-(k%2?e*s.sw:0));if(nadal&&(s.ts===6?k%3===0:k%2===0))axoujere(Tn);
  if(pr&&k%2===1)ruido(Tn+e*.5,.04,.03,9000,1,'highpass');t+=e;i++};
const lazo=()=>{if(!A||A.state!=='running')return;const n=A.currentTime;if(cur!==want){vol=0;out.gain.setTargetAtTime(.0001,n,.09);if(!cur||n>(lazo.c||(lazo.c=n+.38))){lazo.c=0;cur=want;i=0;t=n+.08}else if(cur&&t<n)t=n;}
  else if(cur){lazo.c=0;out.gain.setTargetAtTime(vol,n,.14)}
  if(!cur)return;if(t<n)t=n+.05;if(cur===want)while(t<n+.35)nota()};
return{T,TEMA,ctx(){return A},_v(){return{cur,want,vol,pr,nadal,g:out&&+out.gain.value.toFixed(2),mel,res}},
 abrir(){try{if(!A){const C=window.AudioContext||window.webkitAudioContext;const a=new C();setup(a,a.destination)}if(A.state!=='running')A.resume();if(!iv)iv=setInterval(lazo,90)}catch(e){}},
 // chámao a tele catro veces por segundo co que está a pasar
 pon(tema,v,presa,nd){want=v>0?tema:null;if(cur===want)vol=v;else vol=0;pr=presa?1:0;nadal=nd},
 fin(){want=cur=null;if(A)try{out.gain.setTargetAtTime(.0001,A.currentTime,.05)}catch(e){}},
 _proba(a,k,seg,nd){setup(a,a.destination);out.gain.value=.8;cur=k;i=0;t=.05;nadal=nd;while(t<seg)nota()}}
})();
