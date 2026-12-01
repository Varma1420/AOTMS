import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import ScrollytellingStage from './components/ScrollytellingStage';
import IngredientsSection from './components/IngredientsSection';
import CraftSection from './components/CraftSection';
import MenuSection from './components/MenuSection';
import QrAccessSection from './components/QrAccessSection';
import ContactSection from './components/ContactSection';
import CheckoutDrawer from './components/CheckoutDrawer';
import Footer from './components/Footer';
import { MENU_ITEMS } from './data/biryaniData';

export default function App() {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('aotms_cart') || localStorage.getItem('biryani_box_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState('bag'); // 'bag' | 'checkout'

  useEffect(() => {
    try {
      localStorage.setItem('aotms_cart', JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  const handleAddToCart = (newItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === newItem.id);
      if (existing) {
        return prev.map((i) => (i.id === newItem.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...newItem, qty: 1 }];
    });
  };

  const handleUpdateQty = (id, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.id !== id));
      return;
    }
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)));
  };

  const handleRemoveItem = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const scrollToSection = (sectionId) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleHeroOrderNow = () => {
    if (cart.length > 0) {
      setDrawerMode('checkout');
      setDrawerOpen(true);
      return;
    }
    const signature = MENU_ITEMS[0];
    handleAddToCart({
      id: signature.id,
      itemId: signature.id,
      name: signature.name,
      category: signature.category,
      price: signature.price,
    });
    setDrawerMode('bag');
    setDrawerOpen(true);
  };

  const handleOpenCart = () => {
    setDrawerMode('bag');
    setDrawerOpen(true);
  };

  const handleOpenCheckout = () => {
    setDrawerMode('checkout');
    setDrawerOpen(true);
  };

  return (
    <div className="bb-app">
      <Navbar
        cartCount={totalItems}
        onOpenCart={handleOpenCart}
        onNavigate={(_view, sectionId) => scrollToSection(sectionId)}
        activeView={drawerOpen ? 'checkout' : 'home'}
      />

      <main>
        <ScrollytellingStage
          onOrderNow={handleHeroOrderNow}
          onExploreMenu={() => scrollToSection('menu')}
        />

        <IngredientsSection />
        <CraftSection onOrderNow={() => scrollToSection('menu')} />
        <MenuSection
          cart={cart}
          onAddToCart={handleAddToCart}
          onUpdateQty={handleUpdateQty}
          onOpenCheckout={handleOpenCheckout}
          cartCount={totalItems}
        />
        <QrAccessSection />
        <ContactSection />
      </main>

      <Footer onNavigate={(_view, sectionId) => scrollToSection(sectionId)} />

      <CheckoutDrawer
        isOpen={drawerOpen}
        mode={drawerMode}
        onClose={() => setDrawerOpen(false)}
        onSwitchMode={setDrawerMode}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
