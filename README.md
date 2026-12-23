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

Por defecto habla la voz del navegador: no ocupa nada y dice los nombres de la gente. La calidad depende del navegador y del ordenador. En gallego, prueba primero con Microsoft Edge; si no hay voz gallega instalada, lee una castellana.

Para poner voces grabadas:

1. Abre `voces/guion-gl.txt`. Cada línea tiene el nombre del archivo y la frase que hay que grabar.
2. Guarda cada grabación con ese nombre, en mp3, dentro de `voces/gl/`.
3. Apunta los nombres (sin `.mp3`) en `voces/voces.js`. Por ejemplo: `gl:['fase_quen','quen_0']`.

Se puede hacer poco a poco: lo que no esté grabado lo dice la voz del navegador. Si cambias el orden de las preguntas en `datos.js`, cambian los nombres de sus archivos: añade las nuevas siempre al final de su bloque.

## Archivos

- `datos.js`: preguntas y textos en gallego, castellano, catalán y euskera. Una pregunta por línea.
- `tele.js`: fases, puntos y reparto del tiempo.
- `mobil.js`: pantallas del móvil y cámara.
- `pintar.js`: herramienta de pintar.
- `voz.js`: la presentadora y sus comentarios.
- `rede.js`: conexión. Con `?local=1` funciona entre pestañas del mismo navegador, sin internet.
- `proba.js`: jugadores de mentira.
