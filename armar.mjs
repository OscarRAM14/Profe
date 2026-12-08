// Profe+ · arma profeplus.min.js desde los archivos fuente, en el orden de bundle-orden.json.
// Una sola vez: npm i esbuild   ·   Cada vez que cambies un .js: node armar.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { transformSync } from 'esbuild';
const D = dirname(fileURLToPath(import.meta.url));
const ORDEN = JSON.parse(readFileSync(join(D, 'bundle-orden.json'), 'utf8'));
const src = ORDEN.map(f => '/* ' + f + ' */\n' + readFileSync(join(D, f), 'utf8') + '\n;').join('\n');
const r = transformSync(src, { minify: true, charset: 'utf8', target: 'es2019', legalComments: 'none' });
writeFileSync(join(D, 'profeplus.min.js'), '/* Profe+ · app comprimida (generada por armar.mjs desde los archivos fuente) */\n' + r.code);
console.log('profeplus.min.js', (r.code.length / 1024 | 0) + ' KB,', ORDEN.length, 'archivos');
