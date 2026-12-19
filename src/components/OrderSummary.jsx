import React from 'react';
import { copy } from '../data/copy.js';
import { MAJLIS_UBI_PACKAGES, PICKUP_OPTION } from '../data/constants.js';
import { rm } from '../lib/money.js';

// Ringkasan (cart) Order Biasa.
export const DeliverySummary = ({ orderItems, deliveryOption, totalAmount }) => {
  const C = copy.delivery;
  const entries = Object.entries(orderItems);
  const hasItems = entries.length > 0;
  return (
    <div className="gc-sticky-lg">
      <div className="gc-summary">
        <h2 className="gc-summary__title">{C.summaryTitle}</h2>
        <div id="orderSummary">
          {!hasItems && !deliveryOption ? (
            <p className="gc-summary__empty">{C.summaryEmpty}</p>
          ) : (
            <>
              {entries.map(([name, { quantity, price }]) => (
                <div key={name} className="gc-summary__row">
                  <div>
                    {name}
                    <span className="gc-summary__meta">x{quantity}</span>
                  </div>
                  <span>{rm(price * quantity)}</span>
                </div>
              ))}
              {hasItems && !deliveryOption && (
                <>
                  <hr className="gc-summary__sep" />
                  <div className="gc-summary__row">
                    <div>{C.rowDelivery}</div>
                    <span>{C.rowDeliveryPending}</span>
                  </div>
                </>
              )}
              {deliveryOption && (
                <>
                  {hasItems && <hr className="gc-summary__sep" />}
                  <div className="gc-summary__row">
                    <div>
                      {deliveryOption.location === PICKUP_OPTION.location ? C.rowPickup : C.rowDelivery}
                      {deliveryOption.location !== PICKUP_OPTION.location && (
                        <span className="gc-summary__meta">{deliveryOption.location}</span>
                      )}
                    </div>
                    <span>{rm(deliveryOption.fee)}</span>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>
      <div className="gc-total">
        <span className="gc-total__label">{C.totalLabel}</span>
        <span key={totalAmount} id="totalPrice" className="gc-total__amount is-pop">{rm(totalAmount)}</span>
      </div>
    </div>
  );
};

// Ringkasan (cart) Order Majlis.
export const MajlisSummary = ({ orderItems, totalAmount, deposit, balance }) => {
  const C = copy.majlis;
  const entries = Object.entries(orderItems);
  return (
    <div className="gc-sticky-lg">
      <div className="gc-summary">
        <h2 className="gc-summary__title">{C.summaryTitle}</h2>
        {entries.length === 0 ? (
          <p className="gc-summary__empty">{C.summaryEmpty}</p>
        ) : (
          entries.map(([name, { quantity, price }]) => {
            const pkg = MAJLIS_UBI_PACKAGES.find((p) => p.name === name);
            return (
              <div key={name} className="gc-summary__row">
                <div>
                  {name}
                  <span className="gc-summary__meta">
                    {pkg ? pkg.description : C.rowSet(quantity, price.toFixed(2))}
                  </span>
                </div>
                <span>{rm(price * quantity)}</span>
              </div>
            );
          })
        )}
      </div>
      {totalAmount > 0 && (
        <>
          <div className="gc-total-lines">
            <div>
              <span>{C.totalLabel}</span>
              <span className="gc-num">{rm(totalAmount)}</span>
            </div>
            <div>
              <span>{C.depositLabel}</span>
              <span className="gc-num">{rm(parseFloat(deposit) || 0)}</span>
            </div>
          </div>
          <div className="gc-total">
            <span className="gc-total__label">{C.balanceLabel}</span>
            <span key={balance} className="gc-total__amount is-pop">{rm(balance)}</span>
          </div>
        </>
      )}
    </div>
  );
};
