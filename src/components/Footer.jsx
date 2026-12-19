import React from 'react';
import { copy } from '../data/copy.js';
import { TandaJenama } from '../icons';

const Footer = () => (
  <footer className="gc-footer">
    <div className="gc-container gc-stack gc-stack--sm" style={{ alignItems: 'center' }}>
      <TandaJenama size={40} className="gc-ico" />
      <p><strong>{copy.brand.name}</strong></p>
      <p className="gc-muted">{copy.brand.sub}</p>
      <p>{copy.brand.rights(new Date().getFullYear())}</p>
    </div>
  </footer>
);

export default Footer;
