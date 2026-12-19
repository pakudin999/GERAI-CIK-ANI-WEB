import React from 'react';
import { copy } from '../data/copy.js';
import { rm } from '../lib/money.js';

// Pilih zon delivery: satu kotak pilihan (pemilih asli telefon), bukan senarai panjang.
// `needsAttention` = ada item tapi zon belum dipilih. Nilai ikut `selected`, jadi kalau
// pelanggan tekan Batal pada nota, pilihan lama kekal.
const ZonePicker = React.forwardRef(({ options, selected, onSelect, needsAttention }, ref) => (
  <div className={`gc-zone-box${needsAttention ? ' needs-attention' : ''}`}>
    <label htmlFor="zon" className="gc-h2 zon-tajuk">{copy.delivery.zoneTitle}</label>
    {needsAttention && <p className="gc-field__hint" role="status">{copy.delivery.zoneHint}</p>}
    <select
      id="zon"
      ref={ref}
      className="gc-select"
      value={selected?.location ?? ''}
      onChange={(e) => {
        const opt = options.find((o) => o.location === e.target.value);
        if (opt) onSelect(opt);
      }}
    >
      <option value="" disabled>{copy.delivery.rowDeliveryPending}</option>
      {options.map((opt) => (
        <option key={opt.location} value={opt.location}>{`${rm(opt.fee)} · ${opt.location}`}</option>
      ))}
    </select>
  </div>
));

export default ZonePicker;
