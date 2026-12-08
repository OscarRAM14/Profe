// Profe+ · Etapa 2 (v1.1.0): 4° semestre con el Modelo Educativo 2025 y «Mi materia» (temas para proyectar, examen A/B
// con clave y planeación base editable) para Pensamiento matemático IV, CNEyT IV, Conciencia histórica I e Inglés IV.
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
const PORT = process.env.PORT || 8765;
const OUT = (process.env.OUT_DIR || '/tmp/profeplus-pruebas') + '/t201';
mkdirSync(OUT, { recursive: true });
const ok = (nombre, cond, extra) => console.log((cond ? 'OK   ' : 'FALLA') + ' ' + nombre + (extra !== undefined ? ' → ' + extra : ''));
const URL = 'http://localhost:' + PORT + '/';

const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
const p = await ctx.newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(URL + '#/inicio'); await p.waitForTimeout(1800);

// 1) paquete de 4° con la malla 2025 y traducción de los ids viejos
const t1 = await p.evaluate(() => ({ ids: E.paq.LISTA.find(x => x.k === 'bt4').materias.map(m => m.id), viejo: E.paq.materia('bt4-tsm1').id, rq: E.paq.materia('bt4-rq').id, ver: E.VERSION }));
ok('4° con la malla del Modelo 2025', JSON.stringify(t1.ids) === JSON.stringify(['bt4-pm4', 'bt4-cn4', 'bt4-ch1', 'bt4-ing4', 'bt4-cs3', 'bt4-mod3']), t1.ids.join(','));
ok('ids del MCCEMS 2023 se traducen (Temas selectos → PM IV, Reacciones → CNEyT IV)', t1.viejo === 'bt4-pm4' && t1.rq === 'bt4-cn4');
ok('versión 1.1 o posterior', /^1\.([1-9]|\d{2,})\.\d+$/.test(t1.ver), t1.ver);
const mig = await p.evaluate(() => {
  E.store.put('grupo:4AQ', { id: '4AQ', nombre: '4°A Reacciones químicas', tipo: 'asignatura', materiaId: 'bt4-rq', materia: 'Reacciones químicas', semestre: '4', grupo: '4A', alumnos: [] });
  E.reparar(); const g = E.store.get('grupo:4AQ'); return { id: g.materiaId, n: g.materia, de: g.migrado2025 };
});
ok('un grupo creado con el nombre viejo se actualiza solo', mig.id === 'bt4-cn4' && mig.n === 'CNEyT IV · El poder de la química' && mig.de === 'bt4-rq', JSON.stringify(mig));

// 2) Mi materia en el menú y la pantalla
await p.goto(URL + '#/materia'); await p.waitForTimeout(600);
ok('abre «Mi materia»', await p.evaluate(() => document.getElementById('vt').textContent === 'Mi materia'));
ok('aparece en la barra lateral', await p.evaluate(() => !!document.querySelector('.side a[data-r="materia"]')));
const tabs = await p.$$eval('[data-act="m4-mat"]', els => els.map(e => e.dataset.id));
ok('ofrece las 4 materias con contenido', JSON.stringify(tabs) === JSON.stringify(['bt4-pm4', 'bt4-cn4', 'bt4-ch1', 'bt4-ing4']), tabs.join(','));

