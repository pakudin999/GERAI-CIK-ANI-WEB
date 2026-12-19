// Ikon makanan & minuman Gerai Cik Ani. SVG buatan sendiri, tiada pustaka luar.
// Garis guna currentColor, aksen duotone guna var(--gc-ikon-2) (fallback currentColor).
// Props: size (lalai 24), className, title (bila ada title, ikon jadi role="img"; kalau tak, aria-hidden).

// Isi duotone: sama gaya dengan ui.jsx (isi lembut tanpa garis, garis currentColor dilukis berasingan)
const ISI = {
  fill: 'var(--gc-ikon-2, currentColor)',
  fillOpacity: 0.28,
  stroke: 'none',
};

// Bentuk berisi: isi duotone + garis currentColor
function Isi({ d }) {
  return (
    <>
      <path d={d} style={ISI} />
      <path d={d} />
    </>
  );
}

// Pembungkus SVG biasa: stroke bulat 1.75, sudut lembut, satu tempat untuk aria.
function Asas({ size = 24, className, title, children }) {
  const tajuk = title ? <title>{title}</title> : null;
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
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : 'true'}
      focusable="false"
    >
      {tajuk}
      {children}
    </svg>
  );
}

// Cendol: mangkuk dengan santan, titik cendol hijau, dan sudu kecil.
export function IkonCendol(props) {
  return (
    <Asas {...props}>
      <Isi d="M3 11.5h18a8.5 8 0 0 1-8.5 7.5h-1A8.5 8 0 0 1 3 11.5Z" />
      <path d="M8.5 21h7" />
      <path d="M6 11.5c0-2.2 2.7-4 6-4s6 1.8 6 4" />
      <circle cx="9" cy="9.2" r="0.7" fill="currentColor" stroke="none" />
      <circle cx="12.2" cy="8" r="0.7" fill="currentColor" stroke="none" />
      <circle cx="15.2" cy="9.4" r="0.7" fill="currentColor" stroke="none" />
      <path d="M17.5 7.5 20 3.5" />
    </Asas>
  );
}

// ABC (ais batu campur): kon ais bertingkat atas gelas kaki pendek.
export function IkonABC(props) {
  return (
    <Asas {...props}>
      <Isi d="M6 11h12l-1.6 8.2a1.5 1.5 0 0 1-1.5 1.3H9.1a1.5 1.5 0 0 1-1.5-1.3L6 11Z" />
      <path d="M7 11c-.2-3 1.7-5.5 5-5.5s5.2 2.5 5 5.5" />
      <path d="M9.5 6.2C9.8 4.5 10.8 3.5 12 3.5s2.2 1 2.5 2.7" />
      <path d="M8.5 15h7" />
    </Asas>
  );
}

// Ais jagung: gelas tinggi dengan butir jagung dan ais.
export function IkonJagung(props) {
  return (
    <Asas {...props}>
      <Isi d="M7 6h10l-1.2 13.2a1.5 1.5 0 0 1-1.5 1.3H9.7a1.5 1.5 0 0 1-1.5-1.3L7 6Z" />
      <path d="M6 6h12" />
      <path d="M12 6V3.5" />
      <path d="M12 9.5v8" />
      <path d="M9.6 10.5v6" />
      <path d="M14.4 10.5v6" />
    </Asas>
  );
}

// Ais jelly: kiub jelly bergoyang atas pinggan kecil.
export function IkonJelly(props) {
  return (
    <Asas {...props}>
      <Isi d="M6.5 8.5 12 5.5l5.5 3v7.5l-5.5 3-5.5-3V8.5Z" />
      <path d="M6.5 8.5 12 11.5l5.5-3" />
      <path d="M12 11.5V19" />
      <path d="M4 21h16" />
      <path d="M10 3.2c.4.6.4 1.2 0 1.8" />
    </Asas>
  );
}

// Ais koko dan kepal coklat: cawan, wap sejuk, dan kepingan coklat.
export function IkonKoko(props) {
  return (
    <Asas {...props}>
      <Isi d="M5 10h12v6.5a4.5 4.5 0 0 1-4.5 4.5h-3A4.5 4.5 0 0 1 5 16.5V10Z" />
      <path d="M17 11.5h1.5a2.5 2.5 0 0 1 0 5H17" />
      <path d="M8.5 3.5c-.8 1 .8 1.7 0 2.8" />
      <path d="M12 3.5c-.8 1 .8 1.7 0 2.8" />
      <path d="M5 13.5h12" />
    </Asas>
  );
}

// Ubi lambung: bebola ubi goreng dalam cawan, sebiji tengah melantun.
export function IkonUbi(props) {
  return (
    <Asas {...props}>
      <Isi d="M5 13.5h14l-1.4 6a1.5 1.5 0 0 1-1.5 1.2H7.9a1.5 1.5 0 0 1-1.5-1.2Z" />
      <path d="M6 13.3a2.7 2.7 0 0 1 4-3.1M18 13.3a2.7 2.7 0 0 0-4-3.1" />
      <path d="M9.3 13.3a2.7 2.7 0 1 1 5.4 0" />
      <circle cx="12" cy="5" r="2.2" />
    </Asas>
  );
}

// Topping: tiga titik topping bertabur (jagung, jelly, cendol) atas mangkuk kecil.
export function IkonTopping(props) {
  return (
    <Asas {...props}>
      <Isi d="M4 14h16a8 6.5 0 0 1-8 6.5A8 6.5 0 0 1 4 14Z" />
      <circle cx="8.5" cy="9.5" r="1.8" />
      <circle cx="15.5" cy="8.5" r="1.8" />
      <circle cx="12" cy="5" r="1.4" />
      <path d="M10 11.5l-.2 1.2" />
      <path d="M14.4 10.5l.3 1.6" />
    </Asas>
  );
}

// Gerai: kedai kecil dengan bumbung belang (awning), kaunter, dan papan tanda.
export function IkonGerai(props) {
  return (
    <Asas {...props}>
      <Isi d="M3.5 9.5 5 4h14l1.5 5.5H3.5Z" />
      <path d="M3.5 9.5a2.8 2.8 0 0 0 5.5 0 2.8 2.8 0 0 0 6 0 2.8 2.8 0 0 0 5.5 0" />
      <path d="M5.5 12.2V20" />
      <path d="M18.5 12.2V20" />
      <path d="M3.5 20h17" />
      <path d="M9 20v-4.5h6V20" />
    </Asas>
  );
}

// Senarai kemas untuk padan kunci kategori (id dalam MENU_CATEGORIES) ke komponen ikon.
export const IKON_MAKANAN = {
  cendol: IkonCendol,
  abc: IkonABC,
  jagung: IkonJagung,
  jelly: IkonJelly,
  koko: IkonKoko,
  ubi: IkonUbi,
  topping: IkonTopping,
  gerai: IkonGerai,
};
