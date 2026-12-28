# Estudio Creativo · Plan

Doce herramientas dentro de Agntia Code que manejáis igual tú y el chat.

**Código:** repo `agente`, rama `feat/estudio-creativo`. **Papeles:** esta carpeta, misma rama en `agntia-gaming`.
Nada va a `main` ni se despliega sin el sí de Alfonso.

## Cómo está hecho

- **Un motor** junto al terminal y el vídeo: guarda proyectos, versiones, mediateca y trabajos.
- **Una lista de mandos por herramienta.** Los botones y el chat llaman a los mismos.
- **Un panel** abajo, con el chat arriba, igual que el de vídeo.
- **Los trabajos pesados van de uno en uno.** Se apunta el tiempo y la memoria de cada uno.
- **El navegador va en su propio contenedor**, sin claves y sin red interna.

## Pasos

| Paso | Qué | Dónde | Cuándo | Quién | Punto de control | Estado |
|---|---|---|---|---|---|---|
| 0 | Leer el código y escribir este plan | `agntia-gaming` | 27 dic | Productor | Plan subido | Hecho |
| 1 | Proyectos con versiones, mandos, cola y mediateca | `agente` · motor | 27 dic | Programador de herramientas | Pruebas del motor bien | Hecho |
| 2 | Panel, menú Estudio y piezas comunes | `agente` · pantalla | Después de 1 | Programador de herramientas | Fotos en móvil: vertical, girado, claro y oscuro | Hecho |
| 3 | Mediateca en pantalla | `agente` | Después de 2 | Archivero | Subir, ver licencia y dónde se usa | Hecho |
| 4 | 1 Navegador | `agente` · worker | En orden | Programador de herramientas + revisor | Navega, toca, escribe y captura; red interna cerrada | Hecho |
| 5 | 2 Motion graphics | `agente` | En orden | Animador + revisor | Sale un MP4 que se abre | Hecho |
| 6 | 3 Visor 3D | `agente` + Blender | En orden | Modelador + revisor | GLB en pantalla y foto de Blender | Hecho |
| 7 | 4 Personajes | `agente` + `muneco.py` | En orden | Modelador + animador | Muñeco nuevo, colores y movimiento | Hecho |
| 8 | 5 Imagen | `agente` | En orden | Arte + revisor | PNG con capas y recorte | Hecho |
| 9 | 6 Música | `agente` | En orden | Sonidista | WAV que suena | Hecho |
| 10 | 7 Webs | `agente` | En orden | Programador | HTML que se abre solo | Hecho |
| 11 | 8 Guion y storyboard | `agente` + vídeo | En orden | Guionista | Los planos llegan al editor de vídeo | Hecho |
| 12 | 9 Pizarra | `agente` | En orden | Diseño | Notas, fotos y líneas | Hecho |
| 13 | 10 Sonido y voces | `agente` + voz propia | En orden | Sonidista | Mezcla con una voz nuestra | Hecho |
| 14 | 11 Kit de marca | `agente` | En orden | Arte | Sus colores salen en las demás | Hecho |
| 15 | 12 Nodos | `agente` | En orden | Productor | Una receta corre entera | Hecho |
| 16 | Prueba entera con el chat y vista previa | servidor | Al final | Revisor | Alfonso la abre en su móvil | Chat probado. Falta la vista previa, con el sí de Alfonso |

## Por dónde seguir

**Punto exacto:** paso 16. Las doce herramientas están hechas y probadas en móvil simulado.

1. Alfonso da el sí a la vista previa. Se monta en la dirección de la antesala, con datos de prueba.
2. La prueba en su teléfono: micro, 3D y descargas.
3. Con su sí, se fusiona y se instala. Los pasos están en `docs/manual/ESTUDIO.md`, en el repo `agente`.
4. Después, la primera mejora de cada lista de [HERRAMIENTAS](HERRAMIENTAS.md).

**Dibujo y vídeo por IA:** Alfonso los eligió el 28 de diciembre. Cuestan dinero: no se prueban sin que él lo pida.

## Las hojas

- [Qué funciona y qué falta](HERRAMIENTAS.md)
- [Cómo se usa](COMO-SE-USA.md)
- [Inventario](INVENTARIO.md)
