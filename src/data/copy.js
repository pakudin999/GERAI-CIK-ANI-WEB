// Semua teks pelanggan (Melayu rojak English, santai) + templat mesej WhatsApp + label PDF.
// Ikut glosari-bahasa.md. Nilai (nama, harga, tarikh) sentiasa dihantar sebagai hujah, jangan taip di sini.
// Teks KUNCI (nama gerai, tagline, alamat, waktu, ABC CENDOL... ) kekal tepat.

const LINE = '━━━━━━━━━━━━━━━';

export const copy = {
  brand: {
    eyebrow: 'Penyejuk hati sekeluarga', // KUNCI
    name: 'Gerai Cik Ani', // KUNCI
    sub: 'ABC & Ubi Lambung', // KUNCI
    footerMark: 'GA',
    rights: (year) => `© ${year} Gerai Cik Ani.`,
  },

  nav: {
    aria: 'Menu utama',
    home: 'Utama',
    menu: 'Menu',
    booking: 'Order',
  },

  home: {
    pill: 'Fresh • Sedap • Mesra Keluarga', // KUNCI
    h1Line1: 'Sejukkan hari di',
    h1Name: 'Gerai Cik Ani', // KUNCI
    lead: 'ABC, cendol dan ubi lambung yang segar. Pilih menu, pilih delivery, terus hantar order ke WhatsApp.',
    ctaMenu: 'Tengok menu',
    ctaOrder: 'Order sekarang',
    addressLabel: 'Lokasi gerai',
    address: 'NO18 TAPAK PENJAJA JALAN TEMBIKAI 7 TAMAN KOTA MASAI', // KUNCI
    addressNote: '(Depan Pasarayaku)', // KUNCI
    hoursLabel: 'Waktu buka',
    days: 'Isnin - Ahad', // KUNCI
    hours: '11:30 AM - 6:30 PM', // KUNCI
  },

  menu: {
    pill: 'Pilihan menu',
    h1: 'Menu Gerai Cik Ani',
    lead: 'Harga jelas, senang tengok kat skrin mana pun.',
  },

  booking: {
    pill: 'Mudah je',
    h1: 'Order online',
    lead: 'Pilih jenis order kat bawah ni.',
    tabsAria: 'Jenis order',
    tabBiasa: 'Order Biasa',
    tabMajlis: 'Order Majlis',
  },

  delivery: {
    pickMenu: 'Pilih menu',
    add: (name) => `Tambah ${name}`,
    remove: (name) => `Kurang ${name}`,
    summaryTitle: 'Cart',
    summaryEmpty: 'Cart kosong lagi. Pilih menu dulu.',
    rowDelivery: 'Delivery',
    rowPickup: 'Pickup sendiri',
    rowDeliveryPending: 'Pilih zon dulu',
    totalLabel: 'Total',
    formTitle: 'Isi maklumat',
    phName: 'Nama penuh *',
    phPhone: 'No. phone (WhatsApp) *',
    phAddress: 'Alamat penuh *',
    phNotes: 'Nota tambahan (contoh: landmark, no. rumah)',
    zoneTitle: 'Pilih zon delivery',
    submit: 'Confirm order',
    submitBusy: 'Tengah siapkan invois...',
    submitDone: 'Siap! Check WhatsApp',
    submitError: 'Alamak, invois tak jadi. Cuba lagi.',
    submitErrorBtn: 'Tak jadi, cuba lagi',
    // Untuk fasa seterusnya (OrderBar / toast / sub butang):
    submitSub: 'Hantar ke WhatsApp dan download invois PDF',
    zoneHint: 'Pilih zon dulu, baru boleh Confirm order',
    barHintDone: 'Dah lengkap, boleh confirm',
    barHintMissing: (first) => `Kurang: ${first}`,
    missingPrefix: 'Lagi kena isi:',
    // Nama medan kurang (susunan sama dengan semakan asal)
    missing: {
      item: 'Item',
      zone: 'Zon delivery',
      name: 'Nama',
      phone: 'Phone',
      address: 'Alamat',
    },
  },

  notes: {
    pill: 'Nota penting',
    title: 'Baca ni dulu sebelum pilih delivery',
    items: [
      'Rehat Solat Jumaat: 12.00 tengah hari - 2.00 petang', // KUNCI
      'Caj tambahan mungkin kena kalau runner singgah lebih dari 1 gerai (runner yang tentukan).',
      'Untuk Cahaya Baru, Tanjung Langsat dan Kg Pasir Putih, pin atau share location siap-siap ya.',
    ],
    agree: 'Okay, faham',
    cancel: 'Batal',
    close: 'Tutup',
  },

  majlis: {
    cendolTitle: 'Set cendol',
    phQty: (minQty) => `Kuantiti set (min ${minQty})`,
    belowMin: (minQty) => `Minimum ${minQty} set. Tambah lagi ya.`,
    tierRange: (min, max, price) => `${min}-${max} set: RM ${price}`,
    tierUp: (min, price) => `${min} set ke atas: RM ${price}`,
    freebie: (minQty) => `Order ${minQty} set ke atas: pulut percuma`,
    ubiTitle: 'Pakej ubi lambung',
    ubiPromo: 'Semua pakej ubi lambung dapat topping coklat percuma!',
    summaryTitle: 'Cart majlis',
    summaryEmpty: 'Cart kosong lagi. Pilih set cendol atau pakej ubi dulu.',
    rowSet: (qty, price) => `${qty} set @ RM ${price}/set`,
    totalLabel: 'Total',
    depositLabel: 'Deposit',
    balanceLabel: 'Baki',
    formTitle: 'Isi maklumat majlis',
    phName: 'Nama penuh *',
    phPhone: 'No. phone (WhatsApp) *',
    phAddress: 'Alamat majlis *',
    dateLabel: 'Tarikh majlis *',
    depositInputLabel: 'Deposit (kalau ada)',
    phDeposit: '0.00',
    submit: 'Minta sebut harga',
    submitBusy: 'Tengah siapkan sebut harga...',
    submitDone: 'Siap! Check WhatsApp',
    submitError: 'Alamak, sebut harga tak jadi. Cuba lagi.',
    submitErrorBtn: 'Tak jadi, cuba lagi',
    submitSub: 'Hantar ke WhatsApp dan download sebut harga PDF',
    incomplete: 'Pilih set cendol atau pakej ubi, lepas tu isi semua yang ada tanda *',
    barHintDone: 'Dah lengkap, boleh minta sebut harga',
  },
};

