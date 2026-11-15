import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true
      }
    }
  },
  build: {
    outDir: 'dist',
    // Two entry pages sharing one bundle: index.html (Spanish, served at /) and
    // en/index.html (English, built to dist/en/index.html and served at /en/).
    // The English file is a translated copy of the first; the app reads its
    // <html lang> to pick the language. The server uses each as the template
    // for that language's city, legal and shared-route pages.
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        en: resolve(__dirname, 'en/index.html'),
      },
    },
  }
});
