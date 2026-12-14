/* Profe+ · 4° semestre (Modelo 2025): problemas con datos que cambian en cada versión del examen.
   Cada generador recibe rnd() (aleatorio con semilla) y regresa { q, op: [correcta, distractor…], r } con la correcta primero.
   Matemáticas: Pensamiento matemático IV (trigonometría y geometría analítica). Química: CNEyT IV (El poder de la química). */
window.E = window.E || {};
(function (E) {
  'use strict';
  const pick = (rnd, a) => a[Math.floor(rnd() * a.length) % a.length];
  const ent = (rnd, a, b) => a + Math.floor(rnd() * (b - a + 1));
  const f = (n, d) => Number(n).toLocaleString('es-MX', { maximumFractionDigits: d == null ? 2 : d, minimumFractionDigits: 0, useGrouping: false });
  const R = x => x * Math.PI / 180;
  // la correcta primero, sin repetidas; completa con respaldo si faltan
  const ops = (ok, cands, resp) => { const out = [ok]; cands.concat(resp || []).forEach(c => { if (out.length < 4 && out.indexOf(c) < 0) out.push(c); }); let k = 1; while (out.length < 4) { const x = ok + ' (' + (k++) + ')'; if (out.indexOf(x) < 0) out.push(x); } return out; };
  const mcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a || 1; };
  const frac = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = mcd(n, d); n /= g; d /= g; return d === 1 ? String(n) : n + '/' + d; };
  const TRI = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [20, 21, 29]];
  const sg = n => n < 0 ? '− ' + Math.abs(n) : '+ ' + n;
  const coord = (x, y) => '(' + x + ', ' + y + ')';

  const G = E.C4GEN = {
    /* ---------- Pensamiento matemático IV ---------- */
    'pm-hip': rnd => {
      const t = pick(rnd, TRI), k = ent(rnd, 1, 3), a = t[0] * k, b = t[1] * k, c = t[2] * k;
      if (rnd() < 0.5) return { q: 'Un triángulo rectángulo tiene catetos de ' + a + ' cm y ' + b + ' cm. ¿Cuánto mide la hipotenusa?', op: ops(c + ' cm', [(a + b) + ' cm', (c + k) + ' cm', f(Math.sqrt(a * b)) + ' cm', (b + k) + ' cm']), r: 'c = √(' + a + '² + ' + b + '²) = √' + (a * a + b * b) + ' = ' + c + ' cm.' };
      return { q: 'La hipotenusa de un triángulo rectángulo mide ' + c + ' m y un cateto mide ' + a + ' m. ¿Cuánto mide el otro cateto?', op: ops(b + ' m', [(c - a) + ' m', f(Math.sqrt(c * c + a * a)) + ' m', (b + k) + ' m', (b - k) + ' m']), r: 'b = √(' + c + '² − ' + a + '²) = √' + (c * c - a * a) + ' = ' + b + ' m.' };
    },
    'pm-razon': rnd => {
      const t = pick(rnd, TRI), a = t[0], b = t[1], c = t[2], cual = pick(rnd, ['sen', 'cos', 'tan']);
      const val = { sen: frac(a, c), cos: frac(b, c), tan: frac(a, b) }, otros = [frac(b, c), frac(a, c), frac(b, a), frac(c, a), frac(a, b), frac(c, b)];
      return { q: 'En un triángulo rectángulo, el cateto opuesto al ángulo A mide ' + a + ', el cateto adyacente mide ' + b + ' y la hipotenusa mide ' + c + '. ¿Cuánto vale ' + cual + ' A?', op: ops(val[cual], otros.filter(x => x !== val[cual])), r: { sen: 'sen A = opuesto / hipotenusa = ' + a + '/' + c, cos: 'cos A = adyacente / hipotenusa = ' + b + '/' + c, tan: 'tan A = opuesto / adyacente = ' + a + '/' + b }[cual] + ([frac(a, c), frac(b, c), frac(a, b)].indexOf(val[cual]) >= 0 && val[cual].indexOf('/') >= 0 && { sen: a + '/' + c, cos: b + '/' + c, tan: a + '/' + b }[cual] === val[cual] ? '.' : ' = ' + val[cual] + '.') };
    },
    'pm-elev': rnd => {
      const d = pick(rnd, [10, 12, 15, 20, 25, 30, 40]), th = pick(rnd, [25, 30, 35, 40, 50, 55, 60]), h = d * Math.tan(R(th));
      return { q: 'Desde un punto a ' + d + ' m de la base de un edificio, el ángulo de elevación a la azotea es de ' + th + '°. ¿Qué altura tiene el edificio? (redondea a décimas)', op: ops(f(h, 1) + ' m', [f(d * Math.sin(R(th)), 1) + ' m', f(d * Math.cos(R(th)), 1) + ' m', f(d / Math.tan(R(th)), 1) + ' m']), r: 'tan ' + th + '° = h / ' + d + ' → h = ' + d + ' · tan ' + th + '° = ' + f(h, 1) + ' m.' };
    },
    'pm-rad': rnd => {
      const g = pick(rnd, [30, 45, 60, 90, 120, 135, 150, 210, 225, 240, 270, 300, 315, 330]);
      const txt = x => { const fr = frac(x, 180); return (fr === '1' ? '' : fr.indexOf('/') < 0 ? fr : fr.split('/')[0] === '1' ? '' : fr.split('/')[0]) + 'π' + (fr.indexOf('/') >= 0 ? '/' + fr.split('/')[1] : '') + ' rad'; };
      return { q: '¿Cuántos radianes son ' + g + '°?', op: ops(txt(g), [txt(g * 2), txt(g / 2 === Math.round(g / 2) ? g / 2 : g + 180), txt(180 - g > 0 ? 180 - g : g - 90), txt(g + 90)]), r: g + '° · (π / 180°) = ' + txt(g) + '.' };
    },
    'pm-senos': rnd => {
      const a = ent(rnd, 6, 15), A = pick(rnd, [30, 35, 40, 45, 50]), B = pick(rnd, [55, 60, 65, 70, 75]), b = a * Math.sin(R(B)) / Math.sin(R(A));
      return { q: 'En un triángulo, el lado a = ' + a + ' cm es opuesto al ángulo A = ' + A + '° y el ángulo B = ' + B + '°. Con la ley de senos, ¿cuánto mide el lado b? (redondea a centésimas)', op: ops(f(b) + ' cm', [f(a * Math.sin(R(A)) / Math.sin(R(B))) + ' cm', f(a * Math.sin(R(B))) + ' cm', f(a * B / A) + ' cm']), r: 'b = a · sen B / sen A = ' + a + ' · sen ' + B + '° / sen ' + A + '° = ' + f(b) + ' cm.' };
    },
    'pm-cosenos': rnd => {
      const a = ent(rnd, 4, 12), b = ent(rnd, 4, 12), C = pick(rnd, [30, 45, 60, 90, 120]), c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(R(C)));
      return { q: 'Dos lados de un triángulo miden a = ' + a + ' m y b = ' + b + ' m, y el ángulo entre ellos es C = ' + C + '°. Con la ley de cosenos, ¿cuánto mide el lado c? (redondea a centésimas)', op: ops(f(c) + ' m', [f(Math.sqrt(a * a + b * b + 2 * a * b * Math.cos(R(C)))) + ' m', f(Math.sqrt(a * a + b * b)) + ' m', f(a + b - 1) + ' m', f(c + 1) + ' m']), r: 'c² = ' + a + '² + ' + b + '² − 2·' + a + '·' + b + '·cos ' + C + '° = ' + f(c * c) + ' → c = ' + f(c) + ' m.' };
    },
    'pm-periodo': rnd => {
      const A = ent(rnd, 2, 6), B = pick(rnd, [2, 3, 4, 6]), fn = pick(rnd, ['sen', 'cos']);
      if (rnd() < 0.5) return { q: 'Para la función y = ' + A + ' ' + fn + '(' + B + 'x), con x en grados, ¿cuál es su periodo?', op: ops(f(360 / B) + '°', [(360 * B) + '°', f(180 / B) + '°', (360 / A === Math.round(360 / A) ? 360 / A : 360 + A) + '°', '360°']), r: 'Periodo = 360° / B = 360° / ' + B + ' = ' + f(360 / B) + '°.' };
      return { q: 'Para la función y = ' + A + ' ' + fn + '(' + B + 'x), ¿cuál es su amplitud (la altura máxima desde el eje)?', op: ops(String(A), [String(B), String(2 * A), String(A * B), String(A + B)]), r: 'La amplitud es |A| = ' + A + ': la gráfica sube hasta ' + A + ' y baja hasta −' + A + '.' };
    },
    'pm-dist': rnd => {
      const t = pick(rnd, [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]]), x1 = ent(rnd, -5, 5), y1 = ent(rnd, -5, 5), s1 = rnd() < 0.5 ? 1 : -1, s2 = rnd() < 0.5 ? 1 : -1, sw = rnd() < 0.5;
      const dx = s1 * (sw ? t[1] : t[0]), dy = s2 * (sw ? t[0] : t[1]), x2 = x1 + dx, y2 = y1 + dy;
      return { q: '¿Cuál es la distancia entre los puntos A' + coord(x1, y1) + ' y B' + coord(x2, y2) + '?', op: ops(String(t[2]), [String(t[0] + t[1]), String(Math.abs(dx - dy) || t[2] + 2), String(t[2] * t[2]), String(t[2] + 1)]), r: 'd = √((' + x2 + ' − ' + x1 + ')² + (' + y2 + ' − ' + y1 + ')²) = √(' + dx * dx + ' + ' + dy * dy + ') = ' + t[2] + '.' };
    },
    'pm-medio': rnd => {
      const x1 = ent(rnd, -8, 8), y1 = ent(rnd, -8, 8), x2 = x1 + 2 * ent(rnd, -5, 5), y2 = y1 + 2 * ent(rnd, -5, 5) + 2, mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      return { q: '¿Cuál es el punto medio del segmento con extremos P' + coord(x1, y1) + ' y Q' + coord(x2, y2) + '?', op: ops(coord(mx, my), [coord(x2 - x1, y2 - y1), coord(x1 + x2, y1 + y2), coord(my, mx), coord((x2 - x1) / 2, (y2 - y1) / 2)]), r: 'M = ((' + x1 + ' + ' + x2 + ')/2, (' + y1 + ' + ' + y2 + ')/2) = ' + coord(mx, my) + '.' };
    },
    'pm-pend': rnd => {
      let x1, y1, x2, y2; do { x1 = ent(rnd, -6, 6); y1 = ent(rnd, -6, 6); x2 = ent(rnd, -6, 6); y2 = ent(rnd, -6, 6); } while (x1 === x2 || y1 === y2);
      const m = frac(y2 - y1, x2 - x1);
      return { q: '¿Cuál es la pendiente de la recta que pasa por A' + coord(x1, y1) + ' y B' + coord(x2, y2) + '?', op: ops(m, [frac(x2 - x1, y2 - y1), frac(-(y2 - y1), x2 - x1), frac(y2 + y1, x2 + x1 || 1), '0']), r: 'm = (y₂ − y₁)/(x₂ − x₁) = (' + y2 + ' − ' + y1 + ')/(' + x2 + ' − ' + x1 + ') = ' + m + '.' };
    },
    'pm-recta': rnd => {
      let m; do { m = ent(rnd, -4, 4); } while (!m);
      const x1 = ent(rnd, -4, 4), y1 = ent(rnd, -5, 5), b = y1 - m * x1;
      const eq = (mm, bb) => 'y = ' + (mm === 1 ? '' : mm === -1 ? '−' : mm < 0 ? '−' + Math.abs(mm) : mm) + 'x' + (bb ? ' ' + sg(bb) : '');
      return { q: 'Escribe la ecuación de la recta que pasa por ' + coord(x1, y1) + ' con pendiente m = ' + m + ' en la forma y = mx + b.', op: ops(eq(m, b), [eq(m, y1 + m * x1), eq(-m, b || 1), eq(m, -b || 2), eq(b || 3, m)]), r: 'y − ' + y1 + ' = ' + m + '(x − ' + x1 + ') → ' + eq(m, b) + '.' };
    },
    'pm-circ': rnd => {
      const h = ent(rnd, -5, 5), k = ent(rnd, -5, 5), r = ent(rnd, 2, 9), D = -2 * h, Ee = -2 * k, F = h * h + k * k - r * r;
      const gen = 'x² + y²' + (D ? ' ' + sg(D) + 'x' : '') + (Ee ? ' ' + sg(Ee) + 'y' : '') + (F ? ' ' + sg(F) : '') + ' = 0';
      return { q: 'La circunferencia ' + gen + ', ¿qué centro y radio tiene?', op: ops('C' + coord(h, k) + ', r = ' + r, ['C' + coord(-h, -k) + ', r = ' + r, 'C' + coord(h, k) + ', r = ' + r * r, 'C' + coord(D, Ee) + ', r = ' + r, 'C' + coord(k, h) + ', r = ' + (r + 1)]), r: 'h = −D/2 = ' + h + ', k = −E/2 = ' + k + ', r = √(h² + k² − F) = √' + (r * r) + ' = ' + r + '.' };
    },

    /* ---------- CNEyT IV · El poder de la química (masas atómicas redondeadas: H 1, C 12, N 14, O 16, Na 23, S 32, Cl 35.5, Ca 40) ---------- */
    'q-mm': rnd => {
      const L = [['H₂O', 18, '2(1) + 16'], ['CO₂', 44, '12 + 2(16)'], ['NaCl', 58.5, '23 + 35.5'], ['CH₄', 16, '12 + 4(1)'], ['NH₃', 17, '14 + 3(1)'], ['C₆H₁₂O₆', 180, '6(12) + 12(1) + 6(16)'], ['H₂SO₄', 98, '2(1) + 32 + 4(16)'], ['CaCO₃', 100, '40 + 12 + 3(16)'], ['NaOH', 40, '23 + 16 + 1'], ['O₂', 32, '2(16)'], ['HCl', 36.5, '1 + 35.5'], ['C₂H₅OH', 46, '2(12) + 6(1) + 16']];
      const c = pick(rnd, L);
      return { q: '¿Cuál es la masa molar de ' + c[0] + '? (H = 1, C = 12, N = 14, O = 16, Na = 23, S = 32, Cl = 35.5, Ca = 40 g/mol)', op: ops(f(c[1], 1) + ' g/mol', [f(c[1] + 16, 1) + ' g/mol', f(c[1] - 2, 1) + ' g/mol', f(c[1] * 2, 1) + ' g/mol', f(c[1] + 1, 1) + ' g/mol']), r: 'MM = ' + c[2] + ' = ' + f(c[1], 1) + ' g/mol.' };
    },
    'q-mol': rnd => {
      const c = pick(rnd, [['agua (H₂O)', 18], ['dióxido de carbono (CO₂)', 44], ['cloruro de sodio (NaCl)', 58.5], ['metano (CH₄)', 16], ['hidróxido de sodio (NaOH)', 40], ['carbonato de calcio (CaCO₃)', 100]]);
      const n = pick(rnd, [0.5, 1.5, 2, 2.5, 3, 4, 5]), m = n * c[1];
      return { q: '¿Cuántos moles hay en ' + f(m, 1) + ' g de ' + c[0] + '? (masa molar = ' + f(c[1], 1) + ' g/mol)', op: ops(f(n) + ' mol', [f(m * c[1]) + ' mol', f(c[1] / m, 3) + ' mol', f(n * 2) + ' mol', f(n + 1) + ' mol']), r: 'n = masa / masa molar = ' + f(m, 1) + ' / ' + f(c[1], 1) + ' = ' + f(n) + ' mol.' };
    },
    'q-ph': rnd => {
      const n = ent(rnd, 1, 13), tipo = x => x < 7 ? 'ácida' : x === 7 ? 'neutra' : 'básica';
      return { q: 'Una disolución tiene [H⁺] = 1 × 10⁻' + n + ' mol/L. ¿Cuál es su pH y qué tipo de disolución es?', op: ops('pH = ' + n + ', ' + tipo(n), ['pH = ' + (14 - n) + ', ' + tipo(14 - n === n ? n + 1 : 14 - n), 'pH = ' + n + ', ' + (n < 7 ? 'básica' : 'ácida'), 'pH = −' + n + ', ' + tipo(n)]), r: 'pH = −log[H⁺] = −log(10⁻' + n + ') = ' + n + '; ' + (n < 7 ? 'menor que 7: ácida.' : n === 7 ? 'igual a 7: neutra.' : 'mayor que 7: básica.') };
    },
    'q-bal': rnd => {
      // [reactivos], [productos] con su coeficiente ya balanceado
      const L = [[[[2, 'H₂'], [1, 'O₂']], [[2, 'H₂O']]], [[[1, 'CH₄'], [2, 'O₂']], [[1, 'CO₂'], [2, 'H₂O']]], [[[1, 'N₂'], [3, 'H₂']], [[2, 'NH₃']]], [[[2, 'Na'], [1, 'Cl₂']], [[2, 'NaCl']]],
        [[[1, 'C₃H₈'], [5, 'O₂']], [[3, 'CO₂'], [4, 'H₂O']]], [[[4, 'Fe'], [3, 'O₂']], [[2, 'Fe₂O₃']]], [[[2, 'KClO₃']], [[2, 'KCl'], [3, 'O₂']]], [[[2, 'Al'], [6, 'HCl']], [[2, 'AlCl₃'], [3, 'H₂']]],
        [[[1, 'C₆H₁₂O₆'], [6, 'O₂']], [[6, 'CO₂'], [6, 'H₂O']]], [[[1, 'Zn'], [2, 'HCl']], [[1, 'ZnCl₂'], [1, 'H₂']]], [[[2, 'H₂O₂']], [[2, 'H₂O'], [1, 'O₂']]]];
      const e = pick(rnd, L), todos = e[0].concat(e[1]), cand = todos.filter(x => x[0] > 1), oc = pick(rnd, cand.length ? cand : todos);
      const lado = arr => arr.map(x => (x === oc ? '__ ' : x[0] > 1 ? x[0] + ' ' : '') + x[1]).join(' + ');
      return { q: 'Balancea por tanteo: ' + lado(e[0]) + ' → ' + lado(e[1]) + '. ¿Qué coeficiente va en el espacio de ' + oc[1] + '?', op: ops(String(oc[0]), ['1', '2', '3', '4', '5', '6'].filter(x => x !== String(oc[0]))), r: 'Balanceada: ' + e[0].map(x => (x[0] > 1 ? x[0] + ' ' : '') + x[1]).join(' + ') + ' → ' + e[1].map(x => (x[0] > 1 ? x[0] + ' ' : '') + x[1]).join(' + ') + '. Cada elemento queda con los mismos átomos de los dos lados.' };
    },
    'q-masa': rnd => {
      const a = ent(rnd, 10, 60), b = ent(rnd, 5, 40), c = ent(rnd, 3, a + b - 3), d = a + b - c;
      return { q: 'En un recipiente cerrado reaccionan ' + a + ' g de A con ' + b + ' g de B y se forman ' + c + ' g de C y una sustancia D. ¿Cuántos gramos de D se forman?', op: ops(d + ' g', [(a + b + c) + ' g', Math.abs(a - b) + ' g', (a + b) + ' g', (c + 1) + ' g']), r: 'Ley de conservación de la masa: ' + a + ' + ' + b + ' = ' + c + ' + D → D = ' + d + ' g.' };
    }
  };
  E.C4GEN.lista = Object.keys(G);
})(window.E);
