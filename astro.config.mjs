// Il sito di ViewMore Pro: HTML statico, una cartella per pagina, percorsi per lingua (/en/…).
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { LOCALES } from './src/lib/site.mjs';

export default defineConfig({
  site: 'https://viewmore.lucarubin.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  i18n: { defaultLocale: 'en', locales: [...LOCALES], routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false } },
  integrations: [sitemap({ filter: (page) => !page.endsWith('/404/') && new URL(page).pathname !== '/' })],
});
