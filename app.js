/* Profe+ · arranque, navegación y eventos. */
(function () {
  'use strict';
  const E = window.E, u = E.u, S = E.store, D = E.data;
  E.VERSION = '1.10.0';
  // Profe+ nace de Escuadra v1.50.1 (app docente de Mecatrónica). Su historial completo queda en el LEEME de Escuadra.
  E.CHANGELOG = [
    { v: '1.10.0', f: '2026-12-08', t: 'Etapa 11 · «Mi materia» suma el 2° semestre (Modelo Educativo 2025): Lengua y comunicación II, Pensamiento matemático II, CNEyT II (la energía), Ciencias sociales II, Cultura digital II e Inglés II, con temas para proyectar, examen A/B y planeación. Pago en línea con Mercado Pago: el maestro elige un plan en Mi cuenta, paga con tarjeta, OXXO, SPEI o saldo y su cuenta se extiende sola; el administrador edita precios y ve los pagos en línea.' },
    { v: '1.9.0', f: '2026-12-07', t: 'Etapa 10 · Cuentas con vigencia: suscripción mensual por maestro o por plantel, prueba de 30 días sin cuenta, avisos antes de vencer y solo lectura al vencer (también en el servidor). Ajustes → Mi cuenta muestra la vigencia y cómo pagar; el administrador tiene el panel «Cuentas y pagos» para registrar transferencias o efectivo, renovar planteles y ver lo cobrado.' },
    { v: '1.8.0', f: '2026-12-07', t: 'Etapa 9 · «Mi materia» suma Ciencias sociales III (Modelo Educativo 2025): 3 parciales con temas para proyectar, banco de preguntas, examen A/B y planeación. Las 53 capturas de la ayuda se rehicieron con el aspecto de Profe+ y datos de ejemplo.' },
    { v: '1.7.0', f: '2026-12-07', t: 'Etapa 8 · Para cualquier carrera: el test de vida y carrera, Conócete (confianza), la frase del día, «Para mí como profe», los retos rápidos, el bingo humano, «¿Qué concepto soy?» y el tabú cambian según el grupo activo (Mecatrónica, Recursos Humanos o asignatura). Las ideas generales ya no dependen de la mecatrónica, y el portafolio y la carta de vinculación dicen la carrera del grupo.' },
    { v: '1.6.0', f: '2026-12-07', t: 'Etapa 7 · Recursos Humanos: Módulo V «Maneja nómina y compensaciones del talento humano» completo. Submódulo 1: altas, percepciones, prestaciones, deducciones (ISR, IMSS) e integración de la nómina ordinaria con cifras 2026. Submódulo 2: finiquito, liquidación y nómina extraordinaria. Con esto el paquete de RH tiene sus cinco módulos.' },
    { v: '1.5.0', f: '2026-12-07', t: 'Etapa 6 · Recursos Humanos: Módulo IV «Evalúa el desempeño del talento humano» completo. Submódulo 1: diseño del proceso, instrumentos y logística de la evaluación. Submódulo 2: aplicación de la evaluación e informe de resultados. Temas para proyectar, clases hora por hora, banco de examen, problemas que cambian de datos, ideas, casos y proyectos.' },
    { v: '1.4.0', f: '2026-12-07', t: 'Etapa 5 · Recursos Humanos: Módulo III «Implementa plan de desarrollo del talento humano» completo. Submódulo 1: detección de necesidades, plan, organización y evaluación de la capacitación. Submódulo 2: salud, bienestar y prevención de riesgos en el trabajo. Temas para proyectar, clases hora por hora, banco de examen, problemas que cambian de datos, ideas, casos y proyectos.' },
    { v: '1.3.0', f: '2026-12-07', t: 'Etapa 4 · Recursos Humanos: Módulo II «Integra el talento humano en la organización» completo, igual que el Módulo I. Submódulo 1: reclutamiento, selección y contratación. Submódulo 2: inducción y permanencia. Cada uno trae temas para proyectar, clases hora por hora, banco de examen, problemas que cambian de datos, ideas, casos de empresas y su proyecto.' },
    { v: '1.2.0', f: '2026-12-06', t: 'Etapa 3 · Nuevo paquete de carrera: Técnico en Administración de Recursos Humanos (casilla en Ajustes → Paquetes de materias). Trae sus 5 módulos para crear grupos y calificar con tu mínimo, y el Módulo I «Gestiona trámites administrativos del área de recursos humanos» completo: temas para proyectar, clases hora por hora, banco de examen, ideas, casos reales de trabajo y proyecto de sus dos submódulos. Temas, Examen, Proyecto, Cobertura e Ideas ahora sirven a las dos carreras; FreeCAD, Normas, Seguridad del taller, Simuladores e Inventario siguen siendo solo de Mecatrónica.' },
    { v: '1.1.1', f: '2026-12-06', t: 'Logo e ícono nuevos de Profe+: la tabla con P+ y la estrella con palomita. Íconos de la app, de la pantalla de inicio del celular, de la pestaña del navegador y de la barra lateral.' },
    { v: '1.1.0', f: '2026-12-06', t: 'Etapa 2 · 4° semestre con el Modelo Educativo 2025: Pensamiento matemático IV, CNEyT IV (El poder de la química), Conciencia histórica I (Coordenadas de la Historia), Inglés IV, Ciencias sociales III y Módulo profesional III. Nueva sección «Mi materia»: por parcial, temas para proyectar, examen con versiones A y B y su clave (en matemáticas y química los problemas cambian de datos) y planeación base editable para imprimir. Los grupos creados con los nombres anteriores se actualizan solos.' },
            { v: '1.0.0', f: '2026-11-29', t: 'Etapa 1 · Profe+: asistente de bienvenida (tú, tu escuela con su logo, mínimo aprobatorio, paquetes y fechas), paquetes de materias con casillas (4° semestre de bachillerato tecnológico y Técnico en Mecatrónica), grupos por asignatura (se aprueban con 6) o por módulo (con tu mínimo), datos y nube propios (profeplus_docs) y modo demostración con datos ficticios. Basada en Escuadra v1.50.1.' }
  ];

  const SIDE = [['inicio', 'Inicio', 'home'], ['lista', 'Pase de lista', 'check'], ['aula', 'Modo clase', 'grid'], ['cierre', 'Cierre del día', 'note'], ['pendientes', 'Pendientes', 'inbox'], ['camara', 'Cámara', 'cam'], ['clases', 'Clases', 'board'], ['materia', 'Mi materia', 'book'], ['calificaciones', 'Calificaciones', 'grade'], ['examen', 'Examen', 'doc'], ['libreta', 'Libreta', 'book'], ['entregas', 'Entregas', 'clip'], ['precierre', 'Pre-cierre', 'check'], ['aprobar', 'Para aprobar', 'grade'], ['banco', 'Banco de preguntas', 'doc'], ['planeacion', 'Planeaciones', 'doc'], ['temas', 'Temas', 'screen'], ['semaforo', 'Semáforo', 'grade'], ['estrategias', 'Estrategias', 'star'], ['consejo', 'Consejo técnico', 'chart'], ['tutoria', 'Tutoría', 'team'], ['seguridad', 'Seguridad', 'alert'], ['normas', 'Normas oficiales', 'book'], ['emergencia', 'Emergencias', 'alert'], ['inventario', 'Inventario', 'tool'], ['constancias', 'Constancias', 'star'], ['encuesta', 'Encuesta', 'sparkle'], ['dinamicas', 'Dinámicas', 'sparkle'], ['freecad', 'FreeCAD', 'cube'], ['proyecto', 'Proyecto', 'team'], ['industria', 'Industria', 'factory'], ['perfiles', 'Perfiles', 'profile'], ['ideas', 'Ideas', 'bulb'], ['imprimir', 'Imprimir', 'print'], ['herramientas', 'Herramientas', 'tool'], ['alumnos', 'Alumnos', 'users'], ['grupos', 'Mis grupos', 'team'], ['semestre', 'Cambio de semestre', 'cal'], ['mitiempo', 'Tu tiempo', 'timer'], ['espaciado', 'Repaso espaciado', 'book'], ['claude', 'Pídeselo a Claude', 'sparkle'], ['mipractica', 'Mi práctica docente', 'profile'], ['vinculacion', 'Vinculación', 'factory'], ['resultadosmas', 'Resultados', 'chart'], ['calendario', 'Calendario', 'cal'], ['bitacora', 'Bitácora', 'book'], ['mejoras', 'Mejoras', 'sparkle'], ['ajustes', 'Ajustes', 'gear'], ['ayuda', 'Ayuda y manual', 'help']];
  const ACTIVO = { actividad: 'calificaciones', plan: 'planeacion', alumno: 'alumnos', tema: 'temas', clase: 'clases', presentador: 'temas', dinamica: 'dinamicas', mapa: 'aula', formularios: 'camara', evidencias: 'camara', cerrarsemana: 'cierre', aprende: 'clases', sinclase: 'mitiempo', expediente: 'mitiempo', salud: 'mitiempo', academia: 'mitiempo', respaldo: 'mitiempo', indicadores: 'resultadosmas', junta: 'resultadosmas', temascuestan: 'resultadosmas', autoeval: 'resultadosmas', tarjeta: 'libreta', bitsem: 'proyecto', cambios: 'ajustes', privacidad: 'ajustes', ruleta: 'herramientas', niveles: 'herramientas' };
  // barra de abajo: 4 botones que eliges en Ajustes → Captura rápida, más «Más»
  const navKeys = () => E.rap ? E.rap.navKeys() : ['inicio', 'clases', 'lista', 'calificaciones'];
  const navInfo = k => (E.rap && E.rap.NAV[k]) || [k, 'more'];
  let navHecha = '';
  function bnavHTML() { return navKeys().map(k => '<a href="#/' + k + '" data-r="' + k + '">' + E.icon(navInfo(k)[1]) + '<span>' + navInfo(k)[0] + '</span><b class="bn-b" data-k="' + k + '" hidden></b></a>').join('') + '<a href="#/mas" data-r="mas">' + E.icon('more') + '<span>Más</span></a>'; }
  function renderNav() { const k = navKeys().join(','); if (k === navHecha) return; const b = document.querySelector('.bnav'); if (b) { b.innerHTML = bnavHTML(); navHecha = k; if (E.pend) E.pend.badge(); } }

  function sideHTML() { return SIDE.filter(x => !(E.menu && E.menu.oculta(x[0]))).map(x => '<a href="#/' + x[0] + '" data-r="' + x[0] + '">' + E.icon(x[2]) + '<span>' + x[1] + '</span>' + (x[0] === 'pendientes' ? '<b class="navcnt" id="pend-side" hidden></b>' : '') + '</a>').join(''); }
  E.pintaSide = () => { const n = document.getElementById('side-nav'); if (n) n.innerHTML = sideHTML(); };
  function shell() {
    document.getElementById('app').innerHTML =
      '<div class="layout"><aside class="side"><div class="brand">' + E.logo() + '<div><b>Profe+</b><small>Control docente · v' + E.VERSION + '</small></div></div>' +
      '<nav id="side-nav">' + sideHTML() + '</nav><a class="sync" id="sync-side" href="#/ajustes/sync"></a></aside>' +
      '<div class="main"><header class="top"><div class="top-l"><span class="brand-m">' + E.logo() + '</span><div class="ttl"><h2 id="vt">Inicio</h2><button type="button" class="gtop" id="g-top" data-act="g-menu" hidden aria-label="Cambiar de grupo"></button></div></div><div class="top-r">' +
      '<button type="button" class="undob" id="undo-top" data-act="undo" hidden></button>' + '<a class="pendb" id="pend-top" href="#/pendientes" hidden aria-label="Pendientes de captura">' + E.icon('inbox') + '<b></b></a>' +
      '<button type="button" class="iconbtn topbtn" data-act="buscar" aria-label="Buscar alumno (tecla /)">' + E.icon('search') + '</button>' +
      '<button type="button" class="iconbtn topbtn" data-act="ayuda" aria-label="Ayuda de esta pantalla" title="Ayuda">' + E.icon('help') + '</button>' +
      '<button type="button" class="syncdot" id="sync-top" data-act="sync-info" aria-label="Sincronización: ver qué falta subir" title="Sincronización"></button></div></header><main id="view" class="view" tabindex="-1"></main></div>' +
      '<nav class="bnav">' + bnavHTML() + '</nav></div>';
    navHecha = navKeys().join(',');
  }
  function parseHash() {
    const h = location.hash.replace(/^#\/?/, ''); const parts = h.split('/');
    return { name: parts[0] || 'inicio', args: parts.slice(1).map(decodeURIComponent) };
  }
  let raf = 0, lastRoute = '';
  E.render = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(doRender); };
  function doRender() {
    if (E.car) E.car.sync();
    const r = parseHash(); const fn = (E.bienv && E.bienv.toca(r.name)) ? E.views.bienvenida : (E.views[r.name] || E.views.inicio); const routeKey = location.hash;
    const view = document.getElementById('view'); if (!view) return;
    if (E.rap) E.rap.antes(routeKey !== lastRoute);
    const ae = document.activeElement; const fid = ae && ae.id && view.contains(ae) ? ae.id : null; let sel = null;
    try { if (fid && ae.selectionStart != null) sel = [ae.selectionStart, ae.selectionEnd]; } catch (e) { }
    const open = {}; view.querySelectorAll('details[data-sec],details[id]').forEach(d => { open[d.dataset.sec || d.id] = d.open; });
    let out; try { out = fn.apply(null, r.args); } catch (e) { console.error(e); out = { t: 'Error', h: '<section class="card"><h3>Algo falló al mostrar esta sección</h3><p class="muted small">Ya quedó anotado. Toca el botón y pégaselo a Claude para que lo arregle:</p><pre class="err">' + u.esc(e.stack || e.message) + '</pre><button type="button" class="btn primary" data-act="err-copiar">📋 Copiar reporte para Claude</button></section>' }; if (E.errores) E.errores.anota(e, 'pantalla'); }
    view.innerHTML = (E.lic ? E.lic.aviso(r.name) : '') + out.h; document.getElementById('vt').textContent = out.t; document.title = out.t + ' · Profe+';
    if (routeKey === lastRoute) view.querySelectorAll('details[data-sec],details[id]').forEach(d => { const k = d.dataset.sec || d.id; if (k in open) d.open = open[k]; });
    const act = ACTIVO[r.name] || r.name, enBarra = navKeys().indexOf(act) >= 0;
    renderNav();
    document.querySelectorAll('[data-r]').forEach(a => { const k = a.dataset.r; a.classList.toggle('on', k === act || (k === 'mas' && !!a.closest('.bnav') && !enBarra)); });
    if (fid) { const el = document.getElementById(fid); if (el) { try { el.focus({ preventScroll: true }); if (sel) el.setSelectionRange(sel[0], sel[1]); } catch (e) { } } }
    const nueva = routeKey !== lastRoute;
    if (nueva) { window.scrollTo(0, 0); lastRoute = routeKey; }
    if (out.after) out.after();
    if (E.rap) E.rap.despues();
    const sc = nueva && view.querySelector('[data-scroll]'); if (sc) { const t = document.getElementById(sc.dataset.scroll); if (t) setTimeout(() => t.scrollIntoView({ block: 'start', behavior: 'smooth' }), 60); }
    renderSync();
    if (E.pend) E.pend.badge();
    if (E.evid) E.evid.pinta();
    if (E.grupos) E.grupos.pintaChip();
    if (E.mods) E.mods.vigila();
  }
  function renderSync() {
    const sy = E.sync; const t = document.getElementById('sync-top'), s = document.getElementById('sync-side');
    if (t) { t.dataset.s = sy.state; t.title = sy.msg; }
    if (s) s.innerHTML = '<span class="dot" data-s="' + sy.state + '"></span>' + u.esc(sy.msg);
  }
  E.applyTheme = () => { const c = D.cfg(), t = c.tema; if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme;
    // v1.28: tamaño de letra (Ajustes → Apariencia); escala toda la app, no lo impreso
    const k = Number(c.letra) > 0.8 && Number(c.letra) < 1.6 ? Number(c.letra) : 1; document.documentElement.style.setProperty('--esc', String(k)); };

  /* ---------- eventos delegados ---------- */
  // cada acción que guarda datos queda como un paso que se puede deshacer (ver rapido.js)
  const paso = (lbl, fn) => E.undo ? E.undo.run(lbl, fn) : fn();
  document.addEventListener('click', e => {
    if (e.target.id === 'modal') { E.modal.close(); return; }
    const el = e.target.closest('[data-act]'); if (!el || el.disabled) return;
    const fn = E.actions[el.dataset.act]; if (fn) { e.preventDefault(); paso(el.dataset.act, () => fn(el, e)); }
  });
  document.addEventListener('change', e => { const el = e.target.closest('[data-ch]'); if (!el) return; const fn = E.changes[el.dataset.ch]; if (fn) paso(el.dataset.ch, () => fn(el, e)); });
  document.addEventListener('input', e => { const el = e.target.closest('[data-in]'); if (!el) return; const fn = E.inputs[el.dataset.in]; if (fn) fn(el, e); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !(E.proj && E.proj.t)) E.modal.close();
    if (e.key === 'Enter' && e.target.matches && e.target.matches('input[data-next]')) {
      e.preventDefault();
      if (E.rap) { E.rap.siguiente(e.target); return; }
      const nx = document.getElementById(e.target.dataset.next); e.target.blur();
      if (nx) { nx.focus(); try { nx.select(); } catch (_) { } }
    }
  });

  /* ---------- service worker ---------- */
  function registerSW() {
    if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
    navigator.serviceWorker.register('sw.js').then(reg => {
      reg.addEventListener('updatefound', () => {
        const nw = reg.installing; if (!nw) return;
        nw.addEventListener('statechange', () => { if (nw.state === 'installed' && navigator.serviceWorker.controller) u.toast('Hay una versión nueva de Profe+. Cierra y vuelve a abrir la app para usarla.', 'ok', 9000); });
      });
    }).catch(err => console.warn('SW', err));
  }

  /* ---------- arranque ---------- */
  async function boot() {
    await S.load();
    if (E.modoPantalla) { E.seed(); E.pres.pantalla(); registerSW(); return; }
    E.seed(); E.reparar(); E.applyTheme(); shell();
    S.on(key => { if (key === '__sync') { renderSync(); return; } if (key === '__pull') E.reparar(); E.render(); });
    window.addEventListener('hashchange', E.render);
    const sigue = () => {
      // abierta desde el ícono: a lo que toca según tu horario (pase de lista, guion o cierre del día)
      const dest = E.aula && E.aula.alArrancar ? E.aula.alArrancar() : null;
      // sin pantalla concreta: vuelve a la última del mismo día (Ajustes → Captura rápida)
      const ult = !dest && E.ultima && (!location.hash || location.hash === '#/inicio' || location.hash === '#/') ? E.ultima.restaura() : null;
      if (ult) { history.replaceState(null, '', location.pathname + '#/' + ult); setTimeout(() => u.toast('Seguimos donde quedaste', 'ok', 1800), 900); }
      if (!dest && !ult && !location.hash) history.replaceState(null, '', '#/inicio');
      E.render(); E.sync.init(); registerSW();
      if (E.frase) setTimeout(() => { try { E.frase.alAbrir(); } catch (e) { console.error(e); } }, 60);
      setTimeout(() => E.notify.check(), 1500);
      if (E.entregas) setTimeout(() => { try { E.entregas.autoTodos(); } catch (e) { console.error(e); } }, 1200);
    };
    // primero el contenido de los módulos de tus grupos (clases, temas, banco); si tarda, arranca de todos modos
    const nec = E.mods ? E.mods.necesarios().filter(m => !E.mods.listo(m)) : [];
    if (!nec.length) sigue();
    else { let hecho = false; const go = () => { if (!hecho) { hecho = true; sigue(); } }; E.mods.asegura(nec).then(go, go); setTimeout(go, 4000); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
