// DATA DIKUNCI. Disalin verbatim dari index.asal.html (garis 393-398 dan 402-535).
// Jangan ubah nama, harga, nombor. Zon dan caj delivery dibuang: pickup, atau Lalamove (dibayar asing). Medan emoji dan gradient lama dah dibuang (rupa baru guna ikon SVG).

export const Page = {
  Home: 'Home',
  Menu: 'Menu',
  Booking: 'Booking',
  Ubi: 'Ubi'
};


export const WHATSAPP_NUMBER = "60165774575";

export const MENU_CATEGORIES = [
  {
    id: 'cendol',
    name: 'Kategori Cendol',
    items: [
      { name: 'Cendol Biasa', price: 3.00 },
      { name: 'Cendol Kacang', price: 3.50 },
      { name: 'Cendol Jagung', price: 3.50 },
      { name: 'Cendol Pulut', price: 3.50 },
      { name: 'Cendol Cincau', price: 3.50 },
      { name: 'Cendol Special++', price: 4.50 },
    ],
  },
  {
    id: 'abc',
    name: 'Kategori ABC',
    items: [
      { name: 'ABC Biasa', price: 4.50 },
      { name: 'ABC Ori Gula Melaka', price: 4.50 },
      { name: 'ABC + Cendol (2 dalam 1)', price: 6.00 },
    ],
  },
  {
    id: 'jagung',
    name: 'Kategori Ais Jagung',
    items: [
      { name: 'Ais Jagung Biasa', price: 5.00 },
      { name: 'Special + Jagung', price: 6.00 },
    ],
  },
  {
    id: 'jelly',
    name: 'Kategori Ais Jelly',
    items: [
      { name: 'Ais Jelly Limau Asam Boy', price: 4.50 },
      { name: 'Ais Jelly Mix', price: 4.50 },
      { name: 'Ais Cikong', price: 4.50 },
    ],
  },
  {
    id: 'koko',
    name: 'Kategori Ais Koko & Kepal Coklat',
    items: [
      { name: 'Ais Koko Biasa', price: 4.50 },
      { name: 'Ais Koko Special (mix topping)', price: 6.00 },
      { name: 'Ais Kepal Coklat VIRAL', price: 4.50 },
      { name: 'Ais Kepal Coklat Special (mix topping)', price: 6.00 },
    ],
  },
  {
    id: 'ubi',
    name: 'Kategori Ubi Lambung',
    items: [
      { name: 'Ubi Lambung - Set 10 pcs', price: 5.00 },
      { name: 'Ubi Lambung - Set 20 pcs', price: 10.00 },
      { name: 'Ubi Lambung - Set 35 pcs', price: 15.00 },
      { name: 'Ubi Lambung - Add On Topping', price: 2.00 },
    ],
  },
];


export const MAJLIS_CENDOL_ITEMS = [
  {
    name: 'Cendol Biasa',
    freebieNote: 'Untuk tempahan 300 set ke atas: PERCUMA pulut',
    tiers: [
      { minQty: 50, maxQty: 199, price: 2.50 },
      { minQty: 200, maxQty: Infinity, price: 2.00 },
    ],
  },
  {
    name: 'Cendol + Kacang',
    freebieNote: 'Untuk tempahan 300 set ke atas: PERCUMA pulut',
    tiers: [
      { minQty: 50, maxQty: 199, price: 3.00 },
      { minQty: 200, maxQty: Infinity, price: 2.50 },
    ],
  },
  {
    name: 'Cendol + Kacang + Jagung',
    freebieNote: 'Untuk tempahan 300 set ke atas: PERCUMA pulut',
    tiers: [
      { minQty: 50, maxQty: 199, price: 3.50 },
      { minQty: 200, maxQty: Infinity, price: 3.00 },
    ],
  },
];

export const MAJLIS_UBI_PACKAGES = [
    { name: 'Pakej A (Minimum)', description: '15 kg — Untuk 375 orang', price: 900.00 },
    { name: 'Pakej B', description: '20 kg — Untuk 500 orang', price: 1100.00 },
    { name: 'Pakej C', description: '30 kg — Untuk 750 orang', price: 1650.00 },
    { name: 'Pakej Mewah', description: '40 kg — Untuk 1,000 orang', price: 2400.00 },
];

// Terbitan (bukan data baru): nilai dipindah dari logik asal.
export const MAJLIS_FREEBIE_MIN_QTY = 300; // asal: quantity >= 300