// ----------------------------------------------------------------------------
// Mesej WhatsApp
// ----------------------------------------------------------------------------

// customer: { name, phone, address, notes }
// items: [{ name, quantity, price }], zone: { location, fee }, isPickup: boolean
export const waDelivery = ({ customer, items, zone, isPickup, total, notes }) => {
  let n = 1;
  let list = items
    .map(({ name, quantity, price }) => `${n++}. ${name} (x${quantity}) — RM ${(price * quantity).toFixed(2)}`)
    .join('\n');
  const zoneLabel = isPickup ? 'Pickup sendiri' : `Delivery (${zone.location})`;
  list += `\n\n${zoneLabel}: RM ${zone.fee.toFixed(2)}`;

  return `
*Order baru - Gerai Cik Ani*
ABC CENDOL & UBI LAMBUNG BUS STAND TAMAN KOTA MASAI
${LINE}
*Maklumat pelanggan*
Nama: ${customer.name}
Phone: ${customer.phone}
Alamat: ${customer.address}

*Order*
${list}
${LINE}
*Total: RM ${total.toFixed(2)}*

*Nota:*
${notes || 'Tiada'}

Thanks! Boleh hantar QR code untuk bayar ya.
Kalau lambat reply, saya call ya.`.trim();
};

// items: [{ name, quantity, price, description? }]  (description ada untuk pakej ubi)
// freebies: [nama item]  (cendol >= ambang freebie)
// deposit: string mentah dari input (kosong = tiada)
export const waMajlis = ({ customer, items, freebies, total, deposit, balance, eventDateText }) => {
  let n = 1;
  const list = items
    .map(({ name, quantity, price, description }) => {
      if (description) {
        return `${n++}. ${name}: ${description} — RM ${price.toFixed(2)}`;
      }
      return `${n++}. ${name} (x${quantity} set) @ RM ${price.toFixed(2)}/set — RM ${(price * quantity).toFixed(2)}`;
    })
    .join('\n');

  const freebieNotes = freebies.map((name) => `• ${name}: pulut percuma`).join('\n');

  return `
*Order Majlis - Gerai Cik Ani*
${LINE}
*Maklumat pelanggan*
Nama: ${customer.name}
Phone: ${customer.phone}
Alamat majlis: ${customer.address}
Tarikh majlis: ${eventDateText}

*Order*
${list}

${freebieNotes ? `*Percuma:*\n${freebieNotes}\n` : ''}
${LINE}
*Total: RM ${total.toFixed(2)}*
${deposit ? `*Deposit: RM ${parseFloat(deposit).toFixed(2)}*\n*Baki: RM ${balance.toFixed(2)}*\n` : ''}
Thanks! Tolong semak dan confirm balik ya.`.trim();
};

// ----------------------------------------------------------------------------
// Label PDF (Latin-1 sahaja: tiada em dash, tiada emoji)
// ----------------------------------------------------------------------------

export const pdfLabels = {
  delivery: {
    brand: 'Gerai Cik Ani', // KUNCI
    sub: 'ABC & Ubi Lambung', // KUNCI
    title: 'INVOIS',
    to: 'UNTUK:',
    number: 'NO. INVOIS:',
    date: 'TARIKH:',
    head: ['#', 'Item', 'Qty', 'Harga/unit', 'Total'],
    subtotal: 'Subtotal:',
    delivery: 'Delivery:',
    pickup: 'Pickup sendiri:',
    total: 'TOTAL:',
    payTitle: 'Cara bayar:',
    payNote: 'Kami akan WhatsApp QR code untuk bayar.',
    thanks: 'Terima kasih, jumpa lagi!',
  },
  majlis: {
    brand: 'Gerai Cik Ani', // KUNCI
    sub: 'Order Majlis',
    title: 'SEBUT HARGA',
    to: 'UNTUK:',
    addressPrefix: 'Alamat majlis: ',
    number: 'NO. SEBUT HARGA:',
    date: 'TARIKH:',
    eventDate: 'TARIKH MAJLIS:',
    noDate: '-',
    head: ['#', 'Item', 'Qty (set)', 'Harga/unit', 'Total'],
    total: 'TOTAL:',
    deposit: 'DEPOSIT:',
    balance: 'BAKI:',
    noteTitle: 'Nota:',
    note: 'WhatsApp kami untuk confirm order dan bayar deposit.',
    thanks: 'Terima kasih sebab pilih Gerai Cik Ani!',
  },
};
