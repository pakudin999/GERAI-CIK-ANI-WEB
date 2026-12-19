import React from 'react';
import { KUMPULAN } from '../data/kumpulan.js';
import Harga from './Harga.jsx';
import { GAMBAR_ITEM, GAMBAR_WAKIL } from '../data/gambar.js';
import { fotoHalus } from '../lib/foto.js';
import { IkonKembang } from '../icons';
import QtyStepper from './QtyStepper.jsx';

// Senarai kategori boleh buka/tutup + item boleh tambah/kurang (Order Biasa).
const CategoryAccordion = ({ categories, openId, onToggle, orderItems, quantityKey, onChangeQty }) => (
  <div className="gc-stack gc-stack--sm">
    {categories.map((cat) => {
      const open = openId === cat.id;
      const panelId = `acc-panel-${cat.id}`;
      const kumpulan = KUMPULAN.find((k) => k.kategori[0].id === cat.id); // kategori pertama dalam kumpulan bawa tajuk
      return (
        <React.Fragment key={cat.id}>
        {kumpulan && <h3 className="kumpulan-tajuk kumpulan-tajuk--kecil">{kumpulan.nama}</h3>}
        <div className="gc-accordion">
          <button
            type="button"
            className="gc-accordion__trigger"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => onToggle(cat.id)}
          >
            <img className="order-foto" src={GAMBAR_WAKIL[cat.id]} width="48" height="48" alt="" decoding="async" ref={fotoHalus} />
            <span>{cat.name}</span>
            <IkonKembang size={22} className="gc-ico gc-accordion__chev" />
          </button>
          {open && (
            <div id={panelId} className="gc-accordion__panel">
              {cat.items.map((item) => (
                <div key={item.name} className="gc-price-row gc-price-row--order order-baris">
                  <img className="order-foto" src={GAMBAR_ITEM[item.name]} width="48" height="48" alt="" decoding="async" ref={fotoHalus} />
                  <span className="gc-price-row__name">{item.name}</span>
                  <span className="gc-price-row__price"><Harga nilai={item.price} /></span>
                  <QtyStepper
                    name={item.name}
                    value={orderItems[item.name]?.quantity}
                    popKey={quantityKey + item.name}
                    onDec={() => onChangeQty(item, -1)}
                    onInc={() => onChangeQty(item, 1)}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
        </React.Fragment>
      );
    })}
  </div>
);

export default CategoryAccordion;
