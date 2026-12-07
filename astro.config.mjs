// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The public address of the site. For a free GitHub Pages site this is
// https://<your-github-username>.github.io — change it here if your username differs.
export const SITE_URL = 'https://riteshtewari.github.io';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'ignore',
  // Lossless whitespace compression (keeps the space in "PhD at <b>IIT</b>").
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/og'),
    }),
  ],
});
