// I valori del sito in un posto solo: li leggono le pagine, la configurazione e i controlli.

/** Le lingue pubblicate, in ordine (#9). Una lingua entra qui quando le sue pagine sono approvate. */
export const LOCALES = ['en'];
export const RTL = ['ar'];

export const APP_ID = '409121888';
/** Il token del fornitore per le campagne: da confermare in App Store Connect prima di pubblicare (#12). */
export const PROVIDER = '408708';

/** Falso finché la 3.0 non è sullo store: i motori di ricerca restano fuori. */
export const LIVE = false;

/** Il link all'App Store di una posizione: `ct` dice da quale lingua, pagina e punto arriva il download. */
export const storeUrl = (ct) => `https://apps.apple.com/app/apple-store/id${APP_ID}?pt=${PROVIDER}&ct=${ct}&mt=8`;

/** Le posizioni con un codice QR, una per pagina: `<lingua>-<pagina>-qr`. */
export const QR_CODES = ['en-home-qr'];
