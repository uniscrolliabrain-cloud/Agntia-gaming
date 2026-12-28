# Utensilios

Cada plantilla, script y prompt: qué es, dónde está, quién la usa, cuándo y cómo.

## Mando

### estudio

El mando: abre pedidos, busca, enseña el plan y revisa.

- **Dónde está:** `estudio.mjs`
- **Quién la usa:** todos
- **Cuándo:** siempre
- **Cómo:** `./estudio`
- **Sale:** La respuesta en pantalla
- **Probada:** Sí, con pruebas

### panel

Crea la página para verlo todo desde el móvil.

- **Dónde está:** `panel/`
- **Quién la usa:** Claude o el archivero
- **Cuándo:** Al cerrar el día o si cambia el plan
- **Cómo:** `./estudio panel salida/panel`
- **Sale:** Una carpeta con la página
- **Probada:** Sí

## Plantilla de Blender

### muneco

Fabrica un muñeco entero desde su ficha.

- **Dónde está:** `plantillas/blender/muneco.py`
- **Quién la usa:** modelador
- **Cuándo:** Al hacer cualquier personaje
- **Cómo:** `./estudio blender muneco plantillas/blender/ejemplos/tito.json salida/tito`
- **Sale:** Muñeco, versión lejana, archivo de Blender, 8 fotos y hoja
- **Probada:** Sí: Tito, Lola y Bruno

### vehiculo

Fabrica skate, patinete, bici, moto o quad.

- **Dónde está:** `plantillas/blender/vehiculo.py`
- **Quién la usa:** modelador-vehiculos
- **Cuándo:** Al hacer algo que se monta
- **Cómo:** `./estudio blender vehiculo plantillas/blender/ejemplos/bici.json salida/bici`
- **Sale:** Vehículo con ruedas sueltas y puntos de agarre
- **Probada:** Sí, los cinco

### objeto

Fabrica lavadora, tendedero, cocina, cesto o fregona.

- **Dónde está:** `plantillas/blender/objeto.py`
- **Quién la usa:** modelador
- **Cuándo:** Al hacer algo de casa que se usa
- **Cómo:** `./estudio blender objeto plantillas/blender/ejemplos/lavadora.json salida/lavadora`
- **Sale:** Objeto con partes que se mueven
- **Probada:** Sí, los cinco

### montar

Sube un muñeco a un vehículo y lo pone en marcha.

- **Dónde está:** `plantillas/blender/montar.py`
- **Quién la usa:** animador-vehiculos
- **Cuándo:** Con el muñeco y el vehículo ya hechos
- **Cómo:** `./estudio blender montar salida/tito/tito.glb salida/bici/bici.glb salida/bici-marcha.glb`
- **Sale:** El movimiento de ir en marcha
- **Probada:** Sí: dos muñecos en los cinco

### pasar-movimiento

Pasa un movimiento de fuera a nuestro cuerpo.

- **Dónde está:** `plantillas/blender/pasar-movimiento.py`
- **Quién la usa:** animador
- **Cuándo:** Al usar un movimiento de CMU, KayKit, Quaternius o Kimodo
- **Cómo:** `./estudio blender pasar-movimiento salida/tito/tito.glb origen.bvh salida/andar.glb --bucle --en-sitio --fotos`
- **Sale:** El movimiento, su velocidad y una tira de fotos
- **Probada:** Con KayKit y CMU. Con Quaternius y Kimodo, no

## Ayuda interna

### casa

Piezas comunes que usan las plantillas de Blender.

- **Dónde está:** `plantillas/blender/casa.py`
- **Quién la usa:** Nadie a mano: la usan las otras
- **Cuándo:** Solo se toca para cambiar el estilo de todos
- **Probada:** Sí

### kimodo-ajustes

Límites de memoria de Kimodo.

- **Dónde está:** `montaje/kimodo.yml`
- **Quién la usa:** Nadie a mano: lo usa su instalador
- **Probada:** La configuración es válida

### comun

