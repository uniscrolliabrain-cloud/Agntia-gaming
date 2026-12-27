#!/usr/bin/env node
// El mando del estudio. Sin instalar nada: solo Node 18 o más. `./estudio` enseña la ayuda.
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { crear } from './herramientas/control.mjs';

const RAIZ = process.env.ESTUDIO_RAIZ ?? dirname(fileURLToPath(import.meta.url));
const en = (...p) => join(RAIZ, ...p);
const leer = (p) => JSON.parse(readFileSync(en(p), 'utf8'));
const lista = (p) => (existsSync(en(p)) ? readdirSync(en(p)).filter((n) => !n.startsWith('.')).sort() : []);
const di = (...t) => console.log(...t);
const fuera = (t) => { console.error(t); process.exit(2); };
const plano = (t) => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const guardar = (p, o) => writeFileSync(en(p), `${JSON.stringify(o, null, 2)}\n`);
const hoy = () => new Date().toISOString().slice(0, 16).replace('T', ' ');
const dato = (texto, clave) => (texto.match(new RegExp(`^${clave}:\\s*"?(.*?)"?\\s*$`, 'm')) ?? [])[1] ?? '';

// ───────── Almacén: todo lo que hay, dormido o despierto
function almacen() {
  const uno = (tipo, casa, ruta, id) => { const t = readFileSync(en(ruta), 'utf8'); return { id, tipo, casa, ruta, que: dato(t, 'description'), texto: t }; };
  return [
    ...lista('almacen/puestos').filter((n) => n.endsWith('.md')).map((n) => uno('puesto', 'nuestro', `almacen/puestos/${n}`, n.slice(0, -3))),
    ...lista('almacen/skills').map((n) => uno('skill', 'nuestra', `almacen/skills/${n}/SKILL.md`, n)),
    ...lista('almacen/estudio-49/agents').filter((n) => n.endsWith('.md')).map((n) => uno('puesto', '49', `almacen/estudio-49/agents/${n}`, n.slice(0, -3))),
    ...lista('almacen/estudio-49/skills').filter((n) => existsSync(en('almacen/estudio-49/skills', n, 'SKILL.md'))).map((n) => uno('skill', '49', `almacen/estudio-49/skills/${n}/SKILL.md`, n)),
  ];
}
const sitio = (x) => (x.tipo === 'puesto' ? `.claude/agents/${x.id}.md` : `.claude/skills/${x.id}`);
const despierto = (x) => existsSync(en(sitio(x)));
const NOTA = `

---

## Nota de nuestro estudio (manda sobre lo de arriba)

- Contesta en español sencillo. Alfonso decide; si algo va contra lo que ha dicho, gana lo que ha dicho.
- Nuestro motor es **PlayCanvas** en el navegador, con React y TypeScript. Lo de Godot, Unity o Unreal no se aplica.
- Trabaja dentro del pedido abierto (\`./estudio estado\`). No abras otra organización de carpetas.
- Las reglas de \`AGENTS.md\` valen también para ti.
`;
function despertar(x) {
  const destino = en(sitio(x)); rmSync(destino, { recursive: true, force: true }); mkdirSync(dirname(destino), { recursive: true });
  if (x.tipo === 'skill') cpSync(dirname(en(x.ruta)), destino, { recursive: true });
  const archivo = x.tipo === 'skill' ? join(destino, 'SKILL.md') : destino;
  writeFileSync(archivo, x.texto.trimEnd() + (x.casa === '49' ? NOTA : '\n'));
}
function anotar() {
  const d = almacen().filter(despierto);
  guardar('almacen/despiertos.json', { puestos: d.filter((x) => x.tipo === 'puesto').map((x) => x.id), skills: d.filter((x) => x.tipo === 'skill').map((x) => x.id) });
}
function equipo(x, todo) {
  const ids = new Map(todo.map((y) => [y.id, y])); const visto = new Set([x.id]);
  for (const [, n] of x.texto.matchAll(/[`/]([a-z0-9]+(?:-[a-z0-9]+)+)\b/g)) if (ids.has(n)) visto.add(n);
  return [...visto].map((n) => ids.get(n));
}

// ───────── Pedidos
const pedidos = () => lista('pedidos').filter((n) => existsSync(en('pedidos', n, 'pedido.json')));
function pedido(clave) {
  const todos = pedidos(); const vivos = todos.filter((n) => leer(`pedidos/${n}/pedido.json`).estado !== 'terminado');
  if (!clave) { if (vivos.length === 1) return abrir(vivos[0]); fuera(vivos.length ? `Hay varios abiertos, dime cuál: ${vivos.join(', ')}` : 'No hay pedidos abiertos. Abre uno: ./estudio pedido muneco "Un panadero"'); }
  const c = todos.filter((n) => n === clave || n.startsWith(`${String(clave).padStart(4, '0')}-`) || n.slice(5) === clave);
  if (c.length !== 1) fuera(`No encuentro el pedido «${clave}». Hay: ${todos.join(', ') || 'ninguno'}`);
  return abrir(c[0]);
}
const abrir = (carpeta) => { const p = leer(`pedidos/${carpeta}/pedido.json`); return { carpeta, p, linea: leer(`pipelines/${p.linea}.json`), guardar: () => guardar(`pedidos/${carpeta}/pedido.json`, p) }; };
const TOPE = 4;

function encargo({ carpeta, p, linea }) {
  const s = linea.pasos[p.paso]; const x = almacen().find((y) => y.tipo === 'puesto' && y.id === s.puesto); const n = p.paso + 1;
  const previos = p.hecho.filter((h) => h.informe).slice(-6).map((h) => `- Paso ${h.paso + 1}: pedidos/${carpeta}/${h.informe}`).join('\n');
  const reparo = p.reparos.at(-1);
  return `Trabajas en el estudio Agntia Gaming. Pedido ${carpeta}, paso ${n} de ${linea.pasos.length}.

Tu puesto: ${s.puesto}. Lee y sigue ${x.ruta}
Tu forma de hacerlo: lee y sigue almacen/skills/${s.skill}/SKILL.md
Reglas de la casa: AGENTS.md
Lo que se pide: pedidos/${carpeta}/FICHA.md
Lo aprendido hasta hoy: aprendido/APRENDIDO.md
${previos ? `\nInformes anteriores:\n${previos}\n` : ''}
Qué tienes que hacer: ${s.hace}
Qué tienes que entregar: ${s.entrega}
${p.reparos.length && p.paso === reparo.a ? `\nSe ha devuelto. Vuelta ${p.vueltas + 1} de ${TOPE}. Esto es lo que hay que arreglar:\n«${reparo.que}»\n` : ''}${s.revision ? `\nEres quien revisa. Esto lo ha hecho: ${p.hecho.filter((h) => !linea.pasos[h.paso].revision).map((h) => h.por).filter((v, i, a) => a.indexOf(v) === i).join(', ') || 'otro'}. Si eres ese mismo modelo, para y dilo.\n` : ''}
Los archivos pesados van a la carpeta de trabajo del servidor (./estudio donde). Aquí solo fichas, informes y texto.

Al terminar:
1. Escribe pedidos/${carpeta}/informes/${String(n).padStart(2, '0')}-${s.puesto}.md con: qué has hecho, dónde está, qué has comprobado de verdad, qué falta y qué has aprendido.
2. Ejecuta: ./estudio hecho ${p.numero} --por "<tu modelo>" --informe informes/${String(n).padStart(2, '0')}-${s.puesto}.md${s.revision ? ' --resultado aprobado|devuelto' : ''}
3. Enseña a Alfonso el resultado con fotos o vídeo${s.vale ? ' y espera su «vale». No sigas sin él.' : '. Después ejecuta ./estudio siguiente y pega su texto al siguiente puesto.'}`;
}

const opcion = (a, n) => { const i = a.indexOf(n); return i < 0 ? undefined : a[i + 1]; };
const libres = (a) => a.filter((t, i) => !t.startsWith('--') && !(a[i - 1] ?? '').startsWith('--'));

const C = crear(RAIZ);
const cierra = (error, bien) => (error ? fuera(error) : di(bien));
const ORDENES = {
  plan(a) {
    const [orden, id] = libres(a); if (orden === 'hecho') return cierra(C.pasoHecho(id, opcion(a, '--prueba'), opcion(a, '--dicho')), `Paso ${id} hecho. Sube el cambio.`); if (orden === 'empezar') return cierra(C.empezar(id), `Paso ${id} en marcha.`);
    const { plan } = C.D(); const t = C.pasos(plan); if (orden) { const p = t.find((x) => x.id === orden); if (!p) fuera(`No existe el paso ${orden}`); return di(`${p.id} · ${p.que}\n${Object.entries({ Fase: p.fase.nombre, Dónde: p.donde, 'Lo hace': p.hace, 'Lo revisa': p.revisa, 'Da el vale': p.aprueba, 'Con qué': p.con, Antes: p.necesita.join(', '), Sale: p.sale, 'Se comprueba': p.control, Está: C.como(p, t) }).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n')}`); }
    di(`Dónde estamos: ${plan.estamos}\n`); const ya = C.toca(plan); const linea = (p) => di(`  ${p.id.padEnd(5)} ${p.que} · ${p.donde}${C.deAlfonso(p) ? '' : ` · ${p.hace}`}`);
    di('Te toca a ti'); ya.filter(C.deAlfonso).forEach(linea); di('\nLes toca a los agentes'); ya.filter((p) => !C.deAlfonso(p)).forEach(linea); di('\nTodo: planes/PLAN.md · Un paso: ./estudio plan 1.3');
  },
  receta(a) { const q = plano(libres(a).join(' ')); const d = C.D(); const l = d.recetas.filter((x) => !q || plano(`${x.id} ${x.nombre} ${x.plato}`).includes(q)); if (l.length !== 1) { l.forEach((x) => di(`${C.lista(x, d) ? '✔' : '✘'} ${x.id.padEnd(20)} ${x.plato}`)); return di('\n✔ se puede cocinar ya   ✘ faltan ingredientes'); } const x = l[0]; di(`${x.nombre}\n${x.plato}\n\nIngredientes\n${x.ingredientes.map((i) => `  ${i.que} — ${C.ingrediente(i, d)}`).join('\n')}\n\nUtensilios: ${x.utensilios.join(', ') || 'ninguno'}\nEquipo: ${x.equipo.join(', ')}\n\n${x.pasos.map((t, i) => `${i + 1}. ${t}`).join('\n')}\n\nEn su punto: ${x.punto}\nSe quema si: ${x.se_quema}\n\nEmpezar: ./estudio pedido ${x.linea} "…"`); },
  faltan(a) { const q = plano(libres(a).join(' ')); for (const x of C.D().faltan.filter((y) => y.estado !== 'hecho' && (!q || plano(`${y.que} ${y.clase} ${y.para}`).includes(q)))) di(`${x.paso.padEnd(5)} ${x.clase.padEnd(18)} ${x.que} · ${x.como}`); },
  descargas() { for (const x of C.D().descargas) di(`${x.estado === 'hecho' ? '✔' : '○'} ${x.id.padEnd(20)} ${x.modo.padEnd(7)} ${(x.tamano ?? '').padEnd(18)} ${x.que}\n    ${x.como}`); },
  bajado(a) { cierra(C.marcar('descargas', libres(a)[0], opcion(a, '--prueba')), 'Apuntado. Si eso cubre algo de lo que falta: ./estudio conseguido <nombre> --prueba "…"'); },
  conseguido(a) { cierra(C.marcar('faltan', libres(a)[0], opcion(a, '--prueba')), 'Apuntado.'); },
  utensilios(a) { const q = plano(libres(a).join(' ')); for (const x of C.D().utensilios.filter((y) => !q || plano(`${y.id} ${y.que} ${y.quien}`).includes(q))) di(`${x.id}\n  ${x.que}\n  Dónde: ${x.donde} · Quién: ${x.quien}${x.cuando ? `\n  Cuándo: ${x.cuando}` : ''}${x.como ? `\n  Cómo: ${x.como}` : ''}`); },
  escribir() { C.escribir(); di('Hojas al día.'); },
  panel(a) { const d = libres(a)[0] ?? join(taller(), 'panel'); C.panel(d); di(`Panel en ${d}`); },
  mapa() {
    const a = almacen(); const n = (f) => a.filter(f).length;
    di(`AGNTIA GAMING

Departamentos   ${leer('departamentos/departamentos.json').length}
Puestos         ${n((x) => x.tipo === 'puesto')}  (${n((x) => x.tipo === 'puesto' && x.casa !== '49')} nuestros, ${n((x) => x.tipo === 'puesto' && x.casa === '49')} del estudio de 49) · despiertos ${n((x) => x.tipo === 'puesto' && despierto(x))}
Skills          ${n((x) => x.tipo === 'skill')} (${n((x) => x.tipo === 'skill' && x.casa !== '49')} nuestras, ${n((x) => x.tipo === 'skill' && x.casa === '49')} del estudio de 49) · despiertas ${n((x) => x.tipo === 'skill' && despierto(x))}
Líneas          ${lista('pipelines').filter((f) => f.endsWith('.json')).length}
Piezas          ${leer('mediateca/piezas.json').length} en el servidor, ${leer('mediateca/propias.json').length} propias
Movimientos     ${leer('mediateca/movimientos.json').length}
Fuentes         ${leer('mediateca/fuentes.json').length}
Pedidos         ${pedidos().length}`);
  },
  puestos: (a) => ver('puesto', a), skills: (a) => ver('skill', a),
  despertar(a) {
    const todo = almacen(); if (a[0] === 'todo') { todo.forEach(despertar); anotar(); return di(`Despiertos los ${todo.length}. Ocupan sitio en la cabeza de la IA: cuando acabes, ./estudio dormir todo`); }
    const pide = libres(a); if (!pide.length) fuera('Dime cuál: ./estudio despertar <nombre> [--con-equipo]');
    for (const id of pide) {
      const x = todo.find((y) => y.id === id); if (!x) fuera(`No existe «${id}». Busca con: ./estudio puestos <palabra>`);
      const van = a.includes('--con-equipo') ? equipo(x, todo) : [x]; van.forEach(despertar); di(`Despierto: ${van.map((y) => y.id).join(', ')}`);
      const faltan = equipo(x, todo).filter((y) => !despierto(y)); if (faltan.length) di(`Nombra también a estos, que duermen: ${faltan.map((y) => y.id).join(', ')}\nPara traerlos: ./estudio despertar ${id} --con-equipo`);
    }
    anotar();
  },
  dormir(a) {
    const todo = almacen(); const base = leer('almacen/base.json'); const pide = libres(a); if (!pide.length) fuera('Dime cuál, o «todo» para volver a los de siempre.');
    if (pide[0] === 'todo') { todo.filter(despierto).forEach((x) => rmSync(en(sitio(x)), { recursive: true, force: true })); todo.filter((x) => x.casa !== '49' && [...base.puestos, ...base.skills].includes(x.id)).forEach(despertar); }
    else for (const id of pide) { const x = todo.find((y) => y.id === id); if (!x) fuera(`No existe «${id}».`); rmSync(en(sitio(x)), { recursive: true, force: true }); }
    anotar(); di('Hecho. Siguen en el almacén.');
  },
  lineas() { for (const f of lista('pipelines').filter((n) => n.endsWith('.json'))) { const l = leer(`pipelines/${f}`); di(`${l.id.padEnd(12)} ${l.que} (${l.pasos.length} pasos)`); } },
  pedido(a) {
    const [linea, ...nombre] = libres(a); if (!linea || !nombre.length) { di('./estudio pedido <línea> "qué quieres"\n'); return ORDENES.lineas(); }
    if (!existsSync(en('pipelines', `${linea}.json`))) fuera(`No existe la línea «${linea}». Mira ./estudio lineas`);
    const l = leer(`pipelines/${linea}.json`); const texto = nombre.join(' '); const numero = Math.max(0, ...pedidos().map((n) => Number(n.slice(0, 4)))) + 1;
    const carpeta = `${String(numero).padStart(4, '0')}-${plano(texto).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40)}`; mkdirSync(en('pedidos', carpeta, 'informes'), { recursive: true });
    const molde = existsSync(en('plantillas', `ficha-${linea}.md`)) ? `ficha-${linea}.md` : 'ficha.md';
    writeFileSync(en('pedidos', carpeta, 'FICHA.md'), readFileSync(en('plantillas', molde), 'utf8').replaceAll('{{NOMBRE}}', texto).replaceAll('{{LINEA}}', l.nombre).replaceAll('{{ENTREGA}}', l.entrega));
    guardar(`pedidos/${carpeta}/pedido.json`, { numero, nombre: texto, linea, creado: hoy(), estado: 'en marcha', paso: 0, vueltas: 0, hecho: [], vales: [], reparos: [] });
    di(`Pedido ${carpeta} abierto.\nSu ficha: pedidos/${carpeta}/FICHA.md\n\nPega esto a tu agente:\n\n${encargo(abrir(carpeta))}`);
  },
  siguiente(a) {
    const o = pedido(libres(a)[0]);
    if (o.p.estado === 'terminado') return di('Ese pedido está terminado.');
    if (o.p.estado === 'espera tu vale') return di(`Espera el «vale» de Alfonso.\nSi le gusta:   ./estudio vale ${o.p.numero} --dicho "sus palabras"\nSi no:         ./estudio devolver ${o.p.numero} --que "qué cambiar"`);
    if (o.p.estado === 'parado') return di(`Parado: van ${TOPE} vueltas sin conseguirlo. Que decida Alfonso: cambiar la ficha, el modelo o dejarlo.\nPara seguir: ./estudio seguir ${o.p.numero}`);
    di(encargo(o));
  },
  hecho(a) {
    const o = pedido(libres(a)[0]); const { p, linea } = o; const s = linea.pasos[p.paso]; const por = opcion(a, '--por'); const informe = opcion(a, '--informe');
    if (p.estado !== 'en marcha') fuera(`El pedido está «${p.estado}».`); if (!por || /^<|modelo>/.test(por)) fuera('Falta quién lo ha hecho: --por "nombre del modelo"');
    if (!informe || informe.includes('..') || !existsSync(en('pedidos', o.carpeta, informe))) fuera('Falta el informe: --informe informes/01-puesto.md');
    const r = opcion(a, '--resultado');
    if (s.revision) {
      if (!['aprobado', 'devuelto'].includes(r)) fuera('Quien revisa dice cómo queda: --resultado aprobado  o  --resultado devuelto');
      if (p.hecho.some((h) => !linea.pasos[h.paso].revision && plano(h.por) === plano(por))) fuera(`«${por}» ha hecho parte de esto. Tiene que revisarlo otro modelo.`);
    }
    p.hecho.push({ paso: p.paso, puesto: s.puesto, por, informe, cuando: hoy(), ...(r ? { resultado: r } : {}) });
    if (r === 'devuelto') return volver(o, opcion(a, '--que') ?? `Lee ${informe}`);
    if (s.vale) p.estado = 'espera tu vale'; else avanzar(o);
    o.guardar(); di(p.estado === 'en marcha' ? `Hecho. Ahora toca:\n\n${encargo(o)}` : p.estado === 'terminado' ? 'Pedido terminado.' : 'Hecho. Enséñaselo a Alfonso y espera su «vale».');
  },
  vale(a) {
    const o = pedido(libres(a)[0]); const dicho = opcion(a, '--dicho'); if (o.p.estado !== 'espera tu vale') fuera(`Ese pedido no espera un vale: está «${o.p.estado}».`);
    if (!dicho) fuera('Escribe lo que ha dicho Alfonso, con sus palabras: --dicho "vale, me gusta"');
    o.p.vales.push({ paso: o.p.paso, dicho, cuando: hoy() }); avanzar(o); o.guardar(); di(o.p.estado === 'terminado' ? 'Pedido terminado.' : `Apuntado. Ahora toca:\n\n${encargo(o)}`);
  },
  devolver(a) { const o = pedido(libres(a)[0]); const que = opcion(a, '--que'); if (!que) fuera('Di qué hay que cambiar: --que "la barba más larga"'); if (!['espera tu vale', 'en marcha'].includes(o.p.estado)) fuera(`Está «${o.p.estado}».`); volver(o, que); },
  seguir(a) { const o = pedido(libres(a)[0]); if (o.p.estado !== 'parado') fuera('No está parado.'); o.p.estado = 'en marcha'; o.p.vueltas = 0; o.guardar(); di(encargo(o)); },
  estado() {
    const t = pedidos(); if (!t.length) return di('No hay pedidos. Empieza con: ./estudio pedido muneco "Un panadero"');
    for (const c of t) { const { p, linea } = abrir(c); di(`${c.padEnd(46)} ${p.estado === 'terminado' ? 'terminado' : `${p.paso + 1}/${linea.pasos.length} ${linea.pasos[p.paso].puesto} · ${p.estado}`}`); }
  },
  buscar(a) {
    const q = libres(a).map(plano).map((w) => (w.length > 4 ? w.replace(/(es|s|ar|er|ir)$/, '') : w)); if (!q.length) fuera('./estudio buscar lavadora');
    const encaja = (...t) => { const h = ` ${plano(t.join(' ')).replace(/[^a-z0-9]+/g, ' ')}`; return q.every((w) => h.includes(` ${w.replace(/[^a-z0-9]+/g, ' ').trim()}`)); }; const todo = a.includes('--todo');
    const enseña = (titulo, l, f) => { if (!l.length) return 0; di(`\n${titulo} (${l.length})`); l.slice(0, todo ? 9999 : 12).forEach((x) => di(`  ${f(x)}`)); if (l.length > 12 && !todo) di('  … --todo para verlas todas'); return l.length; };
    const n = enseña('Nuestras', leer('mediateca/propias.json').filter((x) => encaja(x.id, x.nombre, x.que)), (x) => `${x.id} — ${x.nombre}`)
      + enseña('Piezas en el servidor', leer('mediateca/piezas.json').filter((x) => encaja(x.nombre, x.original, x.clase, x.familia)), (x) => `${x.id} — ${x.nombre}`)
      + enseña('Movimientos', leer('mediateca/movimientos.json').filter((x) => encaja(x.que, x.es, x.id, x.familia)), (x) => `${x.id} — ${x.es || x.que}${x.es ? ` (${x.que})` : ''}${x.estado === 'por-bajar' ? ' · por bajar' : ''}${x.ojo ? ` · OJO: ${x.ojo}` : ''}`)
      + enseña('Falta', leer('mediateca/faltan.json').filter((x) => x.estado !== 'hecho' && encaja(x.que, x.clase, x.para)), (x) => `${x.que} · ${x.como}, paso ${x.paso}`)
      + enseña('Recetas', leer('recetas/recetas.json').filter((x) => encaja(x.nombre, x.plato)), (x) => `${x.id} — ${x.plato}`)
      + enseña('Plantillas que ya lo hacen', leer('plantillas/plantillas.json').filter((x) => encaja(x.que, x.id, ...x.hace)), (x) => `${x.id} — ${x.que}`)
      + enseña('Fuentes', leer('mediateca/fuentes.json').filter((x) => encaja(x.nombre, x.que, x.tipo)), (x) => `${x.id} [${x.estado}] — ${x.que}`)
      + enseña('Puestos y skills', almacen().filter((x) => encaja(x.id, x.que)), (x) => `${x.id} (${x.tipo}, ${despierto(x) ? 'despierto' : 'dormido'})`);
    if (!n) di('No hay nada con eso. Prueba con otra palabra o en inglés.');
  },
  fuentes(a) { const f = libres(a)[0]; for (const x of leer('mediateca/fuentes.json').filter((y) => !f || y.estado === f || plano(y.tipo) === plano(f))) di(`${x.estado.padEnd(12)} ${x.id.padEnd(24)} ${x.que} · ${x.licencia}`); },
  montar(a) {
    const [id] = libres(a); const hay = lista('montaje/instalar').filter((n) => n.endsWith('.sh') && !n.startsWith('_')).map((n) => n.slice(0, -3));
    if (!id) { di('./estudio montar <cosa>\n'); for (const h of hay) di(`  ${h.padEnd(14)} ${(readFileSync(en('montaje/instalar', `${h}.sh`), 'utf8').match(/^# (.*)$/m) ?? [])[1]}`); return; }
    if (!hay.includes(id)) fuera(`No existe «${id}». Hay: ${hay.join(', ')}`);
    process.exit(spawnSync('bash', [en('montaje/instalar', `${id}.sh`), ...a.slice(1)], { stdio: 'inherit' }).status ?? 1);
  },
  donde() { di(taller()); },
  blender(a) {
    const [cual, ...resto] = a; const f = `plantillas/blender/${cual}.py`; const hay = lista('plantillas/blender').filter((n) => n.endsWith('.py') && n !== 'casa.py').map((n) => n.slice(0, -3));
    if (!cual || !hay.includes(cual)) fuera(`./estudio blender <plantilla> …   Hay: ${hay.join(', ')}`);
    const py = process.env.ESTUDIO_BLENDER_PY; let r = py ? spawnSync(py, [en(f), '--', ...resto], { encoding: 'utf8', maxBuffer: 1e9 }) : spawnSync('blender', ['-b', '--python-exit-code', '1', '-P', en(f), '--', ...resto], { encoding: 'utf8', maxBuffer: 1e9 });
    if (r.error) {
      // En el servidor, Blender vive dentro del World Computer: sin red y viendo solo el estudio.
      const t = taller(); r = spawnSync('docker', ['run', '--rm', '--network', 'none', '--cap-drop', 'ALL', '--security-opt', 'no-new-privileges', '--memory', '5g', '--cpus', '4', '--user', '10200:10200', '-e', 'HOME=/tmp', '-v', `${RAIZ}:${RAIZ}:ro`, '-v', `${t}:${t}`, '-w', t, 'agntia-world/fabrica:local', 'blender', '-b', '--python-exit-code', '1', '-P', en(f), '--', ...resto.map((x) => (!x.startsWith('-') && existsSync(x) ? resolve(x) : x))], { encoding: 'utf8', maxBuffer: 1e9 });
      if (r.error || r.status === 125) fuera(`No encuentro Blender. Está en Agntia Code y en el World Computer (world install). Lo que salga tiene que ir a ${t}`);
    }
    const utiles = `${r.stdout}\n${r.stderr}`.split('\n').filter((t) => /^\{|Error|^Uso|^Trae|^No |^El |^Ese |existe|line \d/.test(t)); di(utiles.join('\n') || r.stdout.slice(-600)); process.exit(r.status ?? 1);
  },
  revisar() { const m = revisar(); if (m.length) { m.forEach((t) => console.error(`MAL  ${t}`)); process.exit(1); } di('TODO BIEN'); },
  probar() { process.exit(spawnSync(process.execPath, ['--test', en('pruebas/estudio.test.mjs')], { stdio: 'inherit', cwd: RAIZ }).status ?? 1); },
};
function ver(tipo, a) {
  const q = plano(libres(a).join(' ')); const solo = a.includes('--despiertos');
  for (const x of almacen().filter((y) => y.tipo === tipo && (!q || plano(`${y.id} ${y.que}`).includes(q)) && (!solo || despierto(y)))) di(`${despierto(x) ? '●' : '○'} ${x.id.padEnd(30)} ${x.que.slice(0, 110)}`);
  di('\n● despierto   ○ dormido');
}
function avanzar({ p, linea }) { p.paso += 1; p.vueltas = 0; p.estado = p.paso >= linea.pasos.length ? 'terminado' : 'en marcha'; if (p.estado === 'terminado') p.paso = linea.pasos.length - 1; }
function volver(o, que) {
  const { p, linea } = o; let a = p.paso; if (linea.pasos[a].revision) while (a > 0 && linea.pasos[a].revision) a -= 1;
  p.reparos.push({ de: p.paso, a, que, cuando: hoy() }); p.vueltas += 1; p.paso = a; p.estado = p.vueltas >= TOPE ? 'parado' : 'en marcha'; o.guardar();
  if (p.estado === 'parado') return ORDENES.siguiente([String(p.numero)]); di(`Devuelto. Ahora toca:\n\n${encargo(o)}`);
}
function taller() {
  if (process.env.ESTUDIO_TALLER) return process.env.ESTUDIO_TALLER;
  for (const d of ['/world/proyectos', '/srv/agntia-world/proyectos']) if (existsSync(d)) return `${d}/estudio`;
  return join(process.env.HOME ?? '/tmp', 'agntia-estudio');
}

function revisar() {
  const mal = []; const falta = (c, t) => { if (!c) mal.push(t); }; const a = almacen(); const puestos = new Set(a.filter((x) => x.tipo === 'puesto').map((x) => x.id)); const skills = new Set(a.filter((x) => x.tipo === 'skill').map((x) => x.id));
  falta(new Set(a.map((x) => `${x.tipo}/${x.id}`)).size === a.length, 'hay dos puestos o dos skills con el mismo nombre');
  for (const x of a) { falta(dato(x.texto, 'name') === x.id, `${x.ruta}: el nombre no coincide`); falta(x.que, `${x.ruta}: le falta la descripción`); }
  const deps = leer('departamentos/departamentos.json').map((d) => d.id); const reparto = Object.values(leer('almacen/estudio-49/reparto.json')).flat();
  for (const x of a.filter((y) => y.casa === '49' && y.tipo === 'puesto')) falta(reparto.includes(x.id), `${x.id}: no tiene departamento`);
  for (const d of deps) falta(existsSync(en('departamentos', `${d}.md`)), `falta la hoja del departamento ${d}`);
  for (const f of lista('pipelines').filter((n) => n.endsWith('.json'))) { const l = leer(`pipelines/${f}`); falta(`${l.id}.json` === f, `${f}: nombre`); falta(l.pasos.some((s) => s.vale), `${f}: nadie pide el vale`); l.pasos.forEach((s, i) => { falta(puestos.has(s.puesto), `${f} paso ${i + 1}: no existe el puesto ${s.puesto}`); falta(skills.has(s.skill), `${f} paso ${i + 1}: no existe la skill ${s.skill}`); }); }
  const ids = new Set(); for (const x of leer('mediateca/fuentes.json')) { falta(!ids.has(x.id), `fuente repetida: ${x.id}`); ids.add(x.id); for (const k of ['id', 'nombre', 'tipo', 'que', 'web', 'licencia', 'comercial', 'estado', 'mirado']) falta(x[k] !== undefined && x[k] !== '', `fuente ${x.id}: falta ${k}`); falta(['listo', 'por-bajar', 'a-mano', 'por-probar', 'dormido', 'no-usar'].includes(x.estado), `fuente ${x.id}: estado raro`); falta(x.comercial !== 'no' || x.estado === 'no-usar', `fuente ${x.id}: no deja vender y no está en «no-usar»`); }
  for (const x of leer('mediateca/propias.json')) for (const k of ['id', 'nombre', 'que', 'licencia', 'origen']) falta(x[k], `pieza propia ${x.id}: falta ${k}`);
  for (const l of ['piezas', 'movimientos']) { const v = leer(`mediateca/${l}.json`); falta(new Set(v.map((x) => x.id)).size === v.length, `${l}: números repetidos`); }
  for (const c of pedidos()) { const { p, linea } = abrir(c); falta(p.paso < linea.pasos.length, `${c}: paso imposible`); }
  // Nada pesado, ni claves, ni datos personales
  let archivos = []; try { archivos = execFileSync('git', ['-C', RAIZ, 'ls-files', '-co', '--exclude-standard'], { encoding: 'utf8' }).split('\n').filter(Boolean); } catch { /* sin git */ }
  for (const f of archivos) {
    if (!existsSync(en(f)) || lstatSync(en(f)).isSymbolicLink()) continue; const t = statSync(en(f)).size;
    falta(t < 3e6, `${f}: pesa ${(t / 1e6).toFixed(1)} MB; lo pesado va al servidor`);
    if (/\.(glb|gltf|blend|fbx|wav|mp3|ogg|mp4|mov|psd|zip|bvh)$/i.test(f)) mal.push(`${f}: modelos, sonidos y vídeos van al servidor`);
    if (/\.(jpe?g|heic)$/i.test(f)) mal.push(`${f}: las fotos no van al repo`);
    if (t < 1e6 && !f.startsWith('almacen/estudio-49/')) { const s = readFileSync(en(f), 'utf8'); if (/(gh[pousr]_[A-Za-z0-9]{30}|github_pat_\w{30}|sk-[A-Za-z0-9_-]{24}|hf_[A-Za-z0-9]{30}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY)/.test(s)) mal.push(`${f}: parece que lleva una clave`); if (/[\w.+-]+@(gmail|hotmail|outlook|yahoo|icloud)\.\w+/i.test(s)) mal.push(`${f}: lleva un correo personal`); }
    if (f.endsWith('.md') && !f.startsWith('almacen/estudio-49/') && !f.startsWith('.claude/')) for (const [, r] of readFileSync(en(f), 'utf8').matchAll(/\]\((?!https?:|#|mailto:)([^)\s]+)\)/g)) falta(existsSync(join(dirname(en(f)), r.split('#')[0])), `${f}: enlace roto a ${r}`);
  }
  return [...mal, ...C.revisar()];
}

const [orden, ...resto] = process.argv.slice(2); const alias = { ayuda: '', help: '', '-h': '', '--help': '' };
if (!orden || orden in alias) di(`AGNTIA GAMING — el mando

El control
  ./estudio plan                              qué toca ahora, a ti y a los agentes
  ./estudio plan 1.3                          un paso entero: dónde, quién y cómo se comprueba
  ./estudio plan hecho 1.3 --prueba "…"       lo cierra (con --dicho si lleva tu vale)
  ./estudio receta [nombre]                   cómo se cocina algo y si hay ingredientes
  ./estudio faltan · descargas                qué falta y qué hay que bajar
  ./estudio utensilios [palabra]              cada script y plantilla: quién, cuándo y cómo
  ./estudio escribir · panel                  pone al día las hojas y la página

Pedir y seguir
  ./estudio pedido <línea> "qué quieres"      abre un encargo y te da el primer texto para pegar
  ./estudio siguiente [número]                el texto del paso que toca
  ./estudio estado                            cómo van todos
  ./estudio vale <n> --dicho "…"              te gusta: pasa al siguiente
  ./estudio devolver <n> --que "…"            no te gusta: vuelve atrás con tu nota
  ./estudio lineas                            qué se sabe hacer

Encontrar
  ./estudio buscar <palabras>                 piezas, movimientos, plantillas, fuentes y puestos
  ./estudio fuentes [estado]                  de dónde sale todo y con qué licencia
  ./estudio mapa                              cuánto hay

La plantilla
  ./estudio puestos [palabra]                 todos, dormidos y despiertos
  ./estudio skills [palabra]
  ./estudio despertar <nombre> [--con-equipo] saca uno del almacén («todo» los saca todos)
  ./estudio dormir <nombre>                   lo guarda («todo» vuelve a los de siempre)

Taller
  ./estudio blender <plantilla> …             muneco, vehiculo, objeto, montar, pasar-movimiento
  ./estudio montar [cosa]                     instala una herramienta en el servidor
  ./estudio donde                             dónde van los archivos pesados
  ./estudio revisar · probar                  comprueba que todo cuadra`);
else if (ORDENES[orden]) ORDENES[orden](resto); else fuera(`No conozco «${orden}». Mira ./estudio`);
