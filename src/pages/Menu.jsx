import React, { useState, useEffect } from 'react';
import { MENU_CATEGORIES } from '../data/constants.js';
import { KUMPULAN } from '../data/kumpulan.js';
import { GAMBAR_KATEGORI, GAMBAR_ITEM } from '../data/gambar.js';
import { copy } from '../data/copy.js';
import Harga from '../components/Harga.jsx';
import { fotoHalus, SAIZ_BANNER } from '../lib/foto.js';
import { ikonKategori } from '../icons';

// Halaman Menu: senarai harga sahaja. Pill kategori di atas untuk lompat terus ke kategori.
const Menu = ({ kategoriMula = null }) => {
  const [aktif, setAktif] = useState(kategoriMula);

  // Datang dari jubin Home: terus ke kategori yang dipilih.
  useEffect(() => {
    if (kategoriMula) document.getElementById(`menu-${kategoriMula}`)?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, [kategoriMula]);

  const lompat = (id) => {
    setAktif(id);
    const el = document.getElementById(`menu-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div id="menuPage" className="gc-container gc-page gc-stack">
      <header className="gc-stack gc-stack--sm">
        <h1 className="gc-h1">{copy.menu.h1}</h1>
        <p className="gc-lead">{copy.menu.lead}</p>
      </header>

      <div className="gc-pills gc-pills--sticky">
        {MENU_CATEGORIES.map((category) => {
          return (
            <button
              key={category.id}
              type="button"
              className={`gc-pill${aktif === category.id ? ' is-active' : ''}`}
              aria-pressed={aktif === category.id}
              onClick={() => lompat(category.id)}
            >
              <span>{category.name.replace(/^Kategori /, '')}</span>
            </button>
          );
        })}
      </div>

      {KUMPULAN.map((k) => (
      <section key={k.id} className="gc-stack" aria-labelledby={`kumpulan-${k.id}`}>
        <h2 id={`kumpulan-${k.id}`} className="kumpulan-tajuk">{k.nama}</h2>
        {k.kategori.map((category) => {
          const Ikon = ikonKategori(category.id);
          const foto = GAMBAR_KATEGORI[category.id];
          // Gambar kecil hanya bila lebih separuh item dalam kategori ada gambar sendiri.
          const adaFoto = category.items.filter((i) => GAMBAR_ITEM[i.name]).length > category.items.length / 2;
          return (
            <section
              key={category.id}
              id={`menu-${category.id}`}
              className="gc-menu-card"
              aria-labelledby={`menu-tajuk-${category.id}`}
            >
              <div className="menu-foto">
                {foto && (
                  <img
                    src={foto.kecil}
                    srcSet={`${foto.kecil} 800w, ${foto.besar} 1280w`}
                    sizes={SAIZ_BANNER}
                    ref={fotoHalus}
                    width="800" height="446" alt="" decoding="async"
                    loading={category.id === 'cendol' ? 'eager' : 'lazy'}
                    style={{ objectPosition: foto.pos }}
                  />
                )}
              </div>
              <div className="gc-menu-card__head">
                <h3 id={`menu-tajuk-${category.id}`} className="gc-menu-card__title">{category.name}</h3>
              </div>
              <div className="gc-menu-card__body">
                {category.items.map((item) => (
                  <div key={item.name} className={`gc-price-row menu-baris${adaFoto ? ' menu-baris--foto' : ''}`}>
                    {adaFoto && <span className="menu-baris__foto">
                      {GAMBAR_ITEM[item.name]
                        ? <img src={GAMBAR_ITEM[item.name]} width="44" height="44" alt="" loading="lazy" decoding="async" />
                        : <Ikon size={22} />}
                    </span>}
                    <span className="gc-price-row__name">{item.name}</span>
                    <span className="gc-price-row__price"><Harga nilai={item.price} /></span>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </section>
      ))}
    </div>
  );
};

export default Menu;
