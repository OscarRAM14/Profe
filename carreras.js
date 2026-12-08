/* Profe+ · Carrera del grupo activo (v1.7.0).
   Algunas secciones tenían textos y ejemplos solo de Mecatrónica. Ahora cambian según el grupo activo:
   - 'mec': grupo de un módulo de Mecatrónica (lo de siempre).
   - 'rh': grupo de un módulo de Técnico en Administración de Recursos Humanos.
   - 'gen': grupo de asignatura (o sin grupo y sin paquete de carrera).
   Lo que cambia: test de vida y carrera (áreas, puestos y roles), Conócete (confianza en la carrera y para qué sirve el
   razonamiento), frase del día, «Para mí como profe» (sección de que se enamoren de la carrera) y Dinámicas
   (retos rápidos de la carrera, bingo humano, «¿Qué concepto soy?» y tabú). Los datos de RH y generales vienen de
   carreras-data.js; los de Mecatrónica son los originales y se guardan aquí la primera vez para poder regresar a ellos. */
(function () {
  'use strict';
  const E = window.E, D = E.data;
  const CR = E.car = { k: null };
  const datos = k => (window.CARRERAS_DATA || {})[k] || null;

  // carrera de un grupo
  E.carK = g => {
    if (g && g.modulo) return E.carreraMod ? E.carreraMod(g.modulo) : 'mec';
    if (g && g.tipo === 'modulo') return g.paquete === 'rh' ? 'rh' : 'mec';
    if (g) return 'gen';
    const on = k => !!(E.paq && E.paq.on && E.paq.on(k));
    return on('mec') ? 'mec' : on('rh') ? 'rh' : 'gen';
  };

  let BASE = null;
  const guardaBase = () => {
    if (BASE) return;
    const sec = E.profe && E.profe.SEC ? E.profe.SEC.find(s => s.id === 'mecatronica') : null;
    const L = E.DINAMICAS || [], din = id => L.find(x => x.id === id);
    const copia = d => d ? JSON.parse(JSON.stringify(d)) : null;
    BASE = {
      frases: E.frase && E.frase.LISTA ? E.frase.LISTA.slice() : null,
      profe: sec ? { t: sec.t, ico: sec.ico, items: sec.items.slice() } : null,
      BINGO: E.dinamicas && E.dinamicas.BINGO ? E.dinamicas.BINGO.slice() : null,
      COMP: E.dinamicas && E.dinamicas.PAL ? E.dinamicas.PAL.COMP.slice() : null,
      TABU: E.dinamicas && E.dinamicas.PAL ? E.dinamicas.PAL.TABU.slice() : null,
      quiensoy: copia(din('quiensoy')), tabu: copia(din('tabu')), bingo: copia(din('bingo')),
      reto: E.dinamicas && E.dinamicas.OBJ ? (E.dinamicas.OBJ.find(o => o[0] === 'reto') || [])[1] : null
    };
  };
  const pon = (arr, nuevos) => { if (arr && nuevos) arr.splice(0, arr.length, ...nuevos); };
  const mezcla = (dst, src, campos) => { if (!dst || !src) return; campos.forEach(c => { if (src[c] != null) dst[c] = JSON.parse(JSON.stringify(src[c])); }); };
  const CAMPOS = ['t', 'mat', 'para', 'alumnos', 'pasos', 'instr', 'cierre', 'cuidar'];
  let retosHechos = false;

  CR.aplica = k => {
    if (k !== 'mec' && !datos(k)) k = 'mec';
    guardaBase();
    const C = datos(k), d = C || {}, DN = E.dinamicas, L = E.DINAMICAS || [];
    if (window.VIDA && window.VIDA.usar) window.VIDA.usar(k);
    if (window.CONO && window.CONO.usar) window.CONO.usar(k);
    // frase del día
    if (E.frase && BASE.frases) pon(E.frase.LISTA, k !== 'mec' && d.frases && d.frases.length >= 10 ? d.frases : BASE.frases);
    // Para mí como profe
    const sec = E.profe && E.profe.SEC ? E.profe.SEC.find(s => s.id === 'mecatronica') : null;
    if (sec && BASE.profe) { const v = k !== 'mec' && d.profe && d.profe.items ? d.profe : BASE.profe; sec.t = v.t; sec.ico = v.ico || BASE.profe.ico; sec.items = v.items.slice(); }
    // Dinámicas
    if (DN) {
      const dd = k !== 'mec' ? (d.din || {}) : {};
      if (DN.BINGO && BASE.BINGO) pon(DN.BINGO, dd.BINGO && dd.BINGO.length >= 24 ? dd.BINGO : BASE.BINGO);
      if (DN.PAL && BASE.COMP) { pon(DN.PAL.COMP, dd.COMP && dd.COMP.length ? dd.COMP : BASE.COMP); pon(DN.PAL.TABU, dd.TABU && dd.TABU.length ? dd.TABU : BASE.TABU); }
      [['quiensoy', dd.quiensoy], ['tabu', dd.tabu], ['bingo', dd.bingo]].forEach(([id, v]) => {
        const x = L.find(z => z.id === id), b = BASE[id]; if (!x || !b) return;
        mezcla(x, b, CAMPOS); if (v) mezcla(x, v, CAMPOS);
      });
      const ob = DN.OBJ && DN.OBJ.find(o => o[0] === 'reto'); if (ob && BASE.reto) ob[1] = '🛠️ ' + (k !== 'mec' && dd.reto ? dd.reto : BASE.reto.replace(/^🛠️\s*/, ''));
      // los retos de RH y generales se agregan una sola vez, cada uno con su carrera
      if (!retosHechos && DN.mk) {
        retosHechos = true;
        ['rh', 'gen'].forEach(c => { const r = ((datos(c) || {}).din || {}).retos || []; r.forEach(a => { try { const x = DN.mk(a); x.car = c; if (!L.some(z => z.id === x.id)) L.push(x); } catch (e) { } }); });
      }
    }
    CR.k = k; return k;
  };
  // se llama antes de pintar cada pantalla; solo trabaja si cambió la carrera
  CR.sync = () => { let k = 'mec'; try { k = E.carK(D.grupoActual()); } catch (e) { } if (k !== CR.k) CR.aplica(k); };
})();
