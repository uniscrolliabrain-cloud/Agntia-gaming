# Reglas de la casa

Para cualquier IA que trabaje aquí. Lee también el pedido que te toque.

**Qué es esto.** La fábrica de Agntia Gaming: cómo se hacen los juegos y las películas. El mundo (lugares, habitantes, canon) está en `agntia-world`. El código del juego está en `agente`. Las máquinas y los archivos pesados, en el World Computer.

## Antes de empezar

Lee `CONTROL.md` y ejecuta `./estudio plan`. Trabaja en un paso del plan; si lo que te piden no está, dilo y propón dónde va.

## Siempre

1. **Mira lo que hay antes de hacer nada:** `./estudio buscar`. Fabricar algo que ya existe es el peor fallo.
2. **Todo empieza con un pedido** (`./estudio pedido`) y se sigue con `./estudio siguiente`.
3. **Toca solo lo que tu puesto puede tocar.** Está en su ficha.
4. **Nadie aprueba su propio trabajo.** Revisa otro modelo.
5. **El «vale» es de Alfonso.** No lo escribas por él ni lo des por hecho. Se apunta con sus palabras.
6. **Mira tus fotos y tus vídeos** antes de decir que algo está bien.
7. **Di la verdad:** qué has probado, qué no y qué no quedó bien.
8. **Máximo cuatro vueltas.** Después, para y enséñalo.
9. **Apunta lo aprendido** en `aprendido/APRENDIDO.md`, en una línea.
10. **Nada sin dueño.** Un script, plantilla o prompt nuevo se apunta en `equipo/utensilios.json`: qué, dónde, quién, cuándo y cómo.
11. **Los `.json` mandan.** Las hojas de plan, mediateca, recetas y equipo las escribe `./estudio escribir`; no se tocan a mano.
12. Escribe en español sencillo.

## Nunca

- Subir aquí modelos, sonidos, vídeos, fotos, claves ni datos personales. **Este repo es público.**
- Poner caras, apellidos o datos de personas reales, y menos de menores.
- Usar algo sin su licencia mirada en la página oficial y apuntada en `mediateca/fuentes.json`.
- Copiar personajes, ropa o modelos de otros juegos o películas.
- Unir ramas, publicar o gastar dinero sin su sí.
- Encender los `hooks` de `almacen/estudio-49` sin leerlos: ejecutan programas de otro autor.

## Medidas que no se cambian

- 1 unidad = 1 metro. Pies en el suelo, origen entre los pies. En el GLB se mira a **+Z**.
- Huesos: los de `mediateca/esqueletos.json`. Bocas: las 15 `viseme_*`.
- Materiales: `piel pelo ojos boca ropa1 ropa2 acento pantalon zapato suela`.
- Muñeco: 15.000 triángulos y 2 MB; de lejos, 3.000. Vehículo: 8.000. Objeto: 4.000.

## Si cambias el estudio

`./estudio revisar` y `./estudio probar` tienen que salir bien antes de subir.
