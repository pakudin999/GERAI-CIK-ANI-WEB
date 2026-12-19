import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/index.css';
import App from './App.jsx';

// Web live: Home sudah siap dalam HTML, React cuma sambung. Masa dev, kotak kosong.
const root = document.getElementById('root');
if (root.firstElementChild) ReactDOM.hydrateRoot(root, <App />);
else ReactDOM.createRoot(root).render(<App />);
