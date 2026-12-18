// Costruisce i tre impianti in dist/: stessi testi (docs/testi), stesse catture, tre direzioni. `npm run build`.
import { mkdirSync, writeFileSync, copyFileSync, existsSync, readdirSync, rmSync, readFileSync } from 'node:fs';
import { leggi } from './testi.mjs';
import * as A from './a.mjs';
import * as B from './b.mjs';
import * as C from './c.mjs';

const at = (p) => new URL(p, import.meta.url);
const texts = { home: leggi('home'), auto: leggi('automatic-flashlight') };
const FONTS = {
  'instrument.woff2': '@fontsource-variable/instrument-sans/files/instrument-sans-latin-standard-normal.woff2',
  'anybody.woff2': '@fontsource-variable/anybody/files/anybody-latin-wdth-normal.woff2',
  'barlow-400.woff2': '@fontsource/barlow/files/barlow-latin-400-normal.woff2',
  'barlow-600.woff2': '@fontsource/barlow/files/barlow-latin-600-normal.woff2',
  'barlow-c.woff2': '@fontsource/barlow-condensed/files/barlow-condensed-latin-700-normal.woff2',
};
const CAPTIONS = {
  'torch-raise-on': 'ViewMore Pro with Raise to Turn On, light on', 'torch-raise-off': 'ViewMore Pro with Raise to Turn On, light off',
  'torch-button-on': 'ViewMore Pro with the light on and the dial at 70%', 'automations-power': 'The list of gestures in ViewMore Pro',
  'automations-brightness': 'The automatic brightness modes in ViewMore Pro', morse: 'ViewMore Pro sending a message in Morse',
  'screen-light-warm': 'Screen Light in warm white', 'screen-light-red': 'Screen Light in red', sport: 'Sport running', 'watch-torch-on': 'ViewMore Pro on Apple Watch, light on',
};
/** Una cattura vera. Se non c'è ancora, il suo posto resta visibile e porta il nome del file che manca. */
export const shot = (name, cls = 'phone') => {
  const ok = existsSync(at(`catture/${name}.png`));
  return `<span class="${cls}">${ok ? `<img src="../catture/${name}.png" alt="${CAPTIONS[name]}">` : `<span class="slot" role="img" aria-label="${CAPTIONS[name]}">${name}</span>`}</span>`;
};
/** Il gesto che si prova: il telefono si posa e si riprende. Le parole sono quelle della chiusura di Automatismi. */
export const gesture = () => `<button class="gesture on" type="button" data-gesture aria-pressed="true"><span class="stage"><span class="body">${shot('torch-raise-on', 'phone face-on')}${shot('torch-raise-off', 'phone face-off')}</span></span><span class="say"><span class="down">Put it down</span><span class="up">Pick it up</span></span></button>`;

const SCRIPT = `for (const b of document.querySelectorAll('[data-gesture]')) {
  const root = b.closest('[data-light]') ?? b;
  const set = (on) => { b.classList.toggle('on', on); root.dataset.light = on ? 'on' : 'off'; b.setAttribute('aria-pressed', on); };
  let last = -2000;   // almeno un secondo e due fra un passaggio e l'altro: neanche toccando in fretta la pagina lampeggia
  b.addEventListener('click', (e) => { if (e.timeStamp - last > 1200) { last = e.timeStamp; set(!b.classList.contains('on')); } });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { set(false); setTimeout(() => { if (last < 0) { last = performance.now(); set(true); } }, 1100); }
}`;

const page = (id, t, body) => `<!doctype html>
<html lang="en" dir="ltr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>${t.title}</title><meta name="description" content="${t.description}"><link rel="icon" href="data:,"><link rel="stylesheet" href="../stili/base.css"><link rel="stylesheet" href="../stili/${id}.css"></head>
<body class="${id}">${body}<script>${SCRIPT}</script></body></html>`;

const nav = (here) => `<header class="nav"><a class="brand" href="index.html"><img src="../catture/icona.png" alt="" width="34" height="34">ViewMore Pro</a><nav aria-label="Main"><a href="automatic.html"${here === 'auto' ? ' aria-current="page"' : ''}>Automatic</a><a href="#">Morse</a><a href="#">Running</a><a href="#">Apple Watch</a></nav><a class="get" href="#">Download</a></header>`;
const foot = '<footer class="foot"><a href="#">Support</a><a href="#">Privacy</a></footer>';
const button = (s) => `<a class="btn" href="#">${s.text}</a>`;
const link = (s, href = '#') => `<a class="more" href="${href}">${s.text}</a>`;
const kit = { shot, gesture, nav, foot, button, link };

rmSync(at('dist'), { recursive: true, force: true });
for (const d of ['dist/stili', 'dist/font', 'dist/catture']) mkdirSync(at(d), { recursive: true });
for (const [to, from] of Object.entries(FONTS)) copyFileSync(at(`node_modules/${from}`), at(`dist/font/${to}`));
for (const f of readdirSync(at('stili'))) copyFileSync(at(`stili/${f}`), at(`dist/stili/${f}`));
for (const f of readdirSync(at('catture')).filter((n) => n.endsWith('.png'))) copyFileSync(at(`catture/${f}`), at(`dist/catture/${f}`));
for (const [id, d] of Object.entries({ a: A, b: B, c: C })) {
  mkdirSync(at(`dist/${id}`));
  writeFileSync(at(`dist/${id}/index.html`), page(id, texts.home, nav('home') + d.home(texts.home.sections, kit) + foot));
  writeFileSync(at(`dist/${id}/automatic.html`), page(id, texts.auto, nav('auto') + d.auto(texts.auto.sections, kit) + foot));
}
if (existsSync(at('confronto.html'))) writeFileSync(at('dist/index.html'), readFileSync(at('confronto.html')));
console.log('tre impianti in dist/');
