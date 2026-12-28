/* Preguntas de cada lugar. Unha por liña: fase: galego|castelán|catalán|éuscaro. As novas, ao final de cada lugar */
const PLUG={
lote:`
quen:Quen cobraría o Gordo e iría traballar ao día seguinte coma se nada?|¿Quién cobraría el Gordo e iría a trabajar al día siguiente como si nada?|Qui cobraria la Grossa i aniria a treballar l'endemà com si res?|Nork kobratuko luke sari nagusia eta joango litzateke biharamunean lanera ezer gertatu ez balitz bezala?
quen:Quen perdería o décimo premiado?|¿Quién perdería el décimo premiado?|Qui perdria el dècim premiat?|Nork galduko luke saritutako dezimoa?
quen:Quen gastaría o premio en algo que non cabe na casa?|¿Quién se gastaría el premio en algo que no cabe en casa?|Qui es gastaria el premi en una cosa que no cap a casa?|Nork gastatuko luke saria etxean sartzen ez den zerbaitetan?
quen:Quen compra lotaría só por se lle toca aos demais?|¿Quién compra lotería solo por si les toca a los demás?|Qui compra loteria només per si toca als altres?|Nork erosten du loteria besteei tokatuko zaien beldurrez soilik?
quen:Quen diría «o importante é a saúde» chorando?|¿Quién diría «lo importante es la salud» llorando?|Qui diria «l'important és la salut» plorant?|Nork esango luke «osasuna da garrantzitsuena» negarrez?
parella:Que dúas persoas montarían un negocio desastroso co premio?|¿Qué dos personas montarían un negocio desastroso con el premio?|Quines dues persones muntarien un negoci desastrós amb el premi?|Zein bi pertsonak jarriko lukete negozio negargarri bat sariarekin?
dilema:Dicilo na casa / Calar ata o verán|Decirlo en casa / Callar hasta el verano|Dir-ho a casa / Callar fins a l'estiu|Etxean esan / Udara arte isildu
dilema:Un millón de golpe / Mil ao mes para sempre|Un millón de golpe / Mil al mes para siempre|Un milió de cop / Mil al mes per sempre|Milioi bat kolpean / Mila hilean betiko
escala:Canta sorte ten?|¿Cuánta suerte tiene?|Quanta sort té?|Zenbat zorte du?
escala:Canto compartiría o premio?|¿Cuánto compartiría el premio?|Quant compartiria el premi?|Zenbat partekatuko luke saria?
cantos:Xa gastei mentalmente un premio que non me tocou|Ya me he gastado mentalmente un premio que no me tocó|Ja m'he gastat mentalment un premi que no em va tocar|Tokatu ez zaidan sari bat gastatu dut buruan
cantos:Teño unha manía para que me dea sorte|Tengo una manía para que me dé suerte|Tinc una mania perquè em porti sort|Zortea ekartzeko mania bat dut
trola:O primeiro que faría se lle tocase o Gordo|Lo primero que haría si le tocara el Gordo|El primer que faria si li toqués la Grossa|Sari nagusia tokatuz gero egingo lukeen lehen gauza
autor:En que gastarías o premio que non lle contarías a ninguén?|¿En qué gastarías el premio que no le contarías a nadie?|En què gastaries el premi que no explicaries a ningú?|Zertan gastatuko zenuke saria, inori esan gabe?
titular:O que declara na televisión co cava na man|Lo que declara en la televisión con el cava en la mano|El que declara a la televisió amb el cava a la mà|Telebistan dioena, kaba eskuan duela
cara:O teu número saíu, menos a última cifra|Ha salido tu número, menos la última cifra|Ha sortit el teu número, menys l'última xifra|Zure zenbakia atera da, azken zifra izan ezik
cara:Acaba de chamarche un curmán que non tiñas|Acaba de llamarte un primo que no tenías|T'acaba de trucar un cosí que no tenies|Ez zenuen lehengusu batek deitu dizu
reto:Canta un premio coma os nenos do sorteo|Canta un premio como los niños del sorteo|Canta un premi com els nens del sorteig|Abestu sari bat zozketako haurren moduan
tieu:Quen dos dous fundiría antes o premio?|¿Quién de los dos se fundiría antes el premio?|Qui dels dos es poliria abans el premi?|Bietatik nork xahutuko luke lehenago saria?
telepa:Algo que se compra a xente cando lle toca a lotaría|Algo que se compra la gente cuando le toca la lotería|Una cosa que es compra la gent quan li toca la loteria|Loteria tokatzean jendeak erosten duen zerbait
orde:De máis a menos sorte na vida|De más a menos suerte en la vida|De més a menys sort a la vida|Bizitzan zorte gehien duenetik gutxien duenera
partir:Tócanche dous millóns, pero tes que dicir na tele que…|Te tocan dos millones, pero tienes que decir en la tele que…|Et toquen dos milions, però has de dir a la tele que…|Bi milioi tokatu zaizkizu, baina telebistan esan behar duzu…
palabra:A pedrea|La pedrea|La pedrea|Sari txikia
infil:Lotaría / Bingo|Lotería / Bingo|Loteria / Bingo|Loteria / Bingoa`,
noite:`
quen:Quen repite de todo e di que non ten fame?|¿Quién repite de todo y dice que no tiene hambre?|Qui repeteix de tot i diu que no té gana?|Nork errepikatzen du denetik eta goserik ez duela dio?
quen:Quen saca o tema que non hai que sacar na cea?|¿Quién saca el tema que no hay que sacar en la cena?|Qui treu el tema que no s'ha de treure al sopar?|Nork ateratzen du afarian atera behar ez den gaia?
quen:Quen marcha xusto cando hai que recoller?|¿Quién se va justo cuando hay que recoger?|Qui marxa just quan s'ha de recollir?|Nor joaten da jasotzeko orduan?
quen:Quen regala algo que en realidade quería para si?|¿Quién regala algo que en realidad quería para sí?|Qui regala una cosa que en realitat volia per a si?|Nork oparitzen du berak nahi zuen zerbait?
quen:Quen empeza a cantar panxoliñas sen que ninguén llo pida?|¿Quién empieza a cantar villancicos sin que nadie se lo pida?|Qui comença a cantar nadales sense que ningú li ho demani?|Nor hasten da gabon-kantak abesten inork eskatu gabe?
parella:Que dúas persoas acabarían falando de política no segundo prato?|¿Qué dos personas acabarían hablando de política en el segundo plato?|Quines dues persones acabarien parlant de política al segon plat?|Zein bi pertsona hasiko lirateke politikaz hizketan bigarren platerean?
dilema:Cordeiro / Marisco|Cordero / Marisco|Xai / Marisc|Arkumea / Itsaskia
dilema:Cociñar para vinte / Fregar para vinte|Cocinar para veinte / Fregar para veinte|Cuinar per a vint / Rentar plats per a vint|Hogeirentzat kozinatu / Hogeiren ontziak garbitu
escala:Canto aguanta unha sobremesa familiar?|¿Cuánto aguanta una sobremesa familiar?|Quant aguanta una sobretaula familiar?|Zenbat jasaten du familiako mahaiondoa?
escala:Canto se lle nota cando non lle gusta un regalo?|¿Cuánto se le nota cuando no le gusta un regalo?|Quant se li nota quan no li agrada un regal?|Zenbat nabaritzen zaio opari bat gustatzen ez zaionean?
cantos:Regalei algo que me regalaran a min|He regalado algo que me habían regalado a mí|He regalat una cosa que m'havien regalat a mi|Niri oparitutako zerbait oparitu dut
cantos:Inventei unha escusa para marchar antes dunha cea familiar|Me inventé una excusa para irme antes de una cena familiar|Em vaig inventar una excusa per marxar abans d'un sopar familiar|Aitzakia bat asmatu nuen familiako afari batetik lehenago joateko
trola:O papel que lle tocou no belén da escola|El papel que le tocó en el belén de la escuela|El paper que li va tocar als pastorets de l'escola|Eskolako jaiotzan tokatu zitzaion papera
autor:O que máis che amola das ceas de Nadal|Lo que más te molesta de las cenas de Navidad|El que més et molesta dels sopars de Nadal|Gabonetako afarietan gehien gogaitzen zaituena
titular:O que di ao brindar, con dúas copas de máis|Lo que dice al brindar, con dos copas de más|El que diu en brindar, amb dues copes de més|Topa egitean dioena, bi kopa sobera edanda
cara:Pregúntanche outra vez para cando os fillos|Te preguntan otra vez para cuándo los hijos|Et tornen a preguntar per a quan els fills|Berriro galdetu dizute umeak noizko
cara:Un xersei con renos, e tócache poñelo|Un jersey con renos, y te toca ponértelo|Un jersei amb rens, i te l'has de posar|Elur-oreinen jertse bat, eta jantzi egin behar
reto:Canta unha panxoliña enteira con voz de ópera|Canta un villancico entero con voz de ópera|Canta una nadala sencera amb veu d'òpera|Abestu gabon-kanta oso bat operako ahotsarekin
tieu:Quen dos dous aguantaría máis sen discutir na cea?|¿Quién de los dos aguantaría más sin discutir en la cena?|Qui dels dos aguantaria més sense discutir al sopar?|Bietatik nork iraungo luke gehiago afarian eztabaidatu gabe?
telepa:Un doce de Nadal|Un dulce de Navidad|Un dolç de Nadal|Gabonetako gozoki bat
orde:De máis a menos espírito de Nadal|De más a menos espíritu navideño|De més a menys esperit nadalenc|Gabon-espiritu gehien duenetik gutxien duenera
partir:A cea sáeche perfecta, pero no brinde…|La cena te sale perfecta, pero en el brindis…|El sopar et surt perfecte, però al brindis…|Afaria bikain atera zaizu, baina topa egitean…
palabra:O cuñado|El cuñado|El cunyat|Koinatua
palabra:O Apalpador|Olentzero|El tió|Olentzero
son:Unha tapa de cava saltando e dando nunha lámpada|Un corcho de cava saltando y dando en una lámpara|Un tap de cava que salta i toca un llum|Kaba-tapoi bat jauzika eta lanpara bat jotzen
pinta:Convérteo en árbore de Nadal|Conviértelo en árbol de Navidad|Converteix-lo en arbre de Nadal|Bihurtu Gabonetako zuhaitz`,
finde:`
quen:Quen se atraganta antes da cuarta uva?|¿Quién se atraganta antes de la cuarta uva?|Qui s'ennuega abans del quart gra de raïm?|Nori trabatzen zaio eztarrian laugarren mahatsa baino lehen?
quen:Quen deixa os propósitos o dous de xaneiro?|¿Quién deja los propósitos el dos de enero?|Qui deixa els propòsits el dos de gener?|Nork uzten ditu asmo onak urtarrilaren bian?
quen:Quen manda a mesma mensaxe a cen persoas?|¿Quién manda el mismo mensaje a cien personas?|Qui envia el mateix missatge a cent persones?|Nork bidaltzen die mezu bera ehun lagunri?
quen:Quen amence o día un con zapatos doutra persoa?|¿Quién amanece el día uno con zapatos de otra persona?|Qui es desperta el dia u amb sabates d'una altra persona?|Nor esnatzen da urtarrilaren batean beste baten zapatekin?
quen:Quen chora coas badaladas?|¿Quién llora con las campanadas?|Qui plora amb les campanades?|Nork egiten du negar kanpaikadekin?
parella:Que dúas persoas perderían as uvas por estar falando?|¿Qué dos personas se perderían las uvas por estar hablando?|Quines dues persones es perdrien el raïm per estar xerrant?|Zein bi pertsonak galduko lituzkete mahatsak berriketan egoteagatik?
dilema:Festa ata as oito / Cama ás doce e media|Fiesta hasta las ocho / Cama a las doce y media|Festa fins a les vuit / Llit a dos quarts d'una|Festa zortziak arte / Ohera hamabi eta erdietan
dilema:Uvas con pebida / Uvas de lata|Uvas con pepitas / Uvas de lata|Raïm amb pinyols / Raïm de llauna|Mahats haziduna / Latako mahatsa
escala:Canto cumpre os propósitos de aninovo?|¿Cuánto cumple los propósitos de año nuevo?|Quant compleix els propòsits d'any nou?|Zenbat betetzen ditu urte berriko asmoak?
escala:Canto aguanta de festa?|¿Cuánto aguanta de fiesta?|Quant aguanta de festa?|Zenbat irauten du parrandan?
cantos:Apunteime a un ximnasio e fun menos de cinco veces|Me apunté a un gimnasio y fui menos de cinco veces|Em vaig apuntar a un gimnàs i hi vaig anar menys de cinc vegades|Gimnasio batean izena eman eta bost aldiz baino gutxiago joan nintzen
cantos:Comecei un ano durmindo|He empezado un año durmiendo|He començat un any dormint|Urte bat lotan hasi dut
trola:Un propósito que non cumpriu nunca|Un propósito que no ha cumplido nunca|Un propòsit que no ha complert mai|Inoiz bete ez duen asmo bat
autor:Un propósito para o ano que vén que de verdade vaias cumprir|Un propósito para el año que viene que de verdad vayas a cumplir|Un propòsit per a l'any que ve que de debò compliràs|Datorren urterako benetan beteko duzun asmo bat
titular:O resumo do seu ano nunha frase|El resumen de su año en una frase|El resum del seu any en una frase|Bere urtearen laburpena esaldi batean
cara:Vas pola uva nove e aínda tes a tres na boca|Vas por la uva nueve y aún tienes la tres en la boca|Vas pel gra nou i encara tens el tres a la boca|Bederatzigarren mahatsean zoaz eta hirugarrena oraindik ahoan
cara:Día un, oito da mañá, luz natural|Día uno, ocho de la mañana, luz natural|Dia u, vuit del matí, llum natural|Urtarrilak bat, goizeko zortziak, eguzki-argia
reto:Conta as doce badaladas coma quen presenta a tele|Cuenta las doce campanadas como quien presenta en la tele|Explica les dotze campanades com qui presenta la tele|Kontatu hamabi kanpaikadak telebistako aurkezlearen moduan
tieu:Quen dos dous marcha antes da festa?|¿Quién de los dos se va antes de la fiesta?|Qui dels dos marxa abans de la festa?|Bietatik nor joaten da lehenago festatik?
telepa:Un propósito de aninovo|Un propósito de año nuevo|Un propòsit d'any nou|Urte berriko asmo bat
orde:Por orde de irse durmir esta noite, do último ao primeiro|Por orden de irse a dormir esta noche, del último al primero|Per ordre d'anar a dormir aquesta nit, de l'últim al primer|Gaur lotara joateko ordenan, azkenetik lehenera
partir:O ano que vén saiche todo ben, pero…|El año que viene te sale todo bien, pero…|L'any que ve et surt tot bé, però…|Datorren urtean dena ondo aterako zaizu, baina…
palabra:A resaca|La resaca|La ressaca|Biharamuna
palabra:O matasogras|El matasuegras|L'espantasogres|Turuta
son:Doce uvas metidas na boca e felicitando o ano|Doce uvas metidas en la boca y felicitando el año|Dotze grans de raïm a la boca i felicitant l'any|Hamabi mahats ahoan eta urte berria zoriontzen
infil:Uva / Oliva|Uva / Aceituna|Raïm / Oliva|Mahatsa / Oliba`,
reis:`
quen:Quen segue mirando se hai algo debaixo da cama a noite de Reis?|¿Quién sigue mirando si hay algo debajo de la cama la noche de Reyes?|Qui encara mira si hi ha alguna cosa sota el llit la nit de Reis?|Nork begiratzen du oraindik ohe azpian Errege gauean?
quen:Quen merece carbón este ano?|¿Quién merece carbón este año?|Qui mereix carbó aquest any?|Nork merezi du ikatza aurten?
quen:Quen se tira ao chan por un caramelo na cabalgata?|¿Quién se tira al suelo por un caramelo en la cabalgata?|Qui es llança a terra per un caramel a la cavalcada?|Nor botatzen da lurrera gozoki batengatik kabalkadan?
quen:Quen compra os regalos o día cinco ás oito da tarde?|¿Quién compra los regalos el día cinco a las ocho de la tarde?|Qui compra els regals el dia cinc a les vuit del vespre?|Nork erosten ditu opariak urtarrilaren bostean arratsaldeko zortzietan?
quen:Quen sería mellor camelo na cabalgata?|¿Quién sería mejor camello en la cabalgata?|Qui faria millor de camell a la cavalcada?|Nor litzateke gamelurik onena kabalkadan?
parella:Que dúas persoas irían disfrazadas de camelo, unha diante e outra detrás?|¿Qué dos personas irían disfrazadas de camello, una delante y otra detrás?|Quines dues persones anirien disfressades de camell, una davant i l'altra darrere?|Zein bi pertsona joango lirateke gameluz mozorrotuta, bat aurrean eta bestea atzean?
dilema:Roscón con nata / Roscón sen nada|Roscón con nata / Roscón sin nada|Tortell amb nata / Tortell sense res|Erroskoia esnegainarekin / Erroskoia ezer gabe
dilema:Regalo útil / Regalo absurdo|Regalo útil / Regalo absurdo|Regal útil / Regal absurd|Opari erabilgarria / Opari zentzugabea
escala:Canto carbón leva acumulado?|¿Cuánto carbón lleva acumulado?|Quant de carbó porta acumulat?|Zenbat ikatz du pilatuta?
escala:Que tal acerta cos regalos?|¿Qué tal acierta con los regalos?|Com l'encerta amb els regals?|Zenbateraino asmatzen du opariekin?
cantos:Abrín un regalo ás agachadas e volvino pechar|Abrí un regalo a escondidas y lo volví a cerrar|Vaig obrir un regal d'amagat i el vaig tornar a tancar|Opari bat ezkutuan ireki eta berriro itxi nuen
cantos:Descambiei un regalo e nunca o dixen|He devuelto un regalo y nunca lo he dicho|He tornat un regal i mai no ho he dit|Opari bat itzuli dut eta inoiz ez dut esan
trola:O que pediu aos Reis e nunca lle trouxeron|Lo que pidió a los Reyes y nunca le trajeron|El que va demanar als Reis i mai no li van portar|Erregeei eskatu eta inoiz ekarri ez ziotena
autor:O que lles pedirías aos Reis se de verdade existisen|Lo que les pedirías a los Reyes si de verdad existieran|El que demanaries als Reis si existissin de debò|Erregeei eskatuko zeniekeena benetan existituko balira
titular:A carta que lles escribiu aos Reis, resumida|La carta que les escribió a los Reyes, resumida|La carta que va escriure als Reis, resumida|Erregeei idatzi zien gutuna, laburtuta
cara:Trincaches a figura do roscón cunha moa|Has mordido la figura del roscón con una muela|Has mossegat la figura del tortell amb un queixal|Erroskoiko irudia hagin batekin hozkatu duzu
cara:Un caramelo da cabalgata na testa|Un caramelo de la cabalgata en la frente|Un caramel de la cavalcada al front|Kabalkadako gozoki bat bekokian
reto:Fai de rei mago e reparte tres regalos imaxinarios entre a xente da sala|Haz de rey mago y reparte tres regalos imaginarios entre la gente de la sala|Fes de rei mag i reparteix tres regals imaginaris entre la gent de la sala|Egin errege mago eta banatu irudimenezko hiru opari gelakoen artean
tieu:Quen dos dous fai mellores regalos?|¿Quién de los dos hace mejores regalos?|Qui dels dos fa millors regals?|Bietatik nork egiten ditu opari hobeak?
telepa:Un regalo típico de Reis|Un regalo típico de Reyes|Un regal típic de Reis|Errege eguneko ohiko opari bat
orde:Por orde de quen se portou mellor este ano|Por orden de quién se ha portado mejor este año|Per ordre de qui s'ha portat més bé aquest any|Aurten hobekien portatu denetik okerren portatu denera
partir:Os Reis tráenche todo o que pides, pero…|Los Reyes te traen todo lo que pides, pero…|Els Reis et porten tot el que demanes, però…|Erregeek eskatzen duzun guztia ekarriko dizute, baina…
palabra:O carbón doce|El carbón dulce|El carbó dolç|Ikatz gozoa
son:Un camelo que se nega a andar máis|Un camello que se niega a andar más|Un camell que es nega a caminar més|Gehiago ibili nahi ez duen gamelu bat
relevo:Engade algo que levaría á cabalgata|Añade algo que llevaría a la cabalgata|Afegeix-hi una cosa que portaria a la cavalcada|Gehitu kabalkadara eramango lukeen zerbait`,
voda:`
quen:Quen acaba coa gravata na cabeza?|¿Quién acaba con la corbata en la cabeza?|Qui acaba amb la corbata al cap?|Nork amaitzen du gorbata buruan duela?
quen:Quen chora antes de que entren os noivos?|¿Quién llora antes de que entren los novios?|Qui plora abans que entrin els nuvis?|Nork egiten du negar ezkongaiak sartu aurretik?
quen:Quen garda os canapés no bolso?|¿Quién se guarda los canapés en el bolso?|Qui es guarda els canapès a la bossa?|Nork gordetzen ditu kanapeak poltsan?
quen:Quen daría un discurso de vinte minutos sen que llo pidan?|¿Quién daría un discurso de veinte minutos sin que se lo pidan?|Qui faria un discurs de vint minuts sense que li ho demanin?|Nork emango luke hogei minutuko hitzaldia inork eskatu gabe?
quen:Quen iría de branco sen ser a voda súa?|¿Quién iría de blanco sin ser su boda?|Qui aniria de blanc sense ser el seu casament?|Nor joango litzateke zuriz bere ezkontza izan gabe?
parella:Que dúas persoas casarían en Las Vegas por unha aposta?|¿Qué dos personas se casarían en Las Vegas por una apuesta?|Quines dues persones es casarien a Las Vegas per una aposta?|Zein bi pertsona ezkonduko lirateke Las Vegasen apustu batengatik?
dilema:Barra libre / Cea de sete pratos|Barra libre / Cena de siete platos|Barra lliure / Sopar de set plats|Barra librea / Zazpi plateretako afaria
dilema:Voda de trescentas persoas / Voda de dúas e un can|Boda de trescientas personas / Boda de dos y un perro|Casament de tres-centes persones / Casament de dues i un gos|Hirurehun laguneko ezkontza / Bi lagun eta txakur bat
escala:Canto baila nunha voda?|¿Cuánto baila en una boda?|Quant balla en un casament?|Zenbat dantzatzen du ezkontza batean?
escala:Canto sabe comportarse nunha mesa elegante?|¿Cuánto sabe comportarse en una mesa elegante?|Quant sap comportar-se en una taula elegant?|Zenbateraino daki portatzen mahai dotore batean?
cantos:Fun a unha voda sen saber o nome dun dos noivos|Fui a una boda sin saber el nombre de uno de los novios|Vaig anar a un casament sense saber el nom d'un dels nuvis|Ezkontza batera joan nintzen ezkongai baten izena jakin gabe
cantos:Critiquei un vestido e despois saudei con dous bicos a quen o levaba|Critiqué un vestido y después saludé con dos besos a quien lo llevaba|Vaig criticar un vestit i després vaig fer dos petons a qui el portava|Soineko bat kritikatu eta gero bi musu eman nizkion zeramanari
trola:A canción coa que entraría á súa voda|La canción con la que entraría a su boda|La cançó amb què entraria al seu casament|Bere ezkontzara sartzeko aukeratuko lukeen abestia
autor:O regalo de voda que farías se ninguén soubese que é teu|El regalo de boda que harías si nadie supiera que es tuyo|El regal de casament que faries si ningú sabés que és teu|Egingo zenukeen ezkontza-oparia, inork zurea dela jakingo ez balu
titular:O que di no micrófono antes de que llo quiten|Lo que dice en el micrófono antes de que se lo quiten|El que diu al micròfon abans que li prenguin|Mikrofonoan dioena kendu aurretik
cara:O fotógrafo di «naturais»|El fotógrafo dice «naturales»|El fotògraf diu «naturals»|Argazkilariak «natural» esan du
cara:Sentáronte coa túa ex parella|Te han sentado con tu expareja|T'han assegut amb la teva exparella|Zure bikotekide ohiarekin eseri zaituzte
reto:Fai un brinde polos noivos que non coñeces|Haz un brindis por los novios a los que no conoces|Fes un brindis pels nuvis que no coneixes|Egin topa ezagutzen ez dituzun ezkongaien alde
tieu:Quen dos dous casaría antes sen pensalo?|¿Quién de los dos se casaría antes sin pensarlo?|Qui dels dos es casaria abans sense pensar-s'ho?|Bietatik nor ezkonduko litzateke lehenago pentsatu gabe?
telepa:Unha canción que soa en todas as vodas|Una canción que suena en todas las bodas|Una cançó que sona a tots els casaments|Ezkontza guztietan entzuten den abesti bat
orde:Por orde de quen aguanta máis na pista de baile|Por orden de quién aguanta más en la pista de baile|Per ordre de qui aguanta més a la pista de ball|Dantzalekuan gehien irauten duenetik gutxien irauten duenera
partir:Páganche a voda dos teus soños, pero…|Te pagan la boda de tus sueños, pero…|Et paguen el casament dels teus somnis, però…|Ametsetako ezkontza ordaintzen dizute, baina…
palabra:O ramo da noiva|El ramo de la novia|El ram de la núvia|Emaztegaiaren lore-sorta
palabra:A mesa dos nenos|La mesa de los niños|La taula dels nens|Umeen mahaia
son:O trompetista da orquestra ás seis da mañá|El trompetista de la orquesta a las seis de la mañana|El trompetista de l'orquestra a les sis del matí|Orkestrako tronpeta-jolea goizeko seietan`,
bar:`
quen:Quen desaparece cando chega a conta?|¿Quién desaparece cuando llega la cuenta?|Qui desapareix quan arriba el compte?|Nor desagertzen da kontua iristean?
quen:Quen di «a última» cinco veces?|¿Quién dice «la última» cinco veces?|Qui diu «l'última» cinc vegades?|Nork esaten du «azkena» bost aldiz?
quen:Quen acaba falando cun descoñecido na barra?|¿Quién acaba hablando con un desconocido en la barra?|Qui acaba parlant amb un desconegut a la barra?|Nork amaitzen du barran ezezagun batekin hizketan?
quen:Quen pide unha auga da billa e queda tres horas?|¿Quién pide un vaso de agua y se queda tres horas?|Qui demana un got d'aigua i s'hi queda tres hores?|Nork eskatzen du baso bat ur eta geratzen da hiru orduz?
quen:Quen lle chama polo nome ao camareiro de todos os bares?|¿Quién llama por su nombre al camarero de todos los bares?|Qui crida pel nom el cambrer de tots els bars?|Nork deitzen die izenez taberna guztietako zerbitzariei?
parella:Que dúas persoas amañarían o mundo nunha servilleta?|¿Qué dos personas arreglarían el mundo en una servilleta?|Quines dues persones arreglarien el món en un tovalló?|Zein bi pertsonak konponduko lukete mundua paperezko zapi batean?
dilema:Cana / Viño|Caña / Vino|Canya / Vi|Zurito / Ardoa
dilema:Barra / Terraza|Barra / Terraza|Barra / Terrassa|Barra / Terraza
escala:Canto invita?|¿Cuánto invita?|Quant convida?|Zenbat gonbidatzen du?
escala:Canto fala cando leva dúas?|¿Cuánto habla cuando lleva dos?|Quant parla quan en porta dues?|Zenbat hitz egiten du bi edan ondoren?
cantos:Marchei dun bar sen pagar, aínda que fose sen querer|Me fui de un bar sin pagar, aunque fuera sin querer|Vaig marxar d'un bar sense pagar, encara que fos sense voler|Taberna batetik ordaindu gabe joan nintzen, nahi gabe bada ere
cantos:Entrei nun bar só para usar o baño|Entré en un bar solo para usar el baño|Vaig entrar en un bar només per fer servir el lavabo|Taberna batera komuna erabiltzera soilik sartu nintzen
trola:O que pide cando ninguén o ve|Lo que pide cuando nadie le ve|El que demana quan ningú no el veu|Inork ikusten ez duenean eskatzen duena
autor:O que lle contarías a un camareiro e non a un amigo|Lo que le contarías a un camarero y no a un amigo|El que explicaries a un cambrer i no a un amic|Zerbitzari bati kontatuko zeniokeena, baina ez lagun bati
titular:O que está escrito sobre esta persoa na porta do baño|Lo que hay escrito sobre esta persona en la puerta del baño|El que hi ha escrit sobre aquesta persona a la porta del lavabo|Pertsona honi buruz komuneko atean idatzita dagoena
cara:O pincho levaba algo que non recoñeces|El pincho llevaba algo que no reconoces|La tapa portava una cosa que no reconeixes|Pintxoak ezagutzen ez duzun zerbait zuen
cara:Invitas ti, e acaban de entrar dez máis|Invitas tú, y acaban de entrar diez más|Convides tu, i n'acaben d'entrar deu més|Zuk gonbidatzen duzu, eta beste hamar sartu berri dira
reto:Canta a carta de tapas dun bar sen respirar|Canta la carta de tapas de un bar sin respirar|Canta la carta de tapes d'un bar sense respirar|Esan taberna bateko pintxo guztiak arnasarik hartu gabe
tieu:Quen dos dous paga máis veces?|¿Quién de los dos paga más veces?|Qui dels dos paga més vegades?|Bietatik nork ordaintzen du gehiagotan?
telepa:Unha tapa|Una tapa|Una tapa|Pintxo bat
orde:De quen máis invita a quen menos|De quien más invita a quien menos|De qui més convida a qui menys|Gehien gonbidatzen duenetik gutxien gonbidatzen duenera
partir:Bebes gratis toda a vida, pero…|Bebes gratis toda la vida, pero…|Beus gratis tota la vida, però…|Bizitza osoan doan edango duzu, baina…
palabra:A tortilla|La tortilla|La truita|Tortilla
palabra:O futbolín|El futbolín|El futbolí|Futbolina
son:A cafeteira do bar quentando o leite|La cafetera del bar calentando la leche|La cafetera del bar escalfant la llet|Tabernako kafe-makina esnea berotzen
infil:Tapa / Ración|Tapa / Ración|Tapa / Ració|Pintxoa / Anoa`,
camping:`
quen:Quen non sabería montar a tenda nin coas instrucións?|¿Quién no sabría montar la tienda ni con las instrucciones?|Qui no sabria muntar la tenda ni amb les instruccions?|Nork ez luke jakingo kanpin-denda muntatzen ezta argibideekin ere?
quen:Quen ronca tanto que esperta a parcela do lado?|¿Quién ronca tanto que despierta a la parcela de al lado?|Qui ronca tant que desperta la parcel·la del costat?|Nork egiten du hainbeste zurrunga non ondoko partzela esnatzen duen?
quen:Quen leva secador ao monte?|¿Quién se lleva el secador al monte?|Qui s'emporta l'assecador a la muntanya?|Nork eramaten du ile-lehorgailua mendira?
quen:Quen contaría unha historia de medo e pasaría máis medo ca ninguén?|¿Quién contaría una historia de miedo y pasaría más miedo que nadie?|Qui explicaria una història de por i passaria més por que ningú?|Nork kontatuko luke beldurrezko istorio bat eta izango luke inork baino beldur handiagoa?
quen:Quen se fai amigo de todo o cámping en dúas horas?|¿Quién se hace amigo de todo el camping en dos horas?|Qui es fa amic de tot el càmping en dues hores?|Nor egiten da kanpin osoaren lagun bi ordutan?
parella:Que dúas persoas non poden compartir tenda?|¿Qué dos personas no pueden compartir tienda?|Quines dues persones no poden compartir tenda?|Zein bi pertsonak ezin dute denda partekatu?
dilema:Tenda / Caravana|Tienda / Caravana|Tenda / Caravana|Denda / Karabana
dilema:Mosquitos / Chuvia|Mosquitos / Lluvia|Mosquits / Pluja|Eltxoak / Euria
escala:Canto aguantaría sen ducha?|¿Cuánto aguantaría sin ducha?|Quant aguantaria sense dutxa?|Zenbat iraungo luke dutxarik gabe?
escala:Canto se orienta no monte?|¿Cuánto se orienta en el monte?|Quant s'orienta a la muntanya?|Zenbat orientatzen da mendian?
cantos:Fixen as miñas necesidades detrás dunha árbore|He hecho mis necesidades detrás de un árbol|He fet les meves necessitats darrere d'un arbre|Zuhaitz baten atzean egin ditut nire beharrak
cantos:Perdinme e non o recoñecín|Me perdí y no lo reconocí|Em vaig perdre i no ho vaig reconèixer|Galdu eta ez nuen aitortu
trola:O bicho que máis medo lle dá|El bicho que más miedo le da|La bestiola que més por li fa|Beldur gehien ematen dion zomorroa
autor:O máis raro que che pasou durmindo fóra da casa|Lo más raro que te ha pasado durmiendo fuera de casa|El més estrany que t'ha passat dormint fora de casa|Etxetik kanpo lo egitean gertatu zaizun gauzarik arraroena
titular:A reseña que deixa do cámping|La reseña que deja del camping|La ressenya que deixa del càmping|Kanpinari buruz uzten duen iritzia
cara:Hai algo dentro do saco, e move|Hay algo dentro del saco, y se mueve|Hi ha alguna cosa dins del sac, i es mou|Zerbait dago lozakuaren barruan, eta mugitzen ari da
cara:Sae a ducha fría e xa tes o xampú posto|Sale la ducha fría y ya tienes el champú puesto|Surt la dutxa freda i ja tens el xampú posat|Dutxa hotz atera da eta xanpua jarrita duzu
reto:Conta unha historia de medo de trinta segundos|Cuenta una historia de miedo de treinta segundos|Explica una història de por de trenta segons|Kontatu hogeita hamar segundoko beldurrezko istorio bat
tieu:Quen dos dous sairía a mirar o ruído?|¿Quién de los dos saldría a mirar el ruido?|Qui dels dos sortiria a mirar el soroll?|Bietatik nor irtengo litzateke zarata begiratzera?
telepa:Algo que sempre se esquece ao ir de cámping|Algo que siempre se olvida al ir de camping|Una cosa que sempre s'oblida en anar de càmping|Kanpinera joatean beti ahazten den zerbait
orde:Por orde de quen sobreviviría máis no monte|Por orden de quién sobreviviría más en el monte|Per ordre de qui sobreviuria més a la muntanya|Mendian gehien iraungo lukeenetik gutxien iraungo lukeenera
partir:Un mes no paraíso, pero…|Un mes en el paraíso, pero…|Un mes al paradís, però…|Hilabete paradisuan, baina…
palabra:A cantimplora|La cantimplora|La cantimplora|Kantinplora
palabra:O saco de durmir|El saco de dormir|El sac de dormir|Lozakua
son:Un mosquito ás tres da mañá|Un mosquito a las tres de la mañana|Un mosquit a les tres de la matinada|Eltxo bat goizeko hiruretan
pinta:Tres semanas perdido no monte|Tres semanas perdido en el monte|Tres setmanes perdut a la muntanya|Hiru aste mendian galduta`,
aula:`
quen:Quen se sentaba na última fila?|¿Quién se sentaba en la última fila?|Qui seia a l'última fila?|Nor esertzen zen azken ilaran?
quen:Quen lembraba os deberes cando a profe xa marchaba?|¿Quién recordaba los deberes cuando la profe ya se iba?|Qui recordava els deures quan la profe ja marxava?|Nork gogorarazten zituen etxeko lanak irakaslea bazihoanean?
quen:Quen copiaba mellor nos exames?|¿Quién copiaba mejor en los exámenes?|Qui copiava millor als exàmens?|Nork kopiatzen zuen hobeto azterketetan?
quen:Quen dixo «saíume fatal» e sacou un dez?|¿Quién dijo «me ha salido fatal» y sacó un diez?|Qui va dir «m'ha anat fatal» i va treure un deu?|Nork esan zuen «oso gaizki atera zait» eta atera zuen hamarra?
quen:Quen sería o terror dos substitutos?|¿Quién sería el terror de los sustitutos?|Qui seria el terror dels substituts?|Nor izango litzateke ordezkoen beldurra?
parella:Que dúas persoas non poderían sentar xuntas na aula?|¿Qué dos personas no podrían sentarse juntas en clase?|Quines dues persones no podrien seure juntes a classe?|Zein bi pertsona ezingo lirateke elkarrekin eseri ikasgelan?
dilema:Letras / Ciencias|Letras / Ciencias|Lletres / Ciències|Letrak / Zientziak
dilema:Exame oral / Exame escrito|Examen oral / Examen escrito|Examen oral / Examen escrit|Ahozko azterketa / Idatzizko azterketa
escala:Que nota lle poría a súa titora en comportamento?|¿Qué nota le pondría su tutora en comportamiento?|Quina nota li posaria la seva tutora en comportament?|Zer nota jarriko lioke tutoreak portaeran?
escala:Canto estudaba?|¿Cuánto estudiaba?|Quant estudiava?|Zenbat ikasten zuen?
cantos:Falsifiquei unha sinatura|He falsificado una firma|He falsificat una signatura|Sinadura bat faltsutu dut
cantos:Botáronme da aula algunha vez|Me han echado de clase alguna vez|M'han fet fora de classe alguna vegada|Noizbait bota naute ikasgelatik
trola:O alcume que tiña na escola|El mote que tenía en la escuela|El malnom que tenia a l'escola|Eskolan zuen ezizena
autor:A escusa máis tola que puxeches por non levar os deberes|La excusa más loca que pusiste por no llevar los deberes|L'excusa més boja que vas posar per no portar els deures|Etxeko lanak ez eramateagatik jarri zenuen aitzakiarik zoroena
titular:O que poñía o boletín de notas nas observacións|Lo que ponía el boletín de notas en las observaciones|El que deia el butlletí de notes a les observacions|Noten buletineko oharretan jartzen zuena
cara:Sácante á lousa e non sabes nada|Te sacan a la pizarra y no sabes nada|Et treuen a la pissarra i no saps res|Arbelera atera zaituzte eta ez dakizu ezer
cara:Estás copiando e pasa a profe|Estás copiando y pasa la profe|Estàs copiant i passa la profe|Kopiatzen ari zara eta irakaslea pasatu da
reto:Recita a táboa do sete, sen parar e sen fallar|Recita la tabla del siete, sin parar y sin fallar|Recita la taula del set, sense parar i sense fallar|Esan zazpiko taula, gelditu eta huts egin gabe
tieu:Quen dos dous sacaba mellores notas?|¿Quién de los dos sacaba mejores notas?|Qui dels dos treia millors notes?|Bietatik nork ateratzen zituen nota hobeak?
telepa:Algo que hai dentro dun estoxo|Algo que hay dentro de un estuche|Una cosa que hi ha dins d'un estoig|Estutxe baten barruan dagoen zerbait
orde:De mellor a peor comportamento na escola|De mejor a peor comportamiento en la escuela|De millor a pitjor comportament a l'escola|Eskolan hobekien portatzen zenetik okerren portatzen zenera
partir:Aprobas todo sen estudar, pero…|Apruebas todo sin estudiar, pero…|Ho aproves tot sense estudiar, però…|Dena gaindituko duzu ikasi gabe, baina…
palabra:A chuleta do exame|La chuleta del examen|La xuleta de l'examen|Azterketako txuleta
palabra:O recreo|El recreo|El pati|Jolastordua
son:O timbre do recreo|El timbre del recreo|El timbre del pati|Jolastorduko txirrina
infil:Mestre / Director|Maestro / Director|Mestre / Director|Maisua / Zuzendaria`,
asc:`
quen:Quen perde a calma aos dous minutos?|¿Quién pierde la calma a los dos minutos?|Qui perd la calma als dos minuts?|Nork galtzen du lasaitasuna bi minutura?
quen:Quen preme todos os botóns á vez?|¿Quién pulsa todos los botones a la vez?|Qui prem tots els botons alhora?|Nork sakatzen ditu botoi guztiak batera?
quen:A quen comeriamos primeiro?|¿A quién nos comeríamos primero?|A qui ens menjaríem primer?|Nor jango genuke lehenengo?
quen:Quen faría chistes malos ata que chegase o técnico?|¿Quién contaría chistes malos hasta que llegara el técnico?|Qui explicaria acudits dolents fins que arribés el tècnic?|Nork kontatuko lituzke txiste txarrak teknikaria iritsi arte?
quen:Quen leva no bolso algo que nos salvaría?|¿Quién lleva en el bolso algo que nos salvaría?|Qui porta a la bossa alguna cosa que ens salvaria?|Nork darama poltsan salbatuko gintuzkeen zerbait?
parella:Con que dúas persoas non quererías quedar aquí dentro, xuntas?|¿Con qué dos personas no querrías quedarte aquí dentro, juntas?|Amb quines dues persones no voldries quedar-te aquí dins, juntes?|Zein bi pertsonarekin ez zenuke hemen itxita geratu nahi, biak batera?
dilema:Falar do tempo / Silencio total|Hablar del tiempo / Silencio total|Parlar del temps / Silenci total|Eguraldiaz hitz egin / Isiltasun osoa
dilema:Oito andares a pé / Ascensor cun descoñecido que canta|Ocho pisos a pie / Ascensor con un desconocido que canta|Vuit pisos a peu / Ascensor amb un desconegut que canta|Zortzi solairu oinez / Igogailua kantari dabilen ezezagun batekin
escala:Canto lle agobian os sitios pechados?|¿Cuánto le agobian los sitios cerrados?|Quant l'angoixen els llocs tancats?|Zenbat larritzen dute leku itxiek?
escala:Canto serve nunha emerxencia?|¿Cuánto sirve en una emergencia?|Quant serveix en una emergència?|Zenbaterako balio du larrialdi batean?
cantos:Finxín falar por teléfono para non saudar a alguén|He fingido hablar por teléfono para no saludar a alguien|He fet veure que parlava per telèfon per no saludar algú|Telefonoz hitz egiten ari naizela itxuratu dut norbait ez agurtzeko
cantos:Pechei a porta do ascensor vendo que viña alguén|He cerrado la puerta del ascensor viendo que venía alguien|He tancat la porta de l'ascensor veient que venia algú|Igogailuko atea itxi dut norbait zetorrela ikusita
trola:O que fai no ascensor cando vai só|Lo que hace en el ascensor cuando no hay nadie más|El que fa a l'ascensor quan no hi ha ningú més|Igogailuan bakarrik doanean egiten duena
autor:O que confesarías se isto fose caer|Lo que confesarías si esto se fuera a caer|El que confessaries si això hagués de caure|Aitortuko zenukeena hau eroriko balitz
titular:A mensaxe que deixa no botón de emerxencia|El mensaje que deja en el botón de emergencia|El missatge que deixa al botó d'emergència|Larrialdietako botoian uzten duen mezua
cara:Alguén fixo algo, e cheira|Alguien ha hecho algo, y huele|Algú ha fet alguna cosa, i fa pudor|Norbaitek zerbait egin du, eta usaina dago
cara:Isto acaba de baixar medio metro de golpe|Esto acaba de bajar medio metro de golpe|Això acaba de baixar mig metre de cop|Hau metro erdi jaitsi da kolpetik
reto:Tranquiliza a todo o mundo facendo de música de ascensor|Tranquiliza a todo el mundo haciendo de música de ascensor|Tranquil·litza tothom fent de música d'ascensor|Lasaitu denak igogailuko musikarena eginez
tieu:Quen dos dous abriría a porta á forza?|¿Quién de los dos abriría la puerta a la fuerza?|Qui dels dos obriria la porta per força?|Bietatik nork irekiko luke atea indarrez?
telepa:Algo do que se fala nun ascensor|Algo de lo que se habla en un ascensor|Una cosa de què es parla en un ascensor|Igogailu batean hizpide den zerbait
orde:Por orde de quen mantería a calma|Por orden de quién mantendría la calma|Per ordre de qui mantindria la calma|Lasaitasunari gehien eutsiko lionetik gutxien eutsiko lionera
partir:Sacámoste de aquí agora mesmo, pero…|Te sacamos de aquí ahora mismo, pero…|Et traiem d'aquí ara mateix, però…|Oraintxe aterako zaitugu hemendik, baina…
palabra:O botón de emerxencia|El botón de emergencia|El botó d'emergència|Larrialdietako botoia
palabra:O espello|El espejo|El mirall|Ispilua
son:Un ascensor vello subindo con catro persoas de máis|Un ascensor viejo subiendo con cuatro personas de más|Un ascensor vell pujant amb quatre persones de més|Igogailu zahar bat igotzen, lau pertsona sobera dituela
relevo:Leva dez horas aquí dentro. Que se lle note|Lleva diez horas aquí dentro. Que se le note|Porta deu hores aquí dins. Que se li noti|Hamar ordu daramatza hemen barruan. Nabaritu dakiola`};
// k: nome do mp3 (fase_lugar_número); non depende de cantas preguntas haxa en datos.js
for(const lu in PLUG){const n={};PLUG[lu].trim().split('\n').forEach(l=>{const i=l.indexOf(':'),f=l.slice(0,i);n[f]=n[f]??0;BANCO[f].push({lu,k:f+'_'+lu+'_'+n[f]++,t:l.slice(i+1).split('|').map(x=>x.trim())})})}
