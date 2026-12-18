import { motion } from 'framer-motion';
import { Camera, Heart, Star } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

export function SocialProofSection() {
  const { content } = useSiteContent();
  return (
    <section
      aria-labelledby="avaliacoes-heading"
      className="py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Customer Reviews */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
          className="max-w-2xl"
        >
          <h2
            id="avaliacoes-heading"
            className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#1B1410] leading-[1.15] tracking-tight"
          >
            Quem prova, volta toda semana
          </h2>
          <p className="mt-3 text-base text-[#66584F] leading-relaxed">
            Mais de 1.200 avaliações com nota média 4,9 de vizinhos que
            transformaram nossas fornadas em parte da rotina.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {content.reviews.map((review, idx) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.06,
                ease: [0.32, 0.72, 0, 1],
              }}
              className="rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-6 flex flex-col justify-between gap-6 shadow-[0_8px_24px_-14px_rgba(27,20,16,0.08)]"
            >
              <div>
                <div className="flex items-center gap-0.5 text-[#C26D32]" aria-label={`${review.rating} de 5 estrelas`}>
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#C26D32]"
                      strokeWidth={1.5}
                    />
                  ))}
                </div>

                <p className="mt-4 text-sm text-[#1B1410] leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-[#F3ECE2] space-y-2.5">
                <div className="flex items-center gap-3">
                  <span
                    className="w-9 h-9 rounded-full bg-[#F3ECE2] border border-[#E8DFD3] text-[#1B1410] text-xs font-bold flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    {review.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#1B1410] truncate">
                      {review.name}
                    </p>
                    <p className="text-xs text-[#66584F]">{review.neighborhood}</p>
                  </div>
                </div>

                <p className="text-[11px] text-[#66584F]">
                  Favorito:{' '}
                  <span className="font-semibold text-[#3E5C45]">
                    {review.favoriteProduct}
                  </span>
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Instagram Feed @padariaelias */}
        <div className="mt-20 pt-16 border-t border-[#E8DFD3]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1B1410]">
                Direto do nosso forno no{' '}
                <span className="italic font-medium text-accent-primary">
                  {content.location.instagramHandle}
                </span>
              </h3>
              <p className="mt-1.5 text-sm text-[#66584F]">
                Bastidores da fermentação, fornadas sazonais e cafés da semana.
              </p>
            </div>

            <a
              href={content.location.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start sm:self-auto min-h-[44px] px-5 rounded-full bg-[#F3ECE2] hover:bg-[#1B1410] text-[#1B1410] hover:text-[#FAF6F0] border border-[#E8DFD3] text-sm font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <Camera className="w-4 h-4" strokeWidth={1.5} />
              <span>Seguir {content.location.instagramHandle}</span>
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {content.instagramPosts.map((post) => (
              <a
                key={post.id}
                href={content.location.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square rounded-2xl overflow-hidden bg-[#F3ECE2] border border-[#E8DFD3]"
              >
                <img
                  src={post.image}
                  alt={post.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#1B1410]/72 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-between text-[#FAF6F0]">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold tabular-nums">
                    <Heart className="w-4 h-4 fill-[#D9822B] text-[#D9822B]" strokeWidth={1.5} />
                    <span>{post.likes}</span>
                  </div>
                  <p className="text-xs leading-snug text-[#FAF6F0]/90 line-clamp-3">
                    {post.caption}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
