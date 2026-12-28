/* Ensina iso: cada quen trae unha imaxe do que se lle pide (un lugar, un animal, un prato…) e o xogo pregunta sobre ela.
   Vale unha foto da galería, unha feita no momento, un debuxo ou un debuxo do propio xogo: ninguén queda fóra por non dar permisos.
   GALE[k].n: o que se pide. Preguntas: formato|galego|castelán|catalán|éuscaro. As novas, ao final do seu bloque. Teñen que poder contestarse só mirando a imaxe.
   q: vótase a unha persoa · n: nota do 0 ao 10, puntúa quen queda preto da media · d: dúas opcións, gaña a maioría · t: escríbese e vótase · a: unha palabra, puntúa quen coincide */
const GALE={
luga:{n:['Un lugar','Un lugar','Un lloc','Leku bat'],q:`
q|Quen quedaría aquí a vivir sen pensalo?|¿Quién se quedaría aquí a vivir sin pensarlo?|Qui es quedaria a viure aquí sense pensar-s'ho?|Nor geratuko litzateke hemen bizitzen pentsatu gabe?
q|A quen botarían deste sitio?|¿A quién echarían de este sitio?|A qui farien fora d'aquest lloc?|Nor botako lukete leku honetatik?
n|Que nota ten este sitio para unha festa?|¿Qué nota tiene este sitio para una fiesta?|Quina nota té aquest lloc per a una festa?|Zer nota merezi du leku honek festa baterako?
d|Neste sitio pasa: Unha comedia / Unha de medo|En este sitio pasa: Una comedia / Una de miedo|En aquest lloc hi passa: Una comèdia / Una de por|Leku honetan gertatzen da: Komedia bat / Beldurrezko bat
t|O cartel que habería na entrada|El cartel que habría en la entrada|El cartell que hi hauria a l'entrada|Sarreran egongo litzatekeen kartela
a|A que cheira aquí? Unha palabra|¿A qué huele aquí? Una palabra|De què fa olor aquí? Una paraula|Zer usain dago hemen? Hitz bat`},
pais:{n:['Unha paisaxe','Un paisaje','Un paisatge','Paisaia bat'],q:`
q|Quen se perdería aquí na primeira media hora?|¿Quién se perdería aquí en la primera media hora?|Qui es perdria aquí la primera mitja hora?|Nor galduko litzateke hemen lehen ordu erdian?
q|Quen aguantaría un mes vivindo aquí, sen cobertura?|¿Quién aguantaría un mes viviendo aquí, sin cobertura?|Qui aguantaria un mes vivint aquí, sense cobertura?|Nork iraungo luke hilabete hemen bizitzen, estaldurarik gabe?
n|Canto apetece estar aquí agora mesmo?|¿Cuánto apetece estar aquí ahora mismo?|Quant ve de gust ser aquí ara mateix?|Zenbat gogo dago orain bertan hemen egoteko?
d|Aquí, mellor: Unha sesta / Unha camiñada|Aquí, mejor: Una siesta / Una caminata|Aquí, millor: Una migdiada / Una caminada|Hemen, hobeto: Siesta bat / Ibilaldi bat
t|Título da película que se roda aquí|Título de la película que se rueda aquí|Títol de la pel·lícula que es roda aquí|Hemen filmatzen den filmaren izenburua
a|Algo que levarías aquí. Unha palabra|Algo que llevarías aquí. Una palabra|Una cosa que portaries aquí. Una paraula|Hona ekarriko zenukeen zerbait. Hitz bat`},
edif:{n:['Un edificio','Un edificio','Un edifici','Eraikin bat'],q:`
q|Quen viviría aquí sen queixarse nunca?|¿Quién viviría aquí sin quejarse nunca?|Qui viuria aquí sense queixar-se mai?|Nor biziko litzateke hemen inoiz kexatu gabe?
q|Quen sería presidente ou presidenta desta comunidade?|¿Quién presidiría esta comunidad de vecinos?|Qui presidiria aquesta comunitat de veïns?|Nor izango litzateke auzokide elkarte honetako burua?
n|Que nota lle poñedes ao edificio?|¿Qué nota le ponéis al edificio?|Quina nota poseu a l'edifici?|Zer nota jartzen diozue eraikinari?
d|Con este edificio faría: Un museo / Un hotel|Con este edificio haría: Un museo / Un hotel|Amb aquest edifici faria: Un museu / Un hotel|Eraikin honekin egingo nuke: Museo bat / Hotel bat
t|O anuncio para vendelo, nunha frase|El anuncio para venderlo, en una frase|L'anunci per vendre'l, en una frase|Saltzeko iragarkia, esaldi batean
a|Que hai no soto? Unha palabra|¿Qué hay en el sótano? Una palabra|Què hi ha al soterrani? Una paraula|Zer dago sotoan? Hitz bat`},
obxe:{n:['Un obxecto','Un objeto','Un objecte','Gauza bat'],q:`
q|Quen o rompería en menos dunha semana?|¿Quién lo rompería en menos de una semana?|Qui el trencaria en menys d'una setmana?|Nork hautsiko luke astebete baino lehen?
q|Quen o levaría para a súa casa sen dicir nada?|¿Quién se lo llevaría a su casa sin decir nada?|Qui se l'emportaria a casa sense dir res?|Nork eramango luke etxera ezer esan gabe?
n|Canto serve nunha illa deserta?|¿Cuánto sirve en una isla desierta?|Quant serveix en una illa deserta?|Zenbaterako balio du uharte huts batean?
d|Isto acaba: No salón / No faiado|Esto acaba: En el salón / En el trastero|Això acaba: Al menjador / Al traster|Hau amaituko da: Egongelan / Trastelekuan
t|Invéntalle outro uso|Invéntale otro uso|Inventa-li un altre ús|Asmatu beste erabilera bat
a|Se falase, que diría? Unha palabra|Si hablara, ¿qué diría? Una palabra|Si parlés, què diria? Una paraula|Hitz egingo balu, zer esango luke? Hitz bat`},
anim:{n:['Un animal','Un animal','Un animal','Animalia bat'],q:`
q|Quen sería este animal noutra vida?|¿Quién sería este animal en otra vida?|Qui seria aquest animal en una altra vida?|Nor izango litzateke animalia hau beste bizitza batean?
q|A quen lle faría máis caso este animal?|¿A quién le haría más caso este animal?|A qui faria més cas aquest animal?|Nori egingo lioke kasu gehien animalia honek?
n|Canto manda este animal na casa?|¿Cuánto manda este animal en casa?|Quant mana aquest animal a casa?|Zenbat agintzen du animalia honek etxean?
d|Este animal está a pensar en: Comer / Fuxir|Este animal está pensando en: Comer / Huir|Aquest animal està pensant en: Menjar / Fugir|Animalia hau pentsatzen ari da: Jatea / Ihes egitea
t|Que está a pensar agora mesmo?|¿Qué está pensando ahora mismo?|Què està pensant ara mateix?|Zer ari da pentsatzen orain bertan?
a|Ponlle nome. Unha palabra|Ponle nombre. Una palabra|Posa-li nom. Una paraula|Jarri izena. Hitz bat`},
grup:{n:['Un grupo de xente','Un grupo de gente','Un grup de gent','Jende talde bat'],q:`
q|Quen de nós encaixaría mellor neste grupo?|¿Quién de nosotros encajaría mejor en este grupo?|Qui de nosaltres encaixaria millor en aquest grup?|Gutako nor sartuko litzateke hobekien talde honetan?
q|Quen acabaría liderando esta xente en dez minutos?|¿Quién acabaría liderando a esta gente en diez minutos?|Qui acabaria liderant aquesta gent en deu minuts?|Nork gidatuko luke jende hau hamar minututan?
n|Canto de fiar parece esta xente?|¿Cuánto de fiar parece esta gente?|Com de fiar sembla aquesta gent?|Zenbateraino dirudi fidagarria jende honek?
d|Esta xente vai: De festa / De reunión|Esta gente va: De fiesta / De reunión|Aquesta gent va: De festa / De reunió|Jende hau doa: Festara / Bilerara
t|O nome deste grupo se fosen unha orquestra|El nombre de este grupo si fueran una orquesta|El nom d'aquest grup si fossin una orquestra|Talde honen izena orkestra bat balitz
a|De que están a falar? Unha palabra|¿De qué están hablando? Una palabra|De què parlen? Una paraula|Zertaz ari dira? Hitz bat`},
pers:{n:['Unha persoa, ou un selfie','Una persona, o un selfi','Una persona, o una selfie','Pertsona bat, edo selfie bat'],q:`
q|Con quen de nós se levaría mellor?|¿Con quién de nosotros se llevaría mejor?|Amb qui de nosaltres s'avindria més?|Gutako norekin konponduko litzateke hobekien?
q|Quen lle copiaría a roupa?|¿Quién le copiaría la ropa?|Qui li copiaria la roba?|Nork kopiatuko lioke arropa?
n|Que nota ten a pose?|¿Qué nota tiene la pose?|Quina nota té la posa?|Zer nota merezi du poseak?
d|Con esta cara vai: Pedir un favor / Confesar algo|Con esta cara va a: Pedir un favor / Confesar algo|Amb aquesta cara va a: Demanar un favor / Confessar alguna cosa|Aurpegi horrekin doa: Mesede bat eskatzera / Zerbait aitortzera
t|En que está a pensar nesta foto?|¿Qué está pensando en esta foto?|Què està pensant en aquesta foto?|Zer ari da pentsatzen argazki honetan?
a|Que acaba de dicir? Unha palabra|¿Qué acaba de decir? Una palabra|Què acaba de dir? Una paraula|Zer esan berri du? Hitz bat`},
prat:{n:['Un prato de comida','Un plato de comida','Un plat de menjar','Janari plater bat'],q:`
q|Quen o comería enteiro e pediría outro?|¿Quién se lo comería entero y pediría otro?|Qui se'l menjaria sencer i en demanaria un altre?|Nork jango luke osorik eta eskatuko luke beste bat?
q|Quen lle poría pegas a isto?|¿Quién le pondría pegas a esto?|Qui hi trobaria pegues?|Nork jarriko lizkioke eragozpenak honi?
n|Que nota lle poñedes a este prato?|¿Qué nota le ponéis a este plato?|Quina nota poseu a aquest plat?|Zer nota jartzen diozue plater honi?
d|Este prato pide: Repetir / Unha pizza|Este plato pide: Repetir / Una pizza|Aquest plat demana: Repetir / Una pizza|Plater honek eskatzen du: Errepikatzea / Pizza bat
t|O nome que tería nun restaurante carísimo|El nombre que tendría en un restaurante carísimo|El nom que tindria en un restaurant caríssim|Jatetxe garesti batean izango lukeen izena
a|Que lle falta? Unha palabra|¿Qué le falta? Una palabra|Què hi falta? Una paraula|Zer falta zaio? Hitz bat`}};
for(const k in GALE)GALE[k].p=GALE[k].q.trim().split('\n').map((l,i)=>{const[f,...t]=l.split('|').map(x=>x.trim());return{f,t,k:'foto_'+k+'_'+i}});
Object.assign(TX,{
gaV:['A imaxe é de {n}','La imagen es de {n}','La imatge és de {n}','Irudia {n} lagunarena da'],gaW:['A imaxe púxoa o xogo','La imagen la pone el juego','La imatge la posa el joc','Irudia jokoak jarri du'],
gaM:['media da mesa','media de la mesa','mitjana de la taula','mahaiaren batez bestekoa'],gaX:['Puntúas se coincides coa maioría','Puntúas si coincides con la mayoría','Puntues si coincideixes amb la majoria','Gehiengoarekin bat etorriz gero, puntuak'],gaZ:['Puntúas se alguén pon a mesma','Puntúas si alguien pone la misma','Puntues si algú posa la mateixa','Norbaitek bera jarriz gero, puntuak'],
gaP:['Trae unha imaxe disto','Trae una imagen de esto','Porta una imatge d\'això','Ekarri honen irudi bat'],
gaQ:['Trae unha imaxe','Trae una imagen','Porta una imatge','Ekarri irudi bat'],gaI:['Da galería, feita agora ou debuxada. E se non queres, pona o xogo','De la galería, hecha ahora o dibujada. Y si no quieres, la pone el juego','De la galeria, feta ara o dibuixada. I si no vols, la posa el joc','Galeriatik, orain aterata edo marraztuta. Eta nahi ez baduzu, jokoak jarriko du'],
gaG:['Da galería','De la galería','De la galeria','Galeriatik'],gaC:['Facela agora','Hacerla ahora','Fer-la ara','Orain atera'],gaB:['Debuxala','Dibujarla','Dibuixar-la','Marraztu'],gaJ:['Que a poña o xogo','Que la ponga el juego','Que la posi el joc','Jokoak jar dezala'],gaK:['Cambiar','Cambiar','Canviar','Aldatu'],
galH:['Vai cifrada directa á tele e non se garda en ningures. Se sae máis xente, que non lle importe.','Va cifrada directa a la tele y no se guarda en ningún sitio. Si sale más gente, que no le importe.','Va xifrada directa a la tele i no es desa enlloc. Si hi surt més gent, que no li importi.','Zifratuta doa telebistara eta ez da inon gordetzen. Beste inor agertzen bada, ez dakiola axola.']});
FASES.gale={n:['Ensina iso','Enseña eso','Ensenya això','Erakutsi hori'],h:['Trae unha foto, ou debúxaa. Despois preguntamos sobre ela.','Trae una foto, o dibújala. Después preguntamos sobre ella.','Porta una foto, o dibuixa-la. Després preguntem sobre ella.','Ekarri argazki bat, edo marraztu. Gero hari buruz galdetuko dugu.']};
TOM.gale=['#0A7C86','#2A99A3','#064E55'];MUNDO.gale='a';NEED.foto.push('gale');DUR.gale=n=>70+38*Math.min(3,n);
OBX.gale=()=>chan+dt('M58 14h84c9 0 14 5 14 14v144c0 9-5 14-14 14H58c-9 0-14-5-14-14V28c0-9 5-14 14-14z',E.tinta,'#170724',-6,-4)+P('M54 32h92v124H54z',E.papel)+P('M58 36h40v36H58z','#7FD6E8')+C(70,48,6,E.ouro)+P('M58 72V62l12-12 10 9 6-5 12 12v6z','#4E9B47')+P('M102 36h40v36h-40z',E.rosa)+C(122,52,9,E.pel)+P('M106 72q2-12 16-12t16 12z',E.verde)+P('M58 76h40v36H58z',E.ouro)+`<ellipse cx="78" cy="96" rx="16" ry="9" fill="#fff"/>`+C(78,94,6,E.laranxa)+P('M102 76h40v36h-40z',E.lila)+P('M110 112V92l12-10 12 10v20z',E.papel)+P('M118 100h8v12h-8z',E.tinta)+P('M54 118h92v38H54z',E.laranxa)+L('M90 137h20M100 127v20',E.papel,6)+C(100,170,6,'#ffffff66');
Object.assign(Tele.prototype,{
  async f_gale(){const on=this.on(),K=mix(Object.keys(GALE)),cats={};on.forEach((p,i)=>cats[p.id]=[0,1,2].map(j=>K[(i+j*3)%K.length]));
    this.show(obx('gale','mid')+this.title(tx('gaQ'),tx('gaI')));this.lq=null;
    const a=await this.ask({f:'gale',kind:'gal',q:tx('gaP'),cats},60,7000);this.ga=this.ga||{};
    const L=mix(Object.keys(a).filter(i=>a[i].v?.img&&GALE[a[i].v.c])).sort((x,y)=>(this.ga[x]||0)-(this.ga[y]||0)).slice(0,3);if(this.toEnd)return;
    // se case ninguén trae nada, o xogo pon as que faltan: a fase xógase igual
    const F0=mix(Object.keys(GALE).filter(k=>!L.some(i=>a[i].v.c===k)));while(L.length<2){const k=F0.pop(),i='xogo'+L.length;a[i]={v:{c:k,x:1,img:await imaxeXogo(k)}};L.push(i)}let ult=[];
    for(const id of L){if(this.toEnd)return;this.cero();this.ga[id]=(this.ga[id]||0)+1;const{img,c,x:xg}=a[id].v,p=this.p(id);if(!p&&!xg)continue;const nx=xg?'':' · '+p.n;const u=this.used.gale=this.used.gale||[];
      let P=GALE[c].p.filter(x=>x.t[LG]&&(this.cfg.text!==false||!'ta'.includes(x.f))),F=P.filter(x=>!u.includes(x.k)&&!ult.includes(x.f));if(!F.length)F=P.filter(x=>!ult.includes(x.f));if(!F.length)F=P;const x=mix(F)[0];ult.push(x.f);u.push(x.k);if(u.length>50)u.splice(0,20);try{localStorage.setItem('dqvs-usadas',JSON.stringify(this.used))}catch(e){}
      let im;try{im=await loadImg(img)}catch(e){continue}const R=Math.max(.6,Math.min(1.6,im.width/im.height)),W=Math.min(25,20*R),q=x.t[LG],foto=(d,s)=>this.show(`<div class="cr ga"><div style="--iw:${W.toFixed(1)}em">${this.pic(img,{ar:R.toFixed(3),r:s?0:-1.5,cap:esc(GALE[c].n[LG]+nx)})}</div><div>${d}</div></div>`,'c');
      if(!xg)this.album.push({img,pv:1,ar:R.toFixed(3),n:0,cap:GALE[c].n[LG]+nx});this.lq={k:x.k};await this['ga_'+x.f]({q,foto,m:xg?tx('gaW'):tx('gaV',{n:p.n})})}},
  async ga_q({q,foto,m}){const on=this.on(),h=`<h1 class="q">${esc(q)}</h1>`,W=(w,g)=>`<div class="wallp" ${grella(w.length,1,g?15:15,g?3.4:1.9,26)}>${w.map(p=>this.photo(p.id,g?g(p):{})).join('')}</div>`;foto(h+W(on));
    const a=await this.ask({f:'gale',kind:'pick',q,note:m,joker:1},22),t=this.tally(a),mx=Math.max(0,...Object.values(t).map(z=>z.length));if(this.toEnd)return;if(!mx)return this.none();const w=Object.keys(t).filter(k=>t[k].length===mx);
    w.forEach(k=>{t[k].forEach(i=>{this.add(i,100,a[i].j);this.count(i,'know')});this.count(k,'star')});foto(h+W(this.rv(on,t),p=>({cls:w.includes(p.id)?'win':t[p.id]?'':'dim',x:`<div class="vs">${(t[p.id]||[]).map(i=>this.chip(i,a[i].j)).join('')}</div>`})));this.sfx('rev');this.com(w.length>1?'empate':'gana',this.p(w[0])?.n);await this.wait(6200)},
  async ga_n({q,foto,m}){const h=`<h1 class="q">${esc(q)}</h1>`;foto(h);const a=await this.ask({f:'gale',kind:'scale',q,note:m,joker:1},20),I=Object.keys(a);if(this.toEnd)return;if(!I.length)return this.none();
    const md=I.reduce((s,i)=>s+a[i].v,0)/I.length,g=[[],[]],D=i=>Math.abs(a[i].v-md);for(const i of I){const k=D(i)<=1?0:D(i)<=2?1:-1;if(k<0)continue;g[k].push(i);this.add(i,[100,50][k],a[i].j);if(!k)this.count(i,'know')}
    foto(h+`<p class="gnum"><b>${md.toFixed(1).replace('.',',')}</b><small>${tx('gaM')}</small></p><div class="vs gnv">${I.sort((x,y)=>a[y].v-a[x].v).map(i=>`<span class="${D(i)<=1?'si':''}">${this.chip(i,a[i].j)}<b>${a[i].v}</b></span>`).join('')}</div>`);this.sfx('rev');this.com(g[0].length*2>=I.length?'fina':'empate');await this.wait(6200)},
  async ga_d({q,foto,m}){const j=q.indexOf(':'),h0=q.slice(0,j).trim(),o=q.slice(j+1).split(' / ').map(s=>s.trim()),pan=(t,a,mx)=>`<h1 class="q">${esc(h0)}</h1><div class="ops">${o.map((s,i)=>`<div class="op ${t?(t[i]||[]).length===mx?'win':'dim':''}">${esc(s)}${t?`<div class="vs">${(t[i]||[]).map(z=>this.chip(z,a[z].j)).join('')}</div>`:''}</div>`).join('')}</div>`;foto(pan());
    const a=await this.ask({f:'gale',kind:'opts',q:h0,opts:o,note:m+'. '+tx('gaX'),joker:1},18),t=this.tally(a),mx=Math.max(0,...Object.values(t).map(z=>z.length));if(this.toEnd)return;if(!mx)return this.none();const em=(t[0]||[]).length===(t[1]||[]).length;
    for(const i in a)if(em)this.add(i,50,a[i].j);else if(t[a[i].v].length===mx){this.add(i,100,a[i].j);this.count(i,'know')}foto(pan(t,a,mx));this.sfx('rev');this.com(em?'empate':mx===Object.keys(a).length&&mx>2?'telep':'fina');await this.wait(6200)},
  async ga_t({q,foto,m}){const h=`<h1 class="q">${esc(q)}</h1>`;foto(h);const a=await this.ask({f:'gale',kind:'text',q,note:m,max:60},45,4000),L=mix(Object.keys(a).filter(i=>(a[i].v||'').trim())).slice(0,6).map(i=>({by:i,x:a[i].v.trim()}));if(this.toEnd)return;if(L.length<2)return this.none();
    const li=t=>`<div class="ls">${L.map((l,i)=>`<div class="li ${t&&t.mx&&t[i]?.length===t.mx?'win':''}">${esc(l.x)}${t?`<small>${tx('by',{n:this.nm(l.by)})}</small><div class="vs">${(t[i]||[]).map(z=>this.chip(z)).join('')}</div>`:''}</div>`).join('')}</div>`;foto(h+li());
    const v=await this.ask({f:'gale',kind:'opts',q,opts:L.map(l=>l.x),note:tx('best')},24),t=this.tally(v);if(this.toEnd)return;t.mx=Math.max(0,...Object.values(t).map(z=>z.length));L.forEach((l,i)=>{const n=(t[i]||[]).length;this.add(l.by,n*70);this.count(l.by,'art',n)});foto(h+li(t));this.sfx('rev');this.com(Object.keys(v).some(z=>L[v[z].v]?.by===z)?'ego':'arte');await this.wait(7200)},
  async ga_a({q,foto,m}){const h=`<h1 class="q">${esc(q)}</h1>`;foto(h);const a=await this.ask({f:'gale',kind:'text',q,note:m+'. '+tx('gaZ'),one:1,max:20},30,3500);if(this.toEnd)return;const G={};for(const i in a){const x=(a[i].v||'').trim();if(!x)continue;const n=raiz(x);(G[n]=G[n]||{x,by:[]}).by.push(i)}
    const L=Object.values(G).sort((x,y)=>y.by.length-x.by.length);if(!L.length)return this.none();L.forEach(g=>{if(g.by.length>1)g.by.forEach(i=>{this.add(i,g.by.length*50);this.count(i,'know')})});
    foto(h+`<div class="ls">${L.slice(0,7).map(g=>`<div class="li ${g.by.length>1?'win':''}">${esc(g.x)}<div class="vs">${g.by.map(z=>this.chip(z)).join('')}</div></div>`).join('')}</div>`);this.sfx('rev');this.com(L[0].by.length>1?'telep':'notel');await this.wait(6200)}
});

