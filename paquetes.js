/* Profe+ · Paquetes de materias (Etapa 1).
   Cada paquete trae un catálogo de materias que se «instala» con una casilla (Ajustes → Paquetes de materias o el asistente
   de bienvenida). Lo que traiga un paquete apagado no aparece en el menú ni al crear un grupo.
   Reglas de aprobación: las asignaturas se aprueban con 6 (fijo); los módulos con el mínimo que fija el maestro.
   Fuente del paquete «4° semestre» (v1.1.0): Modelo Educativo 2025 del MCCEMS (programas COSFAC 2025) y malla del 4° semestre del CBTA 96. */
(function () {
  'use strict';
  const E = window.E, u = E.u, S = E.store, D = E.data, esc = u.esc;
  const A = E.actions, CH = E.changes, H = E.h, btn = H.btn;
  const P = E.paq = {};

  // tipo: 'asignatura' (mínimo 6) o 'modulo' (mínimo del maestro). horas = horas por semana · tot = horas del semestre · cr = créditos.
  // Solo se ponen horas y créditos que vienen en la estructura oficial; el resto lo confirma cada plantel.
  P.LISTA = [
    {
      k: 'bt2', t: '2° semestre · Bachillerato tecnológico (Modelo 2025)', d: 'Asignaturas del 2° semestre del Modelo Educativo 2025 del MCCEMS, con temas para proyectar, examen y planeación en «Mi materia».',
      fuente: 'SEP/SEMS · Modelo Educativo 2025 del MCCEMS: programas de Lengua y Comunicación, Pensamiento Matemático, Ciencias Naturales, Ciencias Sociales, Cultura Digital e Inglés (COSFAC, 2025); malla del 2° semestre del CBTA 96 (DGETAyCM)',
      semestre: '2',
      materias: [
        { id: 'bt2-lc2', n: 'Lengua y comunicación II. Libertad para imaginar, poder para comunicar', corto: 'Lengua y comunicación II', tipo: 'asignatura', comp: 'Fundamental', horas: 3, cr: 6 },
        { id: 'bt2-pm2', n: 'Pensamiento matemático II. Introducción al álgebra', corto: 'Pensamiento matemático II', tipo: 'asignatura', comp: 'Fundamental', horas: 4, cr: 8 },
        { id: 'bt2-cn2', n: 'Ciencias naturales, experimentales y tecnología II. El poder de la energía', corto: 'CNEyT II · La energía', tipo: 'asignatura', comp: 'Fundamental', horas: 4, cr: 8 },
        { id: 'bt2-cs2', n: 'Ciencias sociales II. Organización, relaciones sociales y económicas', corto: 'Ciencias sociales II', tipo: 'asignatura', comp: 'Fundamental', horas: 2, cr: 4 },
        { id: 'bt2-cd2', n: 'Cultura digital II. Aprendizaje individual y colaborativo', corto: 'Cultura digital II', tipo: 'asignatura', comp: 'Fundamental', horas: 2, cr: 4 },
        { id: 'bt2-ing2', n: 'Inglés II (A1+). These are a few of my favorite things', corto: 'Inglés II', tipo: 'asignatura', comp: 'Fundamental', horas: 3, cr: 6 },
        { id: 'bt2-mod1', n: 'Módulo profesional I de la carrera técnica', corto: 'Módulo profesional I', tipo: 'modulo', comp: 'Laboral', horas: 17, cr: 34, editable: true }
      ],
      rutas: ['materia']
    },
    {
      k: 'bt4', t: '4° semestre · Bachillerato tecnológico (Modelo 2025)', d: 'Asignaturas del 4° semestre del Modelo Educativo 2025 del MCCEMS, con temas para proyectar, examen y planeación en «Mi materia».',
      fuente: 'SEP/SEMS · Modelo Educativo 2025 del MCCEMS: programas de Pensamiento Matemático, Ciencias Naturales, Conciencia Histórica e Inglés (COSFAC, 2025); malla del 4° semestre del CBTA 96 (DGETAyCM)',
      semestre: '4',
      materias: [
        { id: 'bt4-pm4', n: 'Pensamiento matemático IV. Trigonometría y geometría analítica', corto: 'Pensamiento matemático IV', tipo: 'asignatura', comp: 'Fundamental', horas: 4, cr: 8 },
        { id: 'bt4-cn4', n: 'Ciencias naturales, experimentales y tecnología IV. El poder de la química', corto: 'CNEyT IV · El poder de la química', tipo: 'asignatura', comp: 'Fundamental', horas: 4, cr: 8 },
        { id: 'bt4-ch1', n: 'Conciencia histórica I. Coordenadas de la Historia', corto: 'Conciencia histórica I', tipo: 'asignatura', comp: 'Fundamental', horas: 3, cr: 6 },
        { id: 'bt4-ing4', n: 'Inglés IV (A2+). Should I Stay or Should I Go?', corto: 'Inglés IV', tipo: 'asignatura', comp: 'Fundamental', horas: 3, cr: 6 },
        { id: 'bt4-cs3', n: 'Ciencias sociales III', tipo: 'asignatura', comp: 'Fundamental', horas: 2, cr: 4 },
        { id: 'bt4-mod3', n: 'Módulo profesional III de la carrera técnica', corto: 'Módulo profesional III', tipo: 'modulo', comp: 'Laboral', horas: 17, cr: 34, editable: true }
      ],
      // «Mi materia» (temas, examen y planeación de 4°) solo aparece con este paquete
      rutas: ['materia']
    },
    {
      k: 'mec', t: 'Técnico en Mecatrónica (Módulos I a V)', d: 'Clases hora por hora, temas para proyectar, bancos de examen, prácticas de FreeCAD, normas, seguridad del taller y proyectos de los 5 módulos.',
      fuente: 'Programa de estudios Técnico en Mecatrónica, SEP/SEMS/COSFAC, clave 3071300008-23, 2ª ed., julio 2024',
      materias: ['I', 'II', 'III', 'IV', 'V'].map(k => ({ id: 'mec-' + k, n: 'Módulo ' + k, modulo: k, tipo: 'modulo', comp: 'Laboral' })),
      // secciones que solo tienen sentido con este paquete
      rutas: ['temas', 'ideas', 'freecad', 'retosfc', 'simuladores', 'proyectos', 'cobertura', 'proyecto', 'bitsem', 'memorama', 'industria', 'normas', 'seguridad', 'inventario', 'aprende', 'examen']
    },
    {
      k: 'rh', t: 'Técnico en Administración de Recursos Humanos (Módulos I a V)', d: 'Los 5 módulos de la carrera para crear grupos y calificar con tu mínimo. Los cinco módulos traen temas para proyectar, clases hora por hora, banco de examen, ideas y proyecto.',
      fuente: 'Programa de estudios Técnico en Administración de Recursos Humanos, SEP/SEMS/COSFAC, clave 3042100007-23, 2ª ed., julio 2024',
      materias: ['I', 'II', 'III', 'IV', 'V'].map(k => ({ id: 'rh-' + k, n: 'Módulo ' + k, corto: 'Módulo ' + k + ' (RH)', modulo: 'r' + k, tipo: 'modulo', comp: 'Laboral' })),
      // secciones generales de los paquetes de carrera (las exclusivas de Mecatrónica, como FreeCAD o Normas, no van aquí)
      rutas: ['temas', 'ideas', 'proyectos', 'cobertura', 'proyecto', 'bitsem', 'memorama', 'industria', 'aprende', 'examen']
    }
  ];
  // exclusivas de un plantel en particular (eventos propios): nunca se muestran en Profe+
  P.NUNCA = ['expo', 'muestra'];

  P.estado = () => Object.assign({}, (E.DEFAULTS.config.paquetes || {}), (D.cfgBase().paquetes || {}));
  P.on = k => !!P.estado()[k];
  // una sección se esconde solo si TODOS los paquetes que la usan están apagados (Temas sirve a Mecatrónica y a RH)
  P.bloquea = r => { if (P.NUNCA.indexOf(r) >= 0) return true; const de = P.LISTA.filter(p => p.rutas && p.rutas.indexOf(r) >= 0); return de.length > 0 && !de.some(p => P.on(p.k)); };
  P.materias = () => [].concat(...P.LISTA.filter(p => P.on(p.k)).map(p => p.materias.map(m => Object.assign({ paquete: p.k, semestre: p.semestre }, m))));
  // v1.1.0: el 4° pasó del MCCEMS 2023 al Modelo Educativo 2025; los grupos creados antes se traducen solos
  P.MIGRA = { 'bt4-tsm1': 'bt4-pm4', 'bt4-rq': 'bt4-cn4' };
  P.idVigente = id => P.MIGRA[id] || id;
  P.materia = id => { id = P.idVigente(id); return [].concat(...P.LISTA.map(p => p.materias.map(m => Object.assign({ paquete: p.k, semestre: p.semestre }, m)))).find(m => m.id === id) || null; };
  P.nombre = m => m ? (m.corto || m.n) : '';
  // mínimo aprobatorio (escala 10) de un grupo
  P.min10 = g => Math.round(D.minDe(g) / 10);
  // qué se imparte en el grupo, para encabezados y mensajes: la asignatura, o la carrera con su módulo
  P.carreraTxt = g => { if (!g) return ''; if (g.tipo === 'asignatura') return g.materia || 'Asignatura'; const c = String(g.carrera || '').replace(/\s+\d{4}$/, '').trim(); const t = c ? c.charAt(0) + c.slice(1).toLowerCase().replace(/\b(en|de|y)\b/g, m => m) : ''; return (t ? t.replace(/(^|\s)(\S)/g, (m, a, l) => a + l.toUpperCase()).replace(/\b(En|De|Y)\b/g, m => m.toLowerCase()) : '') + (g.modulo ? (t ? ' · ' : '') + 'Módulo ' + E.modNum(g.modulo) : '') || g.materia || ''; };
  P.tipoTxt = g => g && g.tipo === 'asignatura' ? 'Asignatura · mínimo ' + P.min10(g) : 'Módulo · mínimo ' + P.min10(g);

  P.casillasHTML = (pref) => {
    const st = P.estado();
    return P.LISTA.map(p => '<label class="switch pq-item"><input type="checkbox" data-ch="' + (pref || 'pq') + '" data-k="' + p.k + '"' + (st[p.k] ? ' checked' : '') + '><span><b>' + esc(p.t) + '</b><br><small class="muted">' + esc(p.d) + ' ' +
      (p.materias.length ? '(' + p.materias.map(m => esc(P.nombre(m))).join(' · ') + ')' : '') + '</small></span></label>').join('');
  };
  P.ajustesHTML = () => '<p class="small">Marca los paquetes que usas. Lo de un paquete apagado no aparece en el menú ni al crear un grupo; tus datos no se borran.</p>' + P.casillasHTML('pq') +
    '<p class="muted small mt">Fuentes: ' + P.LISTA.map(p => esc(p.fuente)).join(' · ') + '.</p>' +
    '<p class="small mt"><b>Para aprobar:</b> asignaturas con <b>' + Math.round((Number(D.cfgBase().minAsig) || 60) / 10) + '</b> (fijo); módulos con <b>' + Math.round((Number(D.cfgBase().minAprob) || 60) / 10) + '</b> (lo cambias en Calificación). Con 3 parciales hay que juntar 3 veces el mínimo.</p>';
  CH.pq = el => {
    const k = el.dataset.k, v = el.checked;
    S.update('config', c => { c.paquetes = Object.assign({}, P.estado(), c.paquetes || {}); c.paquetes[k] = v; }, {});
    u.toast((v ? 'Paquete instalado: ' : 'Paquete apagado: ') + (P.LISTA.find(p => p.k === k) || {}).t, 'ok', 2200);
    if (E.pintaSide) E.pintaSide();
  };

  /* ---------- logo de la escuela (lo pone el maestro; se guarda reducido) ---------- */
  P.leeLogo = file => new Promise((res, rej) => {
    if (!file) { rej(new Error('Sin archivo')); return; }
    if (!/^image\//.test(file.type)) { rej(new Error('Elige una imagen (PNG, JPG o SVG)')); return; }
    const fr = new FileReader();
    fr.onerror = () => rej(new Error('No pude leer la imagen'));
    fr.onload = () => {
      const img = new Image();
      // cuadro de 240 px con fondo blanco y el logo centrado: así mide 17 mm en las hojas impresas y en el Word
      img.onload = () => { const L = 240, k = L / Math.max(img.width || 1, img.height || 1), w = Math.round((img.width || 1) * k), h = Math.round((img.height || 1) * k), cv = document.createElement('canvas'); cv.width = L; cv.height = L; const x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, L, L); x.drawImage(img, (L - w) / 2, (L - h) / 2, w, h); res(cv.toDataURL('image/jpeg', 0.9)); };
      img.onerror = () => rej(new Error('Esa imagen no se pudo abrir'));
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  });
  P.logoHTML = (id) => { const c = D.cfgBase(); return '<div class="row gap wrap pq-logo">' + (c.logo ? '<img src="' + esc(c.logo) + '" alt="Logo de la escuela" style="max-height:64px;max-width:160px;background:#fff;border-radius:8px;padding:4px">' : '<span class="muted small">Sin logo</span>') +
    '<label class="btn small"><input type="file" accept="image/*" data-ch="pq-logo" id="' + (id || 'pq-logo') + '" hidden>' + (c.logo ? 'Cambiar logo' : 'Subir logo') + '</label>' + (c.logo ? btn('Quitar', 'pq-logo-del', '', 'small ghost') : '') + '</div>'; };
  CH['pq-logo'] = async el => { try { const d = await P.leeLogo(el.files && el.files[0]); S.update('config', c => { c.logo = d; }, {}); u.toast('Logo guardado', 'ok'); P.repintaLogo(el); } catch (e) { u.toast(e.message, 'err'); } };
  // en el asistente no se vuelve a dibujar toda la pantalla (se perdería lo que ya escribiste): solo el recuadro del logo
  P.repintaLogo = el => { const box = el && el.closest('.pq-logo'); if (box && document.querySelector('.bv')) { const inp = box.querySelector('input[type=file]'); const t = document.createElement('div'); t.innerHTML = P.logoHTML(inp ? inp.id : ''); box.replaceWith(t.firstChild); } else E.render(); };
  A['pq-logo-del'] = el => { S.update('config', c => { c.logo = ''; }, {}); P.repintaLogo(el); };
})();
