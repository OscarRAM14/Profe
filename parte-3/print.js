/* Profe+ · impresión (listas, cotejo, rúbrica, acta, planeación) y exportaciones. */
(function () {
  'use strict';
  const E = window.E, u = E.u, S = E.store, D = E.data, C = E.calc, esc = u.esc, A = E.actions;
  const P = E.print = {};
  const SYM = { A: '•', F: 'F', R: 'R', J: 'J' };

  // logo de tu escuela: sale arriba a la derecha en CADA hoja (fijo, Chrome lo repite en cada página impresa)
  // Profe+: el logo es el de la escuela del maestro (Ajustes → Docente y escuela), guardado como JPEG cuadrado de 240 px.
  // Sin logo, las hojas salen sin él (y el Word lleva un recuadro en blanco).
  const BLANCO = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA0JCgsKCA0LCgsODg0PEyAVExISEyccHhcgLikxMC4pLSwzOko+MzZGNywtQFdBRkxOUlNSMj5aYVpQYEpRUk//2wBDAQ4ODhMREyYVFSZPNS01T09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0//wAARCADwAPADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD06iiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP//Z';
  const logoCfg = () => { const c = E.data && E.data.cfgBase ? E.data.cfgBase() : {}; return c.logo && /^data:image\/jpeg/.test(c.logo) ? c.logo : ''; };
  let LOGO = BLANCO;
  Object.defineProperty(P, 'LOGO', { get: () => logoCfg() || BLANCO });   // v1.28: lo usa docx.js para el encabezado del Word
  const LOGO_MM = 19;   // alto que se reserva arriba de cada hoja para el logo (17 mm + aire)
  // el logo va como IMAGEN (no como fondo) en el cuadro de margen superior derecho de @page: Chrome la imprime en cada hoja.
  // v1.27.26: antes era imagen de fondo y Chrome para Android (y cualquier impresión con «Gráficos de fondo» apagado) no la pintaba.
  // image-set(… LOGO_X x) hace que mida 17 mm: el JPEG tiene 240 px y 17 mm = 64.25 px CSS
  const LOGO_MIN = 8;   // distancia mínima del logo a la orilla de la hoja (mm)
  const LOGO_X = +(240 / (17 * 96 / 25.4)).toFixed(4);
  // v1.33.0: o.propioLogo = la hoja trae sus propios logos (p. ej. 2 pasaportes por hoja): no se reserva el espacio de arriba
  const LMM = o => (o && (o.propioLogo || !logoCfg())) || !logoCfg() ? 0 : LOGO_MM, LMIN = (o, m) => (o && (o.propioLogo || !logoCfg())) || !logoCfg() ? m : Math.max(m, LOGO_MIN);
  // margen lateral e inferior (mm); '0' cuenta como 0 (las constancias van a sangre)
  const margen = o => { const v = parseFloat(o.margin == null ? '9mm' : o.margin); return isNaN(v) ? 9 : v; };
  // cuántas hojas ocupa (aprox.): se mide en un marco oculto con los mismos estilos; sirve para numerar solo los de más de 2 hojas
  // v1.27.18: cuántas hojas salen y qué se parte. Se mide en un marco oculto con los mismos estilos.
  function revisa(html, o) {
    let f = null;
    try {
      const mm = 96 / 25.4, m = margen(o), land = !!o.landscape;
      const wPx = ((land ? 279.4 : 215.9) - 2 * m) * mm, hPx = ((land ? 215.9 : 279.4) - m - LMIN(o, m) - LMM(o)) * mm;
      const css = [...document.styleSheets].map(x => { try { return [...x.cssRules].map(r => r.cssText).join('\n'); } catch (e) { return ''; } }).join('\n');
      f = document.createElement('iframe'); f.setAttribute('aria-hidden', 'true');
      f.style.cssText = 'position:absolute;left:-10000px;top:0;border:0;visibility:hidden;width:' + wPx + 'px;height:' + hPx + 'px';
      document.body.appendChild(f);
      const d = f.contentDocument; d.open();
      d.write('<!doctype html><html><head><meta charset="utf-8"><style>' + css + '</style><style>body{margin:0}#print-root{display:block}</style></head><body><div id="print-root">' + html + '</div></body></html>');
      d.close();
      const base = d.body.getBoundingClientRect().top, pag = y => Math.floor((y - base) / hPx), av = [];
      const n = Math.max(1, Math.ceil(d.body.scrollHeight / hPx));
      // la firma debe quedar junto al formato al que pertenece (en la misma hoja y sin partirse)
      d.querySelectorAll('.sig').forEach(s => {
        const r = s.getBoundingClientRect(), pr = s.closest('.pr'), ini = pr ? pag(pr.getBoundingClientRect().top) : pag(r.top);
        if (pag(r.top) !== pag(r.bottom - 1)) av.push('La firma queda partida entre la hoja ' + (pag(r.top) + 1) + ' y la ' + (pag(r.bottom - 1) + 1) + '.');
        else if (pag(r.top) !== ini) av.push('La firma se pasa a la hoja ' + (pag(r.top) + 1) + ', separada del resto del formato.');
      });
      return { n: n, av: av };
    } catch (e) { return { n: 1, av: [] }; } finally { if (f) f.remove(); }
  }
  // v1.28: miniatura de la primera hoja tal como sale (márgenes, logo y contenido), para revisar antes de imprimir
  function miniatura(html, o, m, lm) {
    try {
      const mm = 96 / 25.4, land = !!o.landscape, W = (land ? 279.4 : 215.9) * mm, Hh = (land ? 215.9 : 279.4) * mm;
      const wPx = W - 2 * m * mm, hPx = Hh - (m + lm + LMM(o)) * mm, sc = Math.min(330 / W, 360 / Hh);
      // con muchas hojas sueltas (40 informes) basta la primera: estilos + el primer bloque
      const t = document.createElement('template'); t.innerHTML = html; const nodos = [...t.content.childNodes], prim = nodos.find(x => x.nodeType === 1 && x.tagName !== 'STYLE');
      const cuerpo = nodos.filter(x => x.nodeType === 1 && (x.tagName === 'STYLE' || x === prim)).map(x => x.outerHTML).join('');
      return '<div class="pv-mini" aria-hidden="true" style="width:' + Math.round(W * sc) + 'px;height:' + Math.round(Hh * sc) + 'px"><div class="pv-pag" style="width:' + W + 'px;height:' + Hh + 'px;transform:scale(' + sc.toFixed(4) + ')">' +
        ((o.propioLogo || !(LOGO = logoCfg())) ? '' : '<img src="' + LOGO + '" alt="" style="position:absolute;top:' + lm + 'mm;right:' + lm + 'mm;width:17mm;height:17mm">') +
        '<div style="position:absolute;top:' + (lm + LMM(o)) + 'mm;left:' + m + 'mm;width:' + wPx + 'px;height:' + hPx + 'px;overflow:hidden">' + cuerpo + '</div></div></div>';
    } catch (e) { return ''; }
  }
  let pend = null;
  const imprime = () => {
    const p = pend; pend = null; if (!p) return;
    if (P.registra && p.info) { try { P.registra(p.info); } catch (e) { console.error(e); } }
    document.title = p.title;
    setTimeout(() => { try { window.print(); } catch (e) { u.toast('No se pudo abrir la impresión', 'err'); } setTimeout(() => { document.title = p.t; }, 1000); }, 120);
  };
  const bt = (...a) => E.h.btn(...a);
  A['pr-go'] = () => { E.modal.close(); imprime(); };
  A['pr-cancel'] = () => { pend = null; E.modal.close(); const r = document.getElementById('print-root'); if (r) r.innerHTML = ''; };
  // v1.29.4: formatos de una sola hoja (acta, listas, cotejo, rúbrica): si con la firma no cabe, se reduce lo justo para que quepa
  function unaHoja(html, o) {
    let f = null;
    try {
      const mm = 96 / 25.4, m = margen(o), land = !!o.landscape;
      const wPx = ((land ? 279.4 : 215.9) - 2 * m) * mm, hPx = ((land ? 215.9 : 279.4) - m - LMIN(o, m) - LMM(o) - 3) * mm;
      const css = [...document.styleSheets].map(x => { try { return [...x.cssRules].map(r => r.cssText).join('\n'); } catch (e) { return ''; } }).join('\n');
      f = document.createElement('iframe'); f.setAttribute('aria-hidden', 'true'); f.style.cssText = 'position:absolute;left:-10000px;top:0;border:0;visibility:hidden;width:' + wPx + 'px;height:' + hPx + 'px';
      document.body.appendChild(f); const d = f.contentDocument; d.open();
      d.write('<!doctype html><html><head><meta charset="utf-8"><style>' + css + '</style><style>body{margin:0}#print-root{display:block}</style></head><body><div id="print-root">' + html + '</div></body></html>'); d.close();
      const h = d.getElementById('print-root').scrollHeight; if (h <= hPx) return html;
      const z = Math.floor(hPx / h * 1000) / 1000; if (z < 0.6) return html;   // demasiado largo (muchos alumnos): mejor en 2 hojas legibles
      return '<div class="una-hoja" style="zoom:' + z + ';width:' + (wPx / z).toFixed(1) + 'px">' + html + '</div>';
    } catch (e) { return html; } finally { if (f) f.remove(); }
  }
  P.unaHoja = unaHoja;
  P.run = (html, o) => {
    o = o || {}; if (o.unaHoja) html = unaHoja(html, o);
    // el logo va fijo en cada hoja (se repite en cada página impresa, también en las que se parten)
    // el logo nunca queda a menos de LOGO_MIN de la orilla (con margen 0, como las constancias, la impresora lo cortaría)
    const m = margen(o), lm = LMIN(o, m), cuerpo = html, rv = revisa(cuerpo, o), n = rv.n;
    const root = document.getElementById('print-root'); root.innerHTML = cuerpo;
    let st = document.getElementById('page-style'); if (!st) { st = document.createElement('style'); st.id = 'page-style'; document.head.appendChild(st); }
    st.textContent = (o.propioLogo || !(LOGO = logoCfg())) ? '@page{size:letter ' + (o.landscape ? 'landscape' : 'portrait') + ';margin:' + m + 'mm' + (n > 2 ? ';@bottom-right{content:"Página " counter(page) " de " counter(pages);font:7.5pt Arial,Helvetica,sans-serif;color:#444}' : '') + '}' : '@page{size:letter ' + (o.landscape ? 'landscape' : 'portrait') + ';margin:' + (lm + LOGO_MM) + 'mm ' + m + 'mm ' + m + 'mm ' + m + 'mm;@top-right{content:image-set(url("' + LOGO + '") ' + LOGO_X + 'x);vertical-align:top;text-align:right;padding-top:' + lm + 'mm;padding-right:' + (lm - m) + 'mm}' + (n > 2 ? ';@bottom-right{content:"Página " counter(page) " de " counter(pages);font:7.5pt Arial,Helvetica,sans-serif;color:#444}' : '') + '}';
    const t = document.title; pend = { t: t, title: o.title || t };
    // v1.28.1: lo que se imprime queda registrado (para Cobros): hojas y cuántos bloques por alumno trae
    try { const tp = document.createElement('template'); tp.innerHTML = cuerpo; pend.info = { t: pend.title, n: n, land: !!o.landscape, blq: [...tp.content.children].filter(x => x.classList && x.classList.contains('pr')).length }; } catch (e) { }
    if (D.cfg().vistaImpresion === false) { imprime(); return; }
    E.modal.open('🖨 Vista previa de impresión', '<p><b>Saldrá en ' + n + (n === 1 ? ' hoja' : ' hojas') + '</b> · ' + (o.landscape ? 'horizontal' : 'vertical') + ' · carta · ' + esc(pend.title) + '</p>' +
      (rv.av.length ? '<div class="note warn pv-av">' + rv.av.map(x => '<div>' + esc(x) + '</div>').join('') + '<p class="small mt">Prueba en horizontal o quita una fila antes de imprimir.</p></div>' : '<p class="note ok">Todo cabe bien en ' + (n === 1 ? 'una hoja' : n + ' hojas') + '. 👍</p>') +
      '<div class="row gap wrap mt">' + bt('🖨 Imprimir', 'pr-go', '', 'primary') + bt('Cancelar', 'pr-cancel', '', 'ghost') + '</div>' +
      miniatura(cuerpo, o, m, lm) + '<p class="muted small c">Así sale la hoja 1' + (n > 1 ? ' de ' + n : '') + '.</p>');
  };
  function head(g, titulo, extra) {
    const c = D.cfg();
    return '<table class="p-head"><tr><td>OPCIÓN EDUCATIVA: ' + esc(c.opcion) + '</td><td>ENTIDAD: ' + esc(c.entidad) + '</td></tr>' +
      '<tr><td>PLANTEL: ' + esc(c.plantel) + '</td><td>C.C.T.: ' + esc(c.cct) + '</td></tr>' +
      '<tr><td>CARRERA: ' + esc(g.carrera) + '</td><td>TURNO: ' + esc(c.turno) + '</td></tr>' +
      '<tr><td>SEMESTRE: ' + esc(g.semestre) + '</td><td>GRUPO: ' + esc(g.grupo) + '</td></tr>' +
      '<tr><td>CICLO ESCOLAR ' + esc(c.ciclo) + ' · PERIODO: ' + esc(c.periodo) + '</td><td>' + esc(extra || '') + '</td></tr></table>' +
      '<div class="p-title">' + esc(titulo) + '</div>';
  }
  const firma = () => '<div class="sig"><div>' + esc(D.cfg().docente) + '<br>Nombre y firma del docente</div></div>';
  P.head = head; P.firma = firma;   // los usan otros reportes (consejo técnico)
  const smTxt = (g, p) => { const sm = D.submodulo(g, p.id); return sm ? 'MÓDULO ' + E.modNum(g.modulo) + ' · SUBMÓDULO ' + sm.num + ': ' + sm.nombre.toUpperCase() : ''; };

  // lista de asistencia: una columna por DÍA (por omisión) o, con Ajustes → asisPorClase, una por clase de 50 min
  P.asistencia = (g, p, o) => {
    o = o || {}; const al = D.alumnos(g), fechas = C.fechasLista(g, p);
    const docs = {}; fechas.forEach(f => { docs[f] = S.get('asis:' + g.id + ':' + f) || null; });
    const pc = C.porClase(), cw = pc ? 4.8 : 6.5;
    const dias = fechas.map(f => { const cl = pc ? C.clasesDia(g, f) : [{ k: C.clasesCuenta(g, f)[0], ini: '' }]; return { f: f, cls: (cl.length ? cl : [{ k: null, ini: '' }]).map(c => ({ f: f, k: c.k, ini: c.ini })) }; });
    const cols = [].concat(...dias.map(d => d.cls));
    // null = esa clase todavía no tiene pase de lista (no cuenta)
    const marca = (a, c) => { const doc = docs[c.f]; return doc ? C.marca(doc, a.id, c.k) : null; };
    // los totales cuentan días (o clases, según Ajustes), igual que en el resto de la app (C.cuenta)
    const tot = {};
    al.forEach(a => { let na = 0, nf = 0; if (o.marcas) cols.forEach(c => { const st = marca(a, c); if (st) { if (C.cuenta(st)) na++; else nf++; } }); tot[a.id] = { a: na, f: nf }; });
    // bloques de días que caben a lo ancho de una hoja horizontal (40 clases de 4.8 mm); los totales van en el último bloque
    const MAX = pc ? 40 : 30, bl = []; let cur = [], n = 0;
    dias.forEach(d => { if (cur.length && n + d.cls.length > MAX) { bl.push(cur); cur = []; n = 0; } cur.push(d); n += d.cls.length; });
    bl.push(cur);
    const tabla = (bloque, ultimo, idx) => {
      const cs = [].concat(...bloque.map(d => d.cls)), ancho = 7 + 44 + cw * cs.length + (ultimo ? 18 : 0);
      const cab = bl.length > 1 ? '<p class="tiny"><b>' + esc(p.nombre) + '</b> · parte ' + (idx + 1) + ' de ' + bl.length + (bloque.length ? ' · días del ' + u.fDM(bloque[0].f) + ' al ' + u.fDM(bloque[bloque.length - 1].f) : '') + '</p>' : '';
      const h1 = bloque.map(d => '<th colspan="' + d.cls.length + '"><div class="vd">' + u.DIAS3[u.dow(d.f)] + ' ' + u.fDM(d.f) + '</div></th>').join('');
      const h2 = pc ? cs.map(c => '<th><div class="vd">' + esc(c.ini || 'día') + '</div></th>').join('') : '', rs = pc ? ' rowspan="2"' : '';
      const filas = al.map(a => '<tr><td class="c">' + a.num + '</td><td class="nm">' + esc(a.nombre) + '</td>' +
        cs.map(c => { const st = o.marcas ? marca(a, c) : null; return st ? '<td class="c' + (st === 'F' ? ' f' : '') + '">' + SYM[st] + '</td>' : '<td></td>'; }).join('') +
        (ultimo ? '<td class="c">' + (o.marcas ? tot[a.id].a : '') + '</td><td class="c">' + (o.marcas ? tot[a.id].f : '') + '</td>' : '') + '</tr>').join('');
      return cab + '<table class="grid att" style="table-layout:fixed;width:' + ancho + 'mm"><colgroup><col style="width:7mm"><col style="width:44mm">' +
        cs.map(() => '<col style="width:' + cw + 'mm">').join('') + (ultimo ? '<col style="width:9mm"><col style="width:9mm">' : '') + '</colgroup>' +
        '<thead><tr><th' + rs + '>No.</th><th class="l"' + rs + '>NOMBRE</th>' + h1 + (ultimo ? '<th' + rs + '>A</th><th' + rs + '>F</th>' : '') + '</tr>' + (pc ? '<tr>' + h2 + '</tr>' : '') + '</thead><tbody>' + filas + '</tbody></table>';
    };
    P.run('<div class="pr pr-compacto">' + head(g, 'LISTA DE ASISTENCIA · ' + p.nombre.toUpperCase(), 'DOCENTE: ' + D.cfg().docente) + '<p class="tiny c">' + esc(smTxt(g, p)) + '</p>' +
      '<style>.att td,.att th{padding:0!important}.att td.nm{padding:0 2px!important;white-space:nowrap;overflow:hidden;font-size:8pt}</style>' +
      bl.map((b, i) => tabla(b, i === bl.length - 1, i)).join('') +
      '<p class="tiny">' + (pc ? 'Cada columna es una clase de 50 min: arriba el día y abajo la hora de inicio. • Asistencia · F Falta · R Retardo · J Justificada. Fechas según el horario, sin asuetos. A y F cuentan clases, no días.' : 'Cada columna es un día de clase. • Asistencia · F Falta · R Retardo · J Justificada. Fechas según el horario, sin asuetos. A y F cuentan días: si faltó a todas las clases del día es F; si fue al menos a una, cuenta como asistencia.') + '</p>' + firma() + '</div>', { unaHoja: true, landscape: true, title: 'Lista ' + g.grupo + ' ' + p.nombre });
  };
  P.participacion = (g, p, o) => {
    o = o || {}; const al = D.alumnos(g), fechas = C.fechasLista(g, p);
    const th = fechas.map(f => '<th class="dc"><div class="vd">' + u.DIAS3[u.dow(f)] + ' ' + u.fDM(f) + '</div></th>').join('');
    const rows = al.map(a => {
      let tot = 0;
      const tds = fechas.map(f => { if (!o.marcas) return '<td></td>'; const n = Number((S.get('part:' + g.id + ':' + f) || {})[a.id] || 0); tot += n; return '<td class="c">' + (n || '') + '</td>'; }).join('');
      return '<tr><td class="c">' + a.num + '</td><td class="nm">' + esc(a.nombre) + '</td>' + tds + '<td class="c">' + (o.marcas ? tot : '') + '</td></tr>';
    }).join('');
    P.run('<div class="pr pr-compacto">' + head(g, 'REGISTRO DE PARTICIPACIÓN · ' + p.nombre.toUpperCase(), 'DOCENTE: ' + D.cfg().docente) + '<p class="tiny c">' + esc(smTxt(g, p)) + '</p>' +
      '<table class="grid"><thead><tr><th>No.</th><th class="l">NOMBRE</th>' + th + '<th>Total</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<p class="tiny">Anota una marca por participación. ' + (D.cfg().partModo === 'meta' ? 'Meta del parcial: ' + D.cfg().metaPart + ' participaciones = 100' : 'El alumno con más participaciones en el parcial = 100 y los demás en proporción') + ' (vale ' + D.cfg().pond.participacion + '% de la calificación).</p>' + firma() + '</div>', { unaHoja: true, landscape: true, title: 'Participación ' + g.grupo + ' ' + p.nombre });
  };
  function filas(g, o) {
    if (o && o.modo === 'equipos') return Array.from({ length: Math.max(1, Number(o.equipos) || 6) }, (_, k) => ({ num: k + 1, nombre: 'Equipo ' + (k + 1) + ': ' }));
    return D.alumnos(g);
  }
  P.cotejo = (g, p, i, o) => {
    const sm = D.submodulo(g, p.id), ac = sm && sm.ac[i]; if (!ac) { u.toast('Elige un producto', 'err'); return; }
    const cr = ac.criterios || [], fs = filas(g, o), eq = o && o.modo === 'equipos';
    const leg = '<ol class="crit">' + cr.map(x => '<li>' + esc(x) + '</li>').join('') + '</ol>';
    const th = cr.map((_, k) => '<th style="width:9mm">C' + (k + 1) + '</th>').join('');
    const rows = fs.map(a => '<tr' + (eq ? ' class="tall"' : '') + '><td class="c">' + a.num + '</td><td class="nm">' + esc(a.nombre) + '</td>' + cr.map(() => '<td></td>').join('') + '<td></td><td></td><td></td></tr>').join('');
    P.run('<div class="pr">' + head(g, 'LISTA DE COTEJO · ' + p.nombre.toUpperCase(), 'FECHA: ____________________') +
      '<table class="grid"><tr><td><b>Actividad clave:</b> ' + esc(ac.titulo) + '<br><b>' + (ac.ev === 'D' ? 'Desempeño' : 'Producto') + ':</b> ' + esc(ac.producto || '') + '<br><span class="tiny">' + esc(smTxt(g, p)) + ' · Programa 2024, p. ' + esc(ac.pag || '') + '</span></td></tr></table>' +
      '<p class="tiny"><b>Instrucciones:</b> marca ✓ si cumple y ✗ si no. Calificación = criterios cumplidos ÷ ' + cr.length + ' × 100.</p>' + leg +
      '<table class="grid"><thead><tr><th>No.</th><th class="l">' + (eq ? 'EQUIPO E INTEGRANTES' : 'NOMBRE') + '</th>' + th + '<th style="width:12mm">Cumple</th><th style="width:12mm">Calif.</th><th style="width:40mm">Observaciones</th></tr></thead><tbody>' + rows + '</tbody></table>' + firma() + '</div>',
      { unaHoja: true, landscape: true, title: 'Cotejo ' + g.grupo });
  };
  const NIV = [['Excelente', 4, 'Lo hace completo, correcto y de forma autónoma.'], ['Bueno', 3, 'Lo hace correctamente con apoyo mínimo.'], ['Suficiente', 2, 'Lo hace en parte o con errores que corrige con apoyo.'], ['Insuficiente', 1, 'No lo hace o tiene errores graves.']];
  P.rubrica = (g, p, i) => {
    const sm = D.submodulo(g, p.id), ac = sm && sm.ac[i]; if (!ac) { u.toast('Elige un producto', 'err'); return; }
    const cr = ac.criterios || [], max = cr.length * 4;
    const rows = cr.map(x => '<tr><td><b>' + esc(x) + '</b></td>' + NIV.map(n => '<td class="tiny">' + esc(n[2]) + '</td>').join('') + '<td></td></tr>').join('');
    P.run('<div class="pr">' + head(g, 'RÚBRICA · ' + p.nombre.toUpperCase(), '') +
      '<table class="grid"><tr><td><b>Nombre / equipo:</b> ______________________________________________ <b>Fecha:</b> ____________</td></tr><tr><td><b>Actividad clave:</b> ' + esc(ac.titulo) + '<br><b>' + (ac.ev === 'D' ? 'Desempeño' : 'Producto') + ':</b> ' + esc(ac.producto || '') + '<br><span class="tiny">' + esc(smTxt(g, p)) + ' · Programa 2024, p. ' + esc(ac.pag || '') + '</span></td></tr></table><br>' +
      '<table class="grid"><thead><tr><th class="l" style="width:30%">Criterio</th>' + NIV.map(n => '<th>' + n[0] + ' (' + n[1] + ')</th>').join('') + '<th style="width:14mm">Puntos</th></tr></thead><tbody>' + rows +
      '<tr><td colspan="5" style="text-align:right"><b>Total (máximo ' + max + ')</b></td><td></td></tr><tr><td colspan="5" style="text-align:right"><b>Calificación = total ÷ ' + max + ' × 100</b></td><td></td></tr></tbody></table>' +
      '<p class="tiny"><b>Retroalimentación:</b></p><div class="box"></div>' + firma() + '</div>', { unaHoja: true, landscape: false, title: 'Rúbrica ' + g.grupo });
  };

  /* ---------- acta ---------- */
  const ACTA_H = ['No.', 'NOMBRE', '1 PAR', 'ASIS', 'FAL', '2 PAR', 'ASIS', 'FAL', '3 PAR', 'ASIS', 'FAL', '', 'CALIFICACION FINAL'];
  P.acta = g => {
    const al = C.actaAlumnos(g);
    const rows = al.map(a => { const r = C.actaFila(g, a.id); return '<tr><td class="c">' + a.num + '</td><td class="nm">' + esc(a.nombre) + '</td>' + r.slice(0, 9).map(v => '<td class="c">' + esc(v) + '</td>').join('') + '<td class="c"><b>' + esc(r[9]) + '</b></td></tr>'; }).join('');
    P.run('<div class="pr">' + head(g, 'ACTA PARA ENVÍO DE CALIFICACIONES', 'DOCENTE: ' + D.cfg().docente) +
      '<table class="grid"><thead><tr><th>No.</th><th class="l">NOMBRE</th><th>1 PAR</th><th>ASIS</th><th>FAL</th><th>2 PAR</th><th>ASIS</th><th>FAL</th><th>3 PAR</th><th>ASIS</th><th>FAL</th><th>CALIF. FINAL</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<p class="tiny">Calificación de 5 a 10, sin decimales · ASIS/FAL por ' + (C.porClase() ? 'clase de 50 min' : 'día de clase') + ' · alumnos dados de baja: asistencia 2 y calificación 5. Generado con Profe+ el ' + u.fFecha(u.today()) + '.</p>' + firma() + '</div>', { unaHoja: true, landscape: true, title: 'Acta ' + g.grupo });
  };
  P.actaCopy = async g => {
    const t = C.actaAlumnos(g).map(a => C.actaFila(g, a.id).slice(0, 9).join('\t')).join('\n');
    const ok = await u.copy(t);
    u.toast(ok ? 'Copiado. En la hoja "ACTA CAL." pégalo en la celda C9 (1 PAR del alumno 1). La columna final de la escuela ya tiene su fórmula.' : 'No se pudo copiar', ok ? 'ok' : 'err', 8000);
  };
  // v1.29.0: para la plataforma van solo calificación y asistencias (las faltas van solo en el Excel para control escolar)
  P.plataformaFilas = (g, pid) => { const i = D.parciales().findIndex(p => p.id === pid); return C.actaAlumnos(g).map(a => { const r = C.actaFila(g, a.id); return { a: a, cal: r[i * 3], asis: r[i * 3 + 1] }; }); };
  P.plataformaCopy = async (g, pid, q) => {
    const F = P.plataformaFilas(g, pid), t = F.map(x => q === 'cal' ? x.cal : q === 'asis' ? x.asis : x.cal + '\t' + x.asis).join('\n');
    const ok = await u.copy(t); u.toast(ok ? 'Copiado ' + (q === 'cal' ? 'calificaciones' : q === 'asis' ? 'asistencias' : 'calificación y asistencias') + ' de ' + F.length + ' alumnos en orden de lista (sin faltas).' : 'No se pudo copiar', ok ? 'ok' : 'err', 6000);
  };
  // lo que la plataforma no acepta: espacios en blanco y ceros
  P.revisaActa = (g, pid) => { const out = []; P.plataformaFilas(g, pid).forEach(x => { if (x.cal === '' || x.cal == null) out.push({ a: x.a, t: 'sin calificación' }); if (x.asis === '' || x.asis == null) out.push({ a: x.a, t: 'sin asistencias' }); else if (Number(x.asis) === 0) out.push({ a: x.a, t: '0 asistencias (la plataforma no acepta 0)' }); }); return out; };
  P.actaXlsx = async g => {
    try {
      if (!window.XLSX) { u.toast('Preparando Excel…'); await u.loadScript(E.XLSX_CDN); }
      const c = D.cfg(), X = window.XLSX;
      const aoa = [['OPCION EDUCATIVA: ' + c.opcion, '', 'ENTIDAD: ' + c.entidad], ['PLANTEL: ' + c.plantel, '', 'C.C.T.: ' + c.cct], ['CARRERA: ' + g.carrera, '', 'TURNO: ' + c.turno], ['SEMESTRE: ' + g.semestre, '', 'GRUPO: ' + g.grupo], ['CICLO ESCOLAR ' + c.ciclo + ' PERIODO : ' + c.periodo], ['ACTA PARA ENVIO DE CALIFICACIONES'], [], ACTA_H];
      C.actaAlumnos(g).forEach(a => { const r = C.actaFila(g, a.id); aoa.push([a.num, a.nombre].concat(r.slice(0, 9), [''], [r[9]])); });
      const ws = X.utils.aoa_to_sheet(aoa); ws['!cols'] = [{ wch: 5 }, { wch: 42 }].concat(Array(11).fill({ wch: 8 })); ws['!cols'][12] = { wch: 20 };
      const wb = X.utils.book_new(); X.utils.book_append_sheet(wb, ws, ('ACTA CAL.' + g.grupo + ' ' + (g.id.indexOf('MEC') >= 0 ? 'MEC' : '')).slice(0, 31));
      X.writeFile(wb, 'ACTA_' + g.id + '_' + u.today() + '.xlsx');
    } catch (e) { u.toast('No se pudo crear el Excel: ' + e.message, 'err', 6000); }
  };

  /* ---------- planeación ---------- */
  const PP_CSS = '.pp{font:8.5pt/1.25 Arial,Helvetica,sans-serif;color:#000}.pp table{border-collapse:collapse;width:100%;margin:0}.pp td,.pp th{border:1px solid #000;padding:3px 5px;vertical-align:top}.pp .h{background:#f8cbad;font-weight:bold;text-align:center;letter-spacing:.1em}.pp .hs{background:#fbe4d5;font-weight:bold;text-align:center}.pp ul{margin:0;padding-left:14px}.pp .x{text-align:center;font-weight:bold;width:12px}.pp .c{text-align:center}.pp .tiny{font-size:7pt}.pp .tv td{font-size:6.8pt}.pp .ttl{text-align:center;font-weight:bold;font-size:9.5pt;border:0;padding-bottom:6px}.pp .sp{height:6px;border:0}';
  P.planHTML = pl => {
    const g = D.grupo(pl.grupoId) || D.grupoActual() || {}, c = D.cfg(), m = E.PROGRAMA.modulos[pl.modulo] || {}, sm = (m.sub || {})[pl.sm] || {}, id = pl.ident || {};
    const X = b => b ? '☒' : '☐';
    const L = arr => (arr && arr.length) ? '<ul>' + arr.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '';
    const sq = pl.secuencia || {}, tr = pl.transv || {}, rc = pl.recursos || {}, es = pl.estrategia || {}, va = pl.valida || {};
    const cols = [E.FUND.soc, E.FUND.areas, E.AMP, E.HVYT[0].items, E.HVYT[1].items, E.HVYT[2].items, E.HVYT[3].items, E.COCEDS];
    const keys = ['fund', 'fund', 'amp', 'hvyt', 'hvyt', 'hvyt', 'hvyt', 'cocends'];
    const nR = Math.max.apply(null, cols.map(x => x.length)); let tRows = '';
    for (let r = 0; r < nR; r++) tRows += '<tr>' + cols.map((col, ci) => { const o = col[r]; return o ? '<td>' + esc(o) + '</td><td class="x">' + ((tr[keys[ci]] || []).indexOf(o) >= 0 ? 'X' : '') + '</td>' : '<td></td><td class="x"></td>'; }).join('') + '</tr>';
    const mom = (k, lbl, tipo) => {
      const s = sq[k] || {}, ev = s.eval || {}, ins = s.instr || {};
      return '<tr><td><b>' + lbl + ':</b>' + (s.periodo ? '<br><i>' + esc(s.periodo) + '</i>' : '') + '<br>' + esc(s.desc || '') + '</td><td class="c">' + esc(s.horas == null ? '' : s.horas) + (s.ei !== '' && s.ei != null ? ' / ' + esc(s.ei) : '') + '<br><span class="tiny">Total: ' + (Number(s.horas || 0) + Number(s.ei || 0)) + '</span></td><td>' + L(s.tecnicas) + '</td><td>' + L(s.evidencias) + '</td>' +
        '<td><b>' + tipo + ':</b><br>A ' + X(ev.A) + ' C ' + X(ev.C) + ' H ' + X(ev.H) + '<br><b>Instrumento:</b><br>R ' + X(ins.R) + ' LC ' + X(ins.LC) + ' GO ' + X(ins.GO) + '<br>B ' + X(ins.B) + ' Exa ' + X(ins.Exa) + '<br>Otro: ' + esc(s.otro || '____') + '<br><b>Ponderación: ' + esc(s.pond == null ? '' : s.pond) + ' %</b></td></tr>';
    };
    const pond = k => (sq[k] || {}).pond == null ? '' : (sq[k] || {}).pond;
    return '<div class="pp">' +
      '<table><tr><td class="ttl">Subsecretaría de Educación Media Superior</td></tr></table>' +
      '<table><tr><td class="c"><b>Planeación didáctica para el Currículum Laboral</b><br><b>Semestre ' + esc(c.semestreTexto) + '</b></td></tr><tr><td class="hs" style="text-align:left">Plantel: ' + esc(c.plantel) + '</td></tr><tr><td class="h">A) I D E N T I F I C A C I Ó N</td></tr><tr><td class="hs" style="text-align:left">Parcial: ' + esc(id.parcialTxt) + '</td></tr></table>' +
      '<table><tr><th class="hs">Carrera</th><th class="hs" colspan="2">Docente(s)</th><th class="hs">Periodo en que se desarrolla(n) la(s) competencia(s):</th></tr><tr><td class="c">' + esc(E.carreraNombre(pl.modulo)) + '</td><td class="tiny" style="width:22mm">Elaborada:<br>Individual ' + X(id.elaboracion !== 'Colegiada') + '<br>Colegiada ' + X(id.elaboracion === 'Colegiada') + '</td><td>' + esc(id.docente || c.docente) + '</td><td>Fecha de inicio y de cierre: ' + esc(id.fechas) + '</td></tr></table>' +
      '<table><tr><th class="hs">MÓDULO</th><th class="hs">' + esc(E.modNum(pl.modulo)) + '</th><th class="hs">SUBMÓDULO</th><th class="hs">' + esc(pl.sm) + '</th><th class="hs">Semestre</th><th class="hs">Grupos</th><th class="hs">Horas de mediación docente</th><th class="hs">Horas de estudio independiente</th><th class="hs">Horas totales</th></tr>' +
      '<tr><td colspan="2">' + esc(m.nombre) + '</td><td colspan="2">' + esc(sm.nombre) + '</td><td class="c">' + esc(g.semestre || '') + '°</td><td class="c">' + esc(id.grupoTxt) + '</td><td class="c">' + esc(id.horasMD) + '</td><td class="c">' + esc(id.horasEI) + '</td><td class="c">' + esc(id.horasTot) + '</td></tr></table>' +
      '<table><tr><td class="h">B) I N T E N C I O N E S &nbsp; F O R M A T I V A S</td></tr><tr><td><b>Resultado de aprendizaje del Módulo:</b>' + L(pl.resModulo) + '</td></tr><tr><td><b>Resultado de aprendizaje del Submódulo:</b> ' + esc(pl.resSM) + '</td></tr><tr><td class="hs">PROCESO PARA LA FORMACIÓN EN COMPETENCIAS</td></tr><tr><td>' + L(pl.proceso) + '</td></tr><tr><td><b>Desarrollo de la competencia:</b>' + L(pl.desarrollo) + '</td></tr></table>' +
      '<table class="tv"><tr><td class="h" colspan="16">C) T R A N S V E R S A L I D A D &nbsp; C U R R I C U L A R</td></tr><tr><td class="hs" colspan="16">M U L T I D I S C I P L I N A R I E D A D</td></tr>' +
      '<tr><th class="hs" colspan="4">CURRÍCULO FUNDAMENTAL</th><th class="hs" colspan="2">CURRÍCULO AMPLIADO</th><th class="hs" colspan="8">HABILIDADES PARA LA VIDA Y EL TRABAJO</th><th class="hs" colspan="2" rowspan="2">CONCEPTOS CENTRALES DE LA EDUCACIÓN PARA EL DESARROLLO SOSTENIBLE</th></tr>' +
      '<tr><th class="hs" colspan="2">RECURSOS SOCIOCOGNITIVOS</th><th class="hs" colspan="2">ÁREAS DE CONOCIMIENTO</th><th class="hs" colspan="2">RECURSOS SOCIOEMOCIONALES</th><th class="hs" colspan="2">EMPODERAMIENTO</th><th class="hs" colspan="2">CIUDADANÍA ACTIVA</th><th class="hs" colspan="2">APRENDIZAJE</th><th class="hs" colspan="2">EMPLEABILIDAD</th></tr>' + tRows +
      '<tr><td class="hs" colspan="12">I N T E R D I S C I P L I N A R I E D A D / T R A N S D I S C I P L I N A R I E D A D</td><td class="hs" colspan="4">Evidencia articuladora Producto/Desempeño</td></tr>' +
      '<tr><td colspan="12"><b>Nombre de la evidencia articuladora final o PAEC:</b> ' + esc(pl.paec) + '</td><td colspan="4">' + esc(pl.paecEvid || '') + '</td></tr>' +
      (pl.uac || [{}, {}, {}]).map((x, i) => '<tr><td colspan="3"><b>UAC ' + (i + 1) + '</b> ' + esc((x || {}).uac || '') + '</td><td colspan="7">' + (i === 0 ? '<b>Progresión</b> ' : '') + esc((x || {}).prog || '') + '</td><td colspan="2"><b>S.</b> ' + esc((x || {}).sem || '') + '</td><td colspan="4"></td></tr>').join('') + '</table>' +
      '<table><tr><td class="hs" style="width:30%;text-align:left">D) ESTRATEGIA DE ENSEÑANZA Y APRENDIZAJE:</td><td><ul><li>Diagnóstica: ' + esc(es.diag || '') + ' (' + pond('apertura') + '%).</li><li>Formativa: ' + esc(es.form || '') + ' (' + pond('desarrollo') + '%).</li><li>Sumativa: ' + esc(es.sum || '') + ' (' + pond('cierre') + '%).</li></ul></td></tr>' +
      '<tr><td class="hs" style="text-align:left">E) PRÁCTICAS A DESARROLLAR PARA EL LOGRO DE LA(S) COMPETENCIA(S) LABORAL(ES):<br><span class="tiny">(demostrativa, guiada, supervisada y autónoma)</span></td><td>' + L(pl.practicas) + '</td></tr></table>' +
      '<table><tr><td class="h" colspan="5">F) S E C U E N C I A &nbsp; D I D Á C T I C A</td></tr><tr><th class="hs" style="width:34%">Momentos didácticos:</th><th class="hs" style="width:9%">Tiempo (h) MD/EI</th><th class="hs">Técnicas didácticas, dinámicas y/o Prácticas</th><th class="hs">Evidencia(s) de Logro de Competencias Laborales: Producto/Desempeño</th><th class="hs" style="width:17%">Estrategia de Evaluación:</th></tr>' +
      mom('apertura', 'Apertura', 'Diagnóstica') + mom('desarrollo', 'Desarrollo', 'Formativa') + mom('cierre', 'Cierre', 'Sumativa') + '</table>' +
      '<table><tr><td class="h" colspan="3">G) R E C U R S O S &nbsp; D I D Á C T I C O S</td></tr><tr><th class="hs">Software/Material:</th><th class="hs">Equipo/Herramienta:</th><th class="hs">Fuentes de información:</th></tr><tr><td>' + L(rc.material) + '</td><td>' + L(rc.equipo) + '</td><td>' + L(rc.fuentes) + '</td></tr></table>' +
      '<table><tr><td class="sp" colspan="3"></td></tr><tr><td class="h" colspan="3">H) V A L I D A C I Ó N</td></tr><tr><th class="hs">Elaboró:</th><th class="hs">Revisó:</th><th class="hs">Avaló:</th></tr><tr><td class="c" style="height:52px;vertical-align:bottom">' + esc(va.elaboro || '') + '<br>Nombre(s)</td><td class="c" style="vertical-align:bottom">' + esc(va.reviso || '') + '<br>Nombre y cargo</td><td class="c" style="vertical-align:bottom">' + esc(va.avalo || '') + '<br>Nombre y cargo</td></tr></table>' +
      '<p class="tiny"><b>Nomenclatura:</b> UAC: Unidad de aprendizaje curricular · M: Módulo · SM: Submódulo · PAEC: Programa de Trabajo aula, escuela y comunidad · P: Progresión · S: Semana · A: Autoevaluación · C: Coevaluación · H: Heteroevaluación · R: Rúbrica · LC: Lista de Cotejo · GO: Guía de Observación · B: Bitácora · Exa: Examen · MD: mediación docente · EI: estudio independiente.</p></div>';
  };
  P.planeacion = pl => P.run('<style>' + PP_CSS + '</style>' + P.planHTML(pl), { landscape: false, margin: '8mm', title: 'Planeacion ' + pl.parcial });
  // v1.28: el botón «Word» ahora descarga un .docx real con el logo en cada hoja (docx.js); este .doc queda de respaldo
  P.planWordHTML = pl => {
    const html = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>Planeación</title><style>@page WordSection1{size:8.5in 11in;margin:0.45in} div.WordSection1{page:WordSection1} body{font-family:Arial} ' + PP_CSS + '</style></head><body><div class="WordSection1">' + P.planHTML(pl) + '</div></body></html>';
    u.download('Planeacion_' + pl.grupoId + '_' + pl.parcial + '_SM' + pl.sm + '.doc', '﻿' + html, 'application/msword');
    u.toast('Descargado. Ábrelo con Word (o súbelo a Drive y ábrelo con Google Docs).', 'ok', 6000);
  };
})();
