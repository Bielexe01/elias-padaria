import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Camera,
  Car,
  Check,
  Clock,
  CreditCard,
  Dog,
  Mail,
  MapPin,
  Navigation,
  Phone,
  QrCode,
  ShieldCheck,
  Sun,
  Utensils,
  Wifi,
} from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useSiteContent } from '../context/SiteContentContext';
import { isBakeryOpen } from '../utils/format';

const AMENITY_ICONS = [Wifi, Dog, Car, Sun];

interface LocationAndFooterProps {
  onOpenAdmin: () => void;
}

export function LocationAndFooter({ onOpenAdmin }: LocationAndFooterProps) {
  const { pushToast } = useCart();
  const { content, recordSubscriber } = useSiteContent();
  const loc = content.location;
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const openNow = isBakeryOpen(new Date());

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned);
    if (!valid) {
      setEmailError('Digite um endereço de e-mail válido.');
      return;
    }
    recordSubscriber(cleaned, 'Rodapé da Loja');
    setEmailError('');
    setSubscribed(true);
    setEmail('');
    pushToast({
      title: 'Inscrição confirmada!',
      description: `Você receberá avisos de fornadas sazonais e receitas da ${loc.brandName}.`,
      variant: 'success',
    });
  };

  return (
    <>
      {/* Section 13A: Location & Hours */}
      {content.visibility.location && (
      <section
        id="localizacao"
        aria-labelledby="localizacao-heading"
        className="py-20 lg:py-28"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Info Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
              className="lg:col-span-5 flex flex-col justify-between gap-8"
            >
              <div className="space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#F3ECE2] border border-[#E8DFD3] px-3 py-1 text-xs font-semibold text-[#1B1410] mb-4">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        openNow ? 'bg-[#3E5C45]' : 'bg-[#D9822B]'
                      }`}
                    />
                    <span>{openNow ? 'Aberto agora para café e balcão' : 'Reabrimos amanhã cedo'}</span>
                  </div>

                  <h2
                    id="localizacao-heading"
                    className="font-display text-3xl sm:text-4xl font-semibold text-[#1B1410] leading-[1.15] tracking-tight"
                  >
                    Venha sentir o cheiro de pão quente de perto
                  </h2>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#F3ECE2] border border-[#E8DFD3] flex items-center justify-center text-[#C26D32] shrink-0">
                    <MapPin className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-base font-semibold text-[#1B1410]">
                      {loc.addressLine1}
                    </p>
                    <p className="text-sm text-[#66584F] mt-0.5">
                      {loc.addressLine2}
                    </p>
                  </div>
                </div>

                {/* Hours Card */}
                <div className="rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-5 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#1B1410]">
                    <Clock className="w-4 h-4 text-accent-primary" strokeWidth={1.5} />
                    <span>Horários de Funcionamento</span>
                  </div>
                  <div className="space-y-2 text-sm tabular-nums">
                    {loc.hours.map((row) => (
                      <div
                        key={row.days}
                        className="flex items-center justify-between gap-4 py-1.5 border-b border-[#F3ECE2] last:border-b-0"
                      >
                        <span className="text-[#66584F]">{row.days}</span>
                        <span className="font-semibold text-[#1B1410]">
                          {row.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Amenities */}
                <div className="grid grid-cols-2 gap-2.5">
                  {loc.amenities.map((label, idx) => {
                    const Icon = AMENITY_ICONS[idx % AMENITY_ICONS.length] ?? Wifi;
                    return (
                      <div
                        key={label}
                        className="rounded-xl bg-[#F3ECE2]/80 border border-[#E8DFD3] px-3.5 py-2.5 flex items-center gap-2.5 text-xs font-medium text-[#1B1410]"
                      >
                        <Icon
                          className="w-4 h-4 text-[#3E5C45] shrink-0"
                          strokeWidth={1.5}
                        />
                        <span>{label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <a
                href={loc.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full sm:w-auto self-start inline-flex items-center justify-between gap-4 pl-6 pr-2 py-2 min-h-[52px] rounded-full bg-accent-primary hover:bg-accent-hover text-[#FFFFFF] text-sm sm:text-[15px] font-semibold shadow-[0_14px_28px_-10px_rgba(194,109,50,0.48)] transition-all active:scale-[0.98]"
              >
                <span>Como Chegar (Google Maps)</span>
                <span className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <Navigation className="w-4 h-4" strokeWidth={1.7} />
                </span>
              </a>
            </motion.div>

            {/* Right Stylized Interactive Neighborhood Map */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.32, 0.72, 0, 1] }}
              className="lg:col-span-7 p-2 rounded-[2rem] bg-[#F3ECE2] ring-1 ring-[#E8DFD3] shadow-[0_24px_60px_-20px_rgba(27,20,16,0.12)]"
            >
              <div className="relative w-full h-full min-h-[380px] lg:min-h-[470px] rounded-[1.5rem] overflow-hidden bg-[#EFE6D8] border border-[#E8DFD3]">
                {/* Architectural Stylized Street Map Canvas */}
                <svg
                  viewBox="0 0 800 540"
                  role="img"
                  aria-label="Mapa estilizado da localização da Padaria ELIAS na Rua dos Pinheiros, 842"
                  className="w-full h-full object-cover"
                >
                  {/* Warm parchment land blocks */}
                  <rect width="800" height="540" fill="#EFE6D8" />
                  <rect x="40" y="38" width="165" height="120" rx="14" fill="#E6DAC8" />
                  <rect x="235" y="38" width="210" height="120" rx="14" fill="#E6DAC8" />
                  <rect x="475" y="38" width="285" height="120" rx="14" fill="#E6DAC8" />
                  <rect x="40" y="195" width="165" height="145" rx="14" fill="#E6DAC8" />
                  <rect x="235" y="195" width="210" height="145" rx="14" fill="#E9DFD0" stroke="#D7C8B4" strokeWidth="1.5" />
                  <rect x="475" y="195" width="175" height="145" rx="14" fill="#DCE4D8" />
                  <rect x="678" y="195" width="84" height="145" rx="14" fill="#E6DAC8" />
                  <rect x="40" y="376" width="290" height="126" rx="14" fill="#E6DAC8" />
                  <rect x="360" y="376" width="290" height="126" rx="14" fill="#E6DAC8" />
                  <rect x="678" y="376" width="84" height="126" rx="14" fill="#E6DAC8" />

                  {/* Main Avenues & Streets */}
                  <path
                    d="M 0 176 L 800 176"
                    stroke="#FAF6F0"
                    strokeWidth="22"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 0 358 L 800 358"
                    stroke="#FAF6F0"
                    strokeWidth="16"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 220 0 L 220 540"
                    stroke="#FAF6F0"
                    strokeWidth="16"
                  />
                  <path
                    d="M 460 0 L 460 540"
                    stroke="#FAF6F0"
                    strokeWidth="20"
                  />
                  <path
                    d="M 664 0 L 664 540"
                    stroke="#FAF6F0"
                    strokeWidth="14"
                  />

                  {/* Subtle dashed route from Metro to ELIAS */}
                  <path
                    d="M 185 358 L 220 358 L 220 176 L 348 176"
                    fill="none"
                    stroke="#C26D32"
                    strokeWidth="3.5"
                    strokeDasharray="7 7"
                    strokeLinecap="round"
                  />

                  {/* Street Labels */}
                  <text
                    x="515"
                    y="181"
                    fill="#66584F"
                    fontSize="12"
                    fontWeight="600"
                    letterSpacing="1.6"
                  >
                    RUA DOS PINHEIROS
                  </text>
                  <text
                    x="464"
                    y="452"
                    textAnchor="middle"
                    fill="#66584F"
                    fontSize="11"
                    fontWeight="600"
                    letterSpacing="1.2"
                    transform="rotate(-90 464 452)"
                  >
                    R. FRADIQUE COUTINHO
                  </text>
                  <text
                    x="275"
                    y="362"
                    fill="#66584F"
                    fontSize="11"
                    fontWeight="600"
                    letterSpacing="1.2"
                  >
                    R. MOURATO COELHO
                  </text>

                  {/* Green Square Landmark */}
                  <text
                    x="562"
                    y="272"
                    textAnchor="middle"
                    fill="#3E5C45"
                    fontSize="12"
                    fontWeight="600"
                  >
                    Praça Benedito Calixto
                  </text>
                  <text
                    x="562"
                    y="290"
                    textAnchor="middle"
                    fill="#3E5C45"
                    fontSize="10"
                    opacity="0.85"
                  >
                    6 min a pé
                  </text>

                  {/* Metro Landmark Dot */}
                  <circle cx="176" cy="358" r="10" fill="#1B1410" />
                  <text
                    x="176"
                    y="362"
                    textAnchor="middle"
                    fill="#FAF6F0"
                    fontSize="10"
                    fontWeight="700"
                  >
                    M
                  </text>
                  <text
                    x="176"
                    y="392"
                    textAnchor="middle"
                    fill="#1B1410"
                    fontSize="11"
                    fontWeight="600"
                  >
                    Metrô Fradique (4 min)
                  </text>
                </svg>

                {/* Custom Interactive ELIAS Map Pin */}
                <div className="absolute left-[43.5%] top-[32.5%] -translate-x-1/2 -translate-y-full flex flex-col items-center">
                  <div className="rounded-2xl bg-[#1B1410] text-[#FAF6F0] px-4 py-2.5 shadow-[0_18px_36px_-10px_rgba(27,20,16,0.55)] border border-white/15 flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-full bg-[#C26D32] text-[#FFFFFF] font-display font-bold text-sm flex items-center justify-center">
                      E
                    </span>
                    <div className="leading-tight">
                      <p className="font-display text-sm font-semibold tracking-[0.12em]">
                        {loc.brandName}
                      </p>
                      <p className="text-[10px] text-[#FAF6F0]/75">
                        {loc.addressLine1}
                      </p>
                    </div>
                  </div>
                  <div className="w-3 h-3 bg-[#1B1410] rotate-45 -mt-1.5" />
                  <span className="relative mt-1 flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C26D32] opacity-60" />
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-[#C26D32] border-2 border-[#FAF6F0]" />
                  </span>
                </div>

                {/* Bottom Floating Distance Info Pill */}
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto rounded-2xl bg-[#FAF6F0]/95 backdrop-blur-md border border-[#E8DFD3] px-4 py-3 shadow-md flex items-center justify-between gap-4">
                  <div className="text-xs">
                    <p className="font-semibold text-[#1B1410]">
                      Estacionamento próprio na porta
                    </p>
                    <p className="text-[#66584F] mt-0.5">
                      A 350m do Metrô Fradique Coutinho (Linha Amarela)
                    </p>
                  </div>
                  <a
                    href={loc.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Abrir rota no Google Maps"
                    className="w-9 h-9 rounded-full bg-[#1B1410] hover:bg-accent-primary text-[#FAF6F0] flex items-center justify-center shrink-0 transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.7} />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      )}

      {/* Section 13B: Monumental Espresso Footer */}
      <footer className="espresso-grain bg-[#1B1410] text-[#FAF6F0] pt-16 pb-10 border-t border-white/10">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Monumental Display Wordmark */}
          <div className="pb-12 border-b border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="font-display text-[clamp(4rem,13vw,9.5rem)] font-semibold leading-[0.88] tracking-[0.1em] text-[#FAF6F0] select-none">
                {loc.brandName}
              </p>
              <p className="mt-3 text-xs sm:text-sm tracking-[0.26em] uppercase text-[#FAF6F0]/65">
                {loc.subtitle} · Fermentação Natural
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={loc.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Padaria ELIAS"
                className="min-h-[44px] px-4 rounded-full bg-white/8 hover:bg-accent-primary border border-white/12 text-xs font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <Camera className="w-4 h-4" strokeWidth={1.5} />
                <span>{loc.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* 4 Columns */}
          <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Col 1: Navegação Rápida */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D9822B]">
                Navegação
              </h3>
              <ul className="space-y-2.5 text-sm text-[#FAF6F0]/78">
                <li>
                  <a href="#cardapio" className="hover:text-[#FAF6F0] transition-colors">
                    Cardápio
                  </a>
                </li>
                <li>
                  <a href="#fornadas" className="hover:text-[#FAF6F0] transition-colors">
                    Fornadas ao Vivo
                  </a>
                </li>
                <li>
                  <a href="#historia" className="hover:text-[#FAF6F0] transition-colors">
                    Nossa História
                  </a>
                </li>
                <li>
                  <a href="#clube" className="hover:text-[#FAF6F0] transition-colors">
                    Clube do Pão
                  </a>
                </li>
                <li>
                  <a href="#encomendas" className="hover:text-[#FAF6F0] transition-colors">
                    Encomendas
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#FAF6F0] transition-colors">
                    Dúvidas
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 2: Cardápio */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D9822B]">
                Cardápio
              </h3>
              <ul className="space-y-2.5 text-sm text-[#FAF6F0]/78">
                <li>
                  <a href="#cardapio" className="hover:text-[#FAF6F0] transition-colors">
                    Pães de Fermentação Natural
                  </a>
                </li>
                <li>
                  <a href="#cardapio" className="hover:text-[#FAF6F0] transition-colors">
                    Croissants &amp; Folhados
                  </a>
                </li>
                <li>
                  <a href="#cardapio" className="hover:text-[#FAF6F0] transition-colors">
                    Bolos Caseiros &amp; Torta Basca
                  </a>
                </li>
                <li>
                  <a href="#cardapio" className="hover:text-[#FAF6F0] transition-colors">
                    Cafeteria Especial
                  </a>
                </li>
                <li>
                  <a href="#cardapio" className="hover:text-[#FAF6F0] transition-colors">
                    Cestas Despertar ELIAS
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 3: Contato & Horários */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D9822B]">
                Contato &amp; Horários
              </h3>
              <ul className="space-y-3 text-sm text-[#FAF6F0]/78">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-accent-primary shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span>
                    {loc.addressLine1}, {loc.addressLine2.split('·')[0]}
                  </span>
                </li>
                <li className="flex items-center gap-2.5 tabular-nums">
                  <Phone className="w-4 h-4 text-accent-primary shrink-0" strokeWidth={1.5} />
                  <span>{loc.phoneDisplay}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-accent-primary shrink-0" strokeWidth={1.5} />
                  <span>{loc.email}</span>
                </li>
                <li className="pt-1 text-xs text-[#FAF6F0]/60 tabular-nums">
                  Seg a Sex: 06:30 às 20:00 · Sáb: 07:00 às 19:30 · Dom: 07:30 às 18:00
                </li>
              </ul>
            </div>

            {/* Col 4: Newsletter */}
            <div className="lg:col-span-4 space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D9822B]">
                Carta da Fornada
              </h3>
              <p className="text-sm text-[#FAF6F0]/80 leading-relaxed">
                Receba avisos de fornadas sazonais, panetones de levain e
                receitas da nossa cozinha.
              </p>

              {subscribed ? (
                <div className="rounded-2xl bg-[#3E5C45]/30 border border-[#3E5C45] p-4 flex items-start gap-3">
                  <span className="w-7 h-7 rounded-full bg-[#3E5C45] text-[#FFFFFF] flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4" strokeWidth={2} />
                  </span>
                  <div className="text-xs text-[#FAF6F0]">
                    <p className="font-semibold">Bem-vindo à Carta da Fornada!</p>
                    <p className="mt-1 text-[#FAF6F0]/80">
                      Seu e-mail já está cadastrado. Avisaremos na próxima edição
                      especial.
                    </p>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleNewsletterSubmit}
                  noValidate
                  className="space-y-2"
                >
                  <label
                    htmlFor="footer-newsletter"
                    className="block text-xs font-medium text-[#FAF6F0]/85"
                  >
                    Seu melhor e-mail
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      id="footer-newsletter"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (emailError) setEmailError('');
                      }}
                      placeholder="voce@exemplo.com.br"
                      className="flex-1 h-11 px-4 rounded-full bg-white/10 border border-white/20 text-sm text-[#FAF6F0] placeholder:text-[#FAF6F0]/50 focus:outline-none focus:border-[#D9822B] focus:ring-2 focus:ring-[#D9822B]/30"
                    />
                    <button
                      type="submit"
                      className="h-11 px-5 rounded-full bg-[#C26D32] hover:bg-[#A45622] text-[#FFFFFF] text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer"
                    >
                      Inscrever
                    </button>
                  </div>
                  {emailError && (
                    <p className="text-xs text-[#F5B076]" role="alert">
                      {emailError}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>

          {/* Bottom Bar: Payment Methods & Copyright */}
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-5 text-xs text-[#FAF6F0]/65">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="text-[#FAF6F0]/50 mr-1">Aceitamos:</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/8 border border-white/12 px-3 py-1 text-[#FAF6F0]/85">
                <QrCode className="w-3.5 h-3.5 text-[#D9822B]" strokeWidth={1.5} />
                Pix
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/8 border border-white/12 px-3 py-1 text-[#FAF6F0]/85">
                <CreditCard className="w-3.5 h-3.5 text-[#D9822B]" strokeWidth={1.5} />
                Crédito
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/8 border border-white/12 px-3 py-1 text-[#FAF6F0]/85">
                <CreditCard className="w-3.5 h-3.5 text-[#D9822B]" strokeWidth={1.5} />
                Débito
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/8 border border-white/12 px-3 py-1 text-[#FAF6F0]/85">
                <Utensils className="w-3.5 h-3.5 text-[#D9822B]" strokeWidth={1.5} />
                Vale-Refeição
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-end gap-4">
              <button
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/6 hover:bg-white/14 border border-white/12 px-3 py-1.5 text-xs font-medium text-[#FAF6F0]/80 hover:text-[#FAF6F0] transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#D9822B]" strokeWidth={1.5} />
                <span>Painel Admin</span>
              </button>
              <p className="text-center md:text-right">
                © 2026 {loc.brandName} {loc.subtitle}. Todos os direitos reservados.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
