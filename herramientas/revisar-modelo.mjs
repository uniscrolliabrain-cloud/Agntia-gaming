#!/usr/bin/env node
// Mide un GLB y dice si cumple. Uso: node herramientas/revisar-modelo.mjs pieza.glb [--tipo muneco|lejos|objeto|vehiculo|movimiento] [--json]
import { readFileSync } from 'node:fs';
export const LIMITES = {
  muneco: { triangulos: 15000, mb: 2, huesos: true, bocas: true, materiales: ['piel', 'ojos', 'boca', 'ropa1', 'pantalon', 'zapato'] },
  lejos: { triangulos: 3000, mb: .5, huesos: true },
  objeto: { triangulos: 4000, mb: 1 }, vehiculo: { triangulos: 8000, mb: 2, puntos: ['pie_izq', 'pie_der', 'camara'], ruedas: 2 },
  movimiento: { mb: .6, huesos: true, animacion: true },
};
export const BOCAS = ['sil', 'PP', 'FF', 'TH', 'DD', 'kk', 'CH', 'SS', 'nn', 'RR', 'aa', 'E', 'I', 'O', 'U'].map((n) => `viseme_${n}`);
export const HUESOS = ['pelvis', 'spine_03', 'Head', ...['l', 'r'].flatMap((l) => ['upperarm', 'lowerarm', 'hand', 'thigh', 'calf', 'foot'].map((h) => `${h}_${l}`))];
export function medir(datos) {
  if (datos.toString('latin1', 0, 4) !== 'glTF') throw new Error('no es un GLB');
  const g = JSON.parse(datos.toString('utf8', 20, 20 + datos.readUInt32LE(12))); const ac = g.accessors ?? []; const nodos = g.nodes ?? [];
  const caras = (m) => m.primitives.reduce((n, p) => n + (ac[p.indices ?? p.attributes.POSITION].count / 3 | 0), 0);
  return {
    mb: +(datos.length / 1e6).toFixed(3), triangulos: nodos.reduce((n, o) => n + (o.mesh === undefined ? 0 : caras(g.meshes[o.mesh])), 0), mallas: (g.meshes ?? []).length, materiales: (g.materials ?? []).map((m) => m.name),
    texturas: (g.images ?? []).length, nodos: nodos.map((n) => n.name), huesos: (g.skins ?? []).reduce((n, s) => Math.max(n, s.joints.length), 0), formas: [...new Set((g.meshes ?? []).flatMap((m) => m.extras?.targetNames ?? []))],
    animaciones: (g.animations ?? []).map((a) => ({ nombre: a.name, segundos: +Math.max(...a.samplers.map((s) => ac[s.input].max?.[0] ?? 0)).toFixed(2) })),
  };
}
export function juzgar(m, tipo) {
  const l = LIMITES[tipo]; if (!l) throw new Error(`tipo desconocido: ${tipo}`); const mal = []; const falta = (lista, hay, que) => { const f = lista.filter((x) => !hay.includes(x)); if (f.length) mal.push(`faltan ${que}: ${f.join(', ')}`); };
  if (l.triangulos && m.triangulos > l.triangulos) mal.push(`${m.triangulos} triángulos; el tope es ${l.triangulos}`); if (m.mb > l.mb) mal.push(`pesa ${m.mb} MB; el tope es ${l.mb}`);
  if (tipo !== 'movimiento' && !m.triangulos) mal.push('no tiene malla'); if (l.huesos) falta(HUESOS, m.nodos, 'huesos'); if (l.bocas) falta(BOCAS, m.formas, 'bocas'); if (l.materiales) falta(l.materiales, m.materiales, 'materiales');
  if (l.puntos) falta(l.puntos, m.nodos, 'puntos'); if (l.ruedas && m.nodos.filter((n) => /^rueda/.test(n ?? '')).length < l.ruedas) mal.push('las ruedas no están sueltas'); if (l.animacion && !m.animaciones.length) mal.push('no trae movimiento');
  return mal;
}
if (process.argv[1]?.endsWith('revisar-modelo.mjs')) {
  const a = process.argv.slice(2); const t = a.indexOf('--tipo'); const tipo = t < 0 ? 'objeto' : a[t + 1]; const f = a.find((x, i) => !x.startsWith('--') && i !== t + 1 || (t < 0 && !x.startsWith('--')));
  if (!f) { console.error('Dime qué archivo.'); process.exit(2); } const m = medir(readFileSync(f)); const mal = juzgar(m, tipo);
  if (a.includes('--json')) console.log(JSON.stringify({ ...m, mal })); else { console.log(`${f} como ${tipo}\n${m.triangulos} triángulos · ${m.mb} MB · ${m.huesos} huesos · ${m.formas.length} formas de cara · ${m.materiales.length} materiales · ${m.animaciones.map((x) => `${x.nombre} ${x.segundos}s`).join(', ') || 'sin movimientos'}`); console.log(mal.length ? mal.map((x) => `MAL  ${x}`).join('\n') : 'BIEN'); }
  process.exit(mal.length ? 1 : 0);
}
