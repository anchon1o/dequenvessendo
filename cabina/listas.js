/* Catálogo de listas. Para engadir outra app: que teña no seu GitHub un voces/guion-gl.txt (e es, ca, eu)
   con unha liña por frase:  nome.mp3 <tabulador> texto. Despois copia un bloque destes e cambia os datos.
   grupos: [nome gl/es, prefixos dos ficheiros]. notas: que está pasando cando se oe esa frase (axuda a interpretala). */
const LISTAS=[{
 id:'dqvs',app:'De quen vés sendo',linguas:['gl','es','ca','eu'],
 url:'https://raw.githubusercontent.com/anchon1o/dequenvessendo/main/voces/guion-{l}.txt',
 grupos:[
  [['Comentarios da veciña','Comentarios de la vecina'],['entra','inicio','presa','una','empate','gana','nadie','todos','conta','colou','pillada','arte','letra','rango','final','fin','adeus','telep','notel','par','nopar','carre','apren'],1],
  [['Fases e premios','Fases y premios'],['fase','parte','premio']],
  [['Preguntas curtas','Preguntas cortas'],['quen','parella','dilema','escala','cantos','tieu']],
  [['Escribir e telepatía','Escribir y telepatía'],['trola','autor','titular','telepa']],
  [['Fotos e pintar','Fotos y pintar'],['cara','pinta','relevo','carrete']]],
 notas:{entra:['Entra alguén na partida','Entra alguien en la partida'],inicio:['Empeza a partida','Empieza la partida'],presa:['Quedan poucos segundos','Quedan pocos segundos'],una:['Votaron todos á mesma persoa','Han votado todos a la misma persona'],empate:['Hai empate','Hay empate'],gana:['Alguén sae o máis votado, para mal','Alguien sale el más votado, para mal'],nadie:['Non acertou ninguén','No ha acertado nadie'],todos:['Acertaron todos','Han acertado todos'],conta:['Confesión anónima','Confesión anónima'],colou:['Coou unha mentira','Ha colado una mentira'],pillada:['Descubriuse a verdade','Se ha descubierto la verdad'],arte:['Resultado dos debuxos ou fotos','Resultado de los dibujos o fotos'],letra:['Recoñeceron a quen escribiu','Han reconocido a quien escribió'],rango:['Vese a clasificación','Se ve la clasificación'],final:['Vai empezar a última fase','Va a empezar la última fase'],fin:['Acabou a partida','Ha acabado la partida'],adeus:['Última frase de todas','Última frase de todas'],telep:['Moitos escribiron o mesmo','Muchos han escrito lo mismo'],notel:['Cadaquén escribiu unha cousa','Cada cual ha escrito una cosa'],par:['A parella coincide','La pareja coincide'],nopar:['A parella non coincide','La pareja no coincide'],carre:['Sábese de quen é a foto','Se sabe de quién es la foto'],apren:['Resumo do que aprendemos','Resumen de lo que hemos aprendido'],fase:['Explicación dunha fase','Explicación de una fase'],parte:['Cadáver exquisito','Cadáver exquisito'],premio:['Entrega de premios','Entrega de premios']}
}];
