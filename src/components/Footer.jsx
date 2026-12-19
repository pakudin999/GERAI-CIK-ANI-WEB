import React from 'react';
import { WHATSAPP_NUMBER } from '../data/constants.js';
import { copy } from '../data/copy.js';

// 60165774575 -> 016-577 4575 (paparan sahaja, nombor asal tak diubah)
const nomborPapar = WHATSAPP_NUMBER.replace(/^6(\d{3})(\d{3})(\d{4})$/, '$1-$2 $3');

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
          </div>
          <div>
            <h2 className="kaki__tajuk">{H.hoursLabel}</h2>
            <p>{H.days}</p>
            <p>{H.hours}</p>
          </div>
          <div>
            <h2 className="kaki__tajuk">WhatsApp</h2>
            <a className="kaki__wa" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">{nomborPapar}</a>
          </div>
        </div>
        <p className="kaki__hak">{copy.brand.rights(new Date().getFullYear())} {copy.brand.sub}</p>
      </div>
    </footer>
  );
};

export default Footer;
