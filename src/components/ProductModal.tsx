import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Coffee,
  Minus,
  Plus,
  Wheat,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { useSiteContent } from '../context/SiteContentContext';
import type { Product } from '../types/bakery';
import { formatBRL } from '../utils/format';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onSwitchProduct: (product: Product) => void;
}

export function ProductModal({
  product,
  onClose,
  onSwitchProduct,
}: ProductModalProps) {
  const { addItem } = useCart();
  const { content } = useSiteContent();
  const [selectedPrep, setSelectedPrep] = useState('');
  const [notes, setNotes] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!product) return;
    setSelectedPrep(product.prepOptions[0] ?? '');
    setNotes('');
    setQuantity(1);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  const pairedProduct = product
    ? content.products.find((p) => p.id === product.pairingProductId && p.active)
    : undefined;

  const handleAddToCart = () => {
    if (!product) return;
    addItem(product, {
      quantity,
      prepOption: selectedPrep,
      notes,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1B1410]/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.34, ease: [0.32, 0.72, 0, 1] }}
            className="relative z-10 w-full max-w-2xl max-h-[92dvh] rounded-t-[1.75rem] sm:rounded-[1.75rem] bg-[#FAF6F0] border border-[#E8DFD3] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar detalhes do produto"
              className="absolute top-3.5 right-3.5 z-20 w-10 h-10 rounded-full bg-[#FAF6F0]/95 hover:bg-[#FFFFFF] border border-[#E8DFD3] text-[#1B1410] flex items-center justify-center shadow-md cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>

            {/* Scrollable Body */}
            <div className="overflow-y-auto flex-1">
              <div className="relative aspect-[16/10] bg-[#F3ECE2] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.tags.length > 0 && (
                  <div className="absolute bottom-3.5 left-4 flex flex-wrap gap-1.5">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${
                          tag === 'Quentinho'
                            ? 'bg-[#D9822B] text-[#1B1410]'
                            : tag === 'Vegano' || tag === 'Sem Lactose'
                            ? 'bg-[#3E5C45] text-[#FFFFFF]'
                            : 'bg-[#1B1410] text-[#FAF6F0]'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-7 space-y-6">
                {/* Title & Price (pr-12 protects against floating close button when scrolled) */}
                <div className="pr-12">
                  <div className="flex items-center justify-between gap-3 text-xs font-medium text-[#66584F]">
                    <span>{product.category}</span>
                    <span className="tabular-nums">{product.weight}</span>
                  </div>
                  <div className="mt-1.5 flex items-start justify-between gap-4">
                    <h3
                      id="product-modal-title"
                      className="font-display text-2xl sm:text-3xl font-semibold text-[#1B1410] leading-tight"
                    >
                      {product.name}
                    </h3>
                    <span className="text-xl sm:text-2xl font-bold text-[#C26D32] tabular-nums shrink-0">
                      {formatBRL(product.price)}
                    </span>
                  </div>
                </div>
                <p className="-mt-3 text-sm sm:text-[15px] text-[#66584F] leading-relaxed">
                  {product.fullDescription}
                </p>

                {/* Ingredients */}
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1B1410] mb-2.5">
                    Ingredientes selecionados
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {product.ingredients.map((ing) => (
                      <span
                        key={ing}
                        className="rounded-full bg-[#F3ECE2] border border-[#E8DFD3] px-3 py-1 text-xs text-[#1B1410]"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Allergens */}
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1B1410] mb-2.5">
                    Alérgenos e informações
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {product.allergens.map((allergen) => {
                      const isPositive = allergen === 'Opção Sem Lactose';
                      return (
                        <span
                          key={allergen}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium border ${
                            isPositive
                              ? 'bg-[#3E5C45]/10 border-[#3E5C45]/30 text-[#3E5C45]'
                              : 'bg-[#FFFFFF] border-[#E8DFD3] text-[#66584F]'
                          }`}
                        >
                          {allergen === 'Contém Glúten' ? (
                            <Wheat className="w-3.5 h-3.5" strokeWidth={1.5} />
                          ) : (
                            <AlertCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
                          )}
                          {allergen}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Pairing Suggestion */}
                <div className="rounded-2xl bg-[#F3ECE2] border border-[#E8DFD3] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#FFFFFF] border border-[#E8DFD3] flex items-center justify-center text-[#C26D32] shrink-0">
                      <Coffee className="w-4 h-4" strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#3E5C45]">
                        Sugestão de harmonização
                      </p>
                      <p className="text-sm text-[#1B1410] mt-0.5">
                        {product.pairingText}
                      </p>
                    </div>
                  </div>
                  {pairedProduct && (
                    <button
                      type="button"
                      onClick={() => onSwitchProduct(pairedProduct)}
                      className="self-start sm:self-center shrink-0 min-h-[38px] px-3.5 rounded-full bg-[#FFFFFF] hover:bg-[#FAF6F0] border border-[#E8DFD3] text-xs font-semibold text-[#1B1410] transition-colors cursor-pointer"
                    >
                      Ver item
                    </button>
                  )}
                </div>

                {/* Prep Options */}
                {product.prepOptions.length > 0 && (
                  <fieldset>
                    <legend className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1B1410] mb-2.5">
                      Como prefere preparar?
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {product.prepOptions.map((option) => {
                        const checked = selectedPrep === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            role="radio"
                            aria-checked={checked}
                            onClick={() => setSelectedPrep(option)}
                            className={`min-h-[44px] px-4 py-2.5 rounded-xl border text-left text-sm font-medium flex items-center justify-between gap-2 transition-all cursor-pointer ${
                              checked
                                ? 'bg-[#FFFFFF] border-[#C26D32] text-[#1B1410] ring-1 ring-[#C26D32]'
                                : 'bg-[#FFFFFF]/60 border-[#E8DFD3] text-[#66584F] hover:border-[#C26D32]/40'
                            }`}
                          >
                            <span>{option}</span>
                            {checked && (
                              <span className="w-5 h-5 rounded-full bg-[#C26D32] text-[#FFFFFF] flex items-center justify-center shrink-0">
                                <Check className="w-3 h-3" strokeWidth={2.2} />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                )}

                {/* Notes */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="product-notes"
                    className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1B1410]"
                  >
                    Observações (opcional)
                  </label>
                  <textarea
                    id="product-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ex.: fatiar bem fino, mandar guardanapos extras ou cartão de presente..."
                    className="w-full rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] px-4 py-3 text-sm text-[#1B1410] placeholder:text-[#66584F]/70 focus:outline-none focus:border-[#C26D32] focus:ring-2 focus:ring-[#C26D32]/20 resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Sticky Bottom Action Bar */}
            <div className="p-4 sm:px-7 sm:py-5 bg-[#FFFFFF] border-t border-[#E8DFD3] flex items-center gap-3.5">
              <div
                className="min-h-[48px] px-2 rounded-full bg-[#F3ECE2] border border-[#E8DFD3] inline-flex items-center gap-2 shrink-0"
                role="group"
                aria-label="Selecionar quantidade"
              >
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Diminuir quantidade"
                  className="w-9 h-9 rounded-full hover:bg-[#E8DFD3] text-[#1B1410] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" strokeWidth={1.8} />
                </button>
                <span className="min-w-[24px] text-center text-sm font-bold text-[#1B1410] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Aumentar quantidade"
                  className="w-9 h-9 rounded-full hover:bg-[#E8DFD3] text-[#1B1410] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" strokeWidth={1.8} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="flex-1 min-h-[48px] px-5 rounded-full bg-[#C26D32] hover:bg-[#A45622] text-[#FFFFFF] text-sm sm:text-[15px] font-semibold flex items-center justify-center gap-2 shadow-[0_12px_24px_-8px_rgba(194,109,50,0.5)] transition-all active:scale-[0.98] cursor-pointer tabular-nums"
              >
                <span>
                  Adicionar ao Pedido · {formatBRL(product.price * quantity)}
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
