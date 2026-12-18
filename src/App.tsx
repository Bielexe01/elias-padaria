import { useRef, useState } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { BakeSchedule } from './components/BakeSchedule';
import { BentoSection } from './components/BentoSection';
import { BreadClub } from './components/BreadClub';
import { CartDrawer } from './components/CartDrawer';
import { CateringSection } from './components/CateringSection';
import { FaqSection } from './components/FaqSection';
import { FloatingActions } from './components/FloatingActions';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LocationAndFooter } from './components/LocationAndFooter';
import { MarqueeStrip } from './components/MarqueeStrip';
import { MenuShowcase } from './components/MenuShowcase';
import { ProductModal } from './components/ProductModal';
import { QuoteModal } from './components/QuoteModal';
import { SocialProofSection } from './components/SocialProofSection';
import { StorySection } from './components/StorySection';
import { ToastContainer } from './components/ToastContainer';
import { CartProvider } from './context/CartContext';
import type { Product } from './types/bakery';

function BakeryPage() {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quoteModalState, setQuoteModalState] = useState<{
    open: boolean;
    eventType: string;
  }>({ open: false, eventType: 'Cesta de Café da Manhã' });

  const searchInputRef = useRef<HTMLInputElement>(null);

  const handleQuickSearch = () => {
    const menuEl = document.getElementById('cardapio');
    menuEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      searchInputRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  const handleOpenQuote = (eventType?: string) => {
    setQuoteModalState({
      open: true,
      eventType: eventType ?? 'Cesta de Café da Manhã',
    });
  };

  return (
    <div className="min-h-[100dvh] bg-[#FAF6F0] text-[#1B1410] flex flex-col">
      <a
        href="#cardapio"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#1B1410] focus:text-[#FAF6F0] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
      >
        Ir direto para o cardápio
      </a>

      {/* 1. Announcement Bar */}
      <AnnouncementBar
        visible={showAnnouncement}
        onDismiss={() => setShowAnnouncement(false)}
      />

      {/* 2. Smart Sticky Header */}
      <Header onQuickSearch={handleQuickSearch} />

      <main className="flex-1">
        {/* 3. Editorial Hero */}
        <Hero onOpenQuote={handleOpenQuote} />

        {/* 4. Artisanal Marquee */}
        <MarqueeStrip />

        {/* 5. Bento Grid ("O Jeito ELIAS") */}
        <BentoSection />

        {/* 6. Live Bake Schedule */}
        <BakeSchedule />

        {/* 7. Complete Interactive Menu */}
        <MenuShowcase
          ref={searchInputRef}
          onSelectProduct={(product) => setSelectedProduct(product)}
        />

        {/* 8. Editorial Story */}
        <StorySection />

        {/* 9. Bread Club Subscription */}
        <BreadClub />

        {/* 10. Catering, Gift Baskets & Corporate Events */}
        <CateringSection onOpenQuote={handleOpenQuote} />

        {/* 11. Customer Reviews & Instagram @padariaelias */}
        <SocialProofSection />

        {/* 12. FAQ Accordion */}
        <FaqSection />

        {/* 13. Location, Hours & Full Footer */}
        <LocationAndFooter />
      </main>

      {/* Modals, Cart Drawer, Floating Utilities & Toasts */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onSwitchProduct={(nextProduct) => setSelectedProduct(nextProduct)}
      />

      <QuoteModal
        open={quoteModalState.open}
        initialEventType={quoteModalState.eventType}
        onClose={() => setQuoteModalState((prev) => ({ ...prev, open: false }))}
      />

      <CartDrawer />
      <FloatingActions />
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <BakeryPage />
    </CartProvider>
  );
}
