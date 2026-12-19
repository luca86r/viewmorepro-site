// Il formato dei testi e il disegno del Morse.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { leggi } from '../src/lib/formato.ts';
import { segni } from '../src/lib/morse.ts';

const p = leggi('en/prova', `# Titolo per chi legge
[title] Can't wait
## Hero
[h1] One
[item] Raise. Off when it's flat. [paid]
[item] Sport. Runs. Reprenez-la.
[link] See it → Corsa
### Tilt [paid]
[text] In-app
`);

test('posizioni, targhetta, voci e tipografia', () => {
  assert.equal(p.testa.t('title'), 'Can’t wait');
  const [a, b] = p.s('Hero').all('item');
  assert.deepEqual([a.name, a.rest, a.paid, b.paid], ['Raise', 'Off when it’s flat.', true, false]);
  assert.equal(p.s('Hero').t('link'), 'See it');
  assert.equal(b.rest, 'Runs. Reprenez-\u2060la.');
  assert.deepEqual([p.s('Hero').voci[0].titolo.text, p.s('Hero').voci[0].titolo.paid], ['Tilt', true]);
});
test('giapponese e cinese: nei titoli si va a capo solo fra le parole; nel testo niente cambia', () => {
  const t = (l, riga) => leggi(`${l}/prova`, `## Hero\n${riga}`).s('Hero');
  assert.equal(t('ja', '[h1] 持ち上げるだけでライトが点灯。').t('h1'), '持ち上げるだけで\u200bライトが\u200b点灯。');
  assert.equal(t('zh-Hans', '[h1] 拿起手机，手电筒就亮。').t('h1'), '拿起\u200b手机，\u200b手电筒\u200b就\u200b亮。');
  assert.equal(t('ja', '[text] ライトが点灯。').t('text'), 'ライトが点灯。');
  const i = t('zh-Hans', '[item] 亮度。转动表冠。').one('item');
  assert.deepEqual([i.name, i.rest], ['亮度', '转动表冠。']);
  assert.equal(t('ar', '[text] نوع "متقطع"').t('text'), 'نوع "متقطع"');
});
test('un testo o una sezione che manca ferma la costruzione', () => {
  assert.throws(() => p.s('Hero').t('lead'), /manca il testo \[lead\]/);
  assert.throws(() => p.s('Closing'), /manca la sezione/);
});
test('Morse: gli accenti cadono, gli altri alfabeti si saltano', () =>
  assert.equal(segni('Café 7ж?ø').map((s) => s.char + s.code).join('|'), 'C-.-.|A.-|F..-.|E.| |7--...|?..--..|O---|E.'));
test('Morse: i caratteri a larghezza intera valgono come gli altri', () =>
  assert.deepEqual(segni('ｓｏｓ　１２３？！，あ'), segni('SOS 123?!,')));
