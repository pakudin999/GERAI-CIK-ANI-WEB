import React from 'react';
import { BENTUK_WHATSAPP, BENTUK_WAZE, BENTUK_GOOGLE_MAPS } from './logo-bentuk.js';

// Logo luar berwarna rasmi. Warna dalam tokens.css, bentuk dalam logo-bentuk.js.
const buat = (bentuk) => ({ size = 20, className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true" focusable="false">
    {bentuk.map(([warna, d]) => <path key={d} fill={`var(${warna})`} d={d} />)}
  </svg>
);

export const LogoWhatsApp = buat(BENTUK_WHATSAPP);
export const LogoWaze = buat(BENTUK_WAZE);
export const LogoGoogleMaps = buat(BENTUK_GOOGLE_MAPS);
