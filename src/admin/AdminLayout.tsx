import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ClipboardList,
  Croissant,
  ExternalLink,
  Flame,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareHeart,
  Palette,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { useSiteContent } from '../context/SiteContentContext';
import type { AdminTab } from '../types/admin';
import { BakeScheduleManager } from './BakeScheduleManager';
import { DashboardView } from './DashboardView';
import { LeadsManager } from './LeadsManager';
import { OrdersManager } from './OrdersManager';
import { PageEditorView } from './PageEditorView';
import { ProductsManager } from './ProductsManager';
import { SettingsView } from './SettingsView';

interface AdminLayoutProps {
  onBackToStore: () => void;
  onLogout: () => void;
}

interface NavGroup {
  title: string;
  items: {
    id: AdminTab;
    label: string;
    icon: typeof LayoutDashboard;
    badgeKey?: 'orders' | 'leads';
  }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    title: 'Operação',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'orders', label: 'Pedidos', icon: ClipboardList, badgeKey: 'orders' },
      {
        id: 'leads',
        label: 'Orçamentos & Leads',
        icon: MessageSquareHeart,
        badgeKey: 'leads',
      },
    ],
  },
  {
    title: 'Catálogo & Forno',
    items: [
      { id: 'products', label: 'Cardápio', icon: Croissant },
      { id: 'bakes', label: 'Fornadas ao Vivo', icon: Flame },
    ],
  },
  {
    title: 'Editor do Site',
    items: [
      { id: 'page-editor', label: 'Editar Página', icon: SlidersHorizontal },
      { id: 'settings', label: 'Cupons, Tema & Backup', icon: Palette },
    ],
  },
];

const TAB_TITLES: Record<AdminTab, { title: string; subtitle: string }> = {
  dashboard: {
    title: 'Visão Geral da Operação',
    subtitle: 'Indicadores do dia, pedidos em andamento e ritmo do forno.',
  },
  orders: {
    title: 'Gestão de Pedidos',
    subtitle: 'Acompanhe pedidos recebidos do site e atualize o status em tempo real.',
  },
  products: {
    title: 'Gestão do Cardápio',
    subtitle: 'Crie, edite preços, fotos, etiquetas ou pause itens instantaneamente.',
  },
  bakes: {
    title: 'Cronograma de Fornadas',
    subtitle: 'Ajuste horários do forno e sinalize fornadas saindo agora ou esgotadas.',
  },
  'page-editor': {
    title: 'Editor da Landing Page',
    subtitle: 'Altere Hero, textos, seções visíveis, história, clube, avaliações, FAQ e endereço.',
  },
  leads: {
    title: 'Orçamentos & Newsletter',
    subtitle: 'Gerencie solicitações de eventos/cestas e exporte sua lista de e-mails.',
  },
  settings: {
    title: 'Cupons, Entrega & Aparência',
    subtitle: 'Configure regras comerciais, paleta de destaque e backup JSON completo.',
  },
};

