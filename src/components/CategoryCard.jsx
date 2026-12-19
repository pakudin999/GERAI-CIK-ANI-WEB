import React from 'react';
import Harga from './Harga.jsx';
import { ikonKategori } from '../icons';

// Kad kategori di halaman Menu (senarai harga sahaja).
const CategoryCard = ({ category }) => {
  const Ikon = ikonKategori(category.id);
  return (
    <section className="gc-menu-card">
      <div className="gc-menu-card__head">
        <Ikon size={32} className="gc-ico gc-menu-card__icon" />
        <h2 className="gc-menu-card__title">{category.name}</h2>
      </div>
      <div className="gc-menu-card__body">
        {category.items.map((item) => (
          <div key={item.name} className="gc-price-row">
            <span className="gc-price-row__name">{item.name}</span>
            <span className="gc-price-row__price"><Harga nilai={item.price} /></span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategoryCard;
