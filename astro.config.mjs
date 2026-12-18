import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.gruenbaer-naturkost.com',
  output: 'static',
  trailingSlash: 'never',
  compressHTML: true,
  integrations: [sitemap()],
  build: {
    assets: '_astro',
  },
});
