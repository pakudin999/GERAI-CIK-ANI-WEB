import React from 'react';
import { Page } from '../data/constants.js';
import { copy } from '../data/copy.js';
import JualanUtama from '../components/JualanUtama.jsx';

const Home = ({ onNavigate }) => {
  const C = copy.home;
  return (
    <div id="homePage" className="gc-container gc-page gc-stack">
      <section className="gc-hero">
        <div className="gc-hero__content">
          <h1 className="gc-h1">
            {C.h1Line1}
            <br />
            <span className="gc-hero__name">{C.h1Name}</span>
          </h1>
          <p className="gc-lead">{C.lead}</p>
          <div className="gc-hero__actions">
            <button type="button" onClick={() => onNavigate(Page.Booking)} className="gc-btn gc-btn--hero">
              {C.ctaOrder}
            </button>
            <button type="button" onClick={() => onNavigate(Page.Menu)} className="gc-btn gc-btn--secondary">
              {C.ctaMenu}
            </button>
          </div>
        </div>
      </section>

      <JualanUtama onNavigate={onNavigate} />
    </div>
  );
};

export default Home;
