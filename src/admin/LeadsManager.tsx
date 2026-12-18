import {
  Calendar,
  Download,
  Mail,
  MessageCircle,
  Trash2,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useSiteContent } from '../context/SiteContentContext';
import type { QuoteStatus } from '../types/admin';

const QUOTE_STATUS_STYLE: Record<QuoteStatus, string> = {
  novo: 'bg-[#D9822B]/20 text-[#8F4B10]',
  'em-contato': 'bg-[#C26D32]/15 text-[#A45622]',
  fechado: 'bg-[#3E5C45]/15 text-[#3E5C45]',
  arquivado: 'bg-[#E8DFD3] text-[#66584F]',
};

export function LeadsManager() {
  const { quotes, subscribers, updateQuoteStatus, removeSubscriber, content } =
    useSiteContent();
  const { pushToast } = useCart();
  const [subTab, setSubTab] = useState<'quotes' | 'newsletter'>('quotes');

  const handleExportCsv = () => {
    const header = 'email,data_inscricao,origem\n';
    const rows = subscribers
      .map((s) => `${s.email},${s.subscribedAt},"${s.source}"`)
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'elias-newsletter-inscritos.csv';
    a.click();
    URL.revokeObjectURL(url);
    pushToast({
      title: 'Lista exportada em CSV',
      description: `${subscribers.length} contatos salvos.`,
      variant: 'success',
    });
  };

  return (
    <div className="space-y-6">
      {/* Sub-navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-full bg-[#FFFFFF] border border-[#E8DFD3] p-1">
          <button
            type="button"
            onClick={() => setSubTab('quotes')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              subTab === 'quotes'
                ? 'bg-[#1B1410] text-[#FAF6F0]'
                : 'text-[#66584F] hover:text-[#1B1410]'
            }`}
          >
            Orçamentos &amp; Eventos ({quotes.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('newsletter')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              subTab === 'newsletter'
                ? 'bg-[#1B1410] text-[#FAF6F0]'
                : 'text-[#66584F] hover:text-[#1B1410]'
            }`}
          >
            Newsletter ({subscribers.length})
          </button>
        </div>

        {subTab === 'newsletter' && (
          <button
            type="button"
            onClick={handleExportCsv}
            className="min-h-[40px] px-4 rounded-full bg-[#1B1410] hover:bg-accent-primary text-[#FAF6F0] text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" strokeWidth={1.6} />
            <span>Exportar CSV</span>
          </button>
        )}
      </div>

      {subTab === 'quotes' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {quotes.map((quote) => {
            const waMsg = encodeURIComponent(
              `Olá ${quote.name}! Recebemos sua solicitação de ${quote.eventType} para ${quote.guests} pessoas na Padaria ${content.location.brandName}. Podemos enviar nossa proposta?`
            );

            return (
              <article
                key={quote.id}
                className="rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-xs font-semibold text-accent-primary">
                        {quote.eventType}
                      </span>
                      <h3 className="font-display text-xl font-semibold text-[#1B1410]">
                        {quote.name}
                      </h3>
                      <p className="text-[11px] text-[#66584F]">
                        Recebido: {quote.createdAt}
                      </p>
                    </div>

                    <select
                      aria-label={`Status do orçamento de ${quote.name}`}
                      value={quote.status}
                      onChange={(e) => {
                        updateQuoteStatus(quote.id, e.target.value as QuoteStatus);
                        pushToast({
                          title: 'Status do orçamento atualizado',
                          variant: 'success',
                        });
                      }}
                      className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
                        QUOTE_STATUS_STYLE[quote.status]
                      }`}
                    >
                      <option value="novo">Novo</option>
                      <option value="em-contato">Em contato</option>
                      <option value="fechado">Fechado</option>
                      <option value="arquivado">Arquivado</option>
                    </select>
                  </div>

                  <div className="flex flex-wrap gap-3 text-xs text-[#66584F] tabular-nums">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF6F0] border border-[#E8DFD3] px-3 py-1">
                      <Calendar className="w-3.5 h-3.5 text-accent-primary" strokeWidth={1.5} />
                      {quote.eventDate
                        ? quote.eventDate.split('-').reverse().join('/')
                        : 'Data a definir'}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF6F0] border border-[#E8DFD3] px-3 py-1">
                      <Users className="w-3.5 h-3.5 text-accent-primary" strokeWidth={1.5} />
                      {quote.guests} pessoas
                    </span>
                  </div>

                  {quote.notes && (
                    <p className="text-sm text-[#66584F] bg-[#FAF6F0] rounded-xl p-3 leading-relaxed">
                      {quote.notes}
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-[#F3ECE2] flex justify-end">
                  <a
                    href={`https://wa.me/${content.commerce.whatsappNumber}?text=${waMsg}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[40px] px-4 rounded-full bg-[#3E5C45] hover:bg-[#314A37] text-[#FFFFFF] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.6} />
                    <span>Responder no WhatsApp</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#F3ECE2] text-[11px] uppercase tracking-[0.12em] text-[#66584F]">
                  <th className="py-3 px-6 font-semibold">E-mail</th>
                  <th className="py-3 px-4 font-semibold">Origem</th>
                  <th className="py-3 px-4 font-semibold">Data</th>
                  <th className="py-3 px-6 text-right font-semibold">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3ECE2] text-sm">
                {subscribers.map((sub) => (
                  <tr key={sub.id} className="hover:bg-[#FAF6F0]/60">
                    <td className="py-3.5 px-6 font-medium text-[#1B1410] flex items-center gap-2">
                      <Mail className="w-4 h-4 text-accent-primary" strokeWidth={1.5} />
                      {sub.email}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#66584F]">{sub.source}</td>
                    <td className="py-3.5 px-4 text-xs text-[#66584F] tabular-nums">
                      {sub.subscribedAt}
                    </td>
                    <td className="py-3.5 px-6 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          removeSubscriber(sub.id);
                          pushToast({
                            title: 'Contato removido da newsletter',
                            variant: 'info',
                          });
                        }}
                        aria-label={`Remover ${sub.email}`}
                        className="w-8 h-8 rounded-full text-[#66584F] hover:bg-red-50 hover:text-red-700 inline-flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
