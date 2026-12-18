import { motion } from 'framer-motion';
import { Coffee, Flame, Hourglass, Sprout } from 'lucide-react';

export function BentoSection() {
  return (
    <section
      aria-labelledby="jeito-elias-heading"
      className="py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
          className="max-w-2xl mb-12"
        >
          <h2
            id="jeito-elias-heading"
            className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#1B1410] leading-[1.15] tracking-tight"
          >
            O Jeito <em className="italic font-medium text-[#C26D32]">ELIAS</em> de fazer pão
          </h2>
          <p className="mt-3 text-base text-[#66584F] leading-relaxed max-w-[54ch]">
            Sem atalhos industriais, sem melhoradores de farinha. Apenas técnica
            clássica, matéria-prima viva e respeito absoluto ao tempo da massa.
          </p>
        </motion.div>

        {/* Exact 4-cell Asymmetric Bento Grid with zero empty cells */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Cell 1: Fermentação Lenta (48h) */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
            className="md:col-span-7 p-1.5 rounded-[1.75rem] bg-[#E8DFD3]/70"
          >
            <div className="h-full rounded-[1.4rem] bg-[#F3ECE2] p-7 sm:p-8 flex flex-col justify-between gap-8">
              <div className="flex items-start justify-between gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] flex items-center justify-center text-[#C26D32] shadow-xs">
                  <Hourglass className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <span className="font-display text-4xl sm:text-5xl font-semibold text-[#1B1410] tabular-nums leading-none">
                  48h
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl sm:text-[1.7rem] font-semibold text-[#1B1410]">
                  Fermentação Lenta em Câmara Fria
                </h3>
                <p className="mt-2.5 text-sm sm:text-[15px] text-[#66584F] leading-relaxed max-w-[54ch]">
                  Nosso levain próprio, alimentado diariamente há 15 anos,
                  quebra naturalmente parte do glúten e do amido. O resultado é
                  sabor complexo, acidez gentil e digestibilidade muito mais leve.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#FAF6F0] border border-[#E8DFD3] px-3 py-1 text-xs font-medium text-[#1B1410]">
                    Levain vivo desde 2011
                  </span>
                  <span className="rounded-full bg-[#FAF6F0] border border-[#E8DFD3] px-3 py-1 text-xs font-medium text-[#3E5C45]">
                    Digestão leve
                  </span>
                </div>
              </div>
            </div>
          </motion.article>

          {/* Cell 2: Photographic Card - Forno de Lastro em Pedra */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.32, 0.72, 0, 1] }}
            className="md:col-span-5 p-1.5 rounded-[1.75rem] bg-[#E8DFD3]/70"
          >
            <div className="relative h-full min-h-[300px] rounded-[1.4rem] overflow-hidden bg-[#1B1410] flex flex-col justify-between p-7 sm:p-8 group">
              <img
                src="/images/bento-hearth.jpg"
                alt="Forno de lastro em pedra com pães artesanais assando com crosta dourada"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                loading="lazy"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#1B1410]/90 via-[#1B1410]/40 to-[#1B1410]/20"
                aria-hidden="true"
              />

              <div className="relative z-10 flex items-center justify-between">
                <div className="w-11 h-11 rounded-2xl bg-[#FAF6F0]/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-[#FAF6F0]">
                  <Flame className="w-5 h-5 text-[#D9822B]" strokeWidth={1.5} />
                </div>
                <span className="rounded-full bg-[#1B1410]/70 backdrop-blur-md border border-white/15 px-3 py-1 text-xs font-semibold text-[#FAF6F0] tabular-nums">
                  250°C · Vapor natural
                </span>
              </div>

              <div className="relative z-10 mt-16">
                <h3 className="font-display text-2xl font-semibold text-[#FAF6F0]">
                  Forno de Lastro em Pedra
                </h3>
                <p className="mt-2 text-sm text-[#FAF6F0]/85 leading-relaxed">
                  Calor irradiado direto da pedra refratária para criar crosta
                  caramelizada que estala e miolo úmido e aerado.
                </p>
              </div>
            </div>
          </motion.article>

          {/* Cell 3: Ingredientes Rastreáveis */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.32, 0.72, 0, 1] }}
            className="md:col-span-5 p-1.5 rounded-[1.75rem] bg-[#E8DFD3]/70"
          >
            <div className="h-full rounded-[1.4rem] bg-[#FFFFFF] border border-[#E8DFD3]/80 p-7 sm:p-8 flex flex-col justify-between gap-7">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-[#3E5C45]/10 text-[#3E5C45] flex items-center justify-center">
                  <Sprout className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <span className="text-xs font-semibold text-[#3E5C45] bg-[#3E5C45]/10 rounded-full px-3 py-1">
                  0% conservantes
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl font-semibold text-[#1B1410]">
                  Ingredientes Rastreáveis
                </h3>
                <p className="mt-2.5 text-sm sm:text-[15px] text-[#66584F] leading-relaxed">
                  Farinhas orgânicas moídas em pedra, ovos caipiras de pequenos
                  produtores, manteiga extra de fazenda e queijo da Serra da Canastra.
                </p>
                <div className="mt-5 pt-4 border-t border-[#E8DFD3] flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-[#66584F]">
                  <span>Serra da Canastra</span>
                  <span aria-hidden="true">·</span>
                  <span>Mantiqueira</span>
                  <span aria-hidden="true">·</span>
                  <span>Paraná Orgânico</span>
                </div>
              </div>
            </div>
          </motion.article>

          {/* Cell 4: Café Especial Moído na Hora */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.32, 0.72, 0, 1] }}
            className="md:col-span-7 p-1.5 rounded-[1.75rem] bg-[#1B1410]/90"
          >
            <div className="espresso-grain h-full rounded-[1.4rem] bg-[#1B1410] text-[#FAF6F0] p-7 sm:p-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center overflow-hidden">
              <div className="relative z-10 sm:col-span-7 flex flex-col justify-between h-full gap-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-[#D9822B]">
                    <Coffee className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <span className="text-xs font-semibold text-[#FAF6F0]/80 tabular-nums">
                    86+ pontos SCA · 9 bar
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-[1.7rem] font-semibold text-[#FAF6F0]">
                    Café Especial Moído na Hora
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] text-[#FAF6F0]/78 leading-relaxed">
                    Grãos 100% Arábica de micro-lotes mineiros torrados toda
                    segunda-feira e extraídos na pressão exata para notas doces
                    de avelã e chocolate.
                  </p>
                </div>
              </div>

              <div className="relative z-10 sm:col-span-5">
                <div className="overflow-hidden rounded-2xl aspect-square border border-white/15 bg-[#2A201A]">
                  <img
                    src="/images/insta-latte-pour.jpg"
                    alt="Barista preparando latte art com café especial na Padaria ELIAS"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
