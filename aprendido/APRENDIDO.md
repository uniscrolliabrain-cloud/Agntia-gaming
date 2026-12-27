# Aprendido

Una línea por fallo resuelto. Se lee antes de empezar.

## Blender

- Dos caras justo a la misma distancia salen como manchas negras. Separa las piezas al menos un 1 %.
- Al unir piezas, los vértices van en el orden de las piezas: así se sabe cuáles son la boca y los ojos.
- Los GLB sin nombre de acción salen como «Animation». Exporta con el modo de acciones.
- Con la barba, la boca tiene que quedar por delante: mira siempre la foto «hablando».

## Movimientos

- En CMU el primer fotograma es una postura en T: se salta.
- CMU va a 120 imágenes por segundo; se baja a 30.
- CMU 79_02 («nadar») es una persona **de pie imitando** el gesto. Para nadar, usa `quaternius-1/Swim_Fwd_Loop`.
- CMU 126_10 («crol») sí está grabado tumbado y se pasa bien. Como el cuerpo mira al suelo, el rumbo de salida hay que colocarlo a mano.
- Buscar el corte con menos salto elige trozos parados. Hay que exigir que el trozo se mueva.
- Nuestros muñecos son anchos: hay que abrir los brazos unos 10 grados.
- `LeftLeg` es la pierna en CMU y el muslo en Kimodo.

## Trabajo

- Antes de escribir una prompt, mira si eso ya existe. El 27 de diciembre se dieron dos para cosas que ya estaban.
