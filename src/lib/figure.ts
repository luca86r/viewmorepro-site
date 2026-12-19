// I gesti come figure: un telefono visto di profilo o di spalle, mai la sua interfaccia. Le colora
// il foglio di stile: p telefono, l luce, t terreno, k tasca, c fotocamera.
const back = (extra = '', lit = false, at = '') => `<g ${at}><rect class="p" x="85" y="30" width="70" height="140" rx="15"/><circle class="c${lit ? ' lit' : ''}" cx="104" cy="50" r="7"/>${extra}</g>`;
const halo = (x: number, y: number, r = 44) => `<circle class="l" cx="${x}" cy="${y}" r="${r}"/>`;
const side = (deg: number, lit: boolean) => `<g transform="rotate(${deg} 108 108)">${lit ? '<path class="l" d="M116 58 L205 24 L205 104 Z"/>' : ''}<rect class="p" x="100" y="42" width="17" height="130" rx="8"/></g>`;
const POCKET = '<path class="k" d="M58 84H182V160Q182 192 150 192H90Q58 192 58 160Z"/><path class="s" d="M69 96V158Q69 181 92 181H148Q171 181 171 158V96"/>';
const watch = '<path class="k" d="M186 138h28l-4 -20h-20zM186 176h28l-4 20h-20z"/><rect class="p" x="178" y="136" width="44" height="42" rx="12"/>';
const FIG = {
  'Raise to Turn On': {
    off: '<path class="t" d="M20 168H220"/><rect class="p" x="55" y="148" width="130" height="17" rx="8"/>',
    on: `<path class="t" d="M20 190H220"/>${side(22, true)}`,
  },
  'Tilt to Turn On': {
    off: `<path class="t" d="M20 190H220"/>${side(0, false)}`,
    on: `<path class="t" d="M20 190H220"/>${side(48, true)}`,
  },
  'Shake to Turn On': {
    off: `${back()}<path class="a" d="M62 70q-16 30 0 60M178 70q16 30 0 60"/>`,
    on: `${halo(104, 50)}${back('', true)}<path class="a" d="M62 70q-16 30 0 60M178 70q16 30 0 60"/>`,
  },
  'Cover to Turn Off': {
    off: `${POCKET}<rect class="h" x="96" y="98" width="48" height="76" rx="10"/>`,
    on: `${halo(109, 41, 37)}${back('', true, 'transform="translate(38.4 4) scale(.68)"')}${POCKET}`,
  },
  'Straighten to Turn On': {
    off: back('', false, 'transform="rotate(90 120 100)"'),
    on: `${halo(104, 50)}${back('', true)}`,
  },
  'Brighter Sideways': {
    off: `${halo(104, 50, 35)}${back('', true)}`,
    on: `${halo(170, 84, 62)}${back('', true, 'transform="rotate(90 120 100)"')}`,
  },
  // L'iPhone appoggiato su una mensola e l'orologio al polso.
  Shelf: {
    off: `<path class="t" d="M22 40V176H136"/><g transform="translate(-52 2)">${side(-8, false)}</g>${watch}`,
    on: `<path class="t" d="M22 40V176H136"/><g transform="translate(-52 2)">${side(-8, true)}</g>${watch}`,
  },
};
export type Figura = keyof typeof FIG;
export const fig = (name: Figura, state: 'off' | 'on', box = '0 0 240 200') => `<svg class="fig ${state}" viewBox="${box}" aria-hidden="true">${FIG[name][state]}</svg>`;

// I cinque tipi di luce nel tempo: un secondo e mezzo circa di luce, disegnato e fermo. Niente lampeggia.
const bars = (list: number[][], unit: number) => { let x = 0, out = ''; for (const [on = 0, off = 0] of list) { out += `<rect class="b" x="${x * unit}" y="8" width="${Math.max(on * unit, 2)}" height="24"/>`; x += on + off; } return out; };
const DOT = [1, 1], DASH = [3, 1], code = (s: string) => s.split(' ').flatMap((w) => { const l = [...w].map((c) => [...(c === '-' ? DASH : DOT)]); l.at(-1)![1] = 3; return l; });
const LIGHT = {
  Steady: '<rect class="b" x="0" y="8" width="300" height="24"/>',
  Strobe: bars(Array(12).fill([0.35, 2.15]), 10),
  Pulse: `<path class="b" d="M0 32 ${Array.from({ length: 5 }, (_, i) => `C${i * 60 + 15} 32 ${i * 60 + 18} 8 ${i * 60 + 30} 8 S${i * 60 + 45} 32 ${i * 60 + 60} 32`).join(' ')}Z"/>`,
  SOS: bars(code('... --- ...'), 10),
  Morse: bars(code('.-.. .. --. ....'), 8.4),
};
export type Luce = keyof typeof LIGHT;
export const pattern = (name: Luce) => `<svg class="pattern" viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true">${LIGHT[name]}</svg>`;

// L'ordine in cui i testi elencano gesti e luci: le figure seguono la posizione, non il nome, che cambia con la lingua.
export const GESTI: Figura[] = ['Raise to Turn On', 'Tilt to Turn On', 'Shake to Turn On', 'Cover to Turn Off', 'Straighten to Turn On'];
export const LUCI: Luce[] = ['Steady', 'Strobe', 'Pulse', 'SOS', 'Morse'];
