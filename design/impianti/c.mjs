// C · Spento, acceso. La pagina è l'interruttore: fasce nere con lettere sottili, fasce ambra con lettere larghe.
import { fig, pattern } from './figure.mjs';
const paid = (i) => (i.paid ? '<span class="paid">Optional in-app purchase</span>' : '');
const split = (h) => { const [a, b] = h.split('. '); return `<span class="thin">${a}.</span> <span class="wide">${b}</span>`; };

export const home = (s, { shot, gesture, button, link }) => `<main>
<section class="hero" data-light="on"><div class="fill"></div><div class="wrap"><h1>${split(s.Hero.h1.text)}</h1>${gesture()}<div class="copy"><p class="lead">${s.Hero.lead.text}</p>${button(s.Hero.button)}<p class="note">${s.Hero.note[0].text}</p></div></div></section>
<section class="why amber"><div class="wrap"><h2>${s['Why another flashlight'].h2.text}</h2><p>${s['Why another flashlight'].text.text}</p></div></section>
<section class="gestures black"><div class="wrap"><h2>${s.Automatic.h2.text}</h2><ul>${s.Automatic.item.map((i) => `<li><h3>${i.name}</h3><div class="txt"><p>${i.rest}</p>${paid(i)}</div><div class="figs">${fig(i.name, 'off')}${fig(i.name, 'on')}</div></li>`).join('')}</ul><div class="after"><p>${s.Automatic.text.text}</p>${link(s.Automatic.link, 'automatic.html')}</div></div></section>
<section class="bright"><div class="steps" aria-hidden="true">${'<i></i>'.repeat(10)}</div><div class="wrap"><h2>${s.Brightness.h2.text}</h2><p>${s.Brightness.text.text}</p></div></section>
<section class="kinds white"><div class="wrap"><h2>${s['Five kinds of light'].h2.text}</h2><ul>${s['Five kinds of light'].item.map((i) => `<li>${pattern(i.name)}<h3>${i.name}</h3><p>${i.rest}</p></li>`).join('')}</ul><div class="after"><p class="safety">${s['Five kinds of light'].safety.text}</p>${link(s['Five kinds of light'].link)}</div></div></section>
<section class="screen"><div class="wrap"><div class="copy"><h2>${s['Screen Light'].h2.text}</h2><p>${s['Screen Light'].text.text}</p></div>${shot('screen-light-warm')}${shot('screen-light-red')}</div></section>
<section class="run black"><div class="wrap"><h2>${s.Running.h2.text}</h2>${shot('sport')}<div><p>${s.Running.text.text}</p>${paid(s.Running.text)}${link(s.Running.link)}</div></div></section>
<section class="wrist amber"><div class="wrap"><div class="copy"><h2>${s['Apple Watch'].h2.text}</h2><p>${s['Apple Watch'].text.text}</p>${link(s['Apple Watch'].link)}</div>${shot('watch-torch-on', 'watch')}</div></section>
<section class="close black"><div class="wrap"><h2>${s.Closing.h2.text}</h2><div><p class="lead">${s.Closing.text.text}</p>${button(s.Closing.button)}<p class="note">${s.Closing.note[0].text}</p><p class="note">${s.Closing.maker.text}</p></div></div></section></main>`;

export const auto = (s, { shot, gesture, button, link }) => `<main>
<section class="hero" data-light="on"><div class="fill"></div><div class="wrap"><h1><span class="thin">A flashlight</span> <span class="wide">that turns on by itself</span></h1>${gesture()}<div class="copy"><p class="lead">${s.Hero.lead.text}</p>${button(s.Hero.button)}<p class="note">${s.Hero.note[0].text}</p></div></div></section>
<section class="each"><h2 class="wrap">${s['Turning on'].h2.text}</h2>${s['Turning on'].subs.map((g) => `<article><div class="half black"><div class="copy"><h3>${g.name}</h3>${paid(g)}<p>${g.text.text}</p><p class="use">${g.use.text}</p></div>${fig(g.name, 'off')}</div><div class="half amber">${fig(g.name, 'on')}</div></article>`).join('')}</section>
<section class="follow amber"><div class="wrap"><div class="copy"><h2>${s.Brightness.h2.text}</h2><dl>${s.Brightness.item.map((i) => `<div><dt>${i.name}</dt><dd>${i.rest}${paid(i)}</dd></div>`).join('')}</dl><p>${s.Brightness.text.text}</p></div>${shot('automations-brightness')}</div></section>
<section class="faq white"><div class="wrap"><h2>${s['Good to know'].h2.text}</h2><dl>${s['Good to know'].q.map((q, i) => `<div><dt>${q.text}</dt><dd>${s['Good to know'].a[i].text}</dd></div>`).join('')}</dl></div></section>
<section class="close black"><div class="wrap"><h2>${split(s.Closing.h2.text)}</h2><div><p class="lead">${s.Closing.text.text}</p>${button(s.Closing.button)}${link(s.Closing.link)}</div></div></section></main>`;
