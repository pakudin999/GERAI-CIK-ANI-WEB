import React, { useEffect, useState } from 'react';
import { copy } from '../data/copy.js';
import { GAMBAR_ITEM, GAMBAR_SET, GAMBAR_WAKIL } from '../data/gambar.js';
import { bacaResit, jam, nomborWa, pautanPeta, tarikh } from '../lib/order.js';
import { buatResit } from '../lib/pdf.js';
import { rm } from '../lib/money.js';
import { IkonAmaran, LogoGoogleMaps, LogoWhatsApp } from '../icons';
import Harga from '../components/Harga.jsx';

const C = copy.resit;
const bacaSelamat = () => {
  try {
    return bacaResit(window.location.hash);
  } catch (e) {
    console.warn('Link resit tak boleh dibaca:', e.message);
    return null;
  }
};

// Isi order dari link WhatsApp, untuk semak dan keluarkan resit PDF. Dipapar dalam page Admin lepas login.
const Resit = () => {
  const [o] = useState(bacaSelamat);
  const [fail, setFail] = useState(null); // { file, url }
  const [ralat, setRalat] = useState(false);

  // Siapkan PDF awal-awal supaya butang Share dan Download terus jalan bila ditekan.
  useEffect(() => {
    if (!o) return undefined;
    let url;
    let tutup = false;
    buatResit(o).then((file) => {
      if (tutup) return;
      url = URL.createObjectURL(file);
      setFail({ file, url });
    }).catch((e) => { console.error('Resit gagal:', e); setRalat(true); });
    return () => { tutup = true; if (url) URL.revokeObjectURL(url); };
  }, [o]);

  const bolehKongsi = !!fail && !!navigator.canShare?.({ files: [fail.file] });
  const kongsi = () => navigator.share({ files: [fail.file] }).catch((e) => { if (e.name !== 'AbortError') setRalat(true); });

  const majlis = o?.jenis === 'm';
  const wa = o && nomborWa(o.customer.phone);

  return (
    <>
        {!o ? (
          <div className="gc-card gc-stack">
            <h1 className="gc-h2">{C.rosakTajuk}</h1>
            <p>{C.rosak}</p>
          </div>
        ) : (
          <>
            <div className="resit-masa">
              <div><span>{C.tarikh}</span><strong>{tarikh(o.waktu)}</strong></div>
              <div><span>{C.jam}</span><strong>{jam(o.waktu)}</strong></div>
              {majlis && <div className="is-utama"><span>{C.tarikhMajlis}</span><strong>{tarikh(new Date(o.eventDate))}</strong></div>}
            </div>

            {!o.sama && (
              <p className="gc-note gc-note--warn" role="alert">
                <IkonAmaran size={18} className="gc-ico" />
                <span>{C.beza(rm(o.jumlahAsal), rm(o.total))}</span>
              </p>
            )}

            <section className="gc-card resit-orang">
              <h1 className="gc-h2">{o.customer.name}</h1>
              <p>{o.customer.address}</p>
              {o.customer.notes && <p><strong>{C.nota}:</strong> {o.customer.notes}</p>}
              <div className="kaki__peta">
                {wa && <a className="butang-logo" href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer"><LogoWhatsApp />{o.customer.phone}</a>}
                <a className="butang-logo" href={pautanPeta(o.customer.address)} target="_blank" rel="noopener noreferrer"><LogoGoogleMaps />{C.peta}</a>
              </div>
            </section>

            <section className="gc-card">
              {o.items.map((i) => (
                <div key={i.name} className="gc-price-row resit-baris">
                  <img className="order-foto" src={majlis ? (GAMBAR_SET[i.name] || GAMBAR_WAKIL.ubi) : GAMBAR_ITEM[i.name]} width="48" height="48" alt="" />
                  <span className="gc-price-row__name">
                    {i.name}
                    <span className="gc-price-row__sub">{i.description || `${i.quantity} x ${rm(i.price)}`}{i.percuma ? `, ${C.percuma}` : ''}</span>
                  </span>
                  <Harga nilai={i.price * i.quantity} />
                </div>
              ))}
              {!majlis && (
                <div className="gc-price-row">
                  <span className="gc-price-row__name">{o.isPickup ? copy.delivery.rowPickup : `${copy.delivery.rowDelivery}: ${o.zone.location}`}</span>
                  <Harga nilai={o.zone.fee} />
                </div>
              )}
              {majlis && o.deposit > 0 && (
                <>
                  <div className="gc-price-row"><span className="gc-price-row__name">{copy.majlis.totalLabel}</span><Harga nilai={o.total} /></div>
                  <div className="gc-price-row"><span className="gc-price-row__name">{copy.majlis.depositLabel}</span><Harga nilai={o.deposit} /></div>
                </>
              )}
              <div className="resit-total">
                <span>{majlis && o.deposit > 0 ? copy.majlis.balanceLabel : copy.delivery.totalLabel}</span>
                <strong id="resitTotal">{rm(majlis ? o.balance : o.total)}</strong>
              </div>
            </section>

            {ralat && (
              <p className="gc-note gc-note--err" role="alert">
                <IkonAmaran size={18} className="gc-ico" />
                <span>{C.gagal}</span>
              </p>
            )}
            <div className="resit-butang">
              {bolehKongsi && <button type="button" className="gc-btn gc-btn--hero" onClick={kongsi}>{C.kongsi}</button>}
              <a
                className={`gc-btn ${bolehKongsi ? 'gc-btn--secondary' : 'gc-btn--hero'}`}
                href={fail?.url}
                download={fail?.file.name}
                aria-disabled={!fail || undefined}
              >
                {fail || ralat ? C.download : C.sedia}
              </a>
            </div>
          </>
        )}
    </>
  );
};

export default Resit;
