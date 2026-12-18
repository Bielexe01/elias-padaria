import { motion } from 'framer-motion';
import { ArrowUpRight, Flame, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSiteContent } from '../context/SiteContentContext';
import {
  computeLiveOvenSummary,
  formatCountdown,
  isBakeryOpen,
} from '../utils/format';

interface HeroProps {
  onOpenQuote: (eventType?: string) => void;
}

const AVATARS = [
  { initials: 'MA', bg: '#C26D32' },
  { initials: 'RV', bg: '#3E5C45' },
  { initials: 'CN', bg: '#7A553A' },
  { initials: 'HB', bg: '#1B1410' },
];

export function Hero({ onOpenQuote }: HeroProps) {
  const { content } = useSiteContent();
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const openNow = isBakeryOpen(now);
  const ovenSummary = computeLiveOvenSummary(content.bakeSchedule, now);
  const manualActiveSlot = content.bakeSchedule.find(
    (s) => s.manualStatus === 'baking-now'
  );
  const effectiveActiveSlot = manualActiveSlot ?? ovenSummary.activeSlot;
  const countdownText = formatCountdown(ovenSummary.secondsUntilNext);

  const liveBadgeText = openNow
    ? effectiveActiveSlot
      ? `Aberto agora · Assando fornada das ${effectiveActiveSlot.timeLabel}`
      : `Aberto agora · Próxima fornada às ${ovenSummary.nextSlot.timeLabel}`
    : `Forno em descanso · Próxima fornada amanhã às ${ovenSummary.nextSlot.timeLabel}`;

  return (
    <section
      id="inicio"
      className="relative overflow-x-clip pt-6 pb-16 sm:pt-10 lg:pt-12 lg:pb-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Story & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Semantic Live Status Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full bg-[#F3ECE2] border border-[#E8DFD3] px-3.5 py-1.5 mb-6">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                {openNow && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3E5C45] opacity-70" />
                )}
                <span
                  className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                    openNow ? 'bg-[#3E5C45]' : 'bg-[#D9822B]'
                  }`}
                />
              </span>
              <span className="text-xs sm:text-[13px] font-medium text-[#1B1410] tabular-nums">
                {liveBadgeText}
              </span>
            </div>

            {/* Giant Serif Display Headline with italic descender clearance */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] xl:text-[4.25rem] font-semibold text-[#1B1410] leading-[1.12] tracking-[-0.02em] pb-1 max-w-[16ch]">
              {content.hero.headlineBefore}{' '}
              <em className="italic font-medium text-accent-primary">
                {content.hero.headlineItalic}
              </em>
              {content.hero.headlineAfter}
            </h1>

            {/* Concise Sensory Subtext */}
            <p className="mt-5 text-base sm:text-lg text-[#66584F] leading-relaxed max-w-[50ch]">
              {content.hero.subtitle}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
              <a
                href="#cardapio"
                className="group inline-flex items-center justify-between gap-4 pl-6 pr-2 py-2 min-h-[52px] rounded-full bg-accent-primary hover:bg-accent-hover text-[#FFFFFF] text-[15px] font-semibold whitespace-nowrap shadow-[0_14px_28px_-10px_rgba(194,109,50,0.52)] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98]"
              >
                <span>{content.hero.primaryCtaLabel}</span>
                <span className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.8} />
                </span>
              </a>

              <button
                type="button"
                onClick={() => onOpenQuote('Cesta de Café da Manhã')}
                className="inline-flex items-center justify-center px-6 min-h-[52px] rounded-full bg-[#FFFFFF] hover:bg-[#F3ECE2] text-[#1B1410] text-[15px] font-semibold whitespace-nowrap border border-[#E8DFD3] shadow-[0_4px_16px_-6px_rgba(27,20,16,0.08)] transition-all duration-300 active:scale-[0.98] cursor-pointer"
              >
                {content.hero.secondaryCtaLabel}
              </button>
            </div>

            {/* Compact Local Social Proof */}
            <div className="mt-8 pt-6 border-t border-[#E8DFD3] flex flex-wrap items-center gap-4">
              <div className="flex -space-x-2.5" aria-hidden="true">
                {AVATARS.map((av) => (
                  <span
                    key={av.initials}
                    style={{ backgroundColor: av.bg }}
                    className="w-9 h-9 rounded-full border-2 border-[#FAF6F0] flex items-center justify-center text-[11px] font-semibold text-[#FAF6F0] shadow-xs"
                  >
                    {av.initials}
                  </span>
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <div className="flex items-center text-accent-primary" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 fill-current"
                        strokeWidth={1.5}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-bold text-[#1B1410] tabular-nums">
                    {content.hero.ratingValue}
                  </span>
                  <span className="text-sm text-[#66584F] tabular-nums">
                    {content.hero.reviewCountLabel}
                  </span>
                </div>
                <span className="text-xs text-[#66584F]">
                  {content.hero.socialCaption}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Double-Bezel Editorial Photo + Live Glass Oven Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.32, 0.72, 0, 1] }}
            className="lg:col-span-5 relative"
          >
            {/* Outer Architectural Bezel */}
            <div className="p-2 sm:p-2.5 rounded-[2rem] bg-[#F3ECE2] ring-1 ring-[#E8DFD3] shadow-[0_28px_64px_-18px_rgba(27,20,16,0.18)]">
              <div className="relative overflow-hidden rounded-[1.5rem] aspect-[4/5] bg-[#E8DFD3]">
                <img
                  src={content.hero.heroImage}
                  alt="Pão sourdough artesanal recém-assado fatiado sobre tábua de carvalho com café e manteiga de fazenda na Padaria ELIAS"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#1B1410]/45 via-[#1B1410]/10 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Floating Live Bake Countdown Glass Card */}
            <motion.a
              href="#fornadas"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.32, 0.72, 0, 1] }}
              className="glass-oven-card group relative sm:absolute sm:-left-6 lg:-left-10 sm:bottom-7 mt-4 sm:mt-0 w-full sm:w-[336px] rounded-2xl border border-white/75 p-4 flex items-start gap-3.5 transition-transform duration-300 hover:-translate-y-0.5"
            >
              <div className="w-10 h-10 rounded-xl bg-[#1B1410] text-[#FAF6F0] flex items-center justify-center shrink-0 mt-0.5">
                <Flame className="w-5 h-5 text-[#D9822B]" strokeWidth={1.5} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3E5C45]">
                    {ovenSummary.activeSlot ? 'Saindo do Forno' : 'Próxima Fornada'}
                  </span>
                  <span className="text-xs font-semibold text-[#66584F] tabular-nums">
                    {ovenSummary.nextSlot.timeLabel}
                  </span>
                </div>
                <p className="mt-0.5 text-sm font-semibold text-[#1B1410] leading-snug">
                  {ovenSummary.nextSlot.highlightProduct}
                </p>
                <div className="mt-1.5 flex items-baseline justify-between gap-2">
                  <span className="text-xs text-[#66584F]">
                    {ovenSummary.isNextTomorrow ? 'Amanhã em' : 'Sai em'}
                  </span>
                  <span className="font-mono text-base font-bold text-accent-primary tabular-nums tracking-tight">
                    {countdownText}
                  </span>
                </div>
              </div>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
