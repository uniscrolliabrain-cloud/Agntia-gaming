# Inventario del Estudio Creativo

Dónde está cada pieza, quién la usa, cuándo y cómo. El código está en el repo `agente`.

## Herramientas

| Herramienta | Pantalla | La usa | Cuándo | Cómo |
|---|---|---|---|---|
| Navegador | `estudio/mesas/Navegador.tsx` | Investigador y guionista | Buscar referencias | [Receta](COMO-SE-USA.md) |
| Motion | `estudio/mesas/Motion.tsx` | Animador | Títulos y anuncios cortos | [Receta](COMO-SE-USA.md) |
| Visor 3D | `estudio/mesas/Escena.tsx` | Modelador | Montar escenas y fotos | [Receta](COMO-SE-USA.md) |
| Personajes | `estudio/mesas/Personaje.tsx` | Modelador y animador | Hacer muñecos | [Receta](COMO-SE-USA.md) |
| Imagen | `estudio/mesas/Imagen.tsx` | Arte | Carteles y portadas | [Receta](COMO-SE-USA.md) |
| Música | `estudio/mesas/Musica.tsx` | Sonidista | Bases y melodías | [Receta](COMO-SE-USA.md) |
| Webs | `estudio/mesas/Web.tsx` | Programador | Páginas sueltas | [Receta](COMO-SE-USA.md) |
| Guion | `estudio/mesas/Guion.tsx` | Guionista | Antes de grabar | [Receta](COMO-SE-USA.md) |
| Pizarra | `estudio/mesas/Pizarra.tsx` | Diseño | Ordenar ideas | [Receta](COMO-SE-USA.md) |
| Sonido y voces | `estudio/mesas/Sonido.tsx` | Sonidista | Mezclas y locuciones | [Receta](COMO-SE-USA.md) |
| Kit de marca | `estudio/mesas/Marca.tsx` | Arte | Una vez por marca | [Receta](COMO-SE-USA.md) |
| Nodos | `estudio/mesas/Nodos.tsx` | Productor | Lo que se repite | [Receta](COMO-SE-USA.md) |

Las pantallas cuelgan de `apps/web/src/workspaces/code-v1/`.

## Piezas comunes

| Pieza | Dónde | Para qué | Cuándo corre |
|---|---|---|---|
| Panel y menú | `estudio/EstudioPanel.tsx` | Menú, mediateca y trabajos | Al abrir el Estudio |
| Botones y campos | `estudio/piezas.tsx`, `estudio/Ordena.tsx` | Los comparten las doce | Siempre |
| Visor | `estudio/visor.ts` | 3D y movimientos | Visor 3D y Personajes |
| Mandos | `apps/server/src/code/estudio/comandos.ts` | La lista de cada herramienta | Con cada botón y desde el chat |
| Almacén | `…/estudio/almacen.ts` | Proyectos, versiones y mediateca | Con cada cambio |
| Cola | `…/estudio/cola.ts` | Uno pesado a la vez, con tiempo y memoria | Al exportar |
| Obrero | `…/estudio/obrero.ts` | Pintar, montar vídeo y mezclar | Lo lanza la cola |
| Fotos 3D | `…/estudio/taller/escena.py` | Foto con Blender | Lo lanza la cola |
| Muñecos | `…/estudio/taller/muneco.py` y `casa.py` | Copia de nuestra plantilla | Al fabricar |
| Voces, dibujo y vídeo por IA | `apps/server/src/estudio-app.ts` | Lo que necesita llave, fuera del motor | Con el Estudio abierto |
| Dibujo, sonido, web y guion | `packages/domain/src/estudio/` | Lo que ves es lo que sale | En el móvil y en el servidor |
| Navegador aislado | `apps/worker/` | Chromium sin claves ni red interna | Navegador |

## Plantillas

| Plantilla | Dónde |
|---|---|
| Título, frase, oferta y cuenta atrás | Motion, `comandos.ts` |
| Bloques de web | Webs, `packages/domain/src/estudio/paginas.ts` |
| Muñeco | Personajes, `taller/muneco.py` |

## Medido en el servidor

| Trabajo | Tiempo | Memoria |
|---|---|---|
| Vídeo vertical de 3 segundos | 1,4 s | 581 MB |
| Foto rápida con Blender | 1,7 s | 587 MB |
| Foto con Blender, escena de prueba completa | 13,4 s | 1.090 MB |
| Fabricar un muñeco | 1,9 s | 301 MB |
| Imagen PNG | 0,3 s | 141 MB |
| Frase con voz nuestra | 0,9 s | Va aparte |

## Licencias, miradas en su fuente

| Programa | Licencia | Uso comercial |
|---|---|---|
| Blender | GPL. Lo que haces con él es tuyo | Sí |
| FFmpeg 5.1 de Debian | GPL. Se usa como programa aparte | Sí |
| Playwright y Chromium | Apache-2.0 y BSD | Sí |
| PlayCanvas | MIT | Sí |
| @napi-rs/canvas | MIT | Sí |
| Hono, Zod y tsx | MIT | Sí |
| Letras Manrope y Fraunces | OFL-1.1 | Sí |
