import React from 'react';

export default function Footer({ onNavigate }) {
  return (
    <footer className="bb-footer">
      <div className="bb-container bb-footer-inner">
        <div className="bb-footer-brand">
          <span className="bb-brand-mark" aria-hidden="true" />
          <span className="bb-brand-text">AOTMS</span>
        </div>

        <p className="bb-footer-tagline">
          Flavour you can see. Craft you can feel. Biryani, revealed.
        </p>

        <div className="bb-footer-links">
          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'menu');
            }}
          >
            Menu
          </a>
          <a
            href="#ingredients"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'ingredients');
            }}
          >
            Ingredients
          </a>
          <a
            href="#craft"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'craft');
            }}
          >
            Our Craft
          </a>
          <a
            href="#qr-access"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'qr-access');
            }}
          >
            Scan QR
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'contact');
            }}
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
