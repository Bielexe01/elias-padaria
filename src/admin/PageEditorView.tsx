import {
  Check,
  ImagePlus,
  LayoutTemplate,
  MapPin,
  MessageSquareQuote,
  Plus,
  Repeat,
  Sparkles,
  Trash2,
  Type,
} from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useSiteContent } from '../context/SiteContentContext';
import type { SectionVisibility } from '../types/admin';

type EditorSubTab =
  | 'hero'
  | 'sections'
  | 'story'
  | 'club'
  | 'reviews-faq'
  | 'location';

const SUB_TABS: { id: EditorSubTab; label: string; icon: typeof Type }[] = [
  { id: 'hero', label: 'Hero & Topo', icon: Sparkles },
  { id: 'sections', label: 'Seções da Página', icon: LayoutTemplate },
  { id: 'story', label: 'Nossa História', icon: Type },
  { id: 'club', label: 'Clube do Pão', icon: Repeat },
  { id: 'reviews-faq', label: 'Avaliações & FAQ', icon: MessageSquareQuote },
  { id: 'location', label: 'Localização & Marca', icon: MapPin },
];

const SECTION_LABELS: {
  key: keyof SectionVisibility;
  title: string;
  desc: string;
}[] = [
  { key: 'announcement', title: 'Barra de Aviso Topo', desc: 'Faixa superior com cupom promocional.' },
  { key: 'marquee', title: 'Faixa Marquee Artesanal', desc: 'Letreiro horizontal logo abaixo do Hero.' },
  { key: 'bento', title: 'Bento "O Jeito ELIAS"', desc: 'Grid assimétrico de 4 diferenciais da casa.' },
  { key: 'bakeSchedule', title: 'Fornadas ao Vivo', desc: 'Linha do tempo interativa dos horários do forno.' },
  { key: 'menu', title: 'Cardápio Interativo', desc: 'Vitrine principal de produtos com busca e filtros.' },
  { key: 'story', title: 'Nossa História', desc: 'Narrativa editorial, colagem de fotos e métricas.' },
  { key: 'breadClub', title: 'Clube do Pão', desc: 'Assinatura semanal com planos e dia de entrega.' },
  { key: 'catering', title: 'Encomendas & Eventos', desc: 'Seção escura de cestas, bolos e coffee break.' },
  { key: 'socialProof', title: 'Avaliações & Instagram', desc: 'Depoimentos de clientes e grade @padariaelias.' },
  { key: 'faq', title: 'Perguntas Frequentes', desc: 'Acordeão com dúvidas práticas de clientes.' },
  { key: 'location', title: 'Localização & Mapa', desc: 'Endereço, horários, comodidades e mapa estilizado.' },
];

