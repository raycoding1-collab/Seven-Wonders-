// Render scenes to PNG for checking.
//   node tools/shot.mjs <outDir> [sceneKey|all] [px=1000] [t=6]
//   node tools/shot.mjs <outDir> page [width=1280]   (full-page screenshot)
// Set HTML=/path/to/file.html to check a build other than ./index.html.
// Prints console errors from the page.
import {createRequire} from 'node:module';
const {chromium} = createRequire(import.meta.url)('playwright');
import {writeFileSync, mkdirSync} from 'node:fs';
import {join, dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [out = 'shots', which = 'all', a = '', b = ''] = process.argv.slice(2);
mkdirSync(out, {recursive: true});
const browser = await chromium.launch();
const errors = [];
if (which === 'page') {
  const width = +a || 1280;
  const page = await browser.newPage({viewport: {width, height: 900}, deviceScaleFactor: 1});
  page.on('console', m => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', e => errors.push(String(e)));
  await page.goto('file://' + (process.env.HTML ? resolve(process.env.HTML) : join(root, 'index.html')));
  await page.waitForTimeout(4000);
  await page.screenshot({path: join(out, `page-${width}.png`), fullPage: true});
  console.log('wrote', join(out, `page-${width}.png`));
} else {
  const px = +a || 1000, t = b === '' ? 6 : +b;
  const page = await browser.newPage({viewport: {width: 800, height: 800}, deviceScaleFactor: 1});
  page.on('console', m => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', e => errors.push(String(e)));
  await page.goto('file://' + (process.env.HTML ? resolve(process.env.HTML) : join(root, 'index.html')));
  await page.waitForFunction(() => window.__wonders);
  const keys = which === 'all' ? await page.evaluate(() => window.__wonders.keys) : which.split(',');
  for (const k of keys) {
    const t0 = Date.now();
    const url = await page.evaluate(([k, px, t]) => window.__wonders.render(k, px, t), [k, px, t]);
    if (!url) { console.log(k, ': no scene (missing or threw)'); continue; }
    const f = join(out, `${k}-t${t}.png`);
    writeFileSync(f, Buffer.from(url.split(',')[1], 'base64'));
    console.log('wrote', resolve(f), `${Date.now() - t0}ms`);
  }
}
if (errors.length) console.log('PAGE ERRORS:\n' + [...new Set(errors)].filter(e => !/fonts\.g/.test(e)).join('\n'));
await browser.close();
