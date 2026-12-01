import React, { useMemo, useState } from 'react';
import { Check, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/biryaniData';
import { assetUrl } from '../config/siteConfig';

export default function MenuSection({
  cart,
  onAddToCart,
  onUpdateQty,
  onOpenCheckout,
  cartCount,
}) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [recentlyAdded, setRecentlyAdded] = useState(null);

  const visibleItems = useMemo(() => {
    if (activeCategory === 'All') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts = { All: MENU_ITEMS.length };
    for (const item of MENU_ITEMS) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  const cartQtyMap = useMemo(() => {
    const map = {};
    for (const entry of cart) {
      map[entry.id] = (map[entry.id] || 0) + entry.qty;
    }
    return map;
  }, [cart]);

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.price * entry.qty, 0),
    [cart]
  );

  const handleAdd = (item) => {
    onAddToCart({
      id: item.id,
      itemId: item.id,
      name: item.name,
      category: item.category,
      price: item.price,
    });
    setRecentlyAdded(item.id);
    setTimeout(() => {
      setRecentlyAdded((prev) => (prev === item.id ? null : prev));
    }, 1100);
  };

  return (
    <section id="menu" className="bb-section bb-menu">
      <div className="bb-container">
        <div className="bb-menu-header">
          <div>
            <span className="bb-eyebrow">AOTMS CULINARY COLLECTION · 37 CREATIONS</span>
            <h2 className="bb-section-title">
              The Royal Menu,
              <span className="bb-serif-italic"> crafted to order.</span>
            </h2>
          </div>

          {cartCount > 0 && (
            <button type="button" className="bb-btn-primary" onClick={onOpenCheckout}>
              <ShoppingBag size={15} strokeWidth={1.75} />
              <span>
                View Cart ({cartCount}) · ₹{cartSubtotal}
              </span>
              <ArrowRight size={15} strokeWidth={1.75} />
            </button>
          )}
        </div>

        <div className="bb-menu-filters" role="tablist" aria-label="Menu Categories">
          {MENU_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`bb-filter-tab ${activeCategory === category ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              <span>{category}</span>
              <span className="bb-filter-count">{categoryCounts[category]}</span>
            </button>
          ))}
        </div>

        <div className="bb-menu-grid">
          {visibleItems.map((item) => {
            const qtyInCart = cartQtyMap[item.id] || 0;
            const isJustAdded = recentlyAdded === item.id;

            return (
              <article key={item.id} className="bb-menu-card">
                <div className="bb-menu-thumb">
                  <img
                    src={assetUrl(item.image)}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      e.currentTarget.src = assetUrl('frames/desktop/frame_000.webp');
                    }}
                  />
                  <span className={`bb-diet-badge is-${item.diet}`} title={item.diet === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'}>
                    <span className="bb-diet-dot" />
                  </span>
                </div>

                <div className="bb-menu-body">
                  <div className="bb-menu-card-top">
                    <span className="bb-menu-tag">{item.category}</span>
                    <span className="bb-menu-price">₹{item.price}</span>
                  </div>

                  <h3 className="bb-menu-name">{item.name}</h3>
                  <p className="bb-menu-desc">{item.description}</p>

                  <div className="bb-menu-footer">
                    {qtyInCart > 0 ? (
                      <div className="bb-card-qty-bar">
                        <div className="bb-card-stepper">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, qtyInCart - 1)}
                            aria-label={`Remove one ${item.name}`}
                          >
                            <Minus size={14} />
                          </button>
                          <span>{qtyInCart}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, qtyInCart + 1)}
                            aria-label={`Add one more ${item.name}`}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <button
                          type="button"
                          className="bb-btn-instant"
                          onClick={onOpenCheckout}
                        >
                          Checkout
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        className={`bb-btn-add-cart ${isJustAdded ? 'is-added' : ''}`}
                        onClick={() => handleAdd(item)}
                      >
                        {isJustAdded ? (
                          <>
                            <Check size={14} strokeWidth={2} />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus size={14} strokeWidth={2} />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {cartCount > 0 && (
          <div className="bb-mobile-cart-bar">
            <button type="button" className="bb-btn-primary bb-btn-full" onClick={onOpenCheckout}>
              <ShoppingBag size={15} strokeWidth={1.75} />
              <span>
                View Cart ({cartCount}) · ₹{cartSubtotal}
              </span>
              <ArrowRight size={15} strokeWidth={1.75} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
