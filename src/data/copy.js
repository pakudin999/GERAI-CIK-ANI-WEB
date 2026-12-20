// Semua teks pelanggan (Melayu rojak English, santai) + templat mesej WhatsApp + label PDF.
// Ikut glosari-bahasa.md. Nilai (nama, harga, tarikh) sentiasa dihantar sebagai hujah, jangan taip di sini.
// Teks KUNCI (nama gerai, tagline, alamat, waktu, ABC CENDOL... ) kekal tepat.

const LINE = '━━━━━━━━━━━━━━━';

export const copy = {
  brand: {
    eyebrow: 'Pemanis mulut anda sekeluarga', // tagline gerai (sama dengan title web)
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

  hubungi: {
    mesej: 'Hi, saya dari website. Saya nak order.',
    waAria: (no) => `WhatsApp ${no}`,
  },

  home: {
    pill: 'Fresh • Sedap • Mesra Keluarga', // KUNCI
    h1Line1: 'Selamat datang ke',
    h1Name: 'Gerai Cik Ani', // KUNCI
    lead: 'Macam-macam ada kat sini, dari aneka ais sampai ubi lambung. Pilih je apa yang teringin, terus order ikut WhatsApp.',
    ctaMenu: 'Tengok menu',
    ctaOrder: 'Order sekarang',
    addressLabel: 'Lokasi gerai',
    address: 'NO18 TAPAK PENJAJA JALAN TEMBIKAI 7 TAMAN KOTA MASAI', // KUNCI
    addressNote: '(Depan Pasarayaku)', // KUNCI
    hoursLabel: 'Waktu buka',
    days: 'Isnin - Ahad', // KUNCI
    hours: '11:30 AM - 6:30 PM', // KUNCI
  },

  jual: {
    from: 'Dari',
    semua: 'Semua menu',
    aisName: 'Aneka ais',
    aisText: 'Tekan mana yang teringin, tengok pilihan dan harga.',
    ubiText: 'Bebola ubi goreng, rangup kat luar, lembut kat dalam. Senang nak share ramai-ramai.',
    ubiCta: 'Tengok detail',
  },

  // Fakta umum ubi lambung (bukan resipi rahsia gerai). Kalau resipi gerai lain, ubah kat sini.
  ubi: {
    name: 'Ubi Lambung',
    lead: 'Bulat, rangup kat luar dan lembut kat dalam. Sekali start makan, susah nak stop.',
    ctaOrder: 'Order ubi lambung',
    priceTitle: 'Pilih set',
    whatTitle: 'Apa itu ubi lambung?',
    what: [
      'Ubi lambung ialah snek bebola ubi goreng. Biasanya dibuat dari ubi keledek yang dilenyek, digaul dengan tepung dan sedikit gula.',
      'Boleh makan macam tu je, atau tambah topping kalau nak lagi sedap. Paling best makan masa panas.',
    ],
    howTitle: 'Macam mana ia dibuat?',
    how: [
      'Ubi dikukus atau direbus sampai lembut',
      'Dilenyek dan digaul dengan tepung',
      'Dibentuk jadi bebola kecil',
      'Digoreng sampai kekuningan dan rangup',
    ],
    eventTitle: 'Ubi lambung untuk majlis',
    ctaEvent: 'Order untuk majlis',
  },

  menu: {
    h1: 'Menu Gerai Cik Ani',
    lead: 'Pilih dulu kat sini, lepas tu order untuk pickup atau Lalamove.',
  },

  booking: {
    h1: 'Order online',
    lead: 'Order Biasa untuk pickup atau Lalamove. Order Majlis untuk kenduri dan event.',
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
    caraTitle: 'Cara ambil order',
    pickup: 'Pickup sendiri',
    pickupInfo: 'Ambil di gerai',
    lalamove: 'Lalamove',
    lalamoveInfo: 'Bayar asing',
    lalamoveNota: 'Isi alamat penuh. Harga Lalamove kami bagitahu di WhatsApp, tak termasuk dalam total ni.',
    rehat: 'Rehat Solat Jumaat: 12.00 tengah hari - 2.00 petang', // KUNCI
    totalLabel: 'Total',
    formTitle: 'Isi maklumat',
    phName: 'Nama penuh *',
    phPhone: 'No. phone (WhatsApp) *',
    phAddress: 'Alamat penuh *',
    phNotes: 'Nota tambahan (contoh: landmark, no. rumah)',
    submit: 'Confirm order',
    submitDone: 'Siap! Check WhatsApp',
    // Untuk fasa seterusnya (OrderBar / toast / sub butang):
    submitSub: 'Order terus masuk WhatsApp kami',
    barHintDone: 'Dah lengkap, boleh confirm',
    barHintMissing: (first) => `Kurang: ${first}`,
    missingPrefix: 'Lagi kena isi:',
    // Nama medan kurang (susunan sama dengan semakan asal)
    missing: {
      item: 'Item',
      name: 'Nama',
      phone: 'Phone',
      address: 'Alamat',
    },
  },

  admin: {
    cap: 'Admin',
    loginTajuk: 'Login admin',
    password: 'Password',
    masuk: 'Login',
    semak: 'Tengah semak...',
    keluar: 'Logout',
    buatTajuk: 'Buat resit PDF',
    cara: 'Tekan link resit dalam WhatsApp order, atau copy mesej order tu dan paste kat sini.',
    tampal: 'Mesej order dari WhatsApp',
    buka: 'Buka order',
    tiadaLink: 'Link resit tak jumpa. Copy satu mesej penuh, jangan tinggal bahagian bawah.',
    lain: 'Buat resit order lain',
    ralat: {
      salah: 'Password salah. Cuba lagi.',
      had: 'Dah banyak kali salah. Tunggu 15 minit, lepas tu cuba lagi.',
      setup: 'Password admin belum di-setup di Vercel.',
      rangkaian: 'Tak dapat sambung. Check internet dan cuba lagi.',
    },
  },

  // Isi order dalam page admin
  resit: {
    tarikh: 'Tarikh order',
    jam: 'Jam order',
    tarikhMajlis: 'Tarikh majlis',
    nota: 'Nota',
    peta: 'Buka peta',
    lalamove: 'Lalamove (check harga dan hantar screenshot di chat)',
    percuma: 'percuma pulut',
    kongsi: 'Share resit',
    download: 'Download resit PDF',
    sedia: 'Tengah siapkan resit...',
    gagal: 'Alamak, resit tak jadi. Refresh page ni dan cuba lagi.',
    beza: (asal, kini) => `Semak dulu: jumlah dalam order ${asal}, tapi ikut harga menu sekarang ${kini}.`,
    rosakTajuk: 'Link resit tak lengkap',
    rosak: 'Buka semula link penuh dari mesej WhatsApp order tu.',
  },

  majlis: {
    cendolTitle: 'Set cendol',
    phQty: (minQty) => `Kuantiti set (min ${minQty})`,
    belowMin: (minQty) => `Minimum ${minQty} set. Tambah lagi ya.`,
    tierRange: (min, max) => `${min}-${max} set`,
    tierUp: (min) => `${min} set ke atas`,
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
    servisTitle: 'Servis majlis',
    hantar: 'Hantar sahaja',
    hantarInfo: 'Pihak majlis uruskan',
    jaga: 'Hantar + jaga',
    jagaInfo: 'Orang kami jaga makanan',
    cajNota: 'Caj servis kita bincang di WhatsApp, tak termasuk dalam total ni.',
    dateLabel: 'Tarikh majlis *',
    depositInputLabel: 'Deposit (kalau ada)',
    phDeposit: '0.00',
    submit: 'Minta sebut harga',
    submitDone: 'Siap! Check WhatsApp',
    submitSub: 'Terus masuk WhatsApp kami',
    incomplete: 'Pilih set cendol atau pakej ubi, lepas tu isi semua yang ada tanda *',
    barHintDone: 'Dah lengkap, boleh minta sebut harga',
  },
};

// ----------------------------------------------------------------------------
// Mesej WhatsApp
// ----------------------------------------------------------------------------

// o: order dari lib/order.js. Link: peta (alamat pelanggan), resit (untuk owner).
const kepala = (tajuk, masa) => `*${tajuk} - Gerai Cik Ani*
ABC CENDOL & UBI LAMBUNG BUS STAND TAMAN KOTA MASAI
${LINE}
${masa}`;

const kaki = ({ peta, resit }) => `${peta ? `*Lokasi di Google Maps:*
${peta}

` : ''}*Resit (admin sahaja):*
${resit}`;

export const waDelivery = (o, { masa, ...link }) => {
  const c = o.customer;
  const rm = (n) => `RM ${n.toFixed(2)}`;
  return `
${kepala('Order baru', `*Tarikh:* ${masa}`)}

*Maklumat pelanggan*
Nama: ${c.name.trim()}
Phone: ${c.phone.trim()}
${o.lalamove ? `Alamat: ${c.address.trim()}\n` : ''}Cara ambil: *${o.lalamove ? 'Lalamove' : 'Pickup sendiri'}*

*Order*
${o.items.map((i, n) => `${n + 1}. ${i.name}\n    ${i.quantity} x ${rm(i.price)} = *${rm(i.price * i.quantity)}*`).join('\n')}
${LINE}
*TOTAL MAKANAN: ${rm(o.total)}*${o.lalamove ? '\nHarga Lalamove: bincang di chat, bayar asing' : ''}
${LINE}

*Nota:* ${c.notes?.trim() || 'Tiada'}

${kaki(link)}

${o.lalamove ? 'Thanks! Tolong bagitahu harga Lalamove ke alamat ni, dan hantar QR code untuk bayar ya.' : 'Thanks! Boleh hantar QR code untuk bayar ya.'}
Kalau lambat reply, saya call ya.`.trim();
};

export const waMajlis = (o, { masa, tarikhMajlis, ...link }) => {
  const c = o.customer;
  const rm = (n) => `RM ${n.toFixed(2)}`;
  const baris = (i) => (i.description ? `${i.description} = *${rm(i.price)}*` : `${i.quantity} set x ${rm(i.price)} = *${rm(i.price * i.quantity)}*${i.percuma ? '\n    Percuma pulut' : ''}`);
  return `
${kepala('Order Majlis', `*Tarikh order:* ${masa}\n*Tarikh majlis:* ${tarikhMajlis}`)}

*Maklumat pelanggan*
Nama: ${c.name.trim()}
Phone: ${c.phone.trim()}
Alamat majlis: ${c.address.trim()}
Servis: *${o.jaga ? 'Hantar + orang jaga makanan' : 'Hantar sahaja'}*

*Order*
${o.items.map((i, n) => `${n + 1}. ${i.name}\n    ${baris(i)}`).join('\n')}
${LINE}
*TOTAL: ${rm(o.total)}*${o.deposit ? `\nDeposit: ${rm(o.deposit)}\n*BAKI: ${rm(o.balance)}*` : ''}
Caj ${o.jaga ? 'hantar dan orang jaga' : 'hantar'}: bincang di chat, bayar asing
${LINE}

${kaki(link)}

Thanks! Tolong semak, confirm balik dan bagitahu caj ${o.jaga ? 'hantar dengan orang jaga' : 'hantar'} ya.`.trim();
};

// ----------------------------------------------------------------------------
// Label PDF (invois dan sebut harga)
// ----------------------------------------------------------------------------

export const pdfLabels = {
  delivery: {
    sub: 'ABC & Ubi Lambung', // KUNCI
    title: 'INVOIS',
    to: 'Untuk',
    date: 'Tarikh order',
    time: 'Jam order',
    address: 'Alamat',
    notes: 'Nota',
    items: 'Order',
    cara: 'Cara ambil',
    pickup: 'Pickup sendiri',
    lalamove: 'Lalamove (dibayar asing, tak termasuk dalam total)',
    total: 'Total',
    noteTitle: 'Cara bayar',
    note: 'Kami akan WhatsApp QR code untuk bayar.',
    thanks: 'Terima kasih, jumpa lagi!',
  },
  majlis: {
    sub: 'Order Majlis',
    title: 'SEBUT HARGA',
    to: 'Untuk',
    date: 'Tarikh order',
    time: 'Jam order',
    address: 'Alamat majlis',
    servis: 'Servis',
    hantar: 'Hantar sahaja (pihak majlis uruskan)',
    jaga: 'Hantar dan orang kami jaga makanan',
    eventDate: 'Tarikh majlis',
    noDate: '-',
    items: 'Order majlis',
    unit: 'set',
    freebie: 'Percuma pulut',
    total: 'Total',
    deposit: 'Deposit',
    balance: 'Baki',
    noteTitle: 'Nota',
    note: 'WhatsApp kami untuk confirm order dan bayar deposit. Caj servis dibincang di WhatsApp, tak termasuk dalam total ni.',
    thanks: 'Terima kasih sebab pilih Gerai Cik Ani!',
  },
};
