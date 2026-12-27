# Cómo se usa cada cosa

| Clase | Formato | Para usarla en el juego | Para usarla en Blender | Cuidado |
|---|---|---|---|---|
| Edificios, naturaleza, objetos, casa, vehículos | GLB ligero | En Construir, por su nombre. En código, por su número (`id`) | Abrir el archivo de `recursos/optimized` | 1 unidad es 1 metro. No se copia el archivo al repo |
| Comida | GLB ligero | Igual. Muchas vienen en crudo, hecho y quemado | Igual | Úsalas en parejas para que se vea el cambio |
| Personajes | GLB con huesos | Hoy solo el catálogo. Los nuevos, en la fase 2 | `./estudio blender muneco` | Los huesos no cambian de nombre |
| Movimientos | GLB, BVH o FBX | Desde la fase 3 | `./estudio blender pasar-movimiento` | Primero pasan a nuestro cuerpo |
| Texturas | WebP: color, relieve, rugosidad y sombra | Con su ficha `.json` | Las cuatro imágenes | Una textura para varias piezas |
| Dibujos geométricos | WebP | Suelos, murales y portadas | Como textura | Son tuyos |
| Sonidos | OGG | El juego los pide por su número | — | Tres variantes en lo que se repite |
| Músicas cortas | OGG | Premio, misión, entrada | — | No sirven de fondo: duran segundos |
| Voces | Se crean al momento | Con las voces propias del servidor | WAV para cine | Mira la licencia de cada voz |

## Cómo se clasifica algo nuevo

1. **Clase:** qué es (Sonidos).
2. **Familia:** para qué sirve (Pasos).
3. **Nombre:** en español, corto, lo que buscarías.
4. **De dónde viene** y su **licencia**.
5. **Foto o escucha.** Sin eso nadie la usa.

## Cómo se da algo por acabado

- En la mediateca sale al buscar.
- Tiene foto, medidas y licencia.
- Lo que cubría se ha tachado en `faltan.json`.
