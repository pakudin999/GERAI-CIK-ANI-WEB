// Jana ikon PWA dan og-image terus ke .webp.
// Ikon: dari scripts/sumber/ikon.svg (sudut bulat) + versi penuh segi empat (apple-touch, maskable).
// og-image: render scripts/sumber/og.html guna Chromium supaya fon sama macam app (Plus Jakarta Sans).
// Guna: node scripts/jana-aset.mjs   (OG perlu playwright-core; kalau tiada, OG dilangkau)
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const akar = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sumber = (n) => path.join(akar, 'scripts', 'sumber', n);
const awam = (n) => path.join(akar, 'public', n);
const opt = { quality: 90, effort: 6 };

const ikon = await readFile(sumber('ikon.svg'));
for (const [nama, saiz] of [['icon-192.webp', 192], ['icon-512.webp', 512]]) {
  await sharp(ikon, { density: 600 }).resize(saiz, saiz).webp(opt).toFile(awam(nama));
  console.log('jana', nama);
}

// Versi penuh segi empat, tiada alpha. skala = saiz lukisan dalam kanvas (maskable: safe zone 80% tengah).
const penuh = (skala) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
<defs><linearGradient id="m" x1="10" y1="34" x2="54" y2="56" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#C9208F"/><stop offset="1" stop-color="#6C2FC4"/></linearGradient></defs>
<rect width="64" height="64" fill="#150B22"/>
<g transform="translate(32 32) scale(${skala}) translate(-32 -37.5)">
<path d="M15 34C15 24 22 17 32 17s17 7 17 17z" fill="#F79DD6"/>
<circle cx="25" cy="27" r="3.4" fill="#C9208F"/><circle cx="33.5" cy="22.5" r="3.4" fill="#8447E0"/><circle cx="41" cy="29" r="3.4" fill="#C9208F"/>
<path d="M10 35h44c0 11-9 19-22 19S10 46 10 35z" fill="url(#m)"/>
<rect x="8" y="32" width="48" height="5" rx="2.5" fill="#FBC6E8"/>
<rect x="24" y="55" width="16" height="3.5" rx="1.75" fill="#A580F2"/></g></svg>`);
await sharp(penuh(1.05), { density: 600 }).resize(180, 180).flatten({ background: '#150B22' }).removeAlpha().webp(opt).toFile(awam('apple-touch-icon.webp'));
console.log('jana apple-touch-icon.webp');
await sharp(penuh(0.78), { density: 600 }).resize(512, 512).flatten({ background: '#150B22' }).removeAlpha().webp(opt).toFile(awam('icon-maskable-512.webp'));
console.log('jana icon-maskable-512.webp');

try {
  const { chromium } = await import(process.env.PLAYWRIGHT_CORE || 'playwright-core');
  const pelayar = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  const halaman = await pelayar.newPage({ viewport: { width: 1200, height: 630 } });
  await halaman.goto(pathToFileURL(sumber('og.html')).href);
  await halaman.evaluate(() => document.fonts.ready);
  const png = await halaman.screenshot({ type: 'png' });
  await pelayar.close();
  await sharp(png).resize(1200, 630).webp({ quality: 82, effort: 6 }).toFile(awam('og-image.webp'));
  console.log('jana og-image.webp');
} catch (e) {
  console.log('OG dilangkau (playwright-core tiada):', e.message);
}
