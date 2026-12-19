# Scheda dei fatti

Verificata il 18-12-2026 sul ramo `develop` dell'app (`1ec62b5`): spec in `openspec/specs/`, codice, `Config/`. È un **limite**, non un elenco di cose da dire: nessun testo afferma di più, ma un fatto non entra in pagina solo perché è vero. Si ricontrolla prima della pubblicazione.

I nomi inglesi sono quelli dell'app.

## Requisiti

- iPhone con iOS 17 o successivo. iPad con iOS 17 e **con il flash**: gli altri non possono installarla.
- Apple Watch con watchOS 10 o successivo.
- L'app parla 45 lingue.
- Sull'App Store dal 18-12-2010.

## Torcia

- Un tocco sul pulsante al centro accende e spegne, con «With the Button».
- La manopola attorno al pulsante regola la luminosità.
- Cinque tipi di luce, tutti gratuiti: Steady, Strobe (da 1 a 20 flash al secondo), Pulse, SOS, Morse.
- A ogni avvio la luce parte fissa, mai lampeggiante.
- L'interfaccia è sempre scura.

## Accensione automatica

| modalità | che cosa fa | |
|---|---|---|
| Raise to Turn On | spenta con il telefono disteso a schermo in su, accesa in ogni altra posizione | gratis |
| Tilt to Turn On | spenta con il telefono dritto, accesa in ogni altra posizione | a pagamento |
| Straighten to Turn On | spenta con il telefono girato di lato, accesa in ogni altra posizione | a pagamento |
| Shake to Turn On | una scossa accende, un'altra spegne | a pagamento |
| Cover to Turn Off | spenta con il sensore in alto coperto, accesa quando si scopre | a pagamento |

**Limiti**
- Funzionano **solo con l'app aperta in primo piano**. In secondo piano, o a schermo bloccato, iOS spegne il LED.
- Con un'accensione automatica lo schermo non si blocca da solo, nemmeno a luce spenta, senza limite di tempo, e consuma batteria. Corretto con luca86r/viewmorepro#83 (`d30b40a`, su `develop`), provato nella logica ma **non ancora su un dispositivo**.
- Alla prima apertura è attivo «With the Button»: il gesto va scelto, da Power. Nessun testo fa credere che funzioni da subito.
- Raise si spegne anche tenendo il telefono in piano in mano, schermo in su, entro circa 26° dall'orizzontale. Schermo in giù resta accesa.
- Cover usa il sensore di prossimità, che gli iPad non hanno.
- Con Raise, Tilt e Straighten il pulsante apre gli Automatismi, non accende e non spegne. Vietato «the button always works».
- Durante il Morse Raise, Tilt, Straighten e Cover sono sospese; con Shake una scossa trasmette o ferma.
- Uscendo dall'app o bloccando l'iPhone, la luce fissa si riaccende al ritorno; quelle che lampeggiano e Sport si fermano e non ripartono.
- Se la fotocamera è in uso o il telefono è caldo, il LED può non accendersi o essere più debole (limite di iOS).

## Luminosità automatica

- Brighter Sideways: gratis. Brighter Upright, Brighter When Flat: a pagamento.
- La luce segue l'inclinazione del telefono e non scende sotto il 10%.

## Morse

- Si scrive un messaggio, fino a 40 caratteri, e la torcia lo ripete in codice internazionale.
- Lettere latine, cifre e la punteggiatura `. , ? ! / @ = +`. I caratteri di altre scritture si saltano, e l'app lo dice.
- Gli accenti si tolgono («café» diventa CAFE). I caratteri a larghezza intera delle tastiere asiatiche («ＨＥＬＬＯ») si trasmettono come gli altri. Un messaggio cambiato durante la trasmissione entra alla ripetizione successiva. Il pulsante dice Send e Stop.
- Toccare un segno del dizionario lo fa lampeggiare una volta.
- Durante la trasmissione l'app evidenzia il carattere trasmesso.
- Dizionario dei segni, e decodifica di punti e linee **inseriti a mano**. Vietato far credere che legga i lampi con la fotocamera.

## Sport

- Due flash al secondo alla luminosità massima, per aiutare a farsi notare. Non illumina la strada. A pagamento.
- Lo schermo si spegne quando il sensore davanti è coperto; l'app resta aperta. Bloccare il telefono ferma Sport.
- Il LED è sul retro, accanto alla fotocamera: **in una tasca profonda non si vede**. Da provare in corsa prima di pubblicare la pagina.
- Vietato presentarla come dispositivo di sicurezza o promettere che eviti incidenti.

## Luce dallo schermo

- Tutto lo schermo diventa luce, alla luminosità massima, che torna com'era alla chiusura.
- Otto colori con nome (White, Warm White, Red, Orange, Yellow, Green, Blue, Violet) più il selettore di sistema.
- Color in Motion: il colore cambia muovendo il telefono. A pagamento.

## Apple Watch

- Comanda la torcia **dell'iPhone**: accende, spegne, cambia tipo di luce, regola la luminosità con la Digital Crown.
- Serve l'app aperta sull'iPhone; se non lo è, l'orologio dice come fare. Con «With the Button» e luce spenta l'iPhone si blocca come al solito, e da lì l'orologio non può più accendere la luce. L'orologio non fa luce da solo.
- Il Morse si scrive sull'iPhone e si avvia e ferma dall'orologio. In Strobe, toccando la frequenza, la Digital Crown regola quella.
- Con Raise, Tilt e Straighten l'orologio dice «Auto» e propone di passare al manuale. Con Shake e Cover accende e spegne. Con una luminosità automatica la Digital Crown propone il manuale. In Sport l'orologio può solo uscire.

## Acquisti e pubblicità

- L'app si scarica gratis. Contiene un banner nella schermata della torcia, e un annuncio a tutto schermo può comparire chiudendo una proposta d'acquisto.
- Nessuna pubblicità sopra la luce dallo schermo, lo Sport e i fogli, né durante una trasmissione Morse.
- Otto modalità si sbloccano una per una, con un acquisto unico, non un abbonamento. «Remove Ads» toglie la pubblicità. «Unlock All» sblocca tutto e la toglie.
- «Restore Purchases» è in fondo alle Impostazioni e in fondo a Extra Features.
- Se e come dirlo nel sito: issue #10.

## Passaggio dalla 2.5

- Le scelte si conservano, con i nomi nuovi; la luce parte comunque fissa. I prodotti sono gli stessi, quindi gli acquisti restano validi.
- Nomi: accensione Motion 1 → Raise, Motion 2 → Tilt, Rotation → Straighten, Proximity → Cover; luminosità Rotation → Sideways, Motion 1 → Upright, Motion 2 → When Flat. Il livello di luminosità non passa: riparte dal 70%.
- Con iOS 16 si resta sulla 2.5, che l'App Store continua a offrire.

## Sicurezza

- Strobe, Pulse, SOS, Morse, Sport e Color in Motion possono causare problemi a chi soffre di epilessia fotosensibile. È la frase dell'app, decisa da Luca, e il sito la usa uguale (Color in Motion cambia colore piano, non lampeggia). L'app avvisa la prima volta.
- Dove il sito le mostra serve l'avviso. Nessun video o animazione del sito lampeggia.

## Non si può dire

- «La più luminosa»: la luce è quella del LED dell'iPhone, uguale per ogni torcia.
- Widget, Centro di Controllo, tasto Azione: non esistono nella 3.0.
- Recensioni, voti, numero di utenti: non ci sono dati che li reggano.
