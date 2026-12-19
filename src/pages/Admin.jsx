import React, { useEffect, useState } from 'react';
import { copy } from '../data/copy.js';
import { TANDA } from '../lib/order.js';
import { IkonAmaran } from '../icons';
import Resit from './Resit.jsx';

const C = copy.admin;
const minta = async (method, data) => {
  const r = await fetch('/api/admin', {
    method,
    ...(data && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }),
  });
  return r.json();
};

const Ralat = ({ children }) => (
  <p className="gc-note gc-note--err" role="alert">
    <IkonAmaran size={18} className="gc-ico" />
    <span>{children}</span>
  </p>
);

const Login = ({ onMasuk }) => {
  const [password, setPassword] = useState('');
  const [ralat, setRalat] = useState('');
  const [sibuk, setSibuk] = useState(false);
  const hantar = async (e) => {
    e.preventDefault();
    setSibuk(true);
    setRalat('');
    try {
      const j = await minta('POST', { password });
      if (j.ok) return onMasuk();
      setRalat(C.ralat[j.sebab] || C.ralat.rangkaian);
      setPassword('');
    } catch {
      setRalat(C.ralat.rangkaian);
    }
    return setSibuk(false);
  };
  return (
    <form className="gc-card gc-stack" onSubmit={hantar}>
      <h1 className="gc-h2">{C.loginTajuk}</h1>
      <input type="text" name="username" value="admin" autoComplete="username" readOnly hidden />
      <div className="gc-field">
        <label htmlFor="a-pass" className="gc-field__label">{C.password}</label>
        <input id="a-pass" type="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} className="gc-input" autoComplete="current-password" enterKeyHint="go" required />
      </div>
      {ralat && <Ralat>{ralat}</Ralat>}
      <button type="submit" className="gc-btn gc-btn--hero gc-btn--block" disabled={sibuk}>{sibuk ? C.semak : C.masuk}</button>
    </form>
  );
};

// Tampal mesej order atau link, terus buka resit.
const CariOrder = () => {
  const [teks, setTeks] = useState('');
  const [ralat, setRalat] = useState(false);
  const buka = (e) => {
    e.preventDefault();
    const kod = teks.match(/#resit=([\w/+-]+)/)?.[1];
    if (kod) window.location.hash = TANDA + kod;
    else setRalat(true);
  };
  return (
    <form className="gc-card gc-stack" onSubmit={buka}>
      <h1 className="gc-h2">{C.buatTajuk}</h1>
      <p className="gc-field__hint">{C.cara}</p>
      <div className="gc-field">
        <label htmlFor="a-mesej" className="gc-field__label">{C.tampal}</label>
        <textarea id="a-mesej" rows="5" value={teks} onChange={(e) => { setTeks(e.target.value); setRalat(false); }} className="gc-textarea" required />
      </div>
      {ralat && <Ralat>{C.tiadaLink}</Ralat>}
      <button type="submit" className="gc-btn gc-btn--hero gc-btn--block">{C.buka}</button>
    </form>
  );
};

// Page admin: login dulu (disemak server), baru resit boleh dibuka.
const Admin = () => {
  const [masuk, setMasuk] = useState(null); // null = tengah semak
  useEffect(() => { minta('GET').then((j) => setMasuk(j.ok === true)).catch(() => setMasuk(false)); }, []);
  const keluar = () => minta('DELETE').catch(() => {}).then(() => { window.location.href = import.meta.env.BASE_URL; });
  const adaOrder = window.location.hash.startsWith(TANDA);

  return (
    <div className="gc-app">
      <header className="gc-header">
        <div className="gc-header__inner">
          <a className="gc-brand" href={import.meta.env.BASE_URL}><span className="gc-brand__name">{copy.brand.name}</span></a>
          {masuk ? <button type="button" className="admin-keluar" onClick={keluar}>{C.keluar}</button> : <span className="admin-keluar">{C.cap}</span>}
        </div>
        <div className="kanopi" aria-hidden="true" />
      </header>
      <main id="adminPage" className="gc-container gc-page gc-stack resit">
        {masuk === null && <p role="status">{C.semak}</p>}
        {masuk === false && <Login onMasuk={() => setMasuk(true)} />}
        {masuk && (adaOrder ? <><Resit /><a className="admin-lain" href="#admin">{C.lain}</a></> : <CariOrder />)}
      </main>
    </div>
  );
};

export default Admin;
