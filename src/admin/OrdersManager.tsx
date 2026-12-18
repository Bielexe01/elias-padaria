import {
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Search,
  Store,
  Truck,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useCart } from '../context/CartContext';
import { useSiteContent } from '../context/SiteContentContext';
import type { OrderStatus } from '../types/admin';
import { formatBRL } from '../utils/format';

const STATUS_TABS: { id: OrderStatus | 'todos'; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'novo', label: 'Novos' },
  { id: 'preparando', label: 'Preparando' },
  { id: 'pronto', label: 'Prontos' },
  { id: 'entregue', label: 'Entregues' },
  { id: 'cancelado', label: 'Cancelados' },
];

const NEXT_STATUS: Partial<Record<OrderStatus, { next: OrderStatus; label: string }>> = {
  novo: { next: 'preparando', label: 'Iniciar preparo' },
  preparando: { next: 'pronto', label: 'Marcar como pronto' },
  pronto: { next: 'entregue', label: 'Confirmar entrega' },
};

const STATUS_STYLE: Record<OrderStatus, string> = {
  novo: 'bg-[#D9822B]/20 text-[#8F4B10] border-[#D9822B]/40',
  preparando: 'bg-[#C26D32]/15 text-[#A45622] border-[#C26D32]/30',
  pronto: 'bg-[#3E5C45]/15 text-[#3E5C45] border-[#3E5C45]/30',
  entregue: 'bg-[#F3ECE2] text-[#66584F] border-[#E8DFD3]',
  cancelado: 'bg-red-50 text-red-700 border-red-200',
};

const STATUS_LABEL: Record<OrderStatus, string> = {
  novo: 'Novo',
  preparando: 'Preparando',
  pronto: 'Pronto',
  entregue: 'Entregue',
  cancelado: 'Cancelado',
};

