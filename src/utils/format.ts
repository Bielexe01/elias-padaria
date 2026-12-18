import type { BakeSlot, BakeSlotState, CartItem, FulfillmentMode } from '../types/bakery';

export const WHATSAPP_NUMBER = '5511987654321';
export const FREE_DELIVERY_THRESHOLD = 80;
export const DELIVERY_FEE = 9.9;
export const VALID_COUPON_CODE = 'ELIAS10';
export const COUPON_DISCOUNT_RATE = 0.1;

export function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function padTwo(num: number): string {
  return String(Math.max(0, Math.floor(num))).padStart(2, '0');
}

export function isBakeryOpen(now: Date): boolean {
  const day = now.getDay();
  const minutes = now.getHours() * 60 + now.getMinutes();

  if (day === 0) {
    // Domingo: 07:30 às 18:00
    return minutes >= 7 * 60 + 30 && minutes < 18 * 60;
  }
  if (day === 6) {
    // Sábado: 07:00 às 19:30
    return minutes >= 7 * 60 && minutes < 19 * 60 + 30;
  }
  // Segunda a Sexta: 06:30 às 20:00
  return minutes >= 6 * 60 + 30 && minutes < 20 * 60;
}

export interface LiveOvenSummary {
  nextSlot: BakeSlot;
  secondsUntilNext: number;
  activeSlot: BakeSlot | null;
  slotStates: Record<string, BakeSlotState>;
  isNextTomorrow: boolean;
}

export function computeLiveOvenSummary(slots: BakeSlot[], now: Date): LiveOvenSummary {
  const nowSeconds =
    now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();

  const slotStates: Record<string, BakeSlotState> = {};
  let activeSlot: BakeSlot | null = null;
  let nextSlot: BakeSlot | null = null;
  let secondsUntilNext = 0;
  let isNextTomorrow = false;

  // Consider a bake "Saindo agora" for 35 minutes from its scheduled time
  const activeWindowSeconds = 35 * 60;

  for (const slot of slots) {
    const slotSec = slot.hour * 3600 + slot.minute * 60;
    const diff = nowSeconds - slotSec;

    if (diff >= 0 && diff <= activeWindowSeconds) {
      slotStates[slot.id] = 'baking-now';
      activeSlot = slot;
    } else if (nowSeconds < slotSec) {
      if (!nextSlot) {
        nextSlot = slot;
        secondsUntilNext = slotSec - nowSeconds;
        slotStates[slot.id] = 'next-up';
      } else {
        slotStates[slot.id] = 'scheduled';
      }
    } else {
      slotStates[slot.id] = 'finished';
    }
  }

  // If all bakes for today have passed, next bake is tomorrow's 07:00 slot
  if (!nextSlot) {
    nextSlot = slots[0];
    isNextTomorrow = true;
    const firstSlotSec = nextSlot.hour * 3600 + nextSlot.minute * 60;
    secondsUntilNext = 24 * 3600 - nowSeconds + firstSlotSec;
    if (!activeSlot) {
      slotStates[nextSlot.id] = 'next-up';
    }
  }

  return {
    nextSlot,
    secondsUntilNext,
    activeSlot,
    slotStates,
    isNextTomorrow,
  };
}

export function formatCountdown(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  return `${padTwo(hours)}:${padTwo(minutes)}:${padTwo(seconds)}`;
}

export function buildWhatsAppOrderUrl(params: {
  items: CartItem[];
  fulfillment: FulfillmentMode;
  address: string;
  pickupTime: string;
  couponApplied: boolean;
  couponCode?: string;
  couponDiscountPercent?: number;
  whatsappNumber?: string;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
}): string {
  const activeCoupon = params.couponCode || VALID_COUPON_CODE;
  const activePercent = params.couponDiscountPercent ?? 10;
  const targetPhone = params.whatsappNumber || WHATSAPP_NUMBER;

  const lines: string[] = [
    'Olá, Padaria ELIAS! Gostaria de fazer o seguinte pedido:',
    '',
    '*ITENS DO PEDIDO*',
  ];

  params.items.forEach((item) => {
    const itemTotal = formatBRL(item.price * item.quantity);
    lines.push(`• ${item.quantity}x ${item.name} (${item.weight}) : ${itemTotal}`);
    if (item.prepOption) {
      lines.push(`  Preparo: ${item.prepOption}`);
    }
    if (item.notes.trim()) {
      lines.push(`  Obs: ${item.notes.trim()}`);
    }
  });

  lines.push('');
  lines.push('*MODALIDADE*');
  if (params.fulfillment === 'entrega') {
    lines.push('• Entrega em domicílio');
    lines.push(`• Endereço / Bairro: ${params.address.trim()}`);
  } else {
    lines.push('• Retirada na Padaria ELIAS');
    lines.push(`• Horário preferido: ${params.pickupTime}`);
  }

  lines.push('');
  lines.push('*RESUMO FINANCEIRO*');
  lines.push(`Subtotal: ${formatBRL(params.subtotal)}`);
  if (params.couponApplied) {
    lines.push(`Cupom ${activeCoupon} (-${activePercent}%): -${formatBRL(params.discount)}`);
  }
  lines.push(
    `Entrega: ${params.deliveryFee === 0 ? 'Grátis' : formatBRL(params.deliveryFee)}`
  );
  lines.push(`*Total: ${formatBRL(params.total)}*`);

  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${targetPhone}?text=${text}`;
}

export function buildWhatsAppQuoteUrl(params: {
  name: string;
  eventType: string;
  date: string;
  guests: string;
  notes: string;
  whatsappNumber?: string;
}): string {
  const formattedDate = params.date
    ? params.date.split('-').reverse().join('/')
    : 'A definir';
  const targetPhone = params.whatsappNumber || WHATSAPP_NUMBER;

  const lines = [
    'Olá, equipe ELIAS! Gostaria de solicitar um orçamento personalizado:',
    '',
    `• Nome: ${params.name.trim()}`,
    `• Tipo de encomenda: ${params.eventType}`,
    `• Data desejada: ${formattedDate}`,
    `• Quantidade estimada: ${params.guests} pessoas`,
  ];

  if (params.notes.trim()) {
    lines.push(`• Observações: ${params.notes.trim()}`);
  }

  return `https://wa.me/${targetPhone}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildWhatsAppClubUrl(
  planName: string,
  weeklyPrice: number,
  preferredDay: string,
  whatsappNumber?: string
): string {
  const targetPhone = whatsappNumber || WHATSAPP_NUMBER;
  const message = [
    'Olá, Padaria ELIAS! Quero assinar o Clube do Pão:',
    '',
    `• Plano escolhido: ${planName} (${formatBRL(weeklyPrice)}/semana)`,
    `• Dia preferido de entrega: ${preferredDay}`,
    '',
    'Pode me enviar os próximos passos para ativar minha assinatura?',
  ].join('\n');

  return `https://wa.me/${targetPhone}?text=${encodeURIComponent(message)}`;
}
