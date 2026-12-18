// Le foto dei tre impianti a 1440, 820 e 390 px, più la prima schermata con la luce spenta. Segnala anche ciò che esce
// dai bordi e i testi poco contrastati. Gira in GitHub Actions (impianti.yml), dalla radice del progetto.
import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const DIST = pathToFileURL(resolve('design/impianti/dist') + '/').href, OUT = 'foto';
await mkdir(OUT, { recursive: true });
const browser = await chromium.launch();
for (const [width, height] of [[1440, 900], [820, 1180], [390, 844], [320, 640]]) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  for (const id of ['a', 'b', 'c']) for (const name of ['index', 'automatic']) {
    await page.goto(`${DIST}${id}/${name}.html`);
    await page.evaluate(() => document.fonts.ready);
    const out = await page.evaluate((w) => [...document.querySelectorAll('h1,h2,h3,p,a,dt,dd,button,.phone,.watch,td,th')]
      .filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.right > w + 1 || r.left < -1 || e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline' && /^(H|P|D)/.test(e.tagName)); })
      .map((e) => `${e.tagName} «${e.textContent.trim().slice(0, 40)}»`), width);
    if (out.length) console.log(`ESCE ${id}/${name} ${width}: ${out.slice(0, 6).join(' | ')}`);
    if (width === 320) continue;
    await page.screenshot({ path: `${OUT}/${id}-${name}-${width}.jpg`, type: 'jpeg', quality: 80, fullPage: true });
    if (width !== 820) await page.screenshot({ path: `${OUT}/${id}-${name}-${width}-prima.jpg`, type: 'jpeg', quality: 85 });
    if (name === 'index' && width !== 820) {
      await page.locator('[data-gesture]').click();
      if (await page.locator('[data-gesture]').getAttribute('aria-pressed') !== 'false') console.log(`ESCE ${id}: il gesto non si spegne`);
      await page.screenshot({ path: `${OUT}/${id}-spenta-${width}.jpg`, type: 'jpeg', quality: 85 });
    }
    if (width === 1440) {
      const { violations } = await new AxeBuilder({ page }).analyze();
      for (const v of violations) console.log(`AXE ${id}/${name} ${v.id}: ${v.nodes.length} · ${v.nodes.slice(0, 3).map((n) => n.target).join(' | ')}`);
    }
  }
  await context.close();
}
for (const [width, height] of [[1440, 1000], [390, 844]]) {   // la pagina di confronto: computer, iPhone, e un cambio di impianto
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto(`${DIST}index.html`); await page.waitForTimeout(3500);
  await page.screenshot({ path: `${OUT}/confronto-${width}.png` });
  await page.locator('#i-b').check(); if (width > 700) await page.locator('#s-phone').check();
  await page.waitForTimeout(3500);
  await page.screenshot({ path: `${OUT}/confronto-b-${width}.png`, fullPage: true });
}
await browser.close();
