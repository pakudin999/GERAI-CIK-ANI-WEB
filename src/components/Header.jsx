import React from 'react';
import { Page } from '../data/constants.js';
import { copy } from '../data/copy.js';
import { nomborPapar, urlWhatsApp } from '../lib/hubungi.js';
import { LogoWhatsApp } from '../icons';

// Header: jenama sahaja di mobile (navigasi pakai BarBawah). Tab atas muncul >=768px (CSS gc-nav).
const TABS = [
  { page: Page.Home, label: () => copy.nav.home },
  { page: Page.Menu, label: () => copy.nav.menu },
  { page: Page.Booking, label: () => copy.nav.booking },
];

const Header = ({ page, onNavigate }) => (
  <header className="gc-header">
    <div className="gc-header__inner">
      <div className="kepala-kiri">
        <a
          href={import.meta.env.BASE_URL}
          className="gc-brand"
          onClick={(e) => { e.preventDefault(); onNavigate(Page.Home); }}
        >
          <span className="gc-brand__name">{copy.brand.name}</span>
        </a>
        <p className="kepala-waktu">
          <span>{copy.home.days}</span>
          <span>{copy.home.hours}</span>
        </p>
      </div>
      <nav className="gc-nav" aria-label={copy.nav.aria}>
        {TABS.map(({ page: p, label }) => {
          const active = page === p || (page === Page.Ubi && p === Page.Menu);
          return (
            <button
              key={p}
              type="button"
              className={`gc-nav__item${active ? ' is-active' : ''}`}
              aria-current={active ? 'page' : undefined}
              onClick={() => onNavigate(p)}
            >
              {label()}
            </button>
          );
        })}
      </nav>
      <a className="butang-logo" href={urlWhatsApp} target="_blank" rel="noopener noreferrer" aria-label={copy.hubungi.waAria(nomborPapar)}>
        <LogoWhatsApp />{nomborPapar}
      </a>
    </div>
    <div className="kanopi" aria-hidden="true" />
  </header>
);

export default Header;
