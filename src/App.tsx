import { useCallback, useEffect, useRef, useState } from 'react';
import { AdminGate } from './admin/AdminGate';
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
import { SiteContentProvider, useSiteContent } from './context/SiteContentContext';
import type { Product } from './types/bakery';

function isAdminLocation(): boolean {
  const path = window.location.pathname.replace(/\/+$/, '');
  const hash = window.location.hash;
  return path === '/admin' || hash === '#/admin' || hash.startsWith('#/admin/');
}

function BakeryStorefront({ onOpenAdmin }: { onOpenAdmin: () => void }) {
  const { content } = useSiteContent();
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
        {content.visibility.marquee && <MarqueeStrip />}

        {/* 5. Bento Grid ("O Jeito ELIAS") */}
        {content.visibility.bento && <BentoSection />}

        {/* 6. Live Bake Schedule */}
        {content.visibility.bakeSchedule && <BakeSchedule />}

        {/* 7. Complete Interactive Menu */}
        {content.visibility.menu && (
          <MenuShowcase
            ref={searchInputRef}
            onSelectProduct={(product) => setSelectedProduct(product)}
          />
        )}

        {/* 8. Editorial Story */}
        {content.visibility.story && <StorySection />}

        {/* 9. Bread Club Subscription */}
        {content.visibility.breadClub && <BreadClub />}

        {/* 10. Catering, Gift Baskets & Corporate Events */}
        {content.visibility.catering && (
          <CateringSection onOpenQuote={handleOpenQuote} />
        )}

        {/* 11. Customer Reviews & Instagram @padariaelias */}
        {content.visibility.socialProof && <SocialProofSection />}

        {/* 12. FAQ Accordion */}
        {content.visibility.faq && <FaqSection />}

        {/* 13. Location, Hours & Full Footer */}
        <LocationAndFooter onOpenAdmin={onOpenAdmin} />
      </main>

      {/* Modals, Cart Drawer, Floating Utilities */}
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
    </div>
  );
}

function AppRouter() {
  const [inAdmin, setInAdmin] = useState<boolean>(() => isAdminLocation());

  useEffect(() => {
    const sync = () => setInAdmin(isAdminLocation());
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
    };
  }, []);

  const navigateTo = useCallback((target: '/' | '/admin') => {
    if (window.location.pathname !== target) {
      window.history.pushState({}, '', target);
    }
    setInAdmin(target === '/admin');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <>
      {inAdmin ? (
        <AdminGate onBackToStore={() => navigateTo('/')} />
      ) : (
        <BakeryStorefront onOpenAdmin={() => navigateTo('/admin')} />
      )}
      <ToastContainer />
    </>
  );
}

export default function App() {
  return (
    <SiteContentProvider>
      <CartProvider>
        <AppRouter />
      </CartProvider>
    </SiteContentProvider>
  );
}
