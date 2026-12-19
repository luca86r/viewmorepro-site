// Ogni pagina costruita, a più finestre. Adattato da Whatool (#12):
// niente sovrapposizioni, niente che scorra di lato, immagini caricate, titolo fermo dopo l'entrata;
// in più accessibilità con axe (WCAG 2.2 AA) e nessuna animazione che lampeggi.
import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readdirSync } from 'node:fs';
import { overlaps, fastLoops } from './misure';

const PAGES = (readdirSync('dist', { recursive: true }) as string[])
  .filter((f) => f === '404.html' || f.endsWith('/index.html')).map((f) => `/${f.replace(/index\.html$/, '')}`).sort();

const WINDOWS = [{ w: 1440, h: 900 }, { w: 1440, h: 780 }, { w: 1280, h: 700 }, { w: 1024, h: 700 }, { w: 820, h: 1180 }, { w: 390, h: 664 }, { w: 320, h: 568 }];
const AA = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

async function settle(page: Page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    document.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; });
    await Promise.all([...document.images].map((i) => i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; })));
  });
}
const sideways = () => document.documentElement.scrollWidth - innerWidth;
const broken = () => [...document.images].filter((i) => !i.naturalWidth).map((i) => i.currentSrc || i.src);

test('ci sono pagine da provare', () => expect(PAGES).toContain('/en/'));

for (const path of PAGES) test.describe(path, () => {
  for (const { w, h } of WINDOWS) test(`${w}x${h}: impaginazione`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(path);
    await settle(page);
    expect(await page.evaluate(overlaps), 'contenuti sovrapposti').toEqual([]);
    expect(await page.evaluate(sideways), 'la pagina scorre di lato').toBeLessThanOrEqual(0);
    expect(await page.evaluate(broken), 'immagini non caricate').toEqual([]);
  });

  for (const { w, h } of [{ w: 1440, h: 900 }, { w: 390, h: 844 }]) {
    test(`${w}x${h}: accessibilità`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(path);
      await settle(page);
      const { violations } = await new AxeBuilder({ page }).withTags(AA).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
    });

    test(`${w}x${h}: il titolo resta fermo, niente lampeggia`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await page.goto(path);
      const top = () => page.evaluate(() => {
        const h1 = document.querySelector('main h1')!, r = document.createRange();
        r.selectNodeContents(h1);
        return Math.round(r.getClientRects()[0].top * 2) / 2;
      });
      await page.waitForTimeout(1400);   // l'entrata è finita; dopo, la prima riga non si sposta più
      const during = await top();
      expect(await page.evaluate(fastLoops), 'animazioni che lampeggiano').toEqual([]);
      await page.waitForTimeout(1800);
      expect(await top(), 'la prima riga del titolo si è spostata').toBe(during);
    });
  }
});

// Ciò che risponde a chi visita.
test('il gesto si spegne, e due tocchi in fretta contano per uno', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en/');
  const gesture = page.locator('.gesture');
  await expect(gesture).toHaveAttribute('aria-pressed', 'true');
  await page.waitForTimeout(1300);
  await gesture.dblclick();
  await expect(gesture).toHaveAttribute('aria-pressed', 'false');
});
test('il gesto parte da solo, spento e poi acceso', async ({ page }) => {
  await page.goto('/en/');
  await expect(page.locator('.gesture')).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('.gesture')).toHaveAttribute('aria-pressed', 'true');
});
test('la radice porta alla lingua del browser', async ({ browser }) => {
  for (const [locale, path] of [['en-GB', '/en/'], ...(PAGES.includes('/pt-BR/') ? [['pt-PT', '/pt-BR/'], ['it-CH', '/it/'], ['zh-CN', '/zh-Hans/'], ['ar-EG', '/ar/'], ['ko-KR', '/en/']] : [])] as const) {
    const context = await browser.newContext({ locale });
    const page = await context.newPage();
    await page.goto('/');
    await page.waitForURL(`**${path}`);
    await context.close();
  }
});
test('il menu su iPhone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/en/');
  await page.locator('.menu summary').click();
  await page.locator('.menu').getByRole('link', { name: 'Morse' }).click();
  await expect(page).toHaveURL(/morse-code-flashlight/);
});
test('il campo del Morse', async ({ page }) => {
  await page.goto('/en/morse-code-flashlight/');
  await expect(page.locator('.sign b')).toHaveText([...'HELLO']);
  await page.locator('#message').fill('Café 73');
  await expect(page.locator('.sign b')).toHaveText([...'CAFE73']);
});

// Il controllo positivo: pagine sbagliate di proposito, che devono risultare rosse.
test.describe('le misure vedono l\'errore', () => {
  const html = (body: string, css = '') => `<!doctype html><html lang="en"><title>T</title><style>body{margin:0}${css}</style><body><main>${body}</main></body></html>`;
  test('sovrapposizione', async ({ page }) => {
    await page.setContent(html('<section><p style="height:20px;margin:0"><span style="display:block;height:60px">a</span></p><p>b</p></section>'));
    expect(await page.evaluate(overlaps)).not.toEqual([]);
  });
  test('scorrimento di lato', async ({ page }) => {
    await page.setContent(html('<div style="width:3000px">a</div>'));
    expect(await page.evaluate(sideways)).toBeGreaterThan(0);
  });
  test('immagine mancante', async ({ page }) => {
    await page.setContent(html('<img src="data:image/png;base64,AAAA" alt="">'));
    await settle(page);
    expect(await page.evaluate(broken)).toHaveLength(1);
  });
  test('contrasto insufficiente', async ({ page }) => {
    await page.setContent(html('<h1 style="color:#bbb;background:#fff">Light</h1>'));
    const { violations } = await new AxeBuilder({ page }).withTags(AA).analyze();
    expect(violations.map((v) => v.id)).toContain('color-contrast');
  });
  test('animazione che lampeggia', async ({ page }) => {
    await page.setContent(html('<p style="animation:f .1s infinite">a</p>', '@keyframes f{50%{opacity:0}}'));
    expect(await page.evaluate(fastLoops)).toHaveLength(1);
  });
});
