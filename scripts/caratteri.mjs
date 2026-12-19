// I caratteri per arabo e hindi, ritagliati da Noto Sans (licenza in src/caratteri/OFL.txt): stretto e nero per i titoli,
// come Barlow Condensed, e normale per il testo. Il risultato è già in src/caratteri/: si rilancia solo per cambiarli, con
//   npm i --no-save subset-font@2.10.0 @fontsource-variable/noto-sans-arabic@5.3.1 @fontsource-variable/noto-sans-devanagari@5.3.2
import { readFileSync, writeFileSync } from 'node:fs';
import subset from 'subset-font';

const at = (p) => new URL(`../${p}`, import.meta.url);
const segni = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => String.fromCodePoint(a + i)).join('');
const LINGUE = { ar: ['arabic', segni(0x600, 0x6ff)], hi: ['devanagari', segni(0x900, 0x97f) + '\u200c\u200d₹◌'] };
const TAGLI = { titoli: { wght: 700, wdth: 75 }, testo: { wght: { min: 400, max: 600, default: 400 }, wdth: 100 } };

for (const [l, [nome, text]] of Object.entries(LINGUE)) for (const [taglio, variationAxes] of Object.entries(TAGLI)) {
  const intero = readFileSync(at(`node_modules/@fontsource-variable/noto-sans-${nome}/files/noto-sans-${nome}-${nome}-wdth-normal.woff2`));
  writeFileSync(at(`src/caratteri/${l}-${taglio}.woff2`), await subset(intero, text, { targetFormat: 'woff2', variationAxes }));
}
