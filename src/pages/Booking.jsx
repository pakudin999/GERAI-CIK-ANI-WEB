import React, { useState } from 'react';
import { copy } from '../data/copy.js';
import SegmentedTabs from '../components/SegmentedTabs.jsx';
import BookingDelivery from './BookingDelivery.jsx';
import BookingMajlis from './BookingMajlis.jsx';

const TABS = [
  { id: 'biasa', label: copy.booking.tabBiasa },
  { id: 'majlis', label: copy.booking.tabMajlis },
];

// Dua-dua tab kekal mounted (disorok guna `hidden`), supaya cart tak hilang bila tukar tab.
const Booking = ({ tabMula = 'biasa', kategoriMula = null }) => {
  const [activeTab, setActiveTab] = useState(tabMula);

  const handleTabChange = (id) => {
    if (id === activeTab) return;
    setActiveTab(id);
    // 'instant' sebab CSS html ada scroll-behavior: smooth; scroll lambat boleh buat klik terkena kad pakej.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  return (
    <div id="bookingPage" className="gc-container gc-page gc-stack">
      <header className="gc-stack gc-stack--sm">
        <h1 className="gc-h1">{copy.booking.h1}</h1>
        <p className="gc-lead">{copy.booking.lead}</p>
      </header>

      <SegmentedTabs tabs={TABS} active={activeTab} onChange={handleTabChange} ariaLabel={copy.booking.tabsAria} />

      <div hidden={activeTab !== 'biasa'}>
        <BookingDelivery active={activeTab === 'biasa'} kategoriMula={kategoriMula} />
      </div>
      <div hidden={activeTab !== 'majlis'}>
        <BookingMajlis />
      </div>
    </div>
  );
};

export default Booking;
