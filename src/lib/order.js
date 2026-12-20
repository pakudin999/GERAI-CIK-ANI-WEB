import { MENU_CATEGORIES, MAJLIS_CENDOL_ITEMS, MAJLIS_UBI_PACKAGES, MAJLIS_FREEBIE_MIN_QTY } from '../data/constants.js';
import { getPriceForQuantity } from './money.js';

// Satu bentuk order untuk mesej WhatsApp, page resit owner dan PDF.
// Link resit simpan nama, alamat, item dan kuantiti lepas tanda # (tak dihantar ke server).
// Harga TIDAK diambil dari link: dikira semula dari constants.js, supaya tak boleh diubah.

const MENU = MENU_CATEGORIES.flatMap((c) => c.items);
export const TANDA = '#resit=';

const dua = (n) => n.toString().padStart(2, '0');
export const tarikh = (d) => `${dua(d.getDate())}/${dua(d.getMonth() + 1)}/${d.getFullYear()}`;
export const jam = (d) => `${d.getHours() % 12 || 12}:${dua(d.getMinutes())} ${d.getHours() < 12 ? 'AM' : 'PM'}`;

// Kod 4 huruf dari nama, jadi link lama tetap betul walaupun susunan menu berubah.
export const kod = (nama) => {
  let h = 2166136261;
  for (let i = 0; i < nama.length; i++) h = Math.imul(h ^ nama.charCodeAt(i), 16777619) >>> 0;
  return (h % 1679616).toString(36).padStart(4, '0');
};
const cari = (senarai, k) => {
  const x = senarai.find((i) => kod(i.name) === k);
  if (!x) throw new Error('Item dalam link dah tak ada dalam menu');
  return x;
};
const bilangan = (q) => {
  if (!Number.isInteger(q) || q < 1 || q > 99999) throw new Error('Kuantiti dalam link tak sah');
  return q;
};
const campur = (items) => items.reduce((a, i) => a + i.price * i.quantity, 0);

// Order Biasa: total = makanan sahaja. Lalamove dibincang di WhatsApp dan dibayar asing.
export const orderBiasa = ({ customer, items, lalamove, waktu = new Date() }) => ({
  jenis: 'd', waktu, customer: { ...customer, address: lalamove ? customer.address : '' }, items, lalamove, total: campur(items),
});

export const orderMajlis = ({ customer, items, deposit, eventDate, jaga, waktu = new Date() }) => {
  const total = campur(items);
  const bayar = parseFloat(deposit) || 0;
  return {
    jenis: 'm', waktu, customer, eventDate, jaga: !!jaga, total, deposit: bayar, balance: total - bayar,
    items: items.map((i) => {
      const pakej = MAJLIS_UBI_PACKAGES.find((p) => p.name === i.name);
      return { ...i, description: pakej?.description, percuma: !pakej && i.quantity >= MAJLIS_FREEBIE_MIN_QTY };
    }),
  };
};

// "012-345 6789" -> "60123456789". Kosong kalau bukan nombor yang munasabah.
export const nomborWa = (phone) => {
  const n = phone.replace(/\D/g, '').replace(/^0/, '60');
  return n.length >= 10 && n.length <= 15 ? n : '';
};
export const pautanPeta = (alamat) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(alamat.replace(/\s+/g, ' ').trim())}`;

const keTeks = (data) => {
  let s = '';
  new TextEncoder().encode(JSON.stringify(data)).forEach((b) => { s += String.fromCharCode(b); });
  return btoa(s).replace(/=+$/, '').replace(/\+/g, '-');
};
const dariTeks = (t) => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g, '+')), (c) => c.charCodeAt(0))));

export const pautanResit = (o) => {
  const c = o.customer;
  const data = [
    2, o.jenis, Math.floor(o.waktu / 60000), c.name.trim(), c.phone.trim(), c.address.trim(),
    o.items.map((i) => [kod(i.name), i.quantity]), o.total,
    ...(o.jenis === 'd' ? [o.lalamove ? 'l' : 'p', (c.notes || '').trim()] : [o.eventDate, o.deposit, o.jaga ? 1 : 0]),
  ];
  // "x" di hujung supaya WhatsApp tak potong aksara terakhir dari link.
  return `${window.location.origin}${import.meta.env.BASE_URL}${TANDA}${keTeks(data)}x`;
};

// Buka semula order dari link. `sama` = jumlah dalam link sama dengan harga menu sekarang.
export const bacaResit = (hash) => {
  const [versi, jenis, minit, name, phone, address, senarai, jumlah, a, b, jaga] = dariTeks(hash.slice(TANDA.length).replace(/x$/, ''));
  if (![1, 2].includes(versi) || !senarai.length) throw new Error('Link resit tak sah');
  const waktu = new Date(minit * 60000);
  const teks = [name, phone, address].map(String);
  const customer = { name: teks[0], phone: teks[1], address: teks[2], notes: jenis === 'd' ? String(b || '') : '' };
  let o;
  if (jenis === 'd') {
    const items = senarai.map(([k, q]) => ({ name: cari(MENU, k).name, price: cari(MENU, k).price, quantity: bilangan(q) }));
    // Link versi 1 (zaman zon delivery) simpan kod zon di tempat ni.
    o = orderBiasa({ customer, items, lalamove: versi === 1 ? a !== kod('PICKUP SENDIRI') : a === 'l', waktu });
  } else {
    const items = senarai.map(([k, q]) => {
      const i = cari([...MAJLIS_CENDOL_ITEMS, ...MAJLIS_UBI_PACKAGES], k);
      return { name: i.name, quantity: bilangan(q), price: i.tiers ? getPriceForQuantity(i, q) : i.price };
    });
    o = orderMajlis({ customer, items, eventDate: a, deposit: b, jaga, waktu });
  }
  return { ...o, sama: Math.abs(o.total - jumlah) < 0.005, jumlahAsal: Number(jumlah) };
};
