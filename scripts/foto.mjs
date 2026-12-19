// Le foto intere di ogni pagina costruita, a tre larghezze: computer, tablet e iPhone. Girano nella pipeline
// e si scaricano da Artifacts («foto»), per guardare una modifica prima di unirla. Da Whatool (#12).
import { chromium } from '@playwright/test';
import { readdir, mkdir } from 'node:fs/promises';
import { servi } from './servi.mjs';

const DIST = 'dist', OUT = 'foto';
const WINDOWS = [[1440, 900], [820, 1180], [390, 844]];
const pages = (await readdir(DIST, { recursive: true }))
  .filter((f) => f === '404.html' || (f.endsWith('/index.html')))
  .map((f) => '/' + f.replace(/index\.html$/, '')).sort();

await mkdir(OUT, { recursive: true });
const { base, server } = await servi(DIST);
const browser = await chromium.launch(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {});
for (const [width, height] of WINDOWS) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  for (const path of pages) {
    await page.goto(base + path, { waitUntil: 'load' });
    await page.evaluate(async () => {
      await document.fonts.ready;
      document.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; });
      await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
    });
    await page.waitForTimeout(1000);   // l'entrata del titolo (700 ms) è finita
    const name = path.replace(/^\/|\/$|\.html$/g, '').replaceAll('/', '-');
    await page.screenshot({ path: `${OUT}/${name}-${width}.png`, fullPage: true });
  }
  await context.close();
}
await browser.close();
server.close();
console.log(`${pages.length} pagine fotografate a ${WINDOWS.map(([w]) => w).join(', ')} px, in ${OUT}/`);
if (!pages.length) process.exit(1);
