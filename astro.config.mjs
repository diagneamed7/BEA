// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// SITE_URL : domaine final du site (ex. https://bea-bamba.com), à définir
// dans Netlify > Site configuration > Environment variables.
// Sans elle, le site fonctionne, mais les URLs canoniques/Open Graph restent relatives.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  vite: {
    plugins: [tailwindcss()],
  },
});
