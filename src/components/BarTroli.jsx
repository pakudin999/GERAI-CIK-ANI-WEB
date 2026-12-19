import React, { useEffect, useRef, useState } from 'react';
import { IkonTroli } from '../icons';
import useKeyboardOpen from '../hooks/useKeyboardOpen.js';
import { copy } from '../data/copy.js';
import { rm } from '../lib/money.js';

// Bar total melekat di bawah (OrderBar). Duduk DI ATAS BarBawah.
// TIDAK mengira apa-apa: semua nilai datang dari props (total dari sumItems/logik sedia ada).
//
// Props:
//   count      bilangan item dalam cart (nombor, jumlah kuantiti atau jenis item, ikut parent)
//   total      nombor, jumlah akhir (parent yang kira). null/undefined = papar "-"
//   hint       teks kecil bawah label (cth copy.delivery.barHintMissing(...) atau barHintDone)
//   ctaLabel   teks butang (cth copy.delivery.submit)
//   onConfirm  fungsi bila butang ditekan
//   disabled   butang kunci (cth belum lengkap / sedang proses)
//   busy       true bila tengah proses (aria-busy)
//   label      override label total (lalai copy.delivery.totalLabel)
//   visible    lalai true; parent set false bila cart kosong
// Bar sembunyi bila keyboard buka. Ikon cart melantun bila count bertambah
// (kelas is-bump, CSS mati bila prefers-reduced-motion). CSS: mobile.css seksyen 16.
//   countLabel  aria-label bilangan (lalai `${count} item`; pindah ke copy.js kalau mahu)
//   onBlocked   dipanggil bila butang ditekan masa disabled (cth skrol ke medan kurang + toast)
//

const BarTroli = ({
  count = 0,
  total,
  hint,
  ctaLabel,
  onConfirm,
  disabled = false,
  busy = false,
  label,
  visible = true,
  countLabel,
  onBlocked,
}) => {
  useKeyboardOpen();
  const [bump, setBump] = useState(false);
  const prev = useRef(count);

  useEffect(() => {
    if (count > prev.current) {
      setBump(true);
      const t = setTimeout(() => setBump(false), 400);
      prev.current = count;
      return () => clearTimeout(t);
    }
    prev.current = count;
    return undefined;
  }, [count]);

  if (!visible) return null;

  const totalText = typeof total === 'number' ? rm(total) : '-';

  return (
    <div className="order-bar" role="region" aria-label={copy.delivery.summaryTitle}>
      <div className="order-bar__info">
        <span className={`order-bar__cart${bump ? ' is-bump' : ''}`}>
          <IkonTroli size={24} />
          <span className="order-bar__count" aria-label={countLabel || `${count} item`}>{count}</span>
        </span>
        <span className="order-bar__text">
          <span className="order-bar__label">{label || copy.delivery.totalLabel}</span>
          <span className="order-bar__amount">{totalText}</span>
          {hint ? <span className="order-bar__hint">{hint}</span> : null}
        </span>
      </div>
      <div className="order-bar__action">
        <button
          type="button"
          className={`gc-btn gc-btn--hero gc-btn--block${busy ? ' is-busy' : ''}`}
          onClick={disabled ? onBlocked : onConfirm}
          aria-disabled={disabled || undefined}
          aria-busy={busy || undefined}
        >
          {ctaLabel || copy.delivery.submit}
        </button>
      </div>
    </div>
  );
};

export default BarTroli;
