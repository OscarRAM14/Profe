// Profe+ v1.2.0 · Arquitectura de varias carreras: paquete de Técnico en Administración de Recursos Humanos (módulos rI…rV,
// en pantalla «Módulo I…V»), secciones compartidas con Mecatrónica y Mecatrónica sin cambios. No depende del contenido de rh1s1.js/rh1s2.js.
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
const PORT = process.env.PORT || 8765;
const OUT = (process.env.OUT_DIR || '/tmp/profeplus-pruebas') + '/t203';
mkdirSync(OUT, { recursive: true });
const ok = (n, c, x) => console.log((c ? 'OK   ' : 'FALLA') + ' ' + n + (x !== undefined ? ' → ' + x : ''));
const URL = 'http://localhost:' + PORT + '/';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(URL + '#/inicio'); await p.waitForTimeout(1800);

// 1) programa y funciones
const t1 = await p.evaluate(() => ({
  mods: E.modsCarrera('rh'), nom: E.PROGRAMA.modulos.rI.nombre, sm: Object.keys(E.PROGRAMA.modulos.rI.sub), h: [E.PROGRAMA.modulos.rI.sub['1'].horas, E.PROGRAMA.modulos.rI.sub['2'].horas],
  ac: E.PROGRAMA.modulos.rI.sub['1'].ac.map(a => a.desarrollo.length).concat(E.PROGRAMA.modulos.rI.sub['2'].ac.map(a => a.desarrollo.length)),
  sem: E.modsCarrera('rh').map(k => E.PROGRAMA.modulos[k].semestre), num: [E.modNum('rIII'), E.modNum('II'), E.carreraMod('rIV'), E.carreraMod('IV')],
  mec: Object.keys(E.PROGRAMA.modulos).filter(k => !/^r/.test(k)), fuente: E.fuenteMod('rI'), def: E.paq.on('rh'), modc: E.MODC.rI.archivos
}));
ok('5 módulos de RH con claves rI…rV y semestres 2° a 6°', JSON.stringify(t1.mods) === '["rI","rII","rIII","rIV","rV"]' && JSON.stringify(t1.sem) === '[2,3,4,5,6]');
ok('Módulo I: 2 submódulos de 160 h y 112 h con 2+5 y 3+4 desarrollos del programa', JSON.stringify(t1.h) === '[160,112]' && JSON.stringify(t1.ac) === '[2,5,3,4]', JSON.stringify(t1.ac));
ok('E.modNum y E.carreraMod', JSON.stringify(t1.num) === '["III","II","rh","mec"]');
ok('Mecatrónica conserva sus 5 módulos', JSON.stringify(t1.mec) === '["I","II","III","IV","V"]');
ok('fuente del programa de RH (clave 3042100007-23)', /3042100007-23/.test(t1.fuente));
ok('el paquete de RH viene apagado y su contenido en rh1s1.js y rh1s2.js', t1.def === false && t1.modc.join() === 'rh1s1.js,rh1s2.js');

// 2) con RH encendido y Mecatrónica apagada: secciones compartidas sí, las del taller no
await p.evaluate(() => { E.store.update('config', c => { c.paquetes = Object.assign({}, c.paquetes, { rh: true, mec: false }); }, {}); E.render(); });
await p.waitForTimeout(300);
const t2 = await p.evaluate(() => ({ si: ['temas', 'examen', 'proyecto', 'cobertura', 'ideas'].map(r => E.paq.bloquea(r)), no: ['freecad', 'normas', 'seguridad', 'simuladores', 'inventario'].map(r => E.paq.bloquea(r)) }));
ok('Temas, Examen, Proyecto, Cobertura e Ideas se ven', t2.si.every(x => x === false), JSON.stringify(t2.si));
ok('FreeCAD, Normas, Seguridad, Simuladores e Inventario se esconden', t2.no.every(x => x === true), JSON.stringify(t2.no));