Lo que comparten los instaladores.

- **Dónde está:** `montaje/instalar/_comun.sh`
- **Quién la usa:** Nadie a mano
- **Probada:** Sí

### lista-plantillas

Lista de plantillas que lee el buscador.

- **Dónde está:** `plantillas/plantillas.json`
- **Quién la usa:** archivero
- **Cuándo:** Al crear una plantilla nueva
- **Probada:** Sí

## Ficha

### ejemplos

Fichas de ejemplo: 3 muñecos, 5 vehículos y 5 objetos.

- **Dónde está:** `plantillas/blender/ejemplos/`
- **Quién la usa:** modelador
- **Cuándo:** Para copiar y cambiar
- **Cómo:** Copiar el archivo y cambiar valores
- **Sale:** Una ficha nueva
- **Probada:** Sí

### ficha

Ficha de un pedido cualquiera.

- **Dónde está:** `plantillas/ficha.md`
- **Quién la usa:** productor
- **Cuándo:** La copia el mando al abrir el pedido
- **Sale:** FICHA.md del pedido
- **Probada:** Sí

### ficha-muneco

Ficha de un personaje.

- **Dónde está:** `plantillas/ficha-muneco.md`
- **Quién la usa:** productor
- **Cuándo:** La copia el mando con la línea muñeco
- **Sale:** FICHA.md del pedido
- **Probada:** Sí

### ficha-corto

Ficha de una película.

- **Dónde está:** `plantillas/ficha-corto.md`
- **Quién la usa:** productor
- **Cuándo:** La copia el mando con la línea corto
- **Sale:** FICHA.md del pedido
- **Probada:** Sí

### ficha-pieza

Cómo se apunta una pieza nuestra.

- **Dónde está:** `plantillas/ficha-pieza.md`
- **Quién la usa:** archivero
- **Cuándo:** Con la pieza ya aprobada
- **Cómo:** Copiar la línea en mediateca/propias.json
- **Sale:** La pieza sale al buscar
- **Probada:** Sí

### ficha-toma

Cómo se apunta una foto, toma o vídeo.

- **Dónde está:** `plantillas/ficha-toma.md`
- **Quién la usa:** archivero
- **Cuándo:** Al guardar una toma buena
- **Cómo:** Copiar la línea en mediateca/producciones.json
- **Sale:** La toma sale en la mediateca
- **Probada:** Sí

### ficha-puesto

Molde para un puesto nuevo.

- **Dónde está:** `plantillas/puesto.md`
- **Quién la usa:** productor
- **Cuándo:** Cuando falte alguien en el equipo
- **Cómo:** Copiar a almacen/puestos
- **Sale:** Un puesto que se puede despertar
- **Probada:** Sí

### ficha-skill

Molde para una skill nueva.

- **Dónde está:** `plantillas/skill.md`
- **Quién la usa:** productor
- **Cuándo:** Cuando algo se repita tres veces
- **Cómo:** Copiar a almacen/skills
- **Sale:** Una skill que se puede despertar
- **Probada:** Sí

## Comprobador

### revisar-modelo

Mide un modelo y dice si cumple.

- **Dónde está:** `herramientas/revisar-modelo.mjs`
- **Quién la usa:** revisor
- **Cuándo:** Antes de aprobar cualquier pieza
- **Cómo:** `node herramientas/revisar-modelo.mjs salida/tito/tito.glb --tipo muneco`
- **Sale:** BIEN o la lista de fallos
- **Probada:** Sí

### blender-pruebas

Prueba todas las plantillas de una vez.

- **Dónde está:** `pruebas/blender.sh`
- **Quién la usa:** programador-juego
- **Cuándo:** Al cambiar una plantilla
- **Cómo:** `pruebas/blender.sh`
- **Sale:** BIEN en cada una. Tarda unos 7 minutos
- **Probada:** Sí

### estudio-pruebas

Prueba el mando y que todo cuadre.

