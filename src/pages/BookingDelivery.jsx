import React, { useState, useMemo, useRef, useEffect } from 'react';
import { MENU_CATEGORIES, DELIVERY_OPTIONS, PICKUP_OPTION } from '../data/constants.js';
import { copy, waDelivery } from '../data/copy.js';
import { sumItems } from '../lib/money.js';
import { generateDeliveryPdf } from '../lib/pdf.js';
import { sendToWhatsApp } from '../lib/whatsapp.js';
import { IkonMenu, IkonAmaran } from '../icons';
import NotesModal from '../components/NotesModal.jsx';
import CategoryAccordion from '../components/CategoryAccordion.jsx';
import ZonePicker from '../components/ZonePicker.jsx';
import { DeliverySummary } from '../components/OrderSummary.jsx';
import { DeliveryForm } from '../components/CustomerForm.jsx';
import BarTroli from '../components/BarTroli.jsx';

// Order Biasa (delivery / pickup sendiri). Logik sama dengan asal.
const BookingDelivery = ({ active = true, kategoriMula = null }) => {
  const [orderItems, setOrderItems] = useState({});
  const [deliveryOption, setDeliveryOption] = useState(null);
  const [customerDetails, setCustomerDetails] = useState({ name: '', phone: '', address: '', notes: '' });
  const [openCategory, setOpenCategory] = useState(kategoriMula);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pendingDelivery, setPendingDelivery] = useState(null);
  const [missing, setMissing] = useState([]);
  const [pdfStatus, setPdfStatus] = useState('idle');
  const [quantityKey, setQuantityKey] = useState(0);
  const [toastMsg, setToastMsg] = useState('');
  const toastTimer = useRef(null);

  const deliverySectionRef = useRef(null);
  const menuRef = useRef(null);
  const asideRef = useRef(null);
  const resetTimer = useRef(null);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  // Datang dari halaman detail: terus tunjuk kategori yang dah dibuka.
  useEffect(() => {
    if (kategoriMula) document.getElementById(`acc-panel-${kategoriMula}`)?.scrollIntoView({ block: 'center', behavior: 'instant' });
  }, [kategoriMula]);

  const subTotal = useMemo(() => sumItems(orderItems), [orderItems]);
  const totalAmount = useMemo(() => subTotal + (deliveryOption?.fee || 0), [subTotal, deliveryOption]);
  const isFormValid = useMemo(() => (
    Object.keys(orderItems).length > 0 &&
    !!deliveryOption &&
    customerDetails.name.trim() !== '' &&
    customerDetails.phone.trim() !== '' &&
    customerDetails.address.trim() !== ''
  ), [orderItems, deliveryOption, customerDetails]);

  useEffect(() => {
    const M = copy.delivery.missing;
    const errors = [];
    if (Object.keys(orderItems).length === 0) errors.push(M.item);
    if (!deliveryOption) errors.push(M.zone);
    if (customerDetails.name.trim() === '') errors.push(M.name);
    if (customerDetails.phone.trim() === '') errors.push(M.phone);
    if (customerDetails.address.trim() === '') errors.push(M.address);
    setMissing(errors);
  }, [customerDetails, orderItems, deliveryOption]);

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

  const handleDeliverySelect = (option) => {
    setPendingDelivery(option);
    setIsModalOpen(true);
  };

  const handleModalClose = (confirmed) => {
    setIsModalOpen(false);
    if (confirmed && pendingDelivery) {
      setDeliveryOption(pendingDelivery);
    }
    setPendingDelivery(null);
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
      await generateDeliveryPdf(orderItems, customerDetails, deliveryOption, totalAmount);
      setPdfStatus('done');
      resetTimer.current = setTimeout(() => setPdfStatus('idle'), 4000);
    } catch (error) {
      // PDF gagal: papar ralat sekejap, lepas tu boleh cuba lagi. WhatsApp tak dibuka.
      setPdfStatus('error');
      resetTimer.current = setTimeout(() => setPdfStatus('idle'), 4000);
      return;
    }

    const items = Object.entries(orderItems).map(([name, { quantity, price }]) => ({ name, quantity, price }));
    const text = waDelivery({
      customer: customerDetails,
      items,
      zone: deliveryOption,
      isPickup: deliveryOption.location === PICKUP_OPTION.location,
      total: totalAmount,
      notes: customerDetails.notes,
    });
    sendToWhatsApp(text);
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
    if (pdfStatus !== 'idle') return;
    if (missing.length > 0) {
      setToastMsg(`${copy.delivery.missingPrefix} ${missing.join(', ')}`);
      clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setToastMsg(''), 3500);
    }
    if (itemCount === 0) return scrollAndFocus(menuRef.current);
    if (!deliveryOption) return scrollAndFocus(deliverySectionRef.current);
    const field = ['name', 'phone', 'address']
      .map((n) => asideRef.current?.querySelector(`[name="${n}"]`))
      .find((el) => el && el.value.trim() === '');
    return scrollAndFocus(field);
  };

  // Hantar borang guna handler sedia ada (PDF dulu, lepas tu WhatsApp).
  const handleBarConfirm = () => {
    asideRef.current?.querySelector('form')?.requestSubmit();
  };

  const barCta = pdfStatus === 'generating' ? copy.delivery.submitBusy
    : pdfStatus === 'done' ? copy.delivery.submitDone
    : pdfStatus === 'error' ? copy.delivery.submitErrorBtn
    : copy.delivery.submit;
  const statusText = pdfStatus === 'done' ? copy.delivery.submitDone
    : pdfStatus === 'error' ? copy.delivery.submitError
    : '';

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
          <ZonePicker
            ref={deliverySectionRef}
            options={DELIVERY_OPTIONS}
            selected={deliveryOption}
            onSelect={handleDeliverySelect}
            needsAttention={!deliveryOption && itemCount > 0}
          />
        </div>
        <div className="order-layout__aside gc-stack" ref={asideRef}>
          <DeliverySummary orderItems={orderItems} deliveryOption={deliveryOption} totalAmount={totalAmount} />
          <DeliveryForm
            details={customerDetails}
            onChange={handleInputChange}
            onSubmit={handleCombinedAction}
            isValid={isFormValid}
            status={pdfStatus}
            missing={missing}
          />
        </div>
      </div>
      <div className="gc-sr-only" role="status" aria-live="polite">{statusText}</div>
      <BarTroli
        visible={barVisible}
        count={itemCount}
        total={totalAmount}
        hint={isFormValid ? copy.delivery.barHintDone : copy.delivery.barHintMissing(missing[0])}
        ctaLabel={barCta}
        disabled={!isFormValid || pdfStatus !== 'idle'}
        busy={pdfStatus === 'generating'}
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
      <NotesModal isOpen={isModalOpen} onClose={handleModalClose} />
    </>
  );
};

export default BookingDelivery;
