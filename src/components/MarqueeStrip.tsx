import { Wheat } from 'lucide-react';
import { MARQUEE_ITEMS } from '../data/bakeryData';

export function MarqueeStrip() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      aria-label="Pilares artesanais da Padaria ELIAS"
      className="border-y border-[#E8DFD3] bg-[#F3ECE2]/70 py-4 overflow-hidden select-none"
    >
      <div className="flex w-max animate-elias-marquee">
        {[0, 1].map((trackIdx) => (
          <div
            key={trackIdx}
            aria-hidden={trackIdx === 1}
            className="flex items-center shrink-0"
          >
            {repeated.map((label, idx) => (
              <div
                key={`${trackIdx}-${idx}`}
                className="flex items-center shrink-0"
              >
                <span className="text-xs sm:text-[13px] font-semibold tracking-[0.2em] text-[#1B1410]/85 px-6 whitespace-nowrap">
                  {label}
                </span>
                <Wheat
                  className="w-3.5 h-3.5 text-[#C26D32] shrink-0"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
