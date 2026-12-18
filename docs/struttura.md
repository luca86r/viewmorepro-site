# Struttura del sito

Proposta del 18-12-2026, passo 1 del percorso (#3). Aggiornata lo stesso giorno dopo la revisione di marketing (#10). Approvata da Luca (PR #11).

## L'idea

Ogni iPhone ha già una torcia nel Centro di Controllo. Il sito deve quindi rispondere a una sola domanda: **perché installarne un'altra?** La risposta è che questa reagisce a come tieni il telefono. La home la mostra; le altre pagine rispondono a chi cerca una cosa precisa.

## Mappa

| pagina | indirizzo | a chi parla | che cosa deve ottenere |
|---|---|---|---|
| Home | `/en/` | chi arriva da un link o cerca il nome | far vedere il gesto e portare al download |
| Automatismi | `/en/automatic-flashlight/` | chi vuole una torcia che si accende da sola | spiegare i gesti, far desiderare le modalità a pagamento |
| Morse | `/en/morse-code-flashlight/` | chi cerca una torcia che trasmette in Morse | download da ricerca |
| Corsa | `/en/running-light/` | chi corre o cammina al buio | download e acquisto di Sport, che è a pagamento: si dice vicino al primo badge |
| Apple Watch | `/en/apple-watch-flashlight/` | chi ha l'orologio | download da ricerca |
| Assistenza | `/en/support/` | chi ha già l'app | risposte, acquisti e ripristino, passaggio dalla 2.5, contatto |
| Privacy | `/en/privacy/` | utenti e Apple | l'indirizzo che lo store richiede |
| 404 | | chi sbaglia indirizzo | riportare alla home |

Luce dallo schermo, Strobo, Onda e SOS stanno nella home: da soli non reggono una pagina. Si aggiungono se le ricerche lo giustificano.

Niente blog: andrebbe alimentato, e uno fermo toglie fiducia.

## Prezzi e pubblicità

- **Nessuna cifra e nessuna pagina dedicata.** Distoglierebbe dal gesto e aggiungerebbe un passo prima del download. I prezzi li mostra già lo store, nella valuta giusta.
- **La pubblicità non compare nelle pagine promozionali.** Se ne parla in Assistenza, a chi chiede come toglierla, e nella privacy.
- **Un'etichetta discreta** accanto alle modalità a pagamento, uguale ovunque («Optional in-app purchase»). La forma si sceglie con la grafica (#10).
- Non si scrive mai «all features free» o «no ads», e nessuna modalità a pagamento si presenta come inclusa.

## Modelli di pagina

1. **Home**: il gesto in video, gli automatismi, i cinque tipi di luce, la luce dallo schermo, corsa, orologio, chi c'è dietro l'app, download. Il gesto mostrato è «Raise to Turn On», che è gratis.
2. **Funzione** (Automatismi, Morse, Corsa, Apple Watch): promessa, dimostrazione vera, come si usa, limiti detti con chiarezza, download, rimando a una pagina vicina.
3. **Servizio** (Assistenza, Privacy, 404): testo semplice.

## Percorsi verso il download

- **Da iPhone:** il badge dell'App Store nel primo schermo e in fondo a ogni pagina, più il banner di sistema di Safari (un meta tag, senza cookie).
- **Da computer:** accanto al badge un codice QR, perché l'app si installa sul telefono.
- **Da una funzione a pagamento:** il link porta comunque al download. L'acquisto avviene nell'app, dove il prezzo è quello del Paese di chi compra.
- **Token:** uno per pagina e posizione, per esempio `en-home-top`, `en-home-end`, `en-morse-qr`. Per attribuire i download serve anche il token del fornitore (`pt`), da App Store Connect.

Nel menu: Automatismi, Morse, Corsa, Apple Watch e il pulsante di download. Assistenza e Privacy stanno nel piè di pagina.

## Testi del passo 2

Home, Automatismi e Corsa: contengono la promessa, la differenza e la pagina più legata a un acquisto. Le altre dopo la scelta grafica.

## Limiti

Sono in `fatti.md`. Il più importante: gli automatismi funzionano **con l'app aperta**. Si dice accanto alla promessa in Automatismi, e in breve nella home. Quanto la home può promettere dipende da luca86r/viewmorepro#83.
