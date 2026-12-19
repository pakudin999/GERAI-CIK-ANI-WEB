// Ikon UI Gerai Cik Ani. SVG buatan sendiri, tiada pustaka luar.
// Spesifikasi: viewBox 24x24, stroke 1.75 bulat, warna garis = currentColor,
// isi duotone = var(--gc-ikon-2) (opacity 0.28). Props: size (lalai 24), className, title.
// Tiada title -> aria-hidden (hiasan). Ada title -> role="img" + <title>.

// Gaya isi duotone (warna kedua, lembut, tiada garis)
const ISI = {
  fill: 'var(--gc-ikon-2, currentColor)',
  fillOpacity: 0.28,
  stroke: 'none',
};

// Pembungkus asas semua ikon
function Asas({ size = 24, className, title, children, style }) {
  const a11y = title
    ? { role: 'img', 'aria-label': title }
    : { 'aria-hidden': 'true', focusable: 'false' };
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      {...a11y}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

// Rumah: bumbung, dinding dan pintu (nav Utama)
export function IkonRumah(props) {
  return (
    <Asas {...props}>
      <path style={ISI} d="M5 10.5 12 4.5l7 6V19a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" />
      <path d="M3.5 11 12 3.8 20.5 11" />
      <path d="M5 9.8V19a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.8" />
      <path d="M10 20v-4.5a2 2 0 0 1 4 0V20" />
    </Asas>
  );
}

// Menu: kad senarai dengan baris item (nav Menu)
export function IkonMenu(props) {
  return (
    <Asas {...props}>
      <rect style={ISI} x="4" y="3.5" width="16" height="17" rx="3" />
      <rect x="4" y="3.5" width="16" height="17" rx="3" />
      <path d="M8 9h8M8 13h8M8 17h4.5" />
    </Asas>
  );
}

// Hamburger: tiga garis untuk buka laci menu (kalau perlu)
export function IkonHamburger(props) {
  return (
    <Asas {...props}>
      <path d="M4 7h16M4 12h16M4 17h10" />
    </Asas>
  );
}

// Tempahan (Order): papan klip dengan tanda semak
export function IkonTempahan(props) {
  return (
    <Asas {...props}>
      <rect style={ISI} x="5" y="5" width="14" height="16" rx="3" />
      <rect x="5" y="5" width="14" height="16" rx="3" />
      <path d="M9.5 3.8h5a.8.8 0 0 1 .8.8v1.4a.8.8 0 0 1-.8.8h-5a.8.8 0 0 1-.8-.8V4.6a.8.8 0 0 1 .8-.8z" />
      <path d="m9 13.5 2.2 2.2L15.2 11.7" />
    </Asas>
  );
}

// Lokasi: pin peta dengan titik tengah
export function IkonLokasi(props) {
  return (
    <Asas {...props}>
      <path style={ISI} d="M12 21s-6.5-5.7-6.5-11a6.5 6.5 0 0 1 13 0c0 5.3-6.5 11-6.5 11z" />
      <path d="M12 21s-6.5-5.7-6.5-11a6.5 6.5 0 0 1 13 0c0 5.3-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.4" />
    </Asas>
  );
}

// Jam: muka jam dengan jarum (waktu operasi)
export function IkonJam(props) {
  return (
    <Asas {...props}>
      <circle style={ISI} cx="12" cy="12" r="8.75" />
      <circle cx="12" cy="12" r="8.75" />
      <path d="M12 7.5V12l3 2" />
    </Asas>
  );
}

// WhatsApp: gelembung chat dengan gagang telefon (lukisan sendiri, bukan logo jenama)
export function IkonWhatsApp(props) {
  return (
    <Asas {...props}>
      <path style={ISI} d="M4 20.2l1.2-4.1A8.5 8.5 0 1 1 8.2 19z" />
      <path d="M4 20.2l1.2-4.1A8.5 8.5 0 1 1 8.2 19z" />
      <path d="M9.3 8.4c-.4.5-.5 1.2-.2 2 .8 2.1 2.4 3.7 4.5 4.5.8.3 1.5.1 2-.3l.5-.5a.6.6 0 0 0 0-.8l-1.3-.9a.6.6 0 0 0-.8.1l-.5.5a4.2 4.2 0 0 1-1.9-1.9l.5-.5a.6.6 0 0 0 .1-.8l-.9-1.3a.6.6 0 0 0-.8 0z" />
    </Asas>
  );
}

// Troli (Cart): bakul dengan pemegang dan dua roda
export function IkonTroli(props) {
  return (
    <Asas {...props}>
      <path style={ISI} d="M7 8h13l-1.8 7H8.6z" />
      <path d="M3 4h2.4l2.6 11h10.2l2-7.2H6.8" />
      <circle cx="9.5" cy="19" r="1.3" />
      <circle cx="17" cy="19" r="1.3" />
    </Asas>
  );
}

// Tambah: tanda campur (butang qty)
export function IkonTambah(props) {
  return (
    <Asas {...props}>
      <path d="M12 5.5v13M5.5 12h13" />
    </Asas>
  );
}

// Tolak: tanda tolak (butang qty)
export function IkonTolak(props) {
  return (
    <Asas {...props}>
      <path d="M5.5 12h13" />
    </Asas>
  );
}

// Buang: tong sampah dengan penutup dan dua garis
export function IkonBuang(props) {
  return (
    <Asas {...props}>
      <path style={ISI} d="M6 7.5h12l-.9 11.4a1.5 1.5 0 0 1-1.5 1.1H8.4a1.5 1.5 0 0 1-1.5-1.1z" />
      <path d="M4 7h16" />
      <path d="M9 7V5.2a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V7" />
      <path d="M6 7.5l.9 11.4a1.5 1.5 0 0 0 1.5 1.1h7.2a1.5 1.5 0 0 0 1.5-1.1L18 7.5" />
      <path d="M10 11v5M14 11v5" />
    </Asas>
  );
}

// Hantar (Delivery): van penghantaran dengan dua roda
export function IkonHantar(props) {
  return (
    <Asas {...props}>
      <rect style={ISI} x="3" y="7" width="11" height="10.5" rx="1.5" />
      <path d="M5 17.5H4.5A1.5 1.5 0 0 1 3 16V8.5A1.5 1.5 0 0 1 4.5 7H12.5A1.5 1.5 0 0 1 14 8.5V17.5H9" />
      <path d="M14 10h3.6l3.4 3.5V17.5h-1.5M15.5 17.5H14" />
      <circle cx="7" cy="17.5" r="2" />
      <circle cx="17.5" cy="17.5" r="2" />
    </Asas>
  );
}

// Ambil sendiri (Pickup): beg kedai dengan pemegang
export function IkonAmbilSendiri(props) {
  return (
    <Asas {...props}>
      <path style={ISI} d="M5.2 8.5h13.6l-.9 10.9a1.5 1.5 0 0 1-1.5 1.1H7.6a1.5 1.5 0 0 1-1.5-1.1z" />
      <path d="M5.2 8.5h13.6l-.9 10.9a1.5 1.5 0 0 1-1.5 1.1H7.6a1.5 1.5 0 0 1-1.5-1.1z" />
      <path d="M9 8.5V7a3 3 0 0 1 6 0v1.5" />
    </Asas>
  );
}

// Kalendar: tarikh dengan dua gelang dan garis kepala
export function IkonKalendar(props) {
  return (
    <Asas {...props}>
      <rect style={ISI} x="4" y="5.5" width="16" height="14.5" rx="3" />
      <rect x="4" y="5.5" width="16" height="14.5" rx="3" />
      <path d="M4 10.5h16M8.5 3.5v4M15.5 3.5v4" />
      <path d="M8.5 14.5h.01M12 14.5h.01M15.5 14.5h.01" />
    </Asas>
  );
}

// Semak: tanda betul dalam bulatan (berjaya, siap)
export function IkonSemak(props) {
  return (
    <Asas {...props}>
      <circle style={ISI} cx="12" cy="12" r="9" />
      <path d="m7.8 12.4 3 3 5.6-6.3" />
    </Asas>
  );
}

// PDF / Invois: kertas dilipat sudut dengan baris teks
export function IkonPdf(props) {
  return (
    <Asas {...props}>
      <path style={ISI} d="M7 3.5h7l4.5 4.5v11.5a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1z" />
      <path d="M7 3.5h7l4.5 4.5v11.5a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1z" />
      <path d="M14 3.5V8h4.5" />
      <path d="M9 13h6M9 16.5h4" />
    </Asas>
  );
}

// Anak panah: lalai ke kanan, guna prop arah untuk kiri/atas/bawah
export function IkonAnakPanah({ arah = 'kanan', style, ...props }) {
  const putar = { kanan: 0, bawah: 90, kiri: 180, atas: 270 }[arah] ?? 0;
  return (
    <Asas {...props} style={{ transform: putar ? `rotate(${putar}deg)` : undefined, ...style }}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Asas>
  );
}

// Tutup: silang (tutup modal, buang toast)
export function IkonTutup(props) {
  return (
    <Asas {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Asas>
  );
}

// Orang: kepala dan bahu (nama pelanggan)
export function IkonOrang(props) {
  return (
    <Asas {...props}>
      <circle style={ISI} cx="12" cy="8" r="3.75" />
      <circle cx="12" cy="8" r="3.75" />
      <path d="M4.8 20.2a7.2 7.2 0 0 1 14.4 0" />
    </Asas>
  );
}

// Telefon: gagang klasik (nombor phone)
export function IkonTelefon(props) {
  return (
    <Asas {...props}>
      <path style={ISI} d="M5 4.8A1.3 1.3 0 0 1 6.3 3.5h2.4l1.6 4-2 1.3a11 11 0 0 0 5.9 5.9l1.3-2 4 1.6v2.4a1.3 1.3 0 0 1-1.3 1.3C10.8 18 5.2 12.3 5 4.8z" />
      <path d="M5 4.8A1.3 1.3 0 0 1 6.3 3.5h2.4l1.6 4-2 1.3a11 11 0 0 0 5.9 5.9l1.3-2 4 1.6v2.4a1.3 1.3 0 0 1-1.3 1.3C10.8 18 5.2 12.3 5 4.8z" />
    </Asas>
  );
}

// Amaran: segi tiga dengan tanda seru (ralat, perlu semak)
export function IkonAmaran(props) {
  return (
    <Asas {...props}>
      <path style={ISI} d="M12 4 21 19.2a.9.9 0 0 1-.8 1.3H3.8a.9.9 0 0 1-.8-1.3z" />
      <path d="M12 4 21 19.2a.9.9 0 0 1-.8 1.3H3.8a.9.9 0 0 1-.8-1.3z" />
      <path d="M12 10v4.2M12 17.2h.01" />
    </Asas>
  );
}

// Info: bulatan dengan huruf i (maklumat tambahan)
export function IkonInfo(props) {
  return (
    <Asas {...props}>
      <circle style={ISI} cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5.2M12 7.8h.01" />
    </Asas>
  );
}

// Majlis: hadiah dengan reben (order majlis / event)
export function IkonMajlis(props) {
  return (
    <Asas {...props}>
      <rect style={ISI} x="4" y="9.5" width="16" height="10.5" rx="2" />
      <rect x="4" y="9.5" width="16" height="10.5" rx="2" />
      <path d="M3 9.5h18M12 9.5V20" />
      <path d="M12 9.5C9.5 9.5 8 8.3 8 6.8 8 5.6 8.9 4.8 10 4.8c1.4 0 2 2.3 2 4.7zM12 9.5c2.5 0 4-1.2 4-2.7 0-1.2-.9-2-2-2-1.4 0-2 2.3-2 4.7z" />
    </Asas>
  );
}

// Nota: kertas dengan garis tulisan (nota untuk Cik Ani)
export function IkonNota(props) {
  return (
    <Asas {...props}>
      <rect style={ISI} x="5" y="3.5" width="14" height="17" rx="2.5" />
      <rect x="5" y="3.5" width="14" height="17" rx="2.5" />
      <path d="M8.5 9h7M8.5 12.5h7M8.5 16h4" />
    </Asas>
  );
}

// Kembang: chevron bawah (buka/tutup accordion)
export function IkonKembang(props) {
  return (
    <Asas {...props}>
      <path d="m6 9.5 6 6 6-6" />
    </Asas>
  );
}

// Peta nama -> komponen, untuk panggilan dinamik
export const IKON_UI = {
  rumah: IkonRumah,
  menu: IkonMenu,
  hamburger: IkonHamburger,
  tempahan: IkonTempahan,
  lokasi: IkonLokasi,
  jam: IkonJam,
  whatsapp: IkonWhatsApp,
  troli: IkonTroli,
  tambah: IkonTambah,
  tolak: IkonTolak,
  buang: IkonBuang,
  hantar: IkonHantar,
  ambilSendiri: IkonAmbilSendiri,
  kalendar: IkonKalendar,
  semak: IkonSemak,
  pdf: IkonPdf,
  anakPanah: IkonAnakPanah,
  tutup: IkonTutup,
  orang: IkonOrang,
  telefon: IkonTelefon,
  amaran: IkonAmaran,
  info: IkonInfo,
  majlis: IkonMajlis,
  nota: IkonNota,
  kembang: IkonKembang,
};
