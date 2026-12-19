import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/index.css';
import App from './App.jsx';

const root = document.getElementById('root');
// #admin = page admin, #resit=... = link order dalam mesej WhatsApp. Dua-dua perlu login.
const modAdmin = () => /^#(admin$|resit=)/.test(window.location.hash);
const mulaAdmin = modAdmin();

if (mulaAdmin) {
  // Dimuat berasingan supaya web pelanggan tak jadi berat.
  import('./pages/Admin.jsx').then(({ default: Admin }) => {
    root.textContent = '';
    ReactDOM.createRoot(root).render(<Admin />);
    document.documentElement.classList.remove('mod-admin');
  });
} else if (root.firstElementChild) {
  // Web live: Home sudah siap dalam HTML, React cuma sambung. Masa dev, kotak kosong.
  ReactDOM.hydrateRoot(root, <App />);
} else {
  ReactDOM.createRoot(root).render(<App />);
}

// Masuk, keluar atau tukar order dalam admin: muat semula dengan page yang betul.
window.addEventListener('hashchange', () => {
  if (!mulaAdmin && !modAdmin()) return;
  window.history.scrollRestoration = 'manual'; // page baru mula dari atas
  window.location.reload();
});
