/* Ensina iso: cada quen busca no seu móbil a foto que se lle pide (dun animal, dun prato, dun edificio…) e o xogo fai unha pregunta sobre ela.
   GALE[k].n: o que se pide. Preguntas: formato|galego|castelán|catalán|éuscaro. As novas, ao final do seu bloque.
   q: vótase a unha persoa · e: do 0 ao 10, segundo quen trouxo a foto · d: dúas opcións, segundo quen trouxo a foto · t: todos escriben e vótase · m: unha verdade entre trolas */
const GALE={
pais:{n:['Unha paisaxe','Un paisaje','Un paisatge','Paisaia bat'],q:`
q|Quen se perdería aquí na primeira media hora?|¿Quién se perdería aquí en la primera media hora?|Qui es perdria aquí la primera mitja hora?|Nor galduko litzateke hemen lehen ordu erdian?
q|Quen aguantaría un mes vivindo aquí, sen cobertura?|¿Quién aguantaría un mes viviendo aquí, sin cobertura?|Qui aguantaria un mes vivint aquí, sense cobertura?|Nork iraungo luke hilabete hemen bizitzen, estaldurarik gabe?
e|Canto lle gustaría volver mañá mesmo?|¿Cuánto le gustaría volver mañana mismo?|Quant li agradaria tornar-hi demà mateix?|Zenbat gustatuko litzaioke bihar bertan itzultzea?
d|Aquí, mellor: Ir só / Ir con xente|Aquí, mejor: Ir en solitario / Ir con gente|Aquí, millor: Anar-hi en solitari / Anar-hi amb gent|Hemen, hobeto: Bakarrik joan / Jendearekin joan
t|Título da película que se roda aquí|Título de la película que se rueda aquí|Títol de la pel·lícula que es roda aquí|Hemen filmatzen den filmaren izenburua
m|Onde se fixo esta foto?|¿Dónde se hizo esta foto?|On es va fer aquesta foto?|Non atera zen argazki hau?`},
edif:{n:['Un edificio','Un edificio','Un edifici','Eraikin bat'],q:`
q|Quen viviría aquí sen queixarse nunca?|¿Quién viviría aquí sin quejarse nunca?|Qui viuria aquí sense queixar-se mai?|Nor biziko litzateke hemen inoiz kexatu gabe?
q|A quen botarían de aquí por facer ruído?|¿A quién echarían de aquí por hacer ruido?|A qui farien fora d'aquí per fer soroll?|Nor botako lukete hemendik zarata egiteagatik?
e|Que nota lle pon como sitio para vivir?|¿Qué nota le pone como sitio para vivir?|Quina nota li posa com a lloc per viure?|Zer nota jartzen dio bizitzeko leku gisa?
d|Con este edificio faría: Un museo / Un hotel|Con este edificio haría: Un museo / Un hotel|Amb aquest edifici faria: Un museu / Un hotel|Eraikin honekin egingo luke: Museo bat / Hotel bat
t|O anuncio para vendelo, nunha frase|El anuncio para venderlo, en una frase|L'anunci per vendre'l, en una frase|Saltzeko iragarkia, esaldi batean
m|Por que lle fixo unha foto?|¿Por qué le hizo una foto?|Per què li va fer una foto?|Zergatik atera zion argazkia?`},
grup:{n:['Un grupo de xente','Un grupo de gente','Un grup de gent','Jende talde bat'],q:`
q|Quen de nós encaixaría mellor neste grupo?|¿Quién de nosotros encajaría mejor en este grupo?|Qui de nosaltres encaixaria millor en aquest grup?|Gutako nor sartuko litzateke hobekien talde honetan?
q|Quen acabaría liderando esta xente en dez minutos?|¿Quién acabaría liderando a esta gente en diez minutos?|Qui acabaria liderant aquesta gent en deu minuts?|Nork gidatuko luke jende hau hamar minututan?
e|Canto lle apetece volver xuntar este grupo?|¿Cuánto le apetece volver a juntar a este grupo?|Quant li ve de gust tornar a reunir aquest grup?|Zenbat gogo du talde hau berriro biltzeko?
d|Con esta xente, mellor: Unha cea longa / Unha viaxe curta|Con esta gente, mejor: Una cena larga / Un viaje corto|Amb aquesta gent, millor: Un sopar llarg / Un viatge curt|Jende honekin, hobeto: Afari luze bat / Bidaia labur bat
t|O nome deste grupo se fosen unha orquestra|El nombre de este grupo si fueran una orquesta|El nom d'aquest grup si fossin una orquestra|Talde honen izena orkestra bat balitz
m|Que pasou xusto despois desta foto?|¿Qué pasó justo después de esta foto?|Què va passar just després d'aquesta foto?|Zer gertatu zen argazki honen ondoren?`},
pers:{n:['Unha persoa que che caia ben','Una persona que te caiga bien','Una persona que et caigui bé','Gustuko duzun pertsona bat'],q:`
q|Con quen de nós se levaría mellor?|¿Con quién de nosotros se llevaría mejor?|Amb qui de nosaltres s'avindria més?|Gutako norekin konponduko litzateke hobekien?
q|Quen se parece máis, sen querer?|¿Quién se parece más, sin querer?|Qui s'hi assembla més, sense voler?|Nork du antz handiena, nahi gabe?
e|Canto lle contaría un segredo a esta persoa?|¿Cuánto le contaría un secreto a esta persona?|Quant li explicaria un secret a aquesta persona?|Zenbateraino kontatuko lioke sekretu bat pertsona honi?
d|Esta persoa é máis de: Falar / Escoitar|Esta persona es más de: Hablar / Escuchar|Aquesta persona és més de: Parlar / Escoltar|Pertsona hau gehiago da: Hitz egitekoa / Entzutekoa
t|En que está a pensar nesta foto?|¿Qué está pensando en esta foto?|Què està pensant en aquesta foto?|Zer ari da pentsatzen argazki honetan?
m|De que se coñecen?|¿De qué se conocen?|De què es coneixen?|Nondik ezagutzen dute elkar?`},
self:{n:['Un selfie','Un selfi','Una selfie','Selfie bat'],q:`
q|Quen tardaría máis en facer este selfie?|¿Quién tardaría más en hacer este selfi?|Qui trigaria més a fer aquesta selfie?|Nork beharko luke denbora gehien selfie hau egiteko?
e|Que nota se pon nesta foto?|¿Qué nota se pone en esta foto?|Quina nota es posa en aquesta foto?|Zer nota jartzen dio bere buruari argazki honetan?
e|Cantas fotos tivo que facer para que saíse esta?|¿Cuántas fotos tuvo que hacer para que saliera esta?|Quantes fotos va haver de fer perquè sortís aquesta?|Zenbat argazki atera behar izan zituen hau lortzeko?
d|Esta foto é para: O perfil / Que non a vexa ninguén|Esta foto es para: El perfil / Que no la vea nadie|Aquesta foto és per a: El perfil / Que no la vegi ningú|Argazki hau: Profilerako da / Inork ez ikusteko da
t|O texto que lle poría un influencer|El texto que le pondría un influencer|El text que hi posaria un influencer|Influencer batek jarriko liokeen testua
m|A onde ía ese día?|¿Adónde iba ese día?|On anava aquell dia?|Nora zihoan egun horretan?`},
anim:{n:['Un animal','Un animal','Un animal','Animalia bat'],q:`
q|Quen sería este animal noutra vida?|¿Quién sería este animal en otra vida?|Qui seria aquest animal en una altra vida?|Nor izango litzateke animalia hau beste bizitza batean?
q|A quen lle faría máis caso este animal?|¿A quién le haría más caso este animal?|A qui faria més cas aquest animal?|Nori egingo lioke kasu gehien animalia honek?
e|Canto manda este animal?|¿Cuánto manda este animal?|Quant mana aquest animal?|Zenbat agintzen du animalia honek?
d|Este animal prefire: Durmir / Montala|Este animal prefiere: Dormir / Liarla|Aquest animal prefereix: Dormir / Liar-la|Animalia honek nahiago du: Lo egin / Zalaparta sortu
t|Que está a pensar agora mesmo?|¿Qué está pensando ahora mismo?|Què està pensant ara mateix?|Zer ari da pentsatzen orain bertan?
m|Como se chama, ou como lle chamaría?|¿Cómo se llama, o cómo le llamaría?|Com es diu, o com li diria?|Nola du izena, edo nola deituko lioke?`},
prat:{n:['Un prato de comida','Un plato de comida','Un plat de menjar','Janari plater bat'],q:`
q|Quen o comería enteiro e pediría outro?|¿Quién se lo comería entero y pediría otro?|Qui se'l menjaria sencer i en demanaria un altre?|Nork jango luke osorik eta eskatuko luke beste bat?
q|Quen lle poría pegas a isto?|¿Quién le pondría pegas a esto?|Qui hi trobaria pegues?|Nork jarriko lizkioke eragozpenak honi?
e|Que nota lle pon a este prato?|¿Qué nota le pone a este plato?|Quina nota li posa a aquest plat?|Zer nota jartzen dio plater honi?
d|Este prato: Fíxoo na casa / Pagouno|Este plato: Lo hizo en casa / Lo pagó|Aquest plat: El va fer a casa / El va pagar|Plater hau: Etxean egin zuen / Ordaindu egin zuen
t|O nome que tería nun restaurante carísimo|El nombre que tendría en un restaurante carísimo|El nom que tindria en un restaurant caríssim|Jatetxe garesti batean izango lukeen izena
m|Canto custou, ou canto levou facelo?|¿Cuánto costó, o cuánto se tardó en hacerlo?|Quant va costar, o quant es va trigar a fer-lo?|Zenbat balio izan zuen, edo zenbat denbora behar izan zen?`},
obxe:{n:['Un obxecto que che guste','Un objeto que te guste','Un objecte que t\'agradi','Gustuko duzun gauza bat'],q:`
q|Quen o rompería en menos dunha semana?|¿Quién lo rompería en menos de una semana?|Qui el trencaria en menys d'una setmana?|Nork hautsiko luke astebete baino lehen?
q|Quen o levaría para a súa casa sen dicir nada?|¿Quién se lo llevaría a su casa sin decir nada?|Qui se l'emportaria a casa sense dir res?|Nork eramango luke etxera ezer esan gabe?
e|Canto lle doería perdelo?|¿Cuánto le dolería perderlo?|Quant li doldria perdre'l?|Zenbateko mina emango lioke galtzeak?
d|Isto: Foi un regalo / Mercouno|Esto: Fue un regalo / Lo compró|Això: Va ser un regal / Ho va comprar|Hau: Oparia izan zen / Erosi egin zuen
t|Invéntalle outro uso|Invéntale otro uso|Inventa-li un altre ús|Asmatu beste erabilera bat
m|De onde saíu?|¿De dónde salió?|D'on va sortir?|Nondik atera zen?`},
viax:{n:['Unha viaxe','Un viaje','Un viatge','Bidaia bat'],q:`
q|Quen perdería a maleta nesta viaxe?|¿Quién perdería la maleta en este viaje?|Qui perdria la maleta en aquest viatge?|Nork galduko luke maleta bidaia honetan?
q|Quen levaría un horario impreso para esta viaxe?|¿Quién llevaría un horario impreso para este viaje?|Qui portaria un horari imprès per a aquest viatge?|Nork eramango luke ordutegi inprimatua bidaia honetarako?
e|Canto repetiría esta viaxe?|¿Cuánto repetiría este viaje?|Quant repetiria aquest viatge?|Zenbat errepikatuko luke bidaia hau?
d|Desta viaxe quédase con: O sitio / A compañía|De este viaje se queda con: El sitio / La compañía|D'aquest viatge es queda amb: El lloc / La companyia|Bidaia honetatik: Lekua / Lagunak
t|A postal que mandarías desde aquí|La postal que mandarías desde aquí|La postal que enviaries des d'aquí|Hemendik bidaliko zenukeen postala
m|Que saíu mal nesta viaxe?|¿Qué salió mal en este viaje?|Què va sortir malament en aquest viatge?|Zer atera zen gaizki bidaia honetan?`},
fest:{n:['Unha festa','Una fiesta','Una festa','Festa bat'],q:`
q|Quen marcharía ao final de todo desta festa?|¿Quién se iría al final del todo de esta fiesta?|Qui marxaria al final de tot d'aquesta festa?|Nor joango litzateke azkena festa honetatik?
q|Quen acabaría durmindo nunha cadeira aquí?|¿Quién acabaría durmiendo en una silla aquí?|Qui acabaria dormint en una cadira aquí?|Nor geratuko litzateke lo aulki batean hemen?
e|Que tal o pasou, de verdade?|¿Qué tal lo pasó, de verdad?|Com s'ho va passar, de debò?|Zer moduz pasatu zuen, benetan?
d|Na hora desta foto quería: Quedar / Marchar para a casa|A la hora de esta foto quería: Quedarse / Irse a casa|A l'hora d'aquesta foto volia: Quedar-s'hi / Anar-se'n a casa|Argazkiaren unean nahi zuen: Geratu / Etxera joan
t|O que soaba neste momento, inventado|Lo que sonaba en este momento, inventado|El que sonava en aquest moment, inventat|Une honetan entzuten zena, asmatuta
m|Que se celebraba?|¿Qué se celebraba?|Què se celebrava?|Zer ospatzen zen?`},
vell:{n:['Unha foto túa de hai anos','Una foto tuya de hace años','Una foto teva de fa anys','Duela urte batzuetako zure argazki bat'],q:`
q|Quen de nós cambiou menos desde entón?|¿Quién de nosotros ha cambiado menos desde entonces?|Qui de nosaltres ha canviat menys des de llavors?|Gutako nork aldatu du gutxien ordutik?
e|Canto lle gusta a roupa que levaba ese día?|¿Cuánto le gusta la ropa que llevaba ese día?|Quant li agrada la roba que portava aquell dia?|Zenbat gustatzen zaio egun horretan nola jantzita zegoen?
d|Volvería a esa época: Agora mesmo / Nin de broma|Volvería a esa época: Ahora mismo / Ni en broma|Tornaria a aquella època: Ara mateix / Ni de broma|Garai hartara itzuliko litzateke: Oraintxe bertan / Ezta pentsatu ere
t|O consello que lle darías a quen sae na foto|El consejo que le darías a quien sale en la foto|El consell que donaries a qui surt a la foto|Argazkian dagoenari emango zeniokeen aholkua
m|Que quería ser de maior naquela época?|¿Qué quería ser de mayor en aquella época?|Què volia ser de gran en aquella època?|Zer izan nahi zuen handitan garai hartan?`},
casa:{n:['Un recuncho da túa casa','Un rincón de tu casa','Un racó de casa teva','Zure etxeko txoko bat'],q:`
q|Quen quedaría a vivir nesta casa sen preguntar?|¿Quién se quedaría a vivir en esta casa sin preguntar?|Qui es quedaria a viure en aquesta casa sense preguntar?|Nor geratuko litzateke etxe honetan bizitzen galdetu gabe?
q|Quen empezaría a ordenar isto só con entrar?|¿Quién empezaría a ordenar esto nada más entrar?|Qui començaria a ordenar això només entrar?|Nor hasiko litzateke hau ordenatzen sartu bezain laster?
e|Canto de ordenado está isto un día normal?|¿Cuánto de ordenado está esto un día normal?|Com d'ordenat està això un dia normal?|Zenbateraino dago hau txukun egun arrunt batean?
d|Neste recuncho, o que máis fai: Descansar / Traballar|En este rincón, lo que más hace: Descansar / Trabajar|En aquest racó, el que més fa: Descansar / Treballar|Txoko honetan, gehien egiten duena: Atseden hartu / Lan egin
t|O anuncio deste recuncho nunha web de alugueiros|El anuncio de este rincón en una web de alquileres|L'anunci d'aquest racó en un web de lloguers|Txoko honen iragarkia alokairu webgune batean
m|Que hai xusto fóra da foto?|¿Qué hay justo fuera de la foto?|Què hi ha just fora de la foto?|Zer dago argazkitik kanpo, ondo-ondoan?`}};
for(const k in GALE)GALE[k].p=GALE[k].q.trim().split('\n').map((l,i)=>{const[f,...t]=l.split('|').map(x=>x.trim());return{f,t,k:'gale_'+k+'_'+i}});
Object.assign(TX,{
gaP:['Busca no teu móbil','Busca en tu móvil','Busca al teu mòbil','Bilatu zure mugikorrean'],
gaO:['Escolle unha das tres','Elige una de las tres','Tria una de les tres','Aukeratu hiruretako bat'],
gaV:['A foto é de {n}','La foto es de {n}','La foto és de {n}','Argazkia {n} lagunarena da'],
gaS:['Que dirá {n}?','¿Qué dirá {n}?','Què dirà {n}?','Zer esango du?'],
gaY:['A foto é túa: contesta ti','La foto es tuya: contesta tú','La foto és teva: respon tu','Argazkia zurea da: erantzun zuk'],
gaL:['Inventa unha resposta que coe','Inventa una respuesta que cuele','Inventa una resposta que coli','Asmatu sinesgarria den erantzun bat'],
gaT:['A foto é túa: di a verdade','La foto es tuya: di la verdad','La foto és teva: digues la veritat','Argazkia zurea da: esan egia'],
galH:['Vai cifrada directa á tele e non se garda en ningures. Se sae máis xente, que non lle importe.','Va cifrada directa a la tele y no se guarda en ningún sitio. Si sale más gente, que no le importe.','Va xifrada directa a la tele i no es desa enlloc. Si hi surt més gent, que no li importi.','Zifratuta doa telebistara eta ez da inon gordetzen. Beste inor agertzen bada, ez dakiola axola.']});
FASES.gale={n:['Ensina iso','Enseña eso','Ensenya això','Erakutsi hori'],h:['Busca no teu móbil a foto que che pedimos. Despois preguntamos sobre ela.','Busca en tu móvil la foto que te pedimos. Después preguntamos sobre ella.','Busca al teu mòbil la foto que et demanem. Després preguntem sobre ella.','Bilatu mugikorrean eskatzen dizugun argazkia. Gero hari buruz galdetuko dugu.']};
TOM.gale=['#0A7C86','#2A99A3','#064E55'];MUNDO.gale='a';NEED.foto.push('gale');DUR.gale=n=>66+42*Math.min(3,n);
OBX.gale=()=>chan+dt('M58 14h84c9 0 14 5 14 14v144c0 9-5 14-14 14H58c-9 0-14-5-14-14V28c0-9 5-14 14-14z',E.tinta,'#170724',-6,-4)+P('M54 32h92v124H54z',E.papel)+P('M58 36h40v36H58z','#7FD6E8')+C(70,48,6,E.ouro)+P('M58 72V62l12-12 10 9 6-5 12 12v6z','#4E9B47')+P('M102 36h40v36h-40z',E.rosa)+C(122,52,9,E.pel)+P('M106 72q2-12 16-12t16 12z',E.verde)+P('M58 76h40v36H58z',E.ouro)+`<ellipse cx="78" cy="96" rx="16" ry="9" fill="#fff"/>`+C(78,94,6,E.laranxa)+P('M102 76h40v36h-40z',E.lila)+P('M110 112V92l12-10 12 10v20z',E.papel)+P('M118 100h8v12h-8z',E.tinta)+P('M54 118h92v38H54z',E.laranxa)+L('M90 137h20M100 127v20',E.papel,6)+C(100,170,6,'#ffffff66');
Object.assign(Tele.prototype,{
  async f_gale(){const on=this.on(),K=mix(Object.keys(GALE)),cats={};on.forEach((p,i)=>cats[p.id]=[0,1,2].map(j=>K[(i+j*4+j)%K.length]));
    this.show(obx('gale','mid')+this.title(tx('gaP'),tx('galH')));this.lq=null;
    const a=await this.ask({f:'gale',kind:'gal',q:tx('gaP'),cats},60,7000);this.ga=this.ga||{};
    const L=mix(Object.keys(a).filter(i=>a[i].v?.img&&GALE[a[i].v.c])).sort((x,y)=>(this.ga[x]||0)-(this.ga[y]||0)).slice(0,3);if(!L.length)return this.none();let ult=[];
    for(const id of L){if(this.toEnd)return;this.cero();this.ga[id]=(this.ga[id]||0)+1;const{img,c}=a[id].v,p=this.p(id);if(!p)continue;const u=this.used.gale=this.used.gale||[];
      let P=GALE[c].p.filter(x=>x.t[LG]&&(this.cfg.text!==false||!'tm'.includes(x.f))),F=P.filter(x=>!u.includes(x.k)&&!ult.includes(x.f));if(!F.length)F=P.filter(x=>!ult.includes(x.f));if(!F.length)F=P;const x=mix(F)[0];ult.push(x.f);u.push(x.k);if(u.length>50)u.splice(0,20);try{localStorage.setItem('dqvs-usadas',JSON.stringify(this.used))}catch(e){}
      let im;try{im=await loadImg(img)}catch(e){continue}const R=Math.max(.6,Math.min(1.6,im.width/im.height)),W=Math.min(25,20*R),q=x.t[LG],foto=(d,s)=>this.show(`<div class="cr ga"><div style="--iw:${W.toFixed(1)}em">${this.pic(img,{ar:R.toFixed(3),r:s?0:-1.5,cap:esc(GALE[c].n[LG]+' · '+p.n)})}</div><div>${d}</div></div>`,'c');
      this.album.push({img,pv:1,ar:R.toFixed(3),n:0,cap:GALE[c].n[LG]+' · '+p.n});this.lq={k:x.k};await this['ga_'+x.f]({id,p,q,foto,m:tx('gaV',{n:p.n})})}},
  async ga_q({q,foto,m}){const on=this.on(),h=`<h1 class="q">${esc(q)}</h1>`,W=(w,g)=>`<div class="wallp" ${grella(w.length,1,g?15:15,g?3.4:1.9,26)}>${w.map(p=>this.photo(p.id,g?g(p):{})).join('')}</div>`;foto(h+W(on));
    const a=await this.ask({f:'gale',kind:'pick',q,note:m,joker:1},22),t=this.tally(a),mx=Math.max(0,...Object.values(t).map(z=>z.length));if(this.toEnd)return;if(!mx)return this.none();const w=Object.keys(t).filter(k=>t[k].length===mx);
    w.forEach(k=>{t[k].forEach(i=>{this.add(i,100,a[i].j);this.count(i,'know')});this.count(k,'star')});foto(h+W(this.rv(on,t),p=>({cls:w.includes(p.id)?'win':t[p.id]?'':'dim',x:`<div class="vs">${(t[p.id]||[]).map(i=>this.chip(i,a[i].j)).join('')}</div>`})));this.sfx('rev');this.com(w.length>1?'empate':'gana',this.p(w[0])?.n);await this.wait(6200)},
  async ga_e({id,p,q,foto,m}){const h=`<p class="ab">${tx('gaS',{n:esc(p.n)})}</p><h1 class="q">${esc(q)}</h1>`;foto(h);const a=await this.ask({f:'gale',kind:'scale',q,who:id,note:m,me:tx('gaY'),joker:1},22);if(this.toEnd)return;if(!a[id])return this.none();const v=a[id].v,g=[[],[]];
    for(const i in a)if(i!==id){const d=Math.abs(a[i].v-v);this.add(i,[120,50][d]||0,a[i].j);if(d<2){g[d].push(i);this.count(i,'know');this.count(id,'open')}if(!d)this.add(id,30)}
    foto(h+`<b class="gnum">${v}</b>`+[120,50].map((n,k)=>g[k].length?`<div class="vs gvs"><b>+${n}</b>${g[k].map(i=>this.chip(i,a[i].j)).join('')}</div>`:'').join(''));this.sfx('rev');this.acerto(g[0].length,Object.keys(a).length-1);await this.wait(6200)},
  async ga_d({id,p,q,foto,m}){const j=q.indexOf(':'),h0=q.slice(0,j).trim(),o=q.slice(j+1).split(' / ').map(s=>s.trim()),pan=(f)=>`<p class="ab">${tx('gaS',{n:esc(p.n)})}</p><h1 class="q">${esc(h0)}</h1><div class="ops">${o.map((s,i)=>`<div class="op ${f?f.v===i?'win':'dim':''}">${esc(s)}${f?`<div class="vs">${(f.t[i]||[]).filter(z=>z!==id).map(z=>this.chip(z,f.a[z].j)).join('')}</div>`:''}</div>`).join('')}</div>`;foto(pan());
    const a=await this.ask({f:'gale',kind:'opts',q:h0,opts:o,who:id,note:m,me:tx('gaY'),joker:1},20);if(this.toEnd)return;if(!a[id])return this.none();const v=a[id].v;let ok=0;for(const i in a)if(i!==id&&a[i].v===v){ok++;this.add(i,100,a[i].j);this.count(i,'know')}this.add(id,ok*40);this.count(id,'open',ok);foto(pan({v,a,t:this.tally(a)}));this.sfx('rev');this.acerto(ok,Object.keys(a).length-1);await this.wait(6200)},
  async ga_t({q,foto,m}){const h=`<h1 class="q">${esc(q)}</h1>`;foto(h);const a=await this.ask({f:'gale',kind:'text',q,note:m,max:60},45,4000),L=mix(Object.keys(a).filter(i=>(a[i].v||'').trim())).slice(0,6).map(i=>({by:i,x:a[i].v.trim()}));if(this.toEnd)return;if(L.length<2)return this.none();
    const li=t=>`<div class="ls">${L.map((l,i)=>`<div class="li ${t&&t.mx&&t[i]?.length===t.mx?'win':''}">${esc(l.x)}${t?`<small>${tx('by',{n:this.nm(l.by)})}</small><div class="vs">${(t[i]||[]).map(z=>this.chip(z)).join('')}</div>`:''}</div>`).join('')}</div>`;foto(h+li());
    const v=await this.ask({f:'gale',kind:'opts',q,opts:L.map(l=>l.x),note:tx('best')},24),t=this.tally(v);if(this.toEnd)return;t.mx=Math.max(0,...Object.values(t).map(z=>z.length));L.forEach((l,i)=>{const n=(t[i]||[]).length;this.add(l.by,n*70);this.count(l.by,'art',n)});foto(h+li(t));this.sfx('rev');this.com(Object.keys(v).some(z=>L[v[z].v]?.by===z)?'ego':'arte');await this.wait(7200)},
  async ga_m({id,p,q,foto,m}){const h=`<h1 class="q">${esc(q)}</h1>`;foto(h);const a=await this.ask({f:'gale',kind:'text',q,who:id,note:m+'. '+tx('gaL'),me:tx('gaT'),max:50},48,4000),tr=(a[id]?.v||'').trim();if(this.toEnd)return;if(!tr)return this.none();this.sei(id,q,tr,3);
    let L=[{x:tr,by:[],ok:1}];for(const i of mix(Object.keys(a))){const x=(a[i].v||'').trim();if(i===id||!x)continue;const e=L.find(l=>norm(l.x)===norm(x));if(e){e.by.push(i);if(e.ok)this.add(i,150)}else if(L.length<6)L.push({x,by:[i]})}if(L.length<2)return this.none();L=mix(L);
    const li=(t,v)=>`<div class="ls">${L.map((l,i)=>`<div class="li ${t?l.ok?'win':t[i]?'':'dim':''}">${esc(l.x)}${t?`<small>${l.ok?tx('was'):l.by.map(b=>tx('by',{n:this.nm(b)})).join(', ')}</small><div class="vs">${(t[i]||[]).map(z=>this.chip(z,v[z].j)).join('')}</div>`:''}</div>`).join('')}</div>`;foto(h+li());
    const mine={};L.forEach((l,i)=>l.by.forEach(b=>mine[b]=[i]));const v=await this.ask({f:'gale',kind:'opts',q,opts:L.map(l=>l.x),mine,only:this.on().filter(z=>z.id!==id).map(z=>z.id),note:tx('pickT'),joker:1},24),t=this.tally(v),k=L.findIndex(l=>l.ok);if(this.toEnd)return;
    for(const i in v)if(v[i].v===k){this.add(i,120,v[i].j);this.add(id,40);this.count(i,'know');this.count(id,'open')}else L[v[i].v].by.forEach(b=>{this.add(b,80);this.count(b,'lie')});foto(h+li(t,v));this.sfx('rev');this.com(t[k]?'pillada':'colou','',900);await this.wait(7200)}
});
