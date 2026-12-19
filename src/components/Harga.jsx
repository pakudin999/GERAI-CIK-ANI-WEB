import React from 'react';
import { rm } from '../lib/money.js';

// Badge harga: "RM" diserlahkan, angka di sebelah. Teks penuh tetap "RM 3.00".
const Harga = ({ nilai, besar }) => {
  const [unit, angka] = rm(nilai).split(' ');
  return (
    <span className={`harga${besar ? ' harga--besar' : ''}`}>
      <span className="harga__rm">{unit}</span>{' '}
      <span className="harga__angka">{angka}</span>
    </span>
  );
};

export default Harga;
