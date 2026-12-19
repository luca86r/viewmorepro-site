// Ogni traduzione ha le stesse righe dell'inglese, nello stesso ordine: posizione, targhetta e destinazione dei link.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const DIR = new URL('../src/testi/', import.meta.url);
const scheletro = (file) => readFileSync(new URL(file, DIR), 'utf8').split('\n').flatMap((l) => {
  if (/^## /.test(l)) return [l];
  const key = l.match(/^(###|\[[\w-]+\]) ./)?.[1];
  return key ? [[key, / \[paid\]$/.test(l) && 'paid', l.split(' → ')[1]].filter(Boolean).join(' ')] : [];
});
const lingue = readdirSync(DIR, { withFileTypes: true }).filter((d) => d.isDirectory() && d.name !== 'en').map((d) => d.name);
for (const l of lingue) for (const f of readdirSync(new URL('en/', DIR)))
  test(`${l}/${f}`, () => assert.deepEqual(scheletro(`${l}/${f}`), scheletro(`en/${f}`)));
