import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { useSiteContent } from '../context/SiteContentContext';

export function FloatingActions() {
  const { content } = useSiteContent();
  const [showTop, setShowTop] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const next = latest > 520;
    if (next !== showTop) setShowTop(next);
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-5 right-4 sm:right-6 z-30 flex flex-col items-end gap-2.5">
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 10 }}
            transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
            onClick={scrollToTop}
            aria-label="Voltar ao topo da página"
            title="Voltar ao topo"
            className="w-11 h-11 rounded-full bg-[#FAF6F0]/95 hover:bg-[#F3ECE2] text-[#1B1410] border border-[#E8DFD3] shadow-[0_10px_24px_-8px_rgba(27,20,16,0.2)] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" strokeWidth={1.7} />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={`https://wa.me/${content.commerce.whatsappNumber}?text=${encodeURIComponent(
          `Olá, Padaria ${content.location.brandName}! Gostaria de fazer um pedido ou tirar uma dúvida.`
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar no WhatsApp com a Padaria ELIAS"
        title="Falar no WhatsApp"
        className="w-12 h-12 rounded-full bg-[#3E5C45] hover:bg-[#314A37] text-[#FFFFFF] shadow-[0_14px_28px_-8px_rgba(27,20,16,0.35)] flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
      >
        <MessageCircle className="w-5 h-5" strokeWidth={1.6} />
      </a>
    </div>
  );
}
