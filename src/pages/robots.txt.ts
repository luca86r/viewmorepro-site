import type { APIRoute } from 'astro';
import { LIVE } from '../lib/site.mjs';

// Prima dell'uscita la pagina resta leggibile dai motori, che così trovano il suo «noindex» e la lasciano fuori.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n${LIVE ? `Sitemap: ${new URL('sitemap-index.xml', site)}\n` : ''}`);