/* Imaxes do propio xogo para cada tema, por se alguén non quere ou non pode traer a súa */
const CADRO=(h,f='#7FD6E8')=>`${R_(0,0,800,500,f)}${h}`,NOBX=(k,f)=>CADRO(R_(0,370,800,130,'#00000022')+`<g transform="translate(200 40) scale(2)">${OBX[k]()}</g>`,f),NESC=k=>`<g transform="translate(-44.500 0) scale(.5556)">${ESC[k].fo()+ESC[k].fr()}</g>`;
const DEB={
luga:[()=>NESC('bar'),()=>NESC('aula'),()=>NESC('asc'),()=>NESC('voda')],
pais:[()=>CADRO(C(620,110,50,'#FFF3DC')+P('M0 300l150-150 120 110 170-180 190 200 100-80 70 60v240H0z','#5B7FA6')+P('M400 118l40-38 44 46-24 14-22-16-18 18z','#fff')+R_(0,330,800,170,'#2F8FB0')+L('M60 370h90M240 400h120M480 366h80M600 420h110M120 450h70','#8FD0E0',6)+dt('M330 440h150l-24 36H354z','#D8342C','#96172F',-6,-4)+P('M400 436V320l66 100z','#fff'),'#9ED7EA'),
 ()=>CADRO(P('M0 280q200-90 420-20t380-30v270H0z','#F4F8FB')+pino(130,390,.8)+pino(260,350,.5)+pino(680,400,1)+pino(560,350,.45)+P('M0 390q300-60 800 10v100H0z','#DCE9F2')+dt('M360 390v-70h90v70z','#A9623A','#7A4025',-10,0)+dt('M344 326l60-52 62 52z','#fff','#C9D8E4',-6,-4)+R_(394,350,24,40,'#4D2505'),'#8FB6D6'),
 ()=>CADRO(C(180,120,56,'#FFE08A')+P('M0 330q200-130 430-20t370-60v250H0z','#E0A04A')+P('M0 420q260-90 520 0t280-30v110H0z','#C97A34')+dt('M600 380V250q0-20 16-20t16 20v40h26v-24q0-12 12-12t12 12v48h-50v66z','#3E8E5A','#256A3E',-6,-3),'#F6C98A')],
edif:[()=>CADRO(P('M0 400h800v100H0z','#57A86E')+dt('M330 400L350 130h90l20 270z','#fff','#C9D8E4',-20,0)+P('M346 190h98l6 70H340zM335 330h120l5 70H330z','#D8342C')+dt('M340 130v-50h110v50z','#FFC629','#DE9A1B',-10,0)+dt('M330 80l65-50 66 50z','#D8342C','#96172F',-8,-4)+P('M340 90L60 40v110zM450 90l290-50v110z','#FFF3A855'),'#5B7FA6'),
 ()=>CADRO(R_(0,420,800,80,'#6B7890')+dt('M230 90h340v330H230z','#E0A860','#B57C3E',-30,0)+rep(20,i=>R_(256+i%5*62,116+(i/5|0)*66,36,42,i%3?'#2B4A66':'#FFE08A')+R_(250+i%5*62,160+(i/5|0)*66,48,7,'#7A4025'))+dt('M370 420v-46h56v46z','#7A2A1A','#4E170C',-5,0)+L('M500 90V50M480 58h40M486 70h28','#2B3446',5),'#BFE3F5'),
 ()=>CADRO(R_(0,400,800,100,'#C9A77A')+dt('M200 400V240h400v160z','#EDE3CF','#C9B893',-20,0)+dt('M170 246L400 120l230 126z','#D9C9A3','#B09C6E',-14,-6)+rep(6,i=>dt(`M${222+i*66} 250h30v150h-30z`,'#fff','#D5CBB3',-7,0))+C(400,196,24,'#B09C6E')+R_(160,400,480,16,'#B09C6E')+R_(140,416,520,16,'#D9C9A3'),'#9ED7EA')],
obxe:[()=>NOBX('quen','#19B5B0'),()=>NOBX('cara','#F7C331'),()=>NOBX('titular','#F58FB8'),()=>NOBX('escala','#8A63C9'),()=>NOBX('trola','#FFF3DC')],
anim:[()=>CADRO(R_(0,380,800,120,'#C98F4E')+L('M560 390q90-20 70-110t30-90','#E07A2B',34)+dt('M300 420q-20-170 100-180t150 100q20 80-10 80z','#F2932E','#C96A12',-20,-8)+dt('M250 270q-14-90 10-130l50 40h70l50-40q24 50 6 130-20 70-94 70t-92-70z','#F2932E','#C96A12',-14,-6)+C(300,240,20,'#FFF3DC')+C(384,240,20,'#FFF3DC')+R_(296,224,9,32,E.tinta)+R_(380,224,9,32,E.tinta)+P('M330 268h26l-13 14z','#C9283E')+L('M343 284q-10 16-26 8M343 284q10 16 26 8M270 270l-60-10M270 286l-60 8M414 270l60-10M414 286l60 8',E.tinta,5)+L('M430 260q40 10 60 40M450 330q40 0 70 20','#C96A12',12),'#9ED7EA'),
 ()=>CADRO(R_(0,370,800,130,'#57A86E')+L('M330 400v60M400 400v60M520 400v60M590 400v60','#fff',34)+dt('M270 270q0-50 60-50h240q60 0 60 70v60q0 60-60 60H330q-60 0-60-60z','#fff','#D5DEE8',-14,-10,P('M400 210q60 10 50 70t-80 40-30-110zM560 300q60-10 80 30v90h-90q-40-70 10-120z','#2B2438'))+dt('M150 210q0-50 70-50t80 50l-10 90q-10 50-66 50t-64-50z','#fff','#D5DEE8',-9,-6)+P('M150 190q-40-20-60 10 30 30 66 14zM300 190q40-20 60 10-30 30-66 14z','#2B2438')+P('M166 286q60-24 118 0-4 62-58 62t-60-62z','#F5A9B8')+C(204,316,7,'#8E1429')+C(246,316,7,'#8E1429')+C(196,236,10,E.tinta)+C(256,236,10,E.tinta)+L('M176 170q-10-40 14-54M274 170q10-40-14-54','#E6D3AE',16)+L('M640 260q50 30 30 120','#fff',12),'#BFE3F5'),
 ()=>CADRO(R_(0,360,800,140,'#2F8FB0')+R_(0,360,800,26,'#8A5A30')+L('M390 350v-40M430 350v-40','#F2932E',12)+dt('M240 220q100-60 230-10 110 10 170 60-90 30-150 22-60 50-150 30-90-20-100-102z','#fff','#C9D8E4',-10,-10)+P('M360 236q120-30 280 34-80 34-160 18-90-10-120-52z','#8D99A5')+dt('M200 160q10-50 66-46 50 6 48 60 0 60-50 66-66-10-64-80z','#fff','#C9D8E4',-8,-6)+P('M204 166l-90 14q-6 20 14 22l80-10z','#FFC629')+C(242,156,9,E.tinta)+L('M226 136l34 6',E.tinta,5),'#BFE3F5')],
prat:[()=>CADRO(rep(160,i=>(i%16+(i/16|0))%2?'':R_(i%16*50,(i/16|0)*50,50,50,'#D8342C'))+C(400,256,206,'#C9D8E4')+C(400,250,206,'#fff')+C(400,250,160,'#EAF1F6')+dt(CI(400,250,128),'#F2B632','#C98A12',-14,-14)+P('M400 250L520 206a128 128 0 0 1-6 100z','#EAF1F6')+[[340,200],[380,300],[310,270],[420,180],[440,330]].map(p=>C(p[0],p[1],15,'#D99A1C')).join(''),'#FFF3DC'),
 ()=>CADRO(C(400,262,216,'#0F5A78')+C(400,254,216,'#2F8FB0')+C(400,254,166,'#fff')+rep(7,i=>{const a=i*.9;return G(+(400+Math.cos(a)*92).toFixed(0),+(254+Math.sin(a)*92).toFixed(0),L('M-34 22q-6-52 40-52t36 34q-14-22-34-12','#F08E6B',22)+C(26,-20,4,E.tinta),1,i*51)})+dt(CI(400,254,36),'#FFE08A','#F2C12E',-6,-6)+L('M400 254v-28M400 254l24 14M400 254l-24 14','#fff',4),'#19B5B0'),
 ()=>CADRO(C(400,270,210,'#D9E3E8')+C(400,262,210,'#fff')+dt('M250 240h300q0 130-150 130T250 240z','#8E1429','#5C0B1B',-12,-4)+`<ellipse cx="400" cy="240" rx="150" ry="44" fill="#5E8E3A"/>`+[[330,236],[380,250],[440,230],[486,244]].map((p,i)=>dt(CI(p[0],p[1],20),i%2?'#FFF3DC':'#D8342C',i%2?'#D9BE94':'#96172F',-4,-4)).join('')+L('M340 180q-20-30 0-56M400 170q-20-30 0-56M460 180q-20-30 0-56','#ffffffcc',9),'#F7C331')]};
const svgJPG=async s=>{const i=await loadImg('data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">${s}</svg>`)),c=document.createElement('canvas');c.width=800;c.height=500;c.getContext('2d').drawImage(i,0,0,800,500);return jpg(c,8e4)};
async function imaxeXogo(k){if(DEB[k])return svgJPG(mix(DEB[k])[0]());
  // persoas: caras do xerador, unha ou unha foto de familia
  const n=k==='pers'?1:5,c=document.createElement('canvas');c.width=n===1?500:800;c.height=500;const x=c.getContext('2d');x.fillStyle=mix(['#F7C331','#19B5B0','#F58FB8'])[0];x.fillRect(0,0,800,500);
  for(let i=0;i<n;i++){const f=await loadImg(await caraJPG(azar())),w=n===1?500:270,X=n===1?0:[20,275,530,140,400][i],Y=n===1?0:i<3?0:230;x.drawImage(f,X,Y,w,w)}return jpg(c,8e4)}
