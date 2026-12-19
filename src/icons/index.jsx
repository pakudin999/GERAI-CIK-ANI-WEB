// Pintu masuk tunggal untuk semua ikon Gerai Cik Ani.
// Guna: import { IkonTroli, IkonCendol, IkonJenamaKecil } from '../icons';
// Semua ikon: viewBox 24x24, stroke 1.75 bulat, props { size, className, title }.
import * as UI from './ui.jsx';
import * as MAKANAN from './makanan.jsx';
import * as JENAMA from './jenama.jsx';
import { IKON_UI } from './ui.jsx';
import { IKON_MAKANAN } from './makanan.jsx';

export * from './ui.jsx';
export * from './makanan.jsx';
export * from './jenama.jsx';
export * from './logo.jsx';

// Padan id kategori menu (MENU_CATEGORIES[].id) ke ikon makanan.
// Id yang tak dikenali jatuh ke IkonGerai.
export function ikonKategori(id) {
  return IKON_MAKANAN[id] || IKON_MAKANAN.gerai;
}

// Komponen kemas: <Ikon nama="troli" size={24} /> atau <Ikon nama="cendol" />.
export function Ikon({ nama, ...props }) {
  const Komp = IKON_UI[nama] || IKON_MAKANAN[nama];
  return Komp ? <Komp {...props} /> : null;
}

// Senarai semua nama (untuk ujian / galeri)
export const SEMUA_IKON = { ...IKON_UI, ...IKON_MAKANAN };

export { UI, MAKANAN, JENAMA };
