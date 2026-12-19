import React, { useState, useMemo } from 'react';
import { MAJLIS_CENDOL_ITEMS, MAJLIS_UBI_PACKAGES, MAJLIS_FREEBIE_MIN_QTY } from '../data/constants.js';
import { GAMBAR_MAJLIS, GAMBAR_SET, GAMBAR_WAKIL } from '../data/gambar.js';
import { copy, waMajlis } from '../data/copy.js';
import { getPriceForQuantity, sumItems } from '../lib/money.js';
import { generateMajlisPdf } from '../lib/pdf.js';
import { fotoHalus } from '../lib/foto.js';
import { sendToWhatsApp } from '../lib/whatsapp.js';
import { IkonInfo, IkonSemak, IkonAmaran } from '../icons';
import Harga from '../components/Harga.jsx';
import PackageCard from '../components/PackageCard.jsx';
import { MajlisSummary } from '../components/OrderSummary.jsx';
import { MajlisForm } from '../components/CustomerForm.jsx';

// Order Majlis (set cendol ikut tier + pakej ubi lambung). Logik harga sama dengan asal.
const BookingMajlis = () => {
  const [orderItems, setOrderItems] = useState({});
  const [qtyDrafts, setQtyDrafts] = useState({}); // nilai yang ditaip (string), asing dari orderItems
  const [customerDetails, setCustomerDetails] = useState({ name: '', phone: '', address: '', eventDate: '' });
  const [deposit, setDeposit] = useState('');
  const [pdfStatus, setPdfStatus] = useState('idle');

  const totalAmount = useMemo(() => sumItems(orderItems), [orderItems]);

  const balance = useMemo(() => totalAmount - (parseFloat(deposit) || 0), [totalAmount, deposit]);

  const isFormValid = useMemo(() => (
    Object.keys(orderItems).length > 0 &&
    customerDetails.name.trim() !== '' &&
    customerDetails.phone.trim() !== '' &&
    customerDetails.address.trim() !== '' &&
    customerDetails.eventDate !== ''
  ), [orderItems, customerDetails]);

  const handleQuantityChange = (item, newQuantityStr) => {
    setQtyDrafts((prev) => ({ ...prev, [item.name]: newQuantityStr }));
    const newQuantity = parseInt(newQuantityStr, 10);
    if (isNaN(newQuantity) || newQuantity < 0) {
      setOrderItems((prev) => {
        const newItems = { ...prev };
        delete newItems[item.name];
        return newItems;
      });
      return;
    }

    const price = getPriceForQuantity(item, newQuantity);

    setOrderItems((prev) => {
      const newItems = { ...prev };
      if (newQuantity > 0 && price > 0) {
        newItems[item.name] = { price, quantity: newQuantity };
      } else {
        delete newItems[item.name];
      }
      return newItems;
    });
  };

  const handlePackageToggle = (pkg) => {
    setOrderItems((prev) => {
      const newItems = { ...prev };
      if (newItems[pkg.name]) {
        delete newItems[pkg.name];
      } else {
        newItems[pkg.name] = { price: pkg.price, quantity: 1 };
      }
      return newItems;
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomerDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleCombinedAction = async (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    setPdfStatus('generating');
    try {
      await generateMajlisPdf(orderItems, customerDetails, totalAmount, deposit, customerDetails.eventDate);
      setPdfStatus('done');
      setTimeout(() => setPdfStatus('idle'), 4000);
    } catch (error) {
      setPdfStatus('error');
      setTimeout(() => setPdfStatus('idle'), 4000);
      return;
    }

    const items = Object.entries(orderItems).map(([name, { quantity, price }]) => {
      const ubiPkg = MAJLIS_UBI_PACKAGES.find((p) => p.name === name);
      return { name, quantity, price, description: ubiPkg ? ubiPkg.description : undefined };
    });
    const freebies = Object.entries(orderItems)
      .filter(([name, { quantity }]) => MAJLIS_CENDOL_ITEMS.find((i) => i.name === name) && quantity >= MAJLIS_FREEBIE_MIN_QTY)
      .map(([name]) => name);

    const text = waMajlis({
      customer: customerDetails,
      items,
      freebies,
      total: totalAmount,
      deposit,
      balance,
      eventDateText: new Date(customerDetails.eventDate).toLocaleDateString('ms-MY', { day: 'numeric', month: 'long', year: 'numeric' }),
    });
    sendToWhatsApp(text);
  };

  const C = copy.majlis;

  return (
    <div className="order-layout">
      <div className="gc-stack">
        <img
          className="majlis-foto"
          src={GAMBAR_MAJLIS.kecil}
          srcSet={`${GAMBAR_MAJLIS.kecil} 800w, ${GAMBAR_MAJLIS.besar} 1280w`}
          sizes="(min-width: 768px) 640px, 50vw"
          ref={fotoHalus}
          width="1280" height="720" alt="" decoding="async"
        />
        <div className="gc-card">
          <div className="gc-card__head">
            <img className="order-foto" src={GAMBAR_WAKIL.cendol} width="44" height="44" alt="" decoding="async" ref={fotoHalus} />
            <h2 className="gc-h2">{C.cendolTitle}</h2>
          </div>
          <div className="gc-stack">
            {MAJLIS_CENDOL_ITEMS.map((item) => {
              const draft = qtyDrafts[item.name] ?? '';
              const draftNum = parseInt(draft, 10);
              const belowMin = draft !== '' && !isNaN(draftNum) && getPriceForQuantity(item, draftNum) === 0;
              const inputId = `qty-${item.name}`;
              return (
                <div key={item.name} className="gc-field">
                  <div className="majlis-baris">
                    <img className="order-foto" src={GAMBAR_SET[item.name]} width="56" height="56" alt="" decoding="async" ref={fotoHalus} />
                  <label htmlFor={inputId} className="gc-field__label">{item.name}</label>
                  <input
                    id={inputId}
                    type="number"
                    min="0"
                    step="10"
                    inputMode="numeric"
                    placeholder={C.phQty(item.tiers[0].minQty)}
                    className="gc-input"
                    onChange={(e) => handleQuantityChange(item, e.target.value)}
                    value={draft}
                    aria-invalid={belowMin || undefined}
                  />
                  </div>
                  <ul className="gc-tier-list">
                    {item.tiers.map((t) => (
                      <li key={t.minQty} className={!isNaN(draftNum) && getPriceForQuantity(item, draftNum) === t.price ? 'is-current' : undefined}>
                        <span>{t.maxQty === Infinity ? C.tierUp(t.minQty) : C.tierRange(t.minQty, t.maxQty)}</span>
                        <Harga nilai={t.price} />
                      </li>
                    ))}
                  </ul>
                  {belowMin && (
                    <p className="gc-field__error" role="alert">
                      <IkonAmaran size={16} />
                      <span>{C.belowMin(item.tiers[0].minQty)}</span>
                    </p>
                  )}
                  <p className="gc-freebie">
                    {!isNaN(draftNum) && draftNum >= MAJLIS_FREEBIE_MIN_QTY ? <IkonSemak size={20} /> : <IkonInfo size={20} />}
                    <span>{C.freebie(MAJLIS_FREEBIE_MIN_QTY)}</span>
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="gc-card">
          <div className="gc-card__head">
            <img className="order-foto" src={GAMBAR_WAKIL.ubi} width="44" height="44" alt="" decoding="async" ref={fotoHalus} />
            <h2 className="gc-h2">{C.ubiTitle}</h2>
          </div>
          <p className="gc-note gc-note--ok">
            <IkonInfo size={18} />
            <span>{C.ubiPromo}</span>
          </p>
          <div className="gc-stack gc-stack--sm" style={{ marginTop: 12 }}>
            {MAJLIS_UBI_PACKAGES.map((pkg) => (
              <PackageCard key={pkg.name} pkg={pkg} selected={!!orderItems[pkg.name]} onToggle={handlePackageToggle} />
            ))}
          </div>
        </div>
      </div>

      <div className="order-layout__aside gc-stack">
        <MajlisSummary orderItems={orderItems} totalAmount={totalAmount} deposit={deposit} balance={balance} />
        <MajlisForm
          details={customerDetails}
          onChange={handleInputChange}
          onSubmit={handleCombinedAction}
          deposit={deposit}
          onDepositChange={(e) => setDeposit(e.target.value)}
          isValid={isFormValid}
          status={pdfStatus}
        />
      </div>
    </div>
  );
};

export default BookingMajlis;
