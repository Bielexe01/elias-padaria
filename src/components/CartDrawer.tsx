import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Clock,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Store,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useCart } from '../context/CartContext';
import { useSiteContent } from '../context/SiteContentContext';
import { buildWhatsAppOrderUrl, formatBRL } from '../utils/format';

export function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    fulfillment,
    setFulfillment,
    deliveryAddress,
    setDeliveryAddress,
    pickupTime,
    setPickupTime,
    couponApplied,
    applyCoupon,
    removeCoupon,
    addItem,
    updateItemQuantity,
    removeItem,
    totalItemsCount,
    subtotal,
    discount,
    deliveryFee,
    total,
    amountToFreeDelivery,
    freeDeliveryProgress,
    pushToast,
  } = useCart();

  const { content, recordOrder } = useSiteContent();
  const {
    couponCode,
    couponDiscountPercent,
    freeDeliveryThreshold,
    deliveryFee: configuredDeliveryFee,
    whatsappNumber,
  } = content.commerce;

  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{
    type: 'error' | 'success';
    text: string;
  } | null>(null);
  const [addressError, setAddressError] = useState('');

  const pickupOptions = useMemo(() => {
    const slotLabels = content.bakeSchedule.map(
      (s) => `Fornada das ${s.timeLabel}`
    );
    return ['O quanto antes (20 min)', ...slotLabels, 'Retirar às 18:30'];
  }, [content.bakeSchedule]);

  useEffect(() => {
    if (!isCartOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsCartOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isCartOpen, setIsCartOpen]);

  const quickSuggestions = useMemo(
    () =>
      content.products
        .filter((p) => p.active && p.tags.includes('Mais Vendido'))
        .slice(0, 2),
    [content.products]
  );

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = applyCoupon(couponInput);
    setCouponFeedback({
      type: result.ok ? 'success' : 'error',
      text: result.message,
    });
    if (result.ok) {
      setCouponInput('');
    }
  };

  const handleCheckout = () => {
    if (items.length === 0) return;

    if (fulfillment === 'entrega' && deliveryAddress.trim().length < 6) {
      setAddressError('Informe seu endereço e bairro para calcularmos a entrega.');
      return;
    }

    setAddressError('');
    recordOrder({
      customerName: 'Cliente Online (Site)',
      customerPhone: '',
      fulfillment,
      addressOrPickup:
        fulfillment === 'entrega' ? deliveryAddress.trim() : pickupTime,
      items: items.map((item) => ({
        productId: item.productId,
        name: item.name,
        quantity: item.quantity,
        unitPrice: item.price,
        prepOption: item.prepOption,
        notes: item.notes,
      })),
      couponCode: couponApplied ? couponCode : null,
      subtotal,
      discount,
      deliveryFee,
      total,
    });

    const url = buildWhatsAppOrderUrl({
      items,
      fulfillment,
      address: deliveryAddress,
      pickupTime,
      couponApplied,
      couponCode,
      couponDiscountPercent,
      whatsappNumber,
      subtotal,
      discount,
      deliveryFee,
      total,
    });

    window.open(url, '_blank', 'noopener,noreferrer');
    pushToast({
      title: 'Resumo enviado para o WhatsApp',
      description: 'Basta confirmar a mensagem no WhatsApp para finalizar.',
      variant: 'success',
    });
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Seu carrinho de compras"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-[#1B1410]/50 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: [0.32, 0.72, 0, 1] }}
            className="relative z-10 w-full max-w-md bg-[#FAF6F0] border-l border-[#E8DFD3] shadow-2xl flex flex-col h-[100dvh]"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#E8DFD3] bg-[#FAF6F0] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#F3ECE2] border border-[#E8DFD3] flex items-center justify-center text-[#C26D32]">
                  <ShoppingBag className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <div>
                  <h2 className="font-display text-xl font-semibold text-[#1B1410] leading-none">
                    Seu Pedido
                  </h2>
                  <p className="text-xs text-[#66584F] mt-1 tabular-nums">
                    {totalItemsCount === 0
                      ? 'Nenhum item selecionado'
                      : `${totalItemsCount} ${
                          totalItemsCount === 1 ? 'item' : 'itens'
                        } na sacola`}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Fechar carrinho"
                className="w-10 h-10 rounded-full bg-[#F3ECE2] hover:bg-[#E8DFD3] text-[#1B1410] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Gamified Free Delivery Bar */}
            {items.length > 0 && (
              <div className="px-6 py-3.5 bg-[#F3ECE2]/85 border-b border-[#E8DFD3]">
                <div className="flex items-center justify-between gap-2 text-xs font-medium">
                  {amountToFreeDelivery > 0 ? (
                    <span className="text-[#1B1410] tabular-nums">
                      Faltam{' '}
                      <strong className="text-[#C26D32]">
                        {formatBRL(amountToFreeDelivery)}
                      </strong>{' '}
                      para ganhar Entrega Grátis
                    </span>
                  ) : (
                    <span className="text-[#3E5C45] font-semibold inline-flex items-center gap-1.5">
                      <Check className="w-4 h-4" strokeWidth={2} />
                      Você desbloqueou Entrega Grátis!
                    </span>
                  )}
                  <span className="text-[11px] text-[#66584F] tabular-nums">
                    {Math.round(freeDeliveryProgress)}%
                  </span>
                </div>
                <div className="mt-2 h-2 w-full rounded-full bg-[#E8DFD3] overflow-hidden">
                  <motion.div
                    initial={false}
                    animate={{ width: `${freeDeliveryProgress}%` }}
                    transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
                    className={`h-full rounded-full ${
                      amountToFreeDelivery === 0 ? 'bg-[#3E5C45]' : 'bg-[#C26D32]'
                    }`}
                  />
                </div>
              </div>
            )}

            {/* Main Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {items.length === 0 ? (
                <div className="py-6 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-[#F3ECE2] border border-[#E8DFD3] flex items-center justify-center text-[#C26D32]">
                    <ShoppingBag className="w-7 h-7" strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-[#1B1410]">
                    Sua sacola está vazia
                  </h3>
                  <p className="mt-2 text-sm text-[#66584F] max-w-xs leading-relaxed">
                    O forno já está aceso. Comece pelos favoritos dos nossos
                    clientes com apenas um toque:
                  </p>

                  <div className="mt-6 w-full space-y-3 text-left">
                    <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#66584F]">
                      <Sparkles className="w-3.5 h-3.5 text-[#C26D32]" strokeWidth={1.5} />
                      <span>Mais Vendidos da Casa</span>
                    </div>
                    {quickSuggestions.map((product) => (
                      <div
                        key={product.id}
                        className="rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-3 flex items-center gap-3.5 shadow-xs"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-16 h-16 rounded-xl object-cover shrink-0 bg-[#F3ECE2]"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-[#1B1410] truncate">
                            {product.name}
                          </p>
                          <p className="text-xs text-[#66584F] mt-0.5 tabular-nums">
                            {product.weight} ·{' '}
                            <strong className="text-[#1B1410]">
                              {formatBRL(product.price)}
                            </strong>
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => addItem(product, { quantity: 1 })}
                          className="min-h-[38px] px-3.5 rounded-full bg-[#C26D32] hover:bg-[#A45622] text-[#FFFFFF] text-xs font-semibold inline-flex items-center gap-1 shrink-0 transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" strokeWidth={2} />
                          <span>Adicionar</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  {/* Items List */}
                  <ul className="space-y-3.5" aria-label="Itens no carrinho">
                    {items.map((item) => (
                      <li
                        key={item.cartKey}
                        className="rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-3.5 flex gap-3.5 shadow-[0_4px_14px_-8px_rgba(27,20,16,0.08)]"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-[72px] h-[72px] rounded-xl object-cover shrink-0 bg-[#F3ECE2]"
                        />
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h3 className="text-sm font-semibold text-[#1B1410] leading-snug">
                                {item.name}
                              </h3>
                              {item.prepOption && (
                                <p className="text-[11px] font-medium text-[#66584F] mt-0.5">
                                  {item.prepOption}
                                </p>
                              )}
                              {item.notes && (
                                <p className="text-[11px] italic text-[#66584F] mt-1 line-clamp-2">
                                  &ldquo;{item.notes}&rdquo;
                                </p>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.cartKey)}
                              aria-label={`Remover ${item.name} do pedido`}
                              className="w-8 h-8 rounded-full text-[#66584F] hover:text-[#1B1410] hover:bg-[#F3ECE2] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between gap-2">
                            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F3ECE2] border border-[#E8DFD3] p-0.5">
                              <button
                                type="button"
                                onClick={() => updateItemQuantity(item.cartKey, -1)}
                                aria-label={`Diminuir quantidade de ${item.name}`}
                                className="w-7 h-7 rounded-full hover:bg-[#E8DFD3] text-[#1B1410] flex items-center justify-center cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" strokeWidth={1.8} />
                              </button>
                              <span className="min-w-[20px] text-center text-xs font-bold text-[#1B1410] tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateItemQuantity(item.cartKey, 1)}
                                aria-label={`Aumentar quantidade de ${item.name}`}
                                className="w-7 h-7 rounded-full hover:bg-[#E8DFD3] text-[#1B1410] flex items-center justify-center cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" strokeWidth={1.8} />
                              </button>
                            </div>

                            <span className="text-sm font-bold text-[#1B1410] tabular-nums">
                              {formatBRL(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Fulfillment Mode Toggle */}
                  <div className="space-y-3 pt-2 border-t border-[#E8DFD3]">
                    <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#1B1410]">
                      Como deseja receber?
                    </span>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setFulfillment('retirada');
                          setAddressError('');
                        }}
                        aria-pressed={fulfillment === 'retirada'}
                        className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                          fulfillment === 'retirada'
                            ? 'bg-[#FFFFFF] border-[#C26D32] ring-1 ring-[#C26D32]'
                            : 'bg-[#FFFFFF]/65 border-[#E8DFD3] hover:border-[#C26D32]/40'
                        }`}
                      >
                        <div className="flex items-center gap-2 text-[#1B1410]">
                          <Store className="w-4 h-4 text-[#C26D32]" strokeWidth={1.5} />
                          <span className="text-xs font-semibold">Retirar na Loja</span>
                        </div>
                        <p className="mt-1 text-[11px] text-[#3E5C45] font-medium">
                          Grátis · 20 min
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setFulfillment('entrega')}
                        aria-pressed={fulfillment === 'entrega'}
                        className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                          fulfillment === 'entrega'
                            ? 'bg-[#FFFFFF] border-[#C26D32] ring-1 ring-[#C26D32]'
                            : 'bg-[#FFFFFF]/65 border-[#E8DFD3] hover:border-[#C26D32]/40'
                        }`}
                      >
                        <div className="flex items-center gap-2 text-[#1B1410]">
                          <Truck className="w-4 h-4 text-[#C26D32]" strokeWidth={1.5} />
                          <span className="text-xs font-semibold">Entrega</span>
                        </div>
                        <p className="mt-1 text-[11px] text-[#66584F] tabular-nums">
                          {subtotal >= freeDeliveryThreshold
                            ? 'Grátis neste pedido'
                            : `${formatBRL(configuredDeliveryFee)} (Grátis +${formatBRL(
                                freeDeliveryThreshold
                              )})`}
                        </p>
                      </button>
                    </div>

                    {/* Conditional Address or Pickup Time */}
                    {fulfillment === 'entrega' ? (
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="cart-address"
                          className="text-xs font-semibold text-[#1B1410] flex items-center gap-1.5"
                        >
                          <MapPin className="w-3.5 h-3.5 text-[#C26D32]" strokeWidth={1.5} />
                          <span>Endereço e Bairro</span>
                        </label>
                        <input
                          id="cart-address"
                          type="text"
                          value={deliveryAddress}
                          onChange={(e) => {
                            setDeliveryAddress(e.target.value);
                            if (addressError) setAddressError('');
                          }}
                          placeholder="Ex.: Rua Mourato Coelho, 410, apt 32, Pinheiros"
                          className={`w-full h-11 px-3.5 rounded-xl bg-[#FFFFFF] border text-sm text-[#1B1410] placeholder:text-[#66584F]/70 focus:outline-none focus:ring-2 ${
                            addressError
                              ? 'border-[#C26D32] focus:ring-[#C26D32]/25'
                              : 'border-[#E8DFD3] focus:border-[#C26D32] focus:ring-[#C26D32]/20'
                          }`}
                        />
                        {addressError && (
                          <p className="text-xs font-medium text-[#A45622]" role="alert">
                            {addressError}
                          </p>
                        )}
                      </div>
                    ) : (
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="cart-pickup-time"
                          className="text-xs font-semibold text-[#1B1410] flex items-center gap-1.5"
                        >
                          <Clock className="w-3.5 h-3.5 text-[#C26D32]" strokeWidth={1.5} />
                          <span>Horário preferido para retirada</span>
                        </label>
                        <select
                          id="cart-pickup-time"
                          value={pickupTime}
                          onChange={(e) => setPickupTime(e.target.value)}
                          className="w-full h-11 px-3.5 rounded-xl bg-[#FFFFFF] border border-[#E8DFD3] text-sm text-[#1B1410] focus:outline-none focus:border-[#C26D32] focus:ring-2 focus:ring-[#C26D32]/20"
                        >
                          {pickupOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>

                  {/* Coupon Box */}
                  <div className="space-y-2 pt-2 border-t border-[#E8DFD3]">
                    <label
                      htmlFor="cart-coupon"
                      className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1B1410] flex items-center gap-1.5"
                    >
                      <Tag className="w-3.5 h-3.5 text-[#C26D32]" strokeWidth={1.5} />
                      <span>Cupom de desconto</span>
                    </label>

                    {couponApplied ? (
                      <div className="rounded-xl bg-[#3E5C45]/10 border border-[#3E5C45]/30 px-3.5 py-2.5 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#3E5C45]">
                          <Check className="w-4 h-4" strokeWidth={2} />
                          <span>
                            {couponCode} aplicado ({couponDiscountPercent}% OFF)
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            removeCoupon();
                            setCouponFeedback(null);
                          }}
                          className="text-xs font-semibold text-[#66584F] hover:text-[#1B1410] underline cursor-pointer"
                        >
                          Remover
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleCouponSubmit} className="flex gap-2">
                        <input
                          id="cart-coupon"
                          type="text"
                          value={couponInput}
                          onChange={(e) => {
                            setCouponInput(e.target.value);
                            if (couponFeedback) setCouponFeedback(null);
                          }}
                          placeholder={`Digite ${couponCode}`}
                          className="flex-1 h-11 px-3.5 rounded-xl bg-[#FFFFFF] border border-[#E8DFD3] text-sm uppercase text-[#1B1410] placeholder:normal-case placeholder:text-[#66584F]/70 focus:outline-none focus:border-[#C26D32] focus:ring-2 focus:ring-[#C26D32]/20"
                        />
                        <button
                          type="submit"
                          className="h-11 px-4 rounded-xl bg-[#1B1410] hover:bg-[#32261F] text-[#FAF6F0] text-xs font-semibold transition-colors cursor-pointer"
                        >
                          Aplicar
                        </button>
                      </form>
                    )}

                    {couponFeedback && !couponApplied && (
                      <p
                        className={`text-xs font-medium ${
                          couponFeedback.type === 'error'
                            ? 'text-[#A45622]'
                            : 'text-[#3E5C45]'
                        }`}
                        role="status"
                      >
                        {couponFeedback.text}
                      </p>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Financial Footer & WhatsApp Checkout */}
            {items.length > 0 && (
              <div className="px-6 py-5 bg-[#FFFFFF] border-t border-[#E8DFD3] space-y-4">
                <div className="space-y-1.5 text-sm tabular-nums">
                  <div className="flex justify-between text-[#66584F]">
                    <span>Subtotal</span>
                    <span className="text-[#1B1410] font-medium">
                      {formatBRL(subtotal)}
                    </span>
                  </div>
                  {couponApplied && (
                    <div className="flex justify-between text-[#3E5C45]">
                      <span>Desconto ({couponCode})</span>
                      <span className="font-semibold">-{formatBRL(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#66584F]">
                    <span>
                      {fulfillment === 'retirada' ? 'Retirada na loja' : 'Entrega'}
                    </span>
                    <span
                      className={
                        deliveryFee === 0
                          ? 'text-[#3E5C45] font-semibold'
                          : 'text-[#1B1410] font-medium'
                      }
                    >
                      {deliveryFee === 0 ? 'Grátis' : formatBRL(deliveryFee)}
                    </span>
                  </div>
                  <div className="pt-2.5 border-t border-[#E8DFD3] flex justify-between items-baseline">
                    <span className="font-semibold text-[#1B1410]">Total</span>
                    <span className="font-display text-2xl font-bold text-[#1B1410]">
                      {formatBRL(total)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full min-h-[52px] px-5 rounded-full bg-[#C26D32] hover:bg-[#A45622] text-[#FFFFFF] text-sm sm:text-[15px] font-semibold inline-flex items-center justify-center gap-2.5 shadow-[0_14px_28px_-10px_rgba(194,109,50,0.52)] transition-all active:scale-[0.98] cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.8} />
                  <span>Finalizar Pedido no WhatsApp</span>
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
