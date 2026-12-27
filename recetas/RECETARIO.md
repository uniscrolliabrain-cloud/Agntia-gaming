# Recetario

Una receta dice qué hace falta, quién la cocina, en qué orden y cuándo está en su punto. ✔ tenemos el ingrediente · ✘ falta.

| Receta | Sale | ¿Se puede cocinar ya? |
|---|---|---|
| [Muñeco de una persona real](#muñeco-de-una-persona-real) | Un personaje que se le parece, con huesos y 15 bocas | Sí |
| [Vecino rápido](#vecino-rápido) | Un personaje inventado, sin gastar IA | Sí |
| [Movimiento que ya existe](#movimiento-que-ya-existe) | Una acción lista para cualquier muñeco | Faltan ingredientes |
| [Movimiento escrito](#movimiento-escrito) | Una acción que nadie ha grabado | Faltan ingredientes |
| [Skate](#skate) | Subir, empujar, girar, saltar y bajar | Faltan ingredientes |
| [Bici y patinete](#bici-y-patinete) | Pasear por el campus | Faltan ingredientes |
| [Moto y quad](#moto-y-quad) | Correr por el prado y llevar a otro | Faltan ingredientes |
| [Poner la lavadora y tender](#poner-la-lavadora-y-tender) | Una tarea entera, del cesto al tendedero | Faltan ingredientes |
| [Cocinar](#cocinar) | Un plato, de la nevera a la mesa | Faltan ingredientes |
| [Bucear](#bucear) | Bajar al fondo del lago y encontrar algo | Faltan ingredientes |
| [Objeto que funciona](#objeto-que-funciona) | Algo con partes que se mueven | Sí |
| [Efecto de sonido](#efecto-de-sonido) | Un sonido limpio, con tres variantes | Faltan ingredientes |
| [Ambiente de un lugar](#ambiente-de-un-lugar) | Que el sitio suene vivo | Faltan ingredientes |
| [Canción o música](#canción-o-música) | Música para un lugar, momento o película | Sí |
| [Voz y boca](#voz-y-boca) | Un personaje que habla y mueve la boca | Faltan ingredientes |
| [Lugar nuevo](#lugar-nuevo) | Un sitio que apetece recorrer | Sí |
| [Misión](#misión) | Una aventura de 3 a 7 pasos | Sí |
| [Corto de un minuto](#corto-de-un-minuto) | Una película hecha en el juego | Faltan ingredientes |
| [Traer un pack de fuera](#traer-un-pack-de-fuera) | Piezas nuevas en la mediateca | Sí |

## Muñeco de una persona real

**Sale:** Un personaje que se le parece, con huesos y 15 bocas. **Línea:** `./estudio pedido muneco "…"`

**Ingredientes**

- ✔ Fotos por los cuatro lados — lo pone alguien
- ✔ Cuerpo base
- ✔ Permiso de esa persona, o de su padre o madre — lo pone alguien

**Utensilios:** `01-hoja-de-modelo`, `05-subir-fotos`, `muneco`, `02-concurso-de-modelos`, `revisar-modelo`

**Equipo:** modelador, modelador-pelo-ropa, revisor, archivero

**Pasos**

1. Saca la hoja de modelo y súbela al servidor.
2. Rellena la ficha mirando las fotos.
3. Primera versión con la plantilla.
4. Compara y corrige lo que más se aleja: pelo, barba y cara primero.
5. Mide con el comprobador.
6. Vale de Alfonso, alta y al juego.

**En su punto:** Se le reconoce de lejos y de espaldas. La boca se ve al hablar. Sentado no se rompe.

**Se quema si:** La ficha y las fotos no van al repo mientras sea público.

## Vecino rápido

**Sale:** Un personaje inventado, sin gastar IA. **Línea:** `./estudio pedido muneco "…"`

**Ingredientes**

- ✔ Ficha de ejemplo
- ✔ Pelo, ropa y complementos del armario

**Utensilios:** `ejemplos`, `muneco`, `revisar-modelo`

**Equipo:** productor, modelador, revisor

**Pasos**

1. Copia una ficha de ejemplo.
2. Cambia altura, colores, pelo, ropa y complementos.
3. Lanza la plantilla.
4. Mira la hoja de fotos.
5. Vale, alta y al juego.

**En su punto:** Se distingue de los demás a diez metros.

**Se quema si:** Dos vecinos con el mismo pelo y ropa parecen el mismo.

## Movimiento que ya existe

**Sale:** Una acción lista para cualquier muñeco. **Línea:** `./estudio pedido movimiento "…"`

**Ingredientes**

- ✔ Movimientos de Quaternius
- ✘ Grabaciones reales — por bajar
- ✔ Un muñeco de la casa

**Utensilios:** `pasar-movimiento`, `revisar-modelo`

**Equipo:** animador, revisor

**Pasos**

1. Busca: ./estudio buscar bailar.
2. Pásalo al muñeco con --fotos.
3. Si se repite, añade --bucle --en-sitio.
4. Mira la tira: pies y brazos.
5. Vale y alta.

**En su punto:** Diez vueltas seguidas sin salto. Los pies no patinan.

**Se quema si:** Muchos de CMU son gente de pie imitando el gesto. Mira la foto antes de fiarte del nombre.

## Movimiento escrito

**Sale:** Una acción que nadie ha grabado. **Línea:** `./estudio pedido movimiento "…"`

**Ingredientes**

- ✘ Kimodo encendido — por bajar
- ✔ Un muñeco de la casa

**Utensilios:** `montar-kimodo`, `pasar-movimiento`

**Equipo:** animador, animador-vehiculos, animador-casa, revisor

**Pasos**

1. Escribe una sola acción en inglés, de 3 a 8 segundos.
2. Crea cuatro y elige mirando.
3. Pásalo al muñeco.
4. Lleva manos y pies al objeto.
5. Vale y alta.

**En su punto:** Se entiende qué hace sin ver el objeto.

**Se quema si:** Nadie ha probado Kimodo en tu servidor. Si no va, plan B: hacerlo a mano en Blender.

## Skate

**Sale:** Subir, empujar, girar, saltar y bajar. **Línea:** `./estudio pedido vehiculo "…"`

**Ingredientes**

- ✔ La tabla
- ✔ Ir en marcha
- ✘ Empujar, saltar y truco — falta
- ✘ Rampas — falta
- ✘ Sonido de ruedas — falta

**Utensilios:** `vehiculo`, `montar`, `pasar-movimiento`

**Equipo:** modelador-vehiculos, animador-vehiculos, sonidista, programador-juego, revisor

**Pasos**

1. Tabla con la plantilla.
2. Seis movimientos: subir, empujar, rodar, girar, saltar y bajar.
3. Manejo en la app, como las criaturas que ya se montan.
4. Sonido por velocidad.
5. Rampa de prueba en un mundo de prueba.

**En su punto:** Se lleva con un dedo y da gusto girar.

**Se quema si:** Si el salto depende de acertar el momento exacto, frustra.

## Bici y patinete

**Sale:** Pasear por el campus. **Línea:** `./estudio pedido vehiculo "…"`

**Ingredientes**

- ✔ Bici y patinete
- ✔ Pedalear
- ✘ Subir, girar, frenar y bajar — falta
- ✘ Freno y ruedas — falta

**Utensilios:** `vehiculo`, `montar`

**Equipo:** modelador-vehiculos, animador-vehiculos, programador-juego, revisor

**Pasos**

1. Vehículo con la plantilla.
2. Movimientos que faltan.
3. Manejo en la app.
4. Prueba con un muñeco alto y uno bajo.

**En su punto:** Los pies siguen a los pedales y se inclina al girar.

**Se quema si:** Cada talla de muñeco cambia el tamaño de la bici.

## Moto y quad

**Sale:** Correr por el prado y llevar a otro. **Línea:** `./estudio pedido vehiculo "…"`

**Ingredientes**

- ✔ Moto y quad
- ✔ Ir en marcha
- ✘ Subir, inclinarse y bajar — falta
- ✘ Motores — falta
- ✘ Polvo — falta

**Utensilios:** `vehiculo`, `montar`

**Equipo:** modelador-vehiculos, animador-vehiculos, sonidista, programador-juego, revisor

**Pasos**

1. Vehículos con la plantilla.
2. Movimientos que faltan.
3. Manejo: la moto se inclina, el quad no.
4. Asiento para dos.
5. Motor que sube con la velocidad.

**En su punto:** Van dos y ninguno atraviesa al otro.

**Se quema si:** A mucha velocidad el mundo tiene que cargar por delante.

## Poner la lavadora y tender

**Sale:** Una tarea entera, del cesto al tendedero. **Línea:** `./estudio pedido accion "…"`

**Ingredientes**

- ✔ Lavadora, tendedero y cesto
- ✔ Lavadora de repuesto
- ✘ Prendas sueltas — falta
- ✘ Manos que agarran — falta
- ✘ Lavar — falta
- ✘ Tender — falta
- ✘ Sonidos — falta

**Utensilios:** `objeto`, `pasar-movimiento`

**Equipo:** modelador, animador-casa, sonidista, programador-juego, revisor

**Pasos**

1. Objetos con la plantilla.
2. Escribe los pasos con segundo, mano y objeto.
3. Un movimiento por paso.
4. La lavadora recuerda si está vacía, llena o lista.
5. Pruébala cortándola a la mitad.

**En su punto:** Se entiende sin texto y se puede dejar a medias.

**Se quema si:** La mano que no toca la prenda.

## Cocinar

**Sale:** Un plato, de la nevera a la mesa. **Línea:** `./estudio pedido accion "…"`

**Ingredientes**

- ✔ Cocina con olla y cuchara
- ✔ Comida e ingredientes
- ✔ Menaje
- ✘ Remover, cortar y servir — falta
- ✘ Manos que agarran — falta
- ✘ Sartén y hervir — falta

**Utensilios:** `objeto`, `pasar-movimiento`

**Equipo:** modelador, animador-casa, sonidista, programador-juego, revisor

**Pasos**

1. Elige un solo plato.
2. Pasos: coger, cortar, echar, remover, probar y servir.
3. Cambia el ingrediente de crudo a hecho: ya hay modelos de los dos.
4. Vapor y sonido.
5. El vecino que lo prueba reacciona.

**En su punto:** Sale un plato que se puede dar a otro.

**Se quema si:** Empezar con cinco platos a la vez.

## Bucear

**Sale:** Bajar al fondo del lago y encontrar algo. **Línea:** `./estudio pedido lugar "…"`

**Ingredientes**

- ✔ Nadar
- ✘ Bajar y avanzar — falta
- ✘ Peces, algas y cofre — falta
- ✘ Equipo — falta
- ✘ Burbujas — falta
- ✘ Sonido bajo el agua — falta

**Utensilios:** `pasar-movimiento`, `muneco`

**Equipo:** modelador-lugares, animador, programador-juego, revisor

**Pasos**

1. Mide el fondo que ya tiene el lago.
2. Botón de bajar y subir, y aire que vuelve arriba.
3. Luz azul y niebla.
4. Un camino de cosas que ver.
5. Un cofre.

**En su punto:** Un niño baja, encuentra algo y sube sin que nadie le explique.

**Se quema si:** Quedarse sin aire no puede dar miedo ni castigar.

## Objeto que funciona

**Sale:** Algo con partes que se mueven. **Línea:** `./estudio pedido objeto "…"`

**Ingredientes**

- ✔ Una pieza parecida
- ✔ Plantilla

**Utensilios:** `objeto`, `revisar-modelo`

**Equipo:** modelador, revisor, archivero

**Pasos**

1. Busca primero.
2. Medidas reales.
3. Lo que se mueve, suelto y con su eje.
4. Puntos donde van las manos.
5. Fotos, medida, vale y alta.

**En su punto:** La puerta gira por la bisagra, no por el centro.

**Se quema si:** Hacer desde cero lo que ya está entre 1.485 piezas.

## Efecto de sonido

**Sale:** Un sonido limpio, con tres variantes. **Línea:** `./estudio pedido sonido "…"`

**Ingredientes**

- ✔ Kenney
- ✘ Sonniss — por bajar
- ✘ Sonido escrito — por bajar

**Utensilios:** `efecto`

**Equipo:** sonidista, mezclador, revisor

**Pasos**

1. Busca en Kenney, luego en Sonniss y, si no, créalo.
2. Recorta y empareja el volumen.
3. Tres variantes si se repite mucho.
4. Ficha con licencia.

**En su punto:** Se oye en el altavoz del móvil y no cansa a la décima vez.

**Se quema si:** Repartir archivos de Sonniss sueltos: su licencia no lo deja.

## Ambiente de un lugar

**Sale:** Que el sitio suene vivo. **Línea:** `./estudio pedido sonido "…"`

**Ingredientes**

- ✘ Lago, bosque y pueblo — falta
- ✘ Animales — falta
- ✘ Lluvia y viento — falta

**Utensilios:** ninguno especial

**Equipo:** sonidista, mezclador, revisor

**Pasos**

1. Base larga sin nada que llame la atención.
2. De cuatro a ocho sonidos sueltos al azar.
3. Versión de día, de noche y con lluvia.

**En su punto:** Cierras los ojos y sabes dónde estás.

**Se quema si:** Que tape las voces.

## Canción o música

**Sale:** Música para un lugar, momento o película. **Línea:** `./estudio pedido musica "…"`

**Ingredientes**

- ✔ Tu guitarra y tu voz — lo pone alguien
- ✔ ACE-Step 1.5 en su web
- ✔ Remates cortos

**Utensilios:** `ficha`

**Equipo:** compositor, mezclador, revisor

**Pasos**

1. Emoción, velocidad y duración.
2. Propuesta y vale.
3. Grabar o crear.
4. Volumen y bucle.
5. Ficha.

**En su punto:** Se puede oír media hora sin cansar.

**Se quema si:** Pedir que suene como un artista concreto.

## Voz y boca

**Sale:** Un personaje que habla y mueve la boca. **Línea:** `./estudio pedido corto "…"`

**Ingredientes**

- ✔ Voces propias
- ✔ Las 15 bocas
- ✘ Programas de boca — por bajar

**Utensilios:** `montar-bocas`

**Equipo:** director-voces, programador-juego, revisor

**Pasos**

1. Elige voz y mira su licencia.
2. Una frase por archivo.
3. En directo, HeadAudio. En cine, Rhubarb.
4. Mira «papá», «fútbol» y una frase larga.

**En su punto:** Con el sonido quitado parece que habla.

**Se quema si:** HeadAudio aprendió en inglés: hay que verlo en español.

## Lugar nuevo

**Sale:** Un sitio que apetece recorrer. **Línea:** `./estudio pedido lugar "…"`

**Ingredientes**

- ✔ Edificios
- ✔ Naturaleza
- ✔ Muebles
- ✔ Recetas de construcción

**Utensilios:** ninguno especial

**Equipo:** guionista-mundo, modelador-lugares, constructor, sonidista, probador-movil

**Pasos**

1. Qué es, quién vive y qué pasa.
2. Plano y vale.
3. Montarlo con lo que hay.
4. Fabricar solo lo que falte.
5. Recorrerlo a pie, en vehículo y desde dentro.

**En su punto:** Hay algo que ver al fondo y un secreto.

**Se quema si:** Puertas y techos bajos: la cámara se atasca.

## Misión

**Sale:** Una aventura de 3 a 7 pasos. **Línea:** `./estudio pedido mision "…"`

**Ingredientes**

- ✔ Lugares y vecinos que ya existen
- ✔ Voces — otra receta

**Utensilios:** `ficha`

**Equipo:** disenador-misiones, dialoguista, constructor, probador-peques

**Pasos**

1. Idea en una frase y vale.
2. Pasos con texto corto y pista.
3. Montarla en un mundo de prueba.
4. Que la juegue alguien sin ayuda.

**En su punto:** Quien juega sabe siempre qué toca.

**Se quema si:** Explicar demasiado.

## Corto de un minuto

**Sale:** Una película hecha en el juego. **Línea:** `./estudio pedido corto "…"`

**Ingredientes**

- ✘ Muñecos con movimientos — fase 3
- ✔ Voces y bocas — otra receta
- ✔ Decorado — otra receta
- ✔ Música — otra receta

**Utensilios:** `ficha-corto`, `rodaje`, `editor-video`, `ficha-toma`

**Equipo:** guionista-cine, realizador, director-foto, montador, mezclador, acabado, revisor

**Pasos**

1. Guion y vale.
2. Planos y vale.
3. Voces.
4. Decorado y cámaras.
5. Rodar tomas cortas.
6. Primer montaje y vale.
7. Sonido, color y títulos.

**En su punto:** Alguien que no lo conoce lo cuenta bien después de verlo.

**Se quema si:** Escribir escenas con cosas que el juego no sabe hacer.

## Traer un pack de fuera

**Sale:** Piezas nuevas en la mediateca. **Línea:** `./estudio pedido herramienta "…"`

**Ingredientes**

- ✔ El archivo — lo pone alguien
- ✔ Su licencia — lo pone alguien

**Utensilios:** `05-subir-fotos`, `world`

**Equipo:** archivero, revisor

**Pasos**

1. Licencia en la página oficial.
2. Subirlo a estudio/entrada.
3. Añadirlo a packs.json de agntia-world.
4. world import y world optimize.
5. Actualizar mediateca/piezas.json.
6. Quitarlo de faltan.json.

**En su punto:** Sale en ./estudio buscar con su foto y licencia.

**Se quema si:** World import rechaza los zips que no conoce: primero hay que darlos de alta.

## Recetas para construir sitios

Las once que ya había (bosque, cafetería, ciudad, tráfico, jornada…) siguen en `agntia-world/docs/claude/recetas`. No se copian aquí.

<!-- Esta hoja la escribe «./estudio escribir». Cambia el .json, no esto. -->
