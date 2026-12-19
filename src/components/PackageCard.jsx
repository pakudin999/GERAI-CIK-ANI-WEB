import React from 'react';
import { rm } from '../lib/money.js';
import { IkonSemak } from '../icons';

// Pakej ubi lambung (Order Majlis): tekan untuk pilih / buang.
const PackageCard = ({ pkg, selected, onToggle }) => (
  <button
    type="button"
    onClick={() => onToggle(pkg)}
    aria-pressed={selected}
    className={`gc-pkg${selected ? ' is-selected' : ''}`}
  >
    <span className="gc-pkg__text">
      <span className="gc-pkg__name">{pkg.name}</span>
      <span className="gc-pkg__desc">{pkg.description}</span>
    </span>
    <span className="gc-pkg__price">
      {selected ? <IkonSemak size={18} className="gc-ico" style={{ display: 'inline-block', verticalAlign: '-3px', marginRight: 6 }} /> : null}
      {rm(pkg.price)}
    </span>
  </button>
);

export default PackageCard;
