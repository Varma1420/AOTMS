import React, { useState } from 'react';
import { X, Minus, Plus, Trash2, CheckCircle2, ArrowLeft, Sparkles } from 'lucide-react';

export default function CheckoutDrawer({
  isOpen,
  mode,
  onClose,
  onSwitchMode,
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  const [fulfillment, setFulfillment] = useState('delivery');
  const [windowTime, setWindowTime] = useState('Dispatch Hot (45 min)');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [orderConfirmed, setOrderConfirmed] = useState(null);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const serviceFee = fulfillment === 'delivery' && subtotal > 0 ? 40 : 0;
  const total = subtotal + serviceFee;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const ref = `AOTMS-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderConfirmed({
      ref,
      name: guestName || 'Valued Guest',
      fulfillment,
      windowTime,
      total,
      itemCount: cart.reduce((s, i) => s + i.qty, 0),
    });
    onClearCart();
  };

  const handleClose = () => {
    setOrderConfirmed(null);
    onClose();
  };

  return (
    <div className="bb-checkout-backdrop" role="dialog" aria-modal="true" aria-label="AOTMS Order & Checkout">
      <div className="bb-checkout-panel">
        <div className="bb-checkout-head">
          <div className="bb-checkout-title-row">
            {mode === 'checkout' && !orderConfirmed ? (
              <button
                type="button"
                className="bb-icon-btn"
                onClick={() => onSwitchMode('bag')}
                aria-label="Back to bag"
              >
                <ArrowLeft size={16} />
              </button>
            ) : null}
            <div>
              <span className="bb-eyebrow">AOTMS CONCIERGE</span>
              <h2 className="bb-checkout-title">
                {orderConfirmed
                  ? 'Order Confirmed'
                  : mode === 'checkout'
                  ? 'Complete Your Order'
                  : 'Your AOTMS Box'}
              </h2>
            </div>
          </div>

          <button type="button" className="bb-icon-btn" onClick={handleClose} aria-label="Close checkout">
            <X size={18} />
          </button>
        </div>

        {orderConfirmed ? (
          <div className="bb-order-confirmed">
            <div className="bb-confirmed-seal">
              <CheckCircle2 size={32} strokeWidth={1.6} />
            </div>
            <span className="bb-confirmed-ref">SEAL REFERENCE · {orderConfirmed.ref}</span>
            <h3>Your porcelain handi is entering dum preparation.</h3>
            <p>
              Thank you, {orderConfirmed.name}. Your selection of {orderConfirmed.itemCount}{' '}
              {orderConfirmed.itemCount === 1 ? 'creation' : 'creations'} (₹{orderConfirmed.total}) is
              scheduled for <strong>{orderConfirmed.windowTime}</strong> via{' '}
              {orderConfirmed.fulfillment === 'delivery' ? 'white-glove courier' : 'atelier pickup'}.
            </p>
            <div className="bb-confirmed-note">
              <Sparkles size={14} />
              <span>Includes chilled Burhani Raita, fresh mint garnish & ceremonial reheating guide.</span>
            </div>
            <button type="button" className="bb-btn-primary" onClick={handleClose}>
              Return to AOTMS
            </button>
          </div>
        ) : cart.length === 0 ? (
          <div className="bb-empty-bag">
            <p>Your AOTMS Box is currently empty.</p>
            <span>Explore our curated royal menu to begin your order.</span>
            <button
              type="button"
              className="bb-btn-secondary"
              onClick={() => {
                handleClose();
                document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Browse Royal Menu
            </button>
          </div>
        ) : mode === 'bag' ? (
          <div className="bb-checkout-body">
            <div className="bb-cart-list">
              {cart.map((item) => (
                <div key={item.id} className="bb-cart-item">
                  <div className="bb-cart-item-info">
                    <h4>{item.name}</h4>
                    <p>
                      {item.portion || item.category}
                      {item.spice ? ` · ${item.spice}` : ''}
                    </p>
                    <span className="bb-cart-item-price">₹{item.price * item.qty}</span>
                  </div>
                  <div className="bb-cart-qty">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, item.qty - 1)}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={13} />
                    </button>
                    <span>{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, item.qty + 1)}
                      aria-label="Increase quantity"
                    >
                      <Plus size={13} />
                    </button>
                    <button
                      type="button"
                      className="bb-cart-remove"
                      onClick={() => onRemoveItem(item.id)}
                      aria-label="Remove item"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bb-checkout-summary">
              <div className="bb-summary-line">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="bb-summary-line">
                <span>White-Glove Thermal Courier</span>
                <span>{serviceFee === 0 ? 'Complimentary' : `₹${serviceFee}`}</span>
              </div>
              <div className="bb-summary-line is-total">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
              <button
                type="button"
                className="bb-btn-primary bb-btn-full"
                onClick={() => onSwitchMode('checkout')}
              >
                Continue to Checkout
              </button>
            </div>
          </div>
        ) : (
          <form className="bb-checkout-form" onSubmit={handleSubmit}>
            <div className="bb-fulfillment-tabs">
              <button
                type="button"
                className={fulfillment === 'delivery' ? 'is-active' : ''}
                onClick={() => setFulfillment('delivery')}
              >
                White-Glove Delivery
              </button>
              <button
                type="button"
                className={fulfillment === 'pickup' ? 'is-active' : ''}
                onClick={() => setFulfillment('pickup')}
              >
                Atelier Pickup
              </button>
            </div>

            <div className="bb-form-grid">
              <label>
                <span>Full Name</span>
                <input
                  type="text"
                  required
                  placeholder="Aarav Mehta"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                />
              </label>

              <label>
                <span>Phone</span>
                <input
                  type="tel"
                  required
                  placeholder="+91 98490 12345"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </label>

              {fulfillment === 'delivery' && (
                <label className="bb-full-span">
                  <span>Delivery Address</span>
                  <input
                    type="text"
                    required
                    placeholder="MG Road, Chandra Mouli Puram, Vijayawada"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </label>
              )}

              <label>
                <span>Preparation Window</span>
                <select value={windowTime} onChange={(e) => setWindowTime(e.target.value)}>
                  <option>Dispatch Hot (45 min)</option>
                  <option>Evening Service · 7:00 PM</option>
                  <option>Evening Service · 8:30 PM</option>
                  <option>Late Table · 9:45 PM</option>
                </select>
              </label>

              <label>
                <span>Payment</span>
                <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                  <option value="card">UPI / Card on Dispatch</option>
                  <option value="concierge">Atelier Concierge Invoice</option>
                </select>
              </label>

              <label className="bb-full-span">
                <span>Dietary or Presentation Notes</span>
                <textarea
                  rows={2}
                  placeholder="Extra rosewater aroma, separate raita, or gift note..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </label>
            </div>

            <div className="bb-checkout-summary">
              <div className="bb-summary-line is-total">
                <span>Total Due</span>
                <span>₹{total}</span>
              </div>
              <button type="submit" className="bb-btn-primary bb-btn-full">
                Place Royal Order · ₹{total}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
