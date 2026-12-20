import React, { useState, useMemo, useRef, useEffect } from 'react';
import { MENU_CATEGORIES } from '../data/constants.js';
import { copy, waDelivery } from '../data/copy.js';
import { sumItems } from '../lib/money.js';
import { jam, orderBiasa, pautanPeta, pautanResit, tarikh } from '../lib/order.js';
import { sendToWhatsApp } from '../lib/whatsapp.js';
import { IkonMenu, IkonAmaran } from '../icons';
import CategoryAccordion from '../components/CategoryAccordion.jsx';
import { DeliverySummary } from '../components/OrderSummary.jsx';
import { DeliveryForm } from '../components/CustomerForm.jsx';
import BarTroli from '../components/BarTroli.jsx';

// Order Biasa (pickup sendiri atau Lalamove). Total = makanan sahaja.
const BookingDelivery = ({ active = true, kategoriMula = null }) => {
  const [orderItems, setOrderItems] = useState({});
  const [lalamove, setLalamove] = useState(false);
  const [customerDetails, setCustomerDetails] = useState({ name: '', phone: '', address: '', notes: '' });
  const [openCategory, setOpenCategory] = useState(kategoriMula);
  const [missing, setMissing] = useState([]);
  const [status, setStatus] = useState('idle');
  const [quantityKey, setQuantityKey] = useState(0);
  const [toastMsg, setToastMsg] = useState('');
  const toastTimer = useRef(null);

  const menuRef = useRef(null);
  const asideRef = useRef(null);
  const resetTimer = useRef(null);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  // Datang dari halaman detail: terus tunjuk kategori yang dah dibuka.
  useEffect(() => {
    if (kategoriMula) document.getElementById(`acc-panel-${kategoriMula}`)?.scrollIntoView({ block: 'center', behavior: 'instant' });
  }, [kategoriMula]);

  const totalAmount = useMemo(() => sumItems(orderItems), [orderItems]);
  const isFormValid = useMemo(() => (
    Object.keys(orderItems).length > 0 &&
    customerDetails.name.trim() !== '' &&
    customerDetails.phone.trim() !== '' &&
    (!lalamove || customerDetails.address.trim() !== '')
  ), [orderItems, lalamove, customerDetails]);

  useEffect(() => {
    const M = copy.delivery.missing;
    const errors = [];
    if (Object.keys(orderItems).length === 0) errors.push(M.item);
    if (customerDetails.name.trim() === '') errors.push(M.name);
    if (customerDetails.phone.trim() === '') errors.push(M.phone);
    if (lalamove && customerDetails.address.trim() === '') errors.push(M.address);
    setMissing(errors);
  }, [customerDetails, orderItems, lalamove]);

  const handleQuantityChange = (item, change) => {
    setQuantityKey((prev) => prev + 1);
    setOrderItems((prev) => {
      const existingItem = prev[item.name];
      const newQuantity = (existingItem?.quantity || 0) + change;
      const newItems = { ...prev };
      if (newQuantity > 0) {
        newItems[item.name] = { price: item.price, quantity: newQuantity };
      } else {
        delete newItems[item.name];
      }
      return newItems;
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomerDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleCombinedAction = (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    const order = orderBiasa({
      customer: customerDetails,
      items: Object.entries(orderItems).map(([name, { quantity, price }]) => ({ name, quantity, price })),
      lalamove,
    });
    sendToWhatsApp(waDelivery(order, {
      masa: `${tarikh(order.waktu)}, ${jam(order.waktu)}`,
      peta: lalamove && pautanPeta(customerDetails.address),
      resit: pautanResit(order),
    }));
    setStatus('done');
    resetTimer.current = setTimeout(() => setStatus('idle'), 4000);
  };

  const itemCount = Object.values(orderItems).reduce((sum, it) => sum + (Number(it.quantity) || 0), 0);
  const barVisible = active && itemCount > 0;

  // Bar bawah: letak kelas pada <body> bila bar nampak, supaya kandungan tak tertutup.
  useEffect(() => {
    if (!barVisible) return undefined;
    document.body.classList.add('has-order-bar');
    return () => document.body.classList.remove('has-order-bar');
  }, [barVisible]);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const scrollAndFocus = (el) => {
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (typeof el.focus === 'function') el.focus({ preventScroll: true });
  };

  // Butang bar ditekan masa belum lengkap: bawa pelanggan ke medan pertama yang kurang.
  const handleBlocked = () => {
    if (status !== 'idle') return;
    if (missing.length > 0) {
      setToastMsg(`${copy.delivery.missingPrefix} ${missing.join(', ')}`);
      clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setToastMsg(''), 3500);
    }
    if (itemCount === 0) return scrollAndFocus(menuRef.current);
    const field = ['name', 'phone', 'address']
      .map((n) => asideRef.current?.querySelector(`[name="${n}"]`))
      .find((el) => el && el.value.trim() === '');
    return scrollAndFocus(field);
  };

  // Hantar borang guna handler sedia ada.
  const handleBarConfirm = () => {
    asideRef.current?.querySelector('form')?.requestSubmit();
  };

  return (
    <>
      <div className="order-layout">
        <div className="gc-stack">
          <div className="gc-card" ref={menuRef} tabIndex={-1}>
            <div className="gc-card__head">
              <IkonMenu size={24} />
              <h2 className="gc-h2">{copy.delivery.pickMenu}</h2>
            </div>
            <CategoryAccordion
              categories={MENU_CATEGORIES}
              openId={openCategory}
              onToggle={(id) => setOpenCategory(openCategory === id ? null : id)}
              orderItems={orderItems}
              quantityKey={quantityKey}
              onChangeQty={handleQuantityChange}
            />
          </div>
        </div>
        <div className="order-layout__aside gc-stack" ref={asideRef}>
          <DeliverySummary orderItems={orderItems} totalAmount={totalAmount} />
          <DeliveryForm
            details={customerDetails}
            onChange={handleInputChange}
            onSubmit={handleCombinedAction}
            lalamove={lalamove}
            onLalamove={setLalamove}
            isValid={isFormValid}
            status={status}
            missing={missing}
          />
        </div>
      </div>
      <div className="gc-sr-only" role="status" aria-live="polite">{status === 'done' ? copy.delivery.submitDone : ''}</div>
      <BarTroli
        visible={barVisible}
        count={itemCount}
        total={totalAmount}
        hint={isFormValid ? copy.delivery.barHintDone : copy.delivery.barHintMissing(missing[0])}
        ctaLabel={status === 'done' ? copy.delivery.submitDone : copy.delivery.submit}
        disabled={!isFormValid || status !== 'idle'}
        onConfirm={handleBarConfirm}
        onBlocked={handleBlocked}
      />
      {toastMsg && (
        <div className="toast-host" role="status" aria-live="polite">
          <div className="gc-toast gc-toast--err">
            <IkonAmaran size={20} className="gc-ico" />
            <span>{toastMsg}</span>
          </div>
        </div>
      )}
    </>
  );
};

export default BookingDelivery;
