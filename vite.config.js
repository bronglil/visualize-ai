import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// relative paths, so the built site works from any folder or host
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { port: 5173, open: true },
  build: { assetsInlineLimit: 0, rollupOptions: { output: { entryFileNames: 'app.js', assetFileNames: '[name][extname]' } } },
});