export function OrdersManager() {
  const { orders, updateOrderStatus, content } = useSiteContent();
  const { pushToast } = useCart();

  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'todos'>('todos');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((order) => {
      if (statusFilter !== 'todos' && order.status !== statusFilter) return false;
      if (q) {
        const hay = `${order.code} ${order.customerName} ${order.addressOrPickup} ${order.items
          .map((i) => i.name)
          .join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [orders, statusFilter, query]);

  const handleStatusChange = (orderId: string, code: string, status: OrderStatus) => {
    updateOrderStatus(orderId, status);
    pushToast({
      title: `Pedido ${code} atualizado`,
      description: `Novo status: ${STATUS_LABEL[status]}.`,
      variant: 'success',
    });
  };

  return (
    <div className="space-y-6">
      {/* Top Filters */}
      <div className="flex flex-col md:flex-row gap-3.5 items-stretch md:items-center justify-between">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {STATUS_TABS.map((tab) => {
            const count =
              tab.id === 'todos'
                ? orders.length
                : orders.filter((o) => o.status === tab.id).length;
            const active = statusFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`shrink-0 min-h-[40px] px-3.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1B1410] text-[#FAF6F0]'
                    : 'bg-[#FFFFFF] border border-[#E8DFD3] text-[#66584F] hover:text-[#1B1410]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] tabular-nums ${
                    active ? 'bg-white/15 text-[#FAF6F0]' : 'bg-[#F3ECE2] text-[#1B1410]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="w-4 h-4 text-[#66584F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            strokeWidth={1.5}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar código, cliente ou item..."
            aria-label="Buscar pedidos"
            className="w-full h-10 pl-10 pr-4 rounded-full bg-[#FFFFFF] border border-[#E8DFD3] text-xs sm:text-sm text-[#1B1410] focus:outline-none focus:border-accent-primary"
          />
        </div>
      </div>

      {/* Orders List */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-12 text-center">
          <p className="font-display text-xl font-semibold text-[#1B1410]">
            Nenhum pedido encontrado nesta visão
          </p>
          <p className="mt-1.5 text-sm text-[#66584F]">
            Os pedidos finalizados pelo carrinho da loja aparecem automaticamente aqui.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((order) => {
            const action = NEXT_STATUS[order.status];
            const phone = order.customerPhone || content.commerce.whatsappNumber;
            const waText = encodeURIComponent(
              `Olá ${order.customerName}! Sobre o seu pedido ${order.code} na Padaria ${content.location.brandName}: o status atual é "${STATUS_LABEL[order.status]}".`
            );

            return (
              <article
                key={order.id}
                className="rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-5 sm:p-6 shadow-[0_6px_20px_-14px_rgba(27,20,16,0.08)]"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-4 border-b border-[#F3ECE2]">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-sm font-bold text-[#1B1410]">
                        {order.code}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLE[order.status]}`}
                      >
                        {STATUS_LABEL[order.status]}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-[#66584F]">
                        <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
                        {order.createdAt}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#1B1410]">
                      {order.customerName}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#66584F]">
                      <span className="inline-flex items-center gap-1 font-medium text-[#1B1410]">
                        {order.fulfillment === 'entrega' ? (
                          <Truck className="w-3.5 h-3.5 text-accent-primary" strokeWidth={1.6} />
                        ) : (
                          <Store className="w-3.5 h-3.5 text-[#3E5C45]" strokeWidth={1.6} />
                        )}
                        {order.fulfillment === 'entrega' ? 'Entrega' : 'Retirada na loja'}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />
                        {order.addressOrPickup}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      aria-label={`Status do pedido ${order.code}`}
                      value={order.status}
                      onChange={(e) =>
                        handleStatusChange(
                          order.id,
                          order.code,
                          e.target.value as OrderStatus
                        )
                      }
                      className="h-10 px-3.5 rounded-full bg-[#FAF6F0] border border-[#E8DFD3] text-xs font-semibold text-[#1B1410] cursor-pointer"
                    >
                      <option value="novo">Novo</option>
                      <option value="preparando">Preparando</option>
                      <option value="pronto">Pronto</option>
                      <option value="entregue">Entregue</option>
                      <option value="cancelado">Cancelado</option>
                    </select>

                    {action && (
                      <button
                        type="button"
                        onClick={() =>
                          handleStatusChange(order.id, order.code, action.next)
                        }
                        className="h-10 px-4 rounded-full bg-accent-primary hover:bg-accent-hover text-[#FFFFFF] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.8} />
                        <span>{action.label}</span>
                      </button>
                    )}

                    <a
                      href={`https://wa.me/55${phone.replace(/\D/g, '')}?text=${waText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-10 px-3.5 rounded-full bg-[#3E5C45] hover:bg-[#314A37] text-[#FFFFFF] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.6} />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>

                {/* Items + Financial Breakdown */}
                <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                  <ul className="lg:col-span-8 space-y-2">
                    {order.items.map((item, idx) => (
                      <li
                        key={`${item.productId}-${idx}`}
                        className="rounded-xl bg-[#FAF6F0] border border-[#F3ECE2] px-3.5 py-2.5 flex items-start justify-between gap-3 text-xs sm:text-sm"
                      >
                        <div>
                          <p className="font-semibold text-[#1B1410]">
                            <span className="text-accent-primary tabular-nums mr-1.5">
                              {item.quantity}x
                            </span>
                            {item.name}
                          </p>
                          {item.prepOption && (
                            <p className="text-xs text-[#66584F] mt-0.5">
                              Preparo: {item.prepOption}
                            </p>
                          )}
                          {item.notes && (
                            <p className="text-xs italic text-[#66584F] mt-0.5">
                              Obs.: {item.notes}
                            </p>
                          )}
                        </div>
                        <span className="font-semibold text-[#1B1410] tabular-nums shrink-0">
                          {formatBRL(item.unitPrice * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="lg:col-span-4 rounded-xl bg-[#F3ECE2]/65 border border-[#E8DFD3] p-4 space-y-1.5 text-xs tabular-nums">
                    <div className="flex justify-between text-[#66584F]">
                      <span>Subtotal</span>
                      <span className="text-[#1B1410] font-medium">
                        {formatBRL(order.subtotal)}
                      </span>
                    </div>
                    {order.discount > 0 && (
                      <div className="flex justify-between text-[#3E5C45]">
                        <span>Cupom ({order.couponCode})</span>
                        <span className="font-semibold">
                          -{formatBRL(order.discount)}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between text-[#66584F]">
                      <span>Entrega</span>
                      <span className="text-[#1B1410] font-medium">
                        {order.deliveryFee === 0
                          ? 'Grátis'
                          : formatBRL(order.deliveryFee)}
                      </span>
                    </div>
                    <div className="pt-2 border-t border-[#E8DFD3] flex justify-between items-baseline text-sm font-bold text-[#1B1410]">
                      <span>Total</span>
                      <span className="font-display text-lg">
                        {formatBRL(order.total)}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
