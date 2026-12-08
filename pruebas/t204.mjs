// Profe+ v1.2.0 · Contenido del Módulo I de Técnico en Administración de Recursos Humanos (rh1s1.js y rh1s2.js) dentro de la app:
// se carga al tener un grupo de RH, Temas/Clases/Banco/Proyecto/Planeación lo usan y no se mezcla con Mecatrónica.
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
const PORT = process.env.PORT || 8765;
const OUT = (process.env.OUT_DIR || '/tmp/profeplus-pruebas') + '/t204';
mkdirSync(OUT, { recursive: true });
const ok = (n, c, x) => console.log((c ? 'OK   ' : 'FALLA') + ' ' + n + (x !== undefined ? ' → ' + x : ''));
const URL = 'http://localhost:' + PORT + '/';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(URL + '#/inicio'); await p.waitForTimeout(1800);

// grupo de RH, Módulo I, con el submódulo 1 en los parciales 1 y 2 y el 2 en el 3
await p.evaluate(() => {
  E.store.update('config', c => { c.paquetes = Object.assign({}, c.paquetes, { rh: true }); }, {});
  const ps = E.data.parciales(), sub = {}; ps.forEach((x, i) => { sub[x.id] = i < 2 ? '1' : '2'; });
  E.store.put('grupo:2BRH', { id: '2BRH', nombre: '2°B RH', carrera: 'TÉCNICO EN ADMINISTRACIÓN DE RECURSOS HUMANOS', semestre: '2', grupo: '2B', tipo: 'modulo', materiaId: 'rh-I', paquete: 'rh', modulo: 'rI', submodulos: sub, horario: [], alumnos: [{ id: 'a1', nombre: 'Alumna Ejemplo', n: 1 }] });
  E.store.update('config', c => { c.grupoActivo = '2BRH'; }, {});
});
const cargo = await p.evaluate(async () => { await E.mods.cargar('rI'); return E.mods.listo('rI'); });
ok('el contenido de RH (rh1s1.js y rh1s2.js) se carga', cargo);
const t = await p.evaluate(() => { const a = E.mods.pack('rI-1') || {}, b2 = E.mods.pack('rI-2') || {};
  const n = x => (x || []).length, sh = x => (x || []).reduce((s, c) => s + (c.h || 0), 0);
  const ids = new Set((a.temas || []).concat(b2.temas || []).map(x => x.id));
  const bancoRH = (E.BANCO || []).filter(q => ids.has(q.tema));
  return { t1: n(a.temas), t2: n(b2.temas), c1: n(a.clases), c2: n(b2.clases), h1: sh(a.clases), h2: sh(b2.clases), b1: n(a.banco), b2: n(b2.banco), banco: bancoRH.length,
    sm: (a.temas || []).every(x => x.sm === 'rI-1') && (b2.temas || []).every(x => x.sm === 'rI-2'), proy: [(a.proyecto || {}).nombre, (b2.proyecto || {}).nombre],
    mec: (E.BANCO || []).filter(q => /^m\d/.test(q.id)).length, enTemas: (a.temas || []).every(x => (E.TEMAS || []).some(y => y.id === x.id)) };
});
ok('Submódulo 1: 12 temas, 42 clases (~93 h) y 72 preguntas', t.t1 === 12 && t.c1 >= 38 && t.h1 >= 90 && t.b1 >= 70, JSON.stringify([t.t1, t.c1, t.h1, t.b1]));
ok('Submódulo 2: 12 temas, 40 clases (~79 h) y 72 preguntas', t.t2 === 12 && t.c2 >= 36 && t.h2 >= 75 && t.b2 >= 70, JSON.stringify([t.t2, t.c2, t.h2, t.b2]));
ok('los temas quedan en su submódulo (rI-1, rI-2) y en el catálogo de temas', t.sm && t.enTemas);
ok('las 144 preguntas de RH entran al banco sin quitar las de Mecatrónica', t.banco >= 140 && t.mec > 0, t.banco + ' RH · ' + t.mec + ' Mecatrónica');
ok('proyectos oficiales: planeación estratégica y manual de comunicación', /planeaci/i.test(t.proy[0] || '') && /manual/i.test(t.proy[1] || ''), JSON.stringify(t.proy));

// pantallas con el grupo de RH
const vistas = {};
for (const r of ['temas', 'clases', 'proyecto', 'cobertura', 'banco']) {
  await p.goto(URL + '#/' + r); await p.waitForTimeout(700);
  vistas[r] = await p.evaluate(() => document.getElementById('app').innerText);
}
await p.goto(URL + '#/temas'); await p.waitForTimeout(700); await p.screenshot({ path: OUT + '/01-temas-rh.png' });
await p.goto(URL + '#/clases'); await p.waitForTimeout(700); await p.screenshot({ path: OUT + '/02-clases-rh.png' });
const titulosRH = await p.evaluate(() => (E.mods.pack('rI-1').temas || []).concat(E.mods.pack('rI-2').temas || []).map(x => x.titulo));
const vistos = titulosRH.filter(x => vistas.temas.indexOf(x) >= 0);
ok('Temas muestra los temas de RH del submódulo en curso', vistos.length >= 3, vistos.length + ' temas de RH en pantalla');
const clasesRH = await p.evaluate(() => (E.mods.pack('rI-1').clases || []).concat(E.mods.pack('rI-2').clases || []).map(x => x.t));
ok('Clases muestra clases de RH y no de Mecatrónica', clasesRH.some(x => vistas.clases.indexOf(x) >= 0) && /Submódulo/.test(vistas.clases) && !/multímetro|soldad|neumátic/i.test(vistas.clases));
const todo = Object.values(vistas).join('\n');
ok('en ninguna pantalla aparece «Módulo rI»', !/Módulo rI|MÓDULO rI/.test(todo));

// presentar un tema de RH con el proyector
const pj = await p.evaluate(() => { const tm = E.mods.pack('rI-2').temas[0]; E.proj.abrir(tm, E.proj.slides(tm)); return { vis: !document.getElementById('proj').hidden, n: E.proj.s.length, t: tm.titulo }; });
ok('un tema de RH se proyecta', pj.vis && pj.n >= 6, JSON.stringify(pj));
await p.screenshot({ path: OUT + '/03-proyector-rh.png' });
await p.evaluate(() => E.proj.close());

// planeación del parcial 1 con datos del programa de RH
const pl = await p.evaluate(() => { try { const pid = E.data.parciales()[0].id, x = E.planes.nueva(E.data.grupoActual(), pid); return { ok: true, j: JSON.stringify(x) }; } catch (e) { return { ok: false, j: e.message }; } });
ok('la planeación sale con el programa de RH (clave 3042100007-23) y sin Mecatrónica', pl.ok && /3042100007-23/.test(pl.j) && !/Mecatr/i.test(pl.j), pl.ok ? '' : pl.j);

// palabras prohibidas y generadores
const gen = await p.evaluate(() => { let malos = 0, n = 0; ['rI-1', 'rI-2'].forEach(k => { const g = E.mods.pack(k).gen || {}; Object.keys(g).forEach(id => { for (let i = 0; i < 50; i++) { n++; try { const r = g[id](Math.random); const txt = JSON.stringify(r); if (!r || /NaN|undefined|Infinity/.test(txt)) malos++; } catch (e) { malos++; } } }); }); return { n, malos }; });
ok('los problemas que cambian de datos salen bien', gen.n >= 400 && gen.malos === 0, JSON.stringify(gen));
ok('sin errores de JavaScript', errs.length === 0, errs.slice(0, 3).join(' | '));
await b.close();
