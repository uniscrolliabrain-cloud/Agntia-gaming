# Plan de acción

✔ hecho · ▶ en marcha · ● se puede empezar · ○ espera a otro

Las fechas son una propuesta mía para tener un orden. Se mueven cuando tú digas; lo que manda es la puerta de cada fase.

## Fase 0 · Orden y control

**27–28 dic.** Saber qué hay, dónde está, quién lo usa y qué toca.

**Puerta:** Alfonso abre el panel y encuentra cualquier cosa sin preguntar.

### ✔ 0.1 · Montar el repo: departamentos, puestos, líneas y plantillas

- **Dónde:** agntia-gaming
- **Quién lo hace:** Claude, en este chat
- **Sale:** El repo entero
- **Hecho:** Pruebas bien, 27 dic

### ✔ 0.2 · Mediateca, inventario, recetas, equipo y plan

- **Dónde:** agntia-gaming
- **Quién lo hace:** Claude, en este chat
- **Sale:** Este plan y el panel
- **Hecho:** ./estudio revisar bien, 27 dic

### ● 0.3 · Leer el plan y decir qué cambia

- **Dónde:** Panel, en el móvil
- **Quién lo hace:** Alfonso
- **Quién da el vale:** Alfonso
- **Antes tiene que estar:** 0.2
- **Sale:** Tu vale o tus cambios
- **Se comprueba:** El orden de las fases es el tuyo

### ● 0.4 · Poner el repo en privado

- **Dónde:** GitHub, ajustes del repo
- **Quién lo hace:** Alfonso
- **Sale:** Candado en el repo
- **Se comprueba:** Sin sesión no se ve

## Fase 1 · La cocina en el servidor

**28 dic – 3 ene.** Herramientas puestas, despensa llena y el juego medido en tu móvil.

**Puerta:** Todo lo automático instalado, lo manual en su sitio y una medida real de fluidez.

En la hoja de ruta de `agntia-world` es P0.3.

### ● 1.1 · Copia de seguridad antes de tocar nada

- **Dónde:** Servidor
- **Quién lo hace:** Claude en el servidor
- **Con qué:** world backup
- **Sale:** Una copia nueva
- **Se comprueba:** La copia abre

### ○ 1.2 · Bajar el repo al servidor y crear las carpetas

- **Dónde:** Servidor
- **Quién lo hace:** Claude en el servidor
- **Con qué:** ./estudio montar base
- **Antes tiene que estar:** 1.1
- **Sale:** Las carpetas del estudio
- **Se comprueba:** Dice TODO BIEN

### ○ 1.3 · Instalar movimientos, bocas y efectos de sonido

- **Dónde:** Servidor
- **Quién lo hace:** Claude en el servidor
- **Con qué:** ./estudio montar movimientos · bocas · efectos-ia
- **Antes tiene que estar:** 1.2
- **Sale:** CMU, HeadAudio, Rhubarb y Stable Audio
- **Se comprueba:** Cada uno pasa su prueba de descargas.json

### ○ 1.4 · Bajar animales y texturas nuevas

- **Dónde:** Servidor y agntia-world
- **Quién lo hace:** Archivero
- **Quién lo revisa:** Revisor, otro modelo
- **Con qué:** receta traer-pack
- **Antes tiene que estar:** 1.2
- **Sale:** Piezas nuevas en la mediateca
- **Se comprueba:** Salen al buscar, con foto y licencia

### ○ 1.5 · Bajar lo que pide un botón

- **Dónde:** Tu móvil y el servidor
- **Quién lo hace:** Alfonso y el archivero
- **Con qué:** 05-subir-fotos
- **Antes tiene que estar:** 1.2
- **Sale:** KayKit, Sonniss y Quaternius Casa
- **Se comprueba:** Están en estudio/entrada

### ○ 1.6 · Probar Kimodo con skate, bici y cocinar

- **Dónde:** Servidor
- **Quién lo hace:** Animador
- **Quién da el vale:** Alfonso
- **Con qué:** ./estudio montar kimodo
- **Antes tiene que estar:** 1.3
- **Sale:** Tres vídeos y un sí o un no
- **Se comprueba:** ¿Se entiende el gesto? Si no, plan B: a mano

### ● 1.7 · Medir el juego en tu móvil, tal como está

