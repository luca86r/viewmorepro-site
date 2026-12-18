// Le foto di tutte le pagine a 1440, 820 e 390 px. Segnala ciò che esce dai bordi (anche a 320), i difetti di
// accessibilità, il gesto, il menu e il campo del Morse che non rispondono. Gira in GitHub Actions (design.yml), dalla radice.
import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, readdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const DIST = pathToFileURL(resolve('design/sito/dist') + '/').href, OUT = 'foto';
await mkdir(OUT, { recursive: true });
const names = (await readdir('design/sito/dist')).filter((f) => f.endsWith('.html') && f !== 'index.html').map((f) => f.slice(0, -5));
const browser = await chromium.launch();
const shoot = (page, name, fullPage = false) => page.screenshot({ path: `${OUT}/${name}.jpg`, type: 'jpeg', quality: 80, fullPage });
for (const [width, height] of [[1440, 900], [820, 1180], [390, 844], [320, 640]]) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  page.on('pageerror', (e) => console.log(`ERRORE ${e.message}`));
  for (const name of names) {
    await page.goto(`${DIST}${name}.html`);
    await page.evaluate(() => document.fonts.ready);
    const out = await page.evaluate((w) => [...document.querySelectorAll('h1,h2,h3,p,a,dt,dd,button,input,summary,.phone,.watch,.strip,.qr')]
      .filter((e) => { const r = e.getBoundingClientRect(); return e.checkVisibility() && r.width && (r.right > w + 1 || r.left < -1 || e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline' && /^(H|P|D)/.test(e.tagName)); })
      .map((e) => `${e.tagName} «${e.textContent.trim().slice(0, 40)}»`), width);
    const wide = await page.evaluate(() => document.documentElement.scrollWidth);
    if (wide > width) out.push(`pagina larga ${wide}`);
    if (out.length) console.log(`ESCE ${name} ${width}: ${out.slice(0, 6).join(' | ')}`);
    const { violations } = await new AxeBuilder({ page }).analyze();
    for (const v of violations) console.log(`AXE ${name} ${width} ${v.id}: ${v.nodes.length} · ${v.nodes.slice(0, 3).map((n) => n.target).join(' | ')}`);
    if (width === 320) continue;
    await shoot(page, `${name}-${width}`, true);
    await shoot(page, `${name}-${width}-prima`);
    if (name === 'home') {
      const gesture = page.locator('[data-gesture]');
      await gesture.click();
      if (await gesture.getAttribute('aria-pressed') !== 'false') console.log('ESCE home: il gesto non si spegne');
      await shoot(page, `home-${width}-spenta`);
      if (width < 1000) {
        await page.evaluate(() => scrollTo(0, 0));
        await page.locator('.menu summary').click();
        if (!await page.locator('.menu nav a').first().isVisible()) console.log('ESCE home: il menu non si apre');
        await shoot(page, `home-${width}-menu`);
      }
    }
    if (name.startsWith('morse')) {
      await page.locator('#message').fill('Café 73');
      const signs = await page.locator('.sign').allTextContents();
      if (signs.join('') !== 'CAFE73') console.log(`ESCE morse: ${signs.join('')}`);
    }
  }
  await context.close();
}
for (const [width, height] of [[1440, 1000], [390, 844]]) {   // la pagina dell'anteprima
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto(`${DIST}index.html`); await page.waitForTimeout(3500);
  await shoot(page, `anteprima-${width}`);
  if (width > 700) await page.locator('#s-pad').check();
  await page.waitForTimeout(1000);
  await shoot(page, `anteprima-${width}-2`, true);
}
await browser.close();
