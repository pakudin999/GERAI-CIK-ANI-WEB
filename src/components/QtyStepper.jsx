import React from 'react';
import { copy } from '../data/copy.js';
import { IkonTambah, IkonTolak } from '../icons';

// Butang -, nombor, + untuk satu item menu. `popKey` tukar bila qty berubah supaya animasi pop jalan semula.
const QtyStepper = ({ name, value, onInc, onDec, popKey }) => (
  <div className="gc-qty">
    <button
      type="button"
      onClick={onDec}
      aria-label={copy.delivery.remove(name)}
      aria-disabled={!value || undefined}
      className="gc-qty__btn"
    >
      <IkonTolak size={24} className="gc-ico" />
    </button>
    <span key={popKey} className={`gc-qty__value${value > 0 ? ' is-pop' : ''}`}>{value || 0}</span>
    <button
      type="button"
      onClick={onInc}
      aria-label={copy.delivery.add(name)}
      className="gc-qty__btn gc-qty__btn--add"
    >
      <IkonTambah size={24} className="gc-ico" />
    </button>
  </div>
);

export default QtyStepper;
