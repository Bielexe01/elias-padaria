import { motion } from 'framer-motion';
import { useSiteContent } from '../context/SiteContentContext';

export function StorySection() {
  const { content } = useSiteContent();
  const { story } = content;
  return (
    <section
      id="historia"
      aria-labelledby="historia-heading"
      className="py-20 lg:py-28 bg-[#F3ECE2]/55 border-y border-[#E8DFD3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Asymmetric Magazine Photographic Collage */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
            className="lg:col-span-6 grid grid-cols-12 gap-3.5 sm:gap-4"
          >
            {/* Tall Portrait: Hands shaping dough */}
            <div className="col-span-7 p-1.5 rounded-[1.75rem] bg-[#E8DFD3]/80">
              <div className="overflow-hidden rounded-[1.4rem] aspect-[3/4] bg-[#E8DFD3]">
                <img
                  src="/images/story-hands.jpg"
                  alt="Mãos enfarinhadas do padeiro modelando massa de sourdough artesanal na bancada de madeira"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Stack: Counter + Hearth */}
            <div className="col-span-5 flex flex-col gap-3.5 sm:gap-4 pt-6 sm:pt-10">
              <div className="p-1.5 rounded-[1.5rem] bg-[#E8DFD3]/80">
                <div className="overflow-hidden rounded-[1.2rem] aspect-[4/3] bg-[#E8DFD3]">
                  <img
                    src="/images/story-counter.jpg"
                    alt="Balcão ensolarado da Padaria ELIAS com cestos de pães artesanais e máquina de espresso"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="p-1.5 rounded-[1.5rem] bg-[#E8DFD3]/80">
                <div className="overflow-hidden rounded-[1.2rem] aspect-square bg-[#1B1410]">
                  <img
                    src="/images/insta-crumb.jpg"
                    alt="Detalhe de fatia quente de sourdough com manteiga derretendo e flor de sal"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.32, 0.72, 0, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-primary">
                {story.eyebrow}
              </p>
              <h2
                id="historia-heading"
                className="mt-2.5 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#1B1410] leading-[1.15] tracking-tight"
              >
                {story.headlineBefore}{' '}
                <em className="italic font-medium text-accent-primary">
                  {story.headlineItalic}
                </em>{' '}
                {story.headlineAfter}
              </h2>
            </div>

            <div className="space-y-4 text-base text-[#66584F] leading-relaxed">
              <p>{story.paragraph1}</p>
              <p>{story.paragraph2}</p>
            </div>

            {/* Highlighted Editorial Pull Quote */}
            <blockquote className="border-l-[3px] border-accent-primary pl-5 py-1.5 my-2">
              <p className="font-display italic text-xl sm:text-2xl text-[#1B1410] leading-snug">
                &ldquo;{story.quote}&rdquo;
              </p>
              <cite className="block not-italic mt-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#66584F]">
                {story.quoteAuthor}
              </cite>
            </blockquote>

            {/* Three Large Tabular Metrics */}
            <div className="pt-6 border-t border-[#E8DFD3] grid grid-cols-3 gap-4 sm:gap-6">
              {story.metrics.map((metric) => (
                <div key={metric.label}>
                  <p className="font-display text-3xl sm:text-4xl font-semibold text-[#1B1410] tabular-nums leading-none">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-xs sm:text-[13px] text-[#66584F] leading-snug">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
