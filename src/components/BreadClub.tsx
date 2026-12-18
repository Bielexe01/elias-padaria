import { motion } from 'framer-motion';
import { ArrowUpRight, CalendarDays, Check, Repeat } from 'lucide-react';
import { useState } from 'react';
import { useSiteContent } from '../context/SiteContentContext';
import { buildWhatsAppClubUrl, formatBRL } from '../utils/format';

const DELIVERY_DAYS = ['Terça-feira', 'Quinta-feira', 'Sábado'];

export function BreadClub() {
  const { content } = useSiteContent();
  const [preferredDay, setPreferredDay] = useState<string>('Sábado');

  return (
    <section
      id="clube"
      aria-labelledby="clube-heading"
      className="py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-2 rounded-[2rem] bg-[#F3ECE2] ring-1 ring-[#E8DFD3] shadow-[0_24px_60px_-22px_rgba(27,20,16,0.12)]">
          <div className="rounded-[1.6rem] bg-[#FAF6F0] border border-[#E8DFD3] p-6 sm:p-10 lg:p-12">
            {/* Top Editorial Intro + Visual */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pb-10 border-b border-[#E8DFD3]">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#3E5C45]/10 border border-[#3E5C45]/25 px-3.5 py-1 text-xs font-semibold text-[#3E5C45]">
                  <Repeat className="w-3.5 h-3.5" strokeWidth={1.6} />
                  <span>Clube do Pão · Assinatura Semanal</span>
                </div>

                <h2
                  id="clube-heading"
                  className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#1B1410] leading-[1.15] tracking-tight"
                >
                  Pão fresco na sua porta toda semana, sem filas e sem fidelidade.
                </h2>

                <p className="text-base text-[#66584F] leading-relaxed max-w-[54ch]">
                  Escolha seu plano e o melhor dia da semana. Assamos de
                  madrugada e entregamos ainda cheirando a forno de lastro,
                  em saco de linho reutilizável na primeira entrega.
                </p>

                {/* Preferred Day Selector */}
                <div className="pt-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B1410] mb-2.5">
                    <CalendarDays className="w-4 h-4 text-[#C26D32]" strokeWidth={1.5} />
                    <span>Escolha seu dia preferido de entrega:</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {DELIVERY_DAYS.map((day) => {
                      const active = preferredDay === day;
                      return (
                        <button
                          key={day}
                          type="button"
                          onClick={() => setPreferredDay(day)}
                          aria-pressed={active}
                          className={`min-h-[40px] px-4 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                            active
                              ? 'bg-[#1B1410] text-[#FAF6F0]'
                              : 'bg-[#F3ECE2] text-[#66584F] hover:text-[#1B1410] hover:bg-[#E8DFD3]'
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl aspect-[4/3] bg-[#F3ECE2] border border-[#E8DFD3]">
                  <img
                    src="/images/clube-pao.jpg"
                    alt="Sacola de linho artesanal com sourdough e baguete recém-assados sobre mesa iluminada"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Two Subscription Plans */}
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
              {content.clubPlans.map((plan, idx) => (
                <motion.article
                  key={plan.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.32, 0.72, 0, 1],
                  }}
                  className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all ${
                    plan.highlight
                      ? 'bg-[#FFFFFF] border-2 border-[#C26D32] shadow-[0_20px_48px_-18px_rgba(194,109,50,0.22)]'
                      : 'bg-[#FFFFFF] border border-[#E8DFD3]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-[#1B1410]">
                          {plan.name}
                        </h3>
                        <p className="mt-1.5 text-sm text-[#66584F] leading-relaxed">
                          {plan.subtitle}
                        </p>
                      </div>
                      {plan.badge && (
                        <span className="shrink-0 rounded-full bg-[#C26D32] text-[#FFFFFF] px-3 py-1 text-[11px] font-semibold">
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    <div className="mt-6 pb-6 border-b border-[#F3ECE2] flex items-baseline gap-1.5">
                      <span className="font-display text-4xl font-bold text-[#1B1410] tabular-nums">
                        {formatBRL(plan.priceWeekly)}
                      </span>
                      <span className="text-sm text-[#66584F]">/ semana</span>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {plan.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#1B1410]"
                        >
                          <span className="mt-0.5 w-5 h-5 rounded-full bg-[#3E5C45]/12 text-[#3E5C45] flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3" strokeWidth={2.2} />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-5 border-t border-[#F3ECE2] space-y-4">
                    <p className="text-xs text-[#66584F]">{plan.deliveryNote}</p>
                    <a
                      href={buildWhatsAppClubUrl(
                        plan.name,
                        plan.priceWeekly,
                        preferredDay,
                        content.commerce.whatsappNumber
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group w-full min-h-[50px] px-5 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
                        plan.highlight
                          ? 'bg-accent-primary hover:bg-accent-hover text-[#FFFFFF] shadow-[0_12px_24px_-8px_rgba(194,109,50,0.48)]'
                          : 'bg-[#1B1410] hover:bg-[#32261F] text-[#FAF6F0]'
                      }`}
                    >
                      <span>Assinar Clube ({preferredDay})</span>
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.8}
                      />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
