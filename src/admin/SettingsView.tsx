import {
  AlertTriangle,
  Check,
  Download,
  Palette,
  RotateCcw,
  Tag,
  Upload,
} from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useSiteContent } from '../context/SiteContentContext';
import { THEME_PRESETS } from '../data/adminSeedData';

function darkenHex(hex: string, amount = 24): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return hex;
  const num = parseInt(clean, 16);
  const r = Math.max(0, (num >> 16) - amount);
  const g = Math.max(0, ((num >> 8) & 0xff) - amount);
  const b = Math.max(0, (num & 0xff) - amount);
  return `#${[r, g, b].map((c) => c.toString(16).padStart(2, '0')).join('')}`;
}

export function SettingsView() {
  const {
    content,
    updateCommerce,
    updateTheme,
    exportBackupJson,
    importBackupJson,
    resetAllToDefaults,
  } = useSiteContent();
  const { pushToast } = useCart();

  const [confirmReset, setConfirmReset] = useState(false);

  const handleExport = () => {
    const json = exportBackupJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `elias-padaria-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast({
      title: 'Backup JSON exportado!',
      description: 'Guarde este arquivo para restaurar a loja quando quiser.',
      variant: 'success',
    });
  };

  const handleImportFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const res = importBackupJson(reader.result);
      pushToast({
        title: res.ok ? 'Backup restaurado!' : 'Falha na importação',
        description: res.message,
        variant: res.ok ? 'success' : 'info',
      });
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Commerce & Coupons */}
      <section className="rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-6 space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-xl bg-accent-primary/12 text-accent-primary flex items-center justify-center">
              <Tag className="w-5 h-5" strokeWidth={1.6} />
            </span>
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#1B1410]">
                Cupons, Entrega &amp; WhatsApp
              </h2>
              <p className="text-xs text-[#66584F]">
                Todas as alterações atualizam imediatamente o carrinho e a faixa
                do topo.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              pushToast({
                title: 'Regras comerciais salvas!',
                description: `Cupom ${content.commerce.couponCode} ativo no carrinho.`,
                variant: 'success',
              })
            }
            className="min-h-[38px] px-4 rounded-full bg-accent-primary text-[#FFFFFF] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" strokeWidth={2} />
            <span>Salvar</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="set-coupon" className="text-xs font-semibold text-[#1B1410]">
              Código do cupom ativo
            </label>
            <input
              id="set-coupon"
              type="text"
              value={content.commerce.couponCode}
              onChange={(e) =>
                updateCommerce({ couponCode: e.target.value.toUpperCase() })
              }
              className="h-11 px-3.5 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm font-mono font-bold uppercase text-[#1B1410]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="set-disc" className="text-xs font-semibold text-[#1B1410]">
              Desconto do cupom (%)
            </label>
            <input
              id="set-disc"
              type="number"
              min={1}
              max={90}
              value={content.commerce.couponDiscountPercent}
              onChange={(e) =>
                updateCommerce({
                  couponDiscountPercent: Math.max(0, Number(e.target.value)),
                })
              }
              className="h-11 px-3.5 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm tabular-nums text-[#1B1410]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="set-free-del" className="text-xs font-semibold text-[#1B1410]">
              Entrega Grátis acima de (R$)
            </label>
            <input
              id="set-free-del"
              type="number"
              min={0}
              step={5}
              value={content.commerce.freeDeliveryThreshold}
              onChange={(e) =>
                updateCommerce({
                  freeDeliveryThreshold: Math.max(0, Number(e.target.value)),
                })
              }
              className="h-11 px-3.5 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm tabular-nums text-[#1B1410]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="set-fee" className="text-xs font-semibold text-[#1B1410]">
              Taxa fixa de entrega (R$)
            </label>
            <input
              id="set-fee"
              type="number"
              min={0}
              step={0.5}
              value={content.commerce.deliveryFee}
              onChange={(e) =>
                updateCommerce({
                  deliveryFee: Math.max(0, Number(e.target.value)),
                })
              }
              className="h-11 px-3.5 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm tabular-nums text-[#1B1410]"
            />
          </div>

          <div className="sm:col-span-2 flex flex-col gap-1.5">
            <label htmlFor="set-wa" className="text-xs font-semibold text-[#1B1410]">
              Número do WhatsApp (com DDI + DDD, apenas números)
            </label>
            <input
              id="set-wa"
              type="text"
              value={content.commerce.whatsappNumber}
              onChange={(e) =>
                updateCommerce({
                  whatsappNumber: e.target.value.replace(/\D/g, ''),
                })
              }
              placeholder="5511987654321"
              className="h-11 px-3.5 rounded-xl bg-[#FAF6F0] border border-[#E8DFD3] text-sm font-mono text-[#1B1410]"
            />
          </div>
        </div>
      </section>

      {/* Theme Accent Customizer */}
      <section className="rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-6 space-y-5">
        <div className="flex items-center gap-2.5">
          <span className="w-10 h-10 rounded-xl bg-accent-primary/12 text-accent-primary flex items-center justify-center">
            <Palette className="w-5 h-5" strokeWidth={1.6} />
          </span>
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#1B1410]">
              Cor de Destaque da Marca
            </h2>
            <p className="text-xs text-[#66584F]">
              Personalize a cor dos botões principais, itálicos de destaque e
              badges em toda a loja.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {THEME_PRESETS.map((preset) => {
            const active =
              content.theme.accentPrimary.toLowerCase() ===
              preset.accentPrimary.toLowerCase();
            return (
              <button
                key={preset.name}
                type="button"
                onClick={() => {
                  updateTheme({
                    accentPrimary: preset.accentPrimary,
                    accentHover: preset.accentHover,
                    accentSecondary: preset.accentSecondary,
                  });
                  pushToast({
                    title: `Paleta "${preset.name}" aplicada!`,
                    variant: 'success',
                  });
                }}
                className={`rounded-2xl p-3.5 border text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-[#FAF6F0] border-[#1B1410] ring-1 ring-[#1B1410]'
                    : 'bg-[#FAF6F0]/60 border-[#E8DFD3] hover:border-[#1B1410]/40'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    style={{ backgroundColor: preset.accentPrimary }}
                    className="w-6 h-6 rounded-full border border-black/10"
                  />
                  <span
                    style={{ backgroundColor: preset.accentSecondary }}
                    className="w-4 h-4 rounded-full border border-black/10"
                  />
                </div>
                <p className="mt-2.5 text-xs font-semibold text-[#1B1410]">
                  {preset.name}
                </p>
              </button>
            );
          })}
        </div>

        <div className="pt-3 border-t border-[#F3ECE2] flex flex-wrap items-center gap-4">
          <label
            htmlFor="custom-accent-color"
            className="text-xs font-semibold text-[#1B1410]"
          >
            Ou escolha uma cor personalizada:
          </label>
          <div className="inline-flex items-center gap-2.5 rounded-full bg-[#FAF6F0] border border-[#E8DFD3] px-3 py-1.5">
            <input
              id="custom-accent-color"
              type="color"
              value={content.theme.accentPrimary}
              onChange={(e) => {
                const hex = e.target.value;
                updateTheme({
                  accentPrimary: hex,
                  accentHover: darkenHex(hex, 26),
                });
              }}
              className="w-7 h-7 rounded-full border-0 cursor-pointer bg-transparent"
            />
            <span className="font-mono text-xs font-semibold uppercase text-[#1B1410]">
              {content.theme.accentPrimary}
            </span>
          </div>
        </div>
      </section>

      {/* Backup & Factory Reset */}
      <section className="rounded-2xl bg-[#FFFFFF] border border-[#E8DFD3] p-6 space-y-5">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#1B1410]">
            Backup &amp; Restauração
          </h2>
          <p className="text-xs text-[#66584F] mt-1">
            Exporte todas as configurações da página, produtos, fornadas e
            pedidos em JSON para manter cópia segura ou transferir entre
            navegadores.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="min-h-[44px] px-5 rounded-full bg-[#1B1410] hover:bg-accent-primary text-[#FAF6F0] text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" strokeWidth={1.6} />
            <span>Exportar Backup JSON</span>
          </button>

          <label className="min-h-[44px] px-5 rounded-full bg-[#F3ECE2] hover:bg-[#E8DFD3] text-[#1B1410] text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer">
            <Upload className="w-4 h-4 text-accent-primary" strokeWidth={1.6} />
            <span>Importar Backup JSON</span>
            <input
              type="file"
              accept="application/json"
              className="sr-only"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleImportFile(f);
              }}
            />
          </label>
        </div>

        <div className="pt-5 border-t border-[#F3ECE2]">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="min-h-[40px] px-4 rounded-full border border-red-200 bg-red-50/70 hover:bg-red-100 text-red-800 text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.6} />
              <span>Restaurar conteúdo padrão de fábrica</span>
            </button>
          ) : (
            <div className="rounded-2xl bg-red-50 border border-red-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-2.5 text-xs text-red-900">
                <AlertTriangle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" strokeWidth={1.8} />
                <span>
                  Isso restaurará todos os textos, produtos, fornadas, tema e
                  pedidos para o estado original da ELIAS. Deseja continuar?
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-3.5 py-2 rounded-full bg-[#FFFFFF] border border-red-200 text-xs font-semibold text-[#1B1410] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    resetAllToDefaults();
                    setConfirmReset(false);
                    pushToast({
                      title: 'Padrões de fábrica restaurados',
                      variant: 'info',
                    });
                  }}
                  className="px-4 py-2 rounded-full bg-red-700 hover:bg-red-800 text-[#FFFFFF] text-xs font-semibold cursor-pointer"
                >
                  Confirmar Reset
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
