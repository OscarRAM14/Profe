// Profe+ v1.1.1: logo e ícono nuevos (tabla con P+ y estrella con palomita) en todos los tamaños y en la app.
import { chromium } from 'playwright';
import { mkdirSync, readFileSync, existsSync } from 'node:fs';
const PORT = process.env.PORT || 8765, SRC = process.env.SRC || process.cwd();
const OUT = (process.env.OUT_DIR || '/tmp/profeplus-pruebas') + '/t202'; mkdirSync(OUT, { recursive: true });
const ok = (n, c, x) => console.log((c ? 'OK   ' : 'FALLA') + ' ' + n + (x !== undefined ? ' → ' + x : ''));
const man = JSON.parse(readFileSync(SRC + '/manifest.json', 'utf8'));
ok('el manifiesto trae 192, 512 y el adaptable (maskable)', ['icon-192.png', 'icon-512.png', 'icon-maskable-512.png'].every(f => man.icons.some(i => i.src === f) && existsSync(SRC + '/' + f)));
ok('ya no está el ícono SVG anterior', !existsSync(SRC + '/icon.svg'));
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 800 } });
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto('http://localhost:' + PORT + '/#/inicio'); await p.waitForTimeout(1500);
const t = await p.evaluate(async () => {
  const dim = src => new Promise(r => { const i = new Image(); i.onload = () => r(i.naturalWidth + 'x' + i.naturalHeight); i.onerror = () => r('error'); i.src = src + '?t=' + Date.now(); });
  const px = src => new Promise(r => { const i = new Image(); i.onload = () => { const c = document.createElement('canvas'); c.width = i.naturalWidth; c.height = i.naturalHeight; const x = c.getContext('2d'); x.drawImage(i, 0, 0); const d = x.getImageData(Math.floor(c.width * 0.05), Math.floor(c.height * 0.55), 1, 1).data; r([d[0], d[1], d[2], d[3]]); }; i.src = src; });
  return { d512: await dim('icon-512.png'), d192: await dim('icon-192.png'), d180: await dim('icon-apple-180.png'), dm: await dim('icon-maskable-512.png'), d32: await dim('favicon-32.png'), dmarca: await dim('logo-marca.png'),
    marca: !!document.querySelector('.side .brand svg image[href="logo-marca.png"]'), fav: (document.querySelector('link[rel="icon"]') || {}).getAttribute('href'), tono: await px('icon-512.png') };
});
ok('tamaños correctos', t.d512 === '512x512' && t.d192 === '192x192' && t.d180 === '180x180' && t.dm === '512x512' && t.d32 === '32x32' && t.dmarca === '256x256', JSON.stringify(t));
ok('el ícono es el nuevo (fondo azul petróleo arriba)', t.tono[2] > t.tono[0] + 30 && t.tono[1] > 100, JSON.stringify(t.tono));
ok('la barra lateral y la pestaña usan el logo', t.marca && t.fav === 'favicon-32.png');
await p.screenshot({ path: OUT + '/01-barra.png', clip: { x: 0, y: 0, width: 260, height: 90 } });
ok('sin errores de JavaScript', errs.length === 0, errs.join(' | '));
await b.close();
