import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { BOCAS, HUESOS, juzgar, medir } from '../herramientas/revisar-modelo.mjs';

const REPO = fileURLToPath(new URL('..', import.meta.url));
const T = mkdtempSync(join(tmpdir(), 'estudio-')); cpSync(REPO, T, { recursive: true, verbatimSymlinks: true, filter: (f) => !f.includes('/.git/') && !f.endsWith('/.git') });
for (const d of readdirSync(join(T, 'pedidos'))) if (/^\d{4}-/.test(d)) rmSync(join(T, 'pedidos', d), { recursive: true });
after(() => rmSync(T, { recursive: true, force: true }));
const e = (...a) => { const r = spawnSync('node', [join(T, 'estudio.mjs'), ...a], { encoding: 'utf8' }); return { ok: r.status === 0, t: r.stdout + r.stderr }; };
const bien = (...a) => { const r = e(...a); assert.ok(r.ok, r.t); return r.t; };
const mal = (...a) => { const r = e(...a); assert.ok(!r.ok, `tenía que fallar: ${a}`); return r.t; };

test('el estudio cuadra entero', () => { const r = spawnSync('node', [join(REPO, 'estudio.mjs'), 'revisar'], { encoding: 'utf8' }); assert.equal(r.status, 0, r.stderr); });

test('están los 49 puestos y cada uno se puede despertar y dormir', () => {
  const ids = readdirSync(join(T, 'almacen/estudio-49/agents')).map((f) => f.slice(0, -3)); assert.equal(ids.length, 49);
  bien('despertar', 'todo'); for (const id of ids) assert.ok(existsSync(join(T, '.claude/agents', `${id}.md`)), id);
  assert.match(readFileSync(join(T, '.claude/agents/sound-designer.md'), 'utf8'), /PlayCanvas/);
  bien('dormir', 'todo'); assert.ok(!existsSync(join(T, '.claude/agents/sound-designer.md'))); assert.ok(existsSync(join(T, '.claude/agents/modelador.md')));
  mal('despertar', 'no-existe');
});

test('una skill de equipo trae a los suyos', () => { bien('despertar', 'team-audio', '--con-equipo'); assert.ok(existsSync(join(T, '.claude/agents/audio-director.md'))); assert.ok(existsSync(join(T, '.claude/skills/team-audio/SKILL.md'))); bien('dormir', 'todo'); });

const informe = (n) => { const c = readdirSync(join(T, 'pedidos')).find((d) => d.startsWith(n)); writeFileSync(join(T, 'pedidos', c, 'informes/x.md'), 'hecho'); return ['--informe', 'informes/x.md']; };
test('un pedido recorre toda su línea, y solo con vale y otro revisor', () => {
  assert.match(bien('pedido', 'objeto', 'Una lámpara'), /buscar-antes/); const i = informe('0001');
  mal('hecho', '1', '--por', 'uno'); mal('vale', '1', '--dicho', 'sí');
  bien('hecho', '1', '--por', 'uno', ...i); assert.match(bien('siguiente', '1'), /Espera el «vale»/); mal('hecho', '1', '--por', 'uno', ...i); mal('vale', '1');
  assert.match(bien('vale', '1', '--dicho', 'vale'), /objeto-sencillo/); bien('hecho', '1', '--por', 'dos', ...i); bien('hecho', '1', '--por', 'dos', ...i);
  mal('hecho', '1', '--por', 'tres', ...i); assert.match(mal('hecho', '1', '--por', 'Dos', ...i, '--resultado', 'aprobado'), /otro modelo/);
  assert.match(bien('hecho', '1', '--por', 'tres', ...i, '--resultado', 'devuelto', '--que', 'más grande'), /más grande/);
  bien('hecho', '1', '--por', 'dos', ...i); bien('hecho', '1', '--por', 'tres', ...i, '--resultado', 'aprobado'); bien('vale', '1', '--dicho', 'me gusta'); assert.match(bien('hecho', '1', '--por', 'cuatro', ...i), /terminado/);
});

test('a las cuatro vueltas se para', () => {
  bien('pedido', 'movimiento', 'Bailar'); for (let n = 0; n < 4; n += 1) bien('devolver', '2', '--que', 'otra'); assert.match(bien('siguiente', '2'), /Parado/); bien('seguir', '2');
});

