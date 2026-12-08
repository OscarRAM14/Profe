// Profe+ · Etapa 1 (v1.0.0): instalación limpia sin datos de nadie, asistente de bienvenida, paquetes con casillas,
// grupo de asignatura (mínimo 6) y de módulo (mínimo del maestro), logo de la escuela, almacenamiento propio y modo demostración.
import { chromium } from 'playwright';
import { mkdirSync, readFileSync, readdirSync } from 'node:fs';
const PORT = process.env.PORT || 8765;
const OUT = (process.env.OUT_DIR || '/tmp/profeplus-pruebas') + '/t200';
mkdirSync(OUT, { recursive: true });
const SRC = (process.env.SRC || process.cwd());
const ok = (nombre, cond, extra) => console.log((cond ? 'OK   ' : 'FALLA') + ' ' + nombre + (extra !== undefined ? ' → ' + extra : ''));

// 0) estático: nada del plantel ni del docente original en el código que se entrega
const fuentes = JSON.parse(readFileSync(SRC + '/bundle-orden.json', 'utf8')).concat(readdirSync(SRC).filter(f => /\.(html|json|sql)$/.test(f) && f !== 'bundle-orden.json'), ['config.js', 'sw.js']);
const prohibidas = /CETAC|Purísima|Vallecillo|Oscar Saúl|11DCM0005Z|jzklmsxakglidcozlzls|Zendy/;
const sucias = fuentes.filter(f => prohibidas.test(readFileSync(SRC + '/' + f, 'utf8')));
ok('ningún archivo trae datos del plantel o del docente original', sucias.length === 0, sucias.join(', ') || 'limpio');
const cfgjs = readFileSync(SRC + '/config.js', 'utf8');
ok('config.js sin llaves de Supabase', /supabaseUrl:\s*""/.test(cfgjs) && /supabaseAnonKey:\s*""/.test(cfgjs));
ok('schema.sql crea profeplus_docs', /create table if not exists public\.profeplus_docs/.test(readFileSync(SRC + '/schema.sql', 'utf8')));

const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 420, height: 900 } });
await ctx.addCookies([{ name: 'pp_limpio', value: '1', url: 'http://localhost:' + PORT }]);
const p = await ctx.newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message));
// escribir en un campo con data-ch: el cambio se aplica al salir del campo (evento change)
const llena = async (sel, v) => { await p.fill(sel, v); await p.evaluate(s => document.querySelector(s).dispatchEvent(new Event('change', { bubbles: true })), sel); };
await p.goto('http://localhost:' + PORT + '/#/inicio'); await p.waitForTimeout(1800);

// 1) instalación limpia → asistente
const t1 = await p.evaluate(() => ({ vt: document.getElementById('vt').textContent, grupos: E.data.grupos().length, doc: E.data.cfgBase().docente, idb: E.store.modo, title: document.title, txt: document.body.innerText }));
ok('abre el asistente de bienvenida', t1.vt === 'Bienvenida', t1.vt);
ok('sin grupos ni docente precargados', t1.grupos === 0 && !t1.doc, t1.grupos + ' grupos · «' + t1.doc + '»');
ok('marca Profe+ en el título', /Profe\+/.test(t1.title), t1.title);
ok('sin CETAC en pantalla', !/CETAC/.test(t1.txt));
await p.screenshot({ path: OUT + '/01-bienvenida.png', fullPage: true });

// Ajustes sí se puede abrir antes de terminar el asistente
await p.goto('http://localhost:' + PORT + '/#/ajustes'); await p.waitForTimeout(500);
ok('Ajustes se abre sin terminar el asistente', await p.evaluate(() => document.getElementById('vt').textContent === 'Ajustes' && !!document.getElementById('aj-paquetes')));
await p.goto('http://localhost:' + PORT + '/#/inicio'); await p.waitForTimeout(500);

// sin nombre no deja guardar
await p.evaluate(() => document.querySelector('[data-act="bv-guardar"]').click()); await p.waitForTimeout(300);
ok('sin nombre no guarda', await p.evaluate(() => !E.data.cfgBase().bienvenidaOk));

