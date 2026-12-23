import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://agen.noesantara.co.id/kebumen-masduki',
  // Astro 7 removes the spaces between inline elements unless this is set.
  compressHTML: true,
  integrations: [sitemap()],
});
