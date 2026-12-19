import React from 'react';
import { Page } from '../data/constants.js';
import { KUMPULAN } from '../data/kumpulan.js';
import { GAMBAR_HOME } from '../data/gambar.js';
import { copy } from '../data/copy.js';
import { rm } from '../lib/money.js';

const ais = KUMPULAN.find((k) => k.id === 'ais').kategori;
const setUbi = KUMPULAN.find((k) => k.id === 'ubi').kategori[0].items.filter((i) => / - Set /.test(i.name));
const hargaMula = (items) => rm(Math.min(...items.map((i) => i.price)));

// Home: aneka ais dan ubi lambung, dua bahagian berasingan.
const JualanUtama = ({ onNavigate }) => {
  const C = copy.jual;
  return (
    <>
      <section className="jual-ais" aria-labelledby="jual-ais">
        <h2 id="jual-ais" className="jual-nama">{C.aisName}</h2>
        <p className="ubi-teks">{C.aisText}</p>
        <div className="jual-grid">
          {ais.map((c) => (
              <button key={c.id} type="button" className="jual-jubin" onClick={() => onNavigate(Page.Menu, { kategori: c.id })}>
                <img className="jual-jubin__foto" src={GAMBAR_HOME[c.id]} width="600" height="450" alt="" loading="lazy" decoding="async" />
                <span className="jual-jubin__teks">
                <span className="jual-jubin__nama">{c.name.replace(/^Kategori /, '')}</span>
                <span className="jual-jubin__harga">{C.from} {hargaMula(c.items)}</span>
                </span>
              </button>
          ))}
          <button type="button" className="jual-jubin jual-jubin--semua" onClick={() => onNavigate(Page.Menu)}>
            {C.semua}
          </button>
        </div>
      </section>

      <section className="jual-ubi" aria-labelledby="jual-ubi">
        <img className="ubi-seni ubi-foto" src={GAMBAR_HOME.ubi} width="640" height="640" alt="" loading="lazy" decoding="async" />
        <div>
          <h2 id="jual-ubi" className="jual-nama">{copy.ubi.name}</h2>
          <p className="ubi-teks">{C.ubiText}</p>
          <div className="jual-set">
            {setUbi.map((i) => (
              <div key={i.name} className="gc-price-row">
                <span className="gc-price-row__name">{i.name.split(' - ')[1]}</span>
                <span className="gc-price-row__price">{rm(i.price)}</span>
              </div>
            ))}
          </div>
          <div className="jual-butang">
            <button type="button" onClick={() => onNavigate(Page.Booking, { kategori: 'ubi' })} className="gc-btn gc-btn--primary">{copy.ubi.ctaOrder}</button>
            <button type="button" onClick={() => onNavigate(Page.Ubi)} className="gc-btn gc-btn--secondary">
              {C.ubiCta}
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default JualanUtama;
