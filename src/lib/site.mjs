// I valori del sito in un posto solo: li leggono le pagine, la configurazione e i controlli.

/** Le lingue pubblicate, in ordine (#9). Una lingua entra qui quando le sue pagine sono approvate. */
export const LOCALES = ['en'];
export const RTL = ['ar'];

/** Le pagine e il loro indirizzo dopo la lingua. Il nome va anche nei token dell'App Store. */
export const PAGES = {
  home: '',
  automatic: 'automatic-flashlight/',
  morse: 'morse-code-flashlight/',
  running: 'running-light/',
  watch: 'apple-watch-flashlight/',
  support: 'support/',
};

export const APP_ID = '409121888';
/** Il token del fornitore per le campagne: da confermare in App Store Connect prima di pubblicare (#12). */
export const PROVIDER = '408708';
export const CONTACT = 'viewmore@lucarubin.com';

/** Falso finché la 3.0 non è sullo store: i motori di ricerca restano fuori. */
export const LIVE = false;

/** Il link all'App Store di una posizione: `ct` dice da quale lingua, pagina e punto arriva il download. */
export const storeUrl = (ct) => `https://apps.apple.com/app/apple-store/id${APP_ID}?pt=${PROVIDER}&ct=${ct}&mt=8`;

/** Le posizioni con un codice QR, una per pagina promozionale: `<lingua>-<pagina>-qr`. */
export const QR_CODES = LOCALES.flatMap((l) => ['home', 'automatic', 'morse', 'running', 'watch'].map((p) => `${l}-${p}-qr`));
