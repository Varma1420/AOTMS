import React, { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

export default function Navbar({ cartCount, onOpenCart, onNavigate, activeView }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleLinkClick = (e, sectionId) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate('home', sectionId);
  };

  return (
    <header
      className={`bb-nav ${
        scrolled || activeView !== 'home' || mobileMenuOpen ? 'is-visible' : 'is-dormant'
      }`}
    >
      <div className="bb-nav-inner">
        <a
          href="#top"
          className="bb-brand"
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            onNavigate('home', 'top');
          }}
        >
          <span className="bb-brand-mark" aria-hidden="true" />
          <span className="bb-brand-text">AOTMS</span>
        </a>

        <nav className="bb-nav-links" aria-label="Primary Navigation">
          <a href="#menu" onClick={(e) => handleLinkClick(e, 'menu')}>
            Menu
          </a>
          <span className="bb-nav-dot" aria-hidden="true">·</span>
          <a href="#ingredients" onClick={(e) => handleLinkClick(e, 'ingredients')}>
            Ingredients
          </a>
          <span className="bb-nav-dot" aria-hidden="true">·</span>
          <a href="#craft" onClick={(e) => handleLinkClick(e, 'craft')}>
            Our Craft
          </a>
          <span className="bb-nav-dot" aria-hidden="true">·</span>
          <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')}>
            Contact
          </a>
        </nav>

        <div className="bb-nav-actions">
          {cartCount > 0 && (
            <button
              type="button"
              className="bb-bag-pill"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCart();
              }}
              aria-label={`View bag with ${cartCount} items`}
            >
              <ShoppingBag size={14} strokeWidth={1.75} />
              <span>{cartCount}</span>
            </button>
          )}
          <button
            type="button"
            className="bb-nav-order"
            onClick={() => {
              setMobileMenuOpen(false);
              if (cartCount > 0) {
                onOpenCart();
              } else {
                onNavigate('home', 'menu');
              }
            }}
          >
            Order Now
          </button>
          <button
            type="button"
            className="bb-mobile-toggle"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={18} strokeWidth={1.8} /> : <Menu size={18} strokeWidth={1.8} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="bb-mobile-drawer" aria-label="Mobile Navigation">
          <a href="#menu" onClick={(e) => handleLinkClick(e, 'menu')}>
            Menu
          </a>
          <a href="#ingredients" onClick={(e) => handleLinkClick(e, 'ingredients')}>
            Ingredients
          </a>
          <a href="#craft" onClick={(e) => handleLinkClick(e, 'craft')}>
            Our Craft
          </a>
          <a href="#qr-access" onClick={(e) => handleLinkClick(e, 'qr-access')}>
            Scan QR
          </a>
          <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')}>
            Contact
          </a>
        </nav>
      )}
    </header>
  );
}
