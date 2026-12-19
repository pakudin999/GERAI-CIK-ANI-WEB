// Tukar semua raster bukan-webp (png/jpg/jpeg/gif/bmp/tiff) dalam public/ dan src/assets ke .webp.
// Fail asal dipadam lepas berjaya tukar. Skrip gagal (exit 1) kalau masih ada raster bukan-webp.
// Guna: node scripts/ke-webp.mjs
import sharp from 'sharp';
import { readdir, unlink, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const akar = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const folder = ['public', path.join('src', 'assets')].map((f) => path.join(akar, f));
const RASTER = new Set(['.png', '.jpg', '.jpeg', '.gif', '.bmp', '.tif', '.tiff', '.avif', '.heic']);

async function* jalan(dir) {
  let isi;
  try { isi = await readdir(dir, { withFileTypes: true }); } catch { return; }
  for (const e of isi) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* jalan(p);
    else yield p;
  }
}

let tukar = 0;
for (const f of folder) {
  for await (const fail of jalan(f)) {
    const ext = path.extname(fail).toLowerCase();
    if (!RASTER.has(ext)) continue;
    const sasaran = fail.slice(0, -ext.length) + '.webp';
    await sharp(fail, { animated: ext === '.gif' }).webp({ quality: 82, effort: 6 }).toFile(sasaran);
    await unlink(fail);
    const { size } = await stat(sasaran);
    console.log(`tukar ${path.relative(akar, fail)} -> .webp (${(size / 1024).toFixed(1)} kB)`);
    tukar++;
  }
}

// Semakan akhir
const tinggal = [];
for (const f of folder) {
  for await (const fail of jalan(f)) {
    if (RASTER.has(path.extname(fail).toLowerCase())) tinggal.push(path.relative(akar, fail));
  }
}
if (tinggal.length) {
  console.error('GAGAL, raster bukan-webp masih ada:\n' + tinggal.join('\n'));
  process.exit(1);
}
console.log(`Siap. ${tukar} fail ditukar. Tiada raster bukan-webp tinggal.`);