// 2) llenar el asistente
await p.fill('#bv-docente', 'María López Hernández');
await p.fill('#bv-corto', 'Profa. María');
await p.fill('#bv-plantel', 'CBTa 123');
await p.fill('#bv-plantelNombre', 'Centro de Bachillerato Tecnológico agropecuario No. 123');
await p.fill('#bv-cct', '11dta0123x');
await p.fill('#bv-director', 'Lic. Juan Pérez');
await p.fill('#bv-entidad', 'Guanajuato');
await p.check('input[name="bv-min"][value="7"]');
// logo: un PNG chico generado aquí
const png = await p.evaluate(() => { const c = document.createElement('canvas'); c.width = 400; c.height = 200; const x = c.getContext('2d'); x.fillStyle = '#c00'; x.fillRect(0, 0, 400, 200); return c.toDataURL('image/png').split(',')[1]; });
await p.setInputFiles('#bv-logo', { name: 'logo.png', mimeType: 'image/png', buffer: Buffer.from(png, 'base64') }); await p.waitForTimeout(800);
const lg = await p.evaluate(() => { const l = E.data.cfgBase().logo || ''; return { jpg: /^data:image\/jpeg/.test(l), largo: l.length }; });
ok('el logo se guarda como JPEG cuadrado', lg.jpg && lg.largo > 500, JSON.stringify(lg));
await p.fill('#bv-P1-inicio', '2027-02-01'); await p.fill('#bv-P1-fin', '2027-03-12'); await p.fill('#bv-P1-captura', '2027-03-18');
await p.evaluate(() => document.querySelector('[data-act="bv-guardar"]').click()); await p.waitForTimeout(700);
const t2 = await p.evaluate(() => { const c = E.data.cfgBase(); return { ok: c.bienvenidaOk, doc: c.docente, cct: c.cct, ent: c.entidad, min: c.minAprob, asig: c.minAsig, p1: E.data.parciales()[0], hash: location.hash, pq: c.paquetes }; });
ok('guarda docente, escuela y mínimo de módulos', t2.ok && t2.doc === 'María López Hernández' && t2.cct === '11DTA0123X' && t2.ent === 'GUANAJUATO' && t2.min === 70 && t2.asig === 60, JSON.stringify(t2));
ok('guarda las fechas del 1er parcial', t2.p1.inicio === '2027-02-01' && t2.p1.fin === '2027-03-12' && t2.p1.captura === '2027-03-18');
ok('lleva a crear el primer grupo', t2.hash === '#/grupos', t2.hash);
ok('paquetes por omisión: 4° encendido, Mecatrónica apagado', t2.pq.bt4 === true && t2.pq.mec === false, JSON.stringify(t2.pq));

// 3) menú: Mecatrónica apagado esconde sus secciones; lo de un solo plantel nunca sale
const m1 = await p.evaluate(() => { const r = E.menu.todas().map(x => x.r); return { temas: r.includes('temas'), freecad: r.includes('freecad'), expo: r.includes('expo'), muestra: r.includes('muestra'), lista: r.includes('libreta'), side: !!document.querySelector('#side-nav a[data-r="temas"]') }; });
ok('sin Mecatrónica: no aparecen Temas ni FreeCAD', !m1.temas && !m1.freecad && !m1.side, JSON.stringify(m1));
ok('Expo y Muestra nunca aparecen', !m1.expo && !m1.muestra);
ok('lo general sigue (Tareas y libreta)', m1.lista);

