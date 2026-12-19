import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Alamat penuh untuk og:url dan og:image. Masa deploy, SITE_URL datang dari setting GitHub Pages.
const ALAMAT_ASAL = 'https://autosystem.web.konten.site/';
const alamat = process.env.SITE_URL ? process.env.SITE_URL.replace(/\/*$/, '/') : ALAMAT_ASAL;

export default defineConfig({
  plugins: [
    react(),
    { name: 'alamat-web', transformIndexHtml: (html: string) => html.replaceAll(ALAMAT_ASAL, alamat) },
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
});
