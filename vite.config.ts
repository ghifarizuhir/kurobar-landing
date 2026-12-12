import { defineConfig, type Plugin } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

const siteUrl = (process.env.VITE_SITE_URL ?? 'https://kurobar.example').replace(/\/$/, '');

const siteUrlPlugin = (): Plugin => ({
  name: 'site-url',
  transformIndexHtml(html) {
    return html.replaceAll('%SITE_URL%', siteUrl);
  }
});

export default defineConfig({
  base: './',
  plugins: [svelte(), siteUrlPlugin()],
  server: { port: 1421 }
});
