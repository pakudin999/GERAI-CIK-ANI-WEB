import React from 'react';
import { copy } from '../data/copy.js';
import { nomborPapar, urlWhatsApp, urlWaze, urlGoogleMaps } from '../lib/hubungi.js';
import { LogoWhatsApp, LogoWaze, LogoGoogleMaps } from '../icons';

// Footer semua page: di mana, bila buka, macam mana nak hubungi.
const Footer = () => {
  const H = copy.home;
  return (
    <footer className="gc-footer">
      <div className="gc-container">
        <div className="kaki">
          <div className="kaki__jenama">
            <p className="kaki__nama">{copy.brand.name}</p>
            <p>{copy.brand.eyebrow}</p>
            <p>{H.pill}</p>
          </div>
          <div>
            <h2 className="kaki__tajuk">{H.addressLabel}</h2>
            <p>{H.address}</p>
            <p>{H.addressNote}</p>
            <div className="kaki__peta">
              <a className="butang-logo" href={urlWaze} target="_blank" rel="noopener noreferrer"><LogoWaze />Waze</a>
              <a className="butang-logo" href={urlGoogleMaps} target="_blank" rel="noopener noreferrer"><LogoGoogleMaps />Google Maps</a>
            </div>
          </div>
          <div>
            <h2 className="kaki__tajuk">{H.hoursLabel}</h2>
            <p>{H.days}</p>
            <p>{H.hours}</p>
          </div>
          <div>
            <h2 className="kaki__tajuk">WhatsApp</h2>
            <a className="butang-logo" href={urlWhatsApp} target="_blank" rel="noopener noreferrer"><LogoWhatsApp />{nomborPapar}</a>
          </div>
        </div>
        <div className="kaki__hak kaki__bawah">
          <p suppressHydrationWarning>{copy.brand.rights(new Date().getFullYear())} {copy.brand.sub}</p>
          <a className="kaki__admin" href="#admin">{copy.admin.cap}</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
