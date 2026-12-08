// Profe+ v1.6.0 · Módulo V de Técnico en Administración de Recursos Humanos (rh5s1.js y rh5s2.js): programa oficial en la app,
// contenido que se carga con un grupo de RH de 6° semestre y que usan Temas, Clases, Banco, Proyecto, proyector y Planeación.
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
const PORT = process.env.PORT || 8765;
const OUT = (process.env.OUT_DIR || '/tmp/profeplus-pruebas') + '/t208';
mkdirSync(OUT, { recursive: true });
const ok = (n, c, x) => console.log((c ? 'OK   ' : 'FALLA') + ' ' + n + (x !== undefined ? ' → ' + x : ''));
const URL = 'http://localhost:' + PORT + '/';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(URL + '#/inicio'); await p.waitForTimeout(1800);

// programa oficial del Módulo V
const pr = await p.evaluate(() => { const m = E.PROGRAMA.modulos.rV; return { h: [m.sub['1'].horas, m.sub['2'].horas], ac: m.sub['1'].ac.map(a => a.desarrollo.length).concat(m.sub['2'].ac.map(a => a.desarrollo.length)), inst: m.sub['1'].ac.map(a => a.instr).concat(m.sub['2'].ac.map(a => a.instr)), fu: m.fuentes.length, arch: E.MODC.rV.archivos.join() }; });
ok('programa del Módulo V: 128 h y 64 h, actividades clave 5+3+3+2 y 2+2+3 con su instrumento', JSON.stringify(pr.h) === '[128,64]' && JSON.stringify(pr.ac) === '[5,3,3,2,2,2,3]' && pr.inst.join() === 'LC,R,R,LC,R,R,LC' && pr.fu >= 6, JSON.stringify(pr));
ok('contenido en rh5s1.js y rh5s2.js', pr.arch === 'rh5s1.js,rh5s2.js');

await p.evaluate(() => {
  E.store.update('config', c => { c.paquetes = Object.assign({}, c.paquetes, { rh: true }); }, {});
  const ps = E.data.parciales(), sub = {}; ps.forEach((x, i) => { sub[x.id] = i < 2 ? '1' : '2'; });
  E.store.put('grupo:6BRH', { id: '6BRH', nombre: '6°B RH', carrera: 'TÉCNICO EN ADMINISTRACIÓN DE RECURSOS HUMANOS', semestre: '6', grupo: '6B', tipo: 'modulo', materiaId: 'rh-V', paquete: 'rh', modulo: 'rV', submodulos: sub, flujo: true,
    horario: [{ dia: 1, inicio: '07:30', fin: '10:00', horas: 3 }, { dia: 2, inicio: '07:30', fin: '10:00', horas: 3, lugar: 'computo' }, { dia: 3, inicio: '07:30', fin: '10:00', horas: 3 }, { dia: 4, inicio: '07:30', fin: '10:00', horas: 3, lugar: 'computo' }, { dia: 5, inicio: '07:30', fin: '10:00', horas: 3 }],
    alumnos: [{ id: 'a1', nombre: 'Alumna Ejemplo', n: 1 }] });
  E.store.update('config', c => { c.grupoActivo = '6BRH'; }, {});
});
const cargo = await p.evaluate(async () => { await E.mods.cargar('rV'); return E.mods.listo('rV'); });
ok('el contenido del Módulo V se carga', cargo);
const t = await p.evaluate(() => { const a = E.mods.pack('rV-1') || {}, b2 = E.mods.pack('rV-2') || {};
  const n = x => (x || []).length, sh = x => (x || []).reduce((s, c) => s + (c.h || 0), 0);
  const ids = new Set((a.temas || []).concat(b2.temas || []).map(x => x.id));
  const acOK = (pk, sm) => (pk.clases || []).every(c => { const A = E.PROGRAMA.modulos.rV.sub[sm].ac[c.ac]; return c.ac == null || (A && (c.dc == null || c.dc < A.desarrollo.length)); });
  const titOK = (pk, sm) => (pk.temas || []).every(x => !x.ac || E.PROGRAMA.modulos.rV.sub[sm].ac.some(A => A.titulo === x.ac));
  return { t1: n(a.temas), t2: n(b2.temas), c1: n(a.clases), c2: n(b2.clases), h1: sh(a.clases), h2: sh(b2.clases), b1: n(a.banco), b2: n(b2.banco),
    banco: (E.BANCO || []).filter(q => ids.has(q.tema)).length, sm: (a.temas || []).every(x => x.sm === 'rV-1') && (b2.temas || []).every(x => x.sm === 'rV-2'),
    pref: Array.from(ids).every(id => /^rh5/.test(id)), ac: acOK(a, '1') && acOK(b2, '2'), tit: titOK(a, '1') && titOK(b2, '2'), proy: [(a.proyecto || {}).nombre, (b2.proyecto || {}).nombre] };
});
ok('Submódulo 1: 12 temas, 38+ clases (~90 h) y 70+ preguntas', t.t1 === 12 && t.c1 >= 38 && t.h1 >= 84 && t.b1 >= 70, JSON.stringify([t.t1, t.c1, t.h1, t.b1]));
ok('Submódulo 2: 12 temas, 20+ clases (~46 h) y 70+ preguntas', t.t2 === 12 && t.c2 >= 20 && t.h2 >= 42 && t.b2 >= 70, JSON.stringify([t.t2, t.c2, t.h2, t.b2]));
ok('temas en su submódulo, con ids rh5… y en el banco', t.sm && t.pref && t.banco >= 140, t.banco + ' preguntas');
ok('cada clase y tema apunta a una actividad clave y un desarrollo del programa', t.ac && t.tit);
ok('cada submódulo tiene su proyecto', !!t.proy[0] && !!t.proy[1], JSON.stringify(t.proy));

