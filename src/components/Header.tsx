import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Clock, MessageCircle, Search, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { useSiteContent } from '../context/SiteContentContext';
import { formatBRL } from '../utils/format';

interface HeaderProps {
  onQuickSearch: () => void;
}

const NAV_LINKS = [
  { id: 'cardapio', label: 'Cardápio' },
  { id: 'fornadas', label: 'Fornadas' },
  { id: 'historia', label: 'Nossa História' },
  { id: 'encomendas', label: 'Encomendas' },
  { id: 'localizacao', label: 'Localização' },
];

export function Header({ onQuickSearch }: HeaderProps) {
  const { totalItemsCount, subtotal, setIsCartOpen } = useCart();
  const { content } = useSiteContent();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  const visibleNavLinks = NAV_LINKS.filter((link) => {
    if (link.id === 'cardapio') return content.visibility.menu;
    if (link.id === 'fornadas') return content.visibility.bakeSchedule;
    if (link.id === 'historia') return content.visibility.story;
    if (link.id === 'encomendas') return content.visibility.catering;
    if (link.id === 'localizacao') return content.visibility.location;
    return true;
  });

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (latest) => {
    const next = latest > 24;
    if (next !== isScrolled) setIsScrolled(next);
    if (latest < 240 && activeSection !== '') {
      setActiveSection('');
    }
  });

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleOrderNowClick = () => {
    if (totalItemsCount > 0) {
      setIsCartOpen(true);
    } else {
      const el = document.getElementById('cardapio');
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          isScrolled
            ? 'glass-header border-b border-[#E8DFD3] shadow-[0_6px_24px_-12px_rgba(27,20,16,0.12)]'
            : 'bg-[#FAF6F0]/95 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
          {/* Left: Brand Wordmark */}
          <a
            href="#inicio"
            className="flex flex-col leading-none group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D32] rounded-lg py-1"
            aria-label="ELIAS Padaria Artesanal - voltar ao início"
          >
            <span className="font-display text-2xl sm:text-[26px] font-semibold tracking-[0.16em] text-[#1B1410] group-hover:text-accent-primary transition-colors">
              {content.location.brandName}
            </span>
            <span className="text-[9.5px] font-medium tracking-[0.26em] uppercase text-[#66584F] mt-0.5">
              Padaria Artesanal
            </span>
          </a>

          {/* Center: Single-line Desktop Navigation */}
          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-1"
          >
            {visibleNavLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`relative isolate px-3.5 py-2 text-sm font-medium rounded-full whitespace-nowrap transition-colors ${
                    isActive
                      ? 'text-[#1B1410]'
                      : 'text-[#66584F] hover:text-[#1B1410]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#F3ECE2] border border-[#E8DFD3] z-0"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={onQuickSearch}
              aria-label="Buscar no cardápio"
              title="Buscar no cardápio"
              className="w-11 h-11 rounded-full flex items-center justify-center text-[#1B1410] hover:bg-[#F3ECE2] border border-transparent hover:border-[#E8DFD3] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Abrir carrinho com ${totalItemsCount} itens`}
              className="relative h-11 px-3.5 rounded-full flex items-center gap-2 bg-[#FFFFFF] hover:bg-[#F3ECE2] border border-[#E8DFD3] text-[#1B1410] shadow-[0_2px_10px_-4px_rgba(27,20,16,0.08)] transition-all active:scale-[0.98] cursor-pointer"
            >
              <span className="relative flex items-center justify-center">
                <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.5} />
                <AnimatePresence>
                  {totalItemsCount > 0 && (
                    <motion.span
                      key={totalItemsCount}
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.5, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 450, damping: 22 }}
                      className="absolute -top-2 -right-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-accent-primary text-[#FFFFFF] text-[10px] font-bold flex items-center justify-center tabular-nums"
                    >
                      {totalItemsCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
              <span className="hidden sm:inline text-xs font-semibold tabular-nums whitespace-nowrap">
                {subtotal > 0 ? formatBRL(subtotal) : 'Carrinho'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleOrderNowClick}
              className="hidden md:inline-flex items-center justify-center h-11 px-5 rounded-full bg-accent-primary hover:bg-accent-hover text-[#FFFFFF] text-sm font-semibold whitespace-nowrap shadow-[0_8px_20px_-6px_rgba(194,109,50,0.45)] transition-all active:scale-[0.98] cursor-pointer"
            >
              Pedir Agora
            </button>

            {/* Mobile Hamburger Morph */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Alternar menu de navegação' : 'Abrir menu de navegação'}
              aria-expanded={mobileMenuOpen}
              aria-hidden={mobileMenuOpen}
              tabIndex={mobileMenuOpen ? -1 : 0}
              className="lg:hidden w-11 h-11 rounded-full flex items-center justify-center bg-[#F3ECE2] border border-[#E8DFD3] text-[#1B1410] cursor-pointer"
            >
              <span className="relative w-5 h-3.5 flex flex-col justify-between items-center">
                <span
                  className={`block w-5 h-[1.5px] bg-[#1B1410] rounded-full transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    mobileMenuOpen ? 'translate-y-[6px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`block w-5 h-[1.5px] bg-[#1B1410] rounded-full transition-opacity duration-200 ${
                    mobileMenuOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`block w-5 h-[1.5px] bg-[#1B1410] rounded-full transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    mobileMenuOpen ? '-translate-y-[6.5px] -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu principal">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#1B1410]/45 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.36, ease: [0.32, 0.72, 0, 1] }}
              className="fixed right-0 top-0 bottom-0 w-[86%] max-w-sm bg-[#FAF6F0] border-l border-[#E8DFD3] shadow-2xl flex flex-col justify-between p-6 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#E8DFD3]">
                  <div className="flex flex-col leading-none">
                    <span className="font-display text-2xl font-semibold tracking-[0.16em] text-[#1B1410]">
                      ELIAS
                    </span>
                    <span className="text-[10px] tracking-[0.24em] uppercase text-[#66584F] mt-1">
                      Padaria Artesanal &amp; Café
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Fechar menu"
                    className="w-11 h-11 rounded-full flex items-center justify-center bg-[#F3ECE2] text-[#1B1410] cursor-pointer"
                  >
                    <X className="w-5 h-5" strokeWidth={1.5} />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1.5" aria-label="Navegação mobile">
                  {visibleNavLinks.map((link, idx) => (
                    <motion.a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={() => setMobileMenuOpen(false)}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.05 * idx,
                        duration: 0.35,
                        ease: [0.32, 0.72, 0, 1],
                      }}
                      className="min-h-[48px] px-4 rounded-xl flex items-center justify-between font-display text-xl text-[#1B1410] hover:bg-[#F3ECE2] transition-colors"
                    >
                      <span>{link.label}</span>
                      <span className="text-xs font-sans text-[#66584F]">→</span>
                    </motion.a>
                  ))}
                </nav>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E8DFD3] space-y-4">
                <div className="rounded-2xl bg-[#F3ECE2] p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#3E5C45]">
                    <Clock className="w-4 h-4" strokeWidth={1.5} />
                    <span>Horário de Funcionamento</span>
                  </div>
                  <div className="space-y-1 text-xs text-[#66584F] tabular-nums">
                    {content.location.hours.map((h) => (
                      <div key={h.days} className="flex justify-between gap-2">
                        <span>{h.days}</span>
                        <span className="font-medium text-[#1B1410]">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href={`https://wa.me/${content.commerce.whatsappNumber}?text=${encodeURIComponent(
                    `Olá, Padaria ${content.location.brandName}! Gostaria de falar com a equipe.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] rounded-full bg-[#3E5C45] hover:bg-[#324B38] text-[#FFFFFF] text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                  <span>Falar no WhatsApp</span>
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