// 3) crear un grupo de RH Módulo I desde el formulario
await p.goto(URL + '#/grupos'); await p.waitForTimeout(500);
await p.waitForSelector('#gn-mat');
const opts = await p.$$eval('#gn-mat option', os => os.map(o => o.value));
ok('al crear grupo aparecen los 5 módulos de RH', ['rh-I', 'rh-II', 'rh-III', 'rh-IV', 'rh-V'].every(v => opts.includes(v)), opts.filter(v => /^rh-/.test(v)).join(','));
await p.selectOption('#gn-mat', 'rh-I'); await p.waitForTimeout(250);
const form = await p.evaluate(() => ({ car: E.ui.gn.carrera, mod: E.ui.gn.modulo, sel: Array.from(document.querySelectorAll('select[data-f="modulo"] option')).map(o => o.textContent) }));
ok('el formulario pone la carrera de RH y el Módulo I', form.mod === 'rI' && form.car === 'TÉCNICO EN ADMINISTRACIÓN DE RECURSOS HUMANOS', JSON.stringify(form.car));
ok('el selector de módulo solo muestra los de RH y sin la «r»', form.sel.length === 5 && form.sel.every(t => /^(I|II|III|IV|V) · /.test(t)), form.sel.join(' | '));
const llena = async (sel, v) => { await p.fill(sel, v); await p.dispatchEvent(sel, 'change'); };
await llena('.g-nuevo [data-f="grupo"]', '2B');
await p.waitForTimeout(150);
await p.evaluate(() => document.querySelector('[data-act="gn-crear"]').click()); await p.waitForTimeout(600);
const g = await p.evaluate(() => { const g = E.data.grupoActual(); return g ? { id: g.id, modulo: g.modulo, carrera: g.carrera, mat: g.materiaId, sem: g.semestre, flujo: !!g.flujo } : null; });
ok('se guarda con modulo «rI», carrera de RH y 2° semestre', g && g.modulo === 'rI' && /RECURSOS HUMANOS/.test(g.carrera) && g.mat === 'rh-I' && g.sem === '2', JSON.stringify(g));

// 4) en pantalla e impresos dice «Módulo I», nunca «Módulo rI»
const textos = [];
for (const r of ['grupos', 'temas', 'clases', 'examen', 'proyecto', 'cobertura', 'planeaciones', 'ideas']) {
  await p.goto(URL + '#/' + r); await p.waitForTimeout(450);
  textos.push(r + ':' + await p.evaluate(() => document.getElementById('app').innerText));
}
const imp = await p.evaluate(() => { const g = E.data.grupoActual(), out = []; try { out.push(E.paq.carreraTxt(g)); } catch (e) { out.push('ERR ' + e.message); }
  try { const p = E.calc.parcialActual(); const pl = E.planes && E.planes.nueva ? E.planes.nueva(g, p.id) : null; if (pl) out.push(JSON.stringify(pl.recursos || {})); } catch (e) { out.push('ERR plan ' + e.message); }
  return out.join(' || '); });
const todo = textos.join('\n') + '\n' + imp;
ok('ninguna pantalla dice «Módulo rI»', !/M[oó]dulo r[IV]|MÓDULO r[IV]/.test(todo), (todo.match(/.{0,40}M[oó]dulo r[IV].{0,20}/) || [''])[0]);
ok('el grupo se describe como «Módulo I»', /Módulo I\b/.test(textos[0]));
await p.goto(URL + '#/temas'); await p.waitForTimeout(500);
const tm = await p.evaluate(() => Array.from(document.querySelectorAll('select[data-ch="temas-mod"] option')).map(o => o.textContent));
const gen = await p.evaluate(() => document.getElementById('app').innerText);
ok('Temas de RH no muestra «¿Qué es la Mecatrónica?»', !/Qué es la Mecatrónica/.test(gen));
ok('Temas: el selector de módulo es de RH', tm.length === 5 && /^Módulo I · Gestiona trámites/.test(tm[0]), tm[0]);
await p.screenshot({ path: OUT + '/01-temas-rh.png' });

// 5) Mecatrónica sigue igual
await p.evaluate(() => { E.store.update('config', c => { c.paquetes.mec = true; }, {}); });
const mec = await p.evaluate(() => { E.store.put('grupo:2AMEC', { id: '2AMEC', nombre: '2°A Mecatrónica', carrera: 'TÉCNICO EN MECATRÓNICA', semestre: '2', grupo: '2A', tipo: 'modulo', materiaId: 'mec-I', modulo: 'I', submodulos: {}, alumnos: [] });
  const g = E.store.get('grupo:2AMEC'); return { txt: E.paq.carreraTxt(g), car: E.carreraDe(g), mods: E.modsCarrera(E.carreraMod(g.modulo)), fuente: E.fuenteMod('I') }; });
ok('un grupo de Mecatrónica Módulo I conserva su carrera, módulos y fuente', /Módulo I/.test(mec.txt) && mec.car === 'Técnico en Mecatrónica' && mec.mods.join() === 'I,II,III,IV,V' && /3071300008-23/.test(mec.fuente), JSON.stringify(mec));
const fl = await p.evaluate(() => ['freecad', 'normas'].map(r => E.paq.bloquea(r)));
ok('con Mecatrónica encendida vuelven FreeCAD y Normas', fl.every(x => x === false));
ok('sin errores de JavaScript', errs.length === 0, errs.slice(0, 3).join(' | '));
await b.close();
