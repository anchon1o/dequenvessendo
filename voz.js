/* A presentadora: unha veciña que o quere saber todo. Cada frase: galego | castelán | catalán | éuscaro */
const FALA={
entra:bank(`
E ti de quen vés sendo, {n}?|¿Y tú de quién vienes siendo, {n}?|I tu de quina casa ets, {n}?|Eta zu norena zara, {n}?
Pasa, {n}, pasa, que hai sitio|Pasa, {n}, pasa, que hay sitio|Passa, {n}, passa, que hi ha lloc|Pasa, {n}, pasa, badago lekua
Mira quen veu, {n}|Mira quién ha venido, {n}|Mira qui ha vingut, {n}|Begira nor etorri den, {n}
Outra boca máis para a cea|Otra boca más para la cena|Una altra boca per sopar|Beste aho bat afarirako`),
inicio:bank(`
Sentádevos ben, que hoxe sae todo|Sentaos bien, que hoy sale todo|Seieu bé, que avui surt tot|Eseri ondo, gaur dena aterako da
A ver, vou coller unha cadeira, que isto quéroo ver|A ver, voy a coger una silla, que esto lo quiero ver|A veure, agafo una cadira, que això ho vull veure|Ea, aulki bat hartuko dut, hau ikusi nahi dut`),
presa:bank(`
Veña, que arrefría o caldo|Venga, que se enfría el caldo|Vinga, que es refreda el brou|Tira, salda hozten ari da
Vai ser para hoxe?|Para hoy, ¿eh?|Per avui, eh|Gaurko, e?
Que non é un exame|Que no es un examen|Que no és un examen|Ez da azterketa bat
Quedan uns segundos, non mo fagades repetir|Quedan unos segundos, no me lo hagáis repetir|Queden uns segons, no m'ho feu repetir|Segundo batzuk geratzen dira, ez niri errepikarazi`),
una:bank(`
Todos á unha. Algo saberedes|Todos a una. Algo sabréis|Tots alhora. Alguna cosa sabreu|Denak bat. Zerbait jakingo duzue
Nin un voto de dúbida. Pobre {n}|Ni un voto de duda. Pobre {n}|Ni un vot de dubte. Pobre {n}|Zalantzarik ez. Gaixoa, {n}`),
empate:bank(`
Empate. Isto acaba en lea|Empate. Esto acaba en bronca|Empat. Això acaba malament|Berdinketa. Hau gaizki amaituko da
Non vos poñedes de acordo nin nisto|No os ponéis de acuerdo ni en esto|No us poseu d'acord ni en això|Honetan ere ez zarete ados jartzen`),
gana:bank(`
Eu non dixen nada, eh, dixérono os teus|Yo no he dicho nada, ¿eh?, lo han dicho los tuyos|Jo no he dit res, eh, ho han dit els teus|Nik ez dut ezer esan, zureek esan dute
{n}, eu xa o viña vendo|{n}, yo ya lo venía viendo|{n}, jo ja ho veia venir|{n}, nik banekien
Algo faría|Algo haría|Alguna cosa deu haver fet|Zerbait egingo zuen
{n}, deféndete|{n}, defiéndete|{n}, defensa't|{n}, defendatu zaitez`),
nadie:bank(`
Ninguén acertou. E dicides que sodes amigos|Nadie ha acertado. Y decís que sois amigos|Ningú ho ha encertat. I dieu que sou amics|Inork ez du asmatu. Eta lagunak zaretela diozue
Hai que falar máis nesta casa|Hay que hablar más en esta casa|Cal parlar més en aquesta casa|Gehiago hitz egin behar da etxe honetan`),
todos:bank(`
Acertáchelo todo o mundo. Non tes segredos|Lo ha acertado todo el mundo. No tienes secretos|Ho ha encertat tothom. No tens secrets|Denek asmatu dute. Ez duzu sekreturik
Un libro aberto, coma o da misa|Un libro abierto, como el de misa|Un llibre obert, com el de missa|Liburu irekia, mezakoa bezala`),
conta:bank(`
E eu calada, que tamén teño o meu|Y yo callada, que también tengo lo mío|I jo callada, que també tinc el meu|Eta ni isilik, nik ere badut nirea
Non vou preguntar quen, pero estou mirando|No voy a preguntar quién, pero estoy mirando|No preguntaré qui, però estic mirant|Ez dut galdetuko nor, baina begira nago
Queda entre nós. E a tele|Queda entre nosotros. Y la tele|Queda entre nosaltres. I la tele|Gure artean geratuko da. Eta telebista`),
colou:bank(`
Mentides mellor ca min na misa|Mentís mejor que yo en misa|Mentiu millor que jo a missa|Nik mezatan baino hobeto egiten duzue gezurra
A trola coou enteiriña|La trola ha colado enterita|La mentida ha colat sencera|Gezurra oso-osorik sartu da`),
pillada:bank(`
A verdade sempre sae, coma a humidade|La verdad siempre sale, como la humedad|La veritat sempre surt, com la humitat|Egia beti ateratzen da, hezetasuna bezala
Iso é verdade? Mi madriña|¿Eso es verdad? Madre mía|Això és veritat? Mare meva|Hori egia da? Ene bada`),
arte:bank(`
Isto vai para a porta da neveira|Esto va para la puerta de la nevera|Això va a la porta de la nevera|Hau hozkailuko atera doa
Eu non entendo de arte, pero isto non é|Yo no entiendo de arte, pero esto no es|Jo no hi entenc, d'art, però això no ho és|Nik ez dakit artez, baina hau ez da artea
Que alguén avise ao museo. Ou á policía|Que alguien avise al museo. O a la policía|Que algú avisi el museu. O la policia|Norbaitek abisatu museoari. Edo poliziari
Hai que ter valor para asinar isto|Hay que tener valor para firmar esto|Cal tenir valor per signar això|Ausardia behar da hau sinatzeko`),
letra:bank(`
Se é que escribides como falades|Si es que escribís como habláis|És que escriviu com parleu|Hitz egiten duzuen bezala idazten duzue
Coñecíaselle a letra|Se le conocía la letra|Se li coneixia la lletra|Letra ezagutzen zitzaion`),
rango:bank(`
Vai por diante {n}. Que non se vos note a envexa|Va por delante {n}. Que no se os note la envidia|Va al davant {n}. Que no se us noti l'enveja|{n} doa aurretik. Ez dadila inbidia nabaritu
Os que van detrás, tranquilos, que alguén ten que ir|Los que van detrás, tranquilos, que alguien tiene que ir|Els de darrere, tranquils, que algú hi ha d'anar|Atzekoak lasai, norbaitek joan behar du`),
final:bank(`
Última fase, e vale dobre. Agora si|Última fase, y vale doble. Ahora sí|Última fase, i val doble. Ara sí|Azken fasea, eta bikoitza balio du. Orain bai`),
fin:bank(`
Xa sei todo o que quería saber. Mañá cóntoo na panadaría|Ya sé todo lo que quería saber. Mañana lo cuento en la panadería|Ja sé tot el que volia saber. Demà ho explico al forn|Badakit jakin nahi nuen guztia. Bihar okindegian kontatuko dut`),
adeus:bank(`
Apagade a luz ao saír|Apagad la luz al salir|Apagueu el llum en sortir|Itzali argia irteterakoan`),
telep:bank(`
Compartides un só cerebro, e vai xusto|Compartís un solo cerebro, y va justo|Compartiu un sol cervell, i va just|Garun bakarra duzue denentzat, eta justu dabil
Nin postos de acordo sae así|Ni puestos de acuerdo sale así|Ni posats d'acord surt així|Adostuta ere ez litzateke horrela aterako`),
notel:bank(`
Cada un nun planeta distinto|Cada uno en un planeta distinto|Cadascú en un planeta diferent|Bakoitza planeta batean
Telepatía ningunha. Chamádevos por teléfono|Telepatía ninguna. Llamaos por teléfono|Telepatia, cap. Truqueu-vos per telèfon|Telepatiarik ez. Deitu elkarri telefonoz`),
par:bank(`
Estes dous xa o teñen falado|Estos dos ya lo tienen hablado|Aquests dos ja ho tenen parlat|Bi hauek hitz eginda dute
Mira que ben avidos|Mira qué bien avenidos|Mira que ben avinguts|Begira zein ondo konpontzen diren`),
nopar:bank(`
Isto arránxase falando. Ou non|Esto se arregla hablando. O no|Això s'arregla parlant. O no|Hau hitz eginez konpontzen da. Edo ez
Un dos dous está mentindo, e eu sei quen|Uno de los dos está mintiendo, y yo sé quién|Un dels dos menteix, i jo sé qui|Bietako batek gezurra dio, eta badakit nork`),
carre:bank(`
Eu desa foto non dixen nada|Yo de esa foto no he dicho nada|Jo d'aquesta foto no he dit res|Nik argazki horretaz ez dut ezer esan
E iso lévalo no móbil. Eu calo|Y eso lo llevas en el móvil. Yo me callo|I això ho portes al mòbil. Jo callo|Eta hori mugikorrean daramazu. Ni isilik`),
apren:bank(`
Isto é o que levo apuntado de vós|Esto es lo que llevo apuntado de vosotros|Això és el que tinc apuntat de vosaltres|Hau da zuei buruz idatzita daukadana`),
caza:bank(`
Se che treme a man, xa se che nota|Si te tiembla la mano, ya se te nota|Si et tremola la mà, ja se't nota|Eskua dardarka baduzu, nabaritzen zaizu
Mentres uns falaban dunha cousa, outros noutra parroquia|Mientras unos hablaban de una cosa, otros en otra parroquia|Mentre uns parlaven d'una cosa, altres en una altra parròquia|Batzuk gauza batez, besteak beste parrokia batean`),
fuxe:bank(`
Escapouvos diante do nariz|Se os ha escapado delante de las narices|Se us ha escapat davant del nas|Sudur aurrean ihes egin dizue
Eu xa vos vin dubidar de quen non era|Yo ya os vi dudar de quien no era|Jo ja us he vist dubtar de qui no era|Nik ikusi zaituztet ez zenaz zalantzan`),
ben:bank(`
Mira, para algo serve|Mira, para algo sirve|Mira, per a alguna cosa serveix|Begira, zerbaitetarako balio du
Isto cóntoo eu mañá na praza|Esto lo cuento yo mañana en la plaza|Això ho explico jo demà a la plaça|Hau bihar plazan kontatuko dut`),
mal:bank(`
Non pasa nada, a dignidade volve soa|No pasa nada, la dignidad vuelve sola|No passa res, la dignitat torna sola|Ez da ezer, duintasuna bakarrik itzultzen da
Había que intentalo. Ou non|Había que intentarlo. O no|S'havia d'intentar. O no|Saiatu behar zen. Edo ez`),
liada:bank(`
Así empezan os líos nas familias|Así empiezan los líos en las familias|Així comencen els embolics a les famílies|Horrela hasten dira familietako liskarrak
E logo dirán que a que malmete son eu|Y luego dirán que la que malmete soy yo|I després diran que la que malmet soc jo|Eta gero nahasten duena ni naizela esango dute`),
oido:bank(`
Os veciños de abaixo están chamando á policía|Los vecinos de abajo están llamando a la policía|Els veïns de baix estan trucant a la policia|Beheko auzokoak poliziari deitzen ari dira
Isto oíuse na outra beira da ría|Esto se ha oído al otro lado de la ría|Això s'ha sentit a l'altra banda de la ria|Hau itsasadarraren beste aldean entzun da`),
sorpresa:bank(`
Un momento, que vou meter o fuciño|Un momento, que voy a meter las narices|Un moment, que hi ficaré el nas|Itxaron, sudurra sartu behar dut
Isto estaba moi tranquilo para o meu gusto|Esto estaba muy tranquilo para mi gusto|Això estava massa tranquil per al meu gust|Hau lasaiegi zegoen nire gusturako`),
ego:bank(`
Aquí hai quen se vota só. Non digo nomes, que xa se ven|Aquí hay quien se vota solo. No digo nombres, que ya se ven|Aquí hi ha qui es vota sol. No dic noms, que ja es veuen|Hemen bada bere buruari botoa ematen dionik. Ez dut izenik esango, ikusten dira eta
Votarse a un mesmo tamén é quererse|Votarse a uno mismo también es quererse|Votar-se a un mateix també és estimar-se|Norberari botoa ematea ere norbera maitatzea da
O egoísmo tamén se paga nesta casa. Tomade nota|El egoísmo también se paga en esta casa. Tomad nota|L'egoisme també es paga en aquesta casa. Preneu-ne nota|Berekoikeria ere ordaintzen da etxe honetan. Hartu nota`),
mision:bank(`
Mirade o móbil, que cadaquén ten unha misión. E que ninguén che note nada|Mirad el móvil, que cada cual tiene una misión. Y que nadie te note nada|Mireu el mòbil, que cadascú té una missió. I que ningú no et noti res|Begiratu mugikorra, bakoitzak misio bat du eta. Eta inork ez dezala ezer nabaritu`),
raro:bank(`
Hai quen anda moi raro hoxe. Eu só digo iso|Hay quien anda muy raro hoy. Yo solo digo eso|Hi ha qui avui va molt estrany. Jo només dic això|Norbait oso arraro dabil gaur. Nik hori bakarrik diot
Eu xa vin algo. Pero calo, que me diverte|Yo ya he visto algo. Pero me callo, que me divierte|Jo ja he vist alguna cosa. Però callo, que em diverteix|Nik zerbait ikusi dut. Baina isilik nago, dibertigarria da eta`),
misfin:bank(`
Agora si. A ver quen estivo a enredar toda a noite|Ahora sí. A ver quién ha estado enredando toda la noche|Ara sí. A veure qui ha estat embolicant tota la nit|Orain bai. Ea nor ibili den gau osoan nahasten`),
misnada:bank(`
Ninguén cumpriu a súa. Que pouca maña|Nadie ha cumplido la suya. Qué poca maña|Ningú no ha complert la seva. Quina poca traça|Inork ez du berea bete. A zer trebetasun eskasa`),
fina:bank(`
Iso si que é entenderse|Eso sí que es entenderse|Això sí que és entendre's|Hori da elkar ulertzea
Mira que ben afinades|Mirad qué bien afináis|Mireu que bé que afineu|Begira zein ondo asmatzen duzuen`),
torta:bank(`
Ese punto está noutra provincia|Ese punto está en otra provincia|Aquest punt és en una altra província|Puntu hori beste probintzia batean dago
Isto pasa por non escoitar|Esto pasa por no escuchar|Això passa per no escoltar|Hau ez entzuteagatik gertatzen da`),
metade:bank(`
Mesa partida. Agora a ver quen a pega|Mesa partida. Ahora a ver quién la pega|Taula partida. Ara a veure qui l'enganxa|Mahaia zatituta. Orain ea nork itsasten duen
Metade e metade. Así empezan as guerras nas familias|Mitad y mitad. Así empiezan las guerras en las familias|Meitat i meitat. Així comencen les guerres a les famílies|Erdi eta erdi. Horrela hasten dira familietako gerrak`),
unanime:bank(`
Iso non parte nin un biscoito|Eso no parte ni un bizcocho|Això no parteix ni un pa de pessic|Horrek ez du bizkotxo bat ere zatitzen
Pois si que o tedes claro|Pues sí que lo tenéis claro|Doncs sí que ho teniu clar|Bada argi daukazue`),
repe:bank(`
Dúas iguais, dúas fóra. Por copiar|Dos iguales, dos fuera. Por copiar|Dues d'iguals, dues fora. Per copiar|Bi berdin, biak kanpora. Kopiatzeagatik
A quen se lle ocorre o mesmo, quédase sen nada|A quien se le ocurre lo mismo, se queda sin nada|A qui se li acut el mateix, es queda sense res|Gauza bera bururatzen zaionak, ezer gabe geratzen da`)};
// só fala unha voz da propia lingua: nada de ler galego con voz castelá
const LINGUA=[['gl'],['es-ES','es'],['ca'],['eu']];
const VOZ={on:true,busy:false,n:0,
 pack(){return typeof VOCES!=='undefined'&&VOCES[IDIOMAS[LG]]||[]},
 voice(){if(!window.speechSynthesis)return null;const v=speechSynthesis.getVoices();
   for(const l of LINGUA[LG]){const c=v.filter(x=>x.lang.replace('_','-').toLowerCase().startsWith(l.toLowerCase()));
     if(c.length)return c.find(x=>/natural/i.test(x.name))||c.find(x=>/google|premium|enhanced|mejorad/i.test(x.name))||c[0]}return null},
 hai(){return this.pack().length>0||!!this.voice()},
 // hai que chamala desde un clic: así o navegador deixa soar o audio despois
 abrir(){if(this.ok)return;const e=this.el=this.el||new Audio;if(!e.paused)return;e.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';e.onended=e.onerror=null;this.ok=true;e.play().catch(()=>{})},
 stop(){this.n++;this.busy=false;if(this.a){this.a.pause();this.a=null}try{speechSynthesis.cancel()}catch(e){}},
 // key: nome do mp3; text: o que di a voz do navegador se non hai mp3
 say(key,text){this.stop();if(!this.on||!text)return;const n=this.n,end=()=>{if(n===this.n){this.busy=false;clearTimeout(this.g)}};
   clearTimeout(this.g);this.busy=true;this.g=setTimeout(end,12000);
   if(this.pack().includes(key)){const a=this.a=this.el||(this.el=new Audio);a.src=`voces/${IDIOMAS[LG]}/${key}.mp3`;a.onended=end;a.onerror=()=>{if(n===this.n)end()};a.play().catch(()=>end());return}
   this.tts(text,end)},
 tts(text,end){try{const v=this.voice();if(!v){end();return}const u=this.u=new SpeechSynthesisUtterance(text);u.voice=v;u.lang=v.lang;u.rate=1.05;u.pitch=1.05;u.onend=u.onerror=end;speechSynthesis.speak(u)}catch(e){end()}},
 // escolle unha frase sen repetir a anterior; se hai voz gravada, só as que teñen mp3 (o nome non se oe, escríbeo a tele)
 line(c,name){const L=FALA[c],pk=this.pack();let f=L.map((x,i)=>i).filter(i=>name||!L[i].t[LG].includes('{n}'));const g=f.filter(i=>pk.includes(c+'_'+i));if(g.length)f=g;
   this.l=this.l||{};if(f.length>1)f=f.filter(i=>i!==this.l[c]);const i=f[Math.random()*f.length|0];this.l[c]=i;return{key:c+'_'+i,text:L[i].t[LG].replace('{n}',()=>name||'')}}};
try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>speechSynthesis.getVoices()}catch(e){}
// se a tele se recarga no medio da partida, o primeiro toque ou tecla devolve o son
for(const t of['pointerdown','keydown'])document.addEventListener(t,()=>{if(!window.__tv)return;MUS.abrir();if(!VOZ.busy)VOZ.abrir()});
