// I modelli di pagina del «Foglietto»: home, funzione (Automatismi, Morse, Corsa, Apple Watch), servizio (Assistenza, 404).
import { fig, pattern } from './figure.mjs';

export function pagine({ shot, gesture, store, link, common }) {
  const paid = (i) => (i.paid ? `<span class="paid">${common.paid.text}</span>` : '');
  const pair = (name, off = common.off, on = common.on, cls = '') => `<div class="pair ${cls}"><figure class="off">${fig(name, 'off')}<figcaption>${off.text}</figcaption></figure><figure class="on">${fig(name, 'on')}<figcaption>${on.text}</figcaption></figure></div>`;
  // Un titolo di più frasi va a capo fra una frase e l'altra, in ogni lingua.
  const lines = (s) => { const l = s.text.split(/(?<=[.!?।])\s+|(?<=。)(?=.)/); return l.length > 1 ? l.map((x) => `<span class="line">${x}</span>`).join(' ') : s.text; };
  const notes = (s) => (s.note ?? []).map((n) => `<p class="note">${n.text}</p>`).join('');
  const hero = (s, plate, id, cls = '') => `<section class="hero"><div class="wrap"><h1>${lines(s.h1)}</h1><div class="copy"><p class="lead">${s.lead.text}</p>${store(s.button, id, 'top')}${notes(s)}</div><div class="plate ${cls}" data-light="on">${plate}</div></div></section>`;
  const faq = (s, id = '') => `<section class="faq"${id && ` id="${id}"`}><div class="wrap"><h2>${s.h2.text}</h2><div><dl>${s.q.map((q, i) => `<div><dt>${q.text}</dt><dd>${s.a[i].text.replace('reportaproblem.apple.com', '<a href="https://reportaproblem.apple.com">$&</a>')}</dd></div>`).join('')}</dl>${s.safety ? `<p class="safety">${s.safety.text}</p>` : ''}</div></div></section>`;
  const close = (s, id, to, picture = '') => `<section class="close${picture ? ' pictured' : ''}"><div class="wrap"><div class="copy"><h2>${lines(s.h2)}</h2>${s.text ? `<p class="lead">${s.text.text}</p>` : ''}${store(s.button, id, 'end')}${s.link ? link(s.link, to) : ''}${notes(s)}${s.maker ? `<p class="note">${s.maker.text}</p>` : ''}</div>${picture}</div></section>`;
  const band = (s, picture = '') => `<section class="band${picture ? ' figured' : ''}"><div class="wrap"><h2>${lines(s.h2)}</h2><p>${s.text.text}</p>${picture}</div></section>`;
  const detail = (name) => `<div class="detail">${shot(name, 'crop')}</div>`;

  return {
    home: (s) => hero(s.Hero, gesture(), 'home') + band(s['Why another flashlight'])
      + `<section class="gestures"><div class="wrap"><h2>${s.Automatic.h2.text}</h2><ul>${s.Automatic.item.map((i) => `<li>${pair(i.name)}<h3>${i.name}</h3><p>${i.rest}</p>${paid(i)}</li>`).join('')}<li class="limit"><p>${s.Automatic.text.text}</p>${link(s.Automatic.link, 'automatic-flashlight')}</li></ul></div></section>
<section class="beside white"><div class="wrap">${pair('Brighter Sideways', common.less, common.more, 'level')}<div class="copy"><h2>${s.Brightness.h2.text}</h2><p>${s.Brightness.text.text}</p></div></div></section>
<section class="kinds"><div class="wrap"><h2>${s['Five kinds of light'].h2.text}</h2><ul class="rows">${s['Five kinds of light'].item.map((i) => `<li><h3>${i.name}</h3>${pattern(i.name)}<p>${i.rest}</p></li>`).join('')}</ul><div class="after"><p class="safety">${s['Five kinds of light'].safety.text}</p>${link(s['Five kinds of light'].link, 'morse-code-flashlight')}</div></div></section>
<section class="trio white"><div class="wrap"><article><div class="pic">${shot('screen-light-warm')}${shot('screen-light-red')}</div><h2>${s['Screen Light'].h2.text}</h2><p>${s['Screen Light'].text.text}</p></article><article><div class="pic">${shot('watch-torch-70', 'watch')}</div><h2>${s['Apple Watch'].h2.text}</h2><p>${s['Apple Watch'].text.text}</p>${link(s['Apple Watch'].link, 'apple-watch-flashlight')}</article><article class="run"><div><h2>${s.Running.h2.text}</h2><p>${s.Running.text.text}</p>${paid(s.Running.text)}${link(s.Running.link, 'running-light')}</div>${shot('sport')}</article></div></section>`
      + close(s.Closing, 'home', '', shot('automations-power')),

    'automatic-flashlight': (s) => hero(s.Hero, gesture(), 'automatic')
      + `<section class="each"><div class="wrap"><h2>${s['Turning on'].h2.text}</h2>${s['Turning on'].subs.map((g) => `<article><div class="copy"><h3>${g.name}</h3>${paid(g)}<p>${g.text.text}</p><p class="use">${g.use.text}</p></div>${pair(g.name)}</article>`).join('')}</div></section>
<section class="beside white"><div class="wrap">${shot('automations-brightness')}<div class="copy"><h2>${s.Brightness.h2.text}</h2><dl>${s.Brightness.item.map((i) => `<div><dt>${i.name}</dt><dd>${i.rest} ${paid(i)}</dd></div>`).join('')}</dl><p>${s.Brightness.text.text}</p></div></div></section>`
      + faq(s['Good to know']) + close(s.Closing, 'automatic', 'running-light', shot('torch-raise-on')),

    'morse-code-flashlight': (s) => hero(s.Hero, shot('morse-hello'), 'morse') + band(s.Follow, detail('morse-hello'))
      + `<section class="try"><div class="wrap"><h2>${s.Try.h2.text}</h2><label for="message">${s.Try.label.text}</label><input id="message" maxlength="40" value="${s.Try.sample.text}" autocomplete="off" autocapitalize="characters" spellcheck="false"><div class="strip" dir="ltr" aria-hidden="true"></div><p>${s.Try.text.text}</p></div></section>
<section class="two white"><div class="wrap"><h2>${s.Learn.h2.text}</h2>${s.Learn.item.map((i, n) => `<article><div class="pic low">${shot(['morse-dictionary', 'morse-decoder'][n])}</div><h3>${i.name}</h3><p>${i.rest}</p></article>`).join('')}<p class="limit">${s.Learn.text.text}</p></div></section>`
      + faq(s['Good to know']) + close(s.Closing, 'morse', 'apple-watch-flashlight'),

    'apple-watch-flashlight': (s) => hero(s.Hero, shot('torch-button-on') + shot('watch-torch-70', 'watch'), 'watch', 'duo')
      + `<section class="kinds"><div class="wrap"><h2>${s['What it does'].h2.text}</h2><ul class="faces">${s['What it does'].item.map((i, n) => `<li>${shot(['watch-torch-off', 'watch-torch-70', 'watch-strobe', 'watch-sport'][n], 'watch')}<h3>${i.name}</h3><p>${i.rest}</p></li>`).join('')}</ul><p class="safety alone">${s['What it does'].safety.text}</p></div></section>`
      + band(s['When it helps'], pair('Shelf')) + faq(s['Good to know']) + close(s.Closing, 'watch', 'automatic-flashlight'),

    'running-light': (s) => hero(s.Hero, shot('sport'), 'running')
      + `<section class="steps white"><div class="wrap"><h2>${s['How it works'].h2.text}</h2>${pair('Cover to Turn Off', s['How it works'].hidden, s['How it works'].seen)}<ol>${s['How it works'].step.map((t) => `<li><p>${t.text}</p></li>`).join('')}</ol></div></section>`
      + band(s['On the watch'], `<div class="wrist">${shot('watch-sport', 'watch')}</div>`) + faq(s['Good to know']) + close(s.Closing, 'running', 'automatic-flashlight'),

    support: (s) => {
      const groups = Object.entries(s).filter(([, v]) => v.q).map(([name, v]) => [name.toLowerCase().replaceAll(' ', '-'), v]);
      return `<section class="service"><div class="wrap"><h1>${s.Hero.h1.text}</h1><p class="lead">${s.Hero.lead.text}</p><ul class="jump">${groups.map(([id, v]) => `<li><a href="#${id}">${v.h2.text}</a></li>`).join('')}<li><a href="#contact">${s.Contact.h2.text}</a></li></ul></div></section>`
        + groups.map(([id, v]) => faq(v, id)).join('')
        + `<section class="band" id="contact"><div class="wrap"><h2>${s.Contact.h2.text}</h2><div><p>${s.Contact.text.text}</p><p>${s.Contact.email.text}</p></div></div></section>`;
    },

    404: (s) => `<section class="service lost"><div class="wrap"><div><h1>${s.Hero.h1.text}</h1><p class="lead">${s.Hero.lead.text}</p><a class="btn" href="home.html">${s.Hero.button.text}</a> ${link(s.Hero.link, 'support')}</div>${fig('Raise to Turn On', 'off', '10 132 220 52')}</div></section>`,
  };
}
