import { useEffect, useState } from 'react';

// true bila fokus ada pada medan taip (keyboard telefon mungkin buka).
// Letak juga kelas "kb-open" pada <html> supaya mobile.css sembunyi bar bawah.
const isField = (el) =>
  !!el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) &&
  !(el.tagName === 'INPUT' && /^(button|submit|checkbox|radio|range)$/.test(el.type));

const useKeyboardOpen = () => {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    const on = (e) => { if (isField(e.target)) setOpen(true); };
    const off = () => setOpen(false);
    document.addEventListener('focusin', on);
    document.addEventListener('focusout', off);
    return () => {
      document.removeEventListener('focusin', on);
      document.removeEventListener('focusout', off);
      root.classList.remove('kb-open');
    };
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('kb-open', open);
  }, [open]);
  return open;
};

export default useKeyboardOpen;
