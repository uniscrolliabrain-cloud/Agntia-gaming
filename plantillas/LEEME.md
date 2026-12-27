# Plantillas

Lo que ya funciona y se copia. Todas están probadas en Blender 4.5.18, el mismo de tu servidor.

| Orden | Qué hace |
|---|---|
| `./estudio blender muneco ficha.json salida/` | Muñeco con huesos, 15 bocas, 6 gestos, versión lejana y 8 fotos |
| `./estudio blender vehiculo ficha.json salida/` | Skate, patinete, bici, moto o quad, con ruedas sueltas y puntos de agarre |
| `./estudio blender objeto ficha.json salida/` | Lavadora, tendedero, cocina, cesto o fregona, con partes que se mueven |
| `./estudio blender montar muneco.glb bici.glb salida.glb` | Lo sube y hace el movimiento de ir en marcha |
| `./estudio blender pasar-movimiento muneco.glb origen.bvh salida.glb --bucle --en-sitio --fotos` | Pasa un movimiento de fuera a nuestro cuerpo |

Un muñeco es **un archivo pequeño**: mira [tito.json](blender/ejemplos/tito.json). Cambias el pelo, la ropa o la altura y sale otro.

**Lo que falta por hacer en ellas:** los pies en el suelo se colocan por altura, pero no se clavan; las manos no abren los dedos; la ropa va por bloques, sin tela que se mueva.

Fichas: [ficha.md](ficha.md) · [muñeco](ficha-muneco.md) · [corto](ficha-corto.md) · [pieza](ficha-pieza.md) · [toma](ficha-toma.md) · [puesto](puesto.md) · [skill](skill.md)
