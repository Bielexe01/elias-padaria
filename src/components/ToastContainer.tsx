import { AnimatePresence, motion } from 'framer-motion';
import { Check, Info, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useCart();

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="fixed bottom-5 left-4 right-20 sm:right-auto sm:w-[340px] z-50 flex flex-col gap-2.5 pointer-events-none"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
            className="pointer-events-auto rounded-2xl bg-[#1B1410] text-[#FAF6F0] border border-white/12 px-4 py-3.5 shadow-[0_18px_40px_-14px_rgba(27,20,16,0.55)] flex items-start gap-3"
          >
            <span
              className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                toast.variant === 'info'
                  ? 'bg-[#C26D32]/25 text-[#D9822B]'
                  : 'bg-[#3E5C45] text-[#FFFFFF]'
              }`}
            >
              {toast.variant === 'info' ? (
                <Info className="w-3.5 h-3.5" strokeWidth={2} />
              ) : (
                <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
              )}
            </span>

            <div className="flex-1 min-w-0">
              <p className="text-xs sm:text-sm font-semibold leading-snug">
                {toast.title}
              </p>
              {toast.description && (
                <p className="mt-0.5 text-xs text-[#FAF6F0]/75 leading-snug">
                  {toast.description}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Fechar notificação"
              className="w-6 h-6 rounded-full text-[#FAF6F0]/60 hover:text-[#FAF6F0] hover:bg-white/10 flex items-center justify-center shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" strokeWidth={1.8} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
