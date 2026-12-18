import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Copy,
  Eye,
  EyeOff,
  ImagePlus,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useCart } from '../context/CartContext';
import { useSiteContent } from '../context/SiteContentContext';
import { MENU_CATEGORIES, QUICK_FILTER_TAGS } from '../data/bakeryData';
import type { ManagedProduct } from '../types/admin';
import type { AllergenType, ProductCategory, QuickFilterTag } from '../types/bakery';
import { formatBRL } from '../utils/format';

interface ProductsManagerProps {
  openNewSignal: number;
}

const ALLERGENS_LIST: AllergenType[] = [
  'Contém Glúten',
  'Lactose',
  'Ovos',
  'Nozes & Sementes',
  'Opção Sem Lactose',
];

const PRODUCT_CATEGORIES = MENU_CATEGORIES.filter(
  (c): c is Exclude<ProductCategory, 'Todos'> => c !== 'Todos'
);

function createEmptyProduct(): ManagedProduct {
  return {
    id: `prod-${Date.now()}`,
    name: '',
    category: 'Pães Artesanais',
    shortDescription: '',
    fullDescription: '',
    weight: '400g',
    price: 22.0,
    image: '/images/sourdough-classico.jpg',
    tags: [],
    ingredients: ['Farinha orgânica', 'Levain natural', 'Sal marinho'],
    allergens: ['Contém Glúten'],
    pairingProductId: 'cappuccino-especial',
    pairingText: 'Combina perfeitamente com Cappuccino Cremoso Especial',
    prepOptions: ['Inteiro', 'Fatiado na hora'],
    featuredRank: 15,
    lowStockNotice: '',
    active: true,
  };
}

