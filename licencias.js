/* Profe+ · Cuentas con vigencia (v1.9.0).
   Venta por maestro o por plantel, vigencia mensual y pago por transferencia o efectivo que el administrador registra.
   - Estado de la cuenta (E.lic.estado): 'demo' · 'libre' (sin Supabase o sin el SQL de licencias) · 'admin' · 'activa' ·
     'porvencer' (7 días o menos) · 'vencida' · 'sinlicencia' (inició sesión pero no tiene licencia) · 'prueba' (sin cuenta,
     primeros N días en este aparato) · 'pruebaVencida'.
   - Solo lectura ('vencida', 'sinlicencia', 'pruebaVencida'): puede ver, imprimir y descargar su respaldo, pero no guardar
     cambios (store.put/del los ignoran, salvo la configuración). El servidor también lo exige (schema-licencias.sql).
   - Panel del administrador (#/licencias): registrar pagos (suma meses), ver cuentas, planteles, por vencer e ingresos.
   La licencia se guarda en este aparato para funcionar sin internet; se actualiza en cada sincronización.
   v1.10.0 · Pago en línea con Mercado Pago (si venta.mercadoPago = true): botones por plan en Mi cuenta → función mp-pago →
   Checkout Pro → mp-webhook extiende la licencia sola. Precios en la tabla profeplus_planes (el administrador los edita aquí). */
