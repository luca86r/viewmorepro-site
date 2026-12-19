// I controlli del sito costruito: si lancia dopo `npm run build`. Adattato da quello di Whatool (#12).
// - link interni, ancore, testi alternativi, id ripetuti;
// - ogni link all'App Store porta i suoi token, nella lingua della pagina; ogni codice QR si legge e porta dove dice il nome;
// - lingua, direzione, titolo, descrizione, indirizzo canonico e hreflang di ogni pagina;
// - con LIVE acceso: la pagina sulla privacy c'è, e nessun testo è ancora segnato «Non si pubblica»;
// - nessuna frase che la scheda dei fatti vieta (docs/fatti.md).
// Ogni controllo ha la sua prova in tests/controlla.test.mjs.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import jsQR from 'jsqr';
import { LOCALES, LIVE, PROVIDER, APP_ID, RTL, storeUrl } from '../src/lib/site.mjs';

// Frasi false in inglese, ovunque; e quelle che nelle pagine promozionali promettono più di ciò che si scarica (#10).
const FALSE_CLAIMS = [/\b(the |our )?brightest (flashlight|torch|light|app)\b/i, /\bbutton[^.]{0,40} always works\b/i, /\ball features (are )?(free|included)\b/i];
const PROMO_CLAIMS = [/\bno ads\b/i, /\bad[- ]free\b/i, /\bwithout ads\b/i];
const SERVICE = /^(support|privacy)\//;

