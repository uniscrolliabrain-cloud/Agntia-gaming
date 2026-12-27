---
name: muneco-base
description: "Crear o adaptar un muñeco de cuerpo gordito y cabeza grande en Blender sin pantalla."
---

# Muneco base

**Medidas del estilo de la casa** (muñeco de 1,75 m)
- Cabeza con pelo: un tercio de la altura. Tronco tan ancho como la cabeza.
- Brazos y piernas gruesos, de bloques con cantos redondeados y corte en codo, muñeca, rodilla y tobillo.
- Mano de bloque: pulgar suelto y los demás dedos juntos.

**Cómo**
1. Mira todas las referencias y di qué enseña cada una. Manda la de frente.
2. Constrúyelo de pie, con los brazos a 45 grados. La pose de acción se prueba al final.
3. Un script de Python lo hace entero desde cero. Piezas sueltas: cabeza, pelo, barba, ropa, pantalón, zapatos.
4. Materiales con estos nombres: `piel pelo ojos ropa1 ropa2 acento pantalon zapato suela`.
5. En Blender mira hacia -Y y pisa en Z=0; en el GLB queda mirando a +Z.
6. Fotos con `foto-de-modelo`, comparar con la referencia, corregir. Cuatro vueltas como mucho.

**Límites:** 15.000 triángulos, 2 MB, texturas de 1024. Versión lejana de 3.000 triángulos.

**Diseño propio:** no uses mallas, ropa ni paquetes de otros juegos.