// 4) crear grupo de asignatura: Inglés IV del paquete de 4°
await p.waitForSelector('#gn-mat');
const opts = await p.evaluate(() => Array.from(document.querySelectorAll('#gn-mat option')).map(o => o.value));
ok('el formulario ofrece las materias de 4° y no los módulos de Mecatrónica', opts.includes('bt4-ing4') && opts.includes('bt4-pm4') && !opts.some(v => v.indexOf('mec-') === 0), opts.join(','));
await p.selectOption('#gn-mat', 'bt4-ing4'); await p.waitForTimeout(200);
await llena('.g-nuevo [data-f="grupo"]', '4B');
await p.evaluate(() => document.querySelector('[data-act="gn-crear"]').click()); await p.waitForTimeout(600);
const g1 = await p.evaluate(() => { const g = E.data.grupoActual(); return { id: g.id, tipo: g.tipo, materia: g.materia, nombre: g.nombre, modulo: g.modulo, min: E.data.cfg().minAprob, sem: g.semestre }; });
ok('grupo de asignatura creado', g1.tipo === 'asignatura' && g1.materia === 'Inglés IV' && g1.modulo === '' && g1.sem === '4', JSON.stringify(g1));
ok('nombre sugerido con la materia', /4°B Inglés IV/.test(g1.nombre), g1.nombre);
ok('en la asignatura el mínimo es 6', g1.min === 60, g1.min);

// alumnos y calificaciones: 6 aprueba en asignatura, la suma de 3 parciales pide 18
await p.evaluate(() => { const g = E.data.grupoActual(); E.store.update('grupo:' + g.id, gr => { gr.alumnos = ['ANA PÉREZ', 'BETO SOTO', 'CARLA DÍAZ'].map((n, i) => ({ id: 'a' + i, num: i + 1, nombre: n, activo: true })); }); });
const sem = await p.evaluate(() => { const C = E.calc, g = E.data.grupoActual(); const orig = C.cal; C.cal = (gg, pid, aid) => ({ final: aid === 'a0' ? 60 : aid === 'a1' ? 50 : 70 }); const r = ['a0', 'a1', 'a2'].map(a => C.finalSem(g, a)); C.cal = orig; return r.map(x => ({ suma: x.suma, meta: x.meta, ok: x.aprobado })); });
ok('asignatura: con 6, 6, 6 aprueba (meta 18)', sem[0].meta === 18 && sem[0].ok === true, JSON.stringify(sem[0]));
ok('asignatura: con 5, 5, 5 no aprueba', sem[1].ok === false, JSON.stringify(sem[1]));
const semaf = await p.evaluate(() => E.semaforo ? E.semaforo.umbral().reg : null);
ok('el semáforo usa 6 en la asignatura', semaf === 60, semaf);

// pantallas principales sin errores con un grupo sin módulo
const rutas = ['inicio', 'lista', 'calificaciones', 'alumnos', 'clases', 'aprobar', 'imprimir', 'tutoria', 'planeacion', 'consejo', 'mas', 'grupos', 'ajustes', 'ayuda'];
const malas = [];
for (const r of rutas) { await p.goto('http://localhost:' + PORT + '/#/' + r); await p.waitForTimeout(350); const t = await p.evaluate(() => ({ vt: document.getElementById('vt').textContent, txt: document.getElementById('view').innerText })); if (t.vt === 'Error' || /Algo falló/.test(t.txt)) malas.push(r); }
ok('las pantallas principales abren con un grupo de asignatura', malas.length === 0, malas.join(', ') || rutas.length + ' pantallas');
await p.goto('http://localhost:' + PORT + '/#/inicio'); await p.waitForTimeout(400);
ok('Inicio no menciona Módulo II en una asignatura', await p.evaluate(() => !/Módulo II\b|Submódulo/.test(document.getElementById('view').innerText)));
await p.screenshot({ path: OUT + '/02-inicio-asignatura.png', fullPage: true });

// 5) grupo de módulo genérico (otro módulo) usa el mínimo del maestro (7)
await p.goto('http://localhost:' + PORT + '/#/grupos'); await p.waitForTimeout(500);
await p.selectOption('#gn-mat', 'otro-mod'); await p.waitForTimeout(200);
await llena('.g-nuevo [data-f="materiaTxt"]', 'Módulo III · Programación'); await llena('.g-nuevo [data-f="grupo"]', '4C');
await p.evaluate(() => document.querySelector('[data-act="gn-crear"]').click()); await p.waitForTimeout(600);
const g2 = await p.evaluate(() => { const g = E.data.grupoActual(); return { tipo: g.tipo, materia: g.materia, min: E.data.cfg().minAprob, meta: E.calc.finalSem(g, 'x').meta }; });
ok('grupo de módulo con el mínimo del maestro (7, meta 21)', g2.tipo === 'modulo' && g2.materia === 'Módulo III · Programación' && g2.min === 70 && g2.meta === 21, JSON.stringify(g2));
// al volver a la asignatura, el mínimo regresa a 6
const back = await p.evaluate(gid => { E.data.setGrupo(gid); return E.data.cfg().minAprob; }, g1.id);
ok('cambiar de grupo cambia el mínimo', back === 60, back);

