import { leggi, type Pagina } from './formato';

const FILE = import.meta.glob<string>('../testi/*/*.md', { query: '?raw', import: 'default', eager: true });

export function testi(locale: string, pagina: string): Pagina {
  const md = FILE[`../testi/${locale}/${pagina}.md`];
  if (!md) throw new Error(`mancano i testi di ${pagina} in ${locale}`);
  return leggi(`${locale}/${pagina}`, md);
}
