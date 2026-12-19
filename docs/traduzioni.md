# Tradurre il sito

Per chi traduce e per chi rivede: due persone o agenti diversi. Il formato dei file è in `src/testi/README.md`.

## Che cosa si legge

- `src/testi/en/*.md`: l'originale approvato. Se qualcosa non torna, si segnala e non si corregge nella traduzione.
- `docs/fatti.md`: il limite di ciò che si può affermare.
- **Il fascicolo della lingua:** tutti i testi dell'app e la scheda dello store in quella lingua.
- `../viewmorepro/design/glossario.md` (che cosa vuol dire ogni parola dell'app) e `../viewmorepro/design/lingue/termini-sistema.json` (le parole di iOS).

## Regole

1. **Non è una traduzione alla lettera.** È un sito che deve far scaricare un'app: il testo si legge come scritto in quella lingua, con lo stesso significato e lo stesso tono dell'originale. Frasi brevi, parole semplici, niente entusiasmo pubblicitario.
2. **Nessuna affermazione in più o in meno.** Valgono i limiti («con l'app aperta», «un acquisto facoltativo») e gli avvisi sull'epilessia, interi.
3. **I nomi delle modalità e dei comandi sono quelli dell'app, identici**, maiuscole comprese: chi legge li cerca sullo schermo. Lo stesso per le parole di iOS.
4. **La forma di cortesia è quella dell'app.**
5. **I titoli sono grandi e stretti.** `h1` e `h2` devono essere brevi quanto l'inglese, al massimo un quarto in più. Un titolo di due frasi resta di due frasi, perché ognuna va a capo. Anche le voci del menu (`comuni.md`) sono di una o due parole.
6. **`title` e `description` servono a farsi trovare:** si usano le parole che in quella lingua si cercano davvero per una torcia. Circa 60 caratteri il titolo, 155 la descrizione.
7. **Non si traducono:** ViewMore Pro, App Store, Apple Watch, Digital Crown se l'app la lascia così, SOS, Morse, indirizzi. In `comuni.md` il testo alternativo con HELLO resta HELLO, perché è ciò che si vede nella cattura.
8. **Virgolette, apostrofi e spazi** sono quelli della lingua, già scritti nel file. Il francese mette lo spazio insecabile prima di `: ; ! ? %`.
9. **I nomi della versione 2.5** (Assistenza) erano tradotti solo in italiano: nelle altre lingue l'app li mostrava in inglese, e si lasciano in inglese.

10. **Giapponese, cinese, arabo, hindi:** l'app trasmette in Morse solo lettere latine e cifre. Dove l'inglese dice «scrivi un messaggio», la traduzione lo precisa (rōmaji, pinyin, lettere latine o inglesi).
11. **Giapponese e cinese:** i titoli vanno a capo solo fra le parole, e i punti li trova la costruzione (`src/lib/formato.ts`). Il titolo di `[item]` si chiude con `。`, in hindi con `। `.
12. **Arabo:** virgolette dritte, come nell'app.

## Il formato, senza eccezioni

- Stessi file, stesse righe, stesso ordine dell'originale. Restano in inglese i titoli `## …` e le posizioni fra parentesi quadre, `[paid]` compreso.
- I titoli `### …` di `automatic-flashlight.md` si traducono, con `[paid]` dov'è.
- In `[item]` la prima frase è il titolo, chiuso da un punto e uno spazio: quel titolo non contiene altri punti.
- In fondo ai `[link]` resta `→` con la destinazione in italiano.
- Le righe `[video]`, `[photo]` e quella con «Non si pubblica» si copiano come sono.

## Che cosa restituisce chi rivede

Riceve l'originale e la traduzione, non le note di chi ha tradotto. Legge ogni riga nella sua posizione e, se serve, corregge il file. Restituisce:

- le righe cambiate: prima, dopo, perché;
- la retrotraduzione di titoli, pulsanti, avvisi e limiti;
- i dubbi che può sciogliere solo Luca, e i difetti trovati nell'inglese o nell'app.