const vistas = {};
for (const r of ['temas', 'clases', 'proyecto', 'banco', 'cobertura']) { await p.goto(URL + '#/' + r); await p.waitForTimeout(700); vistas[r] = await p.evaluate(() => document.getElementById('app').innerText); }
await p.goto(URL + '#/temas'); await p.waitForTimeout(700); await p.screenshot({ path: OUT + '/01-temas.png' });
const tit = await p.evaluate(() => (E.mods.pack('rV-1').temas || []).concat(E.mods.pack('rV-2').temas || []).map(x => x.titulo));
ok('Temas muestra temas del Módulo V', tit.filter(x => vistas.temas.indexOf(x) >= 0).length >= 3);
const cls = await p.evaluate(() => (E.mods.pack('rV-1').clases || []).concat(E.mods.pack('rV-2').clases || []).map(x => x.t));
ok('Clases muestra clases del Módulo V y no de otro módulo', cls.some(x => vistas.clases.indexOf(x) >= 0) && !/multímetro|soldad|neumátic|organigrama de la empresa en la computadora/i.test(vistas.clases));
ok('nunca dice «Módulo rV»', !/Módulo rV|MÓDULO rV/.test(Object.values(vistas).join('\n')));
const pj = await p.evaluate(() => { const tm = E.mods.pack('rV-1').temas[0]; E.proj.abrir(tm, E.proj.slides(tm)); return { vis: !document.getElementById('proj').hidden, n: E.proj.s.length }; });
ok('un tema del Módulo V se proyecta', pj.vis && pj.n >= 6, JSON.stringify(pj));
await p.screenshot({ path: OUT + '/02-proyector.png' }); await p.evaluate(() => E.proj.close());
const pl = await p.evaluate(() => { try { const x = E.planes.nueva(E.data.grupoActual(), E.data.parciales()[0].id); return { ok: true, j: JSON.stringify(x) }; } catch (e) { return { ok: false, j: e.message }; } });
ok('la planeación sale con el programa de RH, Módulo V', pl.ok && /3042100007-23/.test(pl.j) && /M[óo]dulo V\b/.test(pl.j) && !/Mecatr/i.test(pl.j), pl.ok ? '' : pl.j);
const gen = await p.evaluate(() => { let malos = 0, n = 0; ['rV-1', 'rV-2'].forEach(k => { const g = E.mods.pack(k).gen || {}; Object.keys(g).forEach(id => { for (let i = 0; i < 50; i++) { n++; try { const r = g[id](Math.random); if (!r || /NaN|undefined|Infinity/.test(JSON.stringify(r))) malos++; } catch (e) { malos++; } } }); }); return { n, malos }; });
ok('los problemas que cambian de datos salen bien', gen.n >= 400 && gen.malos === 0, JSON.stringify(gen));
// los Módulos I a IV siguen igual
const m1 = await p.evaluate(async () => { await E.mods.cargar('rI'); await E.mods.cargar('rII'); await E.mods.cargar('rIII'); await E.mods.cargar('rIV'); return ['rI-1', 'rI-2', 'rII-1', 'rII-2', 'rIII-1', 'rIII-2', 'rIV-1', 'rIV-2'].map(k => (E.mods.pack(k).temas || []).length); });
ok('los Módulos I a IV de RH siguen completos', m1.join() === '12,12,12,12,12,12,12,12');
ok('sin errores de JavaScript', errs.length === 0, errs.slice(0, 3).join(' | '));
await b.close();
