// Resit PDF: invois (delivery) dan sebut harga (majlis).
// Satu halaman panjang selebar skrin telefon, rupa dan warna ikut website (warna dibaca dari tokens.css).
// jsPDF, fon dan gambar dimuat HANYA dalam page resit owner, jadi web pelanggan tak berat.

import { copy, pdfLabels } from '../data/copy.js';
import { GAMBAR_ITEM, GAMBAR_SET, GAMBAR_WAKIL } from '../data/gambar.js';
import { BENTUK_WHATSAPP, BENTUK_WAZE, BENTUK_GOOGLE_MAPS } from '../icons/logo-bentuk.js';
import { rm } from './money.js';
import { jam, tarikh } from './order.js';
import { nomborPapar, urlWhatsApp, urlWaze, urlGoogleMaps } from './hubungi.js';
import fonBiasa from '../assets/fonts/resit-biasa.ttf?url';
import fonTebal from '../assets/fonts/resit-tebal.ttf?url';

const W = 420; // lebar halaman (pt)
const M = 20;  // tepi
const P = 16;  // ruang dalam kad
const FON = 'Jakarta';

const ambilBase64 = async (url) => {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`Fon resit gagal dimuat: ${r.status}`);
  const bait = new Uint8Array(await r.arrayBuffer());
  let s = '';
  for (let i = 0; i < bait.length; i += 8192) s += String.fromCharCode(...bait.subarray(i, i + 8192));
  return btoa(s);
};

let alatPromise = null;
const muatAlat = () => {
  if (!alatPromise) {
    alatPromise = Promise.all([import('jspdf'), ambilBase64(fonBiasa), ambilBase64(fonTebal)])
      .then(([mod, biasa, tebal]) => ({ jsPDF: mod.jsPDF || mod.default, biasa, tebal }))
      .catch((err) => {
        alatPromise = null; // boleh cuba lagi
        throw err;
      });
  }
  return alatPromise;
};

const token = (nama) => getComputedStyle(document.documentElement).getPropertyValue(nama).trim();

// Buang aksara yang fon tak ada (contohnya emoji) supaya tak jadi kotak pelik.
const bersih = (s) => String(s ?? '').replace(/[^\n\u0020-\u007E\u00A0-\u00FF\u2013\u2014\u2018\u2019\u201C\u201D\u2022\u2026]/g, '').replace(/[ \t]+/g, ' ').trim();

const kanvas = (sisi) => {
  const c = document.createElement('canvas');
  c.width = sisi;
  c.height = sisi;
  return [c, c.getContext('2d')];
};

// Gambar item dengan bucu bulat. Kalau gagal, resit tetap siap tanpa gambar.
const siapGambar = async (src, latar) => {
  try {
    const img = new Image();
    img.src = src;
    await img.decode();
    const [c, g] = kanvas(168);
    g.fillStyle = latar;
    g.fillRect(0, 0, 168, 168);
    g.beginPath();
    g.moveTo(34, 0);
    g.arcTo(168, 0, 168, 168, 34);
    g.arcTo(168, 168, 0, 168, 34);
    g.arcTo(0, 168, 0, 0, 34);
    g.arcTo(0, 0, 168, 0, 34);
    g.clip();
    g.drawImage(img, 0, 0, 168, 168);
    return c.toDataURL('image/jpeg', 0.88);
  } catch {
    return null;
  }
};

const siapLogo = (bentuk) => {
  const [c, g] = kanvas(96);
  g.scale(4, 4);
  bentuk.forEach(([warna, d]) => {
    g.fillStyle = token(warna);
    g.fill(new Path2D(d));
  });
  return c.toDataURL('image/png');
};

