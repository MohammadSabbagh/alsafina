// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Arabic is the default locale and lives at the site root (/).
  // French and English are served under /fr/ and /en/.
  site: 'https://larchesyria.org',
  i18n: {
    defaultLocale: 'ar',
    locales: ['ar', 'fr', 'en'],
    routing: {
      prefixDefaultLocale: false, // Arabic (default) has no /ar/ prefix → it's at /
    },
  },
});
