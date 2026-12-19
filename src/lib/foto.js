import { GAMBAR_ITEM, GAMBAR_KATEGORI } from '../data/gambar.js';

let sedia = false;

// ref untuk <img>: kalau gambar belum sampai, ia muncul perlahan. Gambar pertama di Home tak disentuh.
export const fotoHalus = (el) => {
  if (!el || !sedia || el.complete) return;
  const tunjuk = () => el.classList.remove('foto-tunggu');
  el.classList.add('foto-tunggu');
  el.addEventListener('load', tunjuk, { once: true });
  el.addEventListener('error', tunjuk, { once: true });
};

export const SAIZ_BANNER = '(min-width: 768px) 460px, 50vw';

// Lepas Home siap dan telefon lapang, ambil gambar Menu awal-awal supaya Menu terus nampak.
const ambilAwal = () => {
  const n = navigator.connection;
  if (n && (n.saveData || /2g/.test(n.effectiveType || ''))) return;
  Object.values(GAMBAR_ITEM).forEach((src) => { new Image().src = src; });
  const b = new Image();
  b.sizes = SAIZ_BANNER;
  b.srcset = `${GAMBAR_KATEGORI.cendol.kecil} 800w, ${GAMBAR_KATEGORI.cendol.besar} 1280w`;
};

export const mulaWeb = () => {
  sedia = true;
  const lapang = () => (window.requestIdleCallback ? requestIdleCallback(ambilAwal, { timeout: 3000 }) : setTimeout(ambilAwal, 800));
  if (document.readyState === 'complete') lapang();
  else window.addEventListener('load', lapang, { once: true });
  // Tekan butang sebelum JavaScript siap: jalankan sekarang.
  const t = window.__tekan;
  window.__siap = true;
  window.__tekan = null;
  if (t && t.isConnected) t.click();
};
