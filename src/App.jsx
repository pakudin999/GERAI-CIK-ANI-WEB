import React, { useState, useCallback, useEffect } from 'react';
import { Page } from './data/constants.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import BarBawah from './components/BarBawah.jsx';
import Home from './pages/Home.jsx';
import Menu from './pages/Menu.jsx';
import Booking from './pages/Booking.jsx';
import UbiLambung from './pages/UbiLambung.jsx';
import { mulaWeb } from './lib/foto.js';

const App = () => {
  const [currentPage, setCurrentPage] = useState(Page.Home);
  const [pilihan, setPilihan] = useState({}); // pilihan untuk halaman Order: { tab, kategori }
  useEffect(() => { mulaWeb(); }, []);
  const onNavigate = useCallback((page, opts = {}) => {
    document.documentElement.classList.add('dah-tukar'); // animasi masuk hanya bila tukar page
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    setPilihan(opts);
    setCurrentPage(page);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case Page.Menu:
        return <Menu kategoriMula={pilihan.kategori} />;
      case Page.Booking:
        return <Booking tabMula={pilihan.tab} kategoriMula={pilihan.kategori} />;
      case Page.Ubi:
        return <UbiLambung onNavigate={onNavigate} />;
      case Page.Home:
      default:
        return <Home onNavigate={onNavigate} />;
    }
  };

  // Pembungkus lutsinar supaya aurora di body nampak. Tab atas (Header) untuk >=768px,
  // bar bawah untuk mobile sahaja: bungkus BarBawah dengan gc-hide-md supaya tak berganda.
  return (
    <div className="gc-app">
      <Header page={currentPage} onNavigate={onNavigate} />
      <main id="utama" className="gc-app__main">
        {renderPage()}
      </main>
      <Footer />
      <div className="gc-hide-md">
        <BarBawah page={currentPage} onNavigate={onNavigate} />
      </div>
    </div>
  );
};

export default App;