// 3) cada materia y parcial: 3 temas y 40 preguntas en el banco
const res = [];
for (const id of tabs) for (const n of [1, 2, 3]) {
  await p.click('[data-act="m4-mat"][data-id="' + id + '"]'); await p.click('[data-act="m4-par"][data-n="' + n + '"]'); await p.waitForTimeout(80);
  const r = await p.evaluate(([id, n]) => { const c = E.materia.cuenta(E.C4[id], n); return { temas: document.querySelectorAll('.m4-tema').length, tot: c.vf + c.om + c.calc + c.ab }; }, [id, n]);
  res.push(id + ' P' + n + ': ' + r.temas + ' temas, ' + r.tot + ' preguntas');
  if (r.temas !== 3 || r.tot < 40) ok('contenido de ' + id + ' P' + n, false, JSON.stringify(r));
}
ok('12 parciales con 3 temas y al menos 40 preguntas cada uno', res.length === 12, res.length + ' parciales revisados');
await p.click('[data-act="m4-mat"][data-id="bt4-pm4"]'); await p.click('[data-act="m4-par"][data-n="1"]'); await p.waitForTimeout(100);
await p.screenshot({ path: OUT + '/01-temas.png', fullPage: false });

// 4) proyectar un tema con el proyector de la app
await p.click('[data-act="m4-proj"][data-id="pm4-razones"]'); await p.waitForTimeout(400);
const pj = await p.evaluate(() => ({ vis: !document.getElementById('proj').hidden, n: E.proj.s.length, h1: (document.querySelector('#proj h1') || {}).textContent }));
ok('el tema se proyecta en pantalla completa', pj.vis && pj.n >= 8 && pj.h1 === 'Razones trigonométricas', JSON.stringify(pj));
await p.screenshot({ path: OUT + '/02-proyector.png' });
await p.evaluate(() => E.proj.close());

// 5) examen A/B con clave
await p.click('[data-act="m4-tab"][data-k="examen"]'); await p.waitForTimeout(100);
await p.fill('#m4-n', '20'); await p.click('[data-act="m4-armar"]'); await p.waitForTimeout(200);
const ex = await p.evaluate(() => { const x = E.materia.examen(E.ui.m4ex), q = s => s.map(z => z.q);
  const tipos = {}; x.A.forEach(z => { tipos[z.t] = (tipos[z.t] || 0) + 1; });
  const calcA = x.A.filter(z => z.t === 'calc').map(z => z.q), calcB = x.B.filter(z => z.t === 'calc').map(z => z.q);
  const okOp = x.A.concat(x.B).filter(z => z.op).every(z => z.op.length === 4 && z.ok >= 0 && z.ok < 4);
  const de = E.materia.examen(E.ui.m4ex);
  return { n: x.A.length, nB: x.B.length, tipos: tipos, distinto: JSON.stringify(q(x.A)) !== JSON.stringify(q(x.B)), calcDistinto: calcA.join() !== calcB.join(), okOp: okOp, estable: JSON.stringify(q(de.A)) === JSON.stringify(q(x.A)), prev: document.querySelectorAll('.m4-ex li').length,
    htmlA: (E.materia.htmlExamen(x, 'A').match(/<li>/g) || []).length, clave: /Versión A[\s\S]*Versión B/.test(E.materia.htmlClave(x)) };
});
ok('examen de 20 preguntas en las dos versiones', ex.n === 20 && ex.nB === 20 && ex.prev === 20 && ex.htmlA === 20, JSON.stringify(ex.tipos));
ok('trae los 4 tipos (V/F, opción, problemas, abiertas)', ex.tipos.vf >= 4 && ex.tipos.om >= 6 && ex.tipos.calc >= 2 && ex.tipos.ab >= 2, JSON.stringify(ex.tipos));
ok('la versión B cambia el orden y los problemas cambian de datos', ex.distinto && ex.calcDistinto);
ok('cada pregunta de opción tiene 4 opciones y su respuesta marcada', ex.okOp);
ok('el mismo examen sale igual al volver a abrirlo (semilla)', ex.estable);
ok('la clave trae las dos versiones', ex.clave);
const gens = await p.evaluate(() => { const r = []; for (let sd = 1; sd <= 30; sd++) { const x = E.materia.arma(E.C4['bt4-pm4'], 1, 20, sd).filter(z => z.t === 'calc').map(z => z.gen); const dist = new Set(E.C4['bt4-pm4'].parciales[0].gen).size; r.push(new Set(x).size === Math.min(x.length, dist)); } return r.every(Boolean); });
ok('los problemas usan primero tipos distintos (se repiten solo si faltan)', gens);
await p.screenshot({ path: OUT + '/03-examen.png' });
await p.click('[data-act="m4-imp"][data-v="A"]'); await p.waitForTimeout(500);
ok('imprimir abre la vista previa', await p.evaluate(() => /Vista previa/.test(document.body.innerText)));
await p.keyboard.press('Escape'); await p.evaluate(() => E.modal && E.modal.close && E.modal.close()); await p.waitForTimeout(200);