- **Dónde:** Tu móvil
- **Quién lo hace:** Alfonso
- **Con qué:** Lista del archivo 1-probar-mandos
- **Sale:** Imágenes por segundo, calor y fallos
- **Se comprueba:** 30 minutos jugando

### ○ 1.8 · Probar la sala con dos móviles

- **Dónde:** Dos móviles
- **Quién lo hace:** Alfonso y la familia
- **Antes tiene que estar:** 1.7
- **Sale:** Qué va y qué no
- **Se comprueba:** Veros, hablar y construir a la vez

## Fase 2 · El primer muñeco dentro

**4–10 ene.** Ver el estilo nuevo en tu móvil y decidirlo.

**Puerta:** Tu muñeco anda por el lago en tu móvil y te gusta.

### ● 2.1 · Meter a Tito y a Lola en el juego, andando

- **Dónde:** agente, rama nueva
- **Quién lo hace:** Programador de juego
- **Quién lo revisa:** Revisor, otro modelo
- **Quién da el vale:** Alfonso
- **Con qué:** sop llevar-al-juego
- **Sale:** Rama, capturas y PR a antesala
- **Se comprueba:** Los dos andan y el juego no va peor que en 1.7

### ○ 2.2 · Verlos en tu móvil y decir qué cambia del estilo

- **Dónde:** Tu móvil
- **Quién lo hace:** Alfonso
- **Quién da el vale:** Alfonso
- **Antes tiene que estar:** 2.1
- **Sale:** Vale al estilo o cambios
- **Se comprueba:** Proporción, cara y tamaño

### ○ 2.3 · Guía de estilo de una página

- **Dónde:** agntia-gaming
- **Quién lo hace:** Director de arte
- **Quién da el vale:** Alfonso
- **Antes tiene que estar:** 2.2
- **Sale:** Colores, formas, sí y no
- **Se comprueba:** La entiende un agente nuevo

### ● 2.4 · Sacar tu hoja de modelo y subirla

- **Dónde:** Tu móvil
- **Quién lo hace:** Alfonso
- **Con qué:** 01-hoja-de-modelo
- **Sale:** Fotos por los cuatro lados, en el servidor
- **Se comprueba:** Las cuatro vistas son el mismo muñeco

### ○ 2.5 · Hacer tu muñeco, con concurso de modelos

- **Dónde:** Servidor
- **Quién lo hace:** Modelador
- **Quién lo revisa:** Revisor, otro modelo
- **Quién da el vale:** Alfonso
- **Con qué:** receta muneco-persona
- **Antes tiene que estar:** 1.2, 2.3, 2.4
- **Sale:** Tu muñeco y su hoja de fotos
- **Se comprueba:** Se te reconoce

### ○ 2.6 · Meter el tuyo en el juego

- **Dónde:** agente
- **Quién lo hace:** Programador de juego
- **Quién lo revisa:** Revisor, otro modelo
- **Quién da el vale:** Alfonso
- **Antes tiene que estar:** 2.5
- **Sale:** PR a antesala
- **Se comprueba:** Lo ves en tu móvil

## Fase 3 · Que se muevan

**11–17 ene.** Andar, correr, saltar, nadar y bailar con gracia.

**Puerta:** Moverse por el prado ya divierte.

### ○ 3.1 · Elegir los movimientos que valen

- **Dónde:** Servidor
- **Quién lo hace:** Animador
- **Quién da el vale:** Alfonso
- **Con qué:** 04-probar-movimientos
- **Antes tiene que estar:** 1.3, 1.5
- **Sale:** Lista con sí, recortar o no
- **Se comprueba:** Tiras de fotos miradas

### ○ 3.2 · Motor de movimientos en el juego, con mezcla suave

- **Dónde:** agente
- **Quién lo hace:** Programador de juego
- **Quién lo revisa:** Revisor, otro modelo
- **Quién da el vale:** Alfonso
- **Antes tiene que estar:** 2.1, 3.1
- **Sale:** PR a antesala
- **Se comprueba:** De andar a correr sin salto

### ○ 3.3 · Nadar tumbado, trepar y caer

- **Dónde:** agente
- **Quién lo hace:** Animador
- **Quién lo revisa:** Revisor, otro modelo
- **Con qué:** receta movimiento-hecho
- **Antes tiene que estar:** 3.2
- **Sale:** Movimientos en su sitio
- **Se comprueba:** El pie no patina

