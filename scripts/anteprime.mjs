// Le anteprime di condivisione (da Whatool, #12): per ogni pagina del sito costruito, la foto del suo primo schermo a 1440 x 756,
// salvata a 1200 x 630 nel percorso che la pagina dichiara in og:image (Base.astro). Così l'anteprima di un link su
// Messaggi, WhatsApp o un social mostra la pagina com'è oggi, e si rifà da sola a ogni pubblicazione.
// Gira nella pipeline, dopo npm run build (.github/workflows/pubblica.yml), con il Chromium di Playwright.
import { chromium } from '@playwright/test';
import { readFile, readdir, mkdir } from 'node:fs/promises';
import { join, dirname, relative } from 'node:path';
import { servi } from './servi.mjs';

const DIST = 'dist';
const { base, server } = await servi(DIST);

// le pagine: ogni index.html che dichiara un'anteprima (la radice, che rimanda a /en/, non ne ha)
const pages = [];
for (const file of await readdir(DIST, { recursive: true })) {
  if (!file.endsWith('index.html')) continue;
  const og = (await readFile(join(DIST, file), 'utf8')).match(/<meta property="og:image" content="([^"]+)"/);
  if (og) pages.push({ path: '/' + relative(DIST, dirname(join(DIST, file))).replace(/^\.$/, '') + '/', out: join(DIST, new URL(og[1]).pathname) });
}

const browser = await chromium.launch(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {});
const context = await browser.newContext({ viewport: { width: 1440, height: 756 }, deviceScaleFactor: 1200 / 1440, reducedMotion: 'reduce' });
const page = await context.newPage();
for (const { path, out } of pages) {
  await page.goto(base + path.replace(/^\/\//, '/'), { waitUntil: 'networkidle' });
  await page.addStyleTag({ content: '.wide,.get,.store,.hero .note{display:none!important}' });   // in un'immagine non si toccano
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1000);   // l'entrata del titolo (700 ms) è finita
  await mkdir(dirname(out), { recursive: true });
  await page.screenshot({ path: out, type: 'jpeg', quality: 82 });
  console.log(`${path} → ${relative(DIST, out)}`);
}
await browser.close();
server.close();
if (!pages.length) { console.error('Nessuna pagina con og:image in dist: npm run build prima?'); process.exit(1); }
