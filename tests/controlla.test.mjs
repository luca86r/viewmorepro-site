// Il controllo positivo di ogni verifica: si introduce l'errore e si pretende proprio quel rosso.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { check, ready } from '../scripts/controlla.mjs';
import { storeUrl } from '../src/lib/site.mjs';

const SITE = 'https://viewmore.lucarubin.com';
const page = ({ lang = 'en', dir = 'ltr', path = '', body = '', head = '', langs = ['en'], canonical = `/${lang}/${path}` } = {}) => `<!doctype html>
<html lang="${lang}" dir="${dir}"><head><title>T</title><meta name="description" content="D">
<link rel="canonical" href="${SITE}${canonical}">${langs.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE}/${l}/${path}">`).join('')}
<link rel="alternate" hreflang="x-default" href="${SITE}/en/${path}">${head}</head><body>${body}</body></html>`;
const run = (files, options = { locales: ['en'] }) => {
  const dist = mkdtempSync(join(tmpdir(), 'vm-'));
  for (const [f, s] of Object.entries(files)) { mkdirSync(dirname(join(dist, f)), { recursive: true }); writeFileSync(join(dist, f), s); }
  return check(dist, options).errors;
};
const red = (name, files, wanted, options) => test(name, () => {
  const errors = run(files, options);
  assert.equal(errors.length, 1, `attesa una sola segnalazione, sono: ${errors.join(' | ')}`);
  assert.match(errors[0], wanted);
});
const home = (o) => ({ 'en/index.html': page(o) });
const link = (u) => `<a href="${u.replaceAll('&', '&amp;')}">x</a>`;

test('una pagina corretta passa', () => assert.deepEqual(run(home({ body: `<h1 id="a">A</h1><a href="#a">a</a><img src="data:," alt="">${link(storeUrl('en-home-top'))}` })), []));
red('link interno rotto', home({ body: '<a href="/en/nope/">x</a>' }), /file che non c'è/);
red('link relativo', home({ body: '<a href="nope/">x</a>' }), /relativo/);
red('ancora assente', home({ body: '<a href="#nope">x</a>' }), /ancora assente/);
red('immagine senza alt', home({ body: '<img src="data:,">' }), /senza alt/);
red('id ripetuto', home({ body: '<p id="a"></p><p id="a"></p>' }), /id ripetuti/);
red('App Store senza token', home({ body: link('https://apps.apple.com/app/id409121888') }), /senza i suoi token/);
red('token di un\'altra lingua', home({ body: link(storeUrl('it-home-top')) }), /senza i suoi token/);
red('token troppo lungo', home({ body: link(storeUrl('en-' + 'a'.repeat(28))) }), /senza i suoi token/);
red('codice QR illeggibile', { ...home(), 'qr/en-home-qr.svg': '<svg viewBox="0 0 30 30"></svg>' }, /il codice porta a niente/);
red('lingua sbagliata', { 'en/index.html': page().replace('lang="en" dir', 'lang="it" dir') }, /lingua dichiarata/);
red('descrizione assente', { 'en/index.html': page().replace(/<meta name="description"[^>]*>/, '') }, /descrizione assente/);
red('canonico sbagliato', home({ canonical: '/en/other/' }), /canonico/);
red('frase falsa', home({ body: '<p>The brightest flashlight on the App Store.</p>' }), /vieta/);
red('frase falsa nella descrizione', { 'en/index.html': page().replace('content="D"', 'content="The button always works"') }, /vieta/);
red('«no ads» in una pagina promozionale', home({ body: '<p>No ads.</p>' }), /vieta/);
test('«no ads» in assistenza passa', () => assert.deepEqual(run({ 'en/support/index.html': page({ path: 'support/', body: '<p>Every paid mode, and no ads.</p>' }) }), []));
test('«Brightest when flat» passa', () => assert.deepEqual(run(home({ body: '<p>Brightest when the phone is flat.</p>' })), []));

const two = { locales: ['en', 'ar'], rtl: ['ar'] }, langs = ['en', 'ar'];
test('due lingue corrette passano', () => assert.deepEqual(run({ 'en/index.html': page({ langs }), 'ar/index.html': page({ lang: 'ar', dir: 'rtl', langs }) }, two), []));
red('traduzione mancante', { 'en/index.html': page({ langs }) }, /manca la pagina in ar/, two);
red('arabo da sinistra a destra', { 'en/index.html': page({ langs }), 'ar/index.html': page({ lang: 'ar', langs }) }, /direzione/, two);
red('hreflang mancante', { 'en/index.html': page({ langs: ['en'] }), 'ar/index.html': page({ lang: 'ar', dir: 'rtl', langs }) }, /hreflang ar/, two);

test('uscita: senza privacy e con un testo in attesa, due rossi; poi nessuno', () => {
  const dir = mkdtempSync(join(tmpdir(), 'vm-')), put = (f, t) => { mkdirSync(dirname(join(dir, f)), { recursive: true }); writeFileSync(join(dir, f), t); };
  put('testi/en/running-light.md', '# Corsa\n\n**Non si pubblica finché non è provata.**\n'); put('dist/en/index.html', '');
  const go = () => ready(join(dir, 'dist'), join(dir, 'testi'), { locales: ['en'] });
  assert.equal(go().length, 2);
  put('testi/en/running-light.md', '# Corsa\n'); put('dist/en/privacy/index.html', '');
  assert.deepEqual(go(), []);
});
