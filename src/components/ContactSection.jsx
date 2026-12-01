import React, { useState } from 'react';
import { MapPin, Clock, Phone, Check } from 'lucide-react';

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [guests, setGuests] = useState('Private Table (4–8 guests)');

  const handleInquiry = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bb-section bb-contact">
      <div className="bb-container">
        <div className="bb-contact-grid">
          <div className="bb-contact-details">
            <span className="bb-eyebrow">PRIVATE DINING & ATELIER</span>
            <h2 className="bb-section-title">
              Visit the
              <span className="bb-serif-italic"> AOTMS Atelier.</span>
            </h2>
            <p className="bb-section-lead">
              Available nightly for sealed handi dispatch, intimate chef’s-counter tastings, and
              bespoke ceremonial feasts.
            </p>

            <div className="bb-contact-meta">
              <div className="bb-meta-item">
                <MapPin size={16} strokeWidth={1.6} />
                <div>
                  <strong>Flagship Kitchen</strong>
                  <span>
                    2nd Floor, Pothuri Towers, MG Rd, near DV Manor Hotel, Chandra Mouli Puram,
                    Sriram Nagar, Vijayawada, Andhra Pradesh 520010
                  </span>
                </div>
              </div>
              <div className="bb-meta-item">
                <Clock size={16} strokeWidth={1.6} />
                <div>
                  <strong>Dum Service Hours</strong>
                  <span>Monday – Sunday · 11:30 AM – 11:00 PM</span>
                </div>
              </div>
              <div className="bb-meta-item">
                <Phone size={16} strokeWidth={1.6} />
                <div>
                  <strong>Concierge Desk</strong>
                  <span>08019952233 · concierge@aotms.in</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bb-contact-card">
            {submitted ? (
              <div className="bb-inquiry-done">
                <div className="bb-inquiry-badge">
                  <Check size={18} strokeWidth={2} />
                </div>
                <h3>Concierge Request Received</h3>
                <p>
                  Thank you, {name || 'Guest'}. Our hospitality director will respond to{' '}
                  <strong>{email}</strong> within two hours regarding your {guests.toLowerCase()}.
                </p>
                <button
                  type="button"
                  className="bb-btn-secondary"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                  }}
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form className="bb-inquiry-form" onSubmit={handleInquiry}>
                <h3>Private Table & Catering Inquiry</h3>
                <label>
                  <span>Name</span>
                  <input
                    type="text"
                    required
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>
                <label>
                  <span>Email</span>
                  <input
                    type="email"
                    required
                    placeholder="you@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </label>
                <label>
                  <span>Occasion</span>
                  <select value={guests} onChange={(e) => setGuests(e.target.value)}>
                    <option>Private Table (4–8 guests)</option>
                    <option>Royal Handi Tasting (10–24 guests)</option>
                    <option>Ceremonial Bespoke Catering (25+ guests)</option>
                  </select>
                </label>
                <button type="submit" className="bb-btn-primary bb-btn-full">
                  Request Concierge Callback
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
