import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Flame, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useSiteContent } from '../context/SiteContentContext';

interface AnnouncementBarProps {
  visible: boolean;
  onDismiss: () => void;
}

export function AnnouncementBar({ visible, onDismiss }: AnnouncementBarProps) {
  const [copied, setCopied] = useState(false);
  const { pushToast } = useCart();
  const { content } = useSiteContent();

  const shouldRender =
    visible && content.visibility.announcement && content.announcement.enabled;
  const activeCoupon = content.commerce.couponCode;

  const handleCopyCoupon = async () => {
    try {
      await navigator.clipboard.writeText(activeCoupon);
    } catch {
      // Clipboard fallback silently ignored
    }
    setCopied(true);
    pushToast({
      title: `Cupom ${activeCoupon} copiado`,
      description: `Cole no carrinho para ganhar ${content.commerce.couponDiscountPercent}% OFF no seu pedido.`,
      variant: 'success',
    });
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <AnimatePresence initial={false}>
      {shouldRender && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
          className="overflow-hidden bg-[#1B1410] text-[#FAF6F0] border-b border-white/10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
            <div className="flex-1 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] tracking-wide text-center">
              <span className="inline-flex items-center gap-1.5 text-[#FAF6F0]/90">
                <Flame
                  className="w-3.5 h-3.5 text-[#D9822B] shrink-0"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{content.announcement.prefixText}</span>
              </span>
              <span className="hidden sm:inline text-[#FAF6F0]/35" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center flex-wrap justify-center gap-1.5 text-[#FAF6F0]/90">
                <span>Use o cupom</span>
                <button
                  type="button"
                  onClick={handleCopyCoupon}
                  aria-label={`Copiar cupom ${activeCoupon}`}
                  className="inline-flex items-center gap-1 rounded-full bg-accent-primary/25 hover:bg-accent-primary/40 border border-accent-primary/50 px-2.5 py-0.5 font-semibold text-[#FAF6F0] transition-colors cursor-pointer"
                >
                  <span>{activeCoupon}</span>
                  {copied ? (
                    <Check className="w-3 h-3 text-[#FAF6F0]" strokeWidth={1.8} />
                  ) : (
                    <Copy className="w-3 h-3 text-[#FAF6F0]/80" strokeWidth={1.5} />
                  )}
                </button>
                <span>{content.announcement.suffixText}</span>
              </span>
            </div>

            <button
              type="button"
              onClick={onDismiss}
              aria-label="Fechar barra de aviso"
              className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-[#FAF6F0]/70 hover:text-[#FAF6F0] hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