### ○ 3.4 · Pestaña Movimientos y Bailes en Personajes

- **Dónde:** agente
- **Quién lo hace:** Programador de juego
- **Quién lo revisa:** Revisor, otro modelo
- **Quién da el vale:** Alfonso
- **Antes tiene que estar:** 3.2
- **Sale:** Elegir cómo andas y bailas
- **Se comprueba:** Se cambia y se guarda

## Fase 4 · Toda la gente

**18–24 ene.** Que no quede ningún muñeco fino.

**Puerta:** El campus lleno de gente nueva y tu móvil sigue fluido.

### ○ 4.1 · Los muñecos de la familia

- **Dónde:** Servidor
- **Quién lo hace:** Modelador
- **Quién lo revisa:** Revisor, otro modelo
- **Quién da el vale:** Alfonso
- **Con qué:** receta muneco-persona
- **Antes tiene que estar:** 2.6
- **Sale:** Sus muñecos
- **Se comprueba:** Se les reconoce

### ○ 4.2 · Luna, Nico, Vera y Elia

- **Dónde:** Servidor
- **Quién lo hace:** Modelador
- **Quién lo revisa:** Revisor, otro modelo
- **Quién da el vale:** Alfonso
- **Con qué:** receta vecino-rapido
- **Antes tiene que estar:** 2.3
- **Sale:** Cuatro muñecos
- **Se comprueba:** Respetan lo que escribió cada uno de sí mismo

### ○ 4.3 · Los vecinos, cambiando solo la ficha

- **Dónde:** Servidor
- **Quién lo hace:** Modelador
- **Quién lo revisa:** Revisor, otro modelo
- **Con qué:** receta vecino-rapido
- **Antes tiene que estar:** 4.2
- **Sale:** Todos los vecinos
- **Se comprueba:** Se distinguen a diez metros

### ○ 4.4 · Ampliar el armario

- **Dónde:** Servidor
- **Quién lo hace:** Modelador de pelo y ropa
- **Quién lo revisa:** Revisor, otro modelo
- **Con qué:** 03-pieza-nueva
- **Antes tiene que estar:** 2.3
- **Sale:** Pelo, ropa y zapatos nuevos
- **Se comprueba:** Encajan en alto y bajo

### ○ 4.5 · Cambiarlos todos en el juego y medir

- **Dónde:** agente
- **Quién lo hace:** Programador de juego
- **Quién lo revisa:** Revisor, otro modelo
- **Quién da el vale:** Alfonso
- **Antes tiene que estar:** 4.1, 4.3, 3.2
- **Sale:** PR a antesala
- **Se comprueba:** Igual o mejor que en 1.7

## Fase 5 · Ruedas

**25–31 ene.** Skate, patinete, bici, moto y quad.

**Puerta:** Vas del campus al lago en skate y quieres repetir.

### ○ 5.1 · Skate entero: el sistema que usan todos

- **Dónde:** agente y servidor
- **Quién lo hace:** Animador de vehículos y programador
- **Quién lo revisa:** Revisor, otro modelo
- **Quién da el vale:** Alfonso
- **Con qué:** receta skate
- **Antes tiene que estar:** 3.2, 1.6
- **Sale:** Skate jugable
- **Se comprueba:** Subir, empujar, girar, saltar y bajar

### ○ 5.2 · Bici y patinete

- **Dónde:** agente y servidor
- **Quién lo hace:** Animador de vehículos
- **Quién lo revisa:** Revisor, otro modelo
- **Quién da el vale:** Alfonso
- **Con qué:** receta bici-patinete
- **Antes tiene que estar:** 5.1
- **Sale:** Los dos jugables
- **Se comprueba:** Los pies siguen a los pedales

### ○ 5.3 · Moto y quad

- **Dónde:** agente y servidor
- **Quién lo hace:** Animador de vehículos
- **Quién lo revisa:** Revisor, otro modelo
- **Quién da el vale:** Alfonso
- **Con qué:** receta moto-quad
- **Antes tiene que estar:** 5.1
- **Sale:** Los dos jugables, para dos
- **Se comprueba:** Nadie atraviesa a nadie

### ○ 5.4 · Parque de skate

- **Dónde:** Mundo de prueba
- **Quién lo hace:** Constructor
- **Quién da el vale:** Alfonso
- **Antes tiene que estar:** 5.1
- **Sale:** Rampas en el campus
- **Se comprueba:** La familia lo usa sola

