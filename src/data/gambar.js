import cendolH from '../assets/menu/home-cendol.webp';
import abcH from '../assets/menu/home-abc.webp';
import jagungH from '../assets/menu/home-jagung.webp';
import jellyH from '../assets/menu/home-jelly.webp';
import kokoH from '../assets/menu/home-koko.webp';
import cendolK from '../assets/menu/home-cendol-360.webp';
import abcK from '../assets/menu/home-abc-360.webp';
import jagungK from '../assets/menu/home-jagung-360.webp';
import jellyK from '../assets/menu/home-jelly-360.webp';
import kokoK from '../assets/menu/home-koko-360.webp';
import ubiK from '../assets/menu/home-ubi-360.webp';
import cendolS from '../assets/menu/banner-cendol-800.webp';
import cendolL from '../assets/menu/banner-cendol-1280.webp';
import abcS from '../assets/menu/banner-abc-800.webp';
import abcL from '../assets/menu/banner-abc-1280.webp';
import jagungS from '../assets/menu/banner-jagung-800.webp';
import jagungL from '../assets/menu/banner-jagung-1280.webp';
import jellyS from '../assets/menu/banner-jelly-800.webp';
import jellyL from '../assets/menu/banner-jelly-1280.webp';
import kokoS from '../assets/menu/banner-koko-800.webp';
import kokoL from '../assets/menu/banner-koko-1280.webp';
import item0 from '../assets/menu/item-abc.webp';
import item1 from '../assets/menu/item-ais-cikong.webp';
import item2 from '../assets/menu/item-ais-jagung.webp';
import item3 from '../assets/menu/item-ais-jelly-limau-asam-boy.webp';
import item4 from '../assets/menu/item-ais-jelly-mix.webp';
import item5 from '../assets/menu/item-ais-kepal-coklat-special.webp';
import item6 from '../assets/menu/item-ais-koko-biasa.webp';
import item7 from '../assets/menu/item-ais-koko-special.webp';
import item8 from '../assets/menu/item-cendol-special.webp';
import item9 from '../assets/menu/item-cendol-biasa.webp';
import item10 from '../assets/menu/item-cendol-kacang.webp';
import item11 from '../assets/menu/item-cendol-jagung.webp';
import item12 from '../assets/menu/item-cendol-pulut.webp';
import item13 from '../assets/menu/item-cendol-cincau.webp';
import item14 from '../assets/menu/item-abc-ori-gula-melaka.webp';
import item15 from '../assets/menu/item-abc-cendol.webp';
import item16 from '../assets/menu/item-ais-jagung-biasa.webp';
import item17 from '../assets/menu/item-ais-kepal-coklat-viral.webp';
import item18 from '../assets/menu/item-ubi-lambung-10.webp';
import item19 from '../assets/menu/item-ubi-lambung-20.webp';
import item20 from '../assets/menu/item-ubi-lambung-35.webp';
import item21 from '../assets/menu/item-ubi-lambung-coklat.webp';
import kacangJagung from '../assets/menu/item-cendol-kacang-jagung.webp';
import ubiH from '../assets/menu/home-ubi.webp';
import ubiS from '../assets/menu/banner-ubi-800.webp';
import ubiL from '../assets/menu/banner-ubi-1280.webp';
import majlisS from '../assets/menu/banner-majlis-800.webp';
import majlisL from '../assets/menu/banner-majlis-1280.webp';

// Gambar besar setiap kategori. pos: titik fokus supaya cawan tak terpotong.
export const GAMBAR_KATEGORI = {
  cendol: { kecil: cendolS, besar: cendolL, pos: '50% 50%' },
  abc: { kecil: abcS, besar: abcL, pos: '50% 50%' },
  jagung: { kecil: jagungS, besar: jagungL, pos: '50% 50%' },
  jelly: { kecil: jellyS, besar: jellyL, pos: '50% 50%' },
  koko: { kecil: kokoS, besar: kokoL, pos: '65% 50%' },
  ubi: { kecil: ubiS, besar: ubiL, pos: '50% 45%' },
};

// Gambar kecil ikut nama item dalam constants.js. Item tanpa gambar guna ikon kategori.
export const GAMBAR_ITEM = {
  'ABC Biasa': item0,
  'Ais Cikong': item1,
  'Special + Jagung': item2,
  'Ais Jelly Limau Asam Boy': item3,
  'Ais Jelly Mix': item4,
  'Ais Kepal Coklat Special (mix topping)': item5,
  'Ais Koko Biasa': item6,
  'Ais Koko Special (mix topping)': item7,
  'Cendol Special++': item8,
  'Cendol Biasa': item9,
  'Cendol Kacang': item10,
  'Cendol Jagung': item11,
  'Cendol Pulut': item12,
  'Cendol Cincau': item13,
  'ABC Ori Gula Melaka': item14,
  'ABC + Cendol (2 dalam 1)': item15,
  'Ais Jagung Biasa': item16,
  'Ais Kepal Coklat VIRAL': item17,
  'Ubi Lambung - Set 10 pcs': item18,
  'Ubi Lambung - Set 20 pcs': item19,
  'Ubi Lambung - Set 35 pcs': item20,
  'Ubi Lambung - Add On Topping': item21,
};

// Gambar kecil wakil kategori (page Order).
export const GAMBAR_WAKIL = { cendol: item8, abc: item0, jagung: item2, jelly: item3, koko: item7, ubi: item19 };

// Potongan dekat untuk kotak kategori di Home.
export const GAMBAR_HOME = { cendol: cendolH, abc: abcH, jagung: jagungH, jelly: jellyH, koko: kokoH, ubi: ubiH };

// Versi kecil untuk telefon.
export const GAMBAR_HOME_KECIL = { cendol: cendolK, abc: abcK, jagung: jagungK, jelly: jellyK, koko: kokoK, ubi: ubiK };

// Gambar set cendol di Order Majlis.
export const GAMBAR_SET = { 'Cendol Biasa': item9, 'Cendol + Kacang': item10, 'Cendol + Kacang + Jagung': kacangJagung };

export const GAMBAR_MAJLIS = { kecil: majlisS, besar: majlisL };
