# Percorso del sito di ViewMore Pro

Scritto il 18-12-2026. Si rilegge prima di ogni passo e si aggiorna, con data e issue, quando una decisione cambia l'approccio.

## Decisioni

Prese da Luca il 18-12-2026.

- **Scopo.** Il sito è promozionale: ogni testo e ogni pagina si giudicano su quanto aiutano download e ricavi.
- **Versione.** Si racconta la 3.0. Si lavora da subito e si pubblica quando la 3.0 è sullo store.
- **Misure.** Niente statistiche, cookie o banner. I download si misurano in App Store Connect, con un token di campagna (`ct`) per ogni posizione dei link.
- **Tecnica.** Astro, sito statico su GitHub Pages, controlli a ogni pull request, pubblicazione automatica all'unione in `master`.
- **Lingue.** Si scrive e si approva in inglese, poi si traduce nelle lingue più diffuse al mondo fra quelle che l'app parla, non in tutte e 45. Prima inglese, spagnolo, tedesco, francese, portoghese (Brasile) e italiano; poi giapponese, cinese semplificato, arabo e hindi (#9).
- **Prezzi e pubblicità.** Nessuna cifra, niente pubblicità nelle pagine promozionali, un'indicazione accanto alle modalità a pagamento, la cui forma si sceglie con la grafica (#10).
- **Grafica.** «Il foglietto» (B): il grigio, il nero, l'arancio e il tratto spesso dell'icona, ogni gesto come coppia spento e acceso. Nella prima schermata, dietro il telefono, la luce della «Parete» (A). L'indicazione degli acquisti è una targhetta (#5).
- **Indirizzo.** `viewmore.lucarubin.com`.
- **Contatto.** In Assistenza si scrive a `viewmore@lucarubin.com`, lo stesso indirizzo dell'app (19-12-2026, #6).
- **Grafica e testi di tutte le pagine** approvati il 19-12-2026 (PR #16). Il prototipo del design è nella storia di git, commit `84a7f3c`, cartella `design/sito`.
- **Traduzioni** in spagnolo, tedesco, francese, portoghese (Brasile) e italiano approvate il 19-12-2026 (PR #19, #18); in giapponese, cinese semplificato, arabo e hindi lo stesso giorno (PR #22, #18).
- **Privacy.** Il sito ospita anche la pagina sulla privacy che serve all'app (#8).
- **Repository pubblico.** Niente dati di vendita in documenti e issue.

## Sequenza

Struttura, testi e scelta grafica si fermano finché Luca non li approva. Ciò che è già chiaro procede senza aspettare.

1. **Struttura:** mappa del sito, modelli di pagina, percorsi verso il download (`struttura.md`).
2. **Testi in inglese** delle pagine più importanti, prima della grafica.
3. **Tre impianti grafici** davvero diversi, sulle stesse pagine con i testi approvati, affiancati a desktop e su iPhone. Luca sceglie guardandoli.
4. **Estensione** dell'impianto scelto a tutti i modelli di pagina.
5. **Implementazione:** Astro porta un design approvato, non lo inventa. DNS e SEO si fanno qui.

## Principi

### Testi
- Prima la **scheda dei fatti**, verificata sull'app. È un limite, non un elenco di cose da dire.
- Niente di inventato: nessuna recensione, cifra o testimonianza falsa.
- Ogni testo passa da un revisore di marketing indipendente, che riceve testo, percorso e scheda dei fatti, non la conversazione. Giudica le pagine nel loro insieme e segnala ciò che manca.
- Ogni correzione che afferma un fatto si verifica alla fonte prima di accoglierla.
- A Luca arriva il testo già rivisto, con le osservazioni accolte, quelle respinte e il perché.

### Design
- Ogni insieme di pagine passa da un revisore di design indipendente, che riceve le catture delle pagine vere a desktop e su iPhone, il percorso e l'obiettivo. Luca riceve l'elenco delle osservazioni.
- I controlli automatici verificano regole, non la qualità.
- L'app si mostra con catture e video veri, prodotti nel repository dell'app. Ogni cattura ha un nome stabile e si sostituisce senza toccare il layout.

### Traduzioni
- Si traduce solo un testo inglese approvato.
- Ogni lingua ha un revisore che non ha tradotto. Riceve l'originale, la posizione di ogni testo, i testi dell'app in quella lingua e il glossario. Per ogni testo restituisce esito, retrotraduzione e correzione.
- I termini di iOS vengono da iOS, i nomi delle funzioni dall'app e dalla scheda dello store.

### Verifica
- Ogni modifica si controlla con la costruzione del sito, i controlli automatici e le foto delle pagine a più larghezze, guardate davvero.

### Tracciamento
- L'issue #2, fissata in cima, contiene la sequenza, con i passi come sotto-issue.
- Le decisioni aperte hanno l'etichetta `attende-luca` e una sezione «Domande per Luca», con la raccomandazione.
- Commit in italiano. Nessuna firma o attribuzione in commit, PR, issue o file.

## Fonti

Nel repository dell'app (`../viewmorepro`): `CLAUDE.md`, `design/regole.md`, `design/glossario.md`, `design/rinnovo/`, `design/scheda/`, `openspec/specs/`, `fastlane/metadata/`. Se una regola e un testo dello store si contraddicono, si controlla il codice.

Il nome è **ViewMore Pro**, come nell'app e sullo store.
