import React from 'react';
import { IkonRumah, IkonMenu, IkonTempahan } from '../icons';
import useKeyboardOpen from '../hooks/useKeyboardOpen.js';
import { Page } from '../data/constants.js';
import { copy } from '../data/copy.js';

// Navigasi bawah mobile: Utama / Menu / Order.
// Props: page (nilai Page), onNavigate(page).
// Sembunyi bila keyboard buka: hook letak kelas kb-open pada <html>, CSS dalam mobile.css (seksyen 16).
// Kelas ikut kontrak: .bottom-nav, .bottom-nav__item, .is-active.
//

const ITEMS = [
  { page: Page.Home, label: () => copy.nav.home, Ikon: IkonRumah },
  { page: Page.Menu, label: () => copy.nav.menu, Ikon: IkonMenu },
  { page: Page.Booking, label: () => copy.nav.booking, Ikon: IkonTempahan },
];

const BarBawah = ({ page, onNavigate }) => {
  useKeyboardOpen(); // letak kelas kb-open pada <html>; mobile.css yang sembunyikan bar
  return (
    <nav
      className="bottom-nav"
      style={{ '--ke': ITEMS.findIndex((i) => i.page === (page === Page.Ubi ? Page.Menu : page)) }}
      aria-label={copy.nav.aria}
    >
      {ITEMS.map(({ page: p, label, Ikon }) => {
        const active = page === p || (page === Page.Ubi && p === Page.Menu);
        return (
          <button
            key={p}
            type="button"
            className={`bottom-nav__item${p === Page.Booking ? ' bottom-nav__item--order' : ''}${active ? ' is-active' : ''}`}
            aria-current={active ? 'page' : undefined}
            onClick={() => onNavigate(p)}
          >
            <Ikon size={20} />
            <span className="bottom-nav__label">{label()}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default BarBawah;
