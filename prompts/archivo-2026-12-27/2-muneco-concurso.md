# Muñeco desde cero (sustituida)

```
Haz con Blender headless el muñeco 3D de las imágenes de ~/munecos/referencias/.
Míralas TODAS primero y di qué enseña cada una. Si no puedes ver imágenes,
dilo y para.
Constrúyelo de pie, con los brazos separados 45 grados, como en la hoja de
4 vistas. Mide las proporciones en esa hoja y ponla de guía en la cámara de
frente, de perfil y de espalda. La imagen del salto es solo para probar la
postura al final. Si dos imágenes no coinciden, manda la de frente.
En cada vuelta compara tus fotos con la misma vista de la referencia.

Compites con otros modelos con esta misma prompt. Trabaja SOLO en
~/munecos/<tu-nombre-de-modelo>/ y no mires las otras carpetas.
No toques ningún repo ni subas nada a internet.

CÓMO ES
- Muñeco de juguete, 1,75 m. Cabeza grande: un tercio de la altura con el pelo.
- Tronco tan ancho como la cabeza. Brazos y piernas GORDOS, de bloques con los
  cantos redondeados y cortes en codo, muñeca, rodilla y tobillo.
- Manos de bloque: pulgar separado y los demás dedos juntos.
- (rasgos de la persona: van en su ficha privada)
- Diseño propio: no uses ni copies modelos de otros juegos.

TÉCNICA
- Un script de Python (muneco.py) que lo construye entero desde cero.
- Piezas separadas: cabeza, pelo, barba, ropa de arriba, corbata, pantalón y
  zapatos.
- Materiales: piel, pelo, ojos, ropa1, ropa2, acento, pantalon, zapato, suela.
- Esqueleto humano. Al doblar no se ven huecos ni se atraviesa la ropa.
- Formas de la cara: sonrisa, risa, sorpresa, serio, parpadeo izquierdo y
  derecho, boca abierta.
- Mira a +Z en el GLB, pies en el suelo, origen entre los pies, escala 1.
- Máximo 15.000 triángulos, texturas de 1024 y 2 MB. Versión lejana de 3.000.

FOTOS (iguales para todos)
- 1080x1350, fondo #ECE9F3, luz principal suave arriba a la izquierda, relleno
  a la derecha y sombra en el suelo. Cámara de 50 mm a 1,1 m de altura.
- Frente, tres cuartos, perfil, espalda, cara, salto, sentado y corriendo.
- Júntalas en hoja.png.

HAZ AL MENOS 4 VUELTAS: fotografía, mira, apunta lo peor y corrígelo.

ENTREGA: muneco.py, muneco.blend, muneco.glb, muneco-lejos.glb, las fotos,
hoja.png y notas.md.
```