export function ProductsManager({ openNewSignal }: ProductsManagerProps) {
  const { content, saveProduct, deleteProduct, toggleProductActive } =
    useSiteContent();
  const { pushToast } = useCart();

  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState<ProductCategory>('Todos');
  const [editing, setEditing] = useState<ManagedProduct | null>(null);
  const [isNew, setIsNew] = useState(false);

  // Text helpers for comma-separated fields inside editor modal
  const [ingredientsInput, setIngredientsInput] = useState('');
  const [prepInput, setPrepInput] = useState('');
  const [formError, setFormError] = useState('');

  const openEditor = (product: ManagedProduct, creating: boolean) => {
    setEditing({ ...product, tags: [...product.tags], allergens: [...product.allergens] });
    setIsNew(creating);
    setIngredientsInput(product.ingredients.join(', '));
    setPrepInput(product.prepOptions.join(', '));
    setFormError('');
  };

  useEffect(() => {
    if (openNewSignal > 0) {
      openEditor(createEmptyProduct(), true);
    }
  }, [openNewSignal]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return content.products.filter((p) => {
      if (catFilter !== 'Todos' && p.category !== catFilter) return false;
      if (q) {
        const hay = `${p.name} ${p.category} ${p.shortDescription}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [content.products, search, catFilter]);

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxWidth = 900;
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
        setEditing((prev) => (prev ? { ...prev, image: dataUrl } : prev));
      };
      if (typeof reader.result === 'string') {
        img.src = reader.result;
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (editing.name.trim().length < 2) {
      setFormError('Informe o nome do produto.');
      return;
    }
    if (!Number.isFinite(editing.price) || editing.price <= 0) {
      setFormError('Informe um preço válido maior que zero.');
      return;
    }

    const parsedIngredients = ingredientsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const parsedPrep = prepInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload: ManagedProduct = {
      ...editing,
      name: editing.name.trim(),
      shortDescription:
        editing.shortDescription.trim() || 'Produzido artesanalmente na Padaria ELIAS.',
      fullDescription:
        editing.fullDescription.trim() ||
        editing.shortDescription.trim() ||
        'Produzido artesanalmente na Padaria ELIAS.',
      ingredients: parsedIngredients.length > 0 ? parsedIngredients : ['Receita artesanal'],
      prepOptions: parsedPrep.length > 0 ? parsedPrep : ['Padrão da casa'],
      lowStockNotice: editing.lowStockNotice?.trim() || undefined,
    };

    saveProduct(payload);
    pushToast({
      title: isNew ? 'Produto criado e publicado!' : 'Produto atualizado na loja!',
      description: payload.name,
      variant: 'success',
    });
    setEditing(null);
  };

  const handleDuplicate = (product: ManagedProduct) => {
    const copy: ManagedProduct = {
      ...product,
      id: `${product.id}-copia-${Date.now().toString().slice(-4)}`,
      name: `${product.name} (Cópia)`,
      featuredRank: product.featuredRank + 0.1,
    };
    saveProduct(copy);
    pushToast({
      title: 'Produto duplicado',
      description: copy.name,
      variant: 'info',
    });
  };

  const handleDelete = (product: ManagedProduct) => {
    if (content.products.length <= 1) {
      pushToast({
        title: 'Mantenha ao menos 1 item no cardápio',
        variant: 'info',
      });
      return;
    }
    deleteProduct(product.id);
    pushToast({
      title: 'Produto removido do cardápio',
      description: product.name,
      variant: 'info',
    });
  };

  const toggleEditorTag = (tag: QuickFilterTag) => {
    setEditing((prev) => {
      if (!prev) return prev;
      const exists = prev.tags.includes(tag);
      return {
        ...prev,
        tags: exists ? prev.tags.filter((t) => t !== tag) : [...prev.tags, tag],
      };
    });
  };

  const toggleEditorAllergen = (allergen: AllergenType) => {
    setEditing((prev) => {
      if (!prev) return prev;
      const exists = prev.allergens.includes(allergen);
      return {
        ...prev,
        allergens: exists
          ? prev.allergens.filter((a) => a !== allergen)
          : [...prev.allergens, allergen],
      };
    });
  };

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="flex flex-col lg:flex-row gap-3.5 items-stretch lg:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-3 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-[#66584F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.5}
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar item no cardápio..."
              aria-label="Buscar produtos no painel"
              className="w-full h-11 pl-10 pr-4 rounded-full bg-[#FFFFFF] border border-[#E8DFD3] text-sm text-[#1B1410] focus:outline-none focus:border-accent-primary"
            />
          </div>

          <select
            aria-label="Filtrar categoria"
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value as ProductCategory)}
            className="h-11 px-4 rounded-full bg-[#FFFFFF] border border-[#E8DFD3] text-sm text-[#1B1410] cursor-pointer"
          >
            {MENU_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={() => openEditor(createEmptyProduct(), true)}
          className="min-h-[44px] px-5 rounded-full bg-accent-primary hover:bg-accent-hover text-[#FFFFFF] text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" strokeWidth={2} />
          <span>Adicionar Produto</span>
        </button>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((product) => (
          <article
            key={product.id}
            className={`rounded-2xl bg-[#FFFFFF] border p-4 flex flex-col justify-between gap-4 transition-all ${
              product.active
                ? 'border-[#E8DFD3]'
                : 'border-[#E8DFD3] opacity-70 bg-[#FAF6F0]'
            }`}
          >
            <div className="flex gap-3.5">
              <img
                src={product.image}
                alt={product.name}
                className="w-20 h-20 rounded-xl object-cover shrink-0 bg-[#F3ECE2]"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-[#66584F] truncate">
                    {product.category}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      product.active
                        ? 'bg-[#3E5C45]/12 text-[#3E5C45]'
                        : 'bg-[#E8DFD3] text-[#66584F]'
                    }`}
                  >
                    {product.active ? 'Ativo' : 'Pausado'}
                  </span>
                </div>
                <h3 className="mt-1 font-display text-lg font-semibold text-[#1B1410] leading-snug line-clamp-1">
                  {product.name}
                </h3>
                <p className="mt-0.5 text-xs text-[#66584F] tabular-nums">
                  {product.weight} ·{' '}
                  <strong className="text-[#1B1410] text-sm">
                    {formatBRL(product.price)}
                  </strong>
                </p>
                {product.tags.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1">
                    {product.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-[#F3ECE2] px-2 py-0.5 text-[10px] font-medium text-[#66584F]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="pt-3 border-t border-[#F3ECE2] flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  toggleProductActive(product.id);
                  pushToast({
                    title: product.active
                      ? 'Produto pausado na loja'
                      : 'Produto reativado na loja',
                    description: product.name,
                    variant: 'info',
                  });
                }}
                className="min-h-[36px] px-3 rounded-full bg-[#FAF6F0] hover:bg-[#F3ECE2] border border-[#E8DFD3] text-xs font-medium text-[#1B1410] inline-flex items-center gap-1.5 cursor-pointer"
              >
                {product.active ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5 text-[#66584F]" strokeWidth={1.6} />
                    <span>Pausar</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5 text-[#3E5C45]" strokeWidth={1.6} />
                    <span>Ativar</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => openEditor(product, false)}
                  aria-label={`Editar ${product.name}`}
                  className="min-h-[36px] px-3 rounded-full bg-[#1B1410] hover:bg-accent-primary text-[#FAF6F0] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" strokeWidth={1.6} />
                  <span>Editar</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDuplicate(product)}
                  aria-label={`Duplicar ${product.name}`}
                  title="Duplicar"
                  className="w-9 h-9 rounded-full bg-[#F3ECE2] hover:bg-[#E8DFD3] text-[#1B1410] flex items-center justify-center cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(product)}
                  aria-label={`Excluir ${product.name}`}
                  title="Excluir"
                  className="w-9 h-9 rounded-full bg-[#F3ECE2] hover:bg-red-100 text-[#66584F] hover:text-red-700 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" strokeWidth={1.6} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Product Create/Edit Modal */}
      <AnimatePresence>
        {editing && (
          <div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-editor-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditing(null)}
              className="fixed inset-0 bg-[#1B1410]/55 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
              className="relative z-10 w-full max-w-2xl max-h-[92dvh] rounded-t-[1.75rem] sm:rounded-[1.75rem] bg-[#FAF6F0] border border-[#E8DFD3] shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="px-6 py-4 bg-[#FFFFFF] border-b border-[#E8DFD3] flex items-center justify-between">
                <h2
                  id="product-editor-title"
                  className="font-display text-2xl font-semibold text-[#1B1410]"
                >
                  {isNew ? 'Novo Produto do Cardápio' : 'Editar Produto'}
                </h2>
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  aria-label="Fechar editor"
                  className="w-9 h-9 rounded-full bg-[#F3ECE2] hover:bg-[#E8DFD3] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.6} />
                </button>
              </div>

              <form onSubmit={handleSave} className="overflow-y-auto p-6 space-y-5 flex-1">
                {/* Photo Preview + Upload/URL */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-4">
                  <div className="sm:col-span-4 aspect-[4/3] rounded-xl overflow-hidden bg-[#F3ECE2]">
                    <img
                      src={editing.image}
                      alt="Prévia do produto"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="sm:col-span-8 space-y-3">
                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor="edit-prod-img"
                        className="text-xs font-semibold text-[#1B1410]"
                      >
                        URL da imagem ou envie do computador
                      </label>
                      <input
                        id="edit-prod-img"
                        type="text"
                        value={editing.image}
                        onChange={(e) =>
                          setEditing({ ...editing, image: e.target.value })
                        }
                        className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-xs text-[#1B1410]"
                      />
                    </div>
                    <label className="inline-flex items-center gap-2 min-h-[38px] px-3.5 rounded-full bg-[#F3ECE2] hover:bg-[#E8DFD3] text-xs font-semibold text-[#1B1410] cursor-pointer">
                      <ImagePlus className="w-4 h-4 text-accent-primary" strokeWidth={1.6} />
                      <span>Carregar foto do dispositivo</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) handleImageUpload(f);
                        }}
                      />
                    </label>
                  </div>
                </div>

                {/* Core Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2 flex flex-col gap-1.5">
                    <label htmlFor="edit-prod-name" className="text-xs font-semibold text-[#1B1410]">
                      Nome do produto
                    </label>
                    <input
                      id="edit-prod-name"
                      type="text"
                      value={editing.name}
                      onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                      placeholder="Ex.: Brioche de Laranja & Cardamomo"
                      className="h-11 px-3.5 rounded-xl bg-[#FFFFFF] border border-[#E8DFD3] text-sm text-[#1B1410]"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="edit-prod-cat" className="text-xs font-semibold text-[#1B1410]">
                      Categoria
                    </label>
                    <select
                      id="edit-prod-cat"
                      value={editing.category}
                      onChange={(e) =>
                        setEditing({
                          ...editing,
                          category: e.target.value as Exclude<ProductCategory, 'Todos'>,
                        })
                      }
                      className="h-11 px-3.5 rounded-xl bg-[#FFFFFF] border border-[#E8DFD3] text-sm text-[#1B1410]"
                    >
                      {PRODUCT_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="edit-prod-price" className="text-xs font-semibold text-[#1B1410]">
                        Preço (R$)
                      </label>
                      <input
                        id="edit-prod-price"
                        type="number"
                        step="0.5"
                        min="0.5"
                        value={editing.price}
                        onChange={(e) =>
                          setEditing({ ...editing, price: Number(e.target.value) })
                        }
                        className="h-11 px-3.5 rounded-xl bg-[#FFFFFF] border border-[#E8DFD3] text-sm text-[#1B1410] tabular-nums"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="edit-prod-weight" className="text-xs font-semibold text-[#1B1410]">
                        Peso / Porção
                      </label>
                      <input
                        id="edit-prod-weight"
                        type="text"
                        value={editing.weight}
                        onChange={(e) => setEditing({ ...editing, weight: e.target.value })}
                        placeholder="650g"
                        className="h-11 px-3.5 rounded-xl bg-[#FFFFFF] border border-[#E8DFD3] text-sm text-[#1B1410]"
                      />
                    </div>
                  </div>
                </div>

                {/* Short & Full Descriptions */}
                <div className="space-y-3">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="edit-prod-short" className="text-xs font-semibold text-[#1B1410]">
                      Descrição curta (cartão do cardápio)
                    </label>
                    <textarea
                      id="edit-prod-short"
                      rows={2}
                      value={editing.shortDescription}
                      onChange={(e) =>
                        setEditing({ ...editing, shortDescription: e.target.value })
                      }
                      className="px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#E8DFD3] text-sm text-[#1B1410] resize-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="edit-prod-full" className="text-xs font-semibold text-[#1B1410]">
                      Descrição completa (modal de detalhes)
                    </label>
                    <textarea
                      id="edit-prod-full"
                      rows={3}
                      value={editing.fullDescription}
                      onChange={(e) =>
                        setEditing({ ...editing, fullDescription: e.target.value })
                      }
                      className="px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#E8DFD3] text-sm text-[#1B1410] resize-none"
                    />
                  </div>
                </div>

                {/* Tags & Allergens */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#1B1410] mb-2">
                      Selos e Filtros Rápidos
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {QUICK_FILTER_TAGS.map((tag) => {
                        const checked = editing.tags.includes(tag);
                        return (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => toggleEditorTag(tag)}
                            className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
                              checked
                                ? 'bg-[#3E5C45] border-[#3E5C45] text-[#FFFFFF]'
                                : 'bg-[#FFFFFF] border-[#E8DFD3] text-[#66584F]'
                            }`}
                          >
                            {tag}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#1B1410] mb-2">
                      Alérgenos
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {ALLERGENS_LIST.map((al) => {
                        const checked = editing.allergens.includes(al);
                        return (
                          <button
                            key={al}
                            type="button"
                            onClick={() => toggleEditorAllergen(al)}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
                              checked
                                ? 'bg-[#1B1410] border-[#1B1410] text-[#FAF6F0]'
                                : 'bg-[#FFFFFF] border-[#E8DFD3] text-[#66584F]'
                            }`}
                          >
                            {al}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Ingredients, Prep Options, Alert Notice */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="edit-prod-ing" className="text-xs font-semibold text-[#1B1410]">
                      Ingredientes (separados por vírgula)
                    </label>
                    <input
                      id="edit-prod-ing"
                      type="text"
                      value={ingredientsInput}
                      onChange={(e) => setIngredientsInput(e.target.value)}
                      className="h-10 px-3.5 rounded-xl bg-[#FFFFFF] border border-[#E8DFD3] text-xs text-[#1B1410]"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="edit-prod-prep" className="text-xs font-semibold text-[#1B1410]">
                      Opções de preparo (separadas por vírgula)
                    </label>
                    <input
                      id="edit-prod-prep"
                      type="text"
                      value={prepInput}
                      onChange={(e) => setPrepInput(e.target.value)}
                      className="h-10 px-3.5 rounded-xl bg-[#FFFFFF] border border-[#E8DFD3] text-xs text-[#1B1410]"
                    />
                  </div>
                  <div className="sm:col-span-2 flex flex-col gap-1.5">
                    <label htmlFor="edit-prod-notice" className="text-xs font-semibold text-[#1B1410]">
                      Aviso de destaque opcional (ex.: &ldquo;Saindo do forno&rdquo; ou &ldquo;Últimas unidades&rdquo;)
                    </label>
                    <input
                      id="edit-prod-notice"
                      type="text"
                      value={editing.lowStockNotice ?? ''}
                      onChange={(e) =>
                        setEditing({ ...editing, lowStockNotice: e.target.value })
                      }
                      className="h-10 px-3.5 rounded-xl bg-[#FFFFFF] border border-[#E8DFD3] text-xs text-[#1B1410]"
                    />
                  </div>
                </div>

                {formError && (
                  <p className="text-xs font-semibold text-[#A45622]" role="alert">
                    {formError}
                  </p>
                )}

                <div className="pt-3 border-t border-[#E8DFD3] flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setEditing(null)}
                    className="h-11 px-5 rounded-full bg-[#F3ECE2] text-sm font-semibold text-[#1B1410] cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="h-11 px-6 rounded-full bg-accent-primary hover:bg-accent-hover text-[#FFFFFF] text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Check className="w-4 h-4" strokeWidth={2} />
                    <span>Salvar na Loja</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