const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
const unescape = (s) => s.replace(/&(amp|#38);/g, '&').replace(/&(#39|apos);/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ');

export function check(dist, { locales = LOCALES, rtl = RTL } = {}) {
  const errors = [], pages = [];
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) walk(p); else if (name.endsWith('.html')) pages.push(p);
    }
  };
  walk(dist);

  const html = new Map(pages.map((p) => [p, readFileSync(p, 'utf8')]));
  const ids = new Map(pages.map((p) => [p, [...html.get(p).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])]));
  const target = (path) => {
    const clean = decodeURI(path.split('?')[0]);
    const file = join(dist, clean, clean.endsWith('/') ? 'index.html' : '');
    return existsSync(file) && statSync(file).isFile() ? file : null;
  };

  for (const p of pages) {
    const text = html.get(p), where = '/' + relative(dist, p), own = ids.get(p);
    if (/http-equiv="refresh"/.test(text)) continue;   // la radice, che rimanda a /en/
    const [, locale, rest] = where.match(/^\/([a-z]{2}(?:-[A-Za-z]+)?)\/(.*?)(?:index\.html)$/) ?? [];
    const say = (m) => errors.push(`${where}: ${m}`);

    const dup = own.filter((id, i) => own.indexOf(id) !== i);
    if (dup.length) say(`id ripetuti: ${[...new Set(dup)].join(', ')}`);

    for (const [, name, raw] of text.matchAll(/\s(href|src|poster)="([^"]*)"/g)) {
      const url = unescape(raw);
      if (/^(mailto:|tel:|data:)/.test(url)) continue;
      if (/^https?:\/\//.test(url)) {
        if (!url.includes('apps.apple.com')) continue;
        const ct = new URL(url).searchParams.get('ct') ?? '';
        if (url !== storeUrl(ct) || ct.length > 30 || !/^[a-z0-9-]+$/i.test(ct) || !ct.startsWith(`${locale ?? 'en'}-`)) say(`link all'App Store senza i suoi token: ${url}`);
        continue;
      }
      const [path, hash] = url.split('#');
      if (!path) { if (hash && hash !== 'top' && !own.includes(hash)) say(`ancora assente: #${hash}`); continue; }
      if (!path.startsWith('/')) { say(`${name} relativo, si usano percorsi dalla radice: ${url}`); continue; }
      const file = target(path);
      if (!file) { say(`${name} verso un file che non c'è: ${url}`); continue; }
      if (hash && hash !== 'top' && file.endsWith('.html') && !ids.get(file)?.includes(hash)) say(`ancora assente in ${path}: #${hash}`);
    }

    for (const [img] of text.matchAll(/<img\b[^>]*>/g)) if (!/\salt(=|\s|>)/.test(img)) say(`immagine senza alt: ${img.slice(0, 120)}`);

    const root = text.match(/<html\b[^>]*>/)?.[0] ?? '';
    const lang = locale ?? 'en';
    if (attr(root, 'lang') !== lang) say(`lingua dichiarata ${attr(root, 'lang')}, attesa ${lang}`);
    if (attr(root, 'dir') !== (rtl.includes(lang) ? 'rtl' : 'ltr')) say(`direzione ${attr(root, 'dir')} sbagliata per ${lang}`);
    if (!text.match(/<title>([^<]+)<\/title>/)) say('titolo assente');
    if (!/<meta name="description" content="[^"]+"/.test(text)) say('descrizione assente');

    if (locale) {
      const links = [...text.matchAll(/<link\b[^>]*>/g)].map((m) => m[0]);
      const canonical = links.find((l) => attr(l, 'rel') === 'canonical');
      if (!canonical || new URL(attr(canonical, 'href')).pathname !== `/${locale}/${rest}`) say('indirizzo canonico assente o sbagliato');
      const langs = links.filter((l) => attr(l, 'rel') === 'alternate' && attr(l, 'hreflang'));
      for (const l of locales) {
        if (!existsSync(join(dist, l, rest, 'index.html'))) say(`manca la pagina in ${l}`);
        const link = langs.find((x) => attr(x, 'hreflang') === l);
        if (!link || new URL(attr(link, 'href')).pathname !== `/${l}/${rest}`) say(`hreflang ${l} assente o sbagliato`);
      }
      if (!langs.some((x) => attr(x, 'hreflang') === 'x-default')) say('hreflang x-default assente');
    }

    if (lang === 'en') {
      const words = unescape(text.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, ' ').replace(/<meta name="description" content="([^"]*)"[^>]*>/g, ' $1 ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
      for (const claim of [...FALSE_CLAIMS, ...(rest && SERVICE.test(rest) ? [] : PROMO_CLAIMS)]) {
        const hit = words.match(claim);
        if (hit) say(`frase che la scheda dei fatti vieta: «${hit[0]}»`);
      }
    }
  }

  // i codici QR: i quadretti dello SVG diventano punti, e si leggono come farebbe la fotocamera
  const qr = join(dist, 'qr');
  for (const name of existsSync(qr) ? readdirSync(qr) : []) {
    const svg = readFileSync(join(qr, name), 'utf8'), n = +svg.match(/viewBox="0 0 (\d+)/)[1], k = 8, quiet = 4, side = (n + quiet * 2) * k;
    const px = new Uint8ClampedArray(side * side * 4).fill(255);
    for (const [, x, y] of svg.matchAll(/M(\d+) (\d+)h1v1h-1z/g))
      for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) { const o = (((+y + quiet) * k + i) * side + (+x + quiet) * k + j) * 4; px.fill(0, o, o + 3); }
    const read = jsQR(px, side, side)?.data, want = storeUrl(name.replace('.svg', ''));
    if (read !== want) errors.push(`/qr/${name}: il codice porta a ${read ?? 'niente'}, non a ${want}`);
  }
  if (!pages.length) errors.push('nessuna pagina: npm run build prima?');
  return { errors, pages: pages.length };
}

/** Ciò che deve esserci il giorno dell'uscita, quando LIVE diventa vero. */
export function ready(dist, testi, { locales = LOCALES } = {}) {
  const errors = locales.filter((l) => !existsSync(join(dist, l, 'privacy/index.html'))).map((l) => `uscita: manca la pagina sulla privacy in ${l} (#8)`);
  for (const f of readdirSync(testi, { recursive: true })) if (/[\\/]/.test(f) && f.endsWith('.md') && /^\*\*Non si pubblica/m.test(readFileSync(join(testi, f), 'utf8'))) errors.push(`uscita: ${f} è segnato «Non si pubblica»`);
  return errors;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const at = (p) => fileURLToPath(new URL(p, import.meta.url));
  const { errors, pages } = check(at('../dist/'));
  if (LIVE) errors.push(...ready(at('../dist/'), at('../src/testi/')));
  if (errors.length) { console.error(`${errors.join('\n')}\n\n${errors.length} problemi in ${pages} pagine.`); process.exit(1); }
  console.log(`${pages} pagine controllate (app ${APP_ID}, fornitore ${PROVIDER}): tutto a posto.`);
}