- **Dónde está:** `pruebas/estudio.test.mjs`
- **Quién la usa:** Quien cambie el estudio
- **Cuándo:** Antes de subir cambios
- **Cómo:** `./estudio probar`
- **Sale:** Pruebas bien o mal
- **Probada:** Sí

## Instalador

### montar-todo

Instala todo en el servidor, en orden.

- **Dónde está:** `montaje/instalar/todo.sh`
- **Quién la usa:** Claude en el servidor
- **Cuándo:** Una vez, en la fase 1
- **Cómo:** `./estudio montar todo`
- **Sale:** La lista de lo que ha ido bien y mal
- **Probada:** Por partes

### montar-base

Crea las carpetas y mira qué hay.

- **Dónde está:** `montaje/instalar/base.sh`
- **Quién la usa:** Claude en el servidor
- **Cuándo:** Lo primero en el servidor
- **Cómo:** `./estudio montar base`
- **Sale:** Las carpetas del estudio
- **Probada:** Sí

### montar-movimientos

Baja CMU.

- **Dónde está:** `montaje/instalar/movimientos.sh`
- **Quién la usa:** Claude en el servidor
- **Cuándo:** Fase 1
- **Cómo:** `./estudio montar movimientos`
- **Sale:** 2.548 movimientos
- **Probada:** Sí

### montar-bocas

Instala HeadAudio y Rhubarb.

- **Dónde está:** `montaje/instalar/bocas.sh`
- **Quién la usa:** Claude en el servidor
- **Cuándo:** Fase 1
- **Cómo:** `./estudio montar bocas`
- **Sale:** Los dos programas
- **Probada:** Instala. Con voz en español, no

### montar-efectos

Instala el creador de efectos de sonido.

- **Dónde está:** `montaje/instalar/efectos-ia.sh`
- **Quién la usa:** Claude en el servidor
- **Cuándo:** Fase 1
- **Cómo:** `./estudio montar efectos-ia`
- **Sale:** El programa
- **Probada:** No

### montar-kimodo

Instala el creador de movimientos.

- **Dónde está:** `montaje/instalar/kimodo.sh`
- **Quién la usa:** Claude en el servidor
- **Cuándo:** Fase 1, al final
- **Cómo:** `./estudio montar kimodo`
- **Sale:** Kimodo encendido, solo dentro del servidor
- **Probada:** No

## Plantilla de sonido

### efecto

Crea un sonido escribiéndolo.

- **Dónde está:** `montaje/efecto.py`
- **Quién la usa:** sonidista
- **Cuándo:** Cuando no esté en Sonniss
- **Cómo:** Lo copia el instalador; te dice la orden al acabar
- **Sale:** Un WAV
- **Probada:** No

## Prompt

### 01-hoja-de-modelo

Prompt para sacar fotos por todos los lados.

- **Dónde está:** `prompts/01-hoja-de-modelo.md`
- **Quién la usa:** Alfonso
- **Cuándo:** Antes de hacer a una persona real
- **Cómo:** Pegar en tu IA de imágenes
- **Sale:** Tres hojas de referencia
- **Probada:** No

### 02-concurso-de-modelos

Prompt para comparar varias IA.

- **Dónde está:** `prompts/02-concurso-de-modelos.md`
- **Quién la usa:** Alfonso la pega a cada IA
- **Cuándo:** Al elegir quién modela
- **Cómo:** Pegar en una sesión nueva por modelo
- **Sale:** Una carpeta por modelo
- **Probada:** No

### 03-pieza-nueva

Prompt para pelo, ropa o complementos.

- **Dónde está:** `prompts/03-pieza-nueva.md`
- **Quién la usa:** modelador-pelo-ropa
- **Cuándo:** Cuando no esté en el armario
- **Cómo:** Rellenar los tres huecos y pegar
- **Sale:** Una opción nueva en la plantilla
- **Probada:** No

### 04-probar-movimientos

Prompt para ver qué movimientos valen.

