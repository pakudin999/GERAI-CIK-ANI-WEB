import React, { useState } from 'react';
import { MENU_CATEGORIES } from '../data/constants.js';
import { copy } from '../data/copy.js';
import { rm } from '../lib/money.js';
import { ikonKategori } from '../icons';

// Halaman Menu: senarai harga sahaja. Pill kategori di atas untuk lompat terus ke kategori.
const Menu = () => {
  const [aktif, setAktif] = useState(null);

  const lompat = (id) => {
    setAktif(id);
    const el = document.getElementById(`menu-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div id="menuPage" className="gc-container gc-page gc-stack">
      <header className="gc-stack gc-stack--sm gc-center">
        <p className="gc-eyebrow">{copy.menu.pill}</p>
        <h1 className="gc-h1">{copy.menu.h1}</h1>
        <p className="gc-lead gc-measure">{copy.menu.lead}</p>
      </header>

      <div
        className="gc-pills gc-pills--sticky"
        style={{ background: 'var(--gc-bg0)' }}
      >
        {MENU_CATEGORIES.map((category) => {
          const Ikon = ikonKategori(category.id);
          return (
            <button
              key={category.id}
              type="button"
              className={`gc-pill${aktif === category.id ? ' is-active' : ''}`}
              aria-pressed={aktif === category.id}
              onClick={() => lompat(category.id)}
            >
              <Ikon size={20} />
              <span>{category.name}</span>
            </button>
          );
        })}
      </div>

      <div className="gc-stack">
        {MENU_CATEGORIES.map((category) => {
          const Ikon = ikonKategori(category.id);
          return (
            <section
              key={category.id}
              id={`menu-${category.id}`}
              className="gc-menu-card"
              aria-labelledby={`menu-tajuk-${category.id}`}
            >
              <div className="gc-menu-card__head">
                <span className="gc-menu-card__icon"><Ikon size={32} /></span>
                <h2 id={`menu-tajuk-${category.id}`} className="gc-menu-card__title">{category.name}</h2>
              </div>
              <div className="gc-menu-card__body">
                {category.items.map((item) => (
                  <div key={item.name} className="gc-price-row">
                    <span className="gc-price-row__name">{item.name}</span>
                    <span className="gc-price-row__price">{rm(item.price)}</span>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};

export default Menu;
