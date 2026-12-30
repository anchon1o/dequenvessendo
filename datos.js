/* De quen vés sendo · textos e preguntas
   Cada liña: galego | castelán | catalán | éuscaro
   Un * ao comezo: só sae no modo "Xa nos coñecemos" */
const IDIOMAS=['gl','es','ca','eu'];
// + ao comezo: só sae do 15 de decembro ao 7 de xaneiro
const NADAL=(d=>d.getMonth()===11&&d.getDate()>14||d.getMonth()===0&&d.getDate()<8)(new Date());
const bank=s=>s.trim().split('\n').map(l=>{const c=l[0]==='*',nd=l[0]==='+';return{c,nd,t:(c||nd?l.slice(1):l).split('|').map(x=>x.trim())}});

const BANCO={
quen:bank(`
Quen de aquí ten cara de chegar sempre tarde?|¿Quién de aquí tiene cara de llegar siempre tarde?|Qui d'aquí fa cara d'arribar sempre tard?|Nork du beti berandu iristen denaren aurpegia?
Quen sobreviviría máis tempo nunha illa deserta?|¿Quién sobreviviría más tiempo en una isla desierta?|Qui sobreviuria més temps en una illa deserta?|Nork iraungo luke gehien uharte huts batean?
Quen sería o primeiro en caer nunha película de terror?|¿Quién caería primero en una película de terror?|Qui cauria primer en una pel·lícula de terror?|Nor eroriko litzateke lehena beldurrezko film batean?
Quen fala coas plantas?|¿Quién habla con las plantas?|Qui parla amb les plantes?|Nork hitz egiten die landareei?
Quen gañaría un concurso de talentos sen talento ningún?|¿Quién ganaría un concurso de talentos sin ningún talento?|Qui guanyaria un concurs de talents sense cap talent?|Nork irabaziko luke talentu-lehiaketa bat batere talenturik gabe?
Quen acabaría sendo alcalde ou alcaldesa sen presentarse?|¿Quién acabaría en la alcaldía sin presentarse?|Qui acabaria a l'alcaldia sense presentar-s'hi?|Nor izango litzateke alkate hautagai izan gabe?
A quen lle confiarías as chaves da casa?|¿A quién le confiarías las llaves de casa?|A qui confiaries les claus de casa?|Nori utziko zenizkioke etxeko giltzak?
Quen garda bolsas dentro doutra bolsa?|¿Quién guarda bolsas dentro de otra bolsa?|Qui guarda bosses dins d'una altra bossa?|Nork gordetzen ditu poltsak beste poltsa baten barruan?
Quen se perdería co GPS posto?|¿Quién se perdería con el GPS puesto?|Qui es perdria amb el GPS posat?|Nor galduko litzateke GPSa piztuta?
Quen sería o mellor espía?|¿Quién sería mejor espía?|Qui seria millor espia?|Nor izango litzateke espiarik onena?
Quen ri cando non toca?|¿Quién se ríe cuando no toca?|Qui riu quan no toca?|Nork egiten du barre egin behar ez denean?
Quen adoptaría un animal imposible?|¿Quién adoptaría un animal imposible?|Qui adoptaria un animal impossible?|Nork hartuko luke ezinezko animalia bat etxean?
Quen se faría famoso por un vídeo ridículo?|¿Quién se haría viral por un vídeo ridículo?|Qui es faria viral per un vídeo ridícul?|Nor egingo litzateke biral bideo barregarri batengatik?
Quen podería vivir sen móbil?|¿Quién podría vivir sin móvil?|Qui podria viure sense mòbil?|Nor biziko litzateke mugikorrik gabe?
Quen montaría unha secta con merenda?|¿Quién montaría una secta con merienda?|Qui muntaria una secta amb berenar?|Nork sortuko luke askaridun sekta bat?
Quen aplaude cando aterra o avión?|¿Quién aplaude cuando aterriza el avión?|Qui aplaudeix quan aterra l'avió?|Nork jotzen du txalo hegazkina lurreratzean?
Quen ten vinte lapelas abertas no navegador?|¿Quién tiene veinte pestañas abiertas en el navegador?|Qui té vint pestanyes obertes al navegador?|Nork dauzka hogei fitxa irekita nabigatzailean?
Quen sabería cambiar unha roda?|¿Quién sabría cambiar una rueda?|Qui sabria canviar una roda?|Nork jakingo luke gurpil bat aldatzen?
Quen conta o mesmo chiste todos os anos?|¿Quién cuenta el mismo chiste todos los años?|Qui explica el mateix acudit cada any?|Nork kontatzen du urtero txiste bera?
Quen choraría cun anuncio?|¿Quién lloraría con un anuncio?|Qui ploraria amb un anunci?|Nork egingo luke negar iragarki batekin?
*Quen xura que sae "a tomar unha" e volve ao amencer?|¿Quién jura que sale "a tomar una" y vuelve al amanecer?|Qui jura que surt "a fer-ne una" i torna de matinada?|Nork dio "bat hartzera" doala eta egunsentian itzultzen da?
*Quen le unha mensaxe e contesta aos tres días?|¿Quién lee un mensaje y contesta a los tres días?|Qui llegeix un missatge i contesta al cap de tres dies?|Nork irakurtzen du mezua eta hiru egunera erantzuten?
*Quen deixa o anaco máis pequeno para non fregar o prato?|¿Quién deja el trocito más pequeño para no fregar el plato?|Qui deixa el trosset més petit per no rentar el plat?|Nork uzten du zatirik txikiena platera ez garbitzeko?
*Quen contou un segredo que non debía?|¿Quién ha contado un secreto que no debía?|Qui ha explicat un secret que no tocava?|Nork kontatu du kontatu behar ez zuen sekretu bat?
*Quen nunca admite que está perdido?|¿Quién no admite nunca que se ha perdido?|Qui no admet mai que s'ha perdut?|Nork ez du inoiz onartzen galdu dela?
*Quen di "xa case estou" e aínda está na ducha?|¿Quién dice "ya casi estoy" y sigue en la ducha?|Qui diu "ja gairebé hi soc" i encara és a la dutxa?|Nork dio "iristear nago" oraindik dutxan dagoela?
*Quen discutiría cun semáforo?|¿Quién discutiría con un semáforo?|Qui discutiria amb un semàfor?|Nork eztabaidatuko luke semaforo batekin?
*Quen lles volvería escribir ás súas ex parellas?|¿Quién volvería a escribir a sus ex?|Qui tornaria a escriure als seus ex?|Nork idatziko lieke berriro bikotekide ohiei?
Quen lle poñería nome ao robot aspirador?|¿Quién le pondría nombre al robot aspirador?|Qui posaria nom al robot aspirador?|Nork jarriko lioke izena robot xurgagailuari?
Quen se colaría nunha voda allea e acabaría no vídeo?|¿Quién se colaría en una boda ajena y acabaría en el vídeo?|Qui es colaria en un casament aliè i acabaria al vídeo?|Nor sartuko litzateke besteren ezkontza batean eta bideoan amaitu?
Quen lle pediría desculpas a unha cadeira despois de tropezar?|¿Quién le pediría perdón a una silla después de tropezar?|Qui demanaria perdó a una cadira després d'ensopegar?|Nork eskatuko lioke barkamena aulki bati estropezu egin ondoren?
Quen ten máis fotos de comida ca de persoas?|¿Quién tiene más fotos de comida que de personas?|Qui té més fotos de menjar que de persones?|Nork du janari-argazki gehiago pertsonenak baino?
Quen sabería organizar unha revolución, pero chegaría tarde a ela?|¿Quién sabría organizar una revolución, pero llegaría tarde?|Qui sabria organitzar una revolució, però hi faria tard?|Nork jakingo luke iraultza bat antolatzen, baina berandu iritsiko litzateke?
Quen lle conta a súa vida ao taxista?|¿Quién le cuenta su vida al taxista?|Qui explica la seva vida al taxista?|Nork kontatzen dio bere bizitza taxistari?
Quen faría un discurso sen que llo pedisen?|¿Quién daría un discurso sin que se lo pidieran?|Qui faria un discurs sense que li demanessin?|Nork emango luke hitzaldi bat inork eskatu gabe?
Quen se levaría o xabón do hotel?|¿Quién se llevaría el jabón del hotel?|Qui s'enduria el sabó de l'hotel?|Nork eramango luke hoteleko xaboia?
Quen sería o peor compañeiro ou compañeira de piso?|¿Con quién sería peor compartir piso?|Amb qui seria pitjor compartir pis?|Norekin litzateke txarrena pisua partekatzea?
Quen gañaría unha pelexa contra un ganso?|¿Quién ganaría una pelea contra un ganso?|Qui guanyaria una baralla contra una oca?|Nork irabaziko luke antzara baten aurkako borroka?
*Quen fai captura de pantalla e a manda ao grupo equivocado?|¿Quién hace una captura de pantalla y la manda al grupo equivocado?|Qui fa una captura de pantalla i l'envia al grup equivocat?|Nork egiten du pantaila-argazkia eta talde okerrera bidaltzen?
*Quen vai ao baño xusto cando chega a conta?|¿Quién va al baño justo cuando llega la cuenta?|Qui va al lavabo just quan arriba el compte?|Nor joaten da komunera kontua iristen den unean?
*Quen di "non pasa nada" e pasa de todo?|¿Quién dice "no pasa nada" y pasa de todo?|Qui diu "no passa res" i passa de tot?|Nork dio "ez da ezer" eta denetarik gertatzen da?
*Quen sabe cousas de todos os que estamos aquí?|¿Quién sabe cosas de todos los que estamos aquí?|Qui sap coses de tots els que som aquí?|Nork dakizki hemen gauden guztion gauzak?
+Quen repetiu máis veces na última cea?|¿Quién repitió más veces en la última cena?|Qui va repetir més vegades a l'últim sopar?|Nork errepikatu zuen gehien azken afarian?
+Quen se durmirá antes das uvas?|¿Quién se dormirá antes de las uvas?|Qui s'adormirà abans dels raïms?|Nor lokartuko da mahatsak baino lehen?
+Quen envolve os regalos con máis cinta ca papel?|¿Quién envuelve los regalos con más celo que papel?|Qui embolica els regals amb més cinta que paper?|Nork biltzen ditu opariak paper baino zelo gehiagorekin?
+Quen é capaz de comer o último polvorón sen auga?|¿Quién es capaz de comerse el último polvorón sin agua?|Qui és capaç de menjar-se l'últim polvoró sense aigua?|Nor da gai azken hautsopila urik gabe jateko?
Quen le as instrucións antes de montar nada?|¿Quién lee las instrucciones antes de montar nada?|Qui llegeix les instruccions abans de muntar res?|Nork irakurtzen ditu argibideak ezer muntatu aurretik?
Quen faría amizade cun ladrón mentres lle rouba?|¿Quién haría amistad con un ladrón mientras le roba?|Qui faria amistat amb un lladre mentre li roba?|Nork egingo luke lapur batekin adiskidetasuna lapurtzen dion bitartean?
Quen ten un caixón cheo de cables de ninguén?|¿Quién tiene un cajón lleno de cables de nadie?|Qui té un calaix ple de cables de ningú?|Nork dauka inorenak ez diren kablez beteriko tiradera bat?
Quen pediría o mesmo prato en todos os restaurantes do mundo?|¿Quién pediría el mismo plato en todos los restaurantes del mundo?|Qui demanaria el mateix plat a tots els restaurants del món?|Nork eskatuko luke plater bera munduko jatetxe guztietan?
Quen saúda os cans antes ca os donos?|¿Quién saluda a los perros antes que a los dueños?|Qui saluda els gossos abans que els amos?|Nork agurtzen ditu txakurrak jabeak baino lehen?
Quen acabaría cantando nun autobús cheo de descoñecidos?|¿Quién acabaría cantando en un autobús lleno de desconocidos?|Qui acabaria cantant en un autobús ple de desconeguts?|Nork amaituko luke abesten ezezagunez beteriko autobus batean?
Quen colga un cadro torto e di que é o estilo?|¿Quién cuelga un cuadro torcido y dice que es el estilo?|Qui penja un quadre tort i diu que és l'estil?|Nork zintzilikatzen du koadro bat oker eta estiloa dela dio?
Quen sería a mellor compaña para quedar atrapado nun ascensor?|¿Quién sería la mejor compañía para quedarse encerrado en un ascensor?|Qui seria la millor companyia per quedar-se tancat en un ascensor?|Nor litzateke lagunik onena igogailu batean harrapatuta geratzeko?
Quen garda as sobras e nunca máis se sabe delas?|¿Quién guarda las sobras y nunca más se sabe de ellas?|Qui guarda les sobres i mai més se'n sap res?|Nork gordetzen ditu hondarrak eta ez da haien berririk gehiago izaten?
Quen se faría pasar por guía nun museo e coaría?|¿Quién se haría pasar por guía en un museo y colaría?|Qui es faria passar per guia en un museu i colaria?|Nork egingo luke museo bateko gidarena eta inor ez litzateke konturatuko?
*Quen empeza tres series á vez e non remata ningunha?|¿Quién empieza tres series a la vez y no termina ninguna?|Qui comença tres sèries alhora i no n'acaba cap?|Nork hasten ditu hiru telesail batera eta ez du bat ere amaitzen?
*Quen manda audios de catro minutos?|¿Quién manda audios de cuatro minutos?|Qui envia àudios de quatre minuts?|Nork bidaltzen ditu lau minutuko audioak?
*Quen propón o plan e logo non vai?|¿Quién propone el plan y luego no va?|Qui proposa el pla i després no hi va?|Nork proposatzen du plana eta gero ez da joaten?
*A quen chamarías ás catro da mañá?|¿A quién llamarías a las cuatro de la mañana?|A qui trucaries a les quatre de la matinada?|Nori deituko zenioke goizeko lauretan?
*Quen lembra o que dixeches hai cinco anos, coa data?|¿Quién recuerda lo que dijiste hace cinco años, con la fecha?|Qui recorda el que vas dir fa cinc anys, amb la data?|Nork gogoratzen du duela bost urte esan zenuena, data eta guzti?
`),
parella:bank(`
Que dúas persoas atracarían un banco e escaparían?|¿Qué dos personas atracarían un banco y escaparían?|Quines dues persones atracarien un banc i s'escaparien?|Zein bi pertsonak lapurtuko lukete banku bat eta ihes egin?
Que dúas persoas montarían un bar xuntas?|¿Qué dos personas montarían un bar juntas?|Quines dues persones muntarien un bar plegades?|Zein bi pertsonak irekiko lukete taberna bat elkarrekin?
Quen acabaría rifando nunha viaxe longa en coche?|¿Quiénes acabarían discutiendo en un viaje largo en coche?|Qui acabaria discutint en un viatge llarg en cotxe?|Zein bi haserretuko lirateke autoz bidaia luze batean?
Que dúas persoas parecen familia sen selo?|¿Qué dos personas parecen familia sin serlo?|Quines dues persones semblen família sense ser-ho?|Zein bi pertsonak dirudite familia, izan gabe?
Quen faría o mellor dúo de karaoke?|¿Quiénes harían el mejor dúo de karaoke?|Qui faria el millor duet de karaoke?|Zein bik egingo lukete karaoke-bikoterik onena?
Que dúas persoas non sobrevivirían montando un moble?|¿Qué dos personas no sobrevivirían a montar un mueble?|Quines dues persones no sobreviurien a muntar un moble?|Zein bi pertsonak ez lukete altzari bat muntatzen bizirik iraungo?
Quen intercambiaría a roupa sen que se notase?|¿Quiénes se intercambiarían la ropa sin que se notara?|Qui s'intercanviaria la roba sense que es notés?|Zein bik trukatuko lukete arropa inor ohartu gabe?
Que dúas persoas teñen máis de que falar e aínda non o saben?|¿Qué dos personas tienen más de qué hablar y aún no lo saben?|Quines dues persones tenen més de què parlar i encara no ho saben?|Zein bi pertsonak dute zer hitz egin gehien, oraindik jakin gabe?
Quen presentaría un programa de televisión matinal?|¿Quiénes presentarían un matinal de la tele?|Qui presentaria un matinal de la tele?|Zein bik aurkeztuko lukete telebistako goizeko saio bat?
*Quen garda un segredo en común?|¿Quiénes guardan un secreto en común?|Qui guarda un secret en comú?|Zein bik gordetzen dute sekretu bat elkarrekin?
*Que dúas persoas non se deben sentar xuntas nunha voda?|¿A qué dos personas no hay que sentar juntas en una boda?|Quines dues persones no s'han de seure juntes en un casament?|Zein bi pertsona ez dira elkarrekin eseri behar ezkontza batean?
*Quen acabaría durmindo no cuartel da Garda Civil por unha parvada?|¿Quiénes acabarían en comisaría por una tontería?|Qui acabaria a comissaria per una ximpleria?|Zein bi amaituko lirateke polizia-etxean txorakeria batengatik?
Que dúas persoas gañarían un concurso de baile por insistencia?|¿Qué dos personas ganarían un concurso de baile por insistencia?|Quines dues persones guanyarien un concurs de ball per insistència?|Zein bi pertsonak irabaziko lukete dantza-lehiaketa bat temaren poderioz?
Quen quedaría falando na porta media hora despois de despedirse?|¿Quiénes se quedarían hablando en la puerta media hora después de despedirse?|Qui es quedaria parlant a la porta mitja hora després d'acomiadar-se?|Zein bi geratuko lirateke atean hizketan agurtu eta ordu erdira?
Que dúas persoas se perderían nun centro comercial?|¿Qué dos personas se perderían en un centro comercial?|Quines dues persones es perdrien en un centre comercial?|Zein bi pertsona galduko lirateke merkataritza-gune batean?
Quen escribiría a medias unha telenovela?|¿Quiénes escribirían a medias una telenovela?|Qui escriuria a mitges una telenovel·la?|Zein bik idatziko lukete telenobela bat erdibana?
*Que dúas persoas se entenden só cunha mirada?|¿Qué dos personas se entienden con solo una mirada?|Quines dues persones s'entenen només amb una mirada?|Zein bik ulertzen dute elkar begirada batekin?
*Quen se botaría a culpa mutuamente ata o xuízo final?|¿Quiénes se echarían la culpa hasta el juicio final?|Qui es donaria la culpa fins al judici final?|Zein bik egotziko liokete errua elkarri azken judiziora arte?
Que dúas persoas aguantarían unha semana nun faro?|¿Qué dos personas aguantarían una semana en un faro?|Quines dues persones aguantarien una setmana en un far?|Zein bi pertsonak iraungo lukete astebete itsasargi batean?
Que dúas persoas cambiarían de vida por un mes?|¿Qué dos personas se cambiarían la vida por un mes?|Quines dues persones es canviarien la vida durant un mes?|Zein bi pertsonak trukatuko lukete bizitza hilabetez?
Quen abriría unha academia de algo que non sabe facer?|¿Quiénes abrirían una academia de algo que no saben hacer?|Qui obriria una acadèmia d'una cosa que no sap fer?|Nortzuek irekiko lukete egiten ez dakiten zerbaiten akademia bat?
Que dúas persoas resolverían un crime antes ca a policía?|¿Qué dos personas resolverían un crimen antes que la policía?|Quines dues persones resoldrien un crim abans que la policia?|Zein bi pertsonak argituko lukete krimen bat poliziak baino lehen?
Que dúas persoas farían a mellor sobremesa de seis horas?|¿Qué dos personas harían la mejor sobremesa de seis horas?|Quines dues persones farien la millor sobretaula de sis hores?|Zein bi pertsonak egingo lukete sei orduko mahai-ondorik onena?
*Que dúas persoas empezan falando do tempo e acaban arranxando o mundo?|¿Qué dos personas empiezan hablando del tiempo y acaban arreglando el mundo?|Quines dues persones comencen parlant del temps i acaben arreglant el món?|Zein bi pertsona hasten dira eguraldiaz hizketan eta mundua konpontzen amaitzen dute?
`),
dilema:bank(`
Praia / Monte|Playa / Monte|Platja / Muntanya|Hondartza / Mendia
Madrugar / Transnoitar|Madrugar / Trasnochar|Matinar / Anar a dormir tard|Goiz jaiki / Berandu oheratu
Tortilla con cebola / Tortilla sen cebola|Tortilla con cebolla / Tortilla sin cebolla|Truita amb ceba / Truita sense ceba|Tortilla tipularekin / Tortilla tipularik gabe
Ler a mente / Ser invisible|Leer la mente / Ser invisible|Llegir la ment / Ser invisible|Gogoak irakurri / Ikusezina izan
Viaxar ao pasado / Viaxar ao futuro|Viajar al pasado / Viajar al futuro|Viatjar al passat / Viatjar al futur|Iraganera joan / Etorkizunera joan
Chegar unha hora antes / Chegar unha hora tarde|Llegar una hora antes / Llegar una hora tarde|Arribar una hora abans / Arribar una hora tard|Ordubete lehenago iritsi / Ordubete berandu iritsi
Chamar por teléfono / Escribir unha mensaxe|Llamar por teléfono / Escribir un mensaje|Trucar per telèfon / Escriure un missatge|Telefonoz deitu / Mezua idatzi
Cantar diante de mil persoas / Bailar diante de dez|Cantar ante mil personas / Bailar ante diez|Cantar davant de mil persones / Ballar davant de deu|Mila lagunen aurrean abestu / Hamarren aurrean dantzatu
Hotel de luxo unha noite / Un mes en furgoneta|Hotel de lujo una noche / Un mes en furgoneta|Hotel de luxe una nit / Un mes en furgoneta|Luxuzko hotela gau batez / Hilabete furgonetan
Renunciar ao queixo / Renunciar ao chocolate|Renunciar al queso / Renunciar al chocolate|Renunciar al formatge / Renunciar a la xocolata|Gaztari uko egin / Txokolateari uko egin
Vivir sen música / Vivir sen series nin cine|Vivir sin música / Vivir sin series ni cine|Viure sense música / Viure sense sèries ni cinema|Musikarik gabe bizi / Film eta telesailik gabe bizi
Saber cando vai morrer / Saber como|Saber cuándo morirá / Saber cómo|Saber quan morirà / Saber com|Noiz hilko den jakin / Nola jakin
Cea con quen máis admira / Cea co seu eu de 80 anos|Cena con quien más admira / Cena con su yo de 80 años|Sopar amb qui més admira / Sopar amb el seu jo de 80 anys|Gehien miresten duenarekin afaldu / 80 urteko bere buruarekin afaldu
Casa grande e vella / Piso pequeno e novo|Casa grande y vieja / Piso pequeño y nuevo|Casa gran i vella / Pis petit i nou|Etxe handi eta zaharra / Pisu txiki eta berria
*Pagar sempre as roldas / Conducir sempre|Pagar siempre las rondas / Conducir siempre|Pagar sempre les rondes / Conduir sempre|Beti errondak ordaindu / Beti gidatu
*Que todo o mundo lea os seus chats / Que vexan as súas buscas|Que todos lean sus chats / Que vean sus búsquedas|Que tothom li llegeixi els xats / Que vegin les seves cerques|Denek txatak irakurtzea / Bilaketak ikustea
*Dicir sempre a verdade / Mentir sempre|Decir siempre la verdad / Mentir siempre|Dir sempre la veritat / Mentir sempre|Beti egia esan / Beti gezurra esan
*Volver ao instituto un ano / Vivir un ano cos sogros|Volver un año al instituto / Vivir un año con los suegros|Tornar un any a l'institut / Viure un any amb els sogres|Urtebete institutura itzuli / Urtebete aitaginarreba-amaginarrebekin bizi
Baleiro no estómago / Sono atrasado|Hambre / Sueño|Gana / Son|Gosea / Logura
Saber todas as linguas / Tocar todos os instrumentos|Hablar todos los idiomas / Tocar todos los instrumentos|Parlar totes les llengües / Tocar tots els instruments|Hizkuntza guztiak jakin / Instrumentu guztiak jo
Un can que fala / Un gato que cociña|Un perro que habla / Un gato que cocina|Un gos que parla / Un gat que cuina|Hitz egiten duen txakurra / Sukaldatzen duen katua
Sempre frío / Sempre calor|Siempre frío / Siempre calor|Sempre fred / Sempre calor|Beti hotz / Beti bero
Rir nun enterro / Chorar nunha voda|Reír en un entierro / Llorar en una boda|Riure en un enterrament / Plorar en un casament|Hileta batean barre / Ezkontza batean negar
Botón de pausa / Botón de rebobinar|Botón de pausa / Botón de rebobinar|Botó de pausa / Botó de rebobinar|Pausa-botoia / Atzera-botoia
Aldea sen internet / Cidade sen silencio|Aldea sin internet / Ciudad sin silencio|Poble sense internet / Ciutat sense silenci|Herrixka internetik gabe / Hiria isiltasunik gabe
Coller o teléfono descoñecido / Deixalo soar|Coger el número desconocido / Dejarlo sonar|Agafar el número desconegut / Deixar-lo sonar|Zenbaki ezezaguna hartu / Jotzen utzi
*Ler o diario da súa parella / Que lle lean o seu|Leer el diario de su pareja / Que lean el suyo|Llegir el diari de la parella / Que li llegeixin el seu|Bikotekidearen egunkaria irakurri / Berea irakur diezaioten
*Un xefe amigo / Un amigo xefe|Un jefe amigo / Un amigo jefe|Un cap amic / Un amic cap|Lagun den nagusia / Nagusi den laguna
+Papá Noel / Reis Magos|Papá Noel / Reyes Magos|Pare Noel / Reis Mags|Olentzero / Errege Magoak
+Turrón brando / Turrón duro|Turrón blando / Turrón duro|Torró tou / Torró dur|Turroi biguna / Turroi gogorra
Falar con todos os animais / Falar todas as linguas mortas|Hablar con todos los animales / Hablar todas las lenguas muertas|Parlar amb tots els animals / Parlar totes les llengües mortes|Animalia guztiekin hitz egin / Hizkuntza hil guztiak hitz egin
Comer só doce / Comer só salgado|Comer solo dulce / Comer solo salado|Menjar només dolç / Menjar només salat|Gozoa bakarrik jan / Gazia bakarrik jan
Vivir nun barco / Vivir nunha árbore|Vivir en un barco / Vivir en un árbol|Viure en un vaixell / Viure en un arbre|Itsasontzi batean bizi / Zuhaitz batean bizi
Perder as chaves / Perder o móbil|Perder las llaves / Perder el móvil|Perdre les claus / Perdre el mòbil|Giltzak galdu / Mugikorra galdu
Un verán sen mar / Un inverno sen manta|Un verano sin mar / Un invierno sin manta|Un estiu sense mar / Un hivern sense manta|Itsasorik gabeko uda / Mantarik gabeko negua
Non volver fregar / Non volver tender a roupa|No volver a fregar / No volver a tender la ropa|No tornar a rentar plats / No tornar a estendre la roba|Berriro ontzirik ez garbitu / Berriro arroparik ez zabaldu
Festa sorpresa / Que ninguén o lembre|Fiesta sorpresa / Que nadie se acuerde|Festa sorpresa / Que ningú se'n recordi|Ezusteko festa / Inork ez gogoratzea
Ser o máis listo da sala / Ser o máis gracioso|Ser la persona más lista de la sala / Ser la más graciosa|Ser la persona més llesta de la sala / Ser la més graciosa|Gelako azkarrena izan / Gelako barregarriena izan
Cear cun descoñecido / Cear só|Cenar con un desconocido / Cenar a solas|Sopar amb un desconegut / Sopar tot sol|Ezezagun batekin afaldu / Bakarrik afaldu
*Confesar unha mentira vella / Levala á tumba|Confesar una mentira vieja / Llevársela a la tumba|Confessar una mentida vella / Endur-se-la a la tomba|Gezur zahar bat aitortu / Hilobira eraman
*Que lle revisen o móbil / Que lle revisen a conta do banco|Que le revisen el móvil / Que le revisen la cuenta del banco|Que li mirin el mòbil / Que li mirin el compte del banc|Mugikorra begiratzea / Bankuko kontua begiratzea
`),
escala:bank(`
Canta puntualidade ten?|¿Cuánta puntualidad tiene?|Quanta puntualitat té?|Zenbateko puntualtasuna du?
Canto lle gusta cociñar?|¿Cuánto le gusta cocinar?|Quant li agrada cuinar?|Zenbat gustatzen zaio sukaldatzea?
Canto medo lle dan as arañas?|¿Cuánto miedo le dan las arañas?|Quanta por li fan les aranyes?|Zenbateko beldurra die armiarmei?
Que tal canta na ducha?|¿Qué tal canta en la ducha?|Què tal canta a la dutxa?|Zer moduz abesten du dutxan?
Canta orde hai agora mesmo no seu cuarto?|¿Cuánto orden hay ahora mismo en su cuarto?|Quant d'ordre hi ha ara mateix a la seva habitació?|Zenbateko ordena dago oraintxe bere gelan?
Canto cre nos horóscopos?|¿Cuánto cree en los horóscopos?|Quant creu en els horòscops?|Zenbat sinesten du horoskopoetan?
Canto lle custa pedir axuda?|¿Cuánto le cuesta pedir ayuda?|Quant li costa demanar ajuda?|Zenbat kostatzen zaio laguntza eskatzea?
Que tal conduce (ou conduciría)?|¿Qué tal conduce (o conduciría)?|Què tal condueix (o conduiria)?|Zer moduz gidatzen du (edo gidatuko luke)?
Canto lle gustan as sorpresas?|¿Cuánto le gustan las sorpresas?|Quant li agraden les sorpreses?|Zenbat gustatzen zaizkio ezustekoak?
Canto aguanta sen mirar o móbil?|¿Cuánto aguanta sin mirar el móvil?|Quant aguanta sense mirar el mòbil?|Zenbat irauten du mugikorra begiratu gabe?
*Canto rancor garda?|¿Cuánto rencor guarda?|Quanta rancúnia guarda?|Zenbateko gorrotoa gordetzen du?
*Canto lle gusta ter a razón?|¿Cuánto le gusta tener razón?|Quant li agrada tenir raó?|Zenbat gustatzen zaio arrazoia izatea?
*Que tal minte?|¿Qué tal miente?|Què tal menteix?|Zer moduz egiten du gezurra?
*Canto cotilla?|¿Cuánto cotillea?|Quant xafardeja?|Zenbat ibiltzen da esamesetan?
Canto presume do que cociña?|¿Cuánto presume de lo que cocina?|Quant presumeix del que cuina?|Zenbat harrotzen da sukaldatzen duenaz?
Que tal se lle dan as plantas?|¿Qué tal se le dan las plantas?|Com se li donen les plantes?|Zer moduz moldatzen da landareekin?
Canta paciencia ten nunha cola?|¿Cuánta paciencia tiene en una cola?|Quanta paciència té en una cua?|Zenbateko pazientzia du ilara batean?
Canto lle dura un enfado?|¿Cuánto le dura un enfado?|Quant li dura un enuig?|Zenbat irauten dio haserreak?
Canto baila cando ninguén mira?|¿Cuánto baila cuando nadie mira?|Quant balla quan ningú mira?|Zenbat dantzatzen da inork begiratzen ez duenean?
Que tal garda un segredo?|¿Qué tal guarda un secreto?|Com guarda un secret?|Zer moduz gordetzen du sekretu bat?
*Canto finxe estar ocupado ou ocupada?|¿Cuánto finge estar liado o liada?|Quant fingeix que té feina?|Zenbat itxuratzen du lanpetuta dagoela?
*Que tal acepta perder a este xogo?|¿Qué tal acepta perder a este juego?|Com accepta perdre en aquest joc?|Zer moduz hartzen du joko honetan galtzea?
+Canto espírito de Nadal ten?|¿Cuánto espíritu navideño tiene?|Quant esperit nadalenc té?|Zenbateko Gabon-espiritua du?
Canto se fía da súa intuición?|¿Cuánto se fía de su intuición?|Quant es refia de la seva intuïció?|Zenbat fidatzen da bere senaz?
Que tal se orienta nunha cidade nova?|¿Qué tal se orienta en una ciudad nueva?|Com s'orienta en una ciutat nova?|Nola orientatzen da hiri berri batean?
Canto lle custa pagar a conta sen mirala?|¿Cuánto le cuesta pagar la cuenta sin mirarla?|Quant li costa pagar el compte sense mirar-lo?|Zenbat kostatzen zaio kontua begiratu gabe ordaintzea?
Canto drama fai cando ten catarro?|¿Cuánto drama hace cuando tiene catarro?|Quin drama fa quan té un refredat?|Zenbat drama egiten du katarroa duenean?
Que tal improvisa unha desculpa?|¿Qué tal improvisa una excusa?|Com improvisa una excusa?|Nola inprobisatzen du aitzakia bat?
Canto lle gusta que lle canten o aniversario?|¿Cuánto le gusta que le canten el cumpleaños?|Quant li agrada que li cantin l'aniversari?|Zenbat gustatzen zaio zorionak abestea?
*Canto tarda en contestar as mensaxes incómodas?|¿Cuánto tarda en contestar los mensajes incómodos?|Quant triga a respondre els missatges incòmodes?|Zenbat berandutzen da mezu deserosoei erantzuten?
*Canto lle molesta que lle toquen a comida?|¿Cuánto le molesta que le toquen la comida?|Quant li molesta que li toquin el menjar?|Zenbat gogaitzen du janaria ukitzeak?
`),
cantos:bank(`
Chorei vendo unha película de debuxos|He llorado viendo una película de dibujos|He plorat veient una pel·lícula de dibuixos|Negar egin dut marrazki bizidunekin
Copiei nun exame|He copiado en un examen|He copiat en un examen|Azterketa batean kopiatu dut
Falei só na casa esta semana|He hablado en voz alta sin nadie en casa esta semana|He parlat en veu alta sense ningú a casa aquesta setmana|Aste honetan ozen hitz egin dut etxean inor gabe
Quedei durmido nun concerto ou no cine|Me he dormido en un concierto o en el cine|M'he adormit en un concert o al cinema|Lo hartu dut kontzertu batean edo zineman
Finxín que tiña cobertura mala para colgar|He fingido mala cobertura para colgar|He fingit mala cobertura per penjar|Estaldura txarra nuela itxuratu dut deia mozteko
Comín algo que caera ao chan hoxe ou onte|He comido algo del suelo hoy o ayer|He menjat alguna cosa de terra avui o ahir|Lurretik jasotako zerbait jan dut gaur edo atzo
Saudei a alguén que non me saudaba a min|He saludado a alguien que no me saludaba a mí|He saludat algú que no em saludava a mi|Ni agurtzen ez ninduen norbait agurtu dut
Sei asubiar cos dedos|Sé silbar con los dedos|Sé xiular amb els dits|Badakit hatzekin txistu egiten
Fixen algunha vez de árbore ou pastor nun teatro escolar|He hecho de árbol o pastor en un teatro escolar|He fet d'arbre o de pastor en un teatre escolar|Zuhaitz edo artzain izan naiz eskolako antzerkian
Teño un talento inútil|Tengo un talento inútil|Tinc un talent inútil|Talentu alferrikako bat daukat
Regalei un regalo que me regalaran a min|He regalado algo que me habían regalado|He regalat una cosa que m'havien regalat|Oparitu didaten zerbait oparitu dut
Durmín menos de seis horas esta noite|He dormido menos de seis horas esta noche|He dormit menys de sis hores aquesta nit|Sei ordu baino gutxiago lo egin dut gaur gauean
*Mentín hoxe xa polo menos unha vez|Hoy ya he mentido al menos una vez|Avui ja he mentit com a mínim una vegada|Gaur gutxienez behin gezurra esan dut
*Mirei o móbil de alguén sen permiso|He mirado el móvil de alguien sin permiso|He mirat el mòbil d'algú sense permís|Norbaiten mugikorra begiratu dut baimenik gabe
*Falei mal de alguén que está nesta sala|He hablado mal de alguien que está en esta sala|He parlat malament d'algú que és en aquesta sala|Gela honetako norbaiti buruz gaizki hitz egin dut
*Dixen "que rico" e estaba malísimo|He dicho "qué rico" y estaba malísimo|He dit "que bo" i era dolentíssim|"Zein goxoa" esan dut eta txarra zegoen
Dixen "xa vou" sen levantarme do sofá|He dicho "ya voy" sin levantarme del sofá|He dit "ja vinc" sense aixecar-me del sofà|"Banoa" esan dut sofatik altxatu gabe
Teño un cargador que non sei de que é|Tengo un cargador que no sé de qué es|Tinc un carregador que no sé de què és|Badut kargagailu bat zerena den ez dakidana
Perdín algo e estaba na miña man|He perdido algo que tenía en la mano|He perdut una cosa que tenia a la mà|Eskuan neukan zerbait galdu dut
Ensaiei unha conversa na ducha|He ensayado una conversación en la ducha|He assajat una conversa a la dutxa|Elkarrizketa bat entseatu dut dutxan
Abrín a neveira sen fame, só por mirar|He abierto la nevera sin hambre, solo por mirar|He obert la nevera sense gana, només per mirar|Hozkailua ireki dut goserik gabe, begiratzeko bakarrik
Cantei unha canción enteira inventando a letra|He cantado una canción entera inventándome la letra|He cantat una cançó sencera inventant-me la lletra|Abesti oso bat abestu dut hitzak asmatuz
Crucei de beirarrúa para non saudar|He cruzado de acera para no saludar|He canviat de vorera per no saludar|Espaloiz aldatu naiz ez agurtzeko
*Regalei algo a última hora e dixen que o levaba meses pensado|He comprado un regalo a última hora y dije que llevaba meses pensándolo|He comprat un regal a última hora i he dit que feia mesos que hi pensava|Azken orduan opari bat erosi eta hilabeteak pentsatzen neramatzala esan dut
*Busquei en internet a alguén desta sala|He buscado en internet a alguien de esta sala|He buscat a internet algú d'aquesta sala|Gela honetako norbait bilatu dut interneten
*Fixen trampas neste xogo ou pensei en facelas|He hecho trampas en este juego o lo he pensado|He fet trampes en aquest joc o ho he pensat|Tranpa egin dut joko honetan edo pentsatu dut
+Xa sei un regalo que me van facer|Ya sé un regalo que me van a hacer|Ja sé un regal que em faran|Badakit egingo didaten opari bat
Falei cun electrodoméstico esta semana|He hablado con un electrodoméstico esta semana|He parlat amb un electrodomèstic aquesta setmana|Etxetresna elektriko batekin hitz egin dut aste honetan
Teño unha camiseta de máis de dez anos que non penso tirar|Tengo una camiseta de más de diez años que no pienso tirar|Tinc una samarreta de més de deu anys que no penso llençar|Hamar urte baino gehiagoko kamiseta bat daukat eta ez dut botako
Busquei os meus síntomas en internet e diagnostiqueime algo terrible|He buscado mis síntomas en internet y me he diagnosticado algo terrible|He buscat els meus símptomes a internet i m'he diagnosticat una cosa terrible|Nire sintomak interneten bilatu eta zerbait izugarria diagnostikatu diot nire buruari
Empurrei unha porta que puña "tirar"|He empujado una puerta que ponía "tirar"|He empès una porta que deia "estireu"|"Tiratu" zioen ate bati bultza egin diot
Chamei a alguén por outro nome e seguín coma se nada|He llamado a alguien por otro nombre y he seguido como si nada|He dit algú per un altre nom i he continuat com si res|Norbaiti beste izen batez deitu eta ezer gertatu ez balitz bezala jarraitu dut
Merquei un libro só pola portada|He comprado un libro solo por la portada|He comprat un llibre només per la portada|Liburu bat azalagatik bakarrik erosi dut
Teño máis de tres alarmas para erguerme|Tengo más de tres alarmas para levantarme|Tinc més de tres alarmes per llevar-me|Hiru alarma baino gehiago ditut jaikitzeko
Coñecín a alguén desta sala hai menos dun ano|He conocido a alguien de esta sala hace menos de un año|He conegut algú d'aquesta sala fa menys d'un any|Gela honetako norbait duela urtebete baino gutxiago ezagutu dut
*Fixen como que non vía unha chamada desta xente|He hecho como que no veía una llamada de esta gente|He fet com si no veiés una trucada d'aquesta gent|Jende honen dei bat ikusi ez banu bezala egin dut
*Souben un segredo de alguén de aquí e non dixen nada|He sabido un secreto de alguien de aquí y no he dicho nada|He sabut un secret d'algú d'aquí i no he dit res|Hemengo norbaiten sekretu bat jakin dut eta ez dut ezer esan
`),
autor:bank(`
Algo que nunca lle dirías a túa nai|Algo que nunca le dirías a tu madre|Una cosa que mai no diries a la teva mare|Zure amari inoiz esango ez zeniokeen zerbait
O mellor consello que che deron|El mejor consejo que te han dado|El millor consell que t'han donat|Eman dizuten aholkurik onena
Que farías se foses invisible unha hora?|¿Qué harías si fueras invisible una hora?|Què faries si fossis invisible una hora?|Zer egingo zenuke ordubetez ikusezina bazina?
A comida coa que te conquistan|La comida con la que te conquistan|El menjar amb què et conquisten|Zu konkistatzeko janaria
Unha palabra que che fai graza|Una palabra que te hace gracia|Una paraula que et fa gràcia|Grazia egiten dizun hitz bat
O peor traballo que poderías ter|El peor trabajo que podrías tener|La pitjor feina que podries tenir|Izan zenezakeen lanik txarrena
Que che gustaría que inventasen xa?|¿Qué te gustaría que inventaran ya?|Què t'agradaria que inventessin ja?|Zer asmatzea gustatuko litzaizuke?
Un propósito que xa sabes que non vas cumprir|Un propósito que ya sabes que no vas a cumplir|Un propòsit que ja saps que no compliràs|Beteko ez duzula badakizun asmo bat
O teu pracer culpable|Tu placer culpable|El teu plaer culpable|Zure plazer erruduna
A que lle tes manía sen motivo?|¿A qué le tienes manía sin motivo?|A què tens mania sense motiu?|Zeri diozu gorroto arrazoirik gabe?
*O máis ruín que fixeches xogando|Lo más rastrero que has hecho jugando|El més rastrer que has fet jugant|Jolasean egin duzun gauzarik zikinena
*Algo que pensas de alguén desta sala, sen dicir de quen|Algo que piensas de alguien de esta sala, sin decir de quién|Una cosa que penses d'algú d'aquesta sala, sense dir de qui|Gela honetako norbaiti buruz pentsatzen duzun zerbait, nor den esan gabe
A mellor desculpa para chegar tarde|La mejor excusa para llegar tarde|La millor excusa per arribar tard|Berandu iristeko aitzakiarik onena
Se foses unha comida, cal serías?|Si fueras una comida, ¿cuál serías?|Si fossis un menjar, quin series?|Janari bat bazina, zein izango zinateke?
Unha lei que aprobarías mañá|Una ley que aprobarías mañana|Una llei que aprovaries demà|Bihar onartuko zenukeen lege bat
O que nunca falta na túa neveira|Lo que nunca falta en tu nevera|El que mai no falta a la teva nevera|Zure hozkailuan inoiz falta ez dena
Unha cousa que fas mellor ca ninguén desta sala|Algo que haces mejor que nadie en esta sala|Una cosa que fas millor que ningú en aquesta sala|Gela honetan inork baino hobeto egiten duzun zerbait
Que lle preguntarías ao teu can, ao teu gato ou á túa planta?|¿Qué le preguntarías a tu perro, a tu gato o a tu planta?|Què preguntaries al teu gos, al teu gat o a la teva planta?|Zer galdetuko zenioke zure txakurrari, katuari edo landareari?
+O teu desexo para o ano novo, sen poñerte sentimental|Tu deseo para el año nuevo, sin ponerte sentimental|El teu desig per a l'any nou, sense posar-te sentimental|Urte berrirako zure nahia, sentimental jarri gabe
Que farías cun día enteiro sen que ninguén te buscase?|¿Qué harías con un día entero sin que nadie te buscase?|Què faries amb un dia sencer sense que ningú et busqués?|Zer egingo zenuke egun osoan inor zure bila ibili gabe?
Un cheiro que che lembra a túa infancia|Un olor que te recuerda a tu infancia|Una olor que et recorda la teva infantesa|Haurtzaroa gogorarazten dizun usain bat
Algo que todo o mundo adora e ti non entendes|Algo que todo el mundo adora y tú no entiendes|Una cosa que tothom adora i tu no entens|Mundu guztiak maite duen eta zuk ulertzen ez duzun zerbait
O mellor sitio do mundo para botar a sesta|El mejor sitio del mundo para echar la siesta|El millor lloc del món per fer la migdiada|Munduko tokirik onena siesta egiteko
Se tiveses un bar, como se chamaría?|Si tuvieras un bar, ¿cómo se llamaría?|Si tinguessis un bar, com es diria?|Taberna bat bazenu, nola deituko litzateke?
O que che diría o teu eu de dez anos se te vise hoxe|Lo que te diría tu yo de diez años si te viese hoy|El que et diria el teu jo de deu anys si et veiés avui|Zure hamar urteko niak esango lizukeena gaur ikusiko bazintu
*O que mellor che cae desta xente|Lo que mejor te cae de esta gente|El que més t'agrada d'aquesta gent|Jende honetatik gehien gustatzen zaizuna
`),
trola:bank(`
Unha comida que non soporta|Una comida que no soporta|Un menjar que no suporta|Jasaten ez duen janari bat
O que quería ser de pequeno/a|Lo que quería ser de peque|El que volia ser de petit/a|Txikitan zer izan nahi zuen
A canción que escoita ás agachadas|La canción que escucha a escondidas|La cançó que escolta d'amagat|Ezkutuan entzuten duen abestia
O primeiro que salvaría dun incendio|Lo primero que salvaría de un incendio|El primer que salvaria d'un incendi|Sute batetik aterako lukeen lehen gauza
O seu medo máis absurdo|Su miedo más absurdo|La seva por més absurda|Bere beldurrik absurdoena
O mellor alcume que tivo|El mejor mote que ha tenido|El millor malnom que ha tingut|Izan duen ezizenik onena
O obxecto máis inútil que ten na casa|El objeto más inútil que tiene en casa|L'objecte més inútil que té a casa|Etxean duen gauzarik alferrikakoena
O último que buscou en internet|Lo último que buscó en internet|L'últim que va buscar a internet|Interneten bilatu zuen azken gauza
O lugar máis raro onde durmiu|El lugar más raro donde ha dormido|El lloc més estrany on ha dormit|Lo egin duen lekurik bitxiena
En que gastaría un millón de euros|En qué gastaría un millón de euros|En què gastaria un milió d'euros|Zertan gastatuko lukeen milioi bat euro
O peor corte de pelo que levou|El peor corte de pelo que ha llevado|El pitjor tall de cabells que ha portat|Izan duen ile-mozketarik txarrena
Un talento que pouca xente coñece|Un talento que poca gente conoce|Un talent que poca gent coneix|Jende gutxik ezagutzen dion talentu bat
O nome que lle poría a un barco|El nombre que le pondría a un barco|El nom que posaria a un vaixell|Itsasontzi bati jarriko liokeen izena
*A desculpa que máis usa para non quedar|La excusa que más usa para no quedar|L'excusa que més fa servir per no quedar|Ez geratzeko gehien erabiltzen duen aitzakia
*A peor cita da súa vida, en poucas palabras|La peor cita de su vida, en pocas palabras|La pitjor cita de la seva vida, en poques paraules|Bizitzako hitzordurik txarrena, hitz gutxitan
*A manía que máis molesta aos demais|La manía que más molesta a los demás|La mania que més molesta els altres|Besteei gehien gogaitzen dien ohitura
O que levaría a unha illa deserta, ademais do móbil|Lo que se llevaría a una isla desierta, además del móvil|El que s'enduria a una illa deserta, a més del mòbil|Uharte huts batera eramango lukeena, mugikorraz gain
A primeira cousa que mercou co seu diñeiro|Lo primero que compró con su dinero|El primer que va comprar amb els seus diners|Bere diruarekin erosi zuen lehen gauza
Unha película que viu máis de cinco veces|Una película que ha visto más de cinco veces|Una pel·lícula que ha vist més de cinc vegades|Bost aldiz baino gehiagotan ikusi duen film bat
Algo que cría de verdade cando era pequeno ou pequena|Algo que se creía de verdad de peque|Una cosa que es creia de debò de petit o petita|Txikitan benetan sinesten zuen zerbait
O disfrace máis raro que levou|El disfraz más raro que ha llevado|La disfressa més estranya que ha portat|Jantzi duen mozorrorik bitxiena
O que faría se lle quedase un día de vacacións eterno|Lo que haría en un día de vacaciones eterno|El que faria en un dia de vacances etern|Opor-egun amaigabe batean egingo lukeena
*A maior vergoña que pasou en público|La mayor vergüenza que ha pasado en público|La vergonya més gran que ha passat en públic|Jendaurrean pasatu duen lotsarik handiena
*Algo que rompeu e nunca confesou|Algo que rompió y nunca confesó|Una cosa que va trencar i mai no va confessar|Hautsi eta inoiz aitortu ez zuen zerbait
+O peor regalo que lle fixeron|El peor regalo que le han hecho|El pitjor regal que li han fet|Egin dioten oparirik txarrena
O primeiro concerto ao que foi|El primer concierto al que fue|El primer concert on va anar|Joan zen lehen kontzertua
O que sempre leva no peto ou no bolso|Lo que siempre lleva en el bolsillo o en el bolso|El que sempre porta a la butxaca o a la bossa|Poltsikoan edo poltsan beti daramana
A comida que mellor lle sae|La comida que mejor le sale|El menjar que li surt millor|Ondoen ateratzen zaion janaria
O nome do seu primeiro peluche ou mascota|El nombre de su primer peluche o mascota|El nom del seu primer peluix o mascota|Bere lehen pelutxearen edo maskotaren izena
Unha palabra que non sabe escribir á primeira|Una palabra que no sabe escribir a la primera|Una paraula que no sap escriure a la primera|Lehenengoan idazten ez dakien hitz bat
A quen lle pediría un autógrafo|A quién le pediría un autógrafo|A qui demanaria un autògraf|Nori eskatuko liokeen autografoa
*A última mentira piadosa que dixo|La última mentira piadosa que ha dicho|L'última mentida pietosa que ha dit|Esan duen azken gezur errukitsua
`),
titular:bank(`
O titular do xornal de mañá sobre esta persoa|El titular del periódico de mañana sobre esta persona|El titular del diari de demà sobre aquesta persona|Biharko egunkariko titularra pertsona honi buruz
O título da súa autobiografía|El título de su autobiografía|El títol de la seva autobiografia|Bere autobiografiaren izenburua
O que di a súa caixa do correo de voz|Lo que dice su buzón de voz|El que diu la seva bústia de veu|Bere erantzungailuak dioena
O eslogan da súa campaña electoral|El eslogan de su campaña electoral|L'eslògan de la seva campanya electoral|Bere hauteskunde-kanpainaren leloa
O nome do seu perfume|El nombre de su perfume|El nom del seu perfum|Bere lurrinaren izena
As súas primeiras palabras ao pisar a Lúa|Sus primeras palabras al pisar la Luna|Les seves primeres paraules en trepitjar la Lluna|Ilargia zapaltzean esango lituzkeen lehen hitzak
O cartel que tería colgado na porta|El cartel que tendría colgado en la puerta|El cartell que tindria penjat a la porta|Atean zintzilik izango lukeen kartela
O seu superpoder, que non serve para nada|Su superpoder, que no sirve para nada|El seu superpoder, que no serveix per a res|Bere superboterea, ezertarako balio ez duena
O nome da súa banda e o xénero musical|El nombre de su banda y el género musical|El nom de la seva banda i el gènere musical|Bere taldearen izena eta musika-generoa
A reseña dunha estrela que lle deixarían|La reseña de una estrella que le dejarían|La ressenya d'una estrella que li deixarien|Utziko lioketen izar bakarreko kritika
O que pon na súa camiseta favorita|Lo que pone en su camiseta favorita|El que hi posa a la seva samarreta preferida|Bere kamiseta gogokoenean jartzen duena
O nome do prato que leva o seu nome nun restaurante|El plato que lleva su nombre en un restaurante|El plat que porta el seu nom en un restaurant|Jatetxe batean bere izena daraman platera
A norma número un da súa casa|La norma número uno de su casa|La norma número u de casa seva|Bere etxeko lehen araua
O aviso que debería vir con esta persoa|La advertencia con la que debería venir esta persona|L'advertència amb què hauria de venir aquesta persona|Pertsona honekin etorri beharko lukeen oharra
O seu contrasinal, se fose unha frase|Su contraseña, si fuera una frase|La seva contrasenya, si fos una frase|Bere pasahitza, esaldi bat balitz
O que dirían del ou dela os seus veciños no telexornal|Lo que dirían sus vecinos en el telediario|El que en dirien els veïns al telenotícies|Bizilagunek albistegian esango luketena
O título da canción que lle dedicarían|El título de la canción que le dedicarían|El títol de la cançó que li dedicarien|Eskainiko lioketen abestiaren izenburua
A frase que diría ao ser detido por algo que si fixo|La frase que diría al detenerle por algo que sí hizo|La frase que diria quan el detinguessin per una cosa que sí que ha fet|Egin duen zerbaitengatik atxilotzean esango lukeen esaldia
O nome científico da súa especie|El nombre científico de su especie|El nom científic de la seva espècie|Bere espeziearen izen zientifikoa
O que pon na placa da praza que leva o seu nome|Lo que pone en la placa de la plaza que lleva su nombre|El que diu la placa de la plaça que porta el seu nom|Bere izena daraman plazako plakan jartzen duena
O refrán que inventou sen querer|El refrán que inventó sin querer|El refrany que es va inventar sense voler|Nahi gabe asmatu zuen esaera zaharra
O curso que daría na universidade|El curso que daría en la universidad|El curs que faria a la universitat|Unibertsitatean emango lukeen ikastaroa
O que diría o seu can (ou a súa planta) se falase|Lo que diría su perro (o su planta) si hablase|El que diria el seu gos (o la seva planta) si parlés|Bere txakurrak (edo landareak) esango lukeena hitz egingo balu
O delito polo que acabaría no cárcere|El delito por el que acabaría en la cárcel|El delicte pel qual acabaria a la presó|Kartzelara eramango lukeen delitua
A escusa que lle daría ao xuíz|La excusa que le daría al juez|L'excusa que donaria al jutge|Epaileari emango liokeen aitzakia
A mensaxe que mandou ao grupo equivocado|El mensaje que mandó al grupo equivocado|El missatge que va enviar al grup equivocat|Talde okerrera bidali zuen mezua
O que atoparían na súa casa se entrase a policía|Lo que encontrarían en su casa si entrara la policía|El que trobarien a casa seva si hi entrés la policia|Polizia sartuko balitz, bere etxean aurkituko luketena
O seu perfil nunha web de citas, nunha frase|Su perfil en una web de citas, en una frase|El seu perfil en un web de cites, en una frase|Bere profila hitzorduen webgune batean, esaldi batean
`),
cara:bank(`
A túa cara na foto do DNI|Tu cara en la foto del DNI|La teva cara a la foto del DNI|Zure aurpegia NANaren argazkian
Acabas de pisar algo mollado cos calcetíns|Acabas de pisar algo mojado con calcetines|Acabes de trepitjar una cosa mullada amb mitjons|Galtzerdiekin zerbait bustia zapaldu berri duzu
Probas a sopa e está fervendo, pero hai visita|Pruebas la sopa y quema, pero hay visita|Tastes la sopa i crema, però hi ha visita|Zopa dastatu eta erretzen du, baina bisita dago
Abren un regalo teu e non lles gusta|Abren tu regalo y no les gusta|Obren el teu regal i no els agrada|Zure oparia ireki eta ez zaie gustatzen
Un galo que se cre moi importante|Un gallo que se cree muy importante|Un gall que es creu molt important|Oso garrantzitsua dela uste duen oilar bat
A avoa que ve que non repites prato|La abuela que ve que no repites plato|L'àvia que veu que no repeteixes|Berriro ez duzula jaten ikusten duen amona
Cantante de ópera na nota máis aguda|Cantante de ópera en la nota más aguda|Cantant d'òpera a la nota més aguda|Opera-abeslaria notarik altuenean
Alguén conta o final da serie que estás vendo|Te cuentan el final de la serie que estás viendo|T'expliquen el final de la sèrie que mires|Ikusten ari zaren telesailaren amaiera kontatu dizute
Vaca que ve pasar un tren|Vaca que ve pasar un tren|Vaca que veu passar un tren|Trena pasatzen ikusten duen behia
Finxes entender un chiste|Finges entender un chiste|Fingeixes entendre un acudit|Txiste bat ulertu duzula itxuratzen duzu
Portada dun disco de rock dos 80|Portada de un disco de rock de los 80|Portada d'un disc de rock dels 80|80ko hamarkadako rock disko baten azala
Tócache a lotería, pero non o podes dicir|Te toca la lotería, pero no puedes decirlo|Et toca la loteria, però no ho pots dir|Loteria tokatu zaizu, baina ezin duzu esan
Un peixe que acaba de lembrar algo|Un pez que acaba de acordarse de algo|Un peix que acaba de recordar una cosa|Zerbait gogoratu berri duen arraina
Estás na sauna e entra o teu xefe|Estás en la sauna y entra tu jefe|Ets a la sauna i entra el teu cap|Saunan zaude eta zure nagusia sartu da
Estatua romana ofendida|Estatua romana ofendida|Estàtua romana ofesa|Estatua erromatar mindua
O segundo antes do esbirro|El segundo antes del estornudo|El segon abans de l'esternut|Doministikuaren aurreko segundoa
Vilán que explica o seu plan|Villano que explica su plan|Dolent que explica el seu pla|Bere plana azaltzen duen gaizkilea
Bebé que proba o limón por primeira vez|Bebé que prueba el limón por primera vez|Nadó que tasta la llimona per primer cop|Limoia lehen aldiz dastatzen duen haurtxoa
Modelo de perfume que non sabe onde está|Modelo de perfume que no sabe dónde está|Model de perfum que no sap on és|Non dagoen ez dakien lurrin-modeloa
+Recibes o quinto par de calcetíns|Recibes el quinto par de calcetines|Reps el cinquè parell de mitjons|Bosgarren galtzerdi parea jaso duzu
O fotógrafo di "natural" e non che sae|El fotógrafo dice "natural" y no te sale|El fotògraf diu "natural" i no et surt|Argazkilariak "natural" dio eta ez zaizu ateratzen
Acabas de ver o prezo|Acabas de ver el precio|Acabes de veure el preu|Prezioa ikusi berri duzu
Pomba que atopou unha pataca frita|Paloma que ha encontrado una patata frita|Colom que ha trobat una patata fregida|Patata frijitu bat aurkitu duen usoa
Cantan o teu aniversario e non sabes onde mirar|Te cantan el cumpleaños y no sabes dónde mirar|Et canten l'aniversari i no saps on mirar|Zorionak abesten dizute eta ez dakizu nora begiratu
Heroína ou heroe da última escena|Heroína o héroe de la última escena|Heroïna o heroi de l'última escena|Azken eszenako heroia
Píllante coa man na caixa das galletas|Te pillan con la mano en la caja de galletas|T'enxampen amb la mà a la capsa de galetes|Gaileta-kutxan eskua sartuta harrapatu zaituzte
Alguén que acaba de perder o xuízo no tribunal|Alguien que acaba de perder el juicio en el tribunal|Algú que acaba de perdre el judici al tribunal|Epaiketa galdu berri duen abokatua
`),
pinta:bank(`
Convérteo en vilán ou vilá de ópera|Conviértelo en villano o villana de ópera|Converteix-lo en dolent o dolenta d'òpera|Bihurtu operako gaizkile
Cincuenta anos despois|Cincuenta años después|Cinquanta anys després|Berrogeita hamar urte geroago
Así saíu da perruquería|Así salió de la peluquería|Així va sortir de la perruqueria|Horrela atera zen ile-apaindegitik
Agora é un animal|Ahora es un animal|Ara és un animal|Orain animalia bat da
Superheroe de barrio|Superhéroe de barrio|Superheroi de barri|Auzoko superheroia
Retrato oficial de rei ou raíña|Retrato oficial de rey o reina|Retrat oficial de rei o reina|Errege-erreginen erretratu ofiziala
Pirata en plena tormenta|Pirata en plena tormenta|Pirata en plena tempesta|Pirata ekaitz betean
O seu eu extraterrestre|Su yo extraterrestre|El seu jo extraterrestre|Bere ni estralurtarra
Estrela do rock con maquillaxe|Estrella del rock con maquillaje|Estrella del rock amb maquillatge|Rock izarra makillajearekin
Alguén se pasou na cea de Nadal|Alguien se pasó en la cena de Navidad|Algú s'ha passat al sopar de Nadal|Norbaitek gehiegi jan du Gabonetako afarian
Portada do seu primeiro disco|Portada de su primer disco|Portada del seu primer disc|Bere lehen diskoaren azala
Convérteo nun moble|Conviértelo en un mueble|Converteix-lo en un moble|Bihurtu altzari
Cartel de busca e captura|Cartel de se busca|Cartell de busca i captura|Bilatzen den gaizkilearen kartela
Santo ou santa cos seus milagres|Santo o santa con sus milagros|Sant o santa amb els seus miracles|Santua bere mirariekin
Mestura de persoa e verdura|Mezcla de persona y verdura|Barreja de persona i verdura|Pertsona eta barazki nahasketa
Selo de correos dun país inventado|Sello de correos de un país inventado|Segell de correus d'un país inventat|Asmatutako herrialde bateko posta-zigilua
+Convérteo en adorno de Nadal|Conviértelo en adorno de Navidad|Converteix-lo en adorn de Nadal|Bihurtu Gabonetako apaingarri
Figura dun retablo barroco|Figura de un retablo barroco|Figura d'un retaule barroc|Erretaula barroko bateko irudia
Personaxe de debuxos dos anos 30|Personaje de dibujos de los años 30|Personatge de dibuixos dels anys 30|30eko hamarkadako marrazki bizidunetako pertsonaia
O cromo máis buscado do álbum|El cromo más buscado del álbum|El cromo més buscat de l'àlbum|Albumeko kromorik bilatuena
Alguén que volve dunha festa medieval|Alguien que vuelve de una fiesta medieval|Algú que torna d'una festa medieval|Erdi Aroko festa batetik datorren norbait
Convérteo en postre|Conviértelo en postre|Converteix-lo en postres|Bihurtu postre
`),
relevo:bank(`
Ponlle algo na cabeza|Ponle algo en la cabeza|Posa-li alguna cosa al cap|Jarri zerbait buruan
Engade un animal|Añade un animal|Afegeix-hi un animal|Gehitu animalia bat
Cambia o fondo: onde está?|Cambia el fondo: ¿dónde está?|Canvia el fons: on és?|Aldatu atzealdea: non dago?
Que lle está a caer enriba?|¿Qué le está cayendo encima?|Què li està caient a sobre?|Zer ari zaio gainera erortzen?
Dálle un complemento elegante|Dale un complemento elegante|Dona-li un complement elegant|Eman osagarri dotore bat
Que está a pensar? Debúxao|¿Qué está pensando? Dibújalo|Què pensa? Dibuixa-ho|Zertan ari da pentsatzen? Marraztu
Que lle saia algo da boca|Que le salga algo de la boca|Que li surti alguna cosa de la boca|Zerbait atera dadila ahotik
Mete a alguén máis na foto|Mete a alguien más en la foto|Fica algú més a la foto|Sartu beste norbait argazkian
Arranxa o que fixeron antes ca ti|Arregla lo que han hecho antes que tú|Arregla el que han fet abans que tu|Konpondu zure aurrekoek egindakoa
Vístea para unha voda|Vístela para una boda|Vesteix-la per a un casament|Jantzi ezkontza baterako
Pasa algo raro detrás. Debúxao|Pasa algo raro detrás. Dibújalo|Passa una cosa estranya al darrere. Dibuixa-la|Zerbait bitxia gertatzen da atzean. Marraztu
Dálle un traballo novo|Dale un trabajo nuevo|Dona-li una feina nova|Eman lan berri bat
Está chovendo algo que non é auga|Está lloviendo algo que no es agua|Plou una cosa que no és aigua|Ura ez den zerbait ari du
Ponlle música á escena|Ponle música a la escena|Posa música a l'escena|Jarri musika eszenari
Dálle un inimigo|Dale un enemigo|Dona-li un enemic|Eman etsai bat
Ponlle un título a isto|Ponle un título a esto|Posa un títol a això|Jarri izenburu bat honi
Que hai no sitio máis baleiro? Éncheo|¿Qué hay en el sitio más vacío? Llénalo|Què hi ha al lloc més buit? Omple'l|Zer dago tokirik hutsenean? Bete ezazu
Está moi serio. Amáñao|Está muy serio. Arréglalo|Està molt seriós. Arregla-ho|Oso serio dago. Konpondu
`),
telepa:bank(`
Algo que levas á praia|Algo que llevas a la playa|Una cosa que portes a la platja|Hondartzara eramaten duzun zerbait
Unha froita|Una fruta|Una fruita|Fruta bat
Algo que hai en todas as cociñas|Algo que hay en todas las cocinas|Una cosa que hi ha a totes les cuines|Sukalde guztietan dagoen zerbait
Un animal que dá medo|Un animal que da miedo|Un animal que fa por|Beldurra ematen duen animalia bat
Unha cidade para perderse|Una ciudad para perderse|Una ciutat per perdre-s'hi|Galtzeko hiri bat
Algo que se perde sempre|Algo que se pierde siempre|Una cosa que es perd sempre|Beti galtzen den zerbait
Un instrumento de música|Un instrumento de música|Un instrument de música|Musika-tresna bat
O primeiro que fas ao erguerte|Lo primero que haces al levantarte|El primer que fas en llevar-te|Jaikitzean egiten duzun lehen gauza
Unha cor|Un color|Un color|Kolore bat
Algo que cheira ben|Algo que huele bien|Una cosa que fa bona olor|Usain ona duen zerbait
Un oficio perigoso|Un oficio peligroso|Un ofici perillós|Lanbide arriskutsu bat
Un personaxe de conto|Un personaje de cuento|Un personatge de conte|Ipuin bateko pertsonaia bat
Algo que se come coas mans|Algo que se come con las manos|Una cosa que es menja amb les mans|Eskuekin jaten den zerbait
Unha palabra que rima con amor|Una palabra que rima con amor|Una paraula que rima amb amor|"Maitasun" hitzarekin errimatzen duen hitz bat
Algo que levarías a unha illa deserta|Algo que llevarías a una isla desierta|Una cosa que t'enduries a una illa deserta|Uharte huts batera eramango zenukeen zerbait
Un sabor de xeado|Un sabor de helado|Un gust de gelat|Izozki-zapore bat
Algo que fai ruído pola noite|Algo que hace ruido por la noche|Una cosa que fa soroll a la nit|Gauez zarata egiten duen zerbait
O peor día da semana|El peor día de la semana|El pitjor dia de la setmana|Asteko egunik txarrena
Unha persoa desta sala|Una persona de esta sala|Una persona d'aquesta sala|Gela honetako pertsona bat
Unha palabra que defina esta mesa|Una palabra que defina esta mesa|Una paraula que defineixi aquesta taula|Mahai hau definitzen duen hitz bat
Algo que sempre falta nunha festa|Algo que siempre falta en una fiesta|Una cosa que sempre falta en una festa|Festa batean beti falta den zerbait
Un número do 1 ao 10|Un número del 1 al 10|Un número de l'1 al 10|1etik 10erako zenbaki bat
*O tema do que sempre acabamos falando|El tema del que siempre acabamos hablando|El tema del qual sempre acabem parlant|Beti hizpide izaten dugun gaia
*O que diría esta xente se chego tarde|Lo que diría esta gente si llego tarde|El que diria aquesta gent si faig tard|Jende honek esango lukeena berandu iritsiz gero
+Algo que nunca falta na mesa de Nadal|Algo que nunca falta en la mesa de Navidad|Una cosa que mai no falta a la taula de Nadal|Gabonetako mahaian inoiz falta ez den zerbait
`),
tieu:bank(`
Quen dos dous aguantaría máis sen móbil?|¿Quién de los dos aguantaría más sin móvil?|Qui dels dos aguantaria més sense mòbil?|Bietatik nork iraungo luke gehiago mugikorrik gabe?
Quen dos dous cociña mellor?|¿Quién de los dos cocina mejor?|Qui dels dos cuina millor?|Bietatik nork kozinatzen du hobeto?
Quen dos dous choraría antes nunha película?|¿Quién de los dos lloraría antes en una película?|Qui dels dos ploraria abans en una pel·lícula?|Bietatik nork egingo luke negar lehenago film batean?
Quen dos dous falaría máis nun ascensor?|¿Quién de los dos hablaría más en un ascensor?|Qui dels dos parlaria més en un ascensor?|Bietatik nork hitz egingo luke gehiago igogailu batean?
Quen dos dous sobreviviría a unha noite no monte?|¿Quién de los dos sobreviviría a una noche en el monte?|Qui dels dos sobreviuria a una nit a la muntanya?|Bietatik nork biziraungo luke gau batez mendian?
Quen dos dous pediría a segunda sobremesa?|¿Quién de los dos pediría el segundo postre?|Qui dels dos demanaria les segones postres?|Bietatik nork eskatuko luke bigarren postrea?
Quen dos dous baila con máis perigo?|¿Quién de los dos baila con más peligro?|Qui dels dos balla amb més perill?|Bietatik nork dantzatzen du arriskutsuago?
Quen dos dous aforraría se lle tocase a lotería?|¿Quién de los dos ahorraría si le tocase la lotería?|Qui dels dos estalviaria si li toqués la loteria?|Bietatik nork aurreztuko luke loteria egokituz gero?
Quen dos dous chegaría antes a unha cita?|¿Quién de los dos llegaría antes a una cita?|Qui dels dos arribaria abans a una cita?|Bietatik nor iritsiko litzateke lehenago hitzordu batera?
Quen dos dous sería mellor detective?|¿Quién de los dos sería mejor detective?|Qui dels dos seria millor detectiu?|Bietatik nor litzateke detektibe hobea?
Quen dos dous se perdería antes?|¿Quién de los dos se perdería antes?|Qui dels dos es perdria abans?|Bietatik nor galduko litzateke lehenago?
Quen dos dous mandaría nunha illa deserta?|¿Quién de los dos mandaría en una isla desierta?|Qui dels dos manaria en una illa deserta?|Bietatik nork aginduko luke uharte huts batean?
Quen dos dous gaña unha discusión aínda sen ter razón?|¿Quién de los dos gana una discusión aun sin tener razón?|Qui dels dos guanya una discussió encara que no tingui raó?|Bietatik nork irabazten du eztabaida arrazoirik izan gabe ere?
Quen dos dous ten a casa máis ordenada?|¿Quién de los dos tiene la casa más ordenada?|Qui dels dos té la casa més endreçada?|Bietatik nork du etxea txukunen?
Quen dos dous se atrevería cun salto en paracaídas?|¿Quién de los dos se atrevería con un salto en paracaídas?|Qui dels dos s'atreviria amb un salt en paracaigudes?|Bietatik nor ausartuko litzateke jauzi egitera paraxutean?
*Quen dos dous pide perdón primeiro?|¿Quién de los dos pide perdón primero?|Qui dels dos demana perdó primer?|Bietatik nork eskatzen du barkamena lehenengo?
*Quen dos dous garda peor un segredo?|¿Quién de los dos guarda peor un secreto?|Qui dels dos guarda pitjor un secret?|Bietatik nork gordetzen du okerrago sekretu bat?
*Quen dos dous sabe máis cousas do outro?|¿Quién de los dos sabe más cosas del otro?|Qui dels dos sap més coses de l'altre?|Bietatik nork daki gauza gehiago besteaz?
*Quen dos dous marchou antes da última festa?|¿Quién de los dos se fue antes de la última fiesta?|Qui dels dos va marxar abans de l'última festa?|Bietatik nor joan zen lehenago azken festatik?
+Quen dos dous come máis turrón?|¿Quién de los dos come más turrón?|Qui dels dos menja més torrons?|Bietatik nork jaten du turroi gehiago?
`),
carrete:bank(`
A última foto dun prato de comida|La última foto de un plato de comida|L'última foto d'un plat de menjar|Janari-plater baten azken argazkia
Unha foto que non saberías explicar|Una foto que no sabrías explicar|Una foto que no sabries explicar|Azaltzen jakingo ez zenukeen argazki bat
A foto máis bonita que fixeches este ano|La foto más bonita que has hecho este año|La foto més bonica que has fet aquest any|Aurten egin duzun argazkirik politena
Unha foto borrosa que non quixeches borrar|Una foto borrosa que no quisiste borrar|Una foto borrosa que no vas voler esborrar|Ezabatu nahi izan ez zenuen argazki lauso bat
Un animal que coñeces|Un animal que conoces|Un animal que coneixes|Ezagutzen duzun animalia bat
Un sitio ao que volverías mañá|Un sitio al que volverías mañana|Un lloc on tornaries demà|Bihar bertan itzuliko zinatekeen toki bat
Algo que fotografaches para non esquecelo|Algo que fotografiaste para no olvidarlo|Una cosa que vas fotografiar per no oblidar-la|Ez ahazteko atera zenuen argazki bat
Un ceo|Un cielo|Un cel|Zeru bat
A captura de pantalla máis rara que tes (e que se poida ver)|La captura de pantalla más rara que tienes (y que se pueda ver)|La captura de pantalla més estranya que tens (i que es pugui veure)|Duzun pantaila-argazkirik arraroena (eta erakutsi daitekeena)
Unha foto na que non se vexa ningunha persoa, pero fale de ti|Una foto en la que no salga nadie, pero hable de ti|Una foto on no surti ningú, però que parli de tu|Inor agertzen ez den baina zutaz hitz egiten duen argazki bat
Algo vello que segue contigo|Algo viejo que sigue contigo|Una cosa vella que encara tens|Oraindik zurekin duzun zerbait zahar
A túa casa desde o recuncho que ninguén ve|Tu casa desde el rincón que nadie ve|Casa teva des del racó que ningú no veu|Zure etxea inork ikusten ez duen txokotik
*Unha foto con alguén desta sala|Una foto con alguien de esta sala|Una foto amb algú d'aquesta sala|Gela honetako norbaitekin duzun argazki bat
+A mesa máis chea destas festas|La mesa más llena de estas fiestas|La taula més plena d'aquestes festes|Jai hauetako mahairik beteena
`),
orde:bank(`
De máis a menos madrugadora|De más a menos madrugadora|De més a menys matinera|Goiztiarrenetik berandutarrenera
De máis a menos paciente|De más a menos paciente|De més a menys pacient|Pazientzia gehien duenetik gutxien duenera
De máis a menos despistada|De más a menos despistada|De més a menys despistada|Despistatuenetik gutxien despistatuenera
De máis a menos lambona|De más a menos golosa|De més a menys llaminera|Gozozaleenetik gutxien gozozalera
De quen falaría máis a quen falaría menos nunha entrevista|De quien hablaría más a quien hablaría menos en una entrevista|De qui parlaria més a qui parlaria menys en una entrevista|Elkarrizketa batean gehien hitz egingo lukeenetik gutxien egingo lukeenera
De máis a menos posibilidades de sobrevivir no monte|De más a menos posibilidades de sobrevivir en el monte|De més a menys possibilitats de sobreviure a la muntanya|Mendian bizirauteko aukera gehien duenetik gutxien duenera
De máis a menos fan do karaoke|De más a menos fan del karaoke|De més a menys fan del karaoke|Karaokezaleenetik gutxien zalea denera
De quen xantaría primeiro a quen xantaría de último|De quien comería primero a quien comería de último|De qui dinaria primer a qui dinaria l'últim|Lehenengo bazkalduko lukeenetik azkena bazkalduko lukeenera
De máis a menos perigo ao volante|De más a menos peligro al volante|De més a menys perill al volant|Bolantean arriskutsuenetik gutxien arriskutsuenera
De máis a menos capaz de gardar un segredo|De más a menos capaz de guardar un secreto|De més a menys capaç de guardar un secret|Sekretu bat ondoen gordetzen duenetik okerren gordetzen duenera
De quen chega primeiro a quen chega de último|De quien llega primero a quien llega de último|De qui arriba primer a qui arriba l'últim|Lehenengo iristen denetik azkena iristen denera
*De quen máis sabe da vida dos demais a quen menos|De quien más sabe de la vida de los demás a quien menos|De qui més sap de la vida dels altres a qui menys|Besteen bizitzaz gehien dakienetik gutxien dakienera
*De quen máis tarda en marchar das festas a quen menos|De quien más tarda en irse de las fiestas a quien menos|De qui més triga a marxar de les festes a qui menys|Festetatik joaten gehien berandutzen denetik gutxien berandutzen denera
*De quen máis se queixa a quen menos|De quien más se queja a quien menos|De qui més es queixa a qui menys|Gehien kexatzen denetik gutxien kexatzen denera
De máis a menos capaz de vender xeo no Polo Norte|De más a menos capaz de vender hielo en el Polo Norte|De més a menys capaç de vendre gel al Pol Nord|Ipar Poloan izotza saltzeko gai denetik gutxien gai denera
De quen durmiría nunha pedra a quen non dorme nin nun hotel|De quien dormiría en una piedra a quien no duerme ni en un hotel|De qui dormiria damunt d'una pedra a qui no dorm ni en un hotel|Harri baten gainean lo egingo lukeenetik hotel batean ere lorik egiten ez duenera
De máis a menos dramática cun catarro|De más a menos dramática con un catarro|De més a menys dramàtica amb un refredat|Katarroarekin dramatikoenetik gutxien dramatikoenera
De quen gasta antes o soldo a quen o garda ata o día do xuízo|De quien gasta antes el sueldo a quien lo guarda hasta el día del juicio|De qui gasta abans el sou a qui el guarda fins al dia del judici|Soldata lehenen gastatzen duenetik azken eguneraino gordetzen duenera
De quen mellor mentiría á policía a quen confesaría sen que lle preguntasen|De quien mejor mentiría a la policía a quien confesaría sin que le preguntaran|De qui mentiria millor a la policia a qui confessaria sense que li ho preguntessin|Poliziari ondoen gezurra esango liokeenetik galdetu gabe aitortuko lukeenera
De máis a menos probable que acabe na televisión|De más a menos probable que acabe en la televisión|De més a menys probable que acabi a la televisió|Telebistan amaitzeko aukera gehien duenetik gutxien duenera
De quen mellor cociña a quen queima a auga|De quien mejor cocina a quien quema el agua|De qui cuina millor a qui crema l'aigua|Ondoen kozinatzen duenetik ura erretzen duenera
De máis a menos perigosa nun xogo de mesa|De más a menos peligrosa en un juego de mesa|De més a menys perillosa en un joc de taula|Mahai-joko batean arriskutsuenetik gutxien arriskutsuenera
*De quen máis fotos ten do grupo a quen non ten ningunha|De quien más fotos tiene del grupo a quien no tiene ninguna|De qui té més fotos del grup a qui no en té cap|Taldearen argazki gehien duenetik bat ere ez duenera
*De quen organizaría a próxima quedada a quen só preguntaría a hora|De quien organizaría la próxima quedada a quien solo preguntaría la hora|De qui organitzaria la pròxima trobada a qui només preguntaria l'hora|Hurrengo elkartzea antolatuko lukeenetik ordua bakarrik galdetuko lukeenera
`),
infil:bank(`
Queixo / Manteiga|Queso / Mantequilla|Formatge / Mantega|Gazta / Gurina
Praia / Piscina|Playa / Piscina|Platja / Piscina|Hondartza / Igerilekua
Gaita / Acordeón|Gaita / Acordeón|Gaita / Acordió|Gaita / Akordeoia
Voda / Verbena|Boda / Verbena|Casament / Revetlla|Ezkontza / Berbena
Dentista / Perruquería|Dentista / Peluquería|Dentista / Perruqueria|Dentista / Ile-apaindegia
Lúa / Sol|Luna / Sol|Lluna / Sol|Ilargia / Eguzkia
Avión / Tren|Avión / Tren|Avió / Tren|Hegazkina / Trena
Gato / Coello|Gato / Conejo|Gat / Conill|Katua / Untxia
Museo / Biblioteca|Museo / Biblioteca|Museu / Biblioteca|Museoa / Liburutegia
Croqueta / Empanada|Croqueta / Empanada|Croqueta / Empanada|Kroketa / Enpanada
Vampiro / Pantasma|Vampiro / Fantasma|Vampir / Fantasma|Banpiroa / Mamua
Paraugas / Gabardina|Paraguas / Gabardina|Paraigua / Gavardina|Aterkia / Gabardina
Ascensor / Escaleira|Ascensor / Escalera|Ascensor / Escala|Igogailua / Eskailera
Faro / Semáforo|Faro / Semáforo|Far / Semàfor|Itsasargia / Semaforoa
Sesta / Vacacións|Siesta / Vacaciones|Migdiada / Vacances|Siesta / Oporrak
Ópera / Cine|Ópera / Cine|Òpera / Cinema|Opera / Zinema
Avoa / Mestra|Abuela / Maestra|Àvia / Mestra|Amona / Irakaslea
Xeado / Batido|Helado / Batido|Gelat / Batut|Izozkia / Irabiatua
Mercado / Supermercado|Mercado / Supermercado|Mercat / Supermercat|Azoka / Supermerkatua
Pirata / Mariñeiro|Pirata / Marinero|Pirata / Mariner|Pirata / Marinela
Neve / Choiva|Nieve / Lluvia|Neu / Pluja|Elurra / Euria
Sofá / Cama|Sofá / Cama|Sofà / Llit|Sofa / Ohea
+Reis Magos / Papá Noel|Reyes Magos / Papá Noel|Reis Mags / Pare Noel|Errege Magoak / Olentzero
Polbo / Lura|Pulpo / Calamar|Pop / Calamar|Olagarroa / Txibia
Castelo / Pazo|Castillo / Palacio|Castell / Palau|Gaztelua / Jauregia
Bicicleta / Patinete|Bicicleta / Patinete|Bicicleta / Patinet|Bizikleta / Patinetea
Lobo / Raposo|Lobo / Zorro|Llop / Guineu|Otsoa / Azeria
Hospital / Farmacia|Hospital / Farmacia|Hospital / Farmàcia|Ospitalea / Farmazia
Globo / Papaventos|Globo / Cometa|Globus / Estel|Puxika / Kometa
Coro / Orquestra|Coro / Orquesta|Cor / Orquestra|Abesbatza / Orkestra
Espello / Fiestra|Espejo / Ventana|Mirall / Finestra|Ispilua / Leihoa
Tarta / Biscoito|Tarta / Bizcocho|Pastís / Pa de pessic|Tarta / Bizkotxoa
Fogueira / Fogos artificiais|Hoguera / Fuegos artificiales|Foguera / Focs artificials|Sua / Su artifizialak
Camping / Hotel|Camping / Hotel|Càmping / Hotel|Kanpina / Hotela
Bolboreta / Abella|Mariposa / Abeja|Papallona / Abella|Tximeleta / Erlea
Exame / Entrevista de traballo|Examen / Entrevista de trabajo|Examen / Entrevista de feina|Azterketa / Lan-elkarrizketa
Mago / Bruxa|Mago / Bruja|Mag / Bruixa|Magoa / Sorgina
Despertador / Teléfono|Despertador / Teléfono|Despertador / Telèfon|Iratzargailua / Telefonoa
Río / Lago|Río / Lago|Riu / Llac|Ibaia / Aintzira
Zapatillas / Tacóns|Zapatillas / Tacones|Sabatilles / Talons|Zapatilak / Takoiak
Biquiño / Aperta|Beso / Abrazo|Petó / Abraçada|Musua / Besarkada
Cemiterio / Igrexa|Cementerio / Iglesia|Cementiri / Església|Hilerria / Eliza
Astronauta / Mergullador|Astronauta / Buzo|Astronauta / Bus|Astronauta / Urpekaria
`),
reto:bank(`
Aguanta 20 segundos sen rir mentres todo o mundo te mira|Aguanta 20 segundos sin reír mientras todo el mundo te mira|Aguanta 20 segons sense riure mentre tothom et mira|Eutsi 20 segundo barrerik egin gabe denek begiratzen dizuten bitartean
Di o abecedario do revés ata chegar ao P|Di el abecedario del revés hasta llegar a la P|Digues l'abecedari del revés fins a la P|Esan alfabetoa atzekoz aurrera P letraraino
Imita a alguén desta sala ata que adiviñen quen é|Imita a alguien de esta sala hasta que adivinen quién es|Imita algú d'aquesta sala fins que endevinin qui és|Imitatu gela honetako norbait nor den asmatu arte
Vende o obxecto que teñas máis cerca coma se fose de luxo|Vende el objeto que tengas más cerca como si fuera de lujo|Ven l'objecte que tinguis més a prop com si fos de luxe|Saldu hurbilen duzun objektua luxuzkoa balitz bezala
Canta algo que todos coñezan sen usar ningunha palabra|Canta algo que todos conozcan sin usar ninguna palabra|Canta una cosa que tothom conegui sense fer servir cap paraula|Abestu denek ezagutzen duten zerbait hitzik erabili gabe
Di sete froitas en dez segundos|Di siete frutas en diez segundos|Digues set fruites en deu segons|Esan zazpi fruta hamar segundotan
Mantén o equilibrio nun pé cos ollos pechados 20 segundos|Mantén el equilibrio en un pie con los ojos cerrados 20 segundos|Mantén l'equilibri en un peu amb els ulls tancats 20 segons|Eutsi oreka oin baten gainean begiak itxita 20 segundoz
Conta un chiste e que ría polo menos unha persoa|Cuenta un chiste y que se ría al menos una persona|Explica un acudit i que rigui almenys una persona|Kontatu txiste bat eta gutxienez batek egin dezala barre
Fai de presentadora do tempo e anuncia o tempo desta sala|Haz de presentadora del tiempo y anuncia el tiempo de esta sala|Fes de presentadora del temps i anuncia el temps d'aquesta sala|Egin eguraldiaren aurkezlearena eta iragarri gela honetako eguraldia
Explica o teu traballo só con xestos|Explica tu trabajo solo con gestos|Explica la teva feina només amb gestos|Azaldu zure lana keinuekin bakarrik
Di algo bonito de cada persoa da sala en menos de 30 segundos|Di algo bonito de cada persona de la sala en menos de 30 segundos|Digues alguna cosa bonica de cada persona de la sala en menys de 30 segons|Esan zerbait polita gelako pertsona bakoitzari buruz 30 segundo baino gutxiagoan
Camiña pola sala coma un modelo e remata cunha pose|Camina por la sala como en una pasarela y acaba con una pose|Camina per la sala com en una passarel·la i acaba amb una postura|Ibili gelan pasarela batean bezala eta amaitu pose batekin
Repite tres veces, rápido e ben: tres tristes tigres|Repite tres veces, rápido y bien: tres tristes tigres|Repeteix tres vegades, ràpid i bé: setze jutges d'un jutjat|Esan hiru aldiz, azkar eta ondo: akerrak adarrak okerrak ditu
Convence a alguén da sala para que che cambie o sitio|Convence a alguien de la sala para que te cambie el sitio|Convenç algú de la sala perquè et canviï el lloc|Konbentzitu gelako norbait lekuz aldatzeko zurekin
Debuxa unha vaca no aire e que alguén adiviñe o que é|Dibuja una vaca en el aire y que alguien adivine lo que es|Dibuixa una vaca a l'aire i que algú endevini què és|Marraztu behi bat airean eta norbaitek asma dezala zer den
Fala 20 segundos seguidos sobre as culleres sen parar|Habla 20 segundos seguidos sobre las cucharas sin parar|Parla 20 segons seguits sobre les culleres sense parar|Hitz egin 20 segundoz koilarei buruz gelditu gabe
Fai rir á persoa máis seria da sala|Haz reír a la persona más seria de la sala|Fes riure la persona més seriosa de la sala|Egin barre eragin gelako pertsonarik serioenari
*Conta algo que ninguén aquí saiba de ti|Cuenta algo que nadie aquí sepa de ti|Explica una cosa que ningú d'aquí sàpiga de tu|Kontatu hemen inork zutaz ez dakien zerbait
*Chama agora a alguén que non estea aquí e consegue que diga "pataca"|Llama ahora a alguien que no esté aquí y consigue que diga "patata"|Truca ara a algú que no sigui aquí i aconsegueix que digui "patata"|Deitu orain hemen ez dagoen norbaiti eta lortu "patata" esatea
+Fai un brinde de Nadal que emocione ou que dea vergoña|Haz un brindis de Navidad que emocione o que dé vergüenza|Fes un brindis de Nadal que emocioni o que faci vergonya|Egin hunkitzeko edo lotsa emateko moduko Gabonetako topa bat
Fala como se estiveses debaixo da auga ata que alguén ría|Habla como si estuvieras debajo del agua hasta que alguien se ría|Parla com si fossis sota l'aigua fins que algú rigui|Hitz egin urpean bazeunde bezala norbaitek barre egin arte
Conta de vinte a cero sen equivocarte e sen parar|Cuenta de veinte a cero sin equivocarte y sin parar|Compta de vint a zero sense equivocar-te i sense parar|Zenbatu hogeitik zerora okertu gabe eta gelditu gabe
Retransmite o que está facendo outra persoa coma se fose un partido|Retransmite lo que está haciendo otra persona como si fuera un partido|Retransmet el que fa una altra persona com si fos un partit|Kontatu beste pertsona bat egiten ari dena partida bat balitz bezala
Inventa un anuncio cantado para a auga da billa|Inventa un anuncio cantado para el agua del grifo|Inventa un anunci cantat per a l'aigua de l'aixeta|Asmatu iturriko urarentzako iragarki abestu bat
Pon a mesma cara durante 20 segundos sen pestanexar demasiado|Pon la misma cara durante 20 segundos sin pestañear demasiado|Posa la mateixa cara durant 20 segons sense parpellejar gaire|Jarri aurpegi bera 20 segundoz kliskatu gehiegirik egin gabe
Di cinco cousas que poida levar no peto a persoa da túa dereita|Di cinco cosas que pueda llevar en el bolsillo la persona de tu derecha|Digues cinc coses que pugui portar a la butxaca la persona de la teva dreta|Esan zure eskuinekoak poltsikoan izan ditzakeen bost gauza
Dá un discurso de agradecemento por un premio que non mereces|Da un discurso de agradecimiento por un premio que no mereces|Fes un discurs d'agraïment per un premi que no mereixes|Egin merezi ez duzun sari baten eskerrak emateko hitzaldia
Fai unha escultura con tres cousas que teñas a man e ponlle título|Haz una escultura con tres cosas que tengas a mano y ponle título|Fes una escultura amb tres coses que tinguis a mà i posa-li títol|Egin eskultura bat eskura dituzun hiru gauzarekin eta jarri izenburua
Di o nome de todas as persoas da sala do revés|Di el nombre de todas las personas de la sala del revés|Digues el nom de totes les persones de la sala del revés|Esan gelako pertsona guztien izenak atzekoz aurrera
Fala vinte segundos sen usar a palabra "que"|Habla veinte segundos sin usar la palabra "que"|Parla vint segons sense fer servir la paraula "que"|Hitz egin hogei segundoz "eta" hitza erabili gabe
Explica unha película coñecida en tres palabras e que a adiviñen|Explica una película conocida en tres palabras y que la adivinen|Explica una pel·lícula coneguda en tres paraules i que l'endevinin|Azaldu film ezagun bat hiru hitzetan eta asma dezatela
Finxe que recibes a peor noticia do mundo, pero sorrindo|Finge que recibes la peor noticia del mundo, pero sonriendo|Fes veure que reps la pitjor notícia del món, però somrient|Itxuratu munduko albisterik txarrena jasotzen duzula, baina irribarrez
*Imita como contesta ao teléfono alguén desta sala|Imita cómo contesta al teléfono alguien de esta sala|Imita com respon al telèfon algú d'aquesta sala|Imitatu gela honetako norbaitek telefonoa nola hartzen duen
*Conta a historia de como coñeciches a alguén desta sala, en quince segundos|Cuenta la historia de cómo conociste a alguien de esta sala, en quince segundos|Explica com vas conèixer algú d'aquesta sala, en quinze segons|Kontatu nola ezagutu zenuen gela honetako norbait, hamabost segundotan
`),
telef:bank(`
Alguén da sala nunha situación comprometida|Alguien de la sala en una situación comprometida|Algú de la sala en una situació compromesa|Gelako norbait egoera deseroso batean
Un animal facendo algo de persoas|Un animal haciendo algo de personas|Un animal fent una cosa de persones|Animalia bat pertsonen gauza bat egiten
Un titular de periódico imposible|Un titular de periódico imposible|Un titular de diari impossible|Egunkariko titular ezinezko bat
Unha profesión nun sitio equivocado|Una profesión en un sitio equivocado|Un ofici en un lloc equivocat|Lanbide bat leku okerrean
Algo que lle pasou a alguén de aquí|Algo que le pasó a alguien de aquí|Una cosa que li va passar a algú d'aquí|Hemengo norbaiti gertatu zitzaion zerbait
Un superheroe cun poder inútil|Un superhéroe con un poder inútil|Un superheroi amb un poder inútil|Ahalmen alferrikako bat duen superheroia
Un soño raro|Un sueño raro|Un somni estrany|Amets arraro bat
Unha comida que se rebela|Una comida que se rebela|Un menjar que es rebel·la|Matxinatzen den janari bat
Unha noticia que ninguén crería|Una noticia que nadie creería|Una notícia que ningú no creuria|Inork sinetsiko ez lukeen albiste bat
Alguén famoso facendo a compra|Alguien famoso haciendo la compra|Algú famós fent la compra|Norbait ospetsua erosketak egiten
Un accidente ridículo na cociña|Un accidente ridículo en la cocina|Un accident ridícul a la cuina|Istripu barregarri bat sukaldean
Unha discusión entre dous obxectos da casa|Una discusión entre dos objetos de la casa|Una discussió entre dos objectes de casa|Etxeko bi objekturen arteko eztabaida
O peor regalo de aniversario posible|El peor regalo de cumpleaños posible|El pitjor regal d'aniversari possible|Urtebetetze-oparirik txarrena
Unha voda que sae mal|Una boda que sale mal|Un casament que surt malament|Gaizki ateratzen den ezkontza bat
Un deporte olímpico inventado|Un deporte olímpico inventado|Un esport olímpic inventat|Asmatutako kirol olinpiko bat
Uns extraterrestres de visita na túa rúa|Unos extraterrestres de visita en tu calle|Uns extraterrestres de visita al teu carrer|Estralurtarrak zure kalean bisitan
Unha avoa en apuros|Una abuela en apuros|Una àvia en un mal pas|Amona bat estu eta larri
Unha escena de película, pero con vacas|Una escena de película, pero con vacas|Una escena de pel·lícula, però amb vaques|Film bateko eszena bat, baina behiekin
`),
tres:bank(`
A túa infancia|Tu infancia|La teva infantesa|Zure haurtzaroa
Viaxes|Viajes|Viatges|Bidaiak
Traballos que tiveches|Trabajos que has tenido|Feines que has tingut|Izan dituzun lanak
Vergoñas|Vergüenzas|Vergonyes|Lotsak
Comida|Comida|Menjar|Janaria
A túa familia|Tu familia|La teva família|Zure familia
Cousas que sabes facer|Cosas que sabes hacer|Coses que saps fer|Egiten dakizkizun gauzak
Medos e manías|Miedos y manías|Pors i manies|Beldurrak eta maniak
Xente famosa que viches|Gente famosa que has visto|Gent famosa que has vist|Ikusi duzun jende ospetsua
A túa casa|Tu casa|Casa teva|Zure etxea
O que che dea a gana|Lo que te dé la gana|El que et vingui de gust|Nahi duzuna
O instituto|El instituto|L'institut|Institutua
Animais que pasaron pola túa vida|Animales que han pasado por tu vida|Animals que han passat per la teva vida|Zure bizitzatik igaro diren animaliak
Noites que se complicaron|Noches que se complicaron|Nits que es van complicar|Korapilatu ziren gauak
Accidentes e cicatrices|Accidentes y cicatrices|Accidents i cicatrius|Istripuak eta orbainak
Cousas que rompiches|Cosas que has roto|Coses que has trencat|Hautsi dituzun gauzak
Música e concertos|Música y conciertos|Música i concerts|Musika eta kontzertuak
Coincidencias incribles|Coincidencias increíbles|Coincidències increïbles|Kasualitate sinestezinak
O que fixeches este ano|Lo que has hecho este año|El que has fet aquest any|Aurten egin duzuna
`),
son:bank(`
Unha cafeteira a piques de estoupar|Una cafetera a punto de estallar|Una cafetera a punt d'esclatar|Lehertzear dagoen kafe-ontzia
Unha vaca namorada|Una vaca enamorada|Una vaca enamorada|Behi maitemindu bat
A sintonía dun telexornal|La sintonía de un telediario|La sintonia d'un telenotícies|Albistegi baten sintonia
Unha moto vella que non arrinca|Una moto vieja que no arranca|Una moto vella que no arrenca|Abiatzen ez den moto zahar bat
O aviso de megafonía dun supermercado|El aviso de megafonía de un supermercado|L'avís de megafonia d'un supermercat|Supermerkatu bateko megafonia-abisua
Un bebé que acaba de ver a sopa|Un bebé que acaba de ver la sopa|Un nadó que acaba de veure la sopa|Zopa ikusi berri duen haurtxo bat
Unha porta de castelo|Una puerta de castillo|Una porta de castell|Gaztelu bateko atea
Un mosquito ás tres da mañá|Un mosquito a las tres de la mañana|Un mosquit a les tres de la matinada|Eltxo bat goizeko hiruretan
Alguén que cae moi amodo por unhas escaleiras|Alguien que se cae muy despacio por unas escaleras|Algú que cau molt a poc a poc per unes escales|Eskaileretan oso poliki erortzen den norbait
O malvado dunha telenovela rindo|El malvado de una telenovela riéndose|El dolent d'una telenovel·la rient|Telenobela bateko gaiztoa barrez
Un gaiteiro sen gaita|Un gaitero sin gaita|Un gaiter sense gaita|Gaitarik gabeko gaita-jole bat
O silbato dun árbitro ofendido|El silbato de un árbitro ofendido|El xiulet d'un àrbitre ofès|Epaile mindu baten txilibitua
Unha tormenta que se achega|Una tormenta que se acerca|Una tempesta que s'acosta|Hurbiltzen ari den ekaitza
Unha galiña que atopou un billete|Una gallina que ha encontrado un billete|Una gallina que ha trobat un bitllet|Billete bat aurkitu duen oiloa
A palabra "tranquilidade" dita con moito medo|La palabra "tranquilidad" dicha con mucho miedo|La paraula "tranquil·litat" dita amb molta por|"Lasai" hitza beldur handiz esanda
O final dunha ópera, en catro segundos|El final de una ópera, en cuatro segundos|El final d'una òpera, en quatre segons|Opera baten amaiera, lau segundotan
Un robot que se namora|Un robot que se enamora|Un robot que s'enamora|Maitemintzen den robot bat
+Un reno con catarro|Un reno con catarro|Un ren amb refredat|Katarroa duen elur-oreina
Un gato que cae nunha bañeira|Un gato que se cae en una bañera|Un gat que cau en una banyera|Bainuontzi batera erortzen den katu bat
O móbil da veciña ás sete da mañá|El móvil de la vecina a las siete de la mañana|El mòbil de la veïna a les set del matí|Auzokoaren mugikorra goizeko zazpietan
Unha máquina do café pedindo auxilio|Una máquina de café pidiendo auxilio|Una màquina de cafè demanant auxili|Laguntza eskatzen duen kafe-makina
O tren que perdiches por un segundo|El tren que perdiste por un segundo|El tren que vas perdre per un segon|Segundo batengatik galdu zenuen trena
Un pallaso triste|Un payaso triste|Un pallasso trist|Pailazo triste bat
Alguén que abre unha bolsa de patacas nun concerto|Alguien que abre una bolsa de patatas en un concierto|Algú que obre una bossa de patates en un concert|Kontzertu batean patata-poltsa bat irekitzen duen norbait
Unha serra que ten sono|Una sierra que tiene sueño|Una serra que té son|Logura duen zerra bat
Unha gaivota que che roubou o bocadillo|Una gaviota que te ha robado el bocadillo|Una gavina que t'ha robat l'entrepà|Ogitartekoa lapurtu dizun kaio bat
O videoxogo máis barato do mundo|El videojuego más barato del mundo|El videojoc més barat del món|Munduko bideojokorik merkeena
Un tenor cun pé atrapado na porta|Un tenor con un pie pillado en la puerta|Un tenor amb un peu enxampat a la porta|Oina atean harrapatuta duen tenor bat
Unha lavadora no centrifugado|Una lavadora en el centrifugado|Una rentadora centrifugant|Garbigailu bat zentrifugatzen
Un monstro que ten cóxegas|Un monstruo que tiene cosquillas|Un monstre que té pessigolles|Kilimak dituen munstro bat
`),
punto:bank(`
Cutre / Elegante|Cutre / Elegante|Cutre / Elegant|Kaskarra / Dotorea
Aburrido / Emocionante|Aburrido / Emocionante|Avorrit / Emocionant|Aspergarria / Zirraragarria
Cheira mal / Cheira ben|Huele mal / Huele bien|Fa mala olor / Fa bona olor|Usain txarra / Usain ona
Seguro / Perigoso|Seguro / Peligroso|Segur / Perillós|Segurua / Arriskutsua
Barato / Caro|Barato / Caro|Barat / Car|Merkea / Garestia
Fácil / Imposible|Fácil / Imposible|Fàcil / Impossible|Erraza / Ezinezkoa
Dá pena / Dá envexa|Da pena / Da envidia|Fa pena / Fa enveja|Pena ematen du / Inbidia ematen du
Inútil / Imprescindible|Inútil / Imprescindible|Inútil / Imprescindible|Alferrikakoa / Ezinbestekoa
Discreto / Escandaloso|Discreto / Escandaloso|Discret / Escandalós|Diskretua / Eskandalagarria
Antigo / Moderno|Antiguo / Moderno|Antic / Modern|Zaharra / Modernoa
Para un martes / Para unha voda|Para un martes / Para una boda|Per a un dimarts / Per a un casament|Astearte baterako / Ezkontza baterako
Mala idea / Boa idea|Mala idea / Buena idea|Mala idea / Bona idea|Ideia txarra / Ideia ona
Silencioso / Ruidoso|Silencioso / Ruidoso|Silenciós / Sorollós|Isila / Zaratatsua
Perdoable / Imperdoable|Perdonable / Imperdonable|Perdonable / Imperdonable|Barkagarria / Barkaezina
Lento / Rápido|Lento / Rápido|Lent / Ràpid|Motela / Azkarra
Romántico / Nada romántico|Romántico / Nada romántico|Romàntic / Gens romàntic|Erromantikoa / Batere erromantikoa ez
Normal / Raro raro|Normal / Raro raro|Normal / Estrany estrany|Normala / Oso arraroa
Sobrevalorado / Infravalorado|Sobrevalorado / Infravalorado|Sobrevalorat / Infravalorat|Gainbaloratua / Gutxietsia
Pecado pequeno / Pecado mortal|Pecado pequeño / Pecado mortal|Pecat petit / Pecat mortal|Bekatu txikia / Bekatu mortala
Cóntallo a todos / Lévao á tumba|Cuéntaselo a todos / Llévatelo a la tumba|Explica-ho a tothom / Emporta-t'ho a la tomba|Kontatu denei / Eraman hilobira
Dura pouco / Dura para sempre|Dura poco / Dura para siempre|Dura poc / Dura per sempre|Gutxi irauten du / Betiko irauten du
Dá risa / Dá medo|Da risa / Da miedo|Fa riure / Fa por|Barregarria / Beldurgarria
Comida triste / Comida de festa|Comida triste / Comida de fiesta|Menjar trist / Menjar de festa|Janari tristea / Jaiko janaria
Non o faría nunca / Fágoo cada semana|No lo haría nunca / Lo hago cada semana|No ho faria mai / Ho faig cada setmana|Ez nuke inoiz egingo / Astero egiten dut
*Moi noso / Nada noso|Muy nuestro / Nada nuestro|Molt nostre / Gens nostre|Oso gurea / Batere gurea ez
+Mal regalo / Bo regalo|Mal regalo / Buen regalo|Mal regal / Bon regal|Opari txarra / Opari ona
`),
partir:bank(`
Daríanche un millón de euros, pero…|Te darían un millón de euros, pero…|Et donarien un milió d'euros, però…|Milioi bat euro emango lizukete, baina…
Terías casa gratis para sempre, pero…|Tendrías casa gratis para siempre, pero…|Tindries casa gratis per sempre, però…|Etxea doan izango zenuke betiko, baina…
Podes voar, pero só…|Puedes volar, pero solo…|Pots volar, però només…|Hegan egin dezakezu, baina bakarrik…
Coñeces ao amor da túa vida, pero…|Conoces al amor de tu vida, pero…|Coneixes l'amor de la teva vida, però…|Zure bizitzako maitasuna ezagutzen duzu, baina…
Non volves traballar nunca, pero…|No vuelves a trabajar nunca, pero…|No tornes a treballar mai més, però…|Ez duzu berriro lanik egingo, baina…
Vives ata os 150 anos, pero…|Vives hasta los 150 años, pero…|Vius fins als 150 anys, però…|150 urte arte biziko zara, baina…
Comes todo o que queiras sen engordar, pero…|Comes todo lo que quieras sin engordar, pero…|Menges tot el que vulguis sense engreixar-te, però…|Nahi duzun guztia jaten duzu loditu gabe, baina…
Es a persoa máis famosa do país, pero…|Eres la persona más famosa del país, pero…|Ets la persona més famosa del país, però…|Herrialdeko pertsonarik ospetsuena zara, baina…
Podes falar cos animais, pero…|Puedes hablar con los animales, pero…|Pots parlar amb els animals, però…|Animaliekin hitz egin dezakezu, baina…
Invítante a unha viaxe á Lúa, pero…|Te invitan a un viaje a la Luna, pero…|Et conviden a un viatge a la Lluna, però…|Ilargira bidaia bat eskaintzen dizute, baina…
Toda a xente que coñeces fai o que lle digas, pero…|Toda la gente que conoces hace lo que le digas, pero…|Tota la gent que coneixes fa el que li dius, però…|Ezagutzen duzun jende guztiak zuk esandakoa egiten du, baina…
Volves ter vinte anos, pero…|Vuelves a tener veinte años, pero…|Tornes a tenir vint anys, però…|Berriro hogei urte dituzu, baina…
Sabes tocar calquera instrumento, pero…|Sabes tocar cualquier instrumento, pero…|Saps tocar qualsevol instrument, però…|Edozein instrumentu jotzen dakizu, baina…
Nunca máis tes que durmir, pero…|Nunca más tienes que dormir, pero…|No has de dormir mai més, però…|Ez duzu berriro lo egin beharrik, baina…
Regálanche un restaurante, pero…|Te regalan un restaurante, pero…|Et regalen un restaurant, però…|Jatetxe bat oparitzen dizute, baina…
Podes ver o futuro, pero só…|Puedes ver el futuro, pero solo…|Pots veure el futur, però només…|Etorkizuna ikus dezakezu, baina bakarrik…
Tes un mes máis de vacacións, pero…|Tienes un mes más de vacaciones, pero…|Tens un mes més de vacances, però…|Hilabete gehiago duzu oporretan, baina…
O teu can vivirá cen anos, pero…|Tu perro vivirá cien años, pero…|El teu gos viurà cent anys, però…|Zure txakurra ehun urte biziko da, baina…
Quedas co coche dos teus soños, pero…|Te quedas con el coche de tus sueños, pero…|Et quedes amb el cotxe dels teus somnis, però…|Zure ametsetako autoa duzu, baina…
Es invisible cando queiras, pero…|Eres invisible cuando quieras, pero…|Ets invisible quan vulguis, però…|Ikusezin izan zaitezke nahi duzunean, baina…
*Marchamos todos xuntos de viaxe, pero…|Nos vamos todos juntos de viaje, pero…|Marxem tots junts de viatge, però…|Denok elkarrekin bidaiatzen dugu, baina…
+Tócache o Gordo de Nadal, pero…|Te toca el Gordo de Navidad, pero…|Et toca la Grossa de Nadal, però…|Gabonetako Sari Nagusia tokatzen zaizu, baina…
`),
palabra:bank(`
O Camiño de Santiago|El Camino de Santiago|El Camí de Sant Jaume|Donejakue bidea
Unha voda|Una boda|Un casament|Ezkontza bat
A sesta|La siesta|La migdiada|Siesta
O primeiro bico|El primer beso|El primer petó|Lehen musua
Un luns pola mañá|Un lunes por la mañana|Un dilluns al matí|Astelehen goiza
A casa dos avós|La casa de los abuelos|La casa dels avis|Aitona-amonen etxea
Un karaoke|Un karaoke|Un karaoke|Karaoke bat
O grupo de WhatsApp da familia|El grupo de WhatsApp de la familia|El grup de WhatsApp de la família|Familiako WhatsApp taldea
Perder o avión|Perder el avión|Perdre l'avió|Hegazkina galtzea
A veciña|La vecina|La veïna|Auzokoa
Unha mudanza|Una mudanza|Una mudança|Etxe-aldaketa
O dentista|El dentista|El dentista|Dentista
Unha verbena de verán|Una verbena de verano|Una revetlla d'estiu|Udako berbena
A resaca|La resaca|La ressaca|Biharamuna
O carné de conducir|El carné de conducir|El carnet de conduir|Gidabaimena
Unha acampada con choiva|Una acampada con lluvia|Una acampada amb pluja|Kanpaldia euripean
O exame final|El examen final|L'examen final|Azken azterketa
A lotería|La lotería|La loteria|Loteria
Un tupper da nai|Un táper de la madre|Una carmanyola de la mare|Amaren tupperra
Unha película de medo|Una película de miedo|Una pel·lícula de por|Beldurrezko film bat
O recreo|El recreo|El pati|Jolasaldia
Unha ópera|Una ópera|Una òpera|Opera bat
O despertador|El despertador|El despertador|Iratzargailua
Unha entrevista de traballo|Una entrevista de trabajo|Una entrevista de feina|Lan-elkarrizketa
*A primeira vez que nos vimos|La primera vez que nos vimos|La primera vegada que ens vam veure|Elkar ikusi genuen lehen aldia
*A nosa peor cea|Nuestra peor cena|El nostre pitjor sopar|Gure afaririk txarrena
*A viaxe que nunca fixemos|El viaje que nunca hicimos|El viatge que no vam fer mai|Inoiz egin ez dugun bidaia
*O segredo que xa sabe todo o mundo|El secreto que ya sabe todo el mundo|El secret que ja sap tothom|Denek dakiten sekretua
+A cabalgata de Reis|La cabalgata de Reyes|La cavalcada de Reis|Erregeen kabalkada
+As uvas|Las uvas|El raïm de Cap d'Any|Mahatsak
`),
mision:bank(`
Que alguén diga «caldo»|Que alguien diga «caldo»|Que algú digui «brou»|Norbaitek «salda» esatea
Que alguén che traia algo de beber|Que alguien te traiga algo de beber|Que algú et porti alguna cosa per beure|Norbaitek zerbait edateko ekartzea
Que alguén che dea a razón tres veces|Que alguien te dé la razón tres veces|Que algú et doni la raó tres vegades|Norbaitek hiru aldiz arrazoia ematea
Que alguén cante unhas notas|Que alguien cante unas notas|Que algú canti unes notes|Norbaitek nota batzuk abestea
Que alguén mire debaixo da mesa ou do sofá|Que alguien mire debajo de la mesa o del sofá|Que algú miri sota la taula o el sofà|Norbaitek mahai edo sofa azpira begiratzea
Que alguén che ensine unha foto do móbil|Que alguien te enseñe una foto del móvil|Que algú t'ensenyi una foto del mòbil|Norbaitek mugikorreko argazki bat erakustea
Que alguén conte algo da súa infancia|Que alguien cuente algo de su infancia|Que algú expliqui alguna cosa de la seva infància|Norbaitek haurtzaroko zerbait kontatzea
Que alguén che pregunte se estás ben|Que alguien te pregunte si estás bien|Que algú et pregunti si estàs bé|Norbaitek ondo zauden galdetzea
Que alguén imite a outra persoa|Que alguien imite a otra persona|Que algú imiti una altra persona|Norbaitek beste bat imitatzea
Que alguén fale do tempo que fai|Que alguien hable del tiempo que hace|Que algú parli del temps que fa|Norbaitek eguraldiaz hitz egitea
Que alguén che choque a man|Que alguien te choque la mano|Que algú et xoqui la mà|Norbaitek zuri eskua jotzea
Que alguén diga unha palabra noutro idioma|Que alguien diga una palabra en otro idioma|Que algú digui una paraula en un altre idioma|Norbaitek beste hizkuntza batean hitz bat esatea
Que alguén cambie de sitio|Que alguien cambie de sitio|Que algú canviï de lloc|Norbait lekuz aldatzea
Que alguén mencione unha película vella|Que alguien mencione una película vieja|Que algú esmenti una pel·lícula vella|Norbaitek film zahar bat aipatzea
Que alguén che faga un eloxio|Que alguien te haga un cumplido|Que algú et faci un compliment|Norbaitek zuri lausengu bat egitea
Que alguén discuta sobre a tortilla|Que alguien discuta sobre la tortilla|Que algú discuteixi sobre la truita|Norbaitek tortillari buruz eztabaidatzea
Que alguén mire a hora porque ti o dis|Que alguien mire la hora porque tú lo dices|Que algú miri l'hora perquè tu ho dius|Norbaitek ordua begiratzea zuk esanda
Que alguén nomee un animal|Que alguien nombre un animal|Que algú anomeni un animal|Norbaitek animalia bat aipatzea
Que alguén se erga por algo que inventaches|Que alguien se levante por algo que te has inventado|Que algú s'aixequi per una cosa que t'has inventat|Norbait altxatzea zuk asmatutako zerbaitengatik
Que alguén che pida perdón|Que alguien te pida perdón|Que algú et demani perdó|Norbaitek zuri barkamena eskatzea
Que alguén faga un ruído de animal|Que alguien haga un ruido de animal|Que algú faci un soroll d'animal|Norbaitek animalia baten hotsa egitea
Que alguén explique unha receita|Que alguien explique una receta|Que algú expliqui una recepta|Norbaitek errezeta bat azaltzea
Que alguén repita algo que dixeches ti|Que alguien repita algo que has dicho tú|Que algú repeteixi una cosa que has dit tu|Norbaitek zuk esandako zerbait errepikatzea
Que alguén diga «non me acordo»|Que alguien diga «no me acuerdo»|Que algú digui «no me'n recordo»|Norbaitek «ez naiz gogoratzen» esatea
*Que alguén saque unha historia vella do grupo|Que alguien saque una historia vieja del grupo|Que algú tregui una història vella del grup|Norbaitek taldeko istorio zahar bat ateratzea
*Que alguén defenda a unha persoa que non está|Que alguien defienda a una persona que no está|Que algú defensi una persona que no hi és|Norbaitek hemen ez dagoen bat defendatzea
+Que alguén fale do que lle trouxeron os Reis ou Papá Noel|Que alguien hable de lo que le trajeron los Reyes o Papá Noel|Que algú parli del que li van portar els Reis o el Pare Noel|Norbaitek Erregeek edo Olentzerok ekarritakoaz hitz egitea
+Que alguén tararee unha panxoliña|Que alguien tararee un villancico|Que algú taral·legi una nadala|Norbaitek gabon-kanta bat ahopean abestea
`)};