- **Dónde está:** `prompts/04-probar-movimientos.md`
- **Quién la usa:** animador
- **Cuándo:** Fase 3
- **Cómo:** Pegar
- **Sale:** Lista de los que valen
- **Probada:** No

### 05-subir-fotos

Orden para mandar fotos o zips del móvil al servidor.

- **Dónde está:** `prompts/05-subir-fotos.md`
- **Quién la usa:** Alfonso
- **Cuándo:** Al tener las referencias o bajar un pack
- **Cómo:** Pegar en Termux
- **Sale:** Los archivos en el servidor
- **Probada:** No

### 06-gonzo

Prompt para que Gonzo lleve los pedidos.

- **Dónde está:** `prompts/06-gonzo.md`
- **Quién la usa:** productor
- **Cuándo:** Fase 10
- **Sale:** Gonzo de productor
- **Probada:** No

## De otro repo

### world

Mando del World Computer: baja, mide y fotografía packs.

- **Dónde está:** `agntia-world: infra/world-computer/world`
- **Quién la usa:** archivero
- **Cuándo:** Al traer un pack 3D
- **Cómo:** `world download · world import · world optimize`
- **Sale:** Piezas en la mediateca
- **Probada:** Sí, según sus pruebas

### blender-fotos

Cuatro fotos rápidas de un modelo.

- **Dónde está:** `agente: apps/computer/blender-fotos.py`
- **Quién la usa:** modelador
- **Cuándo:** Para mirar algo en Agntia Code
- **Cómo:** `blender-fotos pieza.glb fotos`
- **Sale:** 4 fotos
- **Probada:** Sí, según su documento

### rodaje

El plató dentro del juego.

- **Dónde está:** `agente: Gaming > Rodaje`
- **Quién la usa:** realizador
- **Cuándo:** Al rodar
- **Cómo:** Menú del juego
- **Sale:** Tomas
- **Probada:** En pantalla de ordenador; en tu móvil, no

### editor-video

El editor de vídeo de Agntia Code.

- **Dónde está:** `agente: Agntia Code > Vídeo`
- **Quién la usa:** montador
- **Cuándo:** Al montar
- **Cómo:** El + del chat
- **Sale:** Un vídeo
- **Probada:** Lo usas tú ya

## Pantalla

### estudio-creativo

Doce herramientas que manejáis igual la persona y el chat.

- **Dónde está:** `agente: apps/web/src/workspaces/code-v1/estudio/`
- **Quién la usa:** todos
- **Cuándo:** Para crear desde el móvil
- **Cómo:** Agntia Code, botón +, Estudio
- **Sale:** Archivos en la mediateca del Estudio
- **Probada:** Sí, el 27-12-2026

## Motor

### estudio-motor

Guarda proyectos, versiones, mediateca y cola, y tiene los mandos.

- **Dónde está:** `agente: apps/server/src/code/estudio/`
- **Quién la usa:** todos
- **Cuándo:** Solo, al usar el Estudio
- **Cómo:** ESTUDIO_ENABLED=1 en el puente de Agntia Code
- **Sale:** Proyectos y archivos
- **Probada:** Sí, el 27-12-2026

## Script

### estudio-obrero

Pinta imágenes, vídeos y sonido fuera del motor.

- **Dónde está:** `agente: apps/server/src/code/estudio/obrero.ts`
- **Quién la usa:** todos
- **Cuándo:** Al exportar
- **Cómo:** Lo lanza la cola
- **Sale:** PNG, JPG, MP4, WAV o MP3
- **Probada:** Sí, el 27-12-2026

## Script de Blender

### estudio-escena

Hace la foto de una escena con Blender.

- **Dónde está:** `agente: apps/server/src/code/estudio/taller/escena.py`
- **Quién la usa:** modelador
- **Cuándo:** Al tocar Foto con Blender
- **Cómo:** Lo lanza la cola
- **Sale:** PNG
- **Probada:** Sí, el 27-12-2026

<!-- Esta hoja la escribe «./estudio escribir». Cambia el .json, no esto. -->
