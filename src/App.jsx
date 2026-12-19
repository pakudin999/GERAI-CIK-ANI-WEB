import React, { useState, useCallback } from 'react';
import { Page } from './data/constants.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import BarBawah from './components/BarBawah.jsx';
import Home from './pages/Home.jsx';
import Menu from './pages/Menu.jsx';
import Booking from './pages/Booking.jsx';

const App = () => {
  const [currentPage, setCurrentPage] = useState(Page.Home);
  const onNavigate = useCallback((page) => {
    window.scrollTo(0, 0);
    setCurrentPage(page);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case Page.Menu:
        return <Menu />;
      case Page.Booking:
        return <Booking />;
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
