# Empieza aquí

## La idea

Tú pides. El estudio busca lo que ya hay, fabrica lo que falta, otro lo revisa y tú das el **vale**. Todo queda apuntado, así que lo siguiente sale antes y más barato.

## Tu día a día

```bash
./estudio pedido muneco "Un panadero gordito con gorro"
```

Te contesta con un texto. Se lo pegas a tu agente. Cuando acaba, él mismo te da el texto del siguiente, como en tu *treasure hunt*. Cuando hay algo que ver, para y espera tu vale.

- `./estudio estado` — cómo van todos los pedidos
- `./estudio buscar skate` — qué hay ya de eso
- `./estudio` — todo lo que sabe hacer

## Control

**Abre primero [CONTROL.md](CONTROL.md):** dónde estamos, qué te toca a ti, qué a los agentes y dónde está cada cosa.

| Es… | En la cocina | Aquí |
|---|---|---|
| Lo que se va a hacer | El menú | [planes/PLAN.md](planes/PLAN.md) |
| Cómo se trabaja | El orden del servicio | [planes/ORDEN-OPERACIONAL.md](planes/ORDEN-OPERACIONAL.md) |
| Dónde se prueba | El pase | [planes/PUNTOS-DE-CONTROL.md](planes/PUNTOS-DE-CONTROL.md) |
| Cómo está cada parte del juego | La carta | [planes/ASPECTOS.md](planes/ASPECTOS.md) |
| Con qué se hace | La despensa | [mediateca/MEDIATECA.md](mediateca/MEDIATECA.md) |
| Qué falta y qué se baja | La lista de la compra | [FALTAN](mediateca/FALTAN.md) y [DESCARGAS](mediateca/DESCARGAS.md) |
| Cómo se hace | El recetario | [recetas/RECETARIO.md](recetas/RECETARIO.md) |
| Quién lo hace | La brigada | [equipo/EQUIPO.md](equipo/EQUIPO.md) |
| Scripts, plantillas y prompts | Los utensilios | [equipo/UTENSILIOS.md](equipo/UTENSILIOS.md) |

Lo demás es el fondo: [departamentos](departamentos/), [almacén](almacen/LEEME.md), [líneas](pipelines/LEEME.md), [SOPs](sops/LEEME.md), [plantillas](plantillas/LEEME.md), [prompts](prompts/LEEME.md), [montaje](montaje/LEEME.md), [stack](STACK.md), [decisiones](decisiones/DECISIONES.md) y [aprendido](aprendido/APRENDIDO.md).

**Receta, línea y SOP no son lo mismo.** La línea es la cadena de puestos. La receta es esa línea con sus ingredientes, para un plato concreto. El SOP es una norma de la casa que vale para todas.

## Dormido y despierto

Está **todo** dentro. Despiertos hay 6 puestos y 10 skills, porque cada uno despierto ocupa sitio en la cabeza de la IA en cada conversación. Sacar otro es una orden:

```bash
./estudio puestos sonido
./estudio despertar sound-designer
./estudio despertar team-level --con-equipo
./estudio dormir todo
```

Un pedido no necesita que despiertes nada: cada paso ya le dice al agente qué ficha leer.

## Dónde va cada cosa

| Repo | Qué |
|---|---|
| **agntia-gaming** | Cómo se hace: este |
| **agntia-world** | El mundo: lugares, habitantes, canon y el World Computer |
| **agente** | La app donde se juega, se construye y se rueda |
