// Costruisce il design scelto («Il foglietto», #5) in dist/: testi da docs/testi, catture vere. `npm run build`.
import { mkdirSync, writeFileSync, copyFileSync, existsSync, readdirSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { leggi } from './testi.mjs';
import { pagine } from './pagine.mjs';
import { storeUrl } from '../../src/lib/site.mjs';

const at = (p) => new URL(p, import.meta.url);
const QR = createRequire(at('../../package.json'))('qrcode');
const { Nav: menu, Common: common } = leggi('comuni').sections;
const FONTS = {
  'barlow-400.woff2': '@fontsource/barlow/files/barlow-latin-400-normal.woff2',
  'barlow-600.woff2': '@fontsource/barlow/files/barlow-latin-600-normal.woff2',
  'barlow-c.woff2': '@fontsource/barlow-condensed/files/barlow-condensed-latin-700-normal.woff2',
  'arabo.woff2': '@fontsource-variable/noto-sans-arabic/files/noto-sans-arabic-arabic-wdth-normal.woff2',
  'hindi.woff2': '@fontsource-variable/noto-sans-devanagari/files/noto-sans-devanagari-devanagari-wdth-normal.woff2',
};
const ALT = {
  'torch-raise-on': 'ViewMore Pro with Raise to Turn On, light on', 'torch-raise-off': 'ViewMore Pro with Raise to Turn On, light off',
  'torch-button-on': 'ViewMore Pro with the light on and the dial at 70%', 'automations-power': 'The list of gestures in ViewMore Pro',
  'automations-brightness': 'The automatic brightness modes in ViewMore Pro', 'morse-hello': 'ViewMore Pro sending HELLO in Morse, third letter highlighted', 'morse-dictionary': 'The Morse dictionary in ViewMore Pro', 'morse-decoder': 'Dots and dashes decoded into HELLO',
  'screen-light-warm': 'Screen Light in warm white', 'screen-light-red': 'Screen Light in red', sport: 'Sport running', 'watch-torch-70': 'ViewMore Pro on Apple Watch, light on at 70%', 'watch-torch-off': 'ViewMore Pro on Apple Watch, light off', 'watch-strobe': 'Strobe on Apple Watch, the Crown sets the frequency', 'watch-sport': 'Sport on Apple Watch, with the Exit button',
};
const shot = (name, cls = 'phone') => {
  if (!existsSync(at(`catture/${name}.png`))) throw new Error(`manca la cattura ${name}`);
  return `<span class="${cls}"><img src="catture/${name}.png" alt="${ALT[name]}"></span>`;
};
const gesture = () => `<button class="gesture on" type="button" data-gesture aria-pressed="true"><span class="stage"><span class="body">${shot('torch-raise-on', 'phone face-on')}${shot('torch-raise-off', 'phone face-off')}</span></span><span class="say"><span class="down">${common.down.text}</span><span class="up">${common.up.text}</span></span></button>`;
const qr = {};
for (const id of ['home', 'automatic', 'morse', 'watch', 'running']) qr[id] = (await QR.toString(storeUrl(`en-${id}-qr`), { type: 'svg', margin: 0, color: { dark: '#262626', light: '#0000' } })).replace('<svg', '<svg aria-hidden="true"');
// Da computer, accanto al pulsante, il codice QR: l'app si installa sul telefono.
const store = (s, id, place, withQr = true) => `<div class="store"><a class="btn" href="${storeUrl(`en-${id}-${place}`).replaceAll('&', '&amp;')}">${s.text}</a>${withQr ? `<span class="qr">${qr[id]}<span>${common.qr.text}</span></span>` : ''}</div>`;
const link = (s, to) => `<a class="more" href="${to}.html">${s.text}</a>`;

const SCRIPT = `for (const b of document.querySelectorAll('[data-gesture]')) {
  const root = b.closest('[data-light]');
  const set = (on) => { b.classList.toggle('on', on); root.dataset.light = on ? 'on' : 'off'; b.setAttribute('aria-pressed', on); };
  let last = -2000;   // almeno un secondo e due fra un passaggio e l'altro: neanche toccando in fretta la pagina lampeggia
  b.addEventListener('click', (e) => { if (e.timeStamp - last > 1200) { last = e.timeStamp; set(!b.classList.contains('on')); } });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { 
    set(false);   // parte solo quando si vede: su iPhone il telefono comincia sotto il testo
    new IntersectionObserver(([e], o) => { if (!e.isIntersecting) return; o.disconnect(); setTimeout(() => { if (last < 0) { last = performance.now(); set(true); } }, 900); }, { threshold: .45 }).observe(root);
  }
}
const field = document.getElementById('message');
if (field) {
  const CODE = Object.fromEntries('A.- B-... C-.-. D-.. E. F..-. G--. H.... I.. J.--- K-.- L.-.. M-- N-. O--- P.--. Q--.- R.-. S... T- U..- V...- W.-- X-..- Y-.-- Z--.. 0----- 1.---- 2..--- 3...-- 4....- 5..... 6-.... 7--... 8---.. 9----.'.split(' ').map((s) => [s[0], s.slice(1)]).concat([['.', '.-.-.-'], [',', '--..--'], ['?', '..--..'], ['!', '-.-.--'], ['/', '-..-.'], ['@', '.--.-.'], ['=', '-...-'], ['+', '.-.-.']]));
  const strip = document.querySelector('.strip');
  const draw = () => strip.replaceChildren(...[...field.value.normalize('NFD').replace(/\\p{M}/gu, '').toUpperCase()].filter((c) => c === ' ' || CODE[c]).map((c) => {
    const sign = document.createElement('span'); sign.className = c === ' ' ? 'space' : 'sign';
    const marks = document.createElement('span'); marks.className = 'marks';
    for (const m of CODE[c] ?? '') { const i = document.createElement('i'); if (m === '-') i.className = 'dash'; marks.append(i); }
    const name = document.createElement('b'); name.textContent = c; sign.append(marks, name); return sign;
  }));
  field.addEventListener('input', draw); draw();
}`;

const NAV = [['automatic-flashlight', menu.automatic], ['morse-code-flashlight', menu.morse], ['running-light', menu.running], ['apple-watch-flashlight', menu.watch]];
const nav = (here) => {
  const links = NAV.map(([to, t]) => `<a href="${to}.html"${to === here ? ' aria-current="page"' : ''}>${t.text}</a>`).join('');
  return `<header class="nav"><a class="brand" href="home.html"><img src="catture/icona.png" alt="" width="36" height="36">ViewMore Pro</a><nav class="wide" aria-label="Main">${links}</nav><details class="menu"><summary>${menu.menu.text}</summary><nav aria-label="Main">${links}<a class="in" href="${storeUrl('en-nav').replaceAll('&', '&amp;')}">${menu.download.text}</a></nav></details><a class="get" href="${storeUrl('en-nav').replaceAll('&', '&amp;')}">${menu.download.text}</a></header>`;
};
const foot = `<footer class="foot"><a href="support.html">${menu.support.text}</a><a href="#">${menu.privacy.text}</a></footer>`;

rmSync(at('dist'), { recursive: true, force: true });
for (const d of ['dist/font', 'dist/catture']) mkdirSync(at(d), { recursive: true });
for (const [to, from] of Object.entries(FONTS)) copyFileSync(at(`node_modules/${from}`), at(`dist/font/${to}`));
for (const f of readdirSync(at('catture')).filter((n) => n.endsWith('.png'))) copyFileSync(at(`catture/${f}`), at(`dist/catture/${f}`));
copyFileSync(at('stile.css'), at('dist/stile.css'));
copyFileSync(at('anteprima.html'), at('dist/index.html'));
// Prove di scrittura, non testi: poche frasi nelle lingue più difficili per la grafica (parole lunghe, altri alfabeti, da destra).
const TRIALS = {
  de: ['Nimm dein iPhone. Das Licht ist an.', 'Die Taschenlampe geht von selbst an und aus, je nachdem, wie du dein iPhone hältst.', 'Automatische Helligkeitseinstellungen'],
  ar: ['ارفع هاتفك. الضوء يعمل.', 'يعمل المصباح وينطفئ من تلقاء نفسه حسب طريقة إمساكك بجهاز iPhone.', 'خمسة أنواع من الضوء'],
  hi: ['iPhone उठाइए। रोशनी चालू।', 'आप iPhone को जैसे पकड़ते हैं, टॉर्च उसी से अपने आप चालू और बंद होती है।', 'पाँच तरह की रोशनी'],
  ja: ['iPhoneを手に取る。ライトがつく。', 'iPhoneの持ち方に合わせて、ライトが自動でついたり消えたりします。', '5種類のライト'],
};
const all = pagine({ shot, gesture, store, link, common });
for (const [name, body] of Object.entries(all)) {
  const t = leggi(name);
  writeFileSync(at(`dist/${name}.html`), `<!doctype html>
<html lang="en" dir="ltr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>${t.title}</title><meta name="description" content="${t.description}"><link rel="icon" href="data:,"><link rel="stylesheet" href="stile.css"></head>
<body${name === 'home' ? '' : ' class="page"'}>${nav(name)}<main>${body(t.sections)}</main>${foot}<script>${SCRIPT}</script></body></html>`);
}
for (const [lang, [h1, lead, h2]] of Object.entries(TRIALS)) {
  const t = leggi('home'); t.sections.Hero.h1.text = h1; t.sections.Hero.lead.text = lead; t.sections['Five kinds of light'].h2.text = h2; t.sections.Closing.h2.text = h1;
  writeFileSync(at(`dist/prova-${lang}.html`), `<!doctype html>
<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Prova ${lang}</title><link rel="icon" href="data:,"><link rel="stylesheet" href="stile.css"></head>
<body>${nav('home')}<main>${all.home(t.sections)}</main>${foot}<script>${SCRIPT}</script></body></html>`);
}
console.log(`${Object.keys(all).length} pagine in dist/`);
