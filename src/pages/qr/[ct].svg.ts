// Un codice QR per posizione, con lo stesso indirizzo di StoreLink.
import type { APIRoute } from 'astro';
import QRCode from 'qrcode';
import { QR_CODES, storeUrl } from '../../lib/site.mjs';

export const getStaticPaths = () => QR_CODES.map((ct) => ({ params: { ct } }));

export const GET: APIRoute = ({ params }) => {
  const { modules } = QRCode.create(storeUrl(params.ct!), { errorCorrectionLevel: 'M' });
  const quiet = 4, side = modules.size + quiet * 2;
  let d = '';
  for (let y = 0; y < modules.size; y++)
    for (let x = 0; x < modules.size; x++) if (modules.get(y, x)) d += `M${x + quiet} ${y + quiet}h1v1h-1z`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${side} ${side}" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${side}v${side}H0z"/><path d="${d}"/></svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
};
