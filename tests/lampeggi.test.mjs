// Il controllo positivo dei video: uno che lampeggia deve risultare rosso, uno tranquillo no.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { worstFlashes } from '../scripts/lampeggi.mjs';

const dir = mkdtempSync(join(tmpdir(), 'vm-'));
// un quadrato bianco su nero che si accende `hz` volte al secondo, per tre secondi
const video = (name, hz, size = 320) => {
  const out = join(dir, name);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'color=black:s=320x320:r=60:d=3', '-vf',
    `drawbox=x=0:y=0:w=${size}:h=${size}:color=white:t=fill:enable='lt(mod(t,${1 / hz}),${1 / hz / 2})'`, '-c:v', 'mpeg4', '-q:v', '2', out]);
  return out;
};
test('cinque lampi al secondo: rosso', () => assert.ok(worstFlashes(video('a.mp4', 5)) > 3));
test('cinque lampi in un angolo: rosso', () => assert.ok(worstFlashes(video('b.mp4', 5, 40)) > 3));
test('un lampo al secondo passa', () => assert.ok(worstFlashes(video('c.mp4', 1)) <= 3));
test('due lampi al secondo, come Sport, passano', () => assert.ok(worstFlashes(video('d.mp4', 2)) <= 3));