export function PageEditorView() {
  const {
    content,
    updateAnnouncement,
    updateHero,
    updateMarqueeItems,
    updateVisibility,
    updateStory,
    saveClubPlans,
    saveReviews,
    saveFaqItems,
    updateLocation,
  } = useSiteContent();
  const { pushToast } = useCart();

  const [tab, setTab] = useState<EditorSubTab>('hero');
  const [marqueeDraft, setMarqueeDraft] = useState(
    content.marqueeItems.join('\n')
  );

  const notifySaved = (sectionName: string) => {
    pushToast({
      title: `${sectionName} atualizado!`,
      description: 'As mudanças já estão publicadas na landing page.',
      variant: 'success',
    });
  };

  const handleHeroImageFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 1100;
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        updateHero({ heroImage: canvas.toDataURL('image/jpeg', 0.84) });
        notifySaved('Foto do Hero');
      };
      if (typeof reader.result === 'string') img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-6">
      {/* Sub-tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {SUB_TABS.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`shrink-0 min-h-[42px] px-4 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                active
                  ? 'bg-[#1B1410] text-[#FAF6F0]'
                  : 'bg-[#FFFFFF] border border-[#E8DFD3] text-[#66584F] hover:text-[#1B1410]'
              }`}
            >
              <Icon className="w-4 h-4" strokeWidth={1.6} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: HERO & ANNOUNCEMENT BAR */}
      {tab === 'hero' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div className="xl:col-span-7 space-y-6">
            {/* Announcement Bar Editor */}
            <section className="rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-xl font-semibold text-[#1B1410]">
                    Barra de Aviso do Topo
                  </h2>
                  <p className="text-xs text-[#66584F]">
                    O código do cupom ({content.commerce.couponCode}) é editável em
                    Cupons, Tema &amp; Backup.
                  </p>
                </div>
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#1B1410] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={content.announcement.enabled}
                    onChange={(e) => {
                      updateAnnouncement({ enabled: e.target.checked });
                      notifySaved('Barra de Aviso');
                    }}
                    className="w-4 h-4 accent-[#C26D32]"
                  />
                  <span>Exibir faixa</span>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="ann-prefix" className="text-xs font-semibold text-[#1B1410]">
                    Texto inicial
                  </label>
                  <input
                    id="ann-prefix"
                    type="text"
                    value={content.announcement.prefixText}
                    onChange={(e) =>
                      updateAnnouncement({ prefixText: e.target.value })
                    }
                    className="h-10 px-3.5 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm text-[#1B1410]"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="ann-suffix" className="text-xs font-semibold text-[#1B1410]">
                    Texto após o cupom
                  </label>
                  <input
                    id="ann-suffix"
                    type="text"
                    value={content.announcement.suffixText}
                    onChange={(e) =>
                      updateAnnouncement({ suffixText: e.target.value })
                    }
                    className="h-10 px-3.5 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm text-[#1B1410]"
                  />
                </div>
              </div>
            </section>

            {/* Hero Copy Editor */}
            <section className="rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold text-[#1B1410]">
                  Seção Hero (Primeira Dobra)
                </h2>
                <button
                  type="button"
                  onClick={() => notifySaved('Hero da Landing Page')}
                  className="min-h-[36px] px-4 rounded-full bg-accent-primary hover:bg-accent-hover text-[#FFFFFF] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" strokeWidth={2} />
                  <span>Confirmar Alterações</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="flex flex-col gap-1">
                  <label htmlFor="hero-before" className="text-xs font-semibold text-[#1B1410]">
                    Início do título
                  </label>
                  <input
                    id="hero-before"
                    type="text"
                    value={content.hero.headlineBefore}
                    onChange={(e) => updateHero({ headlineBefore: e.target.value })}
                    className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm text-[#1B1410]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="hero-italic" className="text-xs font-semibold text-[#1B1410]">
                    Palavra em destaque itálico
                  </label>
                  <input
                    id="hero-italic"
                    type="text"
                    value={content.hero.headlineItalic}
                    onChange={(e) => updateHero({ headlineItalic: e.target.value })}
                    className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm italic text-accent-primary font-semibold"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="hero-after" className="text-xs font-semibold text-[#1B1410]">
                    Final do título
                  </label>
                  <input
                    id="hero-after"
                    type="text"
                    value={content.hero.headlineAfter}
                    onChange={(e) => updateHero({ headlineAfter: e.target.value })}
                    className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm text-[#1B1410]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="hero-sub" className="text-xs font-semibold text-[#1B1410]">
                  Subtítulo sensorial
                </label>
                <textarea
                  id="hero-sub"
                  rows={2}
                  value={content.hero.subtitle}
                  onChange={(e) => updateHero({ subtitle: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm text-[#1B1410] resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label htmlFor="hero-cta1" className="text-xs font-semibold text-[#1B1410]">
                    Botão primário (CTA)
                  </label>
                  <input
                    id="hero-cta1"
                    type="text"
                    value={content.hero.primaryCtaLabel}
                    onChange={(e) => updateHero({ primaryCtaLabel: e.target.value })}
                    className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm text-[#1B1410]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="hero-cta2" className="text-xs font-semibold text-[#1B1410]">
                    Botão secundário
                  </label>
                  <input
                    id="hero-cta2"
                    type="text"
                    value={content.hero.secondaryCtaLabel}
                    onChange={(e) =>
                      updateHero({ secondaryCtaLabel: e.target.value })
                    }
                    className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm text-[#1B1410]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="flex flex-col gap-1">
                  <label htmlFor="hero-rating" className="text-xs font-semibold text-[#1B1410]">
                    Nota média
                  </label>
                  <input
                    id="hero-rating"
                    type="text"
                    value={content.hero.ratingValue}
                    onChange={(e) => updateHero({ ratingValue: e.target.value })}
                    className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm text-[#1B1410]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="hero-reviews" className="text-xs font-semibold text-[#1B1410]">
                    Texto avaliações
                  </label>
                  <input
                    id="hero-reviews"
                    type="text"
                    value={content.hero.reviewCountLabel}
                    onChange={(e) =>
                      updateHero({ reviewCountLabel: e.target.value })
                    }
                    className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm text-[#1B1410]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="hero-caption" className="text-xs font-semibold text-[#1B1410]">
                    Legenda local
                  </label>
                  <input
                    id="hero-caption"
                    type="text"
                    value={content.hero.socialCaption}
                    onChange={(e) => updateHero({ socialCaption: e.target.value })}
                    className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm text-[#1B1410]"
                  />
                </div>
              </div>

              {/* Hero Image URL + Upload */}
              <div className="pt-3 border-t border-[#F3ECE2] space-y-2.5">
                <label htmlFor="hero-img-url" className="block text-xs font-semibold text-[#1B1410]">
                  Foto principal do Hero (URL ou upload)
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    id="hero-img-url"
                    type="text"
                    value={content.hero.heroImage}
                    onChange={(e) => updateHero({ heroImage: e.target.value })}
                    className="flex-1 h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-xs text-[#1B1410]"
                  />
                  <label className="min-h-[40px] px-4 rounded-full bg-[#F3ECE2] hover:bg-[#E8DFD3] text-xs font-semibold text-[#1B1410] inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0">
                    <ImagePlus className="w-4 h-4 text-accent-primary" strokeWidth={1.6} />
                    <span>Trocar Foto</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleHeroImageFile(f);
                      }}
                    />
                  </label>
                </div>
              </div>
            </section>

            {/* Marquee Items */}
            <section className="rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-6 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-semibold text-[#1B1410]">
                    Faixa Marquee Artesanal
                  </h2>
                  <p className="text-xs text-[#66584F]">
                    Uma frase curta por linha.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    updateMarqueeItems(marqueeDraft.split('\n'));
                    notifySaved('Faixa Marquee');
                  }}
                  className="min-h-[36px] px-4 rounded-full bg-[#1B1410] hover:bg-accent-primary text-[#FAF6F0] text-xs font-semibold cursor-pointer"
                >
                  Atualizar Faixa
                </button>
              </div>
              <textarea
                rows={4}
                value={marqueeDraft}
                onChange={(e) => setMarqueeDraft(e.target.value)}
                aria-label="Itens da faixa marquee"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-xs font-mono text-[#1B1410]"
              />
            </section>
          </div>

          {/* Live Hero Preview Panel */}
          <aside className="xl:col-span-5 xl:sticky xl:top-24 rounded-2xl bg-[#FAF6F0] border border-[#E8DFD3] p-5 shadow-sm space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3E5C45]">
              Prévia ao Vivo do Hero
            </p>
            <div className="rounded-2xl bg-[#FAF6F0] border border-[#E8DFD3] p-5 space-y-4">
              <h3 className="font-display text-3xl font-semibold text-[#1B1410] leading-[1.15]">
                {content.hero.headlineBefore}{' '}
                <em className="italic font-medium text-accent-primary">
                  {content.hero.headlineItalic}
                </em>
                {content.hero.headlineAfter}
              </h3>
              <p className="text-xs text-[#66584F] leading-relaxed">
                {content.hero.subtitle}
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-2 rounded-full bg-accent-primary text-[#FFFFFF] text-xs font-semibold">
                  {content.hero.primaryCtaLabel}
                </span>
                <span className="px-4 py-2 rounded-full bg-[#FFFFFF] border border-[#E8DFD3] text-[#1B1410] text-xs font-semibold">
                  {content.hero.secondaryCtaLabel}
                </span>
              </div>
              <div className="overflow-hidden rounded-xl aspect-[16/10] bg-[#E8DFD3]">
                <img
                  src={content.hero.heroImage}
                  alt="Prévia do Hero"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* TAB 2: SECTION VISIBILITY */}
      {tab === 'sections' && (
        <section className="rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-6 space-y-5">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#1B1410]">
              Visibilidade das Seções da Página
            </h2>
            <p className="text-sm text-[#66584F] mt-1">
              Ligue ou oculte qualquer bloco da landing page instantaneamente
              sem perder o conteúdo salvo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {SECTION_LABELS.map((sec) => {
              const isOn = content.visibility[sec.key];
              return (
                <div
                  key={sec.key}
                  className="rounded-2xl bg-[#FAF6F0] border border-[#E8DFD3] p-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#1B1410]">
                      {sec.title}
                    </p>
                    <p className="text-xs text-[#66584F] mt-0.5">{sec.desc}</p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={isOn}
                    aria-label={`Alternar visibilidade de ${sec.title}`}
                    onClick={() => {
                      updateVisibility({ [sec.key]: !isOn });
                      notifySaved(sec.title);
                    }}
                    className={`relative w-12 h-7 rounded-full transition-colors shrink-0 cursor-pointer ${
                      isOn ? 'bg-[#3E5C45]' : 'bg-[#D5C8B8]'
                    }`}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full bg-[#FFFFFF] shadow-sm transition-transform ${
                        isOn ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* TAB 3: STORY EDITOR */}
      {tab === 'story' && (
        <section className="rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-6 space-y-5 max-w-4xl">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-semibold text-[#1B1410]">
              Editor da Seção &ldquo;Nossa História&rdquo;
            </h2>
            <button
              type="button"
              onClick={() => notifySaved('Nossa História')}
              className="min-h-[38px] px-4 rounded-full bg-accent-primary text-[#FFFFFF] text-xs font-semibold cursor-pointer"
            >
              Salvar Alterações
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-[#1B1410]">
                Início do título
              </label>
              <input
                type="text"
                value={content.story.headlineBefore}
                onChange={(e) => updateStory({ headlineBefore: e.target.value })}
                className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-[#1B1410]">
                Palavra em destaque
              </label>
              <input
                type="text"
                value={content.story.headlineItalic}
                onChange={(e) => updateStory({ headlineItalic: e.target.value })}
                className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm italic text-accent-primary font-semibold"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-[#1B1410]">
                Final do título
              </label>
              <input
                type="text"
                value={content.story.headlineAfter}
                onChange={(e) => updateStory({ headlineAfter: e.target.value })}
                className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm"
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-[#1B1410]">
                1º Parágrafo
              </label>
              <textarea
                rows={3}
                value={content.story.paragraph1}
                onChange={(e) => updateStory({ paragraph1: e.target.value })}
                className="px-3.5 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-[#1B1410]">
                2º Parágrafo
              </label>
              <textarea
                rows={3}
                value={content.story.paragraph2}
                onChange={(e) => updateStory({ paragraph2: e.target.value })}
                className="px-3.5 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-[#F3ECE2]">
            <div className="sm:col-span-2 flex flex-col gap-1">
              <label className="text-xs font-semibold text-[#1B1410]">
                Citação em destaque
              </label>
              <textarea
                rows={2}
                value={content.story.quote}
                onChange={(e) => updateStory({ quote: e.target.value })}
                className="px-3.5 py-2 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-[#1B1410]">
                Autoria da citação
              </label>
              <input
                type="text"
                value={content.story.quoteAuthor}
                onChange={(e) => updateStory({ quoteAuthor: e.target.value })}
                className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-[#F3ECE2]">
            <p className="text-xs font-semibold text-[#1B1410] mb-3">
              3 Métricas em Destaque
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {content.story.metrics.map((m, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] p-3 space-y-2"
                >
                  <input
                    type="text"
                    value={m.value}
                    aria-label={`Valor da métrica ${idx + 1}`}
                    onChange={(e) => {
                      const next = content.story.metrics.map((item, i) =>
                        i === idx ? { ...item, value: e.target.value } : item
                      );
                      updateStory({ metrics: next });
                    }}
                    className="w-full h-9 px-2.5 rounded-lg bg-[#FFFFFF] border border-[#E8DFD3] font-display text-lg font-semibold"
                  />
                  <input
                    type="text"
                    value={m.label}
                    aria-label={`Descrição da métrica ${idx + 1}`}
                    onChange={(e) => {
                      const next = content.story.metrics.map((item, i) =>
                        i === idx ? { ...item, label: e.target.value } : item
                      );
                      updateStory({ metrics: next });
                    }}
                    className="w-full h-9 px-2.5 rounded-lg bg-[#FFFFFF] border border-[#E8DFD3] text-xs"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TAB 4: BREAD CLUB */}
      {tab === 'club' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {content.clubPlans.map((plan, idx) => (
            <section
              key={plan.id}
              className="rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-6 space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-xl font-semibold text-[#1B1410]">
                  Plano {idx + 1}
                </h2>
                <button
                  type="button"
                  onClick={() => notifySaved('Clube do Pão')}
                  className="px-3.5 py-1.5 rounded-full bg-accent-primary text-[#FFFFFF] text-xs font-semibold cursor-pointer"
                >
                  Salvar
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2 flex flex-col gap-1">
                  <label className="text-xs font-semibold text-[#1B1410]">
                    Nome do plano
                  </label>
                  <input
                    type="text"
                    value={plan.name}
                    onChange={(e) => {
                      const next = content.clubPlans.map((p, i) =>
                        i === idx ? { ...p, name: e.target.value } : p
                      );
                      saveClubPlans(next);
                    }}
                    className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-[#1B1410]">
                    R$ / semana
                  </label>
                  <input
                    type="number"
                    step="1"
                    value={plan.priceWeekly}
                    onChange={(e) => {
                      const next = content.clubPlans.map((p, i) =>
                        i === idx
                          ? { ...p, priceWeekly: Number(e.target.value) }
                          : p
                      );
                      saveClubPlans(next);
                    }}
                    className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm tabular-nums"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-[#1B1410]">
                  Subtítulo
                </label>
                <input
                  type="text"
                  value={plan.subtitle}
                  onChange={(e) => {
                    const next = content.clubPlans.map((p, i) =>
                      i === idx ? { ...p, subtitle: e.target.value } : p
                    );
                    saveClubPlans(next);
                  }}
                  className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-[#1B1410]">
                  Itens inclusos (1 por linha)
                </label>
                <textarea
                  rows={5}
                  value={plan.items.join('\n')}
                  onChange={(e) => {
                    const next = content.clubPlans.map((p, i) =>
                      i === idx
                        ? { ...p, items: e.target.value.split('\n') }
                        : p
                    );
                    saveClubPlans(next);
                  }}
                  className="px-3 py-2 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-xs"
                />
              </div>
            </section>
          ))}
        </div>
      )}

      {/* TAB 5: REVIEWS & FAQ */}
      {tab === 'reviews-faq' && (
        <div className="space-y-8">
          {/* Reviews */}
          <section className="rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-semibold text-[#1B1410]">
                Avaliações de Clientes ({content.reviews.length})
              </h2>
              <button
                type="button"
                onClick={() => {
                  saveReviews([
                    ...content.reviews,
                    {
                      id: `rev-${Date.now()}`,
                      name: 'Novo Cliente',
                      neighborhood: 'Pinheiros',
                      rating: 5,
                      favoriteProduct: 'Sourdough Clássico ELIAS',
                      quote: 'Pão quentinho, crosta perfeita e atendimento acolhedor.',
                      initials: 'NC',
                    },
                  ]);
                  notifySaved('Depoimento adicionado');
                }}
                className="min-h-[38px] px-4 rounded-full bg-accent-primary text-[#FFFFFF] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" strokeWidth={2} />
                <span>Novo Depoimento</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {content.reviews.map((rev, idx) => (
                <div
                  key={rev.id}
                  className="rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={rev.name}
                      aria-label="Nome do cliente"
                      onChange={(e) => {
                        const name = e.target.value;
                        const initials = name
                          .split(' ')
                          .map((w) => w[0] ?? '')
                          .join('')
                          .slice(0, 2)
                          .toUpperCase();
                        saveReviews(
                          content.reviews.map((r, i) =>
                            i === idx ? { ...r, name, initials: initials || 'EL' } : r
                          )
                        );
                      }}
                      className="flex-1 h-9 px-3 rounded-lg bg-[#FFFFFF] border border-[#E8DFD3] text-sm font-semibold"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        saveReviews(content.reviews.filter((r) => r.id !== rev.id));
                        notifySaved('Avaliações');
                      }}
                      aria-label="Remover depoimento"
                      className="w-8 h-8 rounded-full hover:bg-red-50 text-[#66584F] hover:text-red-700 flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" strokeWidth={1.6} />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={rev.neighborhood}
                      aria-label="Bairro"
                      onChange={(e) =>
                        saveReviews(
                          content.reviews.map((r, i) =>
                            i === idx ? { ...r, neighborhood: e.target.value } : r
                          )
                        )
                      }
                      className="h-9 px-3 rounded-lg bg-[#FFFFFF] border border-[#E8DFD3] text-xs"
                    />
                    <input
                      type="text"
                      value={rev.favoriteProduct}
                      aria-label="Produto favorito"
                      onChange={(e) =>
                        saveReviews(
                          content.reviews.map((r, i) =>
                            i === idx
                              ? { ...r, favoriteProduct: e.target.value }
                              : r
                          )
                        )
                      }
                      className="h-9 px-3 rounded-lg bg-[#FFFFFF] border border-[#E8DFD3] text-xs"
                    />
                  </div>

                  <textarea
                    rows={2}
                    value={rev.quote}
                    aria-label="Texto do depoimento"
                    onChange={(e) =>
                      saveReviews(
                        content.reviews.map((r, i) =>
                          i === idx ? { ...r, quote: e.target.value } : r
                        )
                      )
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#E8DFD3] text-xs resize-none"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* FAQ Editor */}
          <section className="rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-semibold text-[#1B1410]">
                Perguntas Frequentes ({content.faqItems.length})
              </h2>
              <button
                type="button"
                onClick={() => {
                  saveFaqItems([
                    ...content.faqItems,
                    {
                      id: `faq-${Date.now()}`,
                      question: 'Nova dúvida frequente?',
                      answer: 'Escreva aqui a resposta clara para os clientes.',
                    },
                  ]);
                  notifySaved('Pergunta adicionada');
                }}
                className="min-h-[38px] px-4 rounded-full bg-[#1B1410] text-[#FAF6F0] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" strokeWidth={2} />
                <span>Nova Pergunta</span>
              </button>
            </div>

            <div className="space-y-3">
              {content.faqItems.map((faq, idx) => (
                <div
                  key={faq.id}
                  className="rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] p-4 space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={faq.question}
                      aria-label={`Pergunta ${idx + 1}`}
                      onChange={(e) =>
                        saveFaqItems(
                          content.faqItems.map((f, i) =>
                            i === idx ? { ...f, question: e.target.value } : f
                          )
                        )
                      }
                      className="flex-1 h-9 px-3 rounded-lg bg-[#FFFFFF] border border-[#E8DFD3] text-sm font-semibold"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        saveFaqItems(content.faqItems.filter((f) => f.id !== faq.id));
                        notifySaved('FAQ');
                      }}
                      aria-label="Remover pergunta"
                      className="w-8 h-8 rounded-full hover:bg-red-50 text-[#66584F] hover:text-red-700 flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" strokeWidth={1.6} />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={faq.answer}
                    aria-label={`Resposta ${idx + 1}`}
                    onChange={(e) =>
                      saveFaqItems(
                        content.faqItems.map((f, i) =>
                          i === idx ? { ...f, answer: e.target.value } : f
                        )
                      )
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#E8DFD3] text-xs resize-none"
                  />
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 6: LOCATION & BRAND */}
      {tab === 'location' && (
        <section className="rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-6 space-y-5 max-w-4xl">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-semibold text-[#1B1410]">
              Identidade, Endereço e Horários
            </h2>
            <button
              type="button"
              onClick={() => notifySaved('Localização e Marca')}
              className="min-h-[38px] px-4 rounded-full bg-accent-primary text-[#FFFFFF] text-xs font-semibold cursor-pointer"
            >
              Confirmar Alterações
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-[#1B1410]">
                Nome da Marca
              </label>
              <input
                type="text"
                value={content.location.brandName}
                onChange={(e) => updateLocation({ brandName: e.target.value })}
                className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm font-semibold"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-[#1B1410]">
                Subtítulo da Marca
              </label>
              <input
                type="text"
                value={content.location.subtitle}
                onChange={(e) => updateLocation({ subtitle: e.target.value })}
                className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-[#1B1410]">
                Endereço (Linha 1)
              </label>
              <input
                type="text"
                value={content.location.addressLine1}
                onChange={(e) => updateLocation({ addressLine1: e.target.value })}
                className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-[#1B1410]">
                Bairro / Cidade / CEP
              </label>
              <input
                type="text"
                value={content.location.addressLine2}
                onChange={(e) => updateLocation({ addressLine2: e.target.value })}
                className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-[#1B1410]">
                Telefone exibido
              </label>
              <input
                type="text"
                value={content.location.phoneDisplay}
                onChange={(e) => updateLocation({ phoneDisplay: e.target.value })}
                className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-[#1B1410]">
                E-mail de contato
              </label>
              <input
                type="email"
                value={content.location.email}
                onChange={(e) => updateLocation({ email: e.target.value })}
                className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-[#1B1410]">
                Perfil do Instagram
              </label>
              <input
                type="text"
                value={content.location.instagramHandle}
                onChange={(e) =>
                  updateLocation({ instagramHandle: e.target.value })
                }
                className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-[#1B1410]">
                Link do Google Maps
              </label>
              <input
                type="url"
                value={content.location.googleMapsUrl}
                onChange={(e) =>
                  updateLocation({ googleMapsUrl: e.target.value })
                }
                className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-xs"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#F3ECE2] space-y-3">
            <p className="text-xs font-semibold text-[#1B1410]">
              Horários de Funcionamento
            </p>
            {content.location.hours.map((row, idx) => (
              <div key={idx} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={row.days}
                  aria-label={`Dias linha ${idx + 1}`}
                  onChange={(e) => {
                    const next = content.location.hours.map((h, i) =>
                      i === idx ? { ...h, days: e.target.value } : h
                    );
                    updateLocation({ hours: next });
                  }}
                  className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm"
                />
                <input
                  type="text"
                  value={row.time}
                  aria-label={`Horário linha ${idx + 1}`}
                  onChange={(e) => {
                    const next = content.location.hours.map((h, i) =>
                      i === idx ? { ...h, time: e.target.value } : h
                    );
                    updateLocation({ hours: next });
                  }}
                  className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm tabular-nums"
                />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
