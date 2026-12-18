import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownUp,
  ChevronDown,
  Flame,
  Leaf,
  Minus,
  Plus,
  Search,
  SearchX,
  Sparkles,
  X,
} from 'lucide-react';
import { forwardRef, useMemo, useState } from 'react';
import { useCart } from '../context/CartContext';
import { useSiteContent } from '../context/SiteContentContext';
import {
  MENU_CATEGORIES,
  QUICK_FILTER_TAGS,
} from '../data/bakeryData';
import type {
  Product,
  ProductCategory,
  QuickFilterTag,
  SortOption,
} from '../types/bakery';
import { formatBRL } from '../utils/format';

interface MenuShowcaseProps {
  onSelectProduct: (product: Product) => void;
}

export const MenuShowcase = forwardRef<HTMLInputElement, MenuShowcaseProps>(
  function MenuShowcase({ onSelectProduct }, searchInputRef) {
    const {
      getProductTotalQuantity,
      incrementProductQuick,
      decrementProductQuick,
    } = useCart();
    const { content } = useSiteContent();

    const activeProducts = useMemo(
      () => content.products.filter((p) => p.active),
      [content.products]
    );

    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState<ProductCategory>('Todos');
    const [activeTags, setActiveTags] = useState<QuickFilterTag[]>([]);
    const [sortBy, setSortBy] = useState<SortOption>('featured');
    const [sortOpen, setSortOpen] = useState(false);

    const SORT_OPTIONS: { value: SortOption; label: string }[] = [
      { value: 'featured', label: 'Destaques' },
      { value: 'price-asc', label: 'Menor Preço' },
      { value: 'price-desc', label: 'Maior Preço' },
    ];
    const currentSortLabel =
      SORT_OPTIONS.find((opt) => opt.value === sortBy)?.label ?? 'Destaques';

    const toggleTag = (tag: QuickFilterTag) => {
      setActiveTags((prev) =>
        prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
      );
    };

    const clearAllFilters = () => {
      setSearchQuery('');
      setActiveCategory('Todos');
      setActiveTags([]);
      setSortBy('featured');
    };

    const hasActiveFilters =
      searchQuery.trim() !== '' ||
      activeCategory !== 'Todos' ||
      activeTags.length > 0;

    const filteredProducts = useMemo(() => {
      const q = searchQuery.trim().toLowerCase();

      const list = activeProducts.filter((product) => {
        if (activeCategory !== 'Todos' && product.category !== activeCategory) {
          return false;
        }
        if (activeTags.length > 0) {
          const matchesAll = activeTags.every((tag) => product.tags.includes(tag));
          if (!matchesAll) return false;
        }
        if (q) {
          const haystack = [
            product.name,
            product.category,
            product.shortDescription,
            product.fullDescription,
            ...product.ingredients,
            ...product.tags,
          ]
            .join(' ')
            .toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      });

      return [...list].sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        return a.featuredRank - b.featuredRank;
      });
    }, [activeProducts, searchQuery, activeCategory, activeTags, sortBy]);

    const getTagBadgeStyle = (tag: QuickFilterTag) => {
      switch (tag) {
        case 'Mais Vendido':
          return 'bg-[#1B1410]/90 text-[#FAF6F0]';
        case 'Vegano':
        case 'Sem Lactose':
          return 'bg-[#3E5C45]/95 text-[#FFFFFF]';
        case 'Quentinho':
          return 'bg-[#D9822B] text-[#1B1410] font-semibold';
      }
    };

    return (
      <section
        id="cardapio"
        aria-labelledby="cardapio-heading"
        className="py-20 lg:py-28"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
            className="max-w-2xl"
          >
            <h2
              id="cardapio-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#1B1410] leading-[1.15] tracking-tight"
            >
              Cardápio do Dia
            </h2>
            <p className="mt-3 text-base text-[#66584F] leading-relaxed">
              Tudo assado hoje em pequenas fornadas. Toque em qualquer item para
              ver ingredientes, harmonização e opções de preparo.
            </p>
          </motion.div>

          {/* Top Controls Container */}
          <div className="mt-9 space-y-5">
            {/* Row 1: Search & Sort */}
            <div className="flex flex-col md:flex-row gap-3.5 items-stretch md:items-center justify-between">
              <div className="relative flex-1 max-w-xl">
                <label htmlFor="menu-search" className="sr-only">
                  Buscar itens do cardápio por nome ou ingrediente
                </label>
                <Search
                  className="w-[18px] h-[18px] text-[#66584F] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  id="menu-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar croissant, sourdough, café..."
                  className="w-full h-12 pl-11 pr-11 rounded-full bg-[#FFFFFF] border border-[#E8DFD3] text-sm text-[#1B1410] placeholder:text-[#66584F]/75 shadow-[0_2px_10px_-4px_rgba(27,20,16,0.06)] focus:outline-none focus:border-[#C26D32] focus:ring-2 focus:ring-[#C26D32]/20 transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Limpar busca"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-[#66584F] hover:bg-[#F3ECE2] hover:text-[#1B1410] cursor-pointer"
                  >
                    <X className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3 self-end md:self-auto">
                <span className="text-xs font-medium text-[#66584F] tabular-nums whitespace-nowrap">
                  {filteredProducts.length}{' '}
                  {filteredProducts.length === 1 ? 'item' : 'itens'}
                </span>

                <div className="relative">
                  <button
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={sortOpen}
                    onClick={() => setSortOpen((prev) => !prev)}
                    className="h-11 px-4 rounded-full bg-[#FFFFFF] border border-[#E8DFD3] hover:border-[#C26D32]/50 text-xs sm:text-sm font-medium text-[#1B1410] inline-flex items-center gap-2 focus:outline-none focus:border-[#C26D32] focus:ring-2 focus:ring-[#C26D32]/20 transition-colors cursor-pointer"
                  >
                    <ArrowDownUp
                      className="w-3.5 h-3.5 text-[#66584F]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span>{currentSortLabel}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#66584F] transition-transform duration-200 ${
                        sortOpen ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </button>

                  {sortOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-20"
                        onClick={() => setSortOpen(false)}
                        aria-hidden="true"
                      />
                      <ul
                        role="listbox"
                        aria-label="Ordenar cardápio"
                        className="absolute right-0 mt-2 w-44 rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] shadow-[0_16px_36px_-12px_rgba(27,20,16,0.16)] p-1.5 z-30"
                      >
                        {SORT_OPTIONS.map((opt) => {
                          const selected = sortBy === opt.value;
                          return (
                            <li key={opt.value} role="option" aria-selected={selected}>
                              <button
                                type="button"
                                onClick={() => {
                                  setSortBy(opt.value);
                                  setSortOpen(false);
                                }}
                                className={`w-full px-3 py-2 rounded-xl text-left text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                                  selected
                                    ? 'bg-[#F3ECE2] text-[#1B1410] font-semibold'
                                    : 'text-[#66584F] hover:bg-[#FAF6F0] hover:text-[#1B1410]'
                                }`}
                              >
                                {opt.label}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Row 2: Category Tabs with Framer Motion layoutId */}
            <div
              role="tablist"
              aria-label="Categorias do cardápio"
              className="flex items-center gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0"
            >
              {MENU_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`relative isolate shrink-0 min-h-[44px] px-4 sm:px-5 rounded-full text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#FAF6F0]'
                        : 'text-[#66584F] hover:text-[#1B1410] bg-[#F3ECE2]/70 hover:bg-[#F3ECE2]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="menu-category-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#1B1410] z-0"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>

            {/* Row 3: Quick Filter Chips */}
            <div className="flex flex-wrap items-center gap-2">
              {QUICK_FILTER_TAGS.map((tag) => {
                const selected = activeTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => toggleTag(tag)}
                    className={`min-h-[38px] px-3.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 border transition-all active:scale-[0.98] cursor-pointer ${
                      selected
                        ? 'bg-[#3E5C45] border-[#3E5C45] text-[#FFFFFF]'
                        : 'bg-[#FFFFFF] border-[#E8DFD3] text-[#66584F] hover:border-[#C26D32]/50 hover:text-[#1B1410]'
                    }`}
                  >
                    {tag === 'Mais Vendido' && (
                      <Sparkles className="w-3.5 h-3.5" strokeWidth={1.5} />
                    )}
                    {(tag === 'Vegano' || tag === 'Sem Lactose') && (
                      <Leaf className="w-3.5 h-3.5" strokeWidth={1.5} />
                    )}
                    {tag === 'Quentinho' && (
                      <Flame className="w-3.5 h-3.5" strokeWidth={1.5} />
                    )}
                    <span>{tag === 'Mais Vendido' ? 'Mais Vendidos' : tag}</span>
                  </button>
                );
              })}

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="min-h-[38px] px-3 text-xs font-semibold text-[#C26D32] hover:text-[#A45622] underline underline-offset-4 cursor-pointer"
                >
                  Limpar filtros
                </button>
              )}
            </div>
          </div>

          {/* Product Grid or Empty State */}
          <AnimatePresence mode="popLayout">
            {filteredProducts.length > 0 ? (
              <motion.div
                layout
                className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredProducts.map((product) => {
                  const qtyInCart = getProductTotalQuantity(product.id);
                  const visibleBadges = product.tags.slice(0, 2);

                  return (
                    <motion.article
                      layout
                      key={product.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
                      onClick={() => onSelectProduct(product)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectProduct(product);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`Ver detalhes de ${product.name}, ${formatBRL(product.price)}`}
                      className="group rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] overflow-hidden shadow-[0_8px_24px_-12px_rgba(27,20,16,0.08)] hover:shadow-[0_20px_44px_-16px_rgba(27,20,16,0.16)] hover:border-[#C26D32]/40 transition-all duration-300 flex flex-col cursor-pointer"
                    >
                      {/* 4:3 Photo */}
                      <div className="relative aspect-[4/3] overflow-hidden bg-[#F3ECE2]">
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                        />

                        {/* Corner Badges */}
                        {visibleBadges.length > 0 && (
                          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                            {visibleBadges.map((tag) => (
                              <span
                                key={tag}
                                className={`rounded-full px-2.5 py-1 text-[11px] font-medium backdrop-blur-sm shadow-xs ${getTagBadgeStyle(
                                  tag
                                )}`}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}

                        {product.lowStockNotice && (
                          <span className="absolute bottom-3 left-3 rounded-full bg-[#FAF6F0]/95 border border-[#E8DFD3] px-2.5 py-1 text-[11px] font-semibold text-[#1B1410] inline-flex items-center gap-1.5 shadow-xs">
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-[#D9822B]"
                              aria-hidden="true"
                            />
                            {product.lowStockNotice}
                          </span>
                        )}
                      </div>

                      {/* Card Body */}
                      <div className="p-5 flex-1 flex flex-col justify-between gap-5">
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs text-[#66584F]">
                            <span>{product.category}</span>
                            <span className="tabular-nums font-medium">
                              {product.weight}
                            </span>
                          </div>
                          <h3 className="mt-1.5 font-display text-xl font-semibold text-[#1B1410] group-hover:text-[#C26D32] transition-colors leading-snug">
                            {product.name}
                          </h3>
                          <p className="mt-2 text-sm text-[#66584F] leading-relaxed line-clamp-2">
                            {product.shortDescription}
                          </p>
                        </div>

                        <div
                          className="pt-4 border-t border-[#F3ECE2] flex items-center justify-between gap-3"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="flex flex-col">
                            <span className="text-[11px] text-[#66584F]">
                              Preço unitário
                            </span>
                            <span className="text-lg font-bold text-[#1B1410] tabular-nums">
                              {formatBRL(product.price)}
                            </span>
                          </div>

                          {qtyInCart === 0 ? (
                            <button
                              type="button"
                              onClick={() => incrementProductQuick(product)}
                              aria-label={`Adicionar ${product.name} ao carrinho`}
                              className="min-h-[44px] px-4 rounded-full bg-[#1B1410] hover:bg-accent-primary text-[#FAF6F0] text-sm font-semibold inline-flex items-center gap-1.5 transition-colors active:scale-[0.97] cursor-pointer"
                            >
                              <Plus className="w-4 h-4" strokeWidth={1.8} />
                              <span>Adicionar</span>
                            </button>
                          ) : (
                            <div
                              className="min-h-[44px] px-1.5 rounded-full bg-accent-primary text-[#FFFFFF] inline-flex items-center gap-2 shadow-[0_8px_18px_-6px_rgba(194,109,50,0.5)]"
                              role="group"
                              aria-label={`Quantidade de ${product.name} no carrinho`}
                            >
                              <button
                                type="button"
                                onClick={() => decrementProductQuick(product.id)}
                                aria-label={`Diminuir quantidade de ${product.name}`}
                                className="w-8 h-8 rounded-full hover:bg-black/15 flex items-center justify-center transition-colors cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" strokeWidth={2} />
                              </button>
                              <span className="min-w-[20px] text-center text-sm font-bold tabular-nums">
                                {qtyInCart}
                              </span>
                              <button
                                type="button"
                                onClick={() => incrementProductQuick(product)}
                                aria-label={`Aumentar quantidade de ${product.name}`}
                                className="w-8 h-8 rounded-full hover:bg-black/15 flex items-center justify-center transition-colors cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" strokeWidth={2} />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                key="empty-menu"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-10 rounded-[1.75rem] bg-[#F3ECE2]/75 border border-[#E8DFD3] px-6 py-16 text-center flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] flex items-center justify-center text-[#C26D32] shadow-xs">
                  <SearchX className="w-7 h-7" strokeWidth={1.5} />
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-[#1B1410]">
                  Nenhuma fornada encontrada com esses filtros
                </h3>
                <p className="mt-2 text-sm text-[#66584F] max-w-md">
                  Não encontramos itens que combinem com{' '}
                  {searchQuery ? `"${searchQuery}"` : 'os filtros selecionados'}.
                  Limpe a seleção para explorar todo o cardápio do dia.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="mt-6 min-h-[48px] px-6 rounded-full bg-[#C26D32] hover:bg-[#A45622] text-[#FFFFFF] text-sm font-semibold transition-colors cursor-pointer"
                >
                  Limpar todos os filtros
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    );
  }
);
