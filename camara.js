/* Tres fases de cámara: Caza fotográfica (fotos no momento, coa cámara de diante ou a de atrás), O espello (copiar a cara doutra persoa) e Ponlle letra (textos para as fotos que saíron na partida).
   Quen non queira dar permiso de cámara pode debuxar en todas. As preguntas novas, ao final de cada lista. */
Object.assign(BANCO,{cazaf:bank(`
Algo vermello que non se coma|Algo rojo que no se coma|Alguna cosa vermella que no es mengi|Jaten ez den zerbait gorri
A cousa máis fea desta sala|La cosa más fea de esta sala|La cosa més lletja d'aquesta sala|Gela honetako gauzarik itsusiena
Algo que pareza unha cara|Algo que parezca una cara|Alguna cosa que sembli una cara|Aurpegi baten antza duen zerbait
Os zapatos con máis vida desta sala|Los zapatos con más vida de esta sala|Les sabates amb més vida d'aquesta sala|Gela honetako zapatarik ibilienak
Algo que leve aquí máis de dez anos|Algo que lleve aquí más de diez años|Alguna cosa que faci més de deu anys que és aquí|Hamar urte baino gehiago hemen daramatzan zerbait
A mellor sombra que saibas facer coas mans|La mejor sombra que sepas hacer con las manos|La millor ombra que sàpigues fer amb les mans|Eskuekin egiten dakizun itzalik onena
Algo tan de preto que non se saiba que é|Algo tan de cerca que no se sepa qué es|Alguna cosa tan de prop que no se sàpiga què és|Zer den jakin ezin den bezain gertutik ateratako zerbait
Algo que venderías agora mesmo|Algo que venderías ahora mismo|Alguna cosa que vendries ara mateix|Oraintxe salduko zenukeen zerbait
A portada do voso primeiro disco|La portada de vuestro primer disco|La portada del vostre primer disc|Zuen lehen diskoaren azala
Algo que pareza caro e non o sexa|Algo que parezca caro y no lo sea|Alguna cosa que sembli cara i no ho sigui|Garestia dirudien baina ez den zerbait
Unha obra de arte co que haxa enriba da mesa|Una obra de arte con lo que haya encima de la mesa|Una obra d'art amb el que hi hagi damunt la taula|Artelan bat mahai gainean dagoenarekin
A túa man facendo de animal|Tu mano haciendo de animal|La teva mà fent d'animal|Zure eskua animaliarena egiten
O obxecto máis inútil que teñas a man|El objeto más inútil que tengas a mano|L'objecte més inútil que tinguis a mà|Eskura duzun gauzarik alferrikakoena
A proba dun crime|La prueba de un crimen|La prova d'un crim|Krimen baten froga
Algo que só entenda esta xente|Algo que solo entienda esta gente|Alguna cosa que només entengui aquesta gent|Jende honek bakarrik ulertuko duen zerbait
Alguén da sala coma se fose unha estatua famosa|Alguien de la sala como si fuera una estatua famosa|Algú de la sala com si fos una estàtua famosa|Gelako norbait estatua ospetsu bat balitz bezala
O teu mellor perfil, visto desde abaixo|Tu mejor perfil, visto desde abajo|El teu millor perfil, vist des de baix|Zure profilik onena, behetik ikusita
Un recuncho que ninguén limpa|Un rincón que nadie limpia|Un racó que ningú no neteja|Inork garbitzen ez duen txoko bat
+O adorno con peor gusto da casa|El adorno con peor gusto de la casa|L'adorn amb més mal gust de la casa|Etxeko apaingarririk itsusiena
+O que quedou da cea|Lo que ha quedado de la cena|El que ha quedat del sopar|Afaritik geratu dena`),
meme:bank(`
Ponlle un pé de foto|Ponle un pie de foto|Posa-hi un peu de foto|Jarri argazki-oin bat
Que está a pasar aquí?|¿Qué está pasando aquí?|Què està passant aquí?|Zer gertatzen ari da hemen?
Isto está nun museo. Como se titula?|Esto está en un museo. ¿Cómo se titula?|Això és en un museu. Com es titula?|Hau museo batean dago. Zein da izenburua?
É a portada dun libro. Cal é o título?|Es la portada de un libro. ¿Cuál es el título?|És la portada d'un llibre. Quin és el títol?|Liburu baten azala da. Zein da izenburua?
O comentario da túa tía nesta foto|El comentario de tu tía en esta foto|El comentari de la teva tia en aquesta foto|Zure izebaren iruzkina argazki honetan
Isto é unha proba nun xuízo. De que se acusa?|Esto es una prueba en un juicio. ¿De qué se acusa?|Això és una prova en un judici. De què s'acusa?|Hau epaiketa bateko froga da. Zer leporatzen da?
O anuncio que levaría esta foto|El anuncio que llevaría esta foto|L'anunci que portaria aquesta foto|Argazki hau eramango lukeen iragarkia
Que pasou un segundo despois?|¿Qué pasó un segundo después?|Què va passar un segon després?|Zer gertatu zen segundo bat geroago?
O que dixo o fotógrafo ao vela|Lo que dijo el fotógrafo al verla|El que va dir el fotògraf en veure-la|Argazkilariak esan zuena ikustean
Remata: «A miña cara cando…»|Acaba: «Mi cara cuando…»|Acaba: «La meva cara quan…»|Amaitu: «Nire aurpegia … denean»
O titular do xornal con esta foto|El titular del periódico con esta foto|El titular del diari amb aquesta foto|Argazki honekin egunkariak jarriko lukeen titularra
A desculpa que acompaña esta foto|La disculpa que acompaña esta foto|La disculpa que acompanya aquesta foto|Argazki honekin batera doan barkamena`)});
Object.assign(FASES,{
cazaf:{n:['Caza fotográfica','Caza fotográfica','Cacera fotogràfica','Argazki-ehiza'],h:['Sae á caza co móbil e volve cunha foto do que se pide. Vótase a mellor.','Sal de caza con el móvil y vuelve con una foto de lo que se pide. Se vota la mejor.','Surt a caçar amb el mòbil i torna amb una foto del que es demana. Es vota la millor.','Irten ehizara mugikorrarekin eta ekarri eskatutakoaren argazkia. Onena bozkatzen da.']},
espello:{n:['O espello','El espejo','El mirall','Ispilua'],h:['Unha persoa pon unha cara. O resto cópiaa. Gaña quen a crave.','Una persona pone una cara. El resto la copia. Gana quien la clave.','Una persona fa una cara. La resta la copia. Guanya qui la clavi.','Pertsona batek aurpegi bat jartzen du. Besteek kopiatu. Ondoen egiten duenak irabazten du.']},
meme:{n:['Ponlle letra','Ponle letra','Posa-hi lletra','Jarri hitzak'],h:['Sae unha foto da partida. Escríbelle un texto e vótase o mellor.','Sale una foto de la partida. Escríbele un texto y se vota el mejor.','Surt una foto de la partida. Escriu-hi un text i es vota el millor.','Partidako argazki bat agertuko da. Idatzi testu bat eta onena bozkatzen da.']}});
Object.assign(TX,{
caT:['Atrás','Atrás','Darrere','Atzekoa'],caS:['Selfie','Selfi','Selfie','Selfie'],xirar:['Cambiar de cámara','Cambiar de cámara','Canviar de càmera','Aldatu kamera'],
esA:['Pon a túa cara máis difícil de copiar','Pon tu cara más difícil de copiar','Fes la teva cara més difícil de copiar','Jarri kopiatzeko zailena den aurpegia'],esW:['{n} está a poñer unha cara','{n} está poniendo una cara','{n} està fent una cara','{n} aurpegi bat jartzen ari da'],esB:['Copia esta cara','Copia esta cara','Copia aquesta cara','Kopiatu aurpegi hau'],esV:['Quen a cravou?','¿Quién la ha clavado?','Qui l\'ha clavada?','Nork egin du ondoen?'],
meP:['Foto da partida','Foto de la partida','Foto de la partida','Partidako argazkia']});
/*fin-datos*/
Object.assign(TOM,{cazaf:['#D94A12','#EE6B35','#8C2B05'],espello:['#6B2FB5','#8C52D6','#3F1673'],meme:['#C2185B','#DD4580','#780B37']});Object.assign(MUNDO,{cazaf:'a',espello:'c',meme:'a'});
NEED.foto.push('cazaf','espello');NEED.text.push('meme');Object.assign(DUR,{cazaf:n=>90+n*2.4,espello:n=>78+n*4.4,meme:n=>84});
Object.assign(OBX,{
cazaf:()=>chan+dt('M30 66h36l10-16h44l10 16h26c8 0 12 4 12 12v74c0 8-4 12-12 12H30c-8 0-12-4-12-12V78c0-8 4-12 12-12z',E.laranxa,E.laranxaS,-7,-6)+C(94,114,36,E.tinta)+C(92,112,28,'#BFE3F5')+C(92,112,14,E.tinta)+C(86,106,5,'#fff')+L('M92 66v20M92 138v20M46 112h20M118 112h20',E.ouro,6)+L('M152 132l30 34',E.madeiraP,14)+C(140,60,7,E.ouro),
espello:()=>chan+dt('M92 128h18l6 50q0 8-15 8t-15-8z',E.ouro,E.ouroS,-4,-3)+dt('M100 12c36 0 60 28 60 62s-24 62-60 62-60-28-60-62 24-62 60-62z',E.ouro,E.ouroS,-7,-6)+C(100,74,48,'#8FC3DC')+C(98,72,46,'#DDF3FA')+C(82,64,6,E.tinta)+C(118,64,6,E.tinta)+P('M76 86q24 6 48 0-6 24-24 24t-24-24z','#8E1429')+P('M90 100q10-8 20 0-2 10-10 10t-10-10z','#F0707E')+L('M72 52l16-8M112 44l16 8',E.madeiraP,5)+L('M66 60q4-18 18-26','#fff',6),
meme:()=>chan+`<g transform="rotate(-5 90 120)">${dt('M18 66h140v112H18z','#fff',E.cremaS,-6,-5)}${P('M28 76h118v66H28z','#7FD6E8')}${P('M28 142v-18l30-24 26 22 20-14 42 34z','#4E9B47')}${C(120,94,9,E.ouro)}${L('M34 160h80',E.tinta,7)}</g>`+dt('M96 14h78c8 0 12 5 12 12v38c0 8-4 12-12 12h-34l-20 22V76H96c-8 0-12-4-12-12V26c0-7 4-12 12-12z',E.rosa,E.rosaS,-6,-5)+L('M102 38h64M102 54h40',E.tinta,7)});
Object.assign(Tele.prototype,{
  async f_cazaf(){const q=this.L(this.q('cazaf')),on=this.on();this.show(this.title(q)+`<p class="lv">${tx('live')}</p><div class="wallp live" ${grella(on.length,1,17.5)}>${on.map(p=>`<div data-l="${p.id}">${this.photo(p.id)}</div>`).join('')}</div>`,'g');
    const pr=this.ask({f:'cazaf',kind:'photo',back:1,q},45,6000);this.onlive=(id,img)=>{const e=this.st.querySelector(`[data-l="${id}"] .im`);if(e)e.innerHTML=`<img src="${img}" alt="">`};const a=await pr;await this.gallery(q,Object.keys(a).filter(i=>a[i].v).map(i=>({by:[i],img:a[i].v,cap:q})))},
  async f_espello(){const p=this.subjSoft(),vivo=id=>(i,img)=>{const e=this.st.querySelector(id?`[data-l="${i}"] .im`:'.ft.big .im');if(e&&(id||i===p.id))e.innerHTML=`<img src="${img}" alt="">`};this.show(this.who(p,tx('esW',{n:p.n})).replace(/<p class="ab">.*?<\/p>/,''));
    const pr=this.ask({f:'espello',kind:'photo',q:tx('esA'),only:[p.id]},22,5000);this.onlive=vivo(0);let o=(await pr)[p.id]?.v;if(this.toEnd)return;if(!o)o=await imaxeXogo('pers');const on=this.on().filter(x=>x!==p),OR=(t='')=>`<div class="esp"><div class="esi">${this.pic(o,{r:-1.5,ar:'1',cap:this.nm(p.id)})}</div><div>${t}</div></div>`;
    this.show(OR(`<h1 class="q">${tx('esB')}</h1><div class="wallp live" ${grella(on.length,1,16,1.9,27)}>${on.map(x=>`<div data-l="${x.id}">${this.photo(x.id)}</div>`).join('')}</div>`),'c');const mi=await peq(o,300),imgs={};on.forEach(x=>imgs[x.id]=mi);
    const p2=this.ask({f:'espello',kind:'photo',q:tx('esB'),only:on.map(x=>x.id),imgs,ref:1},32,6000);this.onlive=vivo(1);const a=await p2,G=Object.keys(a).filter(i=>a[i].v).map(i=>({by:[i],img:a[i].v,cap:tx('esB')}));if(this.toEnd)return;if(G.length<2)return this.none();
    this.album.push({img:o,ar:'1',n:G.length,cap:p.n});for(const g of G){if(this.toEnd)return;if(this.skip)break;this.show(OR(`<div class="esi">${this.pic(g.img,{r:1.5,ar:'1',cap:this.nm(g.by[0])})}</div>`),'c');this.sfx('pop');await this.wait(G.length>7?1800:2300)}
    if(this.toEnd)return;this.add(p.id,G.length*20);await this.gallery(tx('esV'),G,true,false,true)},
  // textos para unha foto que xa saíu na partida; se aínda non hai, ponna o xogo
  async f_meme(){this.mem=this.mem||[];let F=this.album.filter(a=>a.img&&!a.pv&&!a.me&&!this.mem.includes(a.img.length)),img;if(F.length){F=mix(F).sort((x,y)=>(y.n||0)-(x.n||0)).slice(0,3);img=mix(F)[0].img;this.mem.push(img.length)}else img=await imaxeXogo(mix(Object.keys(GALE))[0]);
    const A=await encadra(img),q=this.L(this.q('meme')),g=await this.ga_t({q,m:F.length?tx('meP'):tx('gaW'),A,foto:(d,p)=>this.fotoG(A,F.length?tx('meP'):'',d,p)});if(g)this.album.push({img:A.img,me:1,ar:A.R.toFixed(3),n:3,cap:'«'+g.x+'» · '+this.p(g.by)?.n})}
});