## Fase 6 · Casa

**1–7 feb.** Tareas que tú y los vecinos sabéis hacer.

**Puerta:** Pones una lavadora, tiendes y un vecino hace lo mismo en su casa.

En la hoja de ruta de `agntia-world` es P1.3.

### ○ 6.1 · Manos que agarran

- **Dónde:** Servidor
- **Quién lo hace:** Esqueletos
- **Quién lo revisa:** Revisor, otro modelo
- **Antes tiene que estar:** 4.5
- **Sale:** Mano abierta y cerrada
- **Se comprueba:** Coge una cuchara sin atravesarla

### ○ 6.2 · La colada

- **Dónde:** agente y servidor
- **Quién lo hace:** Animador de casa y programador
- **Quién lo revisa:** Revisor, otro modelo
- **Quién da el vale:** Alfonso
- **Con qué:** receta colada
- **Antes tiene que estar:** 6.1
- **Sale:** Lavar y tender
- **Se comprueba:** Se puede dejar a medias

### ○ 6.3 · Un plato de cocina

- **Dónde:** agente y servidor
- **Quién lo hace:** Animador de casa y programador
- **Quién lo revisa:** Revisor, otro modelo
- **Quién da el vale:** Alfonso
- **Con qué:** receta cocinar
- **Antes tiene que estar:** 6.2
- **Sale:** Cocinar uno entero
- **Se comprueba:** El plato se puede dar a otro

### ○ 6.4 · Los vecinos usan lo mismo

- **Dónde:** agente
- **Quién lo hace:** Programador de juego
- **Quién lo revisa:** Revisor, otro modelo
- **Antes tiene que estar:** 6.3
- **Sale:** Vecinos con tareas
- **Se comprueba:** Coincide con la semana que escribieron

## Fase 7 · Bajo el agua

**8–14 feb.** Bucear en el lago.

**Puerta:** Alguien encuentra el cofre sin que le expliquen nada.

### ○ 7.1 · Peces, algas y cofre

- **Dónde:** Tu móvil y el servidor
- **Quién lo hace:** Alfonso y el archivero
- **Con qué:** receta traer-pack
- **Antes tiene que estar:** 1.5
- **Sale:** Vida para el fondo
- **Se comprueba:** Ligera y con licencia

### ○ 7.2 · Bajar, avanzar y subir, con equipo

- **Dónde:** agente y servidor
- **Quién lo hace:** Animador y programador
- **Quién lo revisa:** Revisor, otro modelo
- **Quién da el vale:** Alfonso
- **Con qué:** receta bucear
- **Antes tiene que estar:** 3.3
- **Sale:** Bucear
- **Se comprueba:** El aire no asusta

### ○ 7.3 · Luz, burbujas y salpicaduras

- **Dónde:** agente
- **Quién lo hace:** Especialista en PlayCanvas
- **Quién lo revisa:** Revisor, otro modelo
- **Antes tiene que estar:** 7.2
- **Sale:** Efectos
- **Se comprueba:** No baja la fluidez

### ○ 7.4 · El fondo con un camino y un tesoro

- **Dónde:** agente
- **Quién lo hace:** Modelador de lugares
- **Quién da el vale:** Alfonso
- **Antes tiene que estar:** 7.1, 7.3
- **Sale:** Un sitio que recorrer
- **Se comprueba:** La familia lo encuentra

## Fase 8 · Que suene y hable

**15–21 feb.** Sonido, música, voces y bocas.

**Puerta:** Con los ojos cerrados sabes dónde estás; con el sonido quitado se ve quién habla.

### ○ 8.1 · Efectos: motores, ruedas, agua y casa

- **Dónde:** Servidor
- **Quién lo hace:** Sonidista
- **Quién lo revisa:** Revisor, otro modelo
- **Con qué:** receta efecto
- **Antes tiene que estar:** 1.5
- **Sale:** Sonidos con ficha
- **Se comprueba:** Bien en el altavoz del móvil

### ○ 8.2 · Ambientes por lugar

- **Dónde:** agente
- **Quién lo hace:** Sonidista
- **Quién lo revisa:** Revisor, otro modelo
- **Quién da el vale:** Alfonso
- **Con qué:** receta ambiente
- **Antes tiene que estar:** 8.1
- **Sale:** Cinco ambientes
- **Se comprueba:** No tapan las voces

