// Legge i testi da docs/testi: il design li prende da qui, così le parole restano in un posto solo.
import { readFileSync } from 'node:fs';

const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replace(/(\w)'(\w)/g, '$1’$2').replaceAll("'", '’');

// Nomi e coppie che non vanno spezzati a capo.
const tight = (s) => s.replace(/ViewMore Pro|App Store|Apple Watch|(?:iOS|watchOS|version) \d+/g, (m) => m.replace(' ', '\u00a0')).replace(/\b(in|one)-(app|time)\b/g, '$1-\u2060$2');

export function leggi(page) {
  const out = { sections: {} };
  let sec = null, sub = null;
  for (const line of readFileSync(new URL(`../../docs/testi/${page}.md`, import.meta.url), 'utf8').split('\n')) {
    let m;
    if ((m = line.match(/^## (.+)/))) { sec = out.sections[m[1]] = { subs: [] }; sub = null; }
    else if ((m = line.match(/^### (.+?)( \[paid\])?$/))) { sub = { name: esc(m[1]), paid: !!m[2] }; sec.subs.push(sub); }
    else if ((m = line.match(/^\[(\w+)\] (.+)$/))) {
      let [, key, text] = m;
      if (!sec) { out[key] = esc(text); continue; }
      if (key === 'video' || key === 'photo') continue;
      const paid = / \[paid\]$/.test(text); text = text.replace(/ \[paid\]$/, '');
      const value = { text: tight(esc(text.split(' → ')[0])), paid };
      if (key === 'item') { const i = text.indexOf('. '); value.name = esc(text.slice(0, i)); value.rest = tight(esc(text.slice(i + 2))); }
      const at = sub ?? sec;
      if (['item', 'q', 'a', 'note', 'step'].includes(key)) (at[key] ??= []).push(value); else at[key] = value;
    }
  }
  return out;
}
