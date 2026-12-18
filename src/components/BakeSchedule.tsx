import { AnimatePresence, motion } from 'framer-motion';
import { CalendarClock, Check, Clock, Flame, Plus, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useCart } from '../context/CartContext';
import { useSiteContent } from '../context/SiteContentContext';
import type { ManagedBakeSlot } from '../types/admin';
import type { BakeSlotState } from '../types/bakery';
import { computeLiveOvenSummary, formatBRL, padTwo } from '../utils/format';

export function BakeSchedule() {
  const { addItem, setFulfillment, setPickupTime, setIsCartOpen, pushToast } =
    useCart();
  const { content } = useSiteContent();
  const [now, setNow] = useState<Date>(() => new Date());
  const [selectedSlot, setSelectedSlot] = useState<ManagedBakeSlot | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(interval);
  }, []);

  const ovenSummary = useMemo(
    () => computeLiveOvenSummary(content.bakeSchedule, now),
    [content.bakeSchedule, now]
  );

  const currentTimeStr = `${padTwo(now.getHours())}:${padTwo(now.getMinutes())}`;

  const getBadgeProps = (state: BakeSlotState | 'sold-out') => {
    switch (state) {
      case 'baking-now':
        return {
          label: 'Saindo agora',
          className: 'bg-[#D9822B] text-[#1B1410] font-semibold',
        };
      case 'sold-out':
        return {
          label: 'Fornada esgotada',
          className: 'bg-[#1B1410]/10 text-[#66584F] font-semibold',
        };
      case 'next-up':
        return {
          label: ovenSummary.isNextTomorrow ? 'Amanhã cedo' : 'Próxima fornada',
          className: 'bg-[#3E5C45] text-[#FFFFFF] font-semibold',
        };
      case 'finished':
        return {
          label: 'Fornada concluída',
          className: 'bg-[#E8DFD3] text-[#66584F] font-medium',
        };
      default:
        return {
          label: 'Programada hoje',
          className: 'bg-[#FAF6F0] border border-[#E8DFD3] text-[#66584F] font-medium',
        };
    }
  };

  const slotProducts = useMemo(() => {
    if (!selectedSlot) return [];
    return selectedSlot.productIds
      .map((id) => content.products.find((p) => p.id === id && p.active))
      .filter((p): p is (typeof content.products)[number] => Boolean(p));
  }, [selectedSlot, content.products]);

  const handleReserveFromSlot = (slot: ManagedBakeSlot) => {
    setFulfillment('retirada');
    setPickupTime(`Fornada das ${slot.timeLabel}`);
    setSelectedSlot(slot);
  };

  const handleAddBatchItem = (productId: string) => {
    const product = content.products.find((p) => p.id === productId);
    if (!product || !selectedSlot) return;
    addItem(product, {
      quantity: 1,
      notes: `Reservado para a fornada das ${selectedSlot.timeLabel}`,
    });
  };

  const handleConfirmSlotReservation = () => {
    if (!selectedSlot) return;
    setFulfillment('retirada');
    setPickupTime(`Fornada das ${selectedSlot.timeLabel}`);
    pushToast({
      title: `Retirada definida para ${selectedSlot.timeLabel}`,
      description: 'Revise seus itens no carrinho para concluir a reserva.',
      variant: 'success',
    });
    setSelectedSlot(null);
    setIsCartOpen(true);
  };

  return (
    <section
      id="fornadas"
      aria-labelledby="fornadas-heading"
      className="py-20 lg:py-28 bg-[#F3ECE2]/65 border-y border-[#E8DFD3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <h2
              id="fornadas-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#1B1410] leading-[1.15] tracking-tight"
            >
              Fornadas ao Vivo
            </h2>
            <p className="mt-3 text-base text-[#66584F] leading-relaxed">
              Nosso forno de lastro trabalha em quatro grandes janelas diárias.
              Acompanhe o ritmo em tempo real e garanta o pão ainda estalando.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 self-start md:self-auto rounded-full bg-[#FFFFFF] border border-[#E8DFD3] px-4 py-2 shadow-xs">
            <Clock className="w-4 h-4 text-[#C26D32]" strokeWidth={1.5} />
            <span className="text-xs font-medium text-[#66584F]">
              Hora local do forno:
            </span>
            <span className="text-sm font-bold text-[#1B1410] tabular-nums">
              {currentTimeStr}
            </span>
          </div>
        </div>

        {/* Interactive Timeline */}
        <div className="relative">
          {/* Desktop connecting timeline track */}
          <div
            className="hidden lg:block absolute top-[26px] left-6 right-6 h-[2px] bg-[#E8DFD3]"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {content.bakeSchedule.map((slot, index) => {
              const autoState = ovenSummary.slotStates[slot.id] ?? 'scheduled';
              const state: BakeSlotState | 'sold-out' =
                slot.manualStatus === 'baking-now'
                  ? 'baking-now'
                  : slot.manualStatus === 'sold-out'
                  ? 'sold-out'
                  : autoState;
              const badge = getBadgeProps(state);
              const isHighlighted = state === 'baking-now' || state === 'next-up';

              return (
                <motion.article
                  key={slot.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.07,
                    ease: [0.32, 0.72, 0, 1],
                  }}
                  className="relative flex flex-col"
                >
                  {/* Timeline node */}
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`relative z-10 w-[52px] h-[52px] rounded-2xl flex items-center justify-center font-mono text-sm font-bold tabular-nums transition-colors ${
                        state === 'baking-now'
                          ? 'bg-[#D9822B] text-[#1B1410] shadow-[0_8px_24px_-6px_rgba(217,130,43,0.65)]'
                          : state === 'next-up'
                          ? 'bg-[#3E5C45] text-[#FFFFFF] shadow-[0_8px_24px_-6px_rgba(62,92,69,0.45)]'
                          : 'bg-[#FFFFFF] text-[#1B1410] border border-[#E8DFD3]'
                      }`}
                    >
                      {slot.timeLabel}
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs ${badge.className}`}
                    >
                      {state === 'baking-now' && (
                        <Flame className="w-3.5 h-3.5" strokeWidth={1.7} />
                      )}
                      {badge.label}
                    </span>
                  </div>

                  {/* Card body */}
                  <div
                    className={`flex-1 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 ${
                      isHighlighted
                        ? 'bg-[#FFFFFF] border-2 border-[#C26D32]/50 shadow-[0_18px_40px_-14px_rgba(27,20,16,0.12)]'
                        : 'bg-[#FFFFFF]/85 border border-[#E8DFD3] hover:border-[#C26D32]/35'
                    }`}
                  >
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#1B1410]">
                        {slot.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#66584F] leading-relaxed">
                        {slot.itemsSummary}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleReserveFromSlot(slot)}
                      className={`mt-6 w-full min-h-[44px] px-4 rounded-full text-sm font-semibold flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer ${
                        isHighlighted
                          ? 'bg-[#1B1410] hover:bg-[#32261F] text-[#FAF6F0]'
                          : 'bg-[#F3ECE2] hover:bg-[#E8DFD3] text-[#1B1410]'
                      }`}
                    >
                      <CalendarClock className="w-4 h-4" strokeWidth={1.5} />
                      <span>Reservar desta fornada</span>
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick Bake-Slot Reservation Modal */}
      <AnimatePresence>
        {selectedSlot && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reserve-slot-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSlot(null)}
              className="fixed inset-0 bg-[#1B1410]/55 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
              className="relative z-10 w-full max-w-lg rounded-[1.75rem] bg-[#FAF6F0] border border-[#E8DFD3] shadow-2xl p-6 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3E5C45]/12 text-[#3E5C45] px-3 py-1 text-xs font-semibold tabular-nums">
                    <Flame className="w-3.5 h-3.5" strokeWidth={1.5} />
                    Fornada das {selectedSlot.timeLabel}
                  </span>
                  <h3
                    id="reserve-slot-title"
                    className="mt-2.5 font-display text-2xl font-semibold text-[#1B1410]"
                  >
                    {selectedSlot.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#66584F]">
                    Adicione itens quentes desta janela. Seu horário de retirada
                    já será ajustado para as {selectedSlot.timeLabel}.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSlot(null)}
                  aria-label="Fechar reserva de fornada"
                  className="w-10 h-10 rounded-full bg-[#F3ECE2] hover:bg-[#E8DFD3] flex items-center justify-center text-[#1B1410] shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="mt-5 space-y-3">
                {slotProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-3.5 rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-3"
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
                        <span className="font-semibold text-[#1B1410]">
                          {formatBRL(product.price)}
                        </span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleAddBatchItem(product.id)}
                      className="min-h-[40px] px-3.5 rounded-full bg-[#C26D32] hover:bg-[#A45622] text-[#FFFFFF] text-xs font-semibold inline-flex items-center gap-1 shrink-0 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" strokeWidth={1.8} />
                      <span>Adicionar</span>
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleConfirmSlotReservation}
                  className="flex-1 min-h-[48px] px-5 rounded-full bg-[#1B1410] hover:bg-[#32261F] text-[#FAF6F0] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Check className="w-4 h-4" strokeWidth={1.8} />
                  <span>Ir para o Carrinho ({selectedSlot.timeLabel})</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
