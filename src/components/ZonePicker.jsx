import React from 'react';
import { copy } from '../data/copy.js';
import { rm } from '../lib/money.js';
import { PICKUP_OPTION } from '../data/constants.js';
import { IkonHantar, IkonAmbilSendiri } from '../icons';

// Kotak pilih zon delivery. `needsAttention` = ada item tapi zon belum dipilih.
const ZonePicker = React.forwardRef(({ options, selected, onSelect, needsAttention }, ref) => (
  <div ref={ref} className={`gc-zone-box${needsAttention ? ' needs-attention' : ''}`}>
    <p className="gc-field__label">{copy.delivery.zoneTitle}</p>
    {needsAttention && <p className="gc-field__hint" role="status">{copy.delivery.zoneHint}</p>}
    <div className="gc-zone-list">
      {options.map((opt) => {
        const isSel = selected?.location === opt.location;
        const Ikon = opt.location === PICKUP_OPTION.location ? IkonAmbilSendiri : IkonHantar;
        return (
          <button
            key={opt.location}
            type="button"
            onClick={() => onSelect(opt)}
            aria-pressed={isSel}
            className={`gc-zone-option${isSel ? ' is-selected' : ''}`}
          >
            <span className="gc-zone-option__name">
              <Ikon size={20} className="gc-ico" />
              <span className="gc-zone-option__text">{opt.location.split('/').map((bhg, i) => (i ? <React.Fragment key={i}>/<wbr />{bhg}</React.Fragment> : bhg))}</span>
            </span>
            <span className="gc-zone-option__fee">{rm(opt.fee)}</span>
          </button>
        );
      })}
    </div>
  </div>
));

export default ZonePicker;
