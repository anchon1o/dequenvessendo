# De quen vés sendo

Juego de fiesta para la tele con los móviles como mando. De 3 a 12 personas.

## Publicarlo (una sola vez)

1. En GitHub, crea un repositorio nuevo llamado `dequenvessendo`.
2. Pulsa **uploading an existing file** y arrastra todo lo que hay dentro de esta carpeta, incluidas las carpetas `lib` y `voces`.
3. Pulsa **Commit changes**.
4. En Vercel, pulsa **Add New → Project**, elige `dequenvessendo` y pulsa **Deploy**. No hay que tocar ningún ajuste.

No hay que crear tablas en Supabase: usa el proyecto `xogos` solo para pasar mensajes entre la tele y los móviles.

## Jugar

1. Abre la web en el ordenador conectado a la tele y pulsa **Esta pantalla é a tele**.
2. Cada persona escanea el QR con el móvil, pone su nombre y se hace un selfi o se dibuja.
3. La primera persona que entra elige tiempo, tipo de grupo y qué fases entran, y pulsa **Empezar**. Durante la partida tiene un botón de tres puntos para pausar, saltar o ir al final.

La pestaña de la tele tiene que quedarse abierta y a la vista: es la que lleva la partida.

Si la pestaña de la tele se recarga por error, sale el botón **Recuperar a partida**: sigue desde la fase en la que ibais.

## La voz

La vecina comenta por escrito. Solo habla si hay voces grabadas o si el navegador tiene una voz de ese mismo idioma: nunca lee gallego con voz castellana.

En gallego ya está grabada entera (carpeta `voces/gl`), con la voz sintética **Celtia** del Proxecto Nós (licencia Apache 2.0), algo más aguda y rápida. En castellano también (`voces/es`), con la voz sintética **Laura** de Aholab-HiTZ, de la Universidad del País Vasco (licencia Apache 2.0). Los mp3 los sirve Vercel: en Supabase no hay ningún audio. Los nombres de la gente no se oyen, solo se escriben.

Para cambiar una frase o añadir otras (también en `ca` o `eu`):

1. Abre `voces/guion-gl.txt`. Cada línea tiene el nombre del archivo y la frase que hay que grabar.
2. Guarda cada grabación con ese nombre, en mp3, dentro de `voces/gl/`.
3. Apunta los nombres (sin `.mp3`) en `voces/voces.js`. Por ejemplo: `gl:['fase_quen','quen_0']`.

## Preguntas propuestas por la gente

Se guardan en Supabase, proyecto `xogos`, tabla `dqvs_propostas`. Para aprobar una:

1. En Supabase abre `xogos` → **Table Editor** → `dqvs_propostas`.
2. En la fila que te guste, cambia `aprobada` a **true**. Puedes corregir el texto ahí mismo.
3. Saldrá en las partidas nuevas, en el idioma en que se escribió.

Las preguntas de `datos.js` que empiezan por `+` solo salen del 15 de diciembre al 7 de enero.

## Archivos

- `datos.js`: preguntas y textos en gallego, castellano, catalán y euskera. Una pregunta por línea.
- `tele.js`: fases, puntos y reparto del tiempo.
- `mobil.js`: pantallas del móvil y cámara.
- `pintar.js`: herramienta de pintar y pegatinas.
- `efectos.js`: espejos deformantes y filtros de la cámara.
- `arte.js`: ficha de estilo (`ESTILO`), objetos de cada fase, la vecina y los cores de cada fase.
- `voz.js`: la presentadora y sus comentarios.
- `rede.js`: conexión. Con `?local=1` funciona entre pestañas del mismo navegador, sin internet.
- `proba.js`: jugadores de mentira.

## Frases para gravar

As frases están en `voces/guion-gl.txt` (e `es`, `ca`, `eu`), unha por liña: `nome.mp3`, tabulador, texto. É o ficheiro que se lle pasa a Cabina. Os mp3 gravados súbense a `voces/gl` co mesmo nome.

## Misións
`misions.js` leva tres fases (En que punto?, Partir a mesa, Unha soa palabra) e a misión secreta: cada móbil recibe unha ao empezar (`misDar`), márcase no sobre da cabeceira e resólvese ao final (`misFin`). As frases están nos bancos `punto`, `partir`, `palabra` e `mision` de `datos.js`.

## Estética
Hai tres mundos: **Revista**, **Mesa** e **Concurso**. Cada fase vai nun deles (`MUNDO`, en `arte.js`) coa súa cor (`TOM`); quen crea a partida pode deixar a mestura ou fixar un só. O aspecto está en `temas.css`; `estilo.css` leva só a colocación das pezas. As tipografías van en `fontes/` (Archivo, Bricolage Grotesque e Bungee, todas con licenza OFL).

## Lugares
Cada partida pasa por un ou varios lugares (`LUG`, en `lugares.js`): catro de Nadal (o sorteo, Noiteboa, Fin de Ano e Reis) e cinco para todo o ano (a voda, o bar, o cámping, a aula e o ascensor). Cada un trae:

- a súa escena e un complemento para os retratos (`escenas.js`);
- as súas preguntas (`preguntas-lugares.js`, unha por liña; as novas, ao final do seu lugar);
- un imprevisto que só pasa alí (`e_*`, en `sitios.js`).

En Nadal (do 15 de decembro ao 7 de xaneiro) saen sós os de Nadal, primeiro os de data máis próxima. Quen crea a partida pode escoller outra cousa no móbil.

Os mp3 destas preguntas chámanse `fase_lugar_número` (por exemplo, `quen_voda_0`).

## Recordo
Ao rematar, cada móbil recibe un título propio e pode gardar un cartel coa súa cara, o posto e tres imaxes da noite (`recordos` e `cartel`, en `sitios.js`).

## Fotos da galería
En «Ensina iso» (`galeria.js`) cada móbil recibe tres peticións (un lugar, un animal, un prato…) e escolle como traer a imaxe: da galería, feita no momento, debuxada ou posta polo xogo (`imaxeXogo`). Ninguén ten que dar permisos para xogar, e se ninguén trae nada, pon o xogo as que falten. As preguntas (`GALE`) teñen que poder contestarse só mirando a imaxe, sen saber nada de quen a trouxo.

As fotos redúcense no móbil (así pérdense tamén a localización e os demais datos ocultos), van cifradas ata a tele e só están na memoria da partida: non entran no álbum que se garda, nin nos recordos, nin na copia para recuperar a partida.

## Cifrado
Todo o que vai entre móbiles e tele pasa por Supabase Realtime cifrado con AES-GCM (`rede.js`). A tele crea unha chave en cada partida e dálla a cada móbil cun intercambio ECDH; se a tele se recarga, os móbiles pídena outra vez sós.

## Cámara
`camara.js` leva tres fases: **Caza fotográfica** (saír buscar o que se pide coa cámara), **O espello** (unha persoa pon unha cara e o resto cópiaa) e **Ponlle letra** (textos para fotos que xa saíron nesa partida). En todas se pode pasar da cámara de diante á de atrás, usar os espellos e filtros de `efectos.js` ou debuxar en vez de facer a foto. As preguntas están nos bancos `cazaf` e `meme`, no mesmo ficheiro.
