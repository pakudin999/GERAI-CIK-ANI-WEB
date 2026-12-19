import React from 'react';
import { Page } from '../data/constants.js';
import { copy } from '../data/copy.js';
import { TandaJenama, IkonRumah, IkonMenu, IkonTempahan } from '../icons';

// Header: jenama sahaja di mobile (navigasi pakai BarBawah). Tab atas muncul >=768px (CSS gc-nav).
const TABS = [
  { page: Page.Home, label: () => copy.nav.home, Ikon: IkonRumah },
  { page: Page.Menu, label: () => copy.nav.menu, Ikon: IkonMenu },
  { page: Page.Booking, label: () => copy.nav.booking, Ikon: IkonTempahan },
];

const Header = ({ page, onNavigate }) => (
  <header className="gc-header">
    <div className="gc-header__inner">
      <a
        href={import.meta.env.BASE_URL}
        className="gc-brand"
        onClick={(e) => { e.preventDefault(); onNavigate(Page.Home); }}
      >
        <TandaJenama size={36} className="gc-ico" />
        <span className="gc-brand__text">
          <span className="gc-brand__eyebrow">{copy.brand.eyebrow}</span>
          <span className="gc-brand__name">{copy.brand.name}</span>
        </span>
      </a>
      <nav className="gc-nav" aria-label={copy.nav.aria}>
        {TABS.map(({ page: p, label, Ikon }) => {
          const active = page === p;
          return (
            <button
              key={p}
              type="button"
              className={`gc-nav__item${active ? ' is-active' : ''}`}
              aria-current={active ? 'page' : undefined}
              onClick={() => onNavigate(p)}
            >
              <Ikon size={18} className="gc-ico" />
              {label()}
            </button>
          );
        })}
      </nav>
    </div>
  </header>
);

export default Header;
