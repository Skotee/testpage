import { defineConfig } from 'astro/config';
// BASE_PATH ustawiane w GitHub Actions dla podglądu na GitHub Pages (np. /utw-siewierz/)
export default defineConfig({
  site: process.env.SITE_URL || 'https://utwsiewierz.pl',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
