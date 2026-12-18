import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { useSiteContent } from '../context/SiteContentContext';
import { buildWhatsAppQuoteUrl } from '../utils/format';

interface QuoteModalProps {
  open: boolean;
  initialEventType: string;
  onClose: () => void;
}

const EVENT_TYPES = [
  'Cesta de Café da Manhã',
  'Bolo ou Torta sob Encomenda',
  'Coffee Break Corporativo',
  'Evento Social / Brunch Privado',
];

export function QuoteModal({ open, initialEventType, onClose }: QuoteModalProps) {
  const { pushToast } = useCart();
  const { content, recordQuote } = useSiteContent();

  const [name, setName] = useState('');
  const [eventType, setEventType] = useState(initialEventType || EVENT_TYPES[0]);
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('15');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (open) {
      setEventType(initialEventType || EVENT_TYPES[0]);
      setErrors({});
    }
  }, [open, initialEventType]);

  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Informe seu nome para personalizarmos o atendimento.';
    }
    if (!date) {
      nextErrors.date = 'Selecione a data desejada para a encomenda.';
    }
    if (!guests || Number(guests) < 1) {
      nextErrors.guests = 'Informe a quantidade estimada de pessoas.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    recordQuote({
      name: name.trim(),
      eventType,
      eventDate: date,
      guests: Number(guests) || 1,
      notes: notes.trim(),
    });

    const url = buildWhatsAppQuoteUrl({
      name,
      eventType,
      date,
      guests,
      notes,
      whatsappNumber: content.commerce.whatsappNumber,
    });

    window.open(url, '_blank', 'noopener,noreferrer');
    pushToast({
      title: 'Orçamento pronto no WhatsApp',
      description: 'Nossa equipe de encomendas responde em até 2 horas úteis.',
      variant: 'success',
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1B1410]/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.32, 0.72, 0, 1] }}
            className="relative z-10 w-full max-w-lg max-h-[92dvh] overflow-y-auto rounded-t-[1.75rem] sm:rounded-[1.75rem] bg-[#FAF6F0] border border-[#E8DFD3] shadow-2xl p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="quote-modal-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-[#1B1410]"
                >
                  Orçamento Personalizado
                </h3>
                <p className="mt-1.5 text-sm text-[#66584F]">
                  Preencha os detalhes abaixo para gerarmos sua solicitação
                  pronta no WhatsApp.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar formulário de orçamento"
                className="w-10 h-10 rounded-full bg-[#F3ECE2] hover:bg-[#E8DFD3] text-[#1B1410] flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="quote-name"
                  className="text-xs font-semibold text-[#1B1410]"
                >
                  Seu nome
                </label>
                <input
                  id="quote-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                  }}
                  placeholder="Ex.: Fernanda Costa"
                  className="h-11 px-4 rounded-xl bg-[#FFFFFF] border border-[#E8DFD3] text-sm text-[#1B1410] placeholder:text-[#66584F]/70 focus:outline-none focus:border-[#C26D32] focus:ring-2 focus:ring-[#C26D32]/20"
                />
                {errors.name && (
                  <p className="text-xs font-medium text-[#A45622]" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Event Type */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="quote-type"
                  className="text-xs font-semibold text-[#1B1410]"
                >
                  Tipo de evento ou encomenda
                </label>
                <select
                  id="quote-type"
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="h-11 px-4 rounded-xl bg-[#FFFFFF] border border-[#E8DFD3] text-sm text-[#1B1410] focus:outline-none focus:border-[#C26D32] focus:ring-2 focus:ring-[#C26D32]/20"
                >
                  {EVENT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date + Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="quote-date"
                    className="text-xs font-semibold text-[#1B1410]"
                  >
                    Data desejada
                  </label>
                  <input
                    id="quote-date"
                    type="date"
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      if (errors.date) setErrors((prev) => ({ ...prev, date: '' }));
                    }}
                    className="h-11 px-4 rounded-xl bg-[#FFFFFF] border border-[#E8DFD3] text-sm text-[#1B1410] tabular-nums focus:outline-none focus:border-[#C26D32] focus:ring-2 focus:ring-[#C26D32]/20"
                  />
                  {errors.date && (
                    <p className="text-xs font-medium text-[#A45622]" role="alert">
                      {errors.date}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="quote-guests"
                    className="text-xs font-semibold text-[#1B1410]"
                  >
                    Quantidade de pessoas
                  </label>
                  <input
                    id="quote-guests"
                    type="number"
                    min={1}
                    max={500}
                    value={guests}
                    onChange={(e) => {
                      setGuests(e.target.value);
                      if (errors.guests)
                        setErrors((prev) => ({ ...prev, guests: '' }));
                    }}
                    className="h-11 px-4 rounded-xl bg-[#FFFFFF] border border-[#E8DFD3] text-sm text-[#1B1410] tabular-nums focus:outline-none focus:border-[#C26D32] focus:ring-2 focus:ring-[#C26D32]/20"
                  />
                  {errors.guests && (
                    <p className="text-xs font-medium text-[#A45622]" role="alert">
                      {errors.guests}
                    </p>
                  )}
                </div>
              </div>

              {/* Notes */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="quote-notes"
                  className="text-xs font-semibold text-[#1B1410]"
                >
                  Observações e preferências (opcional)
                </label>
                <textarea
                  id="quote-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Conte sobre restrições alimentares, horário de entrega ou itens favoritos..."
                  className="px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#E8DFD3] text-sm text-[#1B1410] placeholder:text-[#66584F]/70 focus:outline-none focus:border-[#C26D32] focus:ring-2 focus:ring-[#C26D32]/20 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[52px] px-5 rounded-full bg-[#C26D32] hover:bg-[#A45622] text-[#FFFFFF] text-[15px] font-semibold inline-flex items-center justify-center gap-2.5 shadow-[0_14px_28px_-10px_rgba(194,109,50,0.5)] transition-all active:scale-[0.98] cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.8} />
                <span>Enviar Solicitação no WhatsApp</span>
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