export function AdminLayout({ onBackToStore, onLogout }: AdminLayoutProps) {
  const { content, orders, quotes, lastSavedAt } = useSiteContent();
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [openNewProductSignal, setOpenNewProductSignal] = useState(0);

  const pendingOrdersCount = orders.filter(
    (o) => o.status === 'novo' || o.status === 'preparando'
  ).length;
  const newQuotesCount = quotes.filter((q) => q.status === 'novo').length;

  const currentMeta = TAB_TITLES[activeTab];

  const handleQuickNewProduct = () => {
    setActiveTab('products');
    setOpenNewProductSignal((c) => c + 1);
  };

  const renderSidebarNav = (onNavigate?: () => void) => (
    <div className="flex flex-col h-full justify-between">
      <div>
        {/* Brand Header */}
        <div className="px-6 py-6 border-b border-white/10">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-display text-2xl font-semibold tracking-[0.16em] text-[#FAF6F0] leading-none">
                {content.location.brandName}
              </p>
              <p className="mt-1.5 text-[10px] uppercase tracking-[0.22em] text-[#D9822B]">
                Painel de Gestão
              </p>
            </div>
            {onNavigate && (
              <button
                type="button"
                onClick={onNavigate}
                aria-label="Fechar menu lateral"
                className="lg:hidden w-9 h-9 rounded-full bg-white/10 text-[#FAF6F0] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.6} />
              </button>
            )}
          </div>
        </div>

        {/* Navigation Groups */}
        <nav aria-label="Menu administrativo" className="px-3.5 py-5 space-y-6">
          {NAV_GROUPS.map((group) => (
            <div key={group.title}>
              <p className="px-3 mb-2 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#FAF6F0]/45">
                {group.title}
              </p>
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  const badgeCount =
                    item.badgeKey === 'orders'
                      ? pendingOrdersCount
                      : item.badgeKey === 'leads'
                      ? newQuotesCount
                      : 0;

                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab(item.id);
                          onNavigate?.();
                        }}
                        className={`w-full min-h-[44px] px-3.5 rounded-xl flex items-center justify-between gap-2.5 text-sm font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-accent-primary text-[#FFFFFF] shadow-[0_8px_20px_-8px_rgba(194,109,50,0.65)]'
                            : 'text-[#FAF6F0]/75 hover:bg-white/8 hover:text-[#FAF6F0]'
                        }`}
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          <Icon className="w-4 h-4 shrink-0" strokeWidth={1.6} />
                          <span className="truncate">{item.label}</span>
                        </span>
                        {badgeCount > 0 && (
                          <span
                            className={`min-w-[22px] h-5 px-1.5 rounded-full text-[11px] font-bold flex items-center justify-center tabular-nums ${
                              active
                                ? 'bg-[#1B1410]/30 text-[#FFFFFF]'
                                : 'bg-[#D9822B] text-[#1B1410]'
                            }`}
                          >
                            {badgeCount}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-white/10 space-y-2">
        <button
          type="button"
          onClick={onBackToStore}
          className="w-full min-h-[42px] px-3.5 rounded-xl bg-white/8 hover:bg-white/15 border border-white/10 text-[#FAF6F0] text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <ExternalLink className="w-3.5 h-3.5 text-[#D9822B]" strokeWidth={1.6} />
          <span>Voltar para a Loja</span>
        </button>

        <button
          type="button"
          onClick={onLogout}
          className="w-full min-h-[40px] px-3.5 rounded-xl text-[#FAF6F0]/65 hover:text-[#FAF6F0] hover:bg-white/6 text-xs font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" strokeWidth={1.6} />
          <span>Sair do Painel</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-[100dvh] bg-[#FAF6F0] text-[#1B1410] flex">
      {/* Desktop Espresso Sidebar */}
      <aside className="hidden lg:block w-[264px] shrink-0 bg-[#1B1410] border-r border-white/10 sticky top-0 h-[100dvh] overflow-y-auto">
        <div className="espresso-grain min-h-full">
          <div className="relative z-10 h-full">{renderSidebarNav()}</div>
        </div>
      </aside>

      {/* Mobile Drawer Sidebar */}
      <AnimatePresence>
        {mobileNavOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileNavOpen(false)}
              className="fixed inset-0 bg-[#1B1410]/55 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
              className="fixed left-0 top-0 bottom-0 h-[100dvh] w-[280px] bg-[#1B1410] shadow-2xl overflow-y-auto z-10"
            >
              <div className="espresso-grain min-h-full">
                <div className="relative z-10 min-h-[100dvh] flex flex-col">
                  {renderSidebarNav(() => setMobileNavOpen(false))}
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Sticky Admin Top Bar */}
        <header className="sticky top-0 z-30 glass-header border-b border-[#E8DFD3]">
          <div className="px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                aria-label="Abrir navegação do painel"
                className="lg:hidden w-10 h-10 rounded-xl bg-[#F3ECE2] border border-[#E8DFD3] flex items-center justify-center text-[#1B1410] shrink-0 cursor-pointer"
              >
                <Menu className="w-5 h-5" strokeWidth={1.6} />
              </button>
              <div className="min-w-0">
                <h1 className="font-display text-xl sm:text-2xl font-semibold text-[#1B1410] truncate leading-tight">
                  {currentMeta.title}
                </h1>
                <p className="hidden sm:block text-xs text-[#66584F] truncate">
                  {currentMeta.subtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <span className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-[#3E5C45]/10 border border-[#3E5C45]/25 px-3 py-1.5 text-xs font-medium text-[#3E5C45]">
                <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.8} />
                <span>
                  {lastSavedAt
                    ? `Salvo (${lastSavedAt})`
                    : 'Sincronizado com a loja'}
                </span>
              </span>

              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-3.5 sm:px-4 rounded-full bg-[#FFFFFF] hover:bg-[#F3ECE2] border border-[#E8DFD3] text-xs font-semibold text-[#1B1410] inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Ver Loja</span>
                <ExternalLink className="w-3.5 h-3.5 text-accent-primary" strokeWidth={1.6} />
              </a>
            </div>
          </div>
        </header>

        {/* Active Admin Module */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1400px] w-full mx-auto">
          {activeTab === 'dashboard' && (
            <DashboardView
              onNavigateTab={setActiveTab}
              onQuickNewProduct={handleQuickNewProduct}
            />
          )}
          {activeTab === 'orders' && <OrdersManager />}
          {activeTab === 'products' && (
            <ProductsManager openNewSignal={openNewProductSignal} />
          )}
          {activeTab === 'bakes' && <BakeScheduleManager />}
          {activeTab === 'page-editor' && <PageEditorView />}
          {activeTab === 'leads' && <LeadsManager />}
          {activeTab === 'settings' && <SettingsView />}
        </main>
      </div>
    </div>
  );
}
