import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

// Dipakai masa build sahaja (vite.config.ts): lukis Home terus ke dalam index.html.
export const lukis = () => renderToString(<App />);
