// Gli stessi caratteri che l'app trasmette (docs/fatti.md): la larghezza intera delle tastiere
// asiatiche diventa normale, gli accenti cadono, alcune lettere si sciolgono, gli altri alfabeti si saltano.
const SCIOLTE: Record<string, string> = { Æ: 'AE', Ø: 'OE', Œ: 'OE', Ł: 'L', Đ: 'D' };
const CODE = new Map('A.- B-... C-.-. D-.. E. F..-. G--. H.... I.. J.--- K-.- L.-.. M-- N-. O--- P.--. Q--.- R.-. S... T- U..- V...- W.-- X-..- Y-.-- Z--.. 0----- 1.---- 2..--- 3...-- 4....- 5..... 6-.... 7--... 8---.. 9----. ..-.-.- ,--..-- ?..--.. !-.-.-- /-..-. @.--.-. =-...- +.-.-.'.split(' ').map((s) => [s[0]!, s.slice(1)]));

const normale = (s: string) => s.replace(/[\uFF01-\uFF5E]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).replace(/\u3000/g, ' ');

/** I caratteri da disegnare, con i loro punti e linee; lo spazio non ne ha. */
export const segni = (testo: string) => [...normale(testo).normalize('NFD').replace(/\p{M}/gu, '').toUpperCase().replace(/[ÆØŒŁĐ]/g, (c) => SCIOLTE[c]!)]
  .filter((c) => c === ' ' || CODE.has(c)).map((char) => ({ char, code: CODE.get(char) ?? '' }));