/* Interface: [gl, es, ca, eu] */
const TX={
sub:['Un xogo para saber con quen estás sentado','Un juego para saber con quién te sientas','Un joc per saber amb qui seus','Norekin eserita zauden jakiteko jokoa'],
enter:['Entrar co móbil','Entrar con el móvil','Entrar amb el mòbil','Mugikorrarekin sartu'],
code:['Código da tele','Código de la tele','Codi de la tele','Telebistako kodea'],
go:['Entrar','Entrar','Entra','Sartu'],
isTv:['Esta pantalla é a tele','Esta pantalla es la tele','Aquesta pantalla és la tele','Pantaila hau telebista da'],
demo:['Probar eu só','Probar en solitario','Provar-ho en solitari','Bakarrik probatu'],
demoN:['Tele e móbil na mesma pantalla, con xogadores de mentira','Tele y móvil en la misma pantalla, con jugadores de mentira','Tele i mòbil a la mateixa pantalla, amb jugadors de mentida','Telebista eta mugikorra pantaila berean, gezurrezko jokalariekin'],
name:['Como te chaman?','¿Cómo te llaman?','Com et diuen?','Nola deitzen dizute?'],
face:['A túa cara','Tu cara','La teva cara','Zure aurpegia'],
dado:['Outra ao chou','Otra al azar','Una altra a l\'atzar','Beste bat ausaz'],bone:['Personaxe','Personaje','Personatge','Pertsonaia'],
pz_pelo:['Pelo','Pelo','Cabells','Ilea'],pz_ol:['Ollos','Ojos','Ulls','Begiak'],pz_na:['Nariz','Nariz','Nas','Sudurra'],pz_bo:['Boca','Boca','Boca','Ahoa'],pz_ca:['Cara','Cara','Cara','Aurpegia'],pz_ce:['Cellas','Cejas','Celles','Bekainak'],pz_ba:['Barba','Barba','Barba','Bizarra'],pz_le:['Lentes','Gafas','Ulleres','Betaurrekoak'],pz_ex:['Cabeza','Cabeza','Cap','Burua'],pz_or:['Pendentes','Pendientes','Arracades','Belarritakoak'],pz_de:['Detalles','Detalles','Detalls','Xehetasunak'],pz_ro:['Roupa','Ropa','Roba','Arropa'],pz_fp:['Fondo','Fondo','Fons','Atzealdea'],
selfie:['Facer selfi','Hacer selfi','Fer selfie','Selfia egin'],
drawme:['Debuxarme','Dibujarme','Dibuixar-me','Nire burua marraztu'],
join:['Sentarme á mesa','Sentarme a la mesa','Seure a taula','Mahaian eseri'],
scan:['Escanea co móbil','Escanea con el móvil','Escaneja amb el mòbil','Eskaneatu mugikorrarekin'],
orgo:['ou entra en','o entra en','o entra a','edo sartu hemen'],
waitP:['Agardando xente…','Esperando gente…','Esperant gent…','Jendearen zain…'],
need3:['Fan falta polo menos 3 persoas','Hacen falta al menos 3 personas','Calen almenys 3 persones','Gutxienez 3 lagun behar dira'],
vip:['Ti mandas: elixe a partida','Tú mandas: elige la partida','Tu manes: tria la partida','Zuk agintzen duzu: aukeratu partida'],
vipW:['{n} está a elixir a partida no móbil','{n} está eligiendo la partida en el móvil','{n} està triant la partida al mòbil','{n} partida aukeratzen ari da'],
time:['Canto tempo temos?','¿Cuánto tiempo tenemos?','Quant de temps tenim?','Zenbat denbora dugu?'],
grp:['O grupo','El grupo','El grup','Taldea'],
ice:['Aínda non nos coñecemos','Aún no nos conocemos','Encara no ens coneixem','Oraindik ez dugu elkar ezagutzen'],
pals:['Xa nos coñecemos','Ya nos conocemos','Ja ens coneixem','Badugu elkarren berri'],
incl:['Que entra?','¿Qué entra?','Què hi entra?','Zer sartzen da?'],
iPhoto:['Fotos','Fotos','Fotos','Argazkiak'],iPaint:['Pintar','Pintar','Pintar','Margotu'],iWrite:['Escribir','Escribir','Escriure','Idatzi'],
plan:['{b} fases, uns {m} min','{b} fases, unos {m} min','{b} fases, uns {m} min','{b} fase, {m} min inguru'],
turns:['Cada persoa será protagonista polo menos {k}','Cada persona será protagonista al menos {k}','Cada persona serà protagonista almenys {k}','Pertsona bakoitza gutxienez {k} izango da protagonista'],
times:['{n} veces','{n} veces','{n} vegades','{n} aldiz'],once:['1 vez','1 vez','1 vegada','behin'],
start:['Empezar','Empezar','Començar','Hasi'],
ownq:['Mentres, cola unha pregunta túa','Mientras, cuela una pregunta tuya','Mentrestant, cola-hi una pregunta teva','Bitartean, sartu zure galdera bat'],
ownp:['Quen de aquí…','Quién de aquí…','Qui d\'aquí…','Nork…'],
ownok:['Coada. Sairá na partida.','Colada. Saldrá en la partida.','Colada. Sortirà a la partida.','Sartuta. Partidan aterako da.'],
send:['Enviar','Enviar','Enviar','Bidali'],
look:['Mira a tele','Mira la tele','Mira la tele','Begiratu telebista'],
sent:['Enviado','Enviado','Enviat','Bidalita'],
joker:['Xúroo!','¡Lo juro!','Ho juro!','Zin dagit!'],
jokerH:['Dobras se acertas','Doblas si aciertas','Dobles si l\'encertes','Bikoitza asmatuz gero'],
spyT:['Espiar','Espiar','Espiar','Zelatatu'],
spyH:['Que votan os demais','Qué votan los demás','Què voten els altres','Zer bozkatzen duten'],
min0:['Nada','Nada','Gens','Batere ez'],
max10:['A tope','A tope','A tope','Goraino'],
mine2:['A túa','La tuya','La teva','Zurea'],
seeall:['Agora, todas xuntas','Ahora, todas juntas','Ara, totes juntes','Orain, denak batera'],
retake:['Repetir','Repetir','Repetir','Errepikatu'],
shoot:['Disparar','Disparar','Disparar','Atera'],
camoff:['Sen permiso de cámara. Usa este botón:','Sin permiso de cámara. Usa este botón:','Sense permís de càmera. Fes servir aquest botó:','Kamera-baimenik gabe. Erabili botoi hau:'],
opencam:['Abrir a cámara','Abrir la cámara','Obrir la càmera','Kamera ireki'],
nosala:['Non atopo esa partida. Revisa o código.','No encuentro esa partida. Revisa el código.','No trobo aquesta partida. Revisa el codi.','Ez dut partida hori aurkitzen. Begiratu kodea.'],
lost:['Reconectando…','Reconectando…','Reconnectant…','Berriro konektatzen…'],
malfoto:['Esa foto non se pode abrir. Proba con outra.','Esa foto no se puede abrir. Prueba con otra.','Aquesta foto no es pot obrir. Prova amb una altra.','Argazki hori ezin da ireki. Probatu beste batekin.'],
nonet:['Non hai conexión co servidor.','No hay conexión con el servidor.','No hi ha connexió amb el servidor.','Ez dago zerbitzariarekin konexiorik.'],
pause:['Pausa','Pausa','Pausa','Pausa'],resume:['Seguir','Seguir','Continuar','Jarraitu'],skip:['Saltar','Saltar','Saltar','Saltatu'],
endg:['Ir ao final','Ir al final','Anar al final','Amaierara joan'],
about:['Vai de {n}','Va de {n}','Va de {n}','{n} da protagonista'],
truth:['Vai de ti: di a verdade','Va de ti: di la verdad','Va de tu: digues la veritat','Zuri buruz da: esan egia'],
lie:['Inventa algo que coe','Inventa algo que cuele','Inventa alguna cosa que coli','Asmatu sinesgarria den zerbait'],
pickT:['Cal é a verdadeira?','¿Cuál es la verdadera?','Quina és la vertadera?','Zein da egiazkoa?'],
youpick:['Vai de ti: que escolles?','Va de ti: ¿qué eliges?','Va de tu: què tries?','Zuri buruz da: zer aukeratzen duzu?'],
guess:['Que contestará {n}?','¿Qué contestará {n}?','Què respondrà {n}?','Zer erantzungo du {n}?'],
yourself:['Vai de ti: puntúate','Va de ti: puntúate','Va de tu: puntua\'t','Zuri buruz da: jarri zure buruari nota'],
yes:['Si, eu tamén','Sí, yo también','Sí, jo també','Bai, nik ere bai'],no:['Non','No','No','Ez'],
howmany:['Cantos diredes que si?','¿Cuántos diréis que sí?','Quants direu que sí?','Zenbatek esango duzue baietz?'],
secret:['É anónimo: só sae o total','Es anónimo: solo sale el total','És anònim: només surt el total','Anonimoa da: guztira baino ez da agertzen'],
ordN:['Toca as caras por orde','Toca las caras por orden','Toca les cares per ordre','Ukitu aurpegiak ordenean'],
first:['Máis','Más','Més','Gehien'],lastt:['Menos','Menos','Menys','Gutxien'],
pista:['Unha pista curta, sen dicir a palabra','Una pista corta, sin decir la palabra','Una pista curta, sense dir la paraula','Pista labur bat, hitza esan gabe'],
tupal:['A túa palabra','Tu palabra','La teva paraula','Zure hitza'],
quepis:['Que ten que ver coa túa palabra?','¿Qué tiene que ver con tu palabra?','Què té a veure amb la teva paraula?','Zer zerikusi du zure hitzarekin?'],
perdido:['Quen ten outra palabra?','¿Quién tiene otra palabra?','Qui té una altra paraula?','Nork du beste hitz bat?'],
eraP:['{n} tiña «{a}». O resto, «{b}»','{n} tenía «{a}». El resto, «{b}»','{n} tenia «{a}». La resta, «{b}»','{n}: «{a}». Besteek: «{b}»'],
cazado:['Cazárono!','¡Le han pillado!','L\'han enxampat!','Harrapatu dute!'],escapou:['Escapou!','¡Se ha escapado!','S\'ha escapat!','Ihes egin du!'],
capaz:['Conseguirao {n}?','¿Lo conseguirá {n}?','Ho aconseguirà {n}?','Lortuko du {n}(e)k?'],
siC:['Si, seguro','Sí, seguro','Sí, segur','Bai, ziur'],noC:['Nin de broma','Ni de broma','Ni en broma','Ezta txantxetan ere'],
prep:['O teu reto','Tu reto','El teu repte','Zure erronka'],agora:['Agora, {n}!','¡Ahora, {n}!','Ara, {n}!','Orain, {n}!'],feito:['Feito','Hecho','Fet','Eginda'],
xulga:['Conseguiuno?','¿Lo ha conseguido?','Ho ha aconseguit?','Lortu du?'],siX:['Conseguiuno','Lo ha conseguido','Ho ha aconseguit','Lortu du'],noX:['Que non, que non','Que no, que no','Que no, que no','Ezetz, ezetz'],
telW:['Escribe unha frase para que outra persoa a debuxe','Escribe una frase para que otra persona la dibuje','Escriu una frase perquè una altra persona la dibuixi','Idatzi esaldi bat beste batek marrazteko'],
telD:['Debuxa isto, sen letras','Dibuja esto, sin letras','Dibuixa això, sense lletres','Marraztu hau, letrarik gabe'],telR:['Que ves aquí?','¿Qué ves aquí?','Què hi veus?','Zer ikusten duzu hemen?'],
telB:['Cal rematou mellor?','¿Cuál ha acabado mejor?','Quin ha acabat millor?','Zein amaitu da hobeto?'],telA:['Empezou {n}','Empezó {n}','Va començar {n}','{n} hasi zen'],
certa:['Certa','Cierta','Certa','Egia'],falsa:['Falsa','Falsa','Falsa','Gezurra'],cal:['Cal é a mentira?','¿Cuál es la mentira?','Quina és la mentida?','Zein da gezurra?'],
grava:['Toca e fai o son','Toca y haz el sonido','Toca i fes el so','Ukitu eta egin soinua'],gravando:['Gravando…','Grabando…','Gravant…','Grabatzen…'],oir:['Escoitar','Escuchar','Escoltar','Entzun'],
nomic:['Sen permiso de micrófono','Sin permiso de micrófono','Sense permís de micròfon','Mikrofonorako baimenik gabe'],mellorS:['Cal soou mellor?','¿Cuál ha sonado mejor?','Quin ha sonat millor?','Zeinek egin du hobeto?'],
iMus:['Música','Música','Música','Musika'],tMix:['Mestura','Mezcla','Barreja','Nahasia'],tA:['Revista','Revista','Revista','Aldizkaria'],tB:['Mesa','Mesa','Taula','Mahaia'],tC:['Concurso','Concurso','Concurs','Lehiaketa'],
iMis:['Misións','Misiones','Missions','Misioak'],
punW:['Que pista poñerías xusto nese punto?','¿Qué pista pondrías justo en ese punto?','Quina pista posaries just en aquest punt?','Zer pista jarriko zenuke puntu horretan bertan?'],
punN:['Escribe algo que estea xusto aí. Se é dalguén da mesa, mellor','Escribe algo que esté justo ahí. Si es de alguien de la mesa, mejor','Escriu alguna cosa que estigui just aquí. Si és d\'algú de la taula, millor','Idatzi puntu horretan dagoen zerbait. Mahaiko norbaitena bada, hobe'],
punD:['Onde o puxo {n}?','¿Dónde lo ha puesto {n}?','On ho ha posat {n}?','Non jarri du {n}(e)k?'],
parW:['Remata a frase para dividir a mesa pola metade','Acaba la frase para dividir la mesa por la mitad','Acaba la frase per dividir la taula per la meitat','Amaitu esaldia mahaia erditik zatitzeko'],
parV:['E ti, aceptarías?','Y tú, ¿aceptarías?','I tu, ho acceptaries?','Eta zuk, onartuko zenuke?'],parS:['Si','Sí','Sí','Bai'],parN:['Non','No','No','Ez'],
palT:['Unha soa palabra para {n}','Una sola palabra para {n}','Una sola paraula per a {n}','Hitz bakar bat {n}(r)entzat'],
palR:['As pistas repetidas bórranse','Las pistas repetidas se borran','Les pistes repetides s\'esborren','Errepikatutako pistak ezabatu egiten dira'],
palN:['Unha soa palabra. Se alguén pon a mesma, bórranse as dúas','Una sola palabra. Si alguien pone la misma, se borran las dos','Una sola paraula. Si algú posa la mateixa, s\'esborren totes dues','Hitz bakar bat. Beste batek bera jartzen badu, biak ezabatzen dira'],
palQ:['{n} ten que adiviñar a esta persoa','{n} tiene que adivinar a esta persona','{n} ha d\'endevinar aquesta persona','{n}(e)k pertsona hau asmatu behar du'],palX:['{n} ten que adiviñar isto','{n} tiene que adivinar esto','{n} ha d\'endevinar això','{n}(e)k hau asmatu behar du'],
palP:['As túas pistas, {n}','Tus pistas, {n}','Les teves pistes, {n}','Zure pistak, {n}'],palB:['Repetida','Repetida','Repetida','Errepikatua'],
palQ2:['De quen falan?','¿De quién hablan?','De qui parlen?','Noretaz ari dira?'],palX2:['De que falan?','¿De qué hablan?','De què parlen?','Zertaz ari dira?'],
palS:['Era «{x}»!','¡Era «{x}»!','Era «{x}»!','«{x}» zen!'],palF:['Era «{x}»','Era «{x}»','Era «{x}»','«{x}» zen'],palD:['{n} dixo «{x}»','{n} ha dicho «{x}»','{n} ha dit «{x}»','{n}(e)k «{x}» esan du'],
misT:['A misión secreta','La misión secreta','La missió secreta','Misio sekretua'],
misH:['Está no sobre do teu móbil. Cúmprea antes do final, sen que se note.','Está en el sobre de tu móvil. Cúmplela antes del final, sin que se note.','És al sobre del teu mòbil. Compleix-la abans del final, sense que es noti.','Zure mugikorreko gutun-azalean dago. Bete amaiera baino lehen, inor konturatu gabe.'],
misI:['Cando alguén caia, dío aquí. Non pode ser pedíndollo.','Cuando alguien caiga, dilo aquí. No vale pedírselo.','Quan algú hi caigui, digues-ho aquí. No val demanar-l\'hi.','Norbait erortzen denean, esan hemen. Ez du balio eskatzeak.'],
misO:['Xa caeu alguén','Ya ha caído alguien','Ja hi ha caigut algú','Norbait erori da'],misM:['Cambiar de misión (só unha vez)','Cambiar de misión (solo una vez)','Canviar de missió (només una vegada)','Misioa aldatu (behin bakarrik)'],
misW:['Quen caeu?','¿Quién ha caído?','Qui hi ha caigut?','Nor erori da?'],misD:['Feito: caeu {n}','Hecho: ha caído {n}','Fet: hi ha caigut {n}','Eginda: {n} erori da'],misU:['Desfacer','Deshacer','Desfer','Desegin'],misZ:['Pechar','Cerrar','Tancar','Itxi'],
misR:['As misións secretas','Las misiones secretas','Les missions secretes','Misio sekretuak'],misC:['{n} persoas din que a cumpriron','{n} personas dicen que la han cumplido','{n} persones diuen que l\'han complert','{n} lagunek bete dutela diote'],misC1:['Unha persoa di que a cumpriu','Una persona dice que la ha cumplido','Una persona diu que l\'ha complert','Lagun batek bete duela dio'],
misQ:['De quen era esta misión?','¿De quién era esta misión?','De qui era aquesta missió?','Norena zen misio hau?'],misE:['Era de {a}, e caeu {b}','Era de {a}, y cayó {b}','Era de {a}, i hi va caure {b}','{a}(r)ena zen, eta {b} erori zen'],misE1:['Caeu {b}','Cayó {b}','Hi va caure {b}','{b} erori zen'],
misK:['{n}, é verdade?','{n}, ¿es verdad?','{n}, és veritat?','{n}, egia da?'],misSi:['Caín, si','Caí, sí','Hi vaig caure, sí','Erori nintzen, bai'],misNo:['Iso non pasou','Eso no pasó','Això no va passar','Hori ez zen gertatu'],
misG:['Cumprida, e case ninguén o viu','Cumplida, y casi nadie lo vio','Complerta, i gairebé ningú ho va veure','Beteta, eta ia inork ez zuen ikusi'],misP:['Cumprida, pero notóuselle','Cumplida, pero se le notó','Complerta, però se li va notar','Beteta, baina nabaritu zitzaion'],misX:['Non vale: a mesa ten memoria','No vale: la mesa tiene memoria','No val: la taula té memòria','Ez du balio: mahaiak memoria du'],
misL:['Isto era o que andaba cada quen','En esto andaba cada cual','En això anava cadascú','Honetan zebilen bakoitza'],misN:['Quedou sen facer','Se quedó sin hacer','Va quedar sense fer','Egin gabe geratu zen'],misS:['Misións cumpridas: {n} de {m}','Misiones cumplidas: {n} de {m}','Missions complertes: {n} de {m}','Betetako misioak: {m}(e)tik {n}'],
iMic:['Micrófono','Micrófono','Micròfon','Mikrofonoa'],iAct:['Retos','Retos','Reptes','Erronkak'],
ev:['A veciña mete o fuciño','La vecina mete las narices','La veïna hi fica el nas','Auzokoak sudurra sartzen du'],
ev_dobre:['Esta fase vale dobre','Esta fase vale doble','Aquesta fase val doble','Fase honek bikoitza balio du'],
ev_rivais:['{a} contra {b}: quen gañe máis nesta fase róuballe 100 puntos á outra persoa','{a} contra {b}: quien gane más en esta fase le roba 100 puntos a la otra persona','{a} contra {b}: qui guanyi més en aquesta fase roba 100 punts a l\'altra persona','{a} eta {b} aurrez aurre: fase honetan gehien irabazten duenak 100 puntu kenduko dizkio besteari'],
ev_alianza:['{a} e {b} van xuntos: nesta fase levan os dous os puntos de quen máis gañe','{a} y {b} van juntos: en esta fase se llevan los dos los puntos de quien más gane','{a} i {b} van junts: en aquesta fase s\'enduen tots dos els punts de qui més guanyi','{a} eta {b} elkarrekin doaz: fase honetan biek gehien irabazten duenaren puntuak eramango dituzte'],
ev_axuda:['{a} e {b} levan un xuramento de regalo, que van moi atrás','{a} y {b} se llevan un juramento de regalo, que van muy atrás','{a} i {b} s\'enduen un jurament de regal, que van molt enrere','{a} eta {b}(e)k zin bat dute opari, oso atzean doaz eta'],
ev_roubo:['{b} quítalle 100 puntos a {a}, por ir de primeira','{b} le quita 100 puntos a {a}, por ir en cabeza','{b} pren 100 punts a {a}, per anar al capdavant','{b}(e)k 100 puntu kentzen dizkio {a}(r)i, lehenengo joateagatik'],
ev_bote:['Bote da veciña: 200 puntos para quen máis gañe nesta fase','Bote de la vecina: 200 puntos para quien más gane en esta fase','Pot de la veïna: 200 punts per a qui més guanyi en aquesta fase','Auzokoaren potea: 200 puntu fase honetan gehien irabazten duenarentzat'],
ev_caras:['{a} e {b} cambian de cara durante esta fase. A ver quen se lía','{a} y {b} se cambian la cara durante esta fase. A ver quién se lía','{a} i {b} es canvien la cara durant aquesta fase. A veure qui s\'embolica','{a} eta {b}(e)k aurpegia trukatuko dute fase honetan. Ea nor nahasten den'],
ev_agasallo:['{a} vai de primeira, así que ten que regalar 100 puntos dos seus','{a} va en cabeza, así que tiene que regalar 100 puntos de los suyos','{a} va al capdavant, així que ha de regalar 100 punts dels seus','{a} lehenengo doa, beraz bere 100 puntu oparitu behar ditu'],
ev_merece:['Quen merece 100 puntos porque si? Decidídeo no móbil','¿Quién merece 100 puntos porque sí? Decididlo en el móvil','Qui es mereix 100 punts perquè sí? Decidiu-ho al mòbil','Nork merezi ditu 100 puntu besterik gabe? Erabaki mugikorrean'],
ev_quen:['A quen llos regalas?','¿A quién se los regalas?','A qui els regales?','Nori oparituko dizkiozu?'],ev_mq:['Quen merece 100 puntos?','¿Quién merece 100 puntos?','Qui es mereix 100 punts?','Nork merezi ditu 100 puntu?'],
ev_da:['{a} regálalle 100 puntos a {b}','{a} le regala 100 puntos a {b}','{a} regala 100 punts a {b}','{a}(e)k 100 puntu oparitzen dizkio {b}(r)i'],ev_ga:['{a} leva {n} puntos','{a} se lleva {n} puntos','{a} s\'enduu {n} punts','{a}(e)k {n} puntu eraman ditu'],
ev_g:['{a} róuballe 100 a {b}','{a} le roba 100 a {b}','{a} roba 100 a {b}','{a}(e)k 100 kentzen dizkio {b}(r)i'],ev_e:['Empate: ninguén rouba a ninguén','Empate: nadie roba a nadie','Empat: ningú no roba a ningú','Berdinketa: inork ez dio inori kentzen'],ev_j:['{a} e {b}: {n} puntos para cadaquén','{a} y {b}: {n} puntos para cada uno','{a} i {b}: {n} punts per a cadascú','{a} eta {b}: {n} puntu bakoitzarentzat'],
guess2:['Que dirán {a} e {b}?','¿Qué dirán {a} y {b}?','Què diran {a} i {b}?','Zer esango dute {a} eta {b}(e)k?'],
youtwo:['Vai de vós: a ver se coincidides','Va de vosotros: a ver si coincidís','Va de vosaltres: a veure si coincidiu','Zuei buruz da: ea bat zatozten'],
noagree:['Non coinciden','No coinciden','No coincideixen','Ez datoz bat'],
saysT:['di: {n}','dice: {n}','diu: {n}','dio: {n}'],
telN:['Escribe o que cres que escribirán os demais','Escribe lo que crees que escribirán los demás','Escriu el que creus que escriuran els altres','Idatzi besteek idatziko dutena'],
pickf:['Escoller foto','Elegir foto','Triar foto','Aukeratu argazkia'],
otherf:['Outra','Otra','Una altra','Beste bat'],
pass:['Paso','Paso','Passo','Pasatzen naiz'],
whoseP:['De quen é esta foto?','¿De quién es esta foto?','De qui és aquesta foto?','Norena da argazki hau?'],
learn:['O que aprendemos hoxe','Lo que hemos aprendido hoy','El que hem après avui','Gaur ikasi duguna'],
table:['Segundo a mesa','Según la mesa','Segons la taula','Mahaiaren arabera'],
of10:['{n} de 10','{n} de 10','{n} de 10','10etik {n}'],
best:['Cal é a mellor?','¿Cuál es la mejor?','Quina és la millor?','Zein da onena?'],
two:['Escolle dúas persoas','Elige dos personas','Tria dues persones','Aukeratu bi pertsona'],
over:['Pinta enriba do que hai','Pinta encima de lo que hay','Pinta a sobre del que hi ha','Margotu dagoenaren gainean'],
part:[['Debuxa a cabeza','Debuxa o corpo','Debuxa as pernas'],['Dibuja la cabeza','Dibuja el cuerpo','Dibuja las piernas'],['Dibuixa el cap','Dibuixa el cos','Dibuixa les cames'],['Marraztu burua','Marraztu gorputza','Marraztu hankak']],
edge:['Remata as liñas no bordo de abaixo','Acaba las líneas en el borde de abajo','Acaba les línies a la vora de baix','Amaitu lerroak beheko ertzean'],
live:['En directo','En directo','En directe','Zuzenean'],
nobody:['Ninguén contestou','Nadie ha contestado','Ningú ha contestat','Inork ez du erantzun'],
majority:['O grupo dixo','El grupo ha dicho','El grup ha dit','Taldeak esan du'],
was:['A verdade','La verdad','La veritat','Egia'],
by:['de {n}','de {n}','de {n}','{n}'],
real:['Son {n}','Son {n}','Són {n}','{n} dira'],
rank:['Como vai a cousa','Cómo va la cosa','Com va la cosa','Nola doa kontua'],
last:['Última fase: todo vale dobre','Última fase: todo vale doble','Última fase: tot val doble','Azken fasea: denak bikoitza balio du'],
end:['Xa sabemos de quen vés sendo','Ya sabemos de quién vienes siendo','Ja sabem de quina casa ets','Badakigu norena zaren'],
album:['O álbum da noite','El álbum de la noche','L\'àlbum de la nit','Gaueko albuma'],
save:['Gardar o álbum','Guardar el álbum','Desar l\'àlbum','Gorde albuma'],
again:['Outra partida','Otra partida','Una altra partida','Beste partida bat'],
aw_know:['Quen mellor coñece ao grupo','Quien mejor conoce al grupo','Qui millor coneix el grup','Taldea ondoen ezagutzen duena'],
aw_lie:['Maior troleiro ou troleira','Quien mejor cuela trolas','Qui millor cola mentides','Gezurti onena'],
aw_art:['Artista da mesa','Artista de la mesa','Artista de la taula','Mahaiko artista'],
aw_star:['En boca de todo o mundo','En boca de todo el mundo','En boca de tothom','Denen ahotan'],
aw_open:['Un libro aberto','Un libro abierto','Un llibre obert','Liburu irekia'],
pts:['puntos','puntos','punts','puntu'],
iVoz:['Voz','Voz','Veu','Ahotsa'],
wrote:['Quen escribiu isto?','¿Quién ha escrito esto?','Qui ha escrit això?','Nork idatzi du hau?'],
hide:['Contesta con sinceridade: van adiviñar que é teu','Contesta con sinceridad: van a adivinar que es tuyo','Respon amb sinceritat: endevinaran que és teu','Erantzun zintzo: zurea dela asmatuko dute'],
spy:['Espiar os votos','Espiar los votos','Espiar els vots','Botoak zelatatu'],
spy0:['Aínda non votou ninguén','Aún no ha votado nadie','Encara no ha votat ningú','Oraindik inork ez du bozkatu'],
spy1:['Polo de agora:','De momento:','De moment:','Oraingoz:'],
recover:['Recuperar a partida','Recuperar la partida','Recuperar la partida','Partida berreskuratu'],
back:['Volver','Volver','Tornar','Itzuli'],
change:['Cambiar a resposta','Cambiar la respuesta','Canviar la resposta','Erantzuna aldatu'],
photo:['Foto','Foto','Foto','Argazkia'],drawing:['Debuxo','Dibujo','Dibuix','Marrazkia'],
again2:['Outra foto','Otra foto','Una altra foto','Beste argazki bat'],
touchfx:['Toca a imaxe para mover o efecto','Toca la imagen para mover el efecto','Toca la imatge per moure l\'efecte','Ukitu irudia efektua mugitzeko'],
spray:['Spray','Espray','Esprai','Espraia'],stamp:['Pegatinas','Pegatinas','Adhesius','Pegatinak'],clear:['Borrar todo','Borrar todo','Esborrar-ho tot','Dena ezabatu'],
size:['Grosor','Grosor','Gruix','Lodiera'],unzoom:['Ver enteiro','Ver entero','Veure sencer','Osorik ikusi'],
leave:['Saír','Salir','Sortir','Irten'],
prop:['Propoñer unha pregunta','Proponer una pregunta','Proposar una pregunta','Galdera bat proposatu'],
propH:['Lémolas todas. As boas saen no xogo.','Las leemos todas. Las buenas salen en el juego.','Les llegim totes. Les bones surten al joc.','Denak irakurtzen ditugu. Onak jokoan agertzen dira.'],
propF:['Para que fase?','¿Para qué fase?','Per a quina fase?','Zein fasetarako?'],
propT:['A túa pregunta','Tu pregunta','La teva pregunta','Zure galdera'],
propN:['O teu nome (se queres)','Tu nombre (si quieres)','El teu nom (si vols)','Zure izena (nahi baduzu)'],
propOk:['Grazas! Recibida.','¡Gracias! Recibida.','Gràcies! Rebuda.','Eskerrik asko! Jasota.'],
propKo:['Non se puido enviar. Proba outra vez.','No se ha podido enviar. Prueba otra vez.','No s\'ha pogut enviar. Torna-ho a provar.','Ezin izan da bidali. Saiatu berriro.'],
propAB:['Separa as dúas opcións cunha barra: Praia / Monte','Separa las dos opciones con una barra: Playa / Monte','Separa les dues opcions amb una barra: Platja / Muntanya','Bereizi bi aukerak barra batekin: Hondartza / Mendia'],
undo:['Desfacer','Deshacer','Desfer','Desegin'],
fill:['Cubo','Cubo','Cubell','Ontzia'],pen:['Pincel','Pincel','Pinzell','Pintzela'],mark:['Rotulador','Rotulador','Retolador','Errotuladorea'],rub:['Goma','Goma','Goma','Borragoma'],redo:['Refacer','Rehacer','Refer','Berregin'],
done:['Listo','Listo','Fet','Egina'],
loading:['Chegando…','Llegando…','Arribant…','Iristen…']
};
const FASES={
quen:{n:['Quen de aquí…?','¿Quién de aquí…?','Qui d\'aquí…?','Nor hemendik…?'],h:['Vota a unha persoa. Puntúas se coincides coa maioría.','Vota a una persona. Puntúas si coincides con la mayoría.','Vota una persona. Puntues si coincideixes amb la majoria.','Aukeratu pertsona bat. Gehiengoarekin bat etorriz gero, puntuak.'],bg:'#E8502A',w:'#F47B45'},
parella:{n:['Tal para cal','Tal para cual','Tal faràs, tal trobaràs','Nor norekin'],h:['Escolle dúas persoas. Puntúas por cada unha que acertes.','Elige a dos personas. Puntúas por cada una que aciertes.','Tria dues persones. Puntues per cada una que encertis.','Aukeratu bi pertsona. Asmatutako bakoitzeko puntuak.'],bg:'#D6336C',w:'#E8618F'},
dilema:{n:['Que escolle?','¿Qué elige?','Què tria?','Zer aukeratzen du?'],h:['Unha persoa escolle en segredo. O resto adiviña.','Una persona elige en secreto. El resto adivina.','Una persona tria en secret. La resta endevina.','Batek isilpean aukeratzen du. Besteek asmatu.'],bg:'#0B6E75',w:'#128C93'},
escala:{n:['Do 0 ao 10','Del 0 al 10','Del 0 al 10','0tik 10era'],h:['Que nota se pon? Se acertas, premio. Se quedas a un punto, algo che cae.','¿Qué nota se pone? Si aciertas, premio. Si te quedas a un punto, algo te cae.','Quina nota es posa? Si l\'encertes, premi. Si et quedes a un punt, alguna cosa et cau.','Zer nota jartzen dio bere buruari? Asmatuz gero, saria. Puntu batera geratuz gero, zerbait.'],bg:'#4A2C8F',w:'#6443B0'},
cantos:{n:['Cantos somos?','¿Cuántos somos?','Quants som?','Zenbat gara?'],h:['Confesa en anónimo e adiviña cantos coma ti.','Confiesa en anónimo y adivina cuántos como tú.','Confessa en anònim i endevina quants com tu.','Aitortu anonimoki eta asmatu zenbat.'],bg:'#1F4FA3',w:'#3568C2'},
trola:{n:['A trola','La trola','La trola','Gezurra'],h:['Unha resposta é verdade. As demais son conto.','Una respuesta es verdad. Las demás son cuento.','Una resposta és veritat. Les altres són conte.','Erantzun bat egia da. Besteak ipuinak.'],bg:'#8C1C3F',w:'#AB3158'},
autor:{n:['Quen o escribiu?','¿Quién lo escribió?','Qui ho ha escrit?','Nork idatzi du?'],h:['Contesta en segredo. Despois hai que adiviñar de quen é cada resposta.','Contesta en secreto. Después hay que adivinar de quién es cada respuesta.','Respon en secret. Després cal endevinar de qui és cada resposta.','Erantzun isilpean. Gero asmatu norena den erantzun bakoitza.'],bg:'#2C6E8F',w:'#3F88AB'},
titular:{n:['Dío ti','Dilo tú','Digues-ho tu','Esan zuk'],h:['Escribe a túa versión. Vótase a mellor.','Escribe tu versión. Se vota la mejor.','Escriu la teva versió. Es vota la millor.','Idatzi zure bertsioa. Onena bozkatzen da.'],bg:'#B8620B',w:'#D17C1E'},
cara:{n:['Pon esta cara','Pon esta cara','Fes aquesta cara','Jarri aurpegi hau'],h:['Todo o mundo á cámara. A tele estávos vendo.','Todo el mundo a cámara. La tele os está viendo.','Tothom a càmera. La tele us està veient.','Denok kamerara. Telebista zuei begira dago.'],bg:'#C22B6B',w:'#DA4F89'},
pinta:{n:['Retócamo','Retócamelo','Retoca-me\'l','Ukitu bat'],h:['Tócache a foto doutra persoa. Fai o que poidas.','Te toca la foto de otra persona. Haz lo que puedas.','Et toca la foto d\'una altra persona. Fes el que puguis.','Beste baten argazkia tokatu zaizu. Egin ahal duzuna.'],bg:'#0F7A4F',w:'#22966A'},
relevo:{n:['Pinta enriba','Pinta encima','Pinta a sobre','Margotu gainean'],h:['A foto vai pasando de man en man. A tele vai vendo.','La foto va pasando de mano en mano. La tele va mirando.','La foto passa de mà en mà. La tele ho va mirant.','Argazkia eskuz esku doa. Telebista begira.'],bg:'#A8330F',w:'#C5502B'},
cadaver:{n:['Cadáver exquisito','Cadáver exquisito','Cadàver exquisit','Hilotz bikaina'],h:['Cabeza, corpo e pernas, cada parte dunha man.','Cabeza, cuerpo y piernas, cada parte de una mano.','Cap, cos i cames, cada part d\'una mà.','Burua, gorputza eta hankak, bakoitza esku batekoa.'],bg:'#3A2A78',w:'#54409C'},
orde:{n:['Por orde','Por orden','Per ordre','Ordenean'],h:['Pon a xente en ringleira, de máis a menos. Puntúas por cada posto no que coincidas co grupo.','Pon a la gente en fila, de más a menos. Puntúas por cada puesto en el que coincidas con el grupo.','Posa la gent en fila, de més a menys. Puntues per cada lloc en què coincideixis amb el grup.','Jarri jendea ilaran, gehienetik gutxienera. Taldearekin bat datorren postu bakoitzeko puntuak.'],bg:'#2E4A9E',w:'#4C6BC6'},
infil:{n:['Quen non sabe do que fala?','¿Quién no sabe de qué habla?','Qui no sap de què parla?','Nork ez daki zertaz ari den?'],h:['Todos tedes a mesma palabra, menos unha persoa. Dá unha pista sen dicila e caza a quen vai perdido.','Todos tenéis la misma palabra, menos una persona. Da una pista sin decirla y caza a quien va perdido.','Tots teniu la mateixa paraula, menys una persona. Dona una pista sense dir-la i caça qui va perdut.','Denek hitz bera duzue, batek izan ezik. Eman pista bat hitza esan gabe eta harrapatu galduta dabilena.'],bg:'#4B2A5E',w:'#6E4486'},
reto:{n:['A que non te atreves','A que no te atreves','A que no t\'hi atreveixes','Ezetz ausartu'],h:['Unha persoa ten un reto. O resto aposta se o consegue, e despois xulga.','Una persona tiene un reto. El resto apuesta si lo consigue, y después juzga.','Una persona té un repte. La resta aposta si ho aconsegueix, i després jutja.','Pertsona batek erronka bat du. Besteek lortuko duen apustu egiten dute, eta gero epaitu.'],bg:'#B3271E',w:'#D9483A'},
telef:{n:['Teléfono estragado','Teléfono escacharrado','Telèfon espatllat','Telefono hondatua'],h:['Escribe unha frase. Outra persoa debúxaa. Outra di o que ve. A ver como remata.','Escribe una frase. Otra persona la dibuja. Otra dice lo que ve. A ver cómo acaba.','Escriu una frase. Una altra persona la dibuixa. Una altra diu què hi veu. A veure com acaba.','Idatzi esaldi bat. Beste batek marraztuko du. Beste batek ikusten duena esango du. Ea nola amaitzen den.'],bg:'#0D6B63',w:'#1F8E84'},
tres:{n:['Dúas certas e unha falsa','Dos ciertas y una falsa','Dues certes i una falsa','Bi egia eta gezur bat'],h:['Conta tres cousas de ti. Unha ten que ser mentira.','Cuenta tres cosas de ti. Una tiene que ser mentira.','Explica tres coses de tu. Una ha de ser mentida.','Kontatu zutaz hiru gauza. Batek gezurra izan behar du.'],bg:'#7A5410',w:'#A1731F'},
son:{n:['Faino coa boca','Hazlo con la boca','Fes-ho amb la boca','Egin ahoarekin'],h:['Tes catro segundos e o micrófono. Imita o son que toque e gaña o voto da mesa.','Tienes cuatro segundos y el micrófono. Imita el sonido que toque y gana el voto de la mesa.','Tens quatre segons i el micròfon. Imita el so que toqui i guanya el vot de la taula.','Lau segundo eta mikrofonoa dituzu. Imitatu tokatzen den soinua eta irabazi mahaiaren botoa.'],bg:'#9C3A74',w:'#C05A97'},
punto:{n:['En que punto?','¿En qué punto?','En quin punt?','Zein puntutan?'],h:['Dá unha pista que estea xusto no teu punto secreto. O resto ten que atopalo.','Da una pista que esté justo en tu punto secreto. El resto tiene que encontrarlo.','Dona una pista que estigui just al teu punt secret. La resta l\'ha de trobar.','Eman zure puntu sekretuan dagoen pista bat. Besteek aurkitu behar dute.'],bg:'#1B5E8C',w:'#2F7FB3'},
partir:{n:['Partir a mesa','Partir la mesa','Partir la taula','Mahaia zatitu'],h:['Remata a frase. Gañas máis canto máis igualados queden os sis e os nons.','Acaba la frase. Ganas más cuanto más igualados queden los síes y los noes.','Acaba la frase. Guanyes més com més igualats quedin els sís i els nos.','Amaitu esaldia. Zenbat eta berdinago baiak eta ezak, orduan eta gehiago irabazi.'],bg:'#7A2E12',w:'#A34A22'},
palabra:{n:['Unha soa palabra','Una sola palabra','Una sola paraula','Hitz bakar bat'],h:['Unha persoa adiviña coas pistas do resto. As pistas repetidas bórranse.','Una persona adivina con las pistas del resto. Las pistas repetidas se borran.','Una persona endevina amb les pistes de la resta. Les pistes repetides s\'esborren.','Batek besteen pistekin asmatzen du. Errepikatutako pistak ezabatu egiten dira.'],bg:'#3E6B1F',w:'#5C9132'},
telepa:{n:['Telepatía','Telepatía','Telepatia','Telepatia'],h:['Escribide todos a mesma palabra, sen falar. Canta máis xente coincida, máis puntos.','Escribid todos la misma palabra, sin hablar. Cuanta más gente coincida, más puntos.','Escriviu tots la mateixa paraula, sense parlar. Com més gent coincideixi, més punts.','Idatzi denok hitz bera, hitz egin gabe. Zenbat eta jende gehiago bat etorri, orduan eta puntu gehiago.'],bg:'#5A2A86',w:'#7B45AD'},
tieu:{n:['Ti ou eu','Tú o yo','Tu o jo','Zu ala ni'],h:['Dúas persoas contestan por separado. Coincidirán?','Dos personas contestan por separado. ¿Coincidirán?','Dues persones responen per separat. Coincidiran?','Bi pertsonak nork bere aldetik erantzuten dute. Bat etorriko dira?'],bg:'#8A3B12',w:'#B4561F'},
carrete:{n:['Do meu carrete','De mi carrete','Del meu carret','Nire argazkietatik'],h:['Busca unha foto no teu móbil. Despois adiviñamos de quen é.','Busca una foto en tu móvil. Después adivinamos de quién es.','Busca una foto al teu mòbil. Després endevinem de qui és.','Bilatu argazki bat zure mugikorrean. Gero norena den asmatuko dugu.'],bg:'#1C6B4A',w:'#2F8C65'}
};
