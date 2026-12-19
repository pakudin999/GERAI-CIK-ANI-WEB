import React from 'react';
import { Page, MENU_CATEGORIES, MAJLIS_UBI_PACKAGES } from '../data/constants.js';
import { copy } from '../data/copy.js';
import Harga from '../components/Harga.jsx';
import { fotoHalus } from '../lib/foto.js';
import { IkonMajlis, IkonUbi, IkonTopping } from '../icons';
import { GAMBAR_HOME, GAMBAR_HOME_KECIL, GAMBAR_ITEM } from '../data/gambar.js';

// Halaman detail ubi lambung. Harga dan nama set datang terus dari constants.js.
const UbiLambung = ({ onNavigate }) => {
  const C = copy.ubi;
  const items = MENU_CATEGORIES.find((c) => c.id === 'ubi').items;
  const order = () => onNavigate(Page.Booking, { kategori: 'ubi' });

  return (
    <div id="ubiPage" className="gc-container gc-page gc-stack">
      <section className="gc-hero ubi-hero">
        <div className="gc-hero__content">
          <h1 className="gc-h1"><span className="gc-hero__name">{C.name}</span></h1>
          <p className="gc-lead">{C.lead}</p>
          <div className="gc-hero__actions">
            <button type="button" onClick={order} className="gc-btn gc-btn--hero">
              {C.ctaOrder}
            </button>
          </div>
        </div>
        <img className="ubi-seni ubi-foto" src={GAMBAR_HOME_KECIL.ubi}
          srcSet={`${GAMBAR_HOME_KECIL.ubi} 360w, ${GAMBAR_HOME.ubi} 640w`} sizes="(min-width: 768px) 240px, 132px" ref={fotoHalus} width="640" height="640" alt={C.name} decoding="async" />
      </section>

      <section className="gc-card" aria-labelledby="ubi-harga">
        <div className="gc-card__head">
          <IkonTopping size={24} className="gc-ico" />
          <h2 id="ubi-harga" className="gc-h2">{C.priceTitle}</h2>
        </div>
        {items.map((item) => (
          <div key={item.name} className="gc-price-row menu-baris">
            <span className="menu-baris__foto"><img src={GAMBAR_ITEM[item.name]} width="44" height="44" alt="" loading="lazy" decoding="async" /></span>
            <span className="gc-price-row__name ubi-nama">{item.name}</span>
            <span className="gc-price-row__price"><Harga nilai={item.price} /></span>
          </div>
        ))}
        <button type="button" onClick={order} className="gc-btn gc-btn--primary gc-btn--block ubi-jarak">{C.ctaOrder}</button>
      </section>

      <div className="ubi-dua">
        <section className="gc-card" aria-labelledby="ubi-apa">
          <div className="gc-card__head">
            <IkonUbi size={24} className="gc-ico" />
            <h2 id="ubi-apa" className="gc-h2">{C.whatTitle}</h2>
          </div>
          {C.what.map((p) => <p key={p} className="ubi-teks">{p}</p>)}
        </section>
        <section className="gc-card" aria-labelledby="ubi-cara">
          <h2 id="ubi-cara" className="gc-h2">{C.howTitle}</h2>
          <ol className="ubi-langkah">
            {C.how.map((s) => <li key={s}><span>{s}</span></li>)}
          </ol>
        </section>
      </div>

      <section className="gc-card" aria-labelledby="ubi-majlis">
        <div className="gc-card__head">
          <IkonMajlis size={24} className="gc-ico" />
          <h2 id="ubi-majlis" className="gc-h2">{C.eventTitle}</h2>
        </div>
        <p className="ubi-teks">{copy.majlis.ubiPromo}</p>
        {MAJLIS_UBI_PACKAGES.map((pkg) => (
          <div key={pkg.name} className="gc-price-row">
            <span className="gc-price-row__name">
              {pkg.name}
              <span className="gc-price-row__sub">{pkg.description}</span>
            </span>
            <span className="gc-price-row__price"><Harga nilai={pkg.price} /></span>
          </div>
        ))}
        <button type="button" onClick={() => onNavigate(Page.Booking, { tab: 'majlis' })} className="gc-btn gc-btn--secondary gc-btn--block ubi-jarak">{C.ctaEvent}</button>
      </section>
    </div>
  );
};

export default UbiLambung;
