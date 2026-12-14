/* Profe+ · «Mi materia» (v1.1.0): contenido de las asignaturas de 4° semestre (Modelo Educativo 2025).
   Por parcial: temas para proyectar (con el proyector de la app), examen con versiones A y B y su clave (los problemas de
   matemáticas y química cambian de datos en cada versión) y planeación base editable que se guarda y se imprime.
   El contenido vive en c4-*.js (E.C4); los generadores en c4-gen.js (E.C4GEN). */
(function () {
  'use strict';
  const E = window.E, u = E.u, S = E.store, D = E.data, C = E.calc, esc = u.esc;
  const V = E.views, A = E.actions, CH = E.changes, H = E.h;
  const card = H.card, btn = H.btn, icon = E.icon;
  const M = E.materia = {};
  const LET = 'abcd';
  const PUNTOS = { vf: 1, om: 1, calc: 2, ab: 2 };
  const SEC = [['vf', 'Verdadero o falso', 'Escribe V si es verdadero o F si es falso.'], ['om', 'Opción múltiple', 'Encierra la letra de la respuesta correcta.'], ['calc', 'Problemas', 'Resuelve, deja tu procedimiento y encierra la respuesta.'], ['ab', 'Preguntas abiertas', 'Contesta con tus palabras.']];

  // aleatorio con semilla (mulberry32): el mismo examen sale igual cada vez que lo vuelves a abrir o imprimir
  const rng = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const baraja = (arr, rnd) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- qué materia y qué parcial ---------- */
  M.lista = () => (E.paq ? E.paq.materias() : []).filter(m => E.C4 && E.C4[m.id]);
  M.actual = () => {
    const L = M.lista(); if (!L.length) return null;
    const ui = E.ui.m4mat; if (ui && L.some(m => m.id === ui)) return E.C4[ui];
    const g = D.grupoActual(), gid = g && E.paq ? E.paq.idVigente(g.materiaId) : null;
    return E.C4[gid] && L.some(m => m.id === gid) ? E.C4[gid] : E.C4[L[0].id];
  };
  M.parcial = () => {
    if (E.ui.m4p) return E.ui.m4p;
    const ps = D.parciales(), p = C.parcialActual(), i = p ? ps.findIndex(x => x.id === p.id) : 0;
    return Math.min(3, Math.max(1, i + 1));
  };
  M.par = (m, pn) => m.parciales.find(p => p.n === pn) || m.parciales[0];
  M.tema = id => { for (const k in E.C4) for (const p of E.C4[k].parciales) { const t = p.temas.find(x => x.id === id); if (t) return t; } return null; };

  /* ---------- banco y examen ---------- */
  // ['vf', q, v, expl] · ['om', q, ok, d, d, d] · ['ab', q, resp] · generador → { t: 'calc', gen }
  const item = b => b[0] === 'vf' ? { t: 'vf', q: b[1], v: b[2], r: (b[2] ? 'Verdadero. ' : 'Falso. ') + (b[3] || '') } :
    b[0] === 'om' ? { t: 'om', q: b[1], op: b.slice(2, 6), r: b[2] } : { t: 'ab', q: b[1], r: b[2] };
  M.banco = (m, pn) => { const p = M.par(m, pn); return p.banco.map(item).concat((p.gen || []).filter(g => E.C4GEN && E.C4GEN[g]).map(g => ({ t: 'calc', gen: g }))); };
  M.cuenta = (m, pn) => { const c = { vf: 0, om: 0, calc: 0, ab: 0 }; M.banco(m, pn).forEach(x => c[x.t]++); return c; };

  // reparto: 25 % V/F, 20 % problemas (si la materia los tiene), 15 % abiertas, el resto opción múltiple
  M.reparto = (c, n) => {
    const want = { vf: Math.round(n * 0.25), calc: c.calc ? Math.round(n * 0.2) : 0, ab: Math.max(1, Math.round(n * 0.15)) };
    want.om = n - want.vf - want.calc - want.ab;
    const out = {}; let falta = 0;
    ['vf', 'calc', 'ab', 'om'].forEach(k => { out[k] = Math.min(want[k], c[k]); falta += want[k] - out[k]; });
    ['om', 'vf', 'ab', 'calc'].forEach(k => { const extra = Math.min(falta, c[k] - out[k]); if (extra > 0) { out[k] += extra; falta -= extra; } });
    return out;
  };
  M.arma = (m, pn, n, seed) => {
    const rnd = rng(seed), pool = M.banco(m, pn), c = M.cuenta(m, pn), rep = M.reparto(c, Math.min(n, pool.length));
    const sel = []; SEC.forEach(s => {
      let xs = baraja(pool.filter(x => x.t === s[0]), rnd);
      // problemas: primero un tipo de cada generador; los repetidos solo si hacen falta
      if (s[0] === 'calc') { const vistos = new Set(), uno = [], rep2 = []; xs.forEach(x => (vistos.has(x.gen) ? rep2 : (vistos.add(x.gen), uno)).push(x)); xs = uno.concat(rep2); }
      sel.push(...xs.slice(0, rep[s[0]]));
    });
    return sel;
  };
  // una versión: los problemas toman datos nuevos, las opciones se revuelven y (en la B) cambia el orden dentro de cada sección
  M.version = (sel, seed, v) => {
    const rnd = rng(seed * 31 + (v === 'B' ? 7919 : 101));
    let qs = sel.map(x => {
      if (x.t === 'calc') { const g = E.C4GEN[x.gen](rnd); x = { t: 'calc', q: g.q, op: g.op, r: g.r }; }
      if (x.op) { const op = baraja(x.op, rnd); return Object.assign({}, x, { op: op, ok: op.indexOf(x.op[0]) }); }
      return Object.assign({}, x);
    });
    if (v === 'B') qs = [].concat(...SEC.map(s => baraja(qs.filter(x => x.t === s[0]), rnd)));
    return qs;
  };
  M.examen = st => { const m = E.C4[st.mat]; const sel = M.arma(m, st.pn, st.n, st.seed); return { m: m, pn: st.pn, A: M.version(sel, st.seed, 'A'), B: M.version(sel, st.seed, 'B') }; };
  const puntos = qs => qs.reduce((a, x) => a + PUNTOS[x.t], 0);
  const resp = x => x.t === 'vf' ? (x.v ? 'V' : 'F') : x.op ? LET[x.ok] + ') ' + x.op[x.ok] : x.r;

  /* ---------- planeación base editable ---------- */
  const KP = (mat, pn) => 'plan4:' + mat + ':' + pn;
  M.planBase = t => ({ hrs: t.plan.hrs, inicio: 'Pregunta detonadora: ' + t.preguntas[0][0] + ' Recuperar lo que ya saben y presentar el propósito.', desarrollo: t.plan.act, cierre: 'Preguntas de cierre: ' + t.preguntas.slice(1).map(q => q[0]).join(' ') + ' Aclarar errores comunes.', ev: t.plan.ev });
  M.plan = (m, pn) => { const doc = S.get(KP(m.id, pn)) || {}; return M.par(m, pn).temas.map(t => Object.assign({ t: t }, M.planBase(t), doc[t.id] || {})); };

  /* ---------- vista ---------- */
  V.materia = () => {
    const L = M.lista();
    if (!L.length) return { t: 'Mi materia', h: card('<h3>' + icon('book') + ' Mi materia</h3><p>Para ver temas, exámenes y planeaciones, enciende el paquete «2° semestre» o «4° semestre» en Ajustes → Paquetes de materias.</p>' + H.link('Ir a Ajustes', 'ajustes', 'primary')) };
    const m = M.actual(), pn = M.parcial(), p = M.par(m, pn), tab = E.ui.m4tab || 'temas';
    let h = card('<div class="row between gap wrap"><div><h3 style="margin-bottom:2px">' + icon('book') + ' ' + esc(m.n) + '</h3><p class="muted small" style="margin:0">' + esc(m.sub) + ' · ' + m.horas + ' h a la semana · ' + (m.id.indexOf('bt2-') === 0 ? '2°' : '4°') + ' semestre · Modelo Educativo 2025</p></div></div>' +
      (L.length > 1 ? '<div class="filters mt">' + L.map(x => '<button type="button" class="tab ' + (x.id === m.id ? 'on' : '') + '" data-act="m4-mat" data-id="' + x.id + '">' + esc(E.paq.nombre(x)) + '</button>').join('') + '</div>' : '') +
      '<div class="filters">' + m.parciales.map(x => '<button type="button" class="tab ' + (x.n === pn ? 'on' : '') + '" data-act="m4-par" data-n="' + x.n + '">Parcial ' + x.n + '</button>').join('') + '</div>' +
      '<p class="small"><b>Parcial ' + pn + ':</b> ' + esc(p.t) + '</p>' +
      '<details class="sub"><summary>Meta educativa y propósitos del parcial</summary><p class="small"><b>Meta educativa:</b> ' + esc(m.meta) + '</p><ul class="small">' + p.props.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul><p class="muted small">Fuente: ' + esc(m.fuente) + '</p></details>' +
      '<div class="filters mt">' + [['temas', '📽 Temas'], ['examen', '📝 Examen'], ['plan', '🗂 Planeación']].map(x => '<button type="button" class="tab ' + (x[0] === tab ? 'on' : '') + '" data-act="m4-tab" data-k="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>', 'm4-head');
    if (tab === 'temas') h += vTemas(m, p);
    else if (tab === 'examen') h += vExamen(m, pn);
    else h += vPlan(m, pn);
    return { t: 'Mi materia', h: h };
  };

  const L = arr => '<ul class="small">' + (arr || []).map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>';
  function vTemas(m, p) {
    return p.temas.map(t => card('<div class="row between gap wrap"><div><h3 style="margin-bottom:2px">' + esc(t.titulo) + '</h3><p class="muted small" style="margin:0">' + esc(t.dur) + '</p></div>' +
      btn('📽 Proyectar', 'm4-proj', 'data-id="' + t.id + '"', 'small primary') + '</div><p class="small">' + esc(t.objetivo) + '</p>' +
      '<details class="sub"><summary>Explicación para ti</summary>' + t.explica.map(x => '<p class="small">' + esc(x) + '</p>').join('') + '</details>' +
      '<details class="sub"><summary>Lo que se proyecta</summary>' + L(t.pantalla) + '<p class="small"><b>Conceptos clave</b></p>' + L(t.clave.map(c => c[0] + ': ' + c[1])) + '</details>' +
      '<details class="sub"><summary>Ejemplo resuelto</summary><p class="small"><b>' + esc(t.ejemplo.titulo) + '</b></p><ol class="small">' + t.ejemplo.pasos.map(x => '<li>' + esc(x) + '</li>').join('') + '</ol><p class="small">' + esc(t.ejemplo.resultado) + '</p></details>' +
      '<details class="sub"><summary>Preguntas para el grupo</summary>' + L(t.preguntas.map(q => q[0] + ' → ' + q[1])) + '</details>' +
      '<details class="sub"><summary>Errores comunes y para qué sirve</summary>' + L(t.errores) + '<p class="small">' + esc(t.vida) + '</p></details>', 'm4-tema', 'data-tema="' + t.id + '"')).join('');
  }

  function vExamen(m, pn) {
    const c = M.cuenta(m, pn), tot = c.vf + c.om + c.calc + c.ab, st = E.ui.m4ex && E.ui.m4ex.mat === m.id && E.ui.m4ex.pn === pn ? E.ui.m4ex : null, n = st ? st.n : Math.min(20, tot);
    let h = card('<h3>📝 Examen del parcial ' + pn + '</h3><p class="small">Banco: <b>' + tot + '</b> preguntas · ' + c.vf + ' verdadero o falso · ' + c.om + ' opción múltiple · ' + (c.calc ? c.calc + ' problemas que cambian de datos en cada versión · ' : '') + c.ab + ' abiertas.</p>' +
      '<p class="muted small">La versión B trae las mismas preguntas en otro orden y con las opciones revueltas' + (c.calc ? '; los problemas cambian de números' : '') + '. La clave sale aparte.</p>' +
      '<div class="row gap wrap"><label class="fld" style="max-width:180px"><span>¿Cuántas preguntas?</span><input type="number" id="m4-n" min="5" max="' + tot + '" value="' + n + '"></label>' +
      btn(st ? '🔄 Armar otro' : '📝 Armar examen', 'm4-armar', '', 'primary') + '</div>');
    if (!st) return h;
    const ex = M.examen(st);
    h += card('<div class="row between gap wrap"><h3>Versión A · ' + ex.A.length + ' preguntas · ' + puntos(ex.A) + ' puntos</h3><div class="row gap wrap">' +
      btn('🖨 Versión A', 'm4-imp', 'data-v="A"', 'small primary') + btn('🖨 Versión B', 'm4-imp', 'data-v="B"', 'small') + btn('🔑 Clave', 'm4-imp', 'data-v="clave"', 'small') + '</div></div>' +
      '<ol class="small m4-ex">' + ex.A.map(x => '<li><b>[' + ({ vf: 'V/F', om: 'Opción', calc: 'Problema', ab: 'Abierta' })[x.t] + ']</b> ' + esc(x.q) + (x.op ? '<br>' + x.op.map((o, i) => (i === x.ok ? '<b>' : '') + LET[i] + ') ' + esc(o) + (i === x.ok ? ' ✓</b>' : '')).join(' · ') : '') +
        '<br><span class="muted">' + esc(x.t === 'vf' ? x.r : x.t === 'om' ? 'Respuesta: ' + x.r : x.r) + '</span></li>').join('') + '</ol>', 'm4-prev');
    return h;
  }

  function vPlan(m, pn) {
    const rows = M.plan(m, pn), hrs = rows.reduce((a, r) => a + (Number(r.hrs) || 0), 0);
    let h = card('<div class="row between gap wrap"><div><h3>🗂 Planeación base · parcial ' + pn + '</h3><p class="muted small" style="margin:0">' + hrs + ' horas planeadas (' + m.horas + ' h a la semana). Cambia lo que quieras: se guarda al salir de cada campo.</p></div><div class="row gap wrap">' +
      btn('🖨 Imprimir', 'm4-plan-imp', '', 'small primary') + btn('Volver a la base', 'm4-plan-reset', '', 'small ghost') + '</div></div>');
    const ta = (r, f, lbl) => '<label class="fld"><span>' + lbl + '</span><textarea rows="3" data-ch="m4-plan" data-t="' + r.t.id + '" data-f="' + f + '">' + esc(r[f]) + '</textarea></label>';
    h += rows.map(r => card('<h3 style="margin-bottom:4px">' + esc(r.t.titulo) + '</h3><label class="fld" style="max-width:140px"><span>Horas</span><input type="number" min="1" max="40" data-ch="m4-plan" data-t="' + r.t.id + '" data-f="hrs" value="' + esc(r.hrs) + '"></label>' +
      ta(r, 'inicio', 'Inicio') + ta(r, 'desarrollo', 'Desarrollo') + ta(r, 'cierre', 'Cierre') + ta(r, 'ev', 'Evidencia'), 'm4-plan')).join('');
    return h;
  }

  /* ---------- acciones ---------- */
  A['m4-mat'] = el => { E.ui.m4mat = el.dataset.id; E.render(); };
  A['m4-par'] = el => { E.ui.m4p = Number(el.dataset.n); E.render(); };
  A['m4-tab'] = el => { E.ui.m4tab = el.dataset.k; E.render(); };
  A['m4-proj'] = el => { const t = M.tema(el.dataset.id); if (t && E.proj) E.proj.abrir(t, E.proj.slides(t)); };
  A['m4-armar'] = () => {
    const m = M.actual(), pn = M.parcial(), c = M.cuenta(m, pn), tot = c.vf + c.om + c.calc + c.ab;
    const n = Math.max(5, Math.min(tot, Number((document.getElementById('m4-n') || {}).value) || 20));
    E.ui.m4ex = { mat: m.id, pn: pn, n: n, seed: Math.floor(Math.random() * 1e9) + 1 };
    E.render();
  };
  CH['m4-plan'] = el => {
    const m = M.actual(), pn = M.parcial(), t = el.dataset.t, f = el.dataset.f, v = f === 'hrs' ? Math.max(1, Number(el.value) || 1) : el.value;
    S.update(KP(m.id, pn), d => { d[t] = Object.assign({}, d[t] || {}); d[t][f] = v; }, {});
    if (f === 'hrs') E.render(); else u.toast('Guardado', 'ok', 1200);
  };
  A['m4-plan-reset'] = () => { const m = M.actual(), pn = M.parcial(); if (!confirm('¿Regresar la planeación de este parcial a la base? Se pierden tus cambios.')) return; S.put(KP(m.id, pn), {}); E.render(); };

  /* ---------- impresión ---------- */
  const CSS = '<style>.m4p{font:11pt Arial,sans-serif}.m4p h1{font-size:14pt;margin:0 0 2mm}.m4p .enc{border:1px solid #333;padding:2mm 3mm;margin-bottom:3mm;font-size:10pt}.m4p .enc td{padding:1mm 2mm}' +
    '.m4p h2{font-size:11.5pt;margin:4mm 0 1mm;border-bottom:1px solid #999}.m4p .ins{font-size:9.5pt;font-style:italic;margin:0 0 2mm}.m4p ol{margin:0;padding-left:7mm}.m4p li{margin:0 0 2.5mm;break-inside:avoid}' +
    '.m4p .ops{display:grid;grid-template-columns:repeat(2,1fr);gap:0 4mm;margin-left:3mm}.m4p .ops.c4{grid-template-columns:repeat(4,1fr)}.m4p .ops.c1{grid-template-columns:1fr}.m4p table.enc{width:100%;border-collapse:collapse}.m4p .lin{border-bottom:1px solid #999;height:6mm}.m4p table.pl{border-collapse:collapse;width:100%;font-size:9pt}.m4p table.pl td,.m4p table.pl th{border:1px solid #555;padding:1.5mm;vertical-align:top}.m4p table.pl th{background:#e8eef5}</style>';
  const encabezado = (m, pn, extra) => { const c = D.cfgBase(), g = D.grupoActual();
    return '<h1>' + esc(c.plantelNombre || c.plantel || 'Mi escuela') + '</h1><table class="enc"><tr><td><b>Asignatura:</b> ' + esc(m.n) + ' · ' + esc(m.sub) + '</td><td><b>Parcial:</b> ' + pn + '</td></tr>' +
      '<tr><td><b>Docente:</b> ' + esc(c.docente || '') + '</td><td><b>Grupo:</b> ' + esc(g && g.tipo === 'asignatura' ? (g.grupo || g.nombre || '') : '') + '</td></tr>' + (extra || '') + '</table>'; };
  // opciones cortas en 4 columnas, medianas en 2 y largas una por renglón: el examen ocupa menos hojas
  const colsOp = op => { const L = Math.max.apply(null, op.map(o => String(o).length)); return L <= 16 ? 'c4' : L <= 42 ? '' : 'c1'; };
  M.htmlExamen = (ex, v) => {
    const qs = ex[v]; let k = 0;
    let h = encabezado(ex.m, ex.pn, '<tr><td><b>Nombre:</b> ______________________________________</td><td><b>Versión ' + v + '</b> · Fecha: ____________ · Aciertos: ____ / ' + puntos(qs) + '</td></tr>');
    SEC.forEach(s => { const xs = qs.filter(x => x.t === s[0]); if (!xs.length) return;
      h += '<h2>' + s[1] + ' (' + PUNTOS[s[0]] + (PUNTOS[s[0]] === 1 ? ' punto' : ' puntos') + ' c/u)</h2><p class="ins">' + s[2] + '</p><ol start="' + (k + 1) + '">' + xs.map(x => '<li>' + (x.t === 'vf' ? '( &nbsp; ) ' : '') + esc(x.q) +
        (x.op ? '<div class="ops ' + colsOp(x.op) + '">' + x.op.map((o, i) => '<span>' + LET[i] + ') ' + esc(o) + '</span>').join('') + '</div>' : '') + (x.t === 'ab' || x.t === 'calc' ? '<div class="lin"></div><div class="lin"></div>' + (x.t === 'calc' ? '<div class="lin"></div>' : '') : '') + '</li>').join('') + '</ol>';
      k += xs.length; });
    return '<div class="m4p">' + CSS + h + '</div>';
  };
  M.htmlClave = ex => {
    const col = v => '<h2>Versión ' + v + '</h2><ol>' + ex[v].map(x => '<li><b>' + esc(resp(x)) + '</b>' + (x.t === 'calc' || x.t === 'vf' ? '<br><span style="font-size:9pt">' + esc(x.r) + '</span>' : '') + '</li>').join('') + '</ol>';
    return '<div class="m4p">' + CSS + encabezado(ex.m, ex.pn, '<tr><td colspan="2"><b>CLAVE DE RESPUESTAS</b> · no se entrega a los alumnos</td></tr>') + col('A') + col('B') + '</div>';
  };
  M.htmlPlan = (m, pn) => {
    const p = M.par(m, pn), rows = M.plan(m, pn);
    return '<div class="m4p">' + CSS + encabezado(m, pn, '<tr><td colspan="2"><b>PLANEACIÓN DIDÁCTICA</b> · ' + esc(p.t) + ' · ' + rows.reduce((a, r) => a + (Number(r.hrs) || 0), 0) + ' h</td></tr>') +
      '<p style="font-size:9.5pt"><b>Meta educativa:</b> ' + esc(m.meta) + '<br><b>Propósitos formativos:</b> ' + p.props.map(esc).join(' · ') + '</p>' +
      '<table class="pl"><tr><th>Tema</th><th>Horas</th><th>Inicio</th><th>Desarrollo</th><th>Cierre</th><th>Evidencia</th></tr>' +
      rows.map(r => '<tr><td><b>' + esc(r.t.titulo) + '</b></td><td>' + esc(r.hrs) + '</td><td>' + esc(r.inicio) + '</td><td>' + esc(r.desarrollo) + '</td><td>' + esc(r.cierre) + '</td><td>' + esc(r.ev) + '</td></tr>').join('') + '</table>' +
      '<p style="font-size:8.5pt;color:#555">Fuente: ' + esc(m.fuente) + '</p><div style="margin-top:14mm;display:flex;justify-content:space-around;font-size:9.5pt"><div style="border-top:1px solid #333;width:60mm;text-align:center">' + esc(D.cfgBase().docente || 'Docente') + '</div><div style="border-top:1px solid #333;width:60mm;text-align:center">Vo. Bo.</div></div></div>';
  };
  A['m4-imp'] = el => {
    const st = E.ui.m4ex; if (!st) return; const ex = M.examen(st), v = el.dataset.v;
    E.print.run(v === 'clave' ? M.htmlClave(ex) : M.htmlExamen(ex, v), { title: 'Examen ' + E.paq.nombre(E.paq.materia(ex.m.id)) + ' P' + ex.pn + ' ' + (v === 'clave' ? 'clave' : 'v' + v), margin: '12mm' });
  };
  A['m4-plan-imp'] = () => { const m = M.actual(), pn = M.parcial(); E.print.run(M.htmlPlan(m, pn), { landscape: true, margin: '10mm', title: 'Planeacion ' + m.n + ' P' + pn }); };
})();
