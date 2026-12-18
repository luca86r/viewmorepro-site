// A · La parete. La luce esce dal retro del telefono e illumina il muro dietro: la pagina è quel muro, al buio.
import { fig, pattern } from './figure.mjs';
const paid = (i) => (i.paid ? '<span class="paid">Optional in-app purchase</span>' : '');

export const home = (s, { shot, gesture, button, link }) => `<main>
<section class="hero" data-light="on"><div class="pool"></div><div class="wrap"><div class="copy"><h1>${s.Hero.h1.text.replace('. ', '.<br>')}</h1><p class="lead">${s.Hero.lead.text}</p>${button(s.Hero.button)}<p class="note">${s.Hero.note[0].text}</p></div>${gesture()}</div></section>
<section class="why"><div class="wrap"><h2>${s['Why another flashlight'].h2.text}</h2><p>${s['Why another flashlight'].text.text}</p></div></section>
<section class="gestures"><div class="wrap"><h2>${s.Automatic.h2.text}</h2><ul>${s.Automatic.item.map((i) => `<li>${fig(i.name, 'on')}<h3>${i.name}</h3><p>${i.rest}</p>${paid(i)}</li>`).join('')}</ul><div class="after"><p>${s.Automatic.text.text}</p>${link(s.Automatic.link, 'automatic.html')}</div></div></section>
<section class="bright"><div class="wrap"><div class="copy"><h2>${s.Brightness.h2.text}</h2><p>${s.Brightness.text.text}</p></div><div class="dial">${shot('torch-button-on')}</div></div></section>
<section class="kinds"><div class="wrap"><div class="copy"><h2>${s['Five kinds of light'].h2.text}</h2>${link(s['Five kinds of light'].link)}</div><ul>${s['Five kinds of light'].item.map((i) => `<li><h3>${i.name}</h3>${pattern(i.name)}<p>${i.rest}</p></li>`).join('')}</ul><p class="safety">${s['Five kinds of light'].safety.text}</p></div></section>
<section class="screen"><div class="wrap"><div class="copy"><h2>${s['Screen Light'].h2.text}</h2><p>${s['Screen Light'].text.text}</p></div><div class="pair"><div class="warm">${shot('screen-light-warm')}</div><div class="red">${shot('screen-light-red')}</div></div></div></section>
<section class="two"><div class="wrap"><article><h2>${s.Running.h2.text}</h2><p>${s.Running.text.text}</p>${paid(s.Running.text)}${link(s.Running.link)}<div class="dial">${shot('sport')}</div></article><article><h2>${s['Apple Watch'].h2.text}</h2><p>${s['Apple Watch'].text.text}</p>${link(s['Apple Watch'].link)}<div class="dial">${shot('watch-torch-on', 'watch')}</div></article></div></section>
<section class="close"><div class="pool"></div><div class="wrap"><h2>${s.Closing.h2.text}</h2><p class="lead">${s.Closing.text.text}</p>${button(s.Closing.button)}<p class="note">${s.Closing.note[0].text}</p><p class="note">${s.Closing.maker.text}</p></div></section></main>`;

export const auto = (s, { shot, gesture, button, link }) => `<main>
<section class="hero" data-light="on"><div class="pool"></div><div class="wrap"><div class="copy"><h1>${s.Hero.h1.text}</h1><p class="lead">${s.Hero.lead.text}</p>${button(s.Hero.button)}<p class="note">${s.Hero.note[0].text}</p></div>${gesture()}</div></section>
<section class="each"><div class="wrap"><h2>${s['Turning on'].h2.text}</h2>${s['Turning on'].subs.map((g) => `<article><div class="wall">${fig(g.name, 'off')}${fig(g.name, 'on')}</div><div><h3>${g.name}</h3>${paid(g)}<p>${g.text.text}</p><p class="use">${g.use.text}</p></div></article>`).join('')}</div></section>
<section class="follow"><div class="wrap"><div class="copy"><h2>${s.Brightness.h2.text}</h2><dl>${s.Brightness.item.map((i) => `<div><dt>${i.name}</dt><dd>${i.rest}${paid(i)}</dd></div>`).join('')}</dl><p>${s.Brightness.text.text}</p></div>${shot('automations-brightness')}</div></section>
<section class="faq"><div class="wrap"><h2>${s['Good to know'].h2.text}</h2><dl>${s['Good to know'].q.map((q, i) => `<div><dt>${q.text}</dt><dd>${s['Good to know'].a[i].text}</dd></div>`).join('')}</dl></div></section>
<section class="close"><div class="pool"></div><div class="wrap"><h2>${s.Closing.h2.text}</h2><p class="lead">${s.Closing.text.text}</p>${button(s.Closing.button)}${link(s.Closing.link)}</div></section></main>`;
