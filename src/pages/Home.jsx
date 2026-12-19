import React from 'react';
import { Page } from '../data/constants.js';
import { copy } from '../data/copy.js';
import { IkonLokasi, IkonJam, IkonMenu, IkonAnakPanah, IkonJenama } from '../icons';

const Home = ({ onNavigate }) => {
  const C = copy.home;
  return (
    <div id="homePage" className="gc-container gc-page gc-stack">
      <section className="gc-hero">
        <div className="gc-hero__art" aria-hidden="true" style={{ color: 'var(--pink-300)', '--gc-ikon-2': 'var(--purple-400)' }}>
          <IkonJenama size="100%" />
        </div>
        <div className="gc-hero__content">
          <p className="gc-eyebrow">{C.pill}</p>
          <h1 className="gc-h1">
            {C.h1Line1}
            <br />
            <span className="gc-hero__name">{C.h1Name}</span>
          </h1>
          <p className="gc-lead">{C.lead}</p>
          <div className="gc-hero__actions">
            <button type="button" onClick={() => onNavigate(Page.Booking)} className="gc-btn gc-btn--hero">
              {C.ctaOrder}
              <IkonAnakPanah arah="kanan" size={20} className="gc-ico" />
            </button>
            <button type="button" onClick={() => onNavigate(Page.Menu)} className="gc-btn gc-btn--secondary">
              <IkonMenu size={20} className="gc-ico" />
              {C.ctaMenu}
            </button>
          </div>
        </div>
      </section>

      <div className="gc-stack">
        <div className="gc-info-card">
          <IkonLokasi size={24} className="gc-ico gc-info-card__icon" />
          <div>
            <p className="gc-info-card__title">{C.addressLabel}</p>
            <p className="gc-info-card__text">{C.address}</p>
            <p className="gc-info-card__text">{C.addressNote}</p>
          </div>
        </div>
        <div className="gc-info-card">
          <IkonJam size={24} className="gc-ico gc-info-card__icon" />
          <div>
            <p className="gc-info-card__title">{C.hoursLabel}</p>
            <p className="gc-info-card__text">{C.days}</p>
            <p className="gc-info-card__text">{C.hours}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
