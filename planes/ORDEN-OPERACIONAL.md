# Orden operacional

Cómo se trabaja, de la mañana a la noche. El plan dice **qué**; esto dice **cómo**.

## El ciclo de cada cosa

| | Qué pasa | Quién | Dónde |
|---|---|---|---|
| 1 | Mira qué toca: `./estudio plan` | Jefe de cocina | agntia-gaming |
| 2 | Abre el pedido: `./estudio pedido …` | Productor | agntia-gaming/pedidos |
| 3 | Busca en la mediateca y rellena la ficha | Productor | FICHA.md |
| **A** | **La ficha.** Cuatro líneas y tu vale | Alfonso | Chat |
| 4 | Fabrica con la receta y los utensilios | El puesto que toque | Servidor |
| **B** | **La muestra.** La primera foto | Alfonso | Chat |
| 5 | Corrige, cuatro vueltas como mucho | El mismo puesto | Servidor |
| **C** | **La revisión.** Mide, mira y comprueba la licencia | Otro modelo | informes/ |
| 6 | Da de alta la pieza | Archivero | mediateca/propias.json |
| 7 | La mete en el juego, en una rama | Programador | agente, PR a antesala |
| **D** | **En el juego.** Capturas y tu móvil | Alfonso | Antesala |
| 8 | Cierra el paso y apunta lo aprendido | Jefe de cocina | plan y APRENDIDO.md |
| **E** | **La puerta,** al acabar la fase | Alfonso | Jugando |

Lo que se mira en cada punto está en [PUNTOS-DE-CONTROL.md](PUNTOS-DE-CONTROL.md).

## Un día

**Al abrir**

1. `./estudio plan`: qué te toca a ti y qué a los agentes.
2. Eliges como mucho **dos cosas a la vez**, que no toquen los mismos archivos.
3. Se reparte. Cada agente recibe su encargo escrito.

**Durante**

- Solo te paran en A, B y D. Lo demás se resuelve entre ellos.
- En el servidor, **una cosa pesada cada vez**: o Kimodo, o un render, o Blender con muchas piezas.
- En `agente`, una sola rama tocando el juego a la vez.

**Al cerrar**

1. Lo acabado se cierra con su prueba: `./estudio plan hecho 1.3 --prueba "…"`.
2. Lo aprendido, en una línea.
3. `./estudio revisar`, y se sube.
4. Se renueva el panel.

## Una semana

- **El primer día:** se mira la fase y sus ingredientes. Lo que falte se baja ya, antes de cocinar.
- **El último:** la puerta. Se juega. Si no pasa, la semana siguiente se arregla esa fase; no se empieza otra.

## Si algo va mal

| Pasa | Se hace |
|---|---|
| Un agente lleva cuatro vueltas | El pedido se para solo. Se cambia de modelo o se simplifica la ficha |
| Falta un ingrediente a mitad | Se apunta en `mediateca/faltan.json` y se sigue con otro paso |
| Una herramienta no va en el servidor | Plan B de la receta. No se pierde más de una tarde |
| Lo nuevo hace lento el juego | No se une. Primero se aligera |
| El servidor se llena | `world stop`, Kimodo apagado y se mira el disco |
| No sabes dónde está algo | `./estudio buscar`, o el panel |

## Quién puede cambiar qué

| | Lo cambia | Tú das el vale |
|---|---|---|
| El plan y las fechas | Jefe de cocina | Sí |
| La mediateca y las descargas | Archivero | No |
| Recetas y plantillas | Quien las use, con pruebas | Si cambia el estilo |
| El juego | Programador, en su rama | Sí, siempre |
