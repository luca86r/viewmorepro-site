// Le misure che girano nella pagina. Sono funzioni intere, senza riferimenti esterni: Playwright le porta nel browser.

/** Ciò che sporge: una sezione il cui contenuto esce dal fondo, o un blocco che scende sopra quello che lo segue.
 *  Un'area che si sovrappone di proposito porta `data-overlap`. */
export function overlaps(): string[] {
  const out: string[] = [];
  const seen = (e: Element) => { const c = getComputedStyle(e); return c.display !== 'none' && c.visibility !== 'hidden' && c.position !== 'fixed' && c.position !== 'absolute'; };
  const name = (e: Element) => e.id ? `#${e.id}` : `${e.tagName.toLowerCase()}${e.classList.length ? `.${e.classList[0]}` : ''}`;
  const low = (e: Element): number => {
    let b = e.getBoundingClientRect().bottom;
    if (getComputedStyle(e).overflowY !== 'visible') return b;
    for (const k of e.children) { if (!seen(k)) continue; const r = k.getBoundingClientRect(); if (r.width && r.height) b = Math.max(b, low(k)); }
    return b;
  };
  for (const s of document.querySelectorAll('main > *, body > header, body > footer')) {
    const bottom = s.getBoundingClientRect().bottom, lowest = low(s);
    if (lowest > bottom + 1) out.push(`${name(s)} sborda di ${Math.round(lowest - bottom)} px`);
    for (const p of [s, ...s.querySelectorAll('*')]) {
      if (p.closest('[data-overlap], svg') || getComputedStyle(p).overflow !== 'visible') continue;
      const kids = [...p.children].filter((k) => seen(k) && k.getBoundingClientRect().height > 0);
      for (const A of kids) for (const B of kids) {
        if (A === B) continue;
        const a = A.getBoundingClientRect(), b = B.getBoundingClientRect();
        if (!(b.top >= a.top + 1) || a.right <= b.left + 1 || b.right <= a.left + 1) continue;
        const la = low(A);
        if (la > b.top + 2) out.push(`${name(s)}: ${name(A)} su ${name(B)} di ${Math.round(la - b.top)} px`);
      }
    }
  }
  return [...new Set(out)];
}

/** Le animazioni che si ripetono più di tre volte al secondo: sarebbero un lampeggio. */
export function fastLoops(): string[] {
  return document.getAnimations().flatMap((a) => {
    const t = a.effect?.getComputedTiming();
    if (!t || (t.iterations ?? 1) <= 1 || typeof t.duration !== 'number') return [];
    const cycle = t.duration * (t.direction?.startsWith('alternate') ? 2 : 1);
    return cycle > 0 && cycle < 1000 / 3 ? [`${(a as CSSAnimation).animationName ?? 'animazione'}: un ciclo ogni ${Math.round(cycle)} ms`] : [];
  });
}
