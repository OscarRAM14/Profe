/* Profe+ · 2° semestre (Modelo 2025): problemas con datos que cambian en cada versión del examen.
   Mismo contrato que c4-gen.js: cada generador recibe rnd() (aleatorio con semilla) y regresa { q, op: [correcta, distractor…], r }
   con la correcta primero. Se agregan a E.C4GEN sin borrar los de 4°: este archivo debe cargarse DESPUÉS de c4-gen.js.
   Matemáticas: Pensamiento matemático II (introducción al álgebra). Ciencias: CNEyT II (El poder de la energía, g = 9.8 m/s²). */
window.E = window.E || {};
(function (E) {
  'use strict';
  const pick = (rnd, a) => a[Math.floor(rnd() * a.length) % a.length];
  const ent = (rnd, a, b) => a + Math.floor(rnd() * (b - a + 1));
  const entNZ = (rnd, a, b) => { let x; do { x = ent(rnd, a, b); } while (!x); return x; };
  const f = (n, d) => Number(n).toLocaleString('es-MX', { maximumFractionDigits: d == null ? 2 : d, minimumFractionDigits: 0, useGrouping: false });
  const g = 9.8;
  // número con signo menos tipográfico
  const nm = n => n < 0 ? '−' + f(-n) : f(n);
  const sg = n => n < 0 ? '− ' + f(-n) : '+ ' + f(n);
  // la correcta primero, sin repetidas; si faltan, usa respaldos y al final variantes numeradas
  const ops = (ok, cands, resp) => { const out = [ok]; cands.concat(resp || []).forEach(c => { if (out.length < 4 && c != null && out.indexOf(c) < 0) out.push(c); }); let k = 1; while (out.length < 4) { const x = ok + ' (' + (k++) + ')'; if (out.indexOf(x) < 0) out.push(x); } return out; };
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const sup = n => n === 1 ? '' : String(n).split('').map(d => SUP[+d]).join('');
  // monomio: coeficiente y exponentes { x: 2, y: 1 }
  const lit = ex => Object.keys(ex).filter(v => ex[v]).map(v => v + sup(ex[v])).join('');
  const mono = (c, ex) => { const l = lit(ex || {}); if (!c) return '0'; if (!l) return nm(c); return (c === 1 ? '' : c === -1 ? '−' : nm(c)) + l; };
  // polinomio en x a partir de coeficientes [a, b, c] = ax² + bx + c (o [a, b] = ax + b)
  const poly = (cs, v) => { v = v || 'x'; const n = cs.length - 1; let s = ''; cs.forEach((c, i) => { if (!c) return; const e = n - i, l = e === 0 ? '' : v + sup(e), a = Math.abs(c), t = (l && a === 1 ? '' : f(a)) + l; s += s ? (c < 0 ? ' − ' : ' + ') + t : (c < 0 ? '−' : '') + t; }); return s || '0'; };
  const bin = (v, a) => '(' + v + ' ' + sg(a) + ')';
  const pesos = n => '$' + (Number.isInteger(n) ? f(n) : Number(n).toFixed(2));
  const par = n => n < 0 ? '(' + nm(n) + ')' : nm(n);

  const NUEVOS = {
    /* ---------- Pensamiento matemático II ---------- */
    'pm2-eval': rnd => {
      const tipo = pick(rnd, ['tri', 'costo', 'dos']);
      if (tipo === 'tri') {
        const a = ent(rnd, 1, 4), b = entNZ(rnd, -6, 6), c = ent(rnd, -9, 9), v = entNZ(rnd, -4, 4), ok = a * v * v + b * v + c;
        const e = poly([a, b, c]);
        return { q: 'Evalúa ' + e + ' para x = ' + nm(v) + '.', op: ops(nm(ok), [nm(-a * v * v + b * v + c), nm(a * v * v - b * v + c), nm(2 * a * v + b * v + c), nm(a * a * v * v + b * v + c)], [nm(ok + 2), nm(ok - 2), nm(ok + 10)]), r: (a === 1 ? '' : a) + '(' + nm(v) + ')² ' + sg(b) + '(' + nm(v) + ')' + (c ? ' ' + sg(c) : '') + ' = ' + nm(a * v * v) + ' ' + sg(b * v) + (c ? ' ' + sg(c) : '') + ' = ' + nm(ok) + '. Primero la potencia, luego los productos y al final la suma.' };
      }
      if (tipo === 'costo') {
        const s = pick(rnd, [['Un taller cobra', 'de revisión', 'por hora de trabajo', 'horas'], ['Una mueblería renta sillas para fiestas: cobra', 'de flete', 'por cada mesa con sillas', 'mesas'], ['Un servicio de internet cobra', 'de instalación', 'por cada mes', 'meses'], ['Un taller de costura cobra', 'por el diseño', 'por cada playera estampada', 'playeras']]);
        const F = pick(rnd, [100, 150, 200, 250, 300]), p = 5 * ent(rnd, 10, 30), h = ent(rnd, 2, 9), ok = F + p * h;
        return { q: s[0] + ' $' + F + ' ' + s[1] + ' y $' + p + ' ' + s[2] + ': C = ' + F + ' + ' + p + 'n. ¿Cuánto se paga por ' + h + ' ' + s[3] + '?', op: ops(pesos(ok), [pesos((F + p) * h), pesos(F * h + p), pesos(p * h), pesos(F + p + h)], [pesos(ok + p), pesos(ok - p)]), r: 'C = ' + F + ' + ' + p + '(' + h + ') = ' + F + ' + ' + (p * h) + ' = ' + pesos(ok) + '.' };
      }
      const m = ent(rnd, 2, 5), n = ent(rnd, 2, 5), x = entNZ(rnd, -5, 5), y = entNZ(rnd, -5, 5), ok = m * x - n * y + x * y;
      return { q: 'Evalúa ' + m + 'x − ' + n + 'y + xy para x = ' + nm(x) + ' y y = ' + nm(y) + '.', op: ops(nm(ok), [nm(m * x + n * y + x * y), nm(m * x - n * y - x * y), nm(m * x - n * y + x + y), nm(m + x - n + y + x * y)], [nm(ok + 1), nm(ok - 1), nm(ok + 5)]), r: m + '(' + nm(x) + ') − ' + n + '(' + nm(y) + ') + (' + nm(x) + ')(' + nm(y) + ') = ' + nm(m * x) + ' ' + sg(-n * y) + ' ' + sg(x * y) + ' = ' + nm(ok) + '.' };
    },
    'pm2-mono': rnd => {
      const tipo = pick(rnd, ['resta', 'mult', 'div']);
      if (tipo === 'resta') {
        let a1, a2; do { a1 = ent(rnd, 2, 9); a2 = entNZ(rnd, -5, 5); } while (a1 === a2);
        const b1 = entNZ(rnd, -8, 8), b2 = entNZ(rnd, -8, 8), c1 = entNZ(rnd, -9, 9), c2 = entNZ(rnd, -9, 9);
        const P = poly([a1, b1, c1]), Q = poly([a2, b2, c2]), ok = poly([a1 - a2, b1 - b2, c1 - c2]);
        return { q: 'Reduce: (' + P + ') − (' + Q + ')', op: ops(ok, [poly([a1 - a2, b1 + b2, c1 + c2]), poly([a1 + a2, b1 + b2, c1 + c2]), poly([a1 - a2, b1 - b2, c1 + c2]), poly([a1 - a2, b1 + b2, c1 - c2])], [poly([a1 - a2 + 1, b1 - b2, c1 - c2]), poly([a1 - a2, b1 - b2 + 1, c1 - c2])]), r: 'Cambio el signo de todo el sustraendo: ' + P + ' ' + poly([-a2, -b2, -c2]).replace(/^−/, '− ').replace(/^(?!− )/, '+ ') + ' = ' + ok + '.' };
      }
      const c1 = entNZ(rnd, -6, 6), c2 = entNZ(rnd, -6, 6), p = ent(rnd, 1, 4), q = ent(rnd, 1, 3), r = ent(rnd, 1, 4), s = ent(rnd, 0, 3);
      if (tipo === 'mult') {
        const A = mono(c1, { x: p, y: q }), B = mono(c2, { x: r, y: s }), ok = mono(c1 * c2, { x: p + r, y: q + s });
        return { q: 'Multiplica: (' + A + ')(' + B + ')', op: ops(ok, [mono(c1 * c2, { x: p * r, y: q * (s || 1) }), mono(c1 + c2 || 1, { x: p + r, y: q + s }), mono(-c1 * c2, { x: p + r, y: q + s }), mono(c1 * c2, { x: p + r + 1, y: q + s })], [mono(c1 * c2, { x: p + r, y: q + s + 1 })]), r: 'Coeficientes: (' + nm(c1) + ')(' + nm(c2) + ') = ' + nm(c1 * c2) + '; exponentes que se suman: x' + sup(p) + '·x' + sup(r) + ' = x' + sup(p + r) + (s ? ', y' + sup(q) + '·y' + sup(s) + ' = y' + sup(q + s) : '') + '. Resultado: ' + ok + '.' };
      }
      const N = mono(c1 * c2, { x: p + r, y: q + s }), D = mono(c2, { x: r, y: s }), ok = mono(c1, { x: p, y: q });
      return { q: 'Divide: (' + N + ') ÷ (' + D + ')', op: ops(ok, [mono(c1, { x: p + 2 * r, y: q + 2 * s }), mono(c1 * c2 * c2, { x: p, y: q }), mono(-c1, { x: p, y: q }), mono(c1, { x: p + r, y: q })], [mono(c1, { x: p, y: q + 1 }), mono(c1 + 1, { x: p, y: q })]), r: 'Coeficientes: ' + nm(c1 * c2) + ' ÷ ' + par(c2) + ' = ' + nm(c1) + '; exponentes que se restan: x' + sup(p + r) + ' ÷ x' + sup(r) + ' = x' + sup(p) + (s ? ', y' + sup(q + s) + ' ÷ y' + sup(s) + ' = y' + sup(q) : '') + '. Resultado: ' + ok + '.' };
    },
    'pm2-notable': rnd => {
      const tipo = pick(rnd, ['cuad', 'conj', 'comun', 'fact', 'fc']);
      if (tipo === 'cuad') {
        const a = entNZ(rnd, -9, 9), ok = poly([1, 2 * a, a * a]);
        return { q: 'Desarrolla el binomio al cuadrado ' + bin('x', a) + '²', op: ops(ok, [poly([1, 0, a * a]), poly([1, a, a * a]), poly([1, 2 * a, -a * a]), poly([1, -2 * a, a * a])], [poly([1, 2 * a, 2 * a])]), r: '(a + b)² = a² + 2ab + b²: x² ' + sg(2 * a) + 'x + ' + (a * a) + '. El término de en medio es el doble producto: 2(x)(' + nm(a) + ') = ' + nm(2 * a) + 'x.' };
      }
      if (tipo === 'conj') {
        const k = ent(rnd, 1, 5), a = ent(rnd, 1, 9), kx = (k === 1 ? '' : k) + 'x', ok = poly([k * k, 0, -a * a]);
        return { q: 'Desarrolla el producto de binomios conjugados (' + kx + ' + ' + a + ')(' + kx + ' − ' + a + ')', op: ops(ok, [poly([k * k, 0, a * a]), poly([k * k, -2 * a * k, -a * a]), poly([k, 0, -a * a]), poly([k * k, 0, -2 * a])], [poly([k * k, 2 * a * k, -a * a])]), r: '(a + b)(a − b) = a² − b²: (' + kx + ')² − ' + a + '² = ' + ok + '. Los términos de en medio se cancelan.' };
      }
      let a, b; do { a = entNZ(rnd, -9, 9); b = entNZ(rnd, -9, 9); } while (a + b === 0);
      if (tipo === 'comun') {
        const ok = poly([1, a + b, a * b]);
        return { q: 'Desarrolla ' + bin('x', a) + bin('x', b), op: ops(ok, [poly([1, a * b, a + b]), poly([1, a + b, -a * b]), poly([1, -(a + b), a * b]), poly([1, 0, a * b])], [poly([1, a + b + 1, a * b]), poly([1, a + b, a * b + 1])]), r: '(x + a)(x + b) = x² + (a + b)x + ab: x² + (' + nm(a) + ' ' + sg(b) + ')x + (' + nm(a) + ')(' + nm(b) + ') = ' + ok + '.' };
      }
      if (tipo === 'fact') {
        const P = poly([1, a + b, a * b]), ok = bin('x', a) + bin('x', b);
        return { q: 'Factoriza ' + P, op: ops(ok, [bin('x', -a) + bin('x', -b), bin('x', a) + bin('x', -b), bin('x', a + b) + bin('x', a * b === 1 ? 2 : 1), bin('x', a * b) + bin('x', 1)].filter(z => z !== bin('x', b) + bin('x', a)), [bin('x', -a) + bin('x', b), bin('x', a + 1) + bin('x', b - 1)]), r: 'Busco dos números que multiplicados den ' + nm(a * b) + ' y sumados den ' + nm(a + b) + ': ' + nm(a) + ' y ' + nm(b) + '. ' + P + ' = ' + ok + '. Compruebo multiplicando.' };
      }
      const k = ent(rnd, 2, 7); let m, n; do { m = ent(rnd, 1, 6); n = entNZ(rnd, -9, 9); } while (gcd(m, Math.abs(n)) !== 1);
      const P = poly([k * m, k * n, 0]), ok = k + 'x' + bin(mono(m, { x: 1 }), n);
      return { q: 'Factoriza por factor común (completamente): ' + P, op: ops(ok, [k + 'x' + bin(mono(m, { x: 1 }), -n), k + 'x²' + bin(String(m), n), k + bin(mono(m, { x: 2 }), n), k + 'x' + bin(mono(m, { x: 1 }), k * n)], [k + 'x' + bin(mono(m + 1, { x: 1 }), n)]), r: 'Factor común: ' + k + ' (MCD de ' + (k * m) + ' y ' + Math.abs(k * n) + ') y x (menor exponente). ' + P + ' = ' + ok + '. Compruebo: ' + k + 'x · ' + mono(m, { x: 1 }) + ' = ' + mono(k * m, { x: 2 }) + ' y ' + k + 'x · ' + nm(n) + ' = ' + mono(k * n, { x: 1 }) + '.' };
    },
    'pm2-ecu': rnd => {
      const tipo = pick(rnd, ['simple', 'paren', 'desc', 'ahorro']);
      if (tipo === 'simple') {
        const x = entNZ(rnd, -9, 12), a = ent(rnd, 2, 9), b = entNZ(rnd, -15, 15), c = a * x + b;
        return { q: 'Resuelve: ' + poly([a, b]) + ' = ' + nm(c), op: ops('x = ' + nm(x), ['x = ' + nm(+((c + b) / a).toFixed(2)), 'x = ' + nm(+(c / a - b).toFixed(2)), 'x = ' + nm(c - b - a), 'x = ' + nm(c - b)], ['x = ' + nm(x + 1), 'x = ' + nm(-x)]), r: poly([a, b]) + ' = ' + nm(c) + ' → ' + a + 'x = ' + nm(c) + ' ' + sg(-b) + ' = ' + nm(c - b) + ' → x = ' + nm(c - b) + ' / ' + a + ' = ' + nm(x) + '. Comprobación: ' + a + '(' + nm(x) + ') ' + sg(b) + ' = ' + nm(c) + '.' };
      }
      if (tipo === 'paren') {
        const x = entNZ(rnd, -8, 10), a = ent(rnd, 3, 7), c = ent(rnd, 1, a - 1), b = entNZ(rnd, -6, 6), d = a * (x + b) - c * x;
        const L = a + bin('x', b), R = poly([c, d]), alt = v => 'x = ' + nm(+v.toFixed(2));
        return { q: 'Resuelve: ' + L + ' = ' + R, op: ops('x = ' + nm(x), [alt((d - b) / (a - c)), alt((d + a * b) / (a - c)), alt((d - a * b) / (a + c)), alt((d - a * b) / a)], ['x = ' + nm(x + 1), 'x = ' + nm(x - 1)]), r: 'Distribuyo: ' + poly([a, a * b]) + ' = ' + R + ' → ' + (a - c === 1 ? '' : a - c) + 'x = ' + nm(d) + ' ' + sg(-a * b) + ' = ' + nm(d - a * b) + ' → x = ' + nm(x) + '.' };
      }
      if (tipo === 'desc') {
        const cosa = pick(rnd, ['unos tenis', 'una mochila', 'unos audífonos', 'una chamarra', 'un balón de voleibol', 'una calculadora científica']);
        const d = pick(rnd, [10, 15, 20, 25, 30, 40]), P = 20 * ent(rnd, 15, 100), X = P * (100 - d) / 100;
        return { q: 'Pagaste ' + pesos(X) + ' por ' + cosa + ' con ' + d + ' % de descuento. ¿Cuál era el precio original?', op: ops(pesos(P), [pesos(X * (100 + d) / 100), pesos(X + d), pesos(X * d / 100), pesos(X / (d / 100))], [pesos(P + 20), pesos(P - 20)]), r: 'Pagaste el ' + (100 - d) + ' % del precio: ' + f((100 - d) / 100) + 'P = ' + f(X, 2) + ' → P = ' + f(X, 2) + ' / ' + f((100 - d) / 100) + ' = ' + pesos(P) + '.' };
      }
      const s = pick(rnd, [100, 120, 150, 180, 200, 250]), n = ent(rnd, 4, 20), i = pick(rnd, [0, 200, 300, 500, 600]), M = i + s * n;
      const meta = pick(rnd, ['un celular', 'una bicicleta', 'el viaje de generación', 'una consola', 'unas herramientas para el taller']);
      return { q: 'Quieres juntar ' + pesos(M) + ' para ' + meta + '. ' + (i ? 'Ya tienes ' + pesos(i) + ' y ahorras ' : 'Empiezas desde cero y ahorras ') + pesos(s) + ' por semana. ¿En cuántas semanas lo logras? (' + (i ? i + ' + ' : '') + s + 's = ' + M + ')', op: ops(n + ' semanas', [f(M / s, 1) + ' semanas', f((M + i) / s, 1) + ' semanas', (n + 1) + ' semanas', (n - 1) + ' semanas'], [(n + 2) + ' semanas']), r: (i ? i + ' + ' + s + 's = ' + M + ' → ' : '') + s + 's = ' + (M - i) + ' → s = ' + (M - i) + ' / ' + s + ' = ' + n + ' semanas.' };
    },

    /* ---------- CNEyT II · El poder de la energía ---------- */
    'cn2-ec': rnd => {
      const c = pick(rnd, [['un balón de futbol', 0.45, [8, 12, 15, 20, 25]], ['una bicicleta con su ciclista', 80, [3, 4, 5, 6, 8]], ['una motocicleta con su conductor', 200, [10, 15, 20, 25]], ['un auto compacto', 1100, [10, 15, 20, 25, 30]], ['una persona que corre', 60, [3, 4, 5, 6]], ['un carrito de supermercado', 25, [2, 3, 4]]]);
      const m = c[1], v = pick(rnd, c[2]), Ec = 0.5 * m * v * v;
      if (rnd() < 0.6) return { q: '¿Cuál es la energía cinética de ' + c[0] + ' (' + f(m) + ' kg) que se mueve a ' + v + ' m/s?', op: ops(f(Ec, 1) + ' J', [f(m * v * v, 1) + ' J', f(0.5 * m * v, 1) + ' J', f(m * v, 1) + ' J', f(0.5 * m * v * v * v, 1) + ' J'], [f(Ec * 2, 1) + ' J', f(Ec * 4, 1) + ' J', f(Ec + m, 1) + ' J', f(Ec / 2, 1) + ' J']), r: 'Ec = ½ m v² = ½ · ' + f(m) + ' · ' + v + '² = ' + f(Ec, 1) + ' J.' };
      return { q: c[0][0].toUpperCase() + c[0].slice(1) + ' (' + f(m) + ' kg) tiene una energía cinética de ' + f(Ec, 1) + ' J. ¿A qué velocidad se mueve?', op: ops(f(v, 1) + ' m/s', [f(v * v, 1) + ' m/s', f(Ec / m, 1) + ' m/s', f(Math.sqrt(Ec / m), 1) + ' m/s', f(2 * Ec / m, 1) + ' m/s'], [f(v + 1, 1) + ' m/s', f(v + 2, 1) + ' m/s', f(v * 2 + 1, 1) + ' m/s', f(v / 2, 1) + ' m/s']), r: 'v = √(2Ec / m) = √(2 · ' + f(Ec, 1) + ' / ' + f(m) + ') = √' + f(v * v) + ' = ' + f(v, 1) + ' m/s.' };
    },
    'cn2-ep': rnd => {
      const tipo = pick(rnd, ['ep', 'caida', 'cons']);
      if (tipo === 'ep') {
        const c = pick(rnd, [['una caja', [5, 8, 10, 12, 20]], ['un tinaco lleno con', [300, 450, 600, 1100]], ['una maceta de', [2, 3, 4, 6]], ['un costal de cemento de', [25, 50]]]);
        const m = pick(rnd, c[1]), h = pick(rnd, [1.5, 2, 2.5, 3, 4, 6, 8, 10]), Ep = m * g * h;
        return { q: '¿Qué energía potencial gravitacional tiene ' + c[0] + ' ' + m + ' kg a ' + f(h) + ' m de altura? (g = 9.8 m/s²)', op: ops(f(Ep, 1) + ' J', [f(m * h, 1) + ' J', f(m * g, 1) + ' J', f(Ep / 2, 1) + ' J', f(m * h / g, 1) + ' J'], [f(Ep * 2, 1) + ' J']), r: 'Ep = m g h = ' + m + ' · 9.8 · ' + f(h) + ' = ' + f(Ep, 1) + ' J.' };
      }
      if (tipo === 'caida') {
        const h = pick(rnd, [1.25, 2, 3.2, 5, 7.2, 10, 12.8, 20]), v = Math.sqrt(2 * g * h), obj = pick(rnd, ['una manzana', 'una pelota', 'una llave', 'un balón']);
        return { q: 'Se deja caer ' + obj + ' desde ' + f(h) + ' m de altura. Sin contar el aire, ¿con qué velocidad llega al suelo? (g = 9.8 m/s², redondea a décimas)', op: ops(f(v, 1) + ' m/s', [f(2 * g * h, 1) + ' m/s', f(Math.sqrt(g * h), 1) + ' m/s', f(g * h, 1) + ' m/s', f(g * h / 2, 1) + ' m/s'], [f(v + 1, 1) + ' m/s']), r: 'Conservación: m g h = ½ m v² → v = √(2 g h) = √(2 · 9.8 · ' + f(h) + ') = √' + f(2 * g * h, 2) + ' ≈ ' + f(v, 1) + ' m/s. No depende de la masa.' };
      }
      const m = pick(rnd, [0.5, 1, 2, 4, 5]), h = pick(rnd, [10, 12, 15, 20]), h2 = pick(rnd, [2, 3, 4, 5, 6]), Ec = m * g * (h - h2);
      return { q: 'Una pelota de ' + f(m) + ' kg se suelta desde ' + h + ' m. Sin fricción, ¿qué energía cinética tiene cuando va a ' + h2 + ' m del suelo? (g = 9.8 m/s²)', op: ops(f(Ec, 1) + ' J', [f(m * g * h, 1) + ' J', f(m * g * h2, 1) + ' J', f(m * g * (h + h2), 1) + ' J', f(m * (h - h2), 1) + ' J'], [f(Ec / 2, 1) + ' J']), r: 'Lo que pierde de Ep lo gana en Ec: Ec = m g (h₁ − h₂) = ' + f(m) + ' · 9.8 · (' + h + ' − ' + h2 + ') = ' + f(Ec, 1) + ' J.' };
    },
    'cn2-pot': rnd => {
      const tipo = pick(rnd, ['trabajo', 'potencia', 'cal', 'calor']);
      if (tipo === 'trabajo') {
        const F = 10 * ent(rnd, 2, 50), d = ent(rnd, 2, 30), W = F * d, que = pick(rnd, ['un carrito con material', 'una caja por el pasillo', 'una carretilla', 'un mueble']);
        return { q: 'Empujas ' + que + ' con una fuerza de ' + F + ' N a lo largo de ' + d + ' m en la misma dirección. ¿Cuánto trabajo haces?', op: ops(W + ' J', [f(F / d, 2) + ' J', (F + d) + ' J', f(W * g, 1) + ' J', f(W / 2, 1) + ' J'], [(W + 10) + ' J']), r: 'W = F · d = ' + F + ' · ' + d + ' = ' + W + ' J.' };
      }
      if (tipo === 'potencia') {
        const m = pick(rnd, [45, 50, 55, 60, 65, 70, 75, 80]), h = pick(rnd, [3, 4, 6, 9, 12]), t = pick(rnd, [5, 6, 8, 10, 12, 15, 20]), W = m * g * h, P = W / t;
        return { q: 'Una persona de ' + m + ' kg sube ' + h + ' m de escaleras en ' + t + ' s. ¿Cuál es su potencia media? (g = 9.8 m/s², redondea a décimas)', op: ops(f(P, 1) + ' W', [f(m * h / t, 1) + ' W', f(W, 1) + ' W', f(W * t, 1) + ' W', f(m * g / t, 1) + ' W'], [f(P * 2, 1) + ' W']), r: 'W = m g h = ' + m + ' · 9.8 · ' + h + ' = ' + f(W, 1) + ' J; P = W / t = ' + f(W, 1) + ' / ' + t + ' = ' + f(P, 1) + ' W.' };
      }
      if (tipo === 'cal') {
        const c = pick(rnd, [['una torta', 520], ['un plato de enchiladas', 640], ['un vaso de leche', 150], ['una porción de fresas con crema', 320], ['un tamal', 280], ['una barra de granola', 190]]), J = c[1] * 4184;
        return { q: c[0][0].toUpperCase() + c[0].slice(1) + ' aporta ' + c[1] + ' kcal. ¿Cuántos joules son? (1 kcal = 4184 J)', op: ops(J + ' J', [f(c[1] * 4.184, 1) + ' J', (c[1] * 1000) + ' J', f(c[1] / 4.184, 1) + ' J', f(J / 1000, 1) + ' J'], [(J + 4184) + ' J']), r: c[1] + ' kcal · 4184 J/kcal = ' + J + ' J (≈ ' + f(J / 1e6, 2) + ' millones de joules).' };
      }
      const m = pick(rnd, [0.25, 0.5, 1, 1.5, 2, 3]), T1 = pick(rnd, [15, 18, 20, 22, 25]), T2 = pick(rnd, [40, 50, 60, 70, 80, 90]), dT = T2 - T1, Q = m * 4186 * dT;
      return { q: '¿Cuánto calor se necesita para calentar ' + f(m) + ' kg de agua de ' + T1 + ' °C a ' + T2 + ' °C? (c = 4186 J/(kg·°C))', op: ops(f(Q, 1) + ' J', [f(m * 4186 * T2, 1) + ' J', f(m * dT, 1) + ' J', f(4186 * dT, 1) + ' J', f(m * 4186 * (T1 + T2), 1) + ' J'], [f(Q / 2, 1) + ' J']), r: 'Q = m c ΔT = ' + f(m) + ' · 4186 · (' + T2 + ' − ' + T1 + ') = ' + f(Q, 1) + ' J.' };
    },
    'cn2-kwh': rnd => {
      const tipo = pick(rnd, ['costo', 'kwh', 'efic']);
      if (tipo === 'efic') {
        const c = pick(rnd, [['un motor eléctrico', 'trabajo mecánico'], ['un foco', 'luz'], ['un motor de gasolina', 'movimiento'], ['un panel solar', 'electricidad'], ['una parrilla eléctrica', 'calor para la olla']]);
        const eta = pick(rnd, [15, 20, 25, 30, 40, 60, 75, 80, 85, 90]), Ein = pick(rnd, [200, 400, 500, 800, 1000, 1200, 2000, 2500]), Eout = Ein * eta / 100;
        return { q: c[0][0].toUpperCase() + c[0].slice(1) + ' recibe ' + Ein + ' J y entrega ' + f(Eout, 1) + ' J de ' + c[1] + '. ¿Cuál es su eficiencia?', op: ops(eta + ' %', [(100 - eta) + ' %', f(Ein / Eout * 100, 1) + ' %', f(Eout / Ein, 2) + ' %', f(Ein - Eout, 1) + ' %'], [(eta + 5) + ' %']), r: 'η = útil / entrada × 100 = ' + f(Eout, 1) + ' / ' + Ein + ' × 100 = ' + eta + ' %. El ' + (100 - eta) + ' % restante se dispersa, sobre todo como calor.' };
      }
      const a = pick(rnd, [['un foco led', 9, [4, 5, 6, 8]], ['un ventilador', 70, [6, 8, 10]], ['una consola de videojuegos', 150, [2, 3, 4]], ['una computadora de escritorio', 250, [3, 4, 6]], ['un refrigerador', 200, [10, 12]], ['una televisión', 100, [3, 4, 5, 6]], ['una plancha', 1200, [1, 2]], ['un horno de microondas', 1100, [1, 2]]]);
      const W = a[1], h = pick(rnd, a[2]), dias = 30, kwh = W / 1000 * h * dias;
      if (tipo === 'kwh') return { q: 'Si usas ' + a[0] + ' de ' + W + ' W durante ' + h + ' h diarias, ¿cuánta energía consume en ' + dias + ' días?', op: ops(f(kwh, 2) + ' kWh', [f(W * h * dias, 2) + ' kWh', f(W / 1000 * h, 2) + ' kWh', f(W * h / 1000 * 7, 2) + ' kWh', f(W / 1000 * dias, 2) + ' kWh'], [f(kwh * 2, 2) + ' kWh']), r: 'E = P · t = ' + f(W / 1000, 3) + ' kW · (' + h + ' h × ' + dias + ' días) = ' + f(W / 1000, 3) + ' · ' + (h * dias) + ' = ' + f(kwh, 2) + ' kWh.' };
      const t = pick(rnd, [0.95, 1.1, 1.25, 1.5, 2, 3]), costo = kwh * t;
      return { q: 'Usas ' + a[0] + ' de ' + W + ' W durante ' + h + ' h diarias por ' + dias + ' días. Si el kWh cuesta ' + pesos(t) + ', ¿cuánto cuesta esa energía?', op: ops(pesos(+costo.toFixed(2)), [pesos(+(W * h * dias * t).toFixed(2)), pesos(+kwh.toFixed(2)), pesos(+(costo / dias).toFixed(2)), pesos(+(W / 1000 * h * t).toFixed(2))], [pesos(+(costo * 2).toFixed(2)), pesos(+(costo + 10).toFixed(2))]), r: 'E = ' + f(W / 1000, 3) + ' kW · ' + (h * dias) + ' h = ' + f(kwh, 2) + ' kWh; costo = ' + f(kwh, 2) + ' · ' + f(t, 2) + ' = ' + pesos(+costo.toFixed(2)) + ' (sin IVA ni cargos fijos).' };
    }
  };
  function gcd(a, b) { while (b) { [a, b] = [b, a % b]; } return a; }

  const G = E.C4GEN = E.C4GEN || {};
  Object.keys(NUEVOS).forEach(k => { G[k] = NUEVOS[k]; });
  G.lista = Object.keys(G).filter(k => typeof G[k] === 'function');
})(window.E);
