import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Deployment sub-path. Empty for the final domain, e.g. `/Site-Dozabane-keshavarzi`
// for the GitHub Pages preview build.
const base = (process.env.SITE_BASE ?? '').replace(/\/+$/, '');
const origin = (process.env.SITE_ORIGIN ?? 'https://zarsa-agri.com').replace(/\/+$/, '');

// https://astro.build/config
export default defineConfig({
  site: origin,
  base: base || undefined,
  output: 'static',
  compressHTML: true,
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'fa',
        locales: {
          fa: 'fa-IR',
          en: 'en-US',
        },
      },
      filter: (page) => !page.includes('/404') && page !== `${origin}${base}/`,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
