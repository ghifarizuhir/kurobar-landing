import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import { svelte } from '@sveltejs/vite-plugin-svelte';

const tauriStub = fileURLToPath(new URL('./src/lib/tauri-stub.ts', import.meta.url));

export default defineConfig({
  plugins: [svelte()],
  resolve: {
    alias: {
      '@tauri-apps/api/core': tauriStub,
      '@tauri-apps/api/event': tauriStub
    }
  },
  server: { fs: { allow: ['..'] } },
  test: { environment: 'node', include: ['src/**/*.test.ts'] }
});
