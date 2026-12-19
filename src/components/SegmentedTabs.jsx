import React from 'react';

// Tab segmen (Order Biasa | Order Majlis). tabs = [{ id, label }]
const SegmentedTabs = ({ tabs, active, onChange, ariaLabel }) => (
  <div role="group" aria-label={ariaLabel} className="gc-tabs">
    {tabs.map((t) => (
      <button
        key={t.id}
        type="button"
        onClick={() => onChange(t.id)}
        aria-pressed={active === t.id}
        className={`gc-tabs__btn${active === t.id ? ' is-active' : ''}`}
      >
        {t.label}
      </button>
    ))}
  </div>
);

export default SegmentedTabs;
