import { MENU_CATEGORIES } from './constants.js';
import { copy } from './copy.js';

// Asingkan menu kepada dua kumpulan untuk paparan. Data asal (nama, harga) tak disentuh.
export const KUMPULAN = [
  { id: 'ais', nama: copy.jual.aisName, kategori: MENU_CATEGORIES.filter((c) => c.id !== 'ubi') },
  { id: 'ubi', nama: copy.ubi.name, kategori: MENU_CATEGORIES.filter((c) => c.id === 'ubi') },
];
