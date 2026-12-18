import { Check, Flame, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useSiteContent } from '../context/SiteContentContext';
import type { BakeOverrideStatus, ManagedBakeSlot } from '../types/admin';

export function BakeScheduleManager() {
  const { content, saveBakeSlots } = useSiteContent();
  const { pushToast } = useCart();
  const [draft, setDraft] = useState<ManagedBakeSlot[]>(content.bakeSchedule);

  const updateSlot = (id: string, patch: Partial<ManagedBakeSlot>) => {
    setDraft((prev) =>
      prev.map((slot) => {
        if (slot.id !== id) return slot;
        const merged = { ...slot, ...patch };
        if (patch.timeLabel && /^\d{2}:\d{2}$/.test(patch.timeLabel)) {
          const [h, m] = patch.timeLabel.split(':').map(Number);
          merged.hour = h;
          merged.minute = m;
        }
        return merged;
      })
    );
  };

  const addNewSlot = () => {
    const next: ManagedBakeSlot = {
      id: `fornada-${Date.now()}`,
      hour: 18,
      minute: 0,
      timeLabel: '18:00',
      title: 'Fornada Especial',
      itemsSummary: 'Sourdough rústico e brioches recém-saídos do forno.',
      highlightProduct: 'Sourdough Rústico & Brioche',
      productIds: ['sourdough-classico'],
      manualStatus: 'auto',
    };
    setDraft((prev) => [...prev, next]);
  };

  const removeSlot = (id: string) => {
    if (draft.length <= 1) return;
    setDraft((prev) => prev.filter((s) => s.id !== id));
  };

  const handleSave = () => {
    const sorted = [...draft].sort(
      (a, b) => a.hour * 60 + a.minute - (b.hour * 60 + b.minute)
    );
    setDraft(sorted);
    saveBakeSlots(sorted);
    pushToast({
      title: 'Cronograma de fornadas atualizado!',
      description: 'O relógio do Hero e a linha do tempo foram sincronizados.',
      variant: 'success',
    });
  };

  const statusOptions: { value: BakeOverrideStatus; label: string }[] = [
    { value: 'auto', label: 'Automático (Relógio)' },
    { value: 'baking-now', label: 'Forçar: Saindo agora' },
    { value: 'sold-out', label: 'Marcar: Esgotada' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[#66584F]">
          Controle os horários exibidos na seção <strong>Fornadas ao Vivo</strong> e
          no card flutuante de contagem regressiva do Hero.
        </p>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={addNewSlot}
            className="min-h-[42px] px-4 rounded-full bg-[#FFFFFF] hover:bg-[#F3ECE2] border border-[#E8DFD3] text-xs font-semibold text-[#1B1410] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" strokeWidth={1.8} />
            <span>Nova Janela</span>
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="min-h-[42px] px-5 rounded-full bg-accent-primary hover:bg-accent-hover text-[#FFFFFF] text-xs font-semibold inline-flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <Check className="w-4 h-4" strokeWidth={2} />
            <span>Publicar Fornadas</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {draft.map((slot) => (
          <div
            key={slot.id}
            className="rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-5 space-y-4"
          >
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#F3ECE2]">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-[#1B1410] text-[#D9822B] flex items-center justify-center">
                  <Flame className="w-4 h-4" strokeWidth={1.6} />
                </span>
                <div>
                  <p className="font-display text-lg font-semibold text-[#1B1410]">
                    Fornada das {slot.timeLabel}
                  </p>
                </div>
              </div>

              {draft.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeSlot(slot.id)}
                  aria-label={`Remover fornada das ${slot.timeLabel}`}
                  className="w-8 h-8 rounded-full text-[#66584F] hover:bg-red-50 hover:text-red-700 flex items-center justify-center cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" strokeWidth={1.6} />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-[#1B1410]">
                  Horário
                </label>
                <input
                  type="time"
                  value={slot.timeLabel}
                  onChange={(e) =>
                    updateSlot(slot.id, { timeLabel: e.target.value })
                  }
                  className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm font-mono text-[#1B1410]"
                />
              </div>

              <div className="sm:col-span-2 flex flex-col gap-1">
                <label className="text-xs font-semibold text-[#1B1410]">
                  Título da fornada
                </label>
                <input
                  type="text"
                  value={slot.title}
                  onChange={(e) => updateSlot(slot.id, { title: e.target.value })}
                  className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm text-[#1B1410]"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-[#1B1410]">
                Destaque exibido no Hero
              </label>
              <input
                type="text"
                value={slot.highlightProduct}
                onChange={(e) =>
                  updateSlot(slot.id, { highlightProduct: e.target.value })
                }
                className="h-10 px-3 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm text-[#1B1410]"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-[#1B1410]">
                Resumo dos itens desta fornada
              </label>
              <textarea
                rows={2}
                value={slot.itemsSummary}
                onChange={(e) =>
                  updateSlot(slot.id, { itemsSummary: e.target.value })
                }
                className="px-3 py-2 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm text-[#1B1410] resize-none"
              />
            </div>

            <div>
              <p className="text-xs font-semibold text-[#1B1410] mb-2">
                Controle manual de status
              </p>
              <div className="flex flex-wrap gap-1.5">
                {statusOptions.map((opt) => {
                  const active = slot.manualStatus === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() =>
                        updateSlot(slot.id, { manualStatus: opt.value })
                      }
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1B1410] border-[#1B1410] text-[#FAF6F0]'
                          : 'bg-[#FAF6F0] border-[#E8DFD3] text-[#66584F] hover:text-[#1B1410]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
