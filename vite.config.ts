import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import { build, defineConfig, type Plugin, type ResolvedConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Alamat penuh untuk og:url dan og:image. Masa deploy, SITE_URL datang dari Environment Variables di Vercel.
const ALAMAT_ASAL = 'https://autosystem.web.konten.site/';
const alamat = process.env.SITE_URL ? process.env.SITE_URL.replace(/\/*$/, '/') : ALAMAT_ASAL;

// Lepas build: lukis Home ke dalam index.html dan masukkan CSS sekali.
// Telefon terus nampak page tanpa tunggu JavaScript.
const lukisHome = (): Plugin => {
  let cfg: ResolvedConfig;
  return {
    name: 'lukis-home',
    apply: (_, env) => env.command === 'build' && !env.isSsrBuild,
    configResolved: (c) => { cfg = c; },
    closeBundle: {
      sequential: true,
      async handler() {
        const keluar = path.resolve(cfg.root, cfg.build.outDir);
        const fail = path.join(keluar, 'index.html');
        if (!fs.existsSync(fail)) return; // build utama gagal, biar ralat asal yang keluar
        const sementara = path.resolve(cfg.root, 'node_modules/.lukis-home');
        await build({
          configFile: false, root: cfg.root, base: cfg.base, logLevel: 'warn', plugins: [react()],
          build: { ssr: 'src/prerender.jsx', outDir: sementara, emptyOutDir: true, copyPublicDir: false, rollupOptions: { output: { entryFileNames: 'prerender.mjs' } } },
        });
        const { lukis } = await import(`${pathToFileURL(path.join(sementara, 'prerender.mjs')).href}?t=${Date.now()}`);
        const badan: string = lukis();
        for (const [, u] of badan.matchAll(/(?:src="|srcSet="|, )([^" ]+\.webp)/gi)) {
          if (!fs.existsSync(path.join(keluar, u.slice(cfg.base.length)))) throw new Error(`Gambar Home tiada dalam build: ${u}`);
        }
        let html = fs.readFileSync(fail, 'utf8');
        html = html.replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/, (_, u: string) =>
          `<style>${fs.readFileSync(path.join(keluar, u.slice(cfg.base.length)), 'utf8')}</style>`);
        html = html.replace('<div id="root"></div>', () => `<div id="root">${badan}</div>`);
        if (!html.includes('id="homePage"')) throw new Error('Home tak masuk dalam index.html');
        fs.writeFileSync(fail, html);
      },
    },
  };
};

export default defineConfig({
  plugins: [
    react(),
    lukisHome(),
    { name: 'alamat-web', transformIndexHtml: (html: string) => html.replaceAll(ALAMAT_ASAL, alamat) },
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
});
