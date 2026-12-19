// Il formato dei testi (src/testi): una riga per testo, con la sua posizione fra parentesi quadre.
// Una posizione che manca ferma la costruzione: così una traduzione incompleta non esce.
export interface Riga { text: string; paid: boolean; name: string; rest: string }

// Apostrofi e virgolette tipografici; nomi e coppie che non vanno spezzati a capo.
const rifinisci = (s: string) => s
  .replace(/(\w)'(\w)/g, '$1’$2').replaceAll("'", '’').replace(/"([^"]+)"/g, '“$1”')
  .replace(/ViewMore Pro|App Store|Apple Watch|(?:iOS|watchOS|versi[oó]ne?|version|versão) \d+/gi, (m) => m.replace(' ', '\u00a0'))
  .replace(/(?<=\p{L})-(?=\p{L}{1,4}(?!\p{L}))/gu, '-\u2060');   // in-app, Reprenez-le, Pegue-o

/** Senza i segni invisibili, per i motori di ricerca e le anteprime. */
export const piano = (s: string) => s.replaceAll('\u2060', '').replaceAll('\u00a0', ' ');

function riga(grezzo: string): Riga {
  const paid = / \[paid\]$/.test(grezzo);
  const text = rifinisci(grezzo.replace(/ \[paid\]$/, '').split(' → ')[0]!);   // dopo la freccia c'è la destinazione, per chi legge il file
  const [, name = text, rest = ''] = text.match(/^(.+?)(?:\. |。|। )(.+)$/) ?? [];
  return { text, paid, name, rest };
}

export class Sezione {
  righe = new Map<string, Riga[]>();
  voci: Sezione[] = [];
  nome: string;
  titolo: Riga;
  constructor(nome: string) { this.nome = nome; this.titolo = riga(nome); }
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
  const p = new Pagina(nome);
  let sezione = p.testa, qui = p.testa;
  for (const l of md.split('\n')) {
    const sopra = l.match(/^## (.+)/), sotto = l.match(/^### (.+)/), testo = l.match(/^\[([\w-]+)\] (.+)$/);
    if (sopra) { qui = sezione = new Sezione(sopra[1]!); p.sezioni.set(sopra[1]!, sezione); }
    else if (sotto) { qui = new Sezione(sotto[1]!); sezione.voci.push(qui); }
    else if (testo) qui.righe.set(testo[1]!, [...qui.all(testo[1]!), riga(testo[2]!)]);
  }
  return p;
}
