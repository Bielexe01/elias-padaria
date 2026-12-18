import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

interface CateringSectionProps {
  onOpenQuote: (eventType?: string) => void;
}

export function CateringSection({ onOpenQuote }: CateringSectionProps) {
  const { content } = useSiteContent();
  return (
    <section
      id="encomendas"
      aria-labelledby="encomendas-heading"
      className="espresso-grain py-24 lg:py-32 bg-[#1B1410] text-[#FAF6F0] overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.32, 0.72, 0, 1] }}
          className="max-w-2xl"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D9822B]">
            Encomendas &amp; Eventos
          </p>
          <h2
            id="encomendas-heading"
            className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-[#FAF6F0] leading-[1.15] tracking-tight"
          >
            Leve o aroma da <em className="italic font-medium text-[#D9822B]">ELIAS</em> para presentes, festas e reuniões.
          </h2>
          <p className="mt-4 text-base text-[#FAF6F0]/75 leading-relaxed max-w-[54ch]">
            Produzimos sob medida para celebrações intimistas, presentes de
            manhã especial e encontros corporativos com curadoria completa de
            pães, folhados e café especial.
          </p>
        </motion.div>

        {/* 3 Interactive Catering Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {content.cateringServices.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: [0.32, 0.72, 0, 1],
              }}
              onClick={() => onOpenQuote(service.eventType)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenQuote(service.eventType);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Solicitar orçamento para ${service.title}`}
              className="group rounded-[1.5rem] bg-[#251C17] border border-white/10 hover:border-[#C26D32]/65 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              <div>
                <div className="relative aspect-[4/3] overflow-hidden bg-[#150F0C]">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#251C17] via-transparent to-transparent opacity-80"
                    aria-hidden="true"
                  />
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-[#1B1410]/85 backdrop-blur-md border border-white/15 px-3 py-1 text-xs font-semibold text-[#FAF6F0]">
                    {service.startingLabel}
                  </span>
                </div>

                <div className="p-6">
                  <span className="text-xs font-medium text-[#D9822B]">
                    {service.subtitle}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#FAF6F0] group-hover:text-[#D9822B] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#FAF6F0]/75 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs text-[#FAF6F0]/85"
                      >
                        <Check
                          className="w-3.5 h-3.5 text-[#C26D32] shrink-0"
                          strokeWidth={2}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-[#FAF6F0]/90 group-hover:text-[#D9822B] transition-colors">
                <span>Personalizar esta opção</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.6} />
              </div>
            </motion.article>
          ))}
        </div>

        {/* Main Quote Modal CTA */}
        <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-5 pt-8 border-t border-white/10">
          <p className="text-sm text-[#FAF6F0]/75 max-w-lg">
            Atendimento direto com nossa equipe de encomendas. Retornamos com
            cardápio sugerido e valores em até 2 horas úteis.
          </p>

          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="group self-start sm:self-auto inline-flex items-center justify-between gap-4 pl-6 pr-2 py-2 min-h-[52px] rounded-full bg-accent-primary hover:bg-accent-hover text-[#FFFFFF] text-[15px] font-semibold whitespace-nowrap shadow-[0_14px_30px_-10px_rgba(194,109,50,0.5)] transition-all active:scale-[0.98] cursor-pointer"
          >
            <span>Solicitar Orçamento Personalizado</span>
            <span className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.8} />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
