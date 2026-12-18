import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { CartItem, FulfillmentMode, Product, ToastMessage } from '../types/bakery';
import {
  COUPON_DISCOUNT_RATE,
  DELIVERY_FEE,
  FREE_DELIVERY_THRESHOLD,
  VALID_COUPON_CODE,
} from '../utils/format';

interface CartContextValue {
  items: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  fulfillment: FulfillmentMode;
  setFulfillment: (mode: FulfillmentMode) => void;
  deliveryAddress: string;
  setDeliveryAddress: (addr: string) => void;
  pickupTime: string;
  setPickupTime: (time: string) => void;
  couponApplied: boolean;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  addItem: (
    product: Product,
    options?: { quantity?: number; prepOption?: string; notes?: string; silent?: boolean }
  ) => void;
  incrementProductQuick: (product: Product) => void;
  decrementProductQuick: (productId: string) => void;
  updateItemQuantity: (cartKey: string, delta: number) => void;
  removeItem: (cartKey: string) => void;
  clearCart: () => void;
  getProductTotalQuantity: (productId: string) => number;
  totalItemsCount: number;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  amountToFreeDelivery: number;
  freeDeliveryProgress: number;
  toasts: ToastMessage[];
  pushToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
}

const STORAGE_KEY = 'elias-padaria-cart-v1';

const CartContext = createContext<CartContextValue | null>(null);

function makeCartKey(productId: string, prepOption: string, notes: string): string {
  return `${productId}__${prepOption.trim()}__${notes.trim().toLowerCase()}`;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage access errors in private browsing
    }
    return [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [fulfillment, setFulfillment] = useState<FulfillmentMode>('retirada');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [pickupTime, setPickupTime] = useState('O quanto antes (20 min)');
  const [couponApplied, setCouponApplied] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (toast: Omit<ToastMessage, 'id'>) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { ...toast, id }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3600);
    },
    []
  );

  const addItem = useCallback(
    (
      product: Product,
      options?: { quantity?: number; prepOption?: string; notes?: string; silent?: boolean }
    ) => {
      const qty = Math.max(1, options?.quantity ?? 1);
      const prepOption = options?.prepOption ?? product.prepOptions[0] ?? '';
      const notes = options?.notes ?? '';
      const cartKey = makeCartKey(product.id, prepOption, notes);

      setItems((prev) => {
        const existingIndex = prev.findIndex((item) => item.cartKey === cartKey);
        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + qty,
          };
          return updated;
        }
        return [
          ...prev,
          {
            cartKey,
            productId: product.id,
            name: product.name,
            image: product.image,
            price: product.price,
            weight: product.weight,
            quantity: qty,
            prepOption,
            notes,
          },
        ];
      });

      if (!options?.silent) {
        pushToast({
          title: 'Adicionado ao seu pedido',
          description: `${qty}x ${product.name}`,
          variant: 'success',
        });
      }
    },
    [pushToast]
  );

  const incrementProductQuick = useCallback(
    (product: Product) => {
      addItem(product, { quantity: 1 });
    },
    [addItem]
  );

  const decrementProductQuick = useCallback(
    (productId: string) => {
      setItems((prev) => {
        // Prefer decrementing the last matching entry for this product
        const idx = [...prev].reverse().findIndex((item) => item.productId === productId);
        if (idx === -1) return prev;
        const realIdx = prev.length - 1 - idx;
        const target = prev[realIdx];
        if (target.quantity <= 1) {
          return prev.filter((_, i) => i !== realIdx);
        }
        const next = [...prev];
        next[realIdx] = { ...target, quantity: target.quantity - 1 };
        return next;
      });
    },
    []
  );

  const updateItemQuantity = useCallback(
    (cartKey: string, delta: number) => {
      setItems((prev) => {
        const idx = prev.findIndex((item) => item.cartKey === cartKey);
        if (idx === -1) return prev;
        const current = prev[idx];
        const nextQty = current.quantity + delta;
        if (nextQty <= 0) {
          pushToast({
            title: 'Item removido do pedido',
            description: current.name,
            variant: 'info',
          });
          return prev.filter((item) => item.cartKey !== cartKey);
        }
        const next = [...prev];
        next[idx] = { ...current, quantity: nextQty };
        return next;
      });
    },
    [pushToast]
  );

  const removeItem = useCallback(
    (cartKey: string) => {
      setItems((prev) => {
        const target = prev.find((item) => item.cartKey === cartKey);
        if (target) {
          pushToast({
            title: 'Item removido do pedido',
            description: target.name,
            variant: 'info',
          });
        }
        return prev.filter((item) => item.cartKey !== cartKey);
      });
    },
    [pushToast]
  );

  const clearCart = useCallback(() => {
    setItems([]);
    setCouponApplied(false);
  }, []);

  const applyCoupon = useCallback(
    (rawCode: string): { ok: boolean; message: string } => {
      const normalized = rawCode.trim().toUpperCase();
      if (!normalized) {
        return { ok: false, message: 'Digite um cupom antes de aplicar.' };
      }
      if (normalized === VALID_COUPON_CODE) {
        setCouponApplied(true);
        pushToast({
          title: 'Cupom ELIAS10 aplicado!',
          description: 'Você ganhou 10% de desconto no seu pedido.',
          variant: 'success',
        });
        return { ok: true, message: 'Cupom ELIAS10 ativo (10% OFF).' };
      }
      return {
        ok: false,
        message: 'Cupom não encontrado. Experimente o código ELIAS10.',
      };
    },
    [pushToast]
  );

  const removeCoupon = useCallback(() => {
    setCouponApplied(false);
    pushToast({
      title: 'Cupom removido',
      variant: 'info',
    });
  }, [pushToast]);

  const getProductTotalQuantity = useCallback(
    (productId: string) =>
      items
        .filter((item) => item.productId === productId)
        .reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const totalItemsCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const discount = useMemo(
    () => (couponApplied ? subtotal * COUPON_DISCOUNT_RATE : 0),
    [couponApplied, subtotal]
  );

  const subtotalAfterDiscount = Math.max(0, subtotal - discount);

  const deliveryFee = useMemo(() => {
    if (fulfillment === 'retirada' || subtotal === 0) return 0;
    return subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  }, [fulfillment, subtotal]);

  const total = subtotalAfterDiscount + deliveryFee;

  const amountToFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const freeDeliveryProgress = Math.min(
    100,
    (subtotal / FREE_DELIVERY_THRESHOLD) * 100
  );

  const value: CartContextValue = {
    items,
    isCartOpen,
    setIsCartOpen,
    fulfillment,
    setFulfillment,
    deliveryAddress,
    setDeliveryAddress,
    pickupTime,
    setPickupTime,
    couponApplied,
    applyCoupon,
    removeCoupon,
    addItem,
    incrementProductQuick,
    decrementProductQuick,
    updateItemQuantity,
    removeItem,
    clearCart,
    getProductTotalQuantity,
    totalItemsCount,
    subtotal,
    discount,
    deliveryFee,
    total,
    amountToFreeDelivery,
    freeDeliveryProgress,
    toasts,
    pushToast,
    dismissToast,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
