// Un codice QR per posizione, con lo stesso indirizzo di Store.astro.
import type { APIRoute } from 'astro';
import QRCode from 'qrcode';
import { QR_CODES, storeUrl } from '../../lib/site.mjs';

export const getStaticPaths = () => QR_CODES.map((ct) => ({ params: { ct } }));

export const GET: APIRoute = ({ params }) => {
  const { modules } = QRCode.create(storeUrl(params.ct!), { errorCorrectionLevel: 'M' });
  const side = modules.size;   // senza margine né fondo: sta sulla pagina chiara, che fa da bordo
  let d = '';
  for (let y = 0; y < side; y++)
    for (let x = 0; x < side; x++) if (modules.get(y, x)) d += `M${x} ${y}h1v1h-1z`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${side} ${side}" shape-rendering="crispEdges"><path fill="#262626" d="${d}"/></svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
};