// Lukis resit atas doc, pulangkan tinggi yang dipakai.
const lukis = (doc, r, warna, logo, tinggi) => {
  const isi = (c) => doc.setFillColor(c);
  const kotak = (x, y, w, h, j, c) => { isi(c); doc.roundedRect(x, y, w, h, j, j, 'F'); };
  const teks = (s, x, y, { saiz = 11, c = warna.teks, tebal = false, kanan = false, tengah = false } = {}) => {
    doc.setFont(FON, tebal ? 'bold' : 'normal');
    doc.setFontSize(saiz);
    doc.setTextColor(c);
    doc.text(s, x, y, { align: kanan ? 'right' : tengah ? 'center' : 'left', lineHeightFactor: 1.4 });
  };
  const lebar = (s, saiz, tebal) => {
    doc.setFont(FON, tebal ? 'bold' : 'normal');
    doc.setFontSize(saiz);
    return doc.getTextWidth(s);
  };
  const pecah = (s, saiz, w, tebal) => {
    lebar('', saiz, tebal);
    return doc.splitTextToSize(s, w);
  };
  const garis = (y, x1 = M + P, x2 = W - M - P) => {
    doc.setDrawColor(warna.garis);
    doc.setLineWidth(0.75);
    doc.line(x1, y, x2, y);
  };
  // Badge harga macam di website: RM atas pink, angka di sebelah. (x = tepi kanan)
  const badge = (nilai, x, y) => {
    const [unit, angka] = rm(nilai).split(' ');
    const a = lebar(unit, 8, true) + 11;
    const b = lebar(angka, 10.5, true) + 14;
    const x0 = x - a - b;
    kotak(x0, y, a + b, 20, 5.5, warna.badge);
    kotak(x0, y, a, 20, 5.5, warna.pink);
    isi(warna.pink);
    doc.rect(x0 + a - 6, y, 6, 20, 'F');
    teks(unit, x0 + a / 2, y + 13, { saiz: 8, c: warna.putih, tebal: true, tengah: true });
    teks(angka, x0 + a + b / 2, y + 13.8, { saiz: 10.5, tebal: true, tengah: true });
  };

  isi(warna.latar);
  doc.rect(0, 0, W, tinggi, 'F');

  // Kepala + kanopi gerai
  isi(warna.kad);
  doc.rect(0, 0, W, 84, 'F');
  teks(copy.brand.name, M, 44, { saiz: 23, tebal: true });
  teks(r.L.sub, M, 62, { saiz: 10.5, c: warna.teks2 });
  const lt = lebar(r.L.title, 11, true) + 28;
  kotak(W - M - lt, 28, lt, 30, 15, warna.pink);
  teks(r.L.title, W - M - lt / 2, 47, { saiz: 11, c: warna.putih, tebal: true, tengah: true });
  for (let i = 0; i < W / 20; i++) {
    isi(i % 2 ? warna.pinkCair : warna.pink);
    doc.rect(i * 20, 84, 20, 10, 'F');
    doc.circle(i * 20 + 10, 94, 9.6, 'F');
  }
  let y = 120;

  // Tarikh dan jam: kotak bertepi pink. Tarikh majlis penuh pink sebab paling penting.
  const wInfo = (W - 2 * M - 8 * (r.info.length - 1)) / r.info.length;
  r.info.forEach(([label, nilai, utama], i) => {
    const x = M + i * (wInfo + 8);
    kotak(x, y, wInfo, 54, 12, utama ? warna.pink : warna.kad2);
    if (!utama) {
      doc.setDrawColor(warna.pink);
      doc.setLineWidth(1.25);
      doc.roundedRect(x + 0.6, y + 0.6, wInfo - 1.2, 52.8, 11.4, 11.4, 'S');
    }
    teks(label, x + wInfo / 2, y + 20, { saiz: 9.5, c: utama ? warna.putih : warna.pinkTeks, tebal: true, tengah: true });
    teks(nilai, x + wInfo / 2, y + 40, { saiz: 16, tebal: true, tengah: true });
  });
  y += 54 + 12;

  // Pelanggan
  const wIsi = W - 2 * M - 2 * P;
  const baris = r.butiran.map(([label, nilai]) => [label, pecah(nilai, 11, wIsi)]);
  const nama = pecah(r.nama, 15, wIsi, true);
  const tKad = 56 + nama.length * 21 + baris.reduce((t, [, b]) => t + 21.6 + b.length * 15.4, 0);
  kotak(M, y, W - 2 * M, tKad, 14, warna.kad);
  let k = y + 24;
  teks(r.L.to, M + P, k, { saiz: 9.5, c: warna.teks2 });
  k += 20;
  teks(nama, M + P, k, { saiz: 15, tebal: true });
  k += (nama.length - 1) * 21 + 17;
  teks(r.phone, M + P, k, { saiz: 11, c: warna.pinkTeks, tebal: true });
  baris.forEach(([label, b]) => {
    k += 22;
    teks(label, M + P, k, { saiz: 9.5, c: warna.teks2 });
    k += 15;
    teks(b, M + P, k);
    k += (b.length - 1) * 15.4;
  });
  y += tKad + 28;

  // Senarai order
  teks(r.L.items, M, y, { saiz: 16, tebal: true });
  y += 12;
  const xNama = M + P + 42 + 12;
  const wNama = W - M - P - 92 - xNama;
  const senarai = r.items.map((it) => {
    const n = pecah(it.nama, 12, wNama, true);
    const s = it.sub.flatMap(([t, c]) => pecah(t, 10, wNama).map((b) => [b, c]));
    return { ...it, n, s, t: Math.max(62, 20 + n.length * 16.8 + s.length * 14) };
  });
  const tSenarai = senarai.reduce((a, i) => a + i.t, 0) + 8;
  kotak(M, y, W - 2 * M, tSenarai, 14, warna.kad);
  k = y + 4;
  senarai.forEach((it, i) => {
    if (i) garis(k);
    const tengah = k + it.t / 2;
    if (it.gambar) doc.addImage(it.gambar, 'JPEG', M + P, tengah - 21, 42, 42, undefined, 'FAST');
    let b = tengah - (it.n.length * 16.8 + it.s.length * 14) / 2 + 12.5;
    teks(it.n, xNama, b, { saiz: 12, tebal: true });
    b += (it.n.length - 1) * 16.8 + 15;
    it.s.forEach(([t, c]) => { teks(t, xNama, b, { saiz: 10, c: c || warna.teks2 }); b += 14; });
    badge(it.jumlah, W - M - P, tengah - 10);
    k += it.t;
  });
  y += tSenarai + 12;

  // Kiraan + jumlah besar
  const kira = r.kira.map(([label, nilai]) => [pecah(label, 11, wIsi - 100), nilai]);
  const tKira = kira.length && 14 + kira.reduce((a, [l]) => a + 8 + l.length * 15.4, 0);
  const tTotal = 58;
  kotak(M, y, W - 2 * M, tKira + tTotal, 14, warna.pink);
  if (tKira) {
    kotak(M, y, W - 2 * M, tKira + 14, 14, warna.kad2);
    isi(warna.pink);
    doc.rect(M, y + tKira, W - 2 * M, 16, 'F');
  }
  k = y + 23;
  kira.forEach(([l, nilai]) => {
    teks(l, M + P, k, { c: warna.teks2 });
    teks(rm(nilai), W - M - P, k, { tebal: true, kanan: true });
    k += 8 + l.length * 15.4;
  });
  const yt = y + tKira + tTotal / 2;
  teks(r.besar[0], M + P, yt + 5, { saiz: 14, c: warna.putih, tebal: true });
  teks(rm(r.besar[1]), W - M - P, yt + 8, { saiz: 24, c: warna.putih, tebal: true, kanan: true });
  y += tKira + tTotal + 12;

  // Nota bayaran
  const nota = pecah(r.L.note, 11, wIsi);
  const tNota = 42 + nota.length * 15.4;
  kotak(M, y, W - 2 * M, tNota, 14, warna.kad);
  teks(r.L.noteTitle, M + P, y + 24, { saiz: 12, tebal: true });
  teks(nota, M + P, y + 42, { c: warna.teks2 });
  y += tNota + 30;

  // Kaki: terima kasih, alamat, butang
  teks(r.L.thanks, W / 2, y, { saiz: 14, tebal: true, tengah: true });
  y += 22;
  const H = copy.home;
  const alamat = [...pecah(H.address, 10, W - 2 * M), H.addressNote, `${H.days}, ${H.hours}`];
  teks(alamat, W / 2, y, { saiz: 10, c: warna.teks2, tengah: true });
  y += alamat.length * 14 + 4;
  const butang = [[logo.wa, nomborPapar, urlWhatsApp], [logo.waze, 'Waze', urlWaze], [logo.maps, 'Google Maps', urlGoogleMaps]]
    .map((b) => [...b, lebar(b[1], 10.5, true) + 46]);
  let x = (W - butang.reduce((a, b) => a + b[3], 0) - 16) / 2;
  butang.forEach(([gmbr, label, url, w]) => {
    kotak(x, y, w, 32, 16, warna.kad2);
    doc.addImage(gmbr, 'PNG', x + 13, y + 9, 14, 14, undefined, 'FAST');
    teks(label, x + 33, y + 19.8, { saiz: 10.5, tebal: true });
    doc.link(x, y, w, 32, { url });
    x += w + 8;
  });
  return y + 32 + 26;
};

