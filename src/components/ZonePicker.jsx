import React from 'react';
import { copy } from '../data/copy.js';
import { rm } from '../lib/money.js';
import { IkonKembang } from '../icons';
import Harga from './Harga.jsx';

// Pilih zon delivery: satu kotak pilihan (pemilih asli telefon), bukan senarai panjang.
// `needsAttention` = ada item tapi zon belum dipilih. Nilai ikut `selected`, jadi kalau
// pelanggan tekan Batal pada nota, pilihan lama kekal.
// Select asli lutsinar di atas, rupa (nama, badge harga, anak panah) dilukis di bawahnya.
const ZonePicker = React.forwardRef(({ options, selected, onSelect, needsAttention }, ref) => (
  <div className={`gc-zone-box${needsAttention ? ' needs-attention' : ''}`}>
    <label htmlFor="zon" className="gc-h2 zon-tajuk">{copy.delivery.zoneTitle}</label>
    {needsAttention && <p className="gc-field__hint" role="status">{copy.delivery.zoneHint}</p>}
    <div className="pilih">
    <select
      id="zon"
      ref={ref}
      className="pilih__asli"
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
      <span className={`pilih__rupa${selected ? '' : ' is-kosong'}`} aria-hidden="true">
        <span className="pilih__nama">{selected ? selected.location : copy.delivery.rowDeliveryPending}</span>
        {selected && <Harga nilai={selected.fee} />}
        <span className="pilih__panah"><IkonKembang size={18} /></span>
      </span>
    </div>
  </div>
));

export default ZonePicker;
