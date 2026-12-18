import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { useSiteContent } from '../context/SiteContentContext';

export function FaqSection() {
  const { content } = useSiteContent();
  const [openId, setOpenId] = useState<string | null>(
    content.faqItems[0]?.id ?? null
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-20 lg:py-28 bg-[#F3ECE2]/60 border-y border-[#E8DFD3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
            <h2
              id="faq-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#1B1410] leading-[1.15] tracking-tight"
            >
              Perguntas Frequentes
            </h2>
            <p className="text-sm sm:text-base text-[#66584F] leading-relaxed">
              Tudo o que você precisa saber sobre conservação do levain,
              reservas de fornadas, entregas e encomendas sob medida.
            </p>

            <div className="rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-5 space-y-3">
              <p className="text-sm font-semibold text-[#1B1410]">
                Ainda ficou com alguma dúvida?
              </p>
              <p className="text-xs text-[#66584F] leading-relaxed">
                Nossa equipe de balcão responde rapidamente pelo WhatsApp todos
                os dias durante o expediente.
              </p>
              <a
                href={`https://wa.me/${content.commerce.whatsappNumber}?text=${encodeURIComponent(
                  `Olá, Padaria ${content.location.brandName}! Tenho uma dúvida sobre os produtos.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 rounded-full bg-[#1B1410] hover:bg-[#C26D32] text-[#FAF6F0] text-xs font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                <span>Tirar dúvida no WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Animated Accordion */}
          <div className="lg:col-span-8 space-y-3">
            {content.faqItems.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `panel-${item.id}`;
              const triggerId = `trigger-${item.id}`;

              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? 'bg-[#FFFFFF] border-[#C26D32]/50 shadow-[0_12px_30px_-14px_rgba(27,20,16,0.1)]'
                      : 'bg-[#FFFFFF]/80 border-[#E8DFD3] hover:border-[#C26D32]/35'
                  }`}
                >
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="w-full min-h-[60px] px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="font-display text-lg sm:text-xl font-semibold text-[#1B1410] leading-snug">
                        {item.question}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                          isOpen
                            ? 'bg-[#C26D32] text-[#FFFFFF] rotate-180'
                            : 'bg-[#F3ECE2] text-[#1B1410]'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" strokeWidth={1.8} />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-[15px] text-[#66584F] leading-relaxed border-t border-[#F3ECE2]">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