(function () {
  'use strict';
  const E = window.E, u = E.u, S = E.store, esc = u.esc;
  const V = E.views, A = E.actions, H = E.h;
  const card = H.card, btn = H.btn;
  const KC = 'profeplus-lic', KI = 'profeplus-inicio';
  const venta = () => Object.assign({ contacto: '', datosPago: '', precioMaestro: '', precioPlantel: '', pruebaDias: 30, mercadoPago: false }, (window.PROFEPLUS_CONFIG || {}).venta || {});
  const lee = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  const guarda = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  const hoy = () => u.today();
  const dias = (a, b) => Math.round((Date.parse(b + 'T12:00:00') - Date.parse(a + 'T12:00:00')) / 864e5);
  const fecha = f => f ? u.fFecha ? u.fFecha(f) : f : '';

  const L = E.lic = {};
  L.cache = () => lee(KC);
  L.inicio = () => { let f = lee(KI); if (!f) { f = hoy(); guarda(KI, f); } return f; };
  L.estado = () => {
    const cfg = window.PROFEPLUS_CONFIG || {};
    if (cfg.demo || (E.tiempo && E.tiempo.demo && E.tiempo.demo())) return 'demo';
    const cr = E.sync && E.sync.creds ? E.sync.creds() : {};
    if (!cr.url || !cr.key) return 'libre';
    const c = L.cache();
    if (c && c.sinTablas) return 'libre';
    if (c && c.admin) return 'admin';
    if (c && c.email) {
      if (!c.vence) return 'sinlicencia';
      const d = dias(hoy(), c.vence);
      return d < 0 ? 'vencida' : d <= 7 ? 'porvencer' : 'activa';
    }
    return dias(L.inicio(), hoy()) < (+venta().pruebaDias || 30) ? 'prueba' : 'pruebaVencida';
  };
  L.soloLectura = () => ['vencida', 'sinlicencia', 'pruebaVencida'].indexOf(L.estado()) >= 0;
  L.diasPrueba = () => Math.max(0, (+venta().pruebaDias || 30) - dias(L.inicio(), hoy()));
  // claves que sí se guardan en solo lectura (preferencias de este aparato y de la pantalla)
  const LIBRES = /^(config|ui:|menu:|uso:)/;
  let ultimoAviso = 0;
  L.bloquea = (key, opt) => {
    if (!L.soloLectura() || LIBRES.test(key)) return false;
    if (!(opt && opt.silent) && Date.now() - ultimoAviso > 6000) { ultimoAviso = Date.now(); u.toast(L.textoBloqueo(), 'err', 6000); }
    return true;
  };
  L.textoBloqueo = () => {
    const e = L.estado();
    return e === 'pruebaVencida' ? 'Terminó tu prueba de Profe+: puedes consultar e imprimir; para seguir guardando, activa tu cuenta (Ajustes → Mi cuenta).'
      : e === 'sinlicencia' ? 'Tu cuenta todavía no tiene una suscripción activa: puedes consultar; para guardar, actívala (Ajustes → Mi cuenta).'
      : 'Tu suscripción venció: puedes consultar, imprimir y descargar tu respaldo. Para guardar cambios, renuévala (Ajustes → Mi cuenta).';
  };

  // consulta la licencia del usuario (la llama la sincronización)
  L.refresh = async () => {
    const Y = E.sync; if (!Y || !Y.client || !Y.user) return;
    const email = String(Y.user.email || '').toLowerCase();
    const ad = await Y.client.from('profeplus_admins').select('email').eq('email', email).maybeSingle();
    if (ad.error) { if (/42P01|does not exist|schema cache|profeplus_admins/i.test(ad.error.message || '')) { guarda(KC, { email: email, sinTablas: true, at: u.now() }); return; } throw ad.error; }
    const li = await Y.client.from('profeplus_licencias').select('email,nombre,plantel,tipo,vence').eq('email', email).maybeSingle();
    if (li.error) throw li.error;
    const x = li.data || {};
    const antes = L.estado();
    guarda(KC, { email: email, admin: !!ad.data, vence: x.vence || null, tipo: x.tipo || null, plantel: x.plantel || null, nombre: x.nombre || null, at: u.now() });
    if (L.estado() !== antes) S.emit('__lic');
  };
  L.olvida = () => guarda(KC, null);

  // aviso arriba de cada pantalla
  L.aviso = ruta => {
    const e = L.estado(), c = L.cache() || {}, v = venta();
    const pide = v.contacto ? ' Escribe a <b>' + esc(v.contacto) + '</b>.' : '';
    if (e === 'vencida' || e === 'sinlicencia' || e === 'pruebaVencida')
      return '<div class="note bad lic-aviso">🔒 <b>Solo lectura.</b> ' + esc(L.textoBloqueo()) + pide + ' <a href="#/ajustes/cuenta">Ver mi cuenta</a></div>';
    if (e === 'porvencer' && (ruta === 'inicio' || ruta === 'ajustes')) { const d = dias(hoy(), c.vence); return '<div class="note warn lic-aviso">⏳ Tu suscripción vence ' + (d === 0 ? '<b>hoy</b>' : 'en <b>' + d + (d === 1 ? ' día' : ' días') + '</b>') + ' (' + esc(fecha(c.vence)) + '). Renuévala para no perder la escritura.' + pide + '</div>'; }
    if (e === 'prueba' && ruta === 'inicio') return '<div class="note info lic-aviso">🎁 Estás probando Profe+: te quedan <b>' + L.diasPrueba() + ' días</b>. Para guardar en la nube y seguir después de la prueba, pide tu cuenta.' + pide + ' <a href="#/ajustes/cuenta">Más</a></div>';
    return '';
  };

  // sección de Ajustes
  L.seccion = () => {
    const e = L.estado(), c = L.cache() || {}, v = venta();
    const T = { demo: 'Modo demostración', libre: 'Sin control de suscripción', admin: 'Administrador de Profe+', activa: 'Activa', porvencer: 'Activa · por vencer', vencida: 'Vencida · solo lectura', sinlicencia: 'Sin suscripción · solo lectura', prueba: 'Prueba gratis', pruebaVencida: 'Prueba terminada · solo lectura' };
    const cls = { activa: 'ok', admin: 'ok', porvencer: 'warn', prueba: 'info', vencida: 'bad', sinlicencia: 'bad', pruebaVencida: 'bad' }[e] || '';
    let h = '<p class="note ' + cls + '"><b>' + esc(T[e] || e) + '</b>' + (c.vence ? ' · vigente hasta el <b>' + esc(fecha(c.vence)) + '</b>' : '') + (e === 'prueba' ? ' · te quedan ' + L.diasPrueba() + ' días' : '') + '</p>';
    if (c.email) h += '<p class="small">Cuenta: ' + esc(c.email) + (c.tipo === 'plantel' && c.plantel ? ' · plantel ' + esc(c.plantel) : '') + (c.at ? ' · revisada ' + esc(String(c.at).slice(0, 10)) : '') + '</p>';
    h += '<p class="small">La suscripción es <b>mensual</b>, por maestro o por plantel. Si vence, todo queda en <b>solo lectura</b>: puedes ver, imprimir y descargar tu respaldo, y al renovar sigues donde te quedaste.</p>';
    if (v.precioMaestro || v.precioPlantel) h += '<p class="small">Precio: ' + [v.precioMaestro && 'por maestro ' + esc(v.precioMaestro), v.precioPlantel && 'por plantel ' + esc(v.precioPlantel)].filter(Boolean).join(' · ') + '</p>';
    if (v.datosPago) h += '<p class="small"><b>Cómo pagar:</b> ' + esc(v.datosPago) + '</p>';
    if (v.contacto) h += '<p class="small"><b>Contacto:</b> ' + esc(v.contacto) + '</p>';
    if (!c.email && e !== 'demo' && e !== 'libre') h += '<p class="small">¿Ya tienes cuenta? Inicia sesión en <b>Sincronización</b> (arriba) y aquí verás tu vigencia.</p>';
    h += L.mpSeccion(e, c, v);
    if (e === 'admin') h += '<div class="row gap wrap">' + btn('🧾 Panel de cuentas y pagos', 'go', 'data-to="licencias"', 'primary small') + '</div>';
    return h;
  };

  /* ---------------- Mercado Pago (pago en línea) ---------------- */
  const MP = L.mp = { planes: null, cargando: false, error: '', yendo: '' };
  const KR = 'profeplus-mp-regreso';
  MP.activo = () => !!venta().mercadoPago;
  MP.cargar = async () => {
    const Y = E.sync; if (!Y || !Y.client || !Y.user || MP.cargando) return;
    MP.cargando = true; MP.error = '';
    try {
      const r = await Y.client.from('profeplus_planes').select('id,nombre,meses,precio,activo,orden').order('orden', { ascending: true });
      if (r.error) throw r.error;
      MP.planes = r.data || [];
    } catch (e) { MP.planes = []; MP.error = /42P01|does not exist|schema cache/i.test(e.message || '') ? 'Falta instalar schema-mercadopago.sql en Supabase.' : (e.message || String(e)); }
    MP.cargando = false; E.render();
  };
  L.mpSeccion = (e, c, v) => {
    if (!MP.activo() || e === 'demo' || e === 'libre') return '';
    let h = '<h4>💳 Pagar en línea</h4>';
    if (!c.email) return h + '<p class="small">Para pagar con tarjeta, OXXO o saldo de Mercado Pago primero necesitas tu cuenta de Profe+ (pídela' + (v.contacto ? ' a <b>' + esc(v.contacto) + '</b>' : '') + ') e iniciar sesión en <b>Sincronización</b>.</p>';
    if (MP.planes == null) { setTimeout(MP.cargar, 0); return h + '<p class="muted small">Cargando planes…</p>'; }
    if (MP.error) return h + '<p class="note bad small">' + esc(MP.error) + '</p>';
    const ps = MP.planes.filter(p => p.activo);
    if (!ps.length) return h + '<p class="muted small">Por ahora no hay planes en línea.</p>';
    h += '<p class="small">Pagas en la página segura de <b>Mercado Pago</b> (tarjeta, OXXO, transferencia o saldo). Al aprobarse, tu cuenta se extiende sola' + (c.vence && dias(hoy(), c.vence) >= 0 ? ' a partir del ' + esc(fecha(c.vence)) + ', sin perder los días que te quedan' : ' a partir de hoy') + '. Profe+ nunca ve los datos de tu tarjeta.</p>';
    h += '<div class="row gap wrap">' + ps.map(p => btn((MP.yendo === p.id ? '⏳ ' : '') + esc(p.nombre) + ' · ' + money(p.precio), 'mp-pagar', 'data-plan="' + esc(p.id) + '"', 'primary small')).join('') + '</div>';
    return h;
  };
  A['mp-pagar'] = async el => {
    const Y = E.sync, plan = el.dataset.plan;
    if (!Y || !Y.client || !Y.user) { u.toast('Inicia sesión primero (Ajustes → Sincronización)', 'err'); return; }
    if (MP.yendo) return;
    MP.yendo = plan; E.render();
    try {
      const ses = await Y.client.auth.getSession(), tok = ses && ses.data && ses.data.session && ses.data.session.access_token;
      if (!tok) throw new Error('Tu sesión expiró; vuelve a iniciar sesión.');
      const cr = Y.creds();
      const r = await fetch(cr.url.replace(/\/$/, '') + '/functions/v1/mp-pago', { method: 'POST', headers: { Authorization: 'Bearer ' + tok, apikey: cr.key, 'Content-Type': 'application/json' }, body: JSON.stringify({ plan: plan }) });
      let j = {}; try { j = await r.json(); } catch (x) { }
      if (r.status === 404) throw new Error('El pago en línea todavía no está instalado (falta la función mp-pago).');
      if (!r.ok || !j.url) throw new Error(j.error || j.message || ('Error ' + r.status));
      guarda(KR, { plan: plan, at: u.now(), r: 'yendo' });
      location.href = j.url;
    } catch (e) { MP.yendo = ''; E.render(); u.toast('No se pudo abrir el pago: ' + (e.message || e), 'err', 7000); }
  };
  // al volver de Mercado Pago (pago.html deja el resultado): revisa la licencia unas veces, porque el aviso puede tardar
  L.revisaRegreso = () => {
    const x = lee(KR); if (!x || !x.r || x.r === 'yendo') return;
    guarda(KR, null);
    if (x.r === 'error') { u.toast('El pago no se completó. Puedes intentarlo otra vez desde Ajustes → Mi cuenta.', 'err', 8000); return; }
    u.toast(x.r === 'ok' ? '¡Gracias! Tu pago se está confirmando; en unos segundos verás tu nueva vigencia.' : 'Tu pago quedó pendiente (por ejemplo, OXXO). Cuando se acredite, tu cuenta se extiende sola.', 'ok', 9000);
    if (x.r !== 'ok') return;
    const antes = (L.cache() || {}).vence;
    [4000, 12000, 30000].forEach(t => setTimeout(async () => {
      if ((L.cache() || {}).vence !== antes) return;
      try { if (E.sync && E.sync.user) { await L.refresh(); if ((L.cache() || {}).vence !== antes) { u.toast('✅ Suscripción activa hasta el ' + fecha(L.cache().vence), 'ok', 7000); E.render(); } } } catch (e) { }
    }, t));
  };
  setTimeout(() => { try { L.revisaRegreso(); } catch (e) { } }, 1500);

  /* ---------------- panel del administrador ---------------- */
  const AD = L.adm = { datos: null, cargando: false, error: '' };
  AD.cargar = async () => {
    const Y = E.sync; if (!Y || !Y.client || !Y.user) { AD.error = 'Inicia sesión (Ajustes → Sincronización) para ver las cuentas.'; E.render(); return; }
    AD.cargando = true; AD.error = '';
    try {
      const [li, pa] = await Promise.all([Y.client.from('profeplus_licencias').select('*').order('vence', { ascending: true }), Y.client.from('profeplus_pagos').select('*').order('registro', { ascending: false }).limit(300)]);
      if (li.error) throw li.error; if (pa.error) throw pa.error;
      AD.datos = { lic: li.data || [], pagos: pa.data || [], planes: null, mp: null, at: u.now() };
      const [pl, mp] = await Promise.all([Y.client.from('profeplus_planes').select('*').order('orden', { ascending: true }), Y.client.from('profeplus_mp').select('*').order('creado', { ascending: false }).limit(60)]);
      if (!pl.error) AD.datos.planes = pl.data || [];
      if (!mp.error) AD.datos.mp = mp.data || [];
    } catch (e) { AD.error = 'No se pudo leer: ' + (E.sync.explica ? E.sync.explica(e) : e.message); }
    AD.cargando = false; E.render();
  };
  AD.estadoDe = l => { const d = dias(hoy(), l.vence); return d < 0 ? ['bad', 'Vencida'] : d <= 7 ? ['warn', d === 0 ? 'Vence hoy' : 'Vence en ' + d + ' d'] : ['ok', 'Activa']; };
  AD.resumen = (D0) => {
    const mes = hoy().slice(0, 7), lic = D0.lic, pagos = D0.pagos;
    const act = lic.filter(l => dias(hoy(), l.vence) >= 0), pv = lic.filter(l => { const d = dias(hoy(), l.vence); return d >= 0 && d <= 7; });
    const ing = pagos.filter(p => String(p.fecha).slice(0, 7) === mes).reduce((s, p) => s + (+p.monto || 0), 0);
    const pl = {}; lic.forEach(l => { if (l.plantel) (pl[l.plantel] = pl[l.plantel] || []).push(l); });
    return { act: act.length, venc: lic.length - act.length, pv: pv.length, ing: ing, planteles: pl };
  };
  const money = n => '$' + (+n || 0).toLocaleString('es-MX', { minimumFractionDigits: 0, maximumFractionDigits: 2 });

  V.licencias = () => {
    const t = 'Cuentas y pagos';
    if (L.estado() !== 'admin') return { t: t, h: card('<h3>🧾 Cuentas y pagos</h3><p>Esta sección es solo para el administrador de Profe+.</p>' + btn('Ir a Mi cuenta', 'go', 'data-to="ajustes"', 'small')) };
    if (!AD.datos && !AD.cargando && !AD.error) setTimeout(AD.cargar, 0);
    let h = '';
    const f = E.ui.licForm || {};
    h += card('<h3>➕ Registrar pago o dar de alta</h3>' +
      '<p class="small">1) La primera vez, crea el usuario en Supabase: <b>Authentication → Users → Add user</b> (su correo y una contraseña, con <i>Auto Confirm User</i>). La app no puede crear usuarios porque eso requiere la llave secreta. 2) Registra aquí su pago: la cuenta queda activa por los meses pagados (si sigue vigente, se suman a partir de su vencimiento).</p>' +
      '<div class="grid2">' +
      '<label class="fld"><span>Correo</span><input id="lic-email" type="email" value="' + esc(f.email || '') + '" placeholder="maestro@correo.com"></label>' +
      '<label class="fld"><span>Nombre</span><input id="lic-nombre" value="' + esc(f.nombre || '') + '" placeholder="Nombre del maestro"></label>' +
      '<label class="fld"><span>Tipo</span><select id="lic-tipo"><option value="maestro"' + (f.tipo !== 'plantel' ? ' selected' : '') + '>Por maestro</option><option value="plantel"' + (f.tipo === 'plantel' ? ' selected' : '') + '>Parte de un plantel</option></select></label>' +
      '<label class="fld"><span>Plantel (opcional)</span><input id="lic-plantel" value="' + esc(f.plantel || '') + '" placeholder="Nombre del plantel"></label>' +
      '<label class="fld"><span>Meses pagados</span><select id="lic-meses">' + [1, 2, 3, 4, 5, 6, 12].map(m => '<option' + (+f.meses === m ? ' selected' : '') + '>' + m + '</option>').join('') + '</select></label>' +
      '<label class="fld"><span>Monto (MXN)</span><input id="lic-monto" type="number" min="0" step="1" value="' + esc(f.monto != null ? f.monto : '') + '"></label>' +
      '<label class="fld"><span>Método</span><select id="lic-metodo"><option>transferencia</option><option>efectivo</option><option>otro</option></select></label>' +
      '<label class="fld"><span>Nota</span><input id="lic-nota" value="" placeholder="Referencia, folio…"></label>' +
      '</div><div class="row gap wrap">' + btn('✅ Registrar pago', 'lic-pagar', '', 'primary') + btn('Limpiar', 'lic-limpiar', '', 'small ghost') + '</div>');
    if (AD.error) h += card('<p class="note bad">' + esc(AD.error) + '</p>' + btn('Reintentar', 'lic-recargar', '', 'small'));
    if (AD.cargando && !AD.datos) h += card('<p class="muted">Cargando cuentas…</p>');
    if (AD.datos) {
      const r = AD.resumen(AD.datos);
      h += card('<h3>📊 Resumen</h3><div class="stats">' +
        '<div class="stat"><b>' + r.act + '</b><small>activas</small></div><div class="stat warn"><b>' + r.pv + '</b><small>vencen en 7 días</small></div>' +
        '<div class="stat bad"><b>' + r.venc + '</b><small>vencidas</small></div><div class="stat"><b>' + money(r.ing) + '</b><small>cobrado este mes</small></div></div>' +
        '<div class="row gap wrap">' + btn('🔄 Actualizar', 'lic-recargar', '', 'small') + btn('⬇️ Exportar CSV', 'lic-csv', '', 'small ghost') + '</div>');
      const fila = l => { const s = AD.estadoDe(l); return '<tr><td>' + esc(l.nombre || '—') + '<br><small class="muted">' + esc(l.email) + '</small></td><td>' + esc(l.plantel || '') + (l.tipo === 'plantel' ? ' <span class="chip">plantel</span>' : '') + '</td><td>' + esc(fecha(l.vence)) + '<br><span class="chip ' + s[0] + '">' + s[1] + '</span></td><td>' + btn('+1 mes', 'lic-prellenar', 'data-email="' + esc(l.email) + '"', 'small') + '</td></tr>'; };
      h += card('<h3>👩‍🏫 Cuentas (' + AD.datos.lic.length + ')</h3>' + (AD.datos.lic.length ? '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Maestro</th><th>Plantel</th><th>Vence</th><th></th></tr></thead><tbody>' + AD.datos.lic.map(fila).join('') + '</tbody></table></div>' : '<p class="muted">Todavía no hay cuentas. Registra el primer pago arriba.</p>'));
      const pls = Object.keys(r.planteles);
      if (pls.length) h += card('<h3>🏫 Planteles</h3><p class="small">Renovar un plantel suma los meses a todas sus cuentas. El monto se registra una sola vez, en la primera cuenta, con una nota del plantel.</p><ul class="clean">' + pls.map(p => { const ls = r.planteles[p], min = ls.map(l => l.vence).sort()[0]; return '<li><b>' + esc(p) + '</b> · ' + ls.length + ' cuentas · la primera vence el ' + esc(fecha(min)) + ' ' + btn('Renovar plantel', 'lic-plantel', 'data-p="' + esc(p) + '"', 'small') + '</li>'; }).join('') + '</ul>');
      h += AD.mpPanel(AD.datos);
      h += card('<h3>💵 Pagos recientes</h3>' + (AD.datos.pagos.length ? '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Fecha</th><th>Correo</th><th>Meses</th><th>Monto</th><th>Hasta</th></tr></thead><tbody>' + AD.datos.pagos.slice(0, 40).map(p => '<tr><td>' + esc(fecha(p.fecha)) + '</td><td>' + esc(p.email) + '<br><small class="muted">' + esc([p.metodo, p.nota].filter(Boolean).join(' · ')) + '</small></td><td>' + p.meses + '</td><td>' + money(p.monto) + '</td><td>' + esc(fecha(p.vence)) + '</td></tr>').join('') + '</tbody></table></div>' : '<p class="muted">Sin pagos registrados.</p>'));
    }
    return { t: t, h: h };
  };
  AD.mpPanel = D0 => {
    if (D0.planes == null) return card('<h3>💳 Mercado Pago</h3><p class="small muted">Para cobrar en línea instala <b>schema-mercadopago.sql</b> y las funciones <b>mp-pago</b> y <b>mp-webhook</b> (manual de la Etapa 11).</p>');
    const EST = { creado: ['', 'Abrió el pago'], aplicado: ['ok', 'Aplicado'] };
    let h = '<h3>💳 Planes de pago en línea</h3><p class="small">Lo que ven los maestros en <b>Mi cuenta</b> si en config.js pusiste <code>mercadoPago: true</code>' + (MP.activo() ? ' (está <b>activado</b>)' : ' (ahora está <b>desactivado</b>)') + '. El precio que cobra Mercado Pago sale de aquí, no de la app.</p>';
    h += '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Plan</th><th>Meses</th><th>Precio MXN</th><th>Activo</th><th></th></tr></thead><tbody>' + D0.planes.map(p =>
      '<tr><td><input id="pl-n-' + esc(p.id) + '" value="' + esc(p.nombre) + '" style="min-width:8em"><br><small class="muted">' + esc(p.id) + '</small></td>' +
      '<td><input id="pl-m-' + esc(p.id) + '" type="number" min="1" max="24" value="' + esc(p.meses) + '" style="width:4.5em"></td>' +
      '<td><input id="pl-p-' + esc(p.id) + '" type="number" min="1" step="1" value="' + esc(p.precio) + '" style="width:6em"></td>' +
      '<td><input id="pl-a-' + esc(p.id) + '" type="checkbox"' + (p.activo ? ' checked' : '') + '></td>' +
      '<td>' + btn('Guardar', 'mp-plan', 'data-id="' + esc(p.id) + '"', 'small') + '</td></tr>').join('') + '</tbody></table></div>';
    const mp = D0.mp || [];
    h += '<h4>Intentos y pagos en línea</h4>' + (mp.length ? '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Fecha</th><th>Correo</th><th>Plan</th><th>Monto</th><th>Estado</th></tr></thead><tbody>' + mp.slice(0, 40).map(x => { const s = EST[x.estado] || ['', x.estado]; return '<tr><td>' + esc(String(x.creado || '').slice(0, 10)) + '</td><td>' + esc(x.email) + (x.payment_id ? '<br><small class="muted">pago ' + esc(x.payment_id) + '</small>' : '') + '</td><td>' + esc(x.plan_id) + '</td><td>' + money(x.monto) + '</td><td><span class="chip ' + s[0] + '">' + esc(s[1]) + '</span></td></tr>'; }).join('') + '</tbody></table></div>' : '<p class="muted small">Todavía no hay pagos en línea.</p>');
    return card(h);
  };
  A['mp-plan'] = async el => {
    const id = el.dataset.id, g = k => document.getElementById('pl-' + k + '-' + id);
    const nombre = (g('n').value || '').trim(), meses = Math.round(+g('m').value), precio = +g('p').value, activo = g('a').checked;
    if (!nombre || !(meses >= 1 && meses <= 24) || !(precio > 0)) { u.toast('Revisa nombre, meses (1 a 24) y precio', 'err'); return; }
    const r = await E.sync.client.from('profeplus_planes').update({ nombre: nombre, meses: meses, precio: precio, activo: activo }).eq('id', id);
    if (r.error) { u.toast('No se pudo guardar: ' + r.error.message, 'err', 7000); return; }
    u.toast('Plan guardado', 'ok'); MP.planes = null; AD.cargar();
  };
  const val = id => ((document.getElementById(id) || {}).value || '').trim();
  const pagar = async (email, meses, monto, metodo, nota, nombre, plantel, tipo) => {
    const r = await E.sync.client.rpc('profeplus_registrar_pago', { p_email: email, p_meses: meses, p_monto: monto, p_metodo: metodo, p_nota: nota, p_nombre: nombre, p_plantel: plantel, p_tipo: tipo });
    if (r.error) throw r.error; return r.data;
  };
  A['lic-pagar'] = async () => {
    const email = val('lic-email').toLowerCase(), meses = +val('lic-meses') || 1, monto = +val('lic-monto') || 0;
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { u.toast('Escribe un correo válido', 'err'); return; }
    if (!E.sync || !E.sync.client || !E.sync.user) { u.toast('Inicia sesión primero', 'err'); return; }
    try {
      const v = await pagar(email, meses, monto, val('lic-metodo'), val('lic-nota'), val('lic-nombre'), val('lic-plantel'), val('lic-tipo'));
      u.toast('Listo: ' + email + ' activa hasta el ' + fecha(v), 'ok', 6000); E.ui.licForm = null; AD.cargar();
    } catch (e) { u.toast('No se pudo registrar: ' + (E.sync.explica ? E.sync.explica(e) : e.message), 'err', 7000); }
  };
  A['lic-limpiar'] = () => { E.ui.licForm = null; E.render(); };
  A['lic-recargar'] = () => { AD.datos = null; AD.error = ''; AD.cargar(); };
  A['lic-prellenar'] = el => { const l = (AD.datos.lic || []).find(x => x.email === el.dataset.email) || {}; E.ui.licForm = { email: l.email, nombre: l.nombre, plantel: l.plantel, tipo: l.tipo, meses: 1 }; E.render(); window.scrollTo(0, 0); };
  A['lic-plantel'] = async el => {
    const p = el.dataset.p, ls = (AD.datos.lic || []).filter(l => l.plantel === p); if (!ls.length) return;
    const meses = +prompt('¿Cuántos meses pagó el plantel «' + p + '» (' + ls.length + ' cuentas)?', '1'); if (!meses) return;
    const monto = +prompt('Monto total pagado (MXN):', '0') || 0;
    try {
      for (let i = 0; i < ls.length; i++) await pagar(ls[i].email, meses, i === 0 ? monto : 0, 'transferencia', 'Plantel ' + p + ' · ' + ls.length + ' cuentas', '', p, 'plantel');
      u.toast('Plantel renovado: ' + ls.length + ' cuentas', 'ok', 5000); AD.cargar();
    } catch (e) { u.toast('No se pudo renovar: ' + (E.sync.explica ? E.sync.explica(e) : e.message), 'err', 7000); AD.cargar(); }
  };
  A['lic-csv'] = () => {
    const ls = (AD.datos && AD.datos.lic) || [], q = s => '"' + String(s == null ? '' : s).replace(/"/g, '""') + '"';
    u.download('profeplus-cuentas-' + hoy() + '.csv', '﻿' + ['correo,nombre,plantel,tipo,vence,estado'].concat(ls.map(l => [l.email, l.nombre, l.plantel, l.tipo, l.vence, AD.estadoDe(l)[1]].map(q).join(','))).join('\n'), 'text/csv');
  };
})();