const hasil = async (r, nama) => {
  const { jsPDF, biasa, tebal } = await muatAlat();
  const warna = {
    latar: token('--bg-0'), kad: token('--bg-1'), kad2: token('--bg-2'), badge: token('--bg-3'), garis: token('--bg-3'),
    teks: token('--text'), teks2: token('--text-2'), putih: token('--on-accent'),
    pink: token('--pink-500'), pinkCair: token('--pink-100'), pinkTeks: token('--pink-300'),
  };
  const gambar = await Promise.all(r.items.map((i) => (i.src ? siapGambar(i.src, warna.kad) : null)));
  const isi = { ...r, items: r.items.map((i, n) => ({ ...i, gambar: gambar[n] })) };
  const logo = { wa: siapLogo(BENTUK_WHATSAPP), waze: siapLogo(BENTUK_WAZE), maps: siapLogo(BENTUK_GOOGLE_MAPS) };
  const baru = (tinggi) => {
    const doc = new jsPDF({ unit: 'pt', format: [W, tinggi], compress: true });
    doc.addFileToVFS('resit-biasa.ttf', biasa);
    doc.addFont('resit-biasa.ttf', FON, 'normal');
    doc.addFileToVFS('resit-tebal.ttf', tebal);
    doc.addFont('resit-tebal.ttf', FON, 'bold');
    return doc;
  };
  // Kali pertama untuk ukur tinggi, kali kedua resit sebenar.
  const tinggi = Math.ceil(lukis(baru(4000), isi, warna, logo, 4000));
  const doc = baru(tinggi);
  lukis(doc, isi, warna, logo, tinggi);
  doc.setProperties({ title: `${r.L.title} - ${copy.brand.name}`, author: copy.brand.name });
  return new File([doc.output('blob')], nama, { type: 'application/pdf' });
};