// en materias sin problemas generados, el examen se arma solo con preguntas fijas
const sinGen = await p.evaluate(() => { const r = {}; ['bt4-ch1', 'bt4-ing4'].forEach(id => [1, 2, 3].forEach(n => { const x = E.materia.examen({ mat: id, pn: n, n: 25, seed: 7 }); r[id + n] = x.A.length + '/' + x.A.filter(z => z.t === 'calc').length; })); return r; });
ok('Historia e Inglés: 25 preguntas sin problemas generados', Object.values(sinGen).every(v => v === '25/0'), JSON.stringify(sinGen));

// 6) planeación base editable que se guarda
await p.click('[data-act="m4-tab"][data-k="plan"]'); await p.waitForTimeout(100);
const base = await p.evaluate(() => ({ n: document.querySelectorAll('.m4-plan').length, txt: document.querySelector('[data-f="desarrollo"]').value }));
ok('planeación base con un renglón por tema', base.n === 3 && /clinómetro|triángulos|regla y compás/.test(base.txt), base.n);
await p.fill('.m4-plan textarea[data-f="desarrollo"]', 'Práctica con el clinómetro en el patio, 2 horas.');
await p.evaluate(() => document.querySelector('.m4-plan textarea[data-f="desarrollo"]').dispatchEvent(new Event('change', { bubbles: true })));
await p.waitForTimeout(700);
await p.screenshot({ path: OUT + '/04-planeacion.png' });
await p.reload(); await p.waitForTimeout(1800);
await p.goto(URL + '#/materia'); await p.waitForTimeout(500);
await p.evaluate(() => { E.ui.m4mat = 'bt4-pm4'; E.ui.m4p = 1; E.ui.m4tab = 'plan'; E.render(); }); await p.waitForTimeout(400);
const persist = await p.evaluate(() => { const el = document.querySelector('.m4-plan textarea[data-f="desarrollo"]'); return el ? el.value : 'sin planeación en pantalla: ' + document.getElementById('vt').textContent; });
ok('lo que cambias en la planeación se guarda', persist === 'Práctica con el clinómetro en el patio, 2 horas.', persist);
const ph = await p.evaluate(() => E.materia.htmlPlan(E.C4['bt4-pm4'], 1));
ok('la planeación impresa trae meta, propósitos, tu cambio y la fuente', /Meta educativa/.test(ph) && /Propósitos formativos/.test(ph) && /clinómetro en el patio/.test(ph) && /COSFAC/.test(ph));

// 7) con el paquete de 4° apagado, «Mi materia» no aparece
await p.evaluate(() => { E.store.update('config', c => { c.paquetes = Object.assign({}, c.paquetes, { bt4: false }); }, {}); if (E.pintaSide) E.pintaSide(); E.render(); }); await p.waitForTimeout(400);
const off = await p.evaluate(() => ({ bloq: E.paq.bloquea('materia'), side: !!document.querySelector('.side a[data-r="materia"]') }));
ok('sin el paquete de 4°, la sección se esconde del menú', off.bloq === true && off.side === false, JSON.stringify(off));
await p.evaluate(() => E.store.update('config', c => { c.paquetes.bt4 = true; }, {}));

ok('sin errores de JavaScript', errs.length === 0, errs.slice(0, 3).join(' | '));
await b.close();
