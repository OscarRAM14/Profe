/* Profe+ · Asistente de bienvenida (Etapa 1). La primera vez que se abre la app (sin datos), pide lo indispensable:
   quién eres, tu escuela (con su logo), cómo se aprueba, qué paquetes de materias usas y las fechas de los parciales.
   Todo se puede cambiar después en Ajustes. «Ver demostración» abre un grupo ficticio sin tocar nada. */
(function () {
  'use strict';
  const E = window.E, u = E.u, S = E.store, D = E.data, esc = u.esc;
  const V = E.views, A = E.actions, H = E.h, card = H.card, btn = H.btn;
  const B = E.bienv = {};
  const LIBRES = ['ajustes', 'ayuda', 'bienvenida'];

  B.pendiente = () => { const c = D.cfgBase(); if (c.bienvenidaOk || String(c.docente || '').trim()) return false; if (E.tiempo && E.tiempo.demo && E.tiempo.demo()) return false; return !D.grupos().length; };
  B.toca = r => B.pendiente() && LIBRES.indexOf(r) < 0;

  // lo que vas escribiendo se guarda en un borrador: si la pantalla se vuelve a dibujar (al subir el logo o marcar un paquete), no se pierde
  const BOR = () => (E.ui.bv = E.ui.bv || {});
  E.inputs.bv = el => { if (el.type === 'radio') { if (el.checked) BOR()[el.name] = el.value; } else BOR()[el.id] = el.value; };
  const val = id => { const el = document.getElementById(id); return String((el ? el.value : BOR()[id]) || '').trim(); };
  const campo = (id, label, v, extra, type) => { const b = BOR(), x = id in b ? b[id] : v; return '<label class="fld"><span>' + label + '</span><input class="inp" id="' + id + '" data-in="bv" type="' + (type || 'text') + '" value="' + esc(x || '') + '" ' + (extra || '') + '></label>'; };

  V.bienvenida = () => {
    const c = D.cfgBase(), ps = D.parciales(), m10 = Number(BOR()['bv-min']) || Math.round((Number(c.minAprob) || 60) / 10);
    let h = card('<div class="bv-hero"><img src="icon-192.png" alt="" width="72" height="72"><div><h2>Bienvenido a Profe+</h2><p class="small">Tu control docente: pase de lista, calificaciones, actas, tutoría e impresión. Llena esto una vez (2 minutos) y empieza. Todo se cambia después en <b>Ajustes</b>.</p></div></div>' +
      '<div class="row gap wrap">' + btn('🎭 Solo quiero ver una demostración', 'demo-entrar', '', 'ghost') + '</div>');
    h += card('<h3>1 · Tú y tu escuela</h3><div class="fgrid">' +
      campo('bv-docente', 'Tu nombre completo (sale en actas y listas)', c.docente, 'autocomplete="name" placeholder="Ej. María López Hernández"') +
      campo('bv-corto', 'Cómo te saludo', c.docenteCorto, 'placeholder="Ej. Profa. María"') +
      campo('bv-plantel', 'Plantel (corto)', c.plantel, 'placeholder="Ej. CBTa 123"') +
      campo('bv-plantelNombre', 'Nombre oficial del plantel', c.plantelNombre, 'placeholder="Ej. Centro de Bachillerato Tecnológico agropecuario No. 123"') +
      campo('bv-cct', 'C.C.T. (opcional)', c.cct, 'autocapitalize="characters"') +
      campo('bv-director', 'Director(a) (firma en constancias y reconocimientos)', c.director, 'placeholder="Ej. Lic. Juan Pérez"') +
      campo('bv-entidad', 'Entidad', c.entidad, 'placeholder="Ej. Guanajuato"') +
      campo('bv-municipio', 'Municipio', c.municipio) +
      campo('bv-recesoIni', 'Receso: inicio', c.recesoIni, '', 'time') + campo('bv-recesoFin', 'Receso: fin', c.recesoFin, '', 'time') +
      '</div><h4>Logo de la escuela (opcional)</h4>' + E.paq.logoHTML('bv-logo') + '<p class="muted small">Sale en tus hojas impresas. Se guarda reducido en tu cuenta.</p>');
    h += card('<h3>2 · Cómo se aprueba</h3><p class="small"><b>Asignaturas:</b> mínimo <b>6</b> (fijo). <b>Módulos de la carrera técnica:</b> el mínimo lo decides tú:</p>' +
      '<div class="row gap wrap">' + [6, 7, 8].map(n => '<label class="chip-radio"><input type="radio" name="bv-min" data-in="bv" value="' + n + '"' + (m10 === n ? ' checked' : '') + '> ' + n + '</label>').join('') + '</div>' +
      '<p class="muted small">Con 3 parciales hay que juntar 3 veces el mínimo (18 con 6, 21 con 7). Calificaciones de 5 a 10, sin decimales.</p>');
    h += card('<h3>3 · Paquetes de materias</h3>' + E.paq.casillasHTML('pq'));
    h += card('<h3>4 · Fechas de los parciales</h3><p class="muted small">Pon las de tu calendario escolar (puedes ajustarlas después en Ajustes → Ciclo y parciales).</p>' +
      '<div class="fgrid">' + campo('bv-ciclo', 'Ciclo escolar', c.ciclo, 'placeholder="2026 - 2027"') + campo('bv-semtxt', 'Semestre', c.semestreTexto, 'placeholder="Febrero – Julio 2027"') + '</div>' +
      ps.map(p => '<div class="momento"><h4>' + esc(p.nombre) + '</h4><div class="fgrid c3">' +
        campo('bv-' + p.id + '-inicio', 'Inicio', p.inicio, '', 'date') + campo('bv-' + p.id + '-fin', 'Cierre', p.fin, '', 'date') + campo('bv-' + p.id + '-captura', 'Captura de calificaciones', p.captura, '', 'date') + '</div></div>').join(''));
    h += '<div class="row gap wrap mt">' + btn('✅ Guardar y crear mi primer grupo', 'bv-guardar', '', 'primary') + '</div>';
    return { t: 'Bienvenida', h: '<div class="bv">' + h + '</div>' };
  };

  A['bv-guardar'] = () => {
    const doc = val('bv-docente');
    if (!doc) { u.toast('Escribe tu nombre: sale en tus actas y listas', 'err'); const el = document.getElementById('bv-docente'); if (el) el.focus(); return; }
    const ps = u.clone(D.parciales());
    for (const p of ps) {
      const i = val('bv-' + p.id + '-inicio'), f = val('bv-' + p.id + '-fin'), ca = val('bv-' + p.id + '-captura');
      if (i && f && f < i) { u.toast('En el ' + p.nombre + ' el cierre va después del inicio', 'err'); return; }
      if (i) p.inicio = i; if (f) p.fin = f; if (ca) p.captura = ca;
    }
    const r = document.querySelector('input[name="bv-min"]:checked'), mn = r ? Number(r.value) : 6;
    S.update('config', c => {
      c.docente = doc; c.docenteCorto = val('bv-corto') || doc.split(' ')[0];
      ['plantel', 'plantelNombre', 'cct', 'director', 'entidad', 'municipio'].forEach(k => { c[k] = val('bv-' + k); });
      c.entidad = String(c.entidad || '').toUpperCase(); c.cct = String(c.cct || '').toUpperCase();
      const ri = val('bv-recesoIni'), rf = val('bv-recesoFin'); if (ri) c.recesoIni = ri; if (rf) c.recesoFin = rf;
      const ci = val('bv-ciclo'), st = val('bv-semtxt'); if (ci) c.ciclo = ci; if (st) c.semestreTexto = st;
      c.minAprob = mn * 10; c.minAsig = 60; c.bienvenidaOk = true;
      c.paquetes = Object.assign({}, E.paq.estado(), c.paquetes || {});
    }, {});
    S.put('parciales', ps); E.ui.bv = null;
    u.toast('¡Listo, ' + (val('bv-corto') || doc.split(' ')[0]) + '! Ahora crea tu primer grupo.', 'ok', 3500);
    location.hash = '#/grupos';
    E.render();
  };
})();
