import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ClipboardList,
  Croissant,
  Flame,
  MessageSquareHeart,
  Plus,
  SlidersHorizontal,
  TrendingUp,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useCart } from '../context/CartContext';
import { useSiteContent } from '../context/SiteContentContext';
import { WEEKLY_SALES_HISTORY } from '../data/adminSeedData';
import type { AdminTab, OrderStatus } from '../types/admin';
import {
  computeLiveOvenSummary,
  formatBRL,
  formatCountdown,
} from '../utils/format';

interface DashboardViewProps {
  onNavigateTab: (tab: AdminTab) => void;
  onQuickNewProduct: () => void;
}

const STATUS_BADGE: Record<OrderStatus, { label: string; className: string }> = {
  novo: { label: 'Novo', className: 'bg-[#D9822B]/20 text-[#8F4B10]' },
  preparando: { label: 'Preparando', className: 'bg-[#C26D32]/15 text-[#A45622]' },
  pronto: { label: 'Pronto', className: 'bg-[#3E5C45]/15 text-[#3E5C45]' },
  entregue: { label: 'Entregue', className: 'bg-[#E8DFD3] text-[#66584F]' },
  cancelado: { label: 'Cancelado', className: 'bg-red-100 text-red-800' },
};

export function DashboardView({
  onNavigateTab,
  onQuickNewProduct,
}: DashboardViewProps) {
  const { content, orders, quotes, subscribers, updateOrderStatus } =
    useSiteContent();
  const { pushToast } = useCart();

  const [chartMetric, setChartMetric] = useState<'revenue' | 'orders'>('revenue');
  const [hoveredDay, setHoveredDay] = useState<string | null>(null);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const ovenSummary = useMemo(
    () => computeLiveOvenSummary(content.bakeSchedule, now),
    [content.bakeSchedule, now]
  );

  // Live metrics from actual orders state
  const validOrders = orders.filter((o) => o.status !== 'cancelado');
  const todayRevenue = validOrders.reduce((sum, o) => sum + o.total, 0);
  const openOrdersCount = orders.filter(
    (o) => o.status === 'novo' || o.status === 'preparando'
  ).length;
  const avgTicket =
    validOrders.length > 0 ? todayRevenue / validOrders.length : 0;
  const activeProductsCount = content.products.filter((p) => p.active).length;
  const newQuotesCount = quotes.filter((q) => q.status === 'novo').length;

  // Compute live top products from current orders
  const topProducts = useMemo(() => {
    const map = new Map<string, { name: string; qty: number; revenue: number }>();
    for (const order of validOrders) {
      for (const item of order.items) {
        const cur = map.get(item.productId) ?? {
          name: item.name,
          qty: 0,
          revenue: 0,
        };
        cur.qty += item.quantity;
        cur.revenue += item.unitPrice * item.quantity;
        map.set(item.productId, cur);
      }
    }
    return Array.from(map.values())
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);
  }, [validOrders]);

  const maxTopRevenue = topProducts[0]?.revenue ?? 1;

  // Weekly chart merges seed history with live today's delta
  const chartData = useMemo(() => {
    const list = [...WEEKLY_SALES_HISTORY];
    const lastIdx = list.length - 1;
    list[lastIdx] = {
      ...list[lastIdx],
      dayLabel: 'Hoje',
      revenue: Math.max(list[lastIdx].revenue, Math.round(3200 + todayRevenue)),
      orders: Math.max(list[lastIdx].orders, 44 + validOrders.length),
    };
    return list;
  }, [todayRevenue, validOrders.length]);

  const maxChartValue = Math.max(
    ...chartData.map((d) => (chartMetric === 'revenue' ? d.revenue : d.orders)),
    1
  );

  const weeklyTotal = chartData.reduce(
    (sum, d) => sum + (chartMetric === 'revenue' ? d.revenue : d.orders),
    0
  );

  const handleQuickStatus = (orderId: string, code: string, next: OrderStatus) => {
    updateOrderStatus(orderId, next);
    pushToast({
      title: `Pedido ${code} atualizado`,
      description: `Status alterado para ${STATUS_BADGE[next].label}.`,
      variant: 'success',
    });
  };

  return (
    <div className="space-y-6">
      {/* Quick Action Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[#66584F]">
          Resumo operacional em tempo real · Cupom ativo:{' '}
          <strong className="text-[#1B1410] font-mono">
            {content.commerce.couponCode}
          </strong>{' '}
          ({content.commerce.couponDiscountPercent}% OFF)
        </p>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigateTab('page-editor')}
            className="min-h-[40px] px-4 rounded-full bg-[#FFFFFF] hover:bg-[#F3ECE2] border border-[#E8DFD3] text-xs font-semibold text-[#1B1410] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-accent-primary" strokeWidth={1.6} />
            <span>Editar Página</span>
          </button>

          <button
            type="button"
            onClick={onQuickNewProduct}
            className="min-h-[40px] px-4 rounded-full bg-accent-primary hover:bg-accent-hover text-[#FFFFFF] text-xs font-semibold inline-flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={2} />
            <span>Novo Produto</span>
          </button>
        </div>
      </div>

      {/* 4 Executive KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-5 shadow-[0_6px_20px_-12px_rgba(27,20,16,0.08)]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#66584F]">
              Faturamento dos Pedidos
            </span>
            <span className="w-9 h-9 rounded-xl bg-accent-primary/12 text-accent-primary flex items-center justify-center">
              <TrendingUp className="w-4 h-4" strokeWidth={1.6} />
            </span>
          </div>
          <p className="mt-3 font-display text-3xl font-semibold text-[#1B1410] tabular-nums">
            {formatBRL(todayRevenue)}
          </p>
          <p className="mt-1.5 text-xs text-[#3E5C45] font-medium tabular-nums">
            Ticket médio: {formatBRL(avgTicket)}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.04 }}
          className="rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-5 shadow-[0_6px_20px_-12px_rgba(27,20,16,0.08)]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#66584F]">
              Pedidos em Aberto
            </span>
            <span className="w-9 h-9 rounded-xl bg-[#D9822B]/15 text-[#A45622] flex items-center justify-center">
              <ClipboardList className="w-4 h-4" strokeWidth={1.6} />
            </span>
          </div>
          <p className="mt-3 font-display text-3xl font-semibold text-[#1B1410] tabular-nums">
            {openOrdersCount}
          </p>
          <p className="mt-1.5 text-xs text-[#66584F] tabular-nums">
            {orders.length} pedidos registrados no total
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-5 shadow-[0_6px_20px_-12px_rgba(27,20,16,0.08)]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#66584F]">
              Cardápio Publicado
            </span>
            <span className="w-9 h-9 rounded-xl bg-[#3E5C45]/12 text-[#3E5C45] flex items-center justify-center">
              <Croissant className="w-4 h-4" strokeWidth={1.6} />
            </span>
          </div>
          <p className="mt-3 font-display text-3xl font-semibold text-[#1B1410] tabular-nums">
            {activeProductsCount}{' '}
            <span className="text-base font-sans font-normal text-[#66584F]">
              / {content.products.length}
            </span>
          </p>
          <p className="mt-1.5 text-xs text-[#66584F]">
            {content.products.length - activeProductsCount === 0
              ? 'Todos os produtos ativos na vitrine'
              : `${content.products.length - activeProductsCount} pausado(s) temporariamente`}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          className="rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-5 shadow-[0_6px_20px_-12px_rgba(27,20,16,0.08)]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#66584F]">
              Orçamentos &amp; Leads
            </span>
            <span className="w-9 h-9 rounded-xl bg-[#1B1410] text-[#FAF6F0] flex items-center justify-center">
              <MessageSquareHeart className="w-4 h-4 text-[#D9822B]" strokeWidth={1.6} />
            </span>
          </div>
          <p className="mt-3 font-display text-3xl font-semibold text-[#1B1410] tabular-nums">
            {quotes.length}
          </p>
          <p className="mt-1.5 text-xs text-[#66584F] tabular-nums">
            {newQuotesCount} novo(s) · {subscribers.length} na newsletter
          </p>
        </motion.div>
      </div>

      {/* Main Analytics Row: 7-Day Chart + Live Oven Monitor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* 7-Day Interactive Bar Chart */}
        <section className="lg:col-span-8 rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-6 shadow-[0_6px_20px_-12px_rgba(27,20,16,0.08)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-semibold text-[#1B1410]">
                Desempenho dos Últimos 7 Dias
              </h2>
              <p className="text-xs text-[#66584F] mt-0.5 tabular-nums">
                Total na semana:{' '}
                <strong className="text-[#1B1410]">
                  {chartMetric === 'revenue'
                    ? formatBRL(weeklyTotal)
                    : `${weeklyTotal} pedidos`}
                </strong>
              </p>
            </div>

            <div className="inline-flex rounded-full bg-[#F3ECE2] p-1 border border-[#E8DFD3] self-start">
              <button
                type="button"
                onClick={() => setChartMetric('revenue')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  chartMetric === 'revenue'
                    ? 'bg-[#1B1410] text-[#FAF6F0]'
                    : 'text-[#66584F] hover:text-[#1B1410]'
                }`}
              >
                Faturamento
              </button>
              <button
                type="button"
                onClick={() => setChartMetric('orders')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  chartMetric === 'orders'
                    ? 'bg-[#1B1410] text-[#FAF6F0]'
                    : 'text-[#66584F] hover:text-[#1B1410]'
                }`}
              >
                Pedidos
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-7 gap-2 sm:gap-4 items-end h-[210px] pt-6">
            {chartData.map((point) => {
              const value =
                chartMetric === 'revenue' ? point.revenue : point.orders;
              const pct = Math.max(12, Math.round((value / maxChartValue) * 100));
              const isToday = point.dayLabel === 'Hoje';
              const isHovered = hoveredDay === point.dayLabel;

              return (
                <div
                  key={point.dayLabel}
                  onMouseEnter={() => setHoveredDay(point.dayLabel)}
                  onMouseLeave={() => setHoveredDay(null)}
                  className="flex flex-col items-center h-full justify-end gap-2 group"
                >
                  <span
                    className={`text-[10px] sm:text-[11px] font-semibold tabular-nums transition-opacity ${
                      isHovered || isToday
                        ? 'opacity-100 text-[#1B1410]'
                        : 'opacity-0 sm:opacity-75 text-[#66584F]'
                    }`}
                  >
                    {chartMetric === 'revenue'
                      ? `R$${Math.round(value / 100) / 10}k`
                      : value}
                  </span>

                  <div className="w-full max-w-[44px] h-[145px] rounded-t-xl bg-[#F3ECE2]/75 flex items-end overflow-hidden p-1">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${pct}%` }}
                      transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
                      className={`w-full rounded-lg transition-colors ${
                        isToday
                          ? 'bg-accent-primary'
                          : 'bg-[#1B1410]/80 group-hover:bg-accent-primary'
                      }`}
                    />
                  </div>

                  <span
                    className={`text-xs font-medium ${
                      isToday ? 'text-accent-primary font-bold' : 'text-[#66584F]'
                    }`}
                  >
                    {point.dayLabel}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Live Oven Widget + Top Products */}
        <div className="lg:col-span-4 space-y-5">
          {/* Oven Card */}
          <div className="espresso-grain rounded-2xl bg-[#1B1410] text-[#FAF6F0] p-6 overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D9822B]">
                  <Flame className="w-4 h-4" strokeWidth={1.6} />
                  <span>Monitor do Forno</span>
                </span>
                <button
                  type="button"
                  onClick={() => onNavigateTab('bakes')}
                  className="text-xs font-medium text-[#FAF6F0]/75 hover:text-[#FAF6F0] inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Gerenciar</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                </button>
              </div>

              <p className="mt-4 font-display text-2xl font-semibold">
                {ovenSummary.nextSlot.title}
              </p>
              <p className="mt-1 text-xs text-[#FAF6F0]/75">
                {ovenSummary.nextSlot.highlightProduct}
              </p>

              <div className="mt-5 pt-4 border-t border-white/10 flex items-baseline justify-between">
                <span className="text-xs text-[#FAF6F0]/65">
                  Fornada das {ovenSummary.nextSlot.timeLabel}
                </span>
                <span className="font-mono text-xl font-bold text-[#D9822B] tabular-nums">
                  {formatCountdown(ovenSummary.secondsUntilNext)}
                </span>
              </div>
            </div>
          </div>

          {/* Top Products */}
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg font-semibold text-[#1B1410]">
                Mais Pedidos Hoje
              </h3>
              <button
                type="button"
                onClick={() => onNavigateTab('products')}
                className="text-xs font-semibold text-accent-primary hover:underline cursor-pointer"
              >
                Cardápio
              </button>
            </div>
            <div className="space-y-3">
              {topProducts.map((item) => {
                const widthPct = Math.max(
                  14,
                  Math.round((item.revenue / maxTopRevenue) * 100)
                );
                return (
                  <div key={item.name} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-[#1B1410] truncate">
                        {item.name}
                      </span>
                      <span className="text-[#66584F] tabular-nums shrink-0">
                        {item.qty}x · {formatBRL(item.revenue)}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#F3ECE2] overflow-hidden">
                      <div
                        style={{ width: `${widthPct}%` }}
                        className="h-full rounded-full bg-accent-primary"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders Feed */}
      <section className="rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] overflow-hidden shadow-[0_6px_20px_-12px_rgba(27,20,16,0.08)]">
        <div className="px-6 py-4 border-b border-[#E8DFD3] flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#1B1410]">
              Pedidos Recentes
            </h2>
            <p className="text-xs text-[#66584F]">
              Atualize o andamento do balcão ou abra a visão completa de pedidos.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('orders')}
            className="text-xs font-semibold text-accent-primary hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            <span>Ver todos ({orders.length})</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#F3ECE2] text-[11px] uppercase tracking-[0.12em] text-[#66584F]">
                <th className="py-3 px-6 font-semibold">Pedido</th>
                <th className="py-3 px-4 font-semibold">Cliente</th>
                <th className="py-3 px-4 font-semibold">Modalidade</th>
                <th className="py-3 px-4 font-semibold">Total</th>
                <th className="py-3 px-6 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3ECE2] text-sm">
              {orders.slice(0, 5).map((order) => (
                <tr key={order.id} className="hover:bg-[#FAF6F0]/60 transition-colors">
                  <td className="py-3.5 px-6 font-mono text-xs font-bold text-[#1B1410]">
                    <div>{order.code}</div>
                    <div className="font-sans font-normal text-[11px] text-[#66584F]">
                      {order.createdAt}
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-[#1B1410]">
                      {order.customerName}
                    </div>
                    <div className="text-xs text-[#66584F]">
                      {order.items.reduce((s, i) => s + i.quantity, 0)} itens
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#66584F]">
                    <span className="font-medium text-[#1B1410] capitalize">
                      {order.fulfillment}
                    </span>
                    <div className="truncate max-w-[220px]">
                      {order.addressOrPickup}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-bold text-[#1B1410] tabular-nums">
                    {formatBRL(order.total)}
                  </td>
                  <td className="py-3.5 px-6">
                    <select
                      aria-label={`Alterar status do pedido ${order.code}`}
                      value={order.status}
                      onChange={(e) =>
                        handleQuickStatus(
                          order.id,
                          order.code,
                          e.target.value as OrderStatus
                        )
                      }
                      className={`rounded-full px-3 py-1 text-xs font-semibold border border-transparent focus:outline-none focus:border-accent-primary cursor-pointer ${
                        STATUS_BADGE[order.status].className
                      }`}
                    >
                      <option value="novo">Novo</option>
                      <option value="preparando">Preparando</option>
                      <option value="pronto">Pronto</option>
                      <option value="entregue">Entregue</option>
                      <option value="cancelado">Cancelado</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
