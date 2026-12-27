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

## Qué hay en cada sitio

| Carpeta | Qué es |
|---|---|
| [departamentos](departamentos/) | Los 12 departamentos, su regla y su gente |
| [almacen](almacen/LEEME.md) | Los 83 puestos y todas las skills, dormidos hasta que los llames |
| [pipelines](pipelines/LEEME.md) | Las 13 líneas: muñeco, vehículo, misión, corto… |
| [sops](sops/LEEME.md) | Cómo se hacen las cosas de la casa, paso a paso |
| [plantillas](plantillas/LEEME.md) | Lo que ya funciona y se copia: Blender y fichas |
| [prompts](prompts/LEEME.md) | Textos listos para pegar |
| [biblioteca](biblioteca/LEEME.md) | Con qué construimos, y sus licencias |
| [mediateca](mediateca/LEEME.md) | Lo que producimos: fotos, tomas y vídeos |
| [montaje](montaje/LEEME.md) | Instalar las herramientas en tu servidor |
| [planes](planes/PLAN.md) | Qué va primero y qué después |
| [decisiones](decisiones/DECISIONES.md) | Qué se decidió y por qué |
| [aprendido](aprendido/APRENDIDO.md) | Los fallos que ya no se repiten |
| [STACK.md](STACK.md) | Con qué herramienta se hace cada cosa |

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
