import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

// The landing reuses the real app notch components (app/src/components).
const tauriStub = fileURLToPath(new URL('./src/lib/tauri-stub.ts', import.meta.url));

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
  optimizeDeps: {
    exclude: ['kurobar-ui']
  },
  resolve: {
    alias: {
      '@tauri-apps/api/core': tauriStub,
      '@tauri-apps/api/event': tauriStub
    }
  },
  server: {
    port: 1421,
    allowedHosts: ['.trycloudflare.com'],
    fs: { allow: ['..'] }
  }
});
