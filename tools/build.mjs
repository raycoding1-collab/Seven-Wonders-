// Inline src/ into a single self-contained index.html.
// Order: core.js, every scenes/*.js (sorted), boot.js, wrapped in one block.
import {readFileSync, writeFileSync, readdirSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'src');
// usage: node tools/build.mjs [outFile] [--only key1,key2]
const argv = process.argv.slice(2);
const oi = argv.indexOf('--only');
const only = oi >= 0 ? argv.splice(oi, 2)[1].split(',') : null;
const outFile = argv[0] || join(root, 'index.html');
const scenes = readdirSync(join(src, 'scenes')).filter(f => f.endsWith('.js') && (!only || only.includes(f.slice(0, -3)))).sort();
const parts = [
  readFileSync(join(src, 'core.js'), 'utf8'),
  ...scenes.map(f => `// ===== scenes/${f} =====\n` + readFileSync(join(src, 'scenes', f), 'utf8')),
  readFileSync(join(src, 'boot.js'), 'utf8'),
];
const js = '{\n' + parts.join('\n') + '\n}';
const html = readFileSync(join(src, 'template.html'), 'utf8').replace('/*SCRIPT*/', () => js);
writeFileSync(outFile, html);
console.log(`${outFile}: ${(html.length / 1024).toFixed(1)} KB, scenes: ${scenes.join(', ')}`);