test('todas las líneas dan un encargo con archivos que existen', () => {
  for (const f of readdirSync(join(T, 'pipelines')).filter((n) => n.endsWith('.json'))) for (const s of JSON.parse(readFileSync(join(T, 'pipelines', f))).pasos) { assert.ok(existsSync(join(T, 'almacen/puestos', `${s.puesto}.md`)), s.puesto); assert.ok(existsSync(join(T, 'almacen/skills', s.skill, 'SKILL.md')), s.skill); }
});

test('buscar encuentra en español', () => { for (const [q, r] of [['lavadora', /blender\/objeto/], ['nadar', /Swim_Fwd_Loop/], ['skate', /blender\/vehiculo/], ['silla', /chair/]]) assert.match(bien('buscar', q), r, q); });

test('no deja pasar claves, fotos ni licencias que no valen', () => {
  execFileSync('git', ['init', '-q', T]); bien('revisar');
  writeFileSync(join(T, 'cara.jpg'), 'x'); writeFileSync(join(T, 'nota.md'), `gh${'p_'}${'a'.repeat(36)}`); const t = mal('revisar'); assert.match(t, /cara\.jpg/); assert.match(t, /clave/); rmSync(join(T, 'cara.jpg')); rmSync(join(T, 'nota.md'));
  const f = join(T, 'mediateca/fuentes.json'); const antes = readFileSync(f, 'utf8'); writeFileSync(f, antes.replace('"comercial": "no", "estado": "no-usar"', '"comercial": "no", "estado": "listo"')); assert.match(mal('revisar'), /no deja vender/); writeFileSync(f, antes);
});

test('el plan se cierra con prueba, con sus palabras y en orden', () => {
  assert.match(bien('plan'), /Te toca a ti/); assert.match(mal('plan', 'hecho', '1.2', '--prueba', 'x'), /espera a: 1\.1/); assert.match(mal('plan', 'hecho', '1.1'), /comprobado/); assert.match(mal('plan', 'hecho', '0.3', '--prueba', 'leído'), /aprueba Alfonso/);
  bien('plan', 'hecho', '1.1', '--prueba', 'la copia abre'); assert.match(bien('plan'), /1\.2/); bien('revisar');
});
test('un script sin dueño o una hoja tocada a mano no pasan', () => {
  writeFileSync(join(T, 'herramientas/suelto.mjs'), '//'); assert.match(mal('revisar'), /suelto\.mjs: no está en equipo/); rmSync(join(T, 'herramientas/suelto.mjs'));
  const f = join(T, 'planes/PLAN.md'); writeFileSync(f, `${readFileSync(f, 'utf8')}x`); assert.match(mal('revisar'), /PLAN\.md: no está al día/); bien('escribir'); bien('revisar');
});
test('lo que se baja se tacha, y el panel sale entero', () => {
  mal('bajado', 'cmu'); bien('bajado', 'cmu', '--prueba', '2548 archivos'); assert.match(bien('receta', 'movimiento-hecho'), /Grabaciones reales — hay/); const p = join(T, 'salida'); bien('panel', p); for (const n of ['control', 'piezas', 'movimientos']) assert.ok(JSON.parse(readFileSync(join(p, `${n}.json`), 'utf8')));
});

const glb = (o) => { let j = JSON.stringify(o); j += ' '.repeat((4 - (Buffer.byteLength(j) % 4)) % 4); const b = Buffer.alloc(20); b.write('glTF', 0); b.writeUInt32LE(2, 4); b.writeUInt32LE(20 + j.length, 8); b.writeUInt32LE(j.length, 12); b.write('JSON', 16); return Buffer.concat([b, Buffer.from(j)]); };
test('el medidor distingue un muñeco bueno de uno incompleto', () => {
  const m = { asset: { version: '2.0' }, accessors: [{ count: 3000 }], meshes: [{ primitives: [{ attributes: { POSITION: 0 }, indices: 0 }], extras: { targetNames: BOCAS } }], nodes: [{ mesh: 0, name: 'x' }, ...HUESOS.map((name) => ({ name }))], materials: ['piel', 'ojos', 'boca', 'ropa1', 'pantalon', 'zapato'].map((name) => ({ name })) };
  assert.deepEqual(juzgar(medir(glb(m)), 'muneco'), []); m.accessors[0].count = 90000; m.meshes[0].extras.targetNames = []; const x = juzgar(medir(glb(m)), 'muneco').join(); assert.match(x, /30000 triángulos/); assert.match(x, /bocas/); assert.throws(() => medir(Buffer.from('nada de nada, de verdad')));
});
