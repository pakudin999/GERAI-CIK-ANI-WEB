import React, { useId } from 'react';

// Ikon jenama Gerai Cik Ani: semangkuk cendol ringkas (mangkuk + ais + titik cendol).
// Props sama semua: size, className, title. aria-hidden bila tiada title.
// Pewarnaan: currentColor untuk garis, var(--gc-ikon-2) untuk isi duotone.

const asas = (size, title, className) => ({
  width: size,
  height: size,
  className,
  role: title ? 'img' : undefined,
  'aria-hidden': title ? undefined : true,
  focusable: 'false',
});

const Tajuk = ({ title }) => (title ? <title>{title}</title> : null);

const DUO = 'var(--gc-ikon-2, currentColor)';

// IkonJenama: tanda garis duotone 24x24, guna dalam nav/butang/footer bila nak ikut warna teks.
export const IkonJenama = ({ size = 24, className, title }) => (
  <svg {...asas(size, title, className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <Tajuk title={title} />
    <path d="M6.5 11.5a5.5 5.5 0 0 1 11 0z" fill={DUO} fillOpacity="0.28" />
    <path d="M4 12h16c0 4.4-3.6 7.8-8 7.8S4 16.4 4 12z" />
    <path d="M9.5 21.5h5" />
    <circle cx="9.7" cy="9" r="0.6" fill="currentColor" />
    <circle cx="12.4" cy="7.8" r="0.6" fill="currentColor" />
    <circle cx="14.8" cy="9.4" r="0.6" fill="currentColor" />
  </svg>
);

// IkonJenamaKecil: versi paling ringkas (isi padu, tiada titik halus) untuk nav 16-20px.
export const IkonJenamaKecil = ({ size = 20, className, title }) => (
  <svg {...asas(size, title, className)} viewBox="0 0 24 24" fill="currentColor">
    <Tajuk title={title} />
    <path d="M6 11a6 6 0 0 1 12 0z" fill={DUO} fillOpacity="0.55" />
    <path d="M3.5 12.5h17c0 4.6-3.8 8-8.5 8s-8.5-3.4-8.5-8z" />
  </svg>
);

// TandaJenama: lencana penuh 48x48 (jubin gelap + mangkuk gradient), untuk hero, footer, kad share.
export const TandaJenama = ({ size = 48, className, title }) => {
  const id = useId().replace(/:/g, '');
  return (
    <svg {...asas(size, title, className)} viewBox="0 0 64 64">
      <Tajuk title={title} />
      <defs>
        <linearGradient id={`gcm${id}`} x1="10" y1="34" x2="54" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#C9208F" />
          <stop offset="1" stopColor="#6C2FC4" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="#150B22" />
      <path d="M15 34C15 24 22 17 32 17s17 7 17 17z" fill="#F79DD6" />
      <circle cx="25" cy="27" r="3.4" fill="#C9208F" />
      <circle cx="33.5" cy="22.5" r="3.4" fill="#8447E0" />
      <circle cx="41" cy="29" r="3.4" fill="#C9208F" />
      <path d="M10 35h44c0 11-9 19-22 19S10 46 10 35z" fill={`url(#gcm${id})`} />
      <rect x="8" y="32" width="48" height="5" rx="2.5" fill="#FBC6E8" />
      <rect x="24" y="55" width="16" height="3.5" rx="1.75" fill="#A580F2" />
    </svg>
  );
};

// TandaJenamaMono: tanda satu warna (currentColor) tanpa jubin, untuk atas latar pink atau cetakan.
export const TandaJenamaMono = ({ size = 48, className, title }) => (
  <svg {...asas(size, title, className)} viewBox="0 0 64 64" fill="currentColor">
    <Tajuk title={title} />
    <path d="M15 33C15 23 22 16 32 16s17 7 17 17z" fillOpacity="0.55" />
    <path d="M9 35h46c0 11-9.500 19-23 19S9 46 9 35z" />
    <rect x="24" y="56" width="16" height="4" rx="2" />
  </svg>
);