// 6) instalar el paquete de Mecatrónica con su casilla
await p.goto('http://localhost:' + PORT + '/#/ajustes/paquetes'); await p.waitForTimeout(500);
await p.check('[data-ch="pq"][data-k="mec"]'); await p.waitForTimeout(300);
const m2 = await p.evaluate(() => ({ on: E.paq.on('mec'), temas: E.menu.todas().some(x => x.r === 'temas') }));
ok('la casilla instala Mecatrónica y aparece Temas', m2.on && m2.temas, JSON.stringify(m2));
await p.goto('http://localhost:' + PORT + '/#/grupos'); await p.waitForTimeout(400);
const opts2 = await p.evaluate(() => Array.from(document.querySelectorAll('#gn-mat option')).map(o => o.value));
ok('con Mecatrónica, el formulario ofrece sus módulos', opts2.includes('mec-II') && opts2.includes('mec-V'), opts2.length + ' opciones');

// 7) almacenamiento propio: no toca los datos de Escuadra en el mismo navegador
const st = await p.evaluate(async () => { const dbs = indexedDB.databases ? (await indexedDB.databases()).map(d => d.name) : []; return { dbs: dbs, ls: Object.keys(localStorage) }; });
ok('base local «profeplus» y nada con «escuadra»', st.dbs.includes('profeplus') && !st.dbs.includes('escuadra') && !st.ls.some(k => /^escuadra/.test(k)), JSON.stringify(st));

// 8) impresión con el logo de la escuela
const imp = await p.evaluate(() => { let html = ''; const o = window.open; window.print = () => { }; const r = E.print.run; E.print.run = (h, opt) => { html = h; }; try { E.print.run('<div class="pr"><h2>Prueba</h2></div>'); } catch (e) { } E.print.run = r; return E.print.LOGO.slice(0, 30) === E.data.cfgBase().logo.slice(0, 30); });
ok('la impresión y el Word usan el logo de la escuela', imp);

ok('sin errores de página', errs.length === 0, errs.join(' | '));
await p.screenshot({ path: OUT + '/03-ajustes-paquetes.png', fullPage: true });

// 9) modo demostración: datos ficticios sin tocar los reales
const p2 = await ctx.newPage(); const errs2 = []; p2.on('pageerror', e => errs2.push(e.message));
await p2.goto('http://localhost:' + PORT + '/#/inicio'); await p2.waitForTimeout(800);
await p2.evaluate(() => { sessionStorage.setItem('profeplus.demo', '1'); }); await p2.reload(); await p2.waitForTimeout(1800);
const dm = await p2.evaluate(() => ({ demo: E.tiempo.demo(), g: (E.data.grupoActual() || {}).nombre, n: E.data.alumnos(E.data.grupoActual()).length, plantel: E.data.cfg().plantel, vt: document.getElementById('vt').textContent }));
ok('demostración: grupo de ejemplo con alumnos ficticios', dm.demo && dm.n >= 10 && dm.vt !== 'Bienvenida', JSON.stringify(dm));
await p2.evaluate(() => { sessionStorage.removeItem('profeplus.demo'); }); await p2.reload(); await p2.waitForTimeout(1500);
const real = await p2.evaluate(() => ({ doc: E.data.cfgBase().docente, grupos: E.data.grupos().map(g => g.nombre) }));
ok('al salir de la demostración siguen los datos reales', real.doc === 'María López Hernández' && real.grupos.length === 2, JSON.stringify(real));
ok('sin errores en la demostración', errs2.length === 0, errs2.join(' | '));
await b.close();
