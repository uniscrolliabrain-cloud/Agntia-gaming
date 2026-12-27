---
name: optimizar
description: "Aligerar un modelo para el móvil sin que se note."
---

# Optimizar

1. `node herramientas/revisar-modelo.mjs pieza.glb` antes.
2. `gltf-transform optimize pieza.glb ligera.glb --compress meshopt --texture-compress webp --texture-size 1024`
3. Los nombres de huesos, bocas, puntos y materiales tienen que seguir igual.
4. Versión lejana con la quinta parte de triángulos.
5. Foto de antes y de después, una al lado de la otra.
