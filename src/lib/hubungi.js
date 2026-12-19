import { WHATSAPP_NUMBER } from '../data/constants.js';
import { buildUrl } from './whatsapp.js';
import { copy } from '../data/copy.js';

// 60165774575 -> 016-577 4575 (paparan sahaja, nombor asal tak diubah)
export const nomborPapar = WHATSAPP_NUMBER.replace(/^6(\d{3})(\d{3})(\d{4})$/, '$1-$2 $3');
export const urlWhatsApp = buildUrl(copy.hubungi.mesej);

// Titik gerai di Google Maps ("Abc CENDOL Milo kepal GERAI cik ani", nombor telefon sama).
export const urlWaze = 'https://waze.com/ul?ll=1.4831241,103.9539993&navigate=yes';
export const urlGoogleMaps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Gerai Cik Ani, Jalan Tembikai 7, Taman Kota Masai')}`;
