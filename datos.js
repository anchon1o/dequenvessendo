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
turns:['Cada persoa será protagonista {k}','Cada persona será protagonista {k}','Cada persona serà protagonista {k}','Bakoitza protagonista: {k}'],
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
cadaver:{n:['Cadáver exquisito','Cadáver exquisito','Cadàver exquisit','Hilotz bikaina'],h:['Cabeza, corpo e pernas, cada parte dunha man.','Cabeza, cuerpo y piernas, cada parte de una mano.','Cap, cos i cames, cada part d\'una mà.','Burua, gorputza eta hankak, bakoitza esku batekoa.'],bg:'#3A2A78',w:'#54409C'}
};
