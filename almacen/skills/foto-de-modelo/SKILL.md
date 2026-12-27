---
name: foto-de-modelo
description: "Fotografiar un modelo siempre igual para poder compararlo. Úsala en cada vuelta."
---

# Foto de modelo

1. `blender-fotos modelo.glb fotos/` hace frente, tres cuartos, lado y espalda.
2. Para muñecos añade: cara de cerca, salto, sentado y corriendo.
3. Pon cada foto al lado de la referencia desde la misma vista.
4. Escribe lo que ves, no lo que esperabas ver: proporción, huecos, piezas que se atraviesan.
5. `node herramientas/revisar-modelo.mjs modelo.glb --tipo muneco` da triángulos, peso, huesos, bocas y materiales.
