// Nessun video del sito lampeggia: l'app parla di luci che lampeggiano, e chi guarda può avere l'epilessia fotosensibile.
// La regola è quella delle WCAG (2.3.1) per i lampi generali: un lampo è una coppia di cambi opposti di luminanza di
// almeno 0,1, con il valore scuro sotto 0,8. Al massimo tre lampi in un secondo.
// Più severo delle WCAG sull'area: basta un riquadro di 1/64 dell'immagine. Non misura i lampi di rosso saturo.
// Serve ffmpeg. Le animazioni CSS si controllano nel browser (tests/pagine.spec.ts).
import { execFileSync, spawnSync } from 'node:child_process';
import { readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const FPS = 30, GRID = 8, MAX = 3;
const linear = (v) => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };

/** Il massimo numero di lampi in un secondo, su tutti i riquadri del video. */
export function worstFlashes(file) {
  const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-an', '-vf', `fps=${FPS},scale=${GRID}:${GRID}:flags=area,format=rgb24`, '-f', 'rawvideo', '-'], { maxBuffer: 1 << 30 });
  const cells = GRID * GRID, frames = Math.floor(raw.length / (cells * 3));
  if (!frames) throw new Error(`${file}: nessun fotogramma letto`);
  let worst = 0;
  for (let c = 0; c < cells; c++) {
    const turns = [];           // i fotogrammi in cui un cambio di almeno 0,1 ha invertito la direzione
    let low = Infinity, high = -Infinity, dir = 0;
    for (let f = 0; f < frames; f++) {
      const o = (f * cells + c) * 3;
      const y = 0.2126 * linear(raw[o]) + 0.7152 * linear(raw[o + 1]) + 0.0722 * linear(raw[o + 2]);
      low = Math.min(low, y); high = Math.max(high, y);
      if (dir <= 0 && y - low >= 0.1 && low < 0.8) { turns.push(f); dir = 1; high = y; low = y; }
      else if (dir >= 0 && high - y >= 0.1 && y < 0.8) { turns.push(f); dir = -1; low = y; high = y; }
      else if (dir === 1) low = high; else if (dir === -1) high = low;
    }
    for (let i = 0; i < turns.length; i++) {
      let n = 0; while (i + n < turns.length && turns[i + n] - turns[i] < FPS) n++;
      worst = Math.max(worst, Math.floor(n / 2));
    }
  }
  return worst;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (spawnSync('ffmpeg', ['-version']).error) { console.error('ffmpeg non c\'è: serve per controllare i video.'); process.exit(1); }
  const files = process.argv.slice(2).filter(existsSync)
    .flatMap((d) => readdirSync(d, { recursive: true }).map((f) => join(d, f))).filter((f) => /\.(mp4|webm|mov|m4v|gif|apng)$/i.test(f));
  let bad = 0;
  for (const f of files) {
    const n = worstFlashes(f);
    if (n > MAX) { bad++; console.error(`${f}: ${n} lampi in un secondo, al massimo ${MAX}`); }
  }
  if (bad) process.exit(1);
  console.log(`${files.length} video controllati: nessuno lampeggia.`);
}
