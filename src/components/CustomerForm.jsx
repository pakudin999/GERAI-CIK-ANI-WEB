import React from 'react';
import { copy } from '../data/copy.js';
import { IkonAmaran } from '../icons';

// Butang hantar. Bila borang belum lengkap, butang kekal nampak (aria-disabled) dan sebab papar di bawah.
const SubmitArea = ({ isValid, status, labels, sub, incompleteContent, errorText }) => {
  let text = labels.submit;
  if (status === 'generating') text = labels.busy;
  else if (status === 'done') text = labels.done;
  else if (status === 'error') text = labels.error;
  const blocked = !isValid;
  return (
    <div className="gc-stack gc-stack--sm">
      <button
        type={blocked ? 'button' : 'submit'}
        disabled={!blocked && status !== 'idle'}
        aria-disabled={blocked || undefined}
        aria-busy={status === 'generating' || undefined}
        className={`gc-btn gc-btn--hero gc-btn--block${status === 'generating' ? ' is-busy' : ''}`}
      >
        {text}
      </button>
      {status === 'error' ? (
        <p className="gc-note gc-note--warn" role="alert">
          <IkonAmaran size={18} className="gc-ico" />
          <span>{errorText}</span>
        </p>
      ) : blocked ? (
        <p className="gc-note gc-note--warn" role="status">
          <IkonAmaran size={18} className="gc-ico" />
          <span>{incompleteContent}</span>
        </p>
      ) : (
        <p className="gc-field__hint">{sub}</p>
      )}
    </div>
  );
};

// Borang Order Biasa. `zoneSlot` (pilihan) = ZonePicker kalau mahu duduk dalam borang.
export const DeliveryForm = ({ details, onChange, onSubmit, zoneSlot, isValid, status, missing }) => {
  const C = copy.delivery;
  return (
    <div className="gc-card">
      <h2 className="gc-h2 gc-card__head">{C.formTitle}</h2>
      <form id="form-delivery" className="gc-stack" onSubmit={onSubmit}>
        <div className="gc-field">
          <label htmlFor="d-name" className="gc-field__label">{C.phName}</label>
          <input id="d-name" type="text" name="name" value={details.name} onChange={onChange} className="gc-input" autoComplete="name" enterKeyHint="next" required />
        </div>
        <div className="gc-field">
          <label htmlFor="d-phone" className="gc-field__label">{C.phPhone}</label>
          <input id="d-phone" type="tel" name="phone" value={details.phone} onChange={onChange} className="gc-input" autoComplete="tel" inputMode="tel" enterKeyHint="next" required />
        </div>
        <div className="gc-field">
          <label htmlFor="d-address" className="gc-field__label">{C.phAddress}</label>
          <textarea id="d-address" name="address" value={details.address} onChange={onChange} rows="3" className="gc-textarea" autoComplete="street-address" required></textarea>
        </div>
        <div className="gc-field">
          <label htmlFor="d-notes" className="gc-field__label">{C.phNotes}</label>
          <textarea id="d-notes" name="notes" value={details.notes} onChange={onChange} rows="2" className="gc-textarea"></textarea>
        </div>
        {zoneSlot}
        <SubmitArea
          isValid={isValid}
          status={status}
          labels={{ submit: C.submit, busy: C.submitBusy, done: C.submitDone, error: C.submitErrorBtn }}
          errorText={C.submitError}
          sub={C.submitSub}
          incompleteContent={<>{C.missingPrefix} <strong>{missing.join(', ')}</strong></>}
        />
      </form>
    </div>
  );
};

// Borang Order Majlis.
export const MajlisForm = ({ details, onChange, onSubmit, deposit, onDepositChange, isValid, status }) => {
  const C = copy.majlis;
  return (
    <div className="gc-card">
      <h2 className="gc-h2 gc-card__head">{C.formTitle}</h2>
      <form id="form-majlis" className="gc-stack" onSubmit={onSubmit}>
        <div className="gc-field">
          <label htmlFor="m-name" className="gc-field__label">{C.phName}</label>
          <input id="m-name" type="text" name="name" value={details.name} onChange={onChange} className="gc-input" autoComplete="name" enterKeyHint="next" required />
        </div>
        <div className="gc-field">
          <label htmlFor="m-phone" className="gc-field__label">{C.phPhone}</label>
          <input id="m-phone" type="tel" name="phone" value={details.phone} onChange={onChange} className="gc-input" autoComplete="tel" inputMode="tel" enterKeyHint="next" required />
        </div>
        <div className="gc-field">
          <label htmlFor="m-address" className="gc-field__label">{C.phAddress}</label>
          <textarea id="m-address" name="address" value={details.address} onChange={onChange} rows="3" className="gc-textarea" autoComplete="street-address" required></textarea>
        </div>
        <div className="gc-field">
          <label htmlFor="eventDate" className="gc-field__label">{C.dateLabel}</label>
          <input id="eventDate" type="date" name="eventDate" value={details.eventDate} onChange={onChange} className="gc-input" required />
        </div>
        <div className="gc-field">
          <label htmlFor="deposit" className="gc-field__label">{C.depositInputLabel}</label>
          <div className="gc-input-prefix">
            <span className="gc-input-prefix__tag">RM</span>
            <input id="deposit" type="number" min="0" step="0.01" inputMode="decimal" placeholder={C.phDeposit} value={deposit} onChange={onDepositChange} className="gc-input" />
          </div>
        </div>
        <SubmitArea
          isValid={isValid}
          status={status}
          labels={{ submit: C.submit, busy: C.submitBusy, done: C.submitDone, error: C.submitErrorBtn }}
          errorText={C.submitError}
          sub={C.submitSub}
          incompleteContent={C.incomplete}
        />
      </form>
    </div>
  );
};