// Untuk nama fail sahaja, tak dipaparkan dalam resit.
const namaFail = (awalan, d) => `${awalan}_GeraiCikAni_${tarikh(d).split('/').reverse().join('')}-${jam(d).replace(/[: ]/g, '')}.pdf`;

// o: order dari lib/order.js. Pulangkan File PDF, sedia untuk download atau share.
export const buatResit = (o) => {
  const c = o.customer;
  const majlis = o.jenis === 'm';
  const L = pdfLabels[majlis ? 'majlis' : 'delivery'];
  const nota = bersih(c.notes);
  const asas = {
    L,
    nama: bersih(c.name) || '-',
    phone: bersih(c.phone),
    butiran: [[majlis ? L.servis : L.cara, majlis ? (o.jaga ? L.jaga : L.hantar) : o.lalamove ? L.lalamove : L.pickup], ...(majlis || o.lalamove ? [[L.address, bersih(c.address) || '-']] : []), ...(nota ? [[L.notes, nota]] : [])],
    info: [[L.date, tarikh(o.waktu)], [L.time, jam(o.waktu)]],
  };
  if (!majlis) {
    return hasil({
      ...asas,
      items: o.items.map((i) => ({ nama: i.name, src: GAMBAR_ITEM[i.name], sub: [[`${i.quantity} x ${rm(i.price)}`]], jumlah: i.price * i.quantity })),
      kira: [],
      besar: [L.total, o.total],
    }, namaFail('Invois', o.waktu));
  }
  return hasil({
    ...asas,
    info: [...asas.info, [L.eventDate, o.eventDate ? tarikh(new Date(o.eventDate)) : L.noDate, true]],
    items: o.items.map((i) => ({
      nama: i.name,
      src: GAMBAR_SET[i.name] || GAMBAR_WAKIL.ubi,
      sub: [[i.description || `${i.quantity} ${L.unit} x ${rm(i.price)}`], ...(i.percuma ? [[L.freebie, token('--pink-300')]] : [])],
      jumlah: i.price * i.quantity,
    })),
    kira: o.deposit ? [[L.total, o.total], [L.deposit, o.deposit]] : [],
    besar: o.deposit ? [L.balance, o.balance] : [L.total, o.total],
  }, namaFail('SebutHarga_Majlis', o.waktu));
};
