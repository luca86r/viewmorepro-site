# viewmorepro-site

Il sito di ViewMore Pro, in Astro. Decisioni e sequenza sono in [`docs/percorso.md`](docs/percorso.md), la scaletta nell'[issue #2](https://github.com/luca86r/viewmorepro-site/issues/2).

```
npm ci
npm run dev                          # il sito in locale
npm run build && npm run controlla   # costruzione e controlli
npm run prove                        # le prove dei controlli
```

- `src/testi/<lingua>/` i testi, un file per pagina ([formato](src/testi/README.md))
- `src/catture/<lingua>/` le catture vere dell'app: per aggiornarne una si sostituisce il file
- `src/badge/` il badge dell'App Store, dal sito di Apple; in hindi Apple non lo offre e si usa quello inglese
- `src/caratteri/` i caratteri di arabo e hindi, scaricati solo in quelle pagine (`scripts/caratteri.mjs`)
- `src/pagine/` e `src/components/` i modelli di pagina e i pezzi comuni; `src/styles.css` la grafica
- `src/lib/site.mjs` lingue, pagine, link all'App Store e l'interruttore dell'uscita (`LIVE`)

Le foto di ogni pagina si scaricano dai controlli di ogni pull request, in «foto».
