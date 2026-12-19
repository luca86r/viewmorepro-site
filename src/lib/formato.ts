// Il formato dei testi (src/testi): una riga per testo, con la sua posizione fra parentesi quadre.
// Una posizione che manca ferma la costruzione: così una traduzione incompleta non esce.
import { loadDefaultJapaneseParser } from 'budoux';

export interface Riga { text: string; paid: boolean; name: string; rest: string }

// Apostrofi e virgolette tipografici (l'arabo tiene quelle dritte, come l'app); nomi e coppie che non vanno spezzati a capo.
const rifinisci = (s: string) => (/\p{Script=Arabic}/u.test(s) ? s : s.replace(/"([^"]+)"/g, '“$1”'))
  .replace(/(\w)'(\w)/g, '$1’$2').replaceAll("'", '’')
  .replace(/ViewMore Pro|App Store|Apple Watch|(?:iOS|watchOS|versi[oó]ne?|version|versão) \d+/gi, (m) => m.replace(' ', '\u00a0'))
  .replace(/(?<=\p{L})-(?=\p{L}{1,4}(?!\p{L}))/gu, '-\u2060');   // in-app, Reprenez-le, Pegue-o

// Giapponese e cinese non hanno spazi: nei titoli, uno spazio invisibile fra un gruppo di parole e l'altro dice dove si può
// andare a capo (il foglio di stile lo vieta altrove).
const ja = loadDefaultJapaneseParser(), zh = new Intl.Segmenter('zh-Hans', { granularity: 'word' });
const FRASI: Record<string, (s: string) => string> = {
  ja: (s) => ja.parse(s).join('\u200b'),
  'zh-Hans': (s) => [...zh.segment(s)].map((x, i) => (i && x.isWordLike ? '\u200b' : '') + x.segment).join(''),
};
const TITOLI = ['h1', 'h2', 'q', 'qr', 'hidden', 'seen'];

/** Senza i segni invisibili, per i motori di ricerca e le anteprime. */
export const piano = (s: string) => s.replaceAll('\u2060', '').replaceAll('\u00a0', ' ');

function riga(grezzo: string, chiave = '', lingua = ''): Riga {
  const frasi = FRASI[lingua] ?? ((s: string) => s);
  const paid = / \[paid\]$/.test(grezzo);
  const text = rifinisci(grezzo.replace(/ \[paid\]$/, '').split(' → ')[0]!);   // dopo la freccia c'è la destinazione, per chi legge il file
  const [, name = text, rest = ''] = text.match(/^(.+?)(?:\. |。|। )(.+)$/) ?? [];
  return { text: TITOLI.includes(chiave) ? frasi(text) : text, paid, name: frasi(name), rest };
}

export class Sezione {
  righe = new Map<string, Riga[]>();
  voci: Sezione[] = [];
  nome: string;
  titolo: Riga;
  constructor(nome: string, lingua = '') { this.nome = nome; this.titolo = riga(nome, 'h2', lingua); }
  has(k: string) { return this.righe.has(k); }
  all(k: string): Riga[] { return this.righe.get(k) ?? []; }
  one(k: string): Riga {
    const r = this.righe.get(k)?.[0];
    if (!r) throw new Error(`manca il testo [${k}] in «${this.nome}»`);
    return r;
  }
  t(k: string) { return this.one(k).text; }
}

export class Pagina {
  nome: string;
  testa: Sezione;
  sezioni = new Map<string, Sezione>();
  constructor(nome: string) { this.nome = nome; this.testa = new Sezione(nome); }
  s(k: string): Sezione {
    const s = this.sezioni.get(k);
    if (!s) throw new Error(`manca la sezione «${k}» in ${this.nome}`);
    return s;
  }
}

export function leggi(nome: string, md: string): Pagina {
  const p = new Pagina(nome), lingua = nome.split('/')[0]!;
  let sezione = p.testa, qui = p.testa;
  for (const l of md.split('\n')) {
    const sopra = l.match(/^## (.+)/), sotto = l.match(/^### (.+)/), testo = l.match(/^\[([\w-]+)\] (.+)$/);
    if (sopra) { qui = sezione = new Sezione(sopra[1]!); p.sezioni.set(sopra[1]!, sezione); }
    else if (sotto) { qui = new Sezione(sotto[1]!, lingua); sezione.voci.push(qui); }
    else if (testo) qui.righe.set(testo[1]!, [...qui.all(testo[1]!), riga(testo[2]!, testo[1]!, lingua)]);
  }
  return p;
}