### ○ 8.3 · Voces y bocas en el juego

- **Dónde:** agente
- **Quién lo hace:** Director de voces y programador
- **Quién lo revisa:** Revisor, otro modelo
- **Quién da el vale:** Alfonso
- **Con qué:** receta voz-y-boca
- **Antes tiene que estar:** 4.5, 1.3
- **Sale:** Personajes que hablan
- **Se comprueba:** Se nota en español

### ● 8.4 · Música, con tu guitarra

- **Dónde:** Tu casa y el servidor
- **Quién lo hace:** Alfonso y el compositor
- **Quién da el vale:** Alfonso
- **Con qué:** receta cancion
- **Sale:** Una pista por lugar
- **Se comprueba:** Media hora sin cansar

## Fase 9 · La primera película

**22–28 feb.** Un corto de un minuto con toda la cadena.

**Puerta:** Alguien de fuera lo ve y lo cuenta bien.

En la hoja de ruta de `agntia-world` es P3.1.

### ○ 9.1 · Guion y planos

- **Dónde:** agntia-gaming
- **Quién lo hace:** Guionista de cine y realizador
- **Quién da el vale:** Alfonso
- **Con qué:** receta corto
- **Antes tiene que estar:** 3.4
- **Sale:** Guion y plan
- **Se comprueba:** Solo cosas que el juego ya hace

### ○ 9.2 · Rodar

- **Dónde:** Rodaje, en el juego
- **Quién lo hace:** Realizador
- **Quién da el vale:** Alfonso
- **Antes tiene que estar:** 9.1, 8.3
- **Sale:** Tomas buenas
- **Se comprueba:** Apuntadas en la mediateca

### ○ 9.3 · Montar, sonido y títulos

- **Dónde:** Agntia Code > Vídeo
- **Quién lo hace:** Montador y acabado
- **Quién lo revisa:** Revisor, otro modelo
- **Quién da el vale:** Alfonso
- **Antes tiene que estar:** 9.2
- **Sale:** El corto
- **Se comprueba:** En horizontal y en vertical

### ○ 9.4 · Una misión nueva para la familia

- **Dónde:** agente
- **Quién lo hace:** Diseñador de misiones
- **Quién da el vale:** Alfonso
- **Con qué:** receta mision
- **Antes tiene que estar:** 5.4
- **Sale:** Misión jugable
- **Se comprueba:** La acaban sin ayuda

## Fase 10 · La fábrica sola

**1–14 mar.** Pedírselo a Gonzo y que te llegue la foto.

**Puerta:** Pides un vecino por el chat, das un vale y aparece en el mundo.

En la hoja de ruta de `agntia-world` es P1.1.

### ○ 10.1 · Agntia Code abre pedidos y enseña fotos

- **Dónde:** agente
- **Quién lo hace:** Programador de juego
- **Quién lo revisa:** Revisor, otro modelo
- **Quién da el vale:** Alfonso
- **Antes tiene que estar:** 4.5
- **Sale:** El pedido dentro del chat
- **Se comprueba:** Se ve en el móvil

### ○ 10.2 · Gonzo de productor

- **Dónde:** agente
- **Quién lo hace:** Programador de juego
- **Quién lo revisa:** Revisor, otro modelo
- **Quién da el vale:** Alfonso
- **Con qué:** 06-gonzo
- **Antes tiene que estar:** 10.1
- **Sale:** Gonzo abre, reparte y enseña
- **Se comprueba:** No da vales por ti

### ○ 10.3 · Unir los catálogos de agntia-world y la mediateca

- **Dónde:** agntia-world y agntia-gaming
- **Quién lo hace:** Archivero
- **Quién lo revisa:** Revisor, otro modelo
- **Quién da el vale:** Alfonso
- **Antes tiene que estar:** 1.4
- **Sale:** Una sola lista
- **Se comprueba:** El comando world sigue igual

### ○ 10.4 · Decidir qué va después

- **Dónde:** Panel
- **Quién lo hace:** Alfonso
- **Quién da el vale:** Alfonso
- **Antes tiene que estar:** 9.3
- **Sale:** El plan siguiente
- **Se comprueba:** Se mira el futuro de agntia-world

<!-- Esta hoja la escribe «./estudio escribir». Cambia el .json, no esto. -->
