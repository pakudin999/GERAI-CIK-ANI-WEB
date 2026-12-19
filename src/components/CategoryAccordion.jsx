import React from 'react';
import { KUMPULAN } from '../data/kumpulan.js';
import { rm } from '../lib/money.js';
import { ikonKategori, IkonKembang } from '../icons';
import QtyStepper from './QtyStepper.jsx';

// Senarai kategori boleh buka/tutup + item boleh tambah/kurang (Order Biasa).
const CategoryAccordion = ({ categories, openId, onToggle, orderItems, quantityKey, onChangeQty }) => (
  <div className="gc-stack gc-stack--sm">
    {categories.map((cat) => {
      const open = openId === cat.id;
      const Ikon = ikonKategori(cat.id);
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
            <Ikon size={28} className="gc-ico gc-menu-card__icon" />
            <span>{cat.name}</span>
            <IkonKembang size={22} className="gc-ico gc-accordion__chev" />
          </button>
          {open && (
            <div id={panelId} className="gc-accordion__panel">
              {cat.items.map((item) => (
                <div key={item.name} className="gc-price-row gc-price-row--order">
                  <span className="gc-price-row__name">{item.name}</span>
                  <span className="gc-price-row__price">{rm(item.price)}</span>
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
