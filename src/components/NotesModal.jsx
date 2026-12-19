import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { copy } from '../data/copy.js';
import { IkonNota, IkonTutup } from '../icons';

const NotesModal = ({ isOpen, onClose }) => {
  const agreeRef = useRef(null);

  // Fokus masuk modal bila buka, Escape = batal. Kunci skrol latar dan pulangkan fokus bila tutup.
  useEffect(() => {
    if (!isOpen) return undefined;
    const opener = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    agreeRef.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') onClose(false); };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      if (opener && typeof opener.focus === 'function') opener.focus({ preventScroll: true });
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;
  // Portal ke body: modal duduk di luar .gc-page (animasi masuk halaman tak ganggu kedudukan fixed).
  return createPortal(
    <div id="notesModal" className="gc-modal" role="dialog" aria-modal="true" aria-labelledby="notesModalTitle">
      <div id="notesOverlay" className="gc-modal__overlay" onClick={() => onClose(false)}></div>
      <div className="gc-modal__sheet">
        <div className="gc-card__head">
          <span className="gc-chip">
            <IkonNota size={16} className="gc-ico" />
            {copy.notes.pill}
          </span>
          <button
            type="button"
            className="gc-icon-btn"
            style={{ marginLeft: 'auto' }}
            aria-label={copy.notes.close}
            onClick={() => onClose(false)}
          >
            <IkonTutup size={22} className="gc-ico" />
          </button>
        </div>
        <h3 id="notesModalTitle" className="gc-modal__title">{copy.notes.title}</h3>
        <ol className="gc-modal__body" style={{ margin: 0 }}>
          {copy.notes.items.map((t) => <li key={t} style={{ marginBottom: 8 }}>{t}</li>)}
        </ol>
        <div className="gc-modal__actions">
          <button ref={agreeRef} type="button" onClick={() => onClose(true)} className="gc-btn gc-btn--primary gc-btn--block">
            {copy.notes.agree}
          </button>
          <button type="button" onClick={() => onClose(false)} className="gc-btn gc-btn--ghost gc-btn--block">
            {copy.notes.cancel}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default NotesModal;
