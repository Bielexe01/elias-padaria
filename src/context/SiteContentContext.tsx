import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_SITE_CONTENT,
  SEED_ORDERS,
  SEED_QUOTES,
  SEED_SUBSCRIBERS,
} from '../data/adminSeedData';
import type {
  AnnouncementConfig,
  CommerceSettings,
  HeroContent,
  LocationContent,
  ManagedBakeSlot,
  ManagedProduct,
  NewsletterSubscriber,
  OrderStatus,
  QuoteRequest,
  QuoteStatus,
  SectionVisibility,
  SiteContentState,
  StoreOrder,
  StoryContent,
  ThemeSettings,
} from '../types/admin';
import type { ClubPlan, FaqItem, ReviewItem } from '../types/bakery';

const CONTENT_STORAGE_KEY = 'elias-cms-content-v1';
const ORDERS_STORAGE_KEY = 'elias-cms-orders-v1';
const QUOTES_STORAGE_KEY = 'elias-cms-quotes-v1';
const SUBSCRIBERS_STORAGE_KEY = 'elias-cms-subscribers-v1';

interface SiteContentContextValue {
  content: SiteContentState;
  orders: StoreOrder[];
  quotes: QuoteRequest[];
  subscribers: NewsletterSubscriber[];
  lastSavedAt: string | null;
  updateAnnouncement: (patch: Partial<AnnouncementConfig>) => void;
  updateCommerce: (patch: Partial<CommerceSettings>) => void;
  updateHero: (patch: Partial<HeroContent>) => void;
  updateMarqueeItems: (items: string[]) => void;
  updateStory: (patch: Partial<StoryContent>) => void;
  updateLocation: (patch: Partial<LocationContent>) => void;
  updateVisibility: (patch: Partial<SectionVisibility>) => void;
  updateTheme: (patch: Partial<ThemeSettings>) => void;
  saveProduct: (product: ManagedProduct) => void;
  deleteProduct: (productId: string) => void;
  toggleProductActive: (productId: string) => void;
  saveBakeSlots: (slots: ManagedBakeSlot[]) => void;
  saveClubPlans: (plans: ClubPlan[]) => void;
  saveReviews: (reviews: ReviewItem[]) => void;
  saveFaqItems: (items: FaqItem[]) => void;
  recordOrder: (order: Omit<StoreOrder, 'id' | 'code' | 'createdAt' | 'status'>) => StoreOrder;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  recordQuote: (quote: Omit<QuoteRequest, 'id' | 'createdAt' | 'status'>) => QuoteRequest;
  updateQuoteStatus: (quoteId: string, status: QuoteStatus) => void;
  recordSubscriber: (email: string, source?: string) => boolean;
  removeSubscriber: (id: string) => void;
  exportBackupJson: () => string;
  importBackupJson: (raw: string) => { ok: boolean; message: string };
  resetAllToDefaults: () => void;
}

const SiteContentContext = createContext<SiteContentContextValue | null>(null);

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return parsed as T;
    }
  } catch {
    // Fallback cleanly if storage is unavailable or malformed
  }
  return fallback;
}

function mergeContentWithDefaults(saved: Partial<SiteContentState>): SiteContentState {
  return {
    ...INITIAL_SITE_CONTENT,
    ...saved,
    announcement: { ...INITIAL_SITE_CONTENT.announcement, ...(saved.announcement ?? {}) },
    commerce: { ...INITIAL_SITE_CONTENT.commerce, ...(saved.commerce ?? {}) },
    hero: { ...INITIAL_SITE_CONTENT.hero, ...(saved.hero ?? {}) },
    story: { ...INITIAL_SITE_CONTENT.story, ...(saved.story ?? {}) },
    location: { ...INITIAL_SITE_CONTENT.location, ...(saved.location ?? {}) },
    visibility: { ...INITIAL_SITE_CONTENT.visibility, ...(saved.visibility ?? {}) },
    theme: { ...INITIAL_SITE_CONTENT.theme, ...(saved.theme ?? {}) },
    products:
      Array.isArray(saved.products) && saved.products.length > 0
        ? saved.products
        : INITIAL_SITE_CONTENT.products,
    bakeSchedule:
      Array.isArray(saved.bakeSchedule) && saved.bakeSchedule.length > 0
        ? saved.bakeSchedule
        : INITIAL_SITE_CONTENT.bakeSchedule,
    marqueeItems:
      Array.isArray(saved.marqueeItems) && saved.marqueeItems.length > 0
        ? saved.marqueeItems
        : INITIAL_SITE_CONTENT.marqueeItems,
    clubPlans:
      Array.isArray(saved.clubPlans) && saved.clubPlans.length > 0
        ? saved.clubPlans
        : INITIAL_SITE_CONTENT.clubPlans,
    reviews:
      Array.isArray(saved.reviews) && saved.reviews.length > 0
        ? saved.reviews
        : INITIAL_SITE_CONTENT.reviews,
    faqItems:
      Array.isArray(saved.faqItems) && saved.faqItems.length > 0
        ? saved.faqItems
        : INITIAL_SITE_CONTENT.faqItems,
  };
}

function nowTimeStamp(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `Hoje · ${hh}:${mm}`;
}

export function SiteContentProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<SiteContentState>(() =>
    mergeContentWithDefaults(loadJson<Partial<SiteContentState>>(CONTENT_STORAGE_KEY, {}))
  );
  const [orders, setOrders] = useState<StoreOrder[]>(() =>
    loadJson<StoreOrder[]>(ORDERS_STORAGE_KEY, SEED_ORDERS)
  );
  const [quotes, setQuotes] = useState<QuoteRequest[]>(() =>
    loadJson<QuoteRequest[]>(QUOTES_STORAGE_KEY, SEED_QUOTES)
  );
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>(() =>
    loadJson<NewsletterSubscriber[]>(SUBSCRIBERS_STORAGE_KEY, SEED_SUBSCRIBERS)
  );
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

  // Sync dynamic theme tokens to document root
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--color-accent-primary', content.theme.accentPrimary);
    root.style.setProperty('--color-accent-hover', content.theme.accentHover);
    root.style.setProperty('--color-accent-secondary', content.theme.accentSecondary);
  }, [content.theme]);

  // Persist changes to localStorage
  const persistContent = useCallback((next: SiteContentState) => {
    try {
      window.localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(next));
      setLastSavedAt(nowTimeStamp());
    } catch {
      // Ignore quota errors
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(QUOTES_STORAGE_KEY, JSON.stringify(quotes));
    } catch {
      // Ignore storage errors
    }
  }, [quotes]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SUBSCRIBERS_STORAGE_KEY, JSON.stringify(subscribers));
    } catch {
      // Ignore storage errors
    }
  }, [subscribers]);

  // Cross-tab real-time synchronization (edit in /admin, storefront updates live!)
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === CONTENT_STORAGE_KEY && e.newValue) {
        try {
          setContent(mergeContentWithDefaults(JSON.parse(e.newValue)));
        } catch {
          // ignore
        }
      } else if (e.key === ORDERS_STORAGE_KEY && e.newValue) {
        try {
          setOrders(JSON.parse(e.newValue));
        } catch {
          // ignore
        }
      } else if (e.key === QUOTES_STORAGE_KEY && e.newValue) {
        try {
          setQuotes(JSON.parse(e.newValue));
        } catch {
          // ignore
        }
      } else if (e.key === SUBSCRIBERS_STORAGE_KEY && e.newValue) {
        try {
          setSubscribers(JSON.parse(e.newValue));
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const mutateContent = useCallback(
    (updater: (prev: SiteContentState) => SiteContentState) => {
      setContent((prev) => {
        const next = updater(prev);
        persistContent(next);
        return next;
      });
    },
    [persistContent]
  );

  const updateAnnouncement = useCallback(
    (patch: Partial<AnnouncementConfig>) =>
      mutateContent((prev) => ({
        ...prev,
        announcement: { ...prev.announcement, ...patch },
      })),
    [mutateContent]
  );

  const updateCommerce = useCallback(
    (patch: Partial<CommerceSettings>) =>
      mutateContent((prev) => ({
        ...prev,
        commerce: { ...prev.commerce, ...patch },
      })),
    [mutateContent]
  );

  const updateHero = useCallback(
    (patch: Partial<HeroContent>) =>
      mutateContent((prev) => ({
        ...prev,
        hero: { ...prev.hero, ...patch },
      })),
    [mutateContent]
  );

  const updateMarqueeItems = useCallback(
    (items: string[]) =>
      mutateContent((prev) => ({
        ...prev,
        marqueeItems: items.filter((s) => s.trim().length > 0),
      })),
    [mutateContent]
  );

  const updateStory = useCallback(
    (patch: Partial<StoryContent>) =>
      mutateContent((prev) => ({
        ...prev,
        story: { ...prev.story, ...patch },
      })),
    [mutateContent]
  );

  const updateLocation = useCallback(
    (patch: Partial<LocationContent>) =>
      mutateContent((prev) => ({
        ...prev,
        location: { ...prev.location, ...patch },
      })),
    [mutateContent]
  );

  const updateVisibility = useCallback(
    (patch: Partial<SectionVisibility>) =>
      mutateContent((prev) => ({
        ...prev,
        visibility: { ...prev.visibility, ...patch },
      })),
    [mutateContent]
  );

  const updateTheme = useCallback(
    (patch: Partial<ThemeSettings>) =>
      mutateContent((prev) => ({
        ...prev,
        theme: { ...prev.theme, ...patch },
      })),
    [mutateContent]
  );

  const saveProduct = useCallback(
    (product: ManagedProduct) =>
      mutateContent((prev) => {
        const exists = prev.products.some((p) => p.id === product.id);
        return {
          ...prev,
          products: exists
            ? prev.products.map((p) => (p.id === product.id ? product : p))
            : [product, ...prev.products],
        };
      }),
    [mutateContent]
  );

  const deleteProduct = useCallback(
    (productId: string) =>
      mutateContent((prev) => ({
        ...prev,
        products: prev.products.filter((p) => p.id !== productId),
      })),
    [mutateContent]
  );

  const toggleProductActive = useCallback(
    (productId: string) =>
      mutateContent((prev) => ({
        ...prev,
        products: prev.products.map((p) =>
          p.id === productId ? { ...p, active: !p.active } : p
        ),
      })),
    [mutateContent]
  );

  const saveBakeSlots = useCallback(
    (slots: ManagedBakeSlot[]) =>
      mutateContent((prev) => ({
        ...prev,
        bakeSchedule: slots,
      })),
    [mutateContent]
  );

  const saveClubPlans = useCallback(
    (plans: ClubPlan[]) =>
      mutateContent((prev) => ({
        ...prev,
        clubPlans: plans,
      })),
    [mutateContent]
  );

  const saveReviews = useCallback(
    (reviews: ReviewItem[]) =>
      mutateContent((prev) => ({
        ...prev,
        reviews,
      })),
    [mutateContent]
  );

  const saveFaqItems = useCallback(
    (faqItems: FaqItem[]) =>
      mutateContent((prev) => ({
        ...prev,
        faqItems,
      })),
    [mutateContent]
  );

  const recordOrder = useCallback(
    (order: Omit<StoreOrder, 'id' | 'code' | 'createdAt' | 'status'>): StoreOrder => {
      const num = 1049 + Math.floor(Math.random() * 900);
      const created: StoreOrder = {
        ...order,
        id: `ord-${Date.now()}`,
        code: `#EL-${num}`,
        createdAt: nowTimeStamp(),
        status: 'novo',
      };
      setOrders((prev) => [created, ...prev]);
      return created;
    },
    []
  );

  const updateOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  }, []);

  const recordQuote = useCallback(
    (quote: Omit<QuoteRequest, 'id' | 'createdAt' | 'status'>): QuoteRequest => {
      const created: QuoteRequest = {
        ...quote,
        id: `qt-${Date.now()}`,
        createdAt: nowTimeStamp(),
        status: 'novo',
      };
      setQuotes((prev) => [created, ...prev]);
      return created;
    },
    []
  );

  const updateQuoteStatus = useCallback((quoteId: string, status: QuoteStatus) => {
    setQuotes((prev) =>
      prev.map((q) => (q.id === quoteId ? { ...q, status } : q))
    );
  }, []);

  const recordSubscriber = useCallback((email: string, source = 'Rodapé da Loja') => {
    const normalized = email.trim().toLowerCase();
    let added = false;
    setSubscribers((prev) => {
      if (prev.some((s) => s.email.toLowerCase() === normalized)) {
        return prev;
      }
      added = true;
      const today = new Date().toLocaleDateString('pt-BR');
      return [
        {
          id: `sub-${Date.now()}`,
          email: normalized,
          subscribedAt: today,
          source,
        },
        ...prev,
      ];
    });
    return added;
  }, []);

  const removeSubscriber = useCallback((id: string) => {
    setSubscribers((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const exportBackupJson = useCallback(() => {
    return JSON.stringify(
      {
        version: 1,
        exportedAt: new Date().toISOString(),
        content,
        orders,
        quotes,
        subscribers,
      },
      null,
      2
    );
  }, [content, orders, quotes, subscribers]);

  const importBackupJson = useCallback(
    (raw: string): { ok: boolean; message: string } => {
      try {
        const parsed = JSON.parse(raw);
        const incomingContent = parsed.content ?? parsed;
        if (!incomingContent || !incomingContent.hero || !incomingContent.products) {
          return {
            ok: false,
            message: 'Arquivo JSON inválido. Use um backup exportado pela ELIAS.',
          };
        }
        const merged = mergeContentWithDefaults(incomingContent);
        setContent(merged);
        persistContent(merged);
        if (Array.isArray(parsed.orders)) setOrders(parsed.orders);
        if (Array.isArray(parsed.quotes)) setQuotes(parsed.quotes);
        if (Array.isArray(parsed.subscribers)) setSubscribers(parsed.subscribers);
        return {
          ok: true,
          message: 'Backup restaurado com sucesso na loja e no painel.',
        };
      } catch {
        return {
          ok: false,
          message: 'Não foi possível ler o JSON. Verifique a formatação do arquivo.',
        };
      }
    },
    [persistContent]
  );

  const resetAllToDefaults = useCallback(() => {
    setContent(INITIAL_SITE_CONTENT);
    setOrders(SEED_ORDERS);
    setQuotes(SEED_QUOTES);
    setSubscribers(SEED_SUBSCRIBERS);
    try {
      window.localStorage.removeItem(CONTENT_STORAGE_KEY);
      window.localStorage.removeItem(ORDERS_STORAGE_KEY);
      window.localStorage.removeItem(QUOTES_STORAGE_KEY);
      window.localStorage.removeItem(SUBSCRIBERS_STORAGE_KEY);
    } catch {
      // ignore
    }
    setLastSavedAt(nowTimeStamp());
  }, []);

  const value = useMemo<SiteContentContextValue>(
    () => ({
      content,
      orders,
      quotes,
      subscribers,
      lastSavedAt,
      updateAnnouncement,
      updateCommerce,
      updateHero,
      updateMarqueeItems,
      updateStory,
      updateLocation,
      updateVisibility,
      updateTheme,
      saveProduct,
      deleteProduct,
      toggleProductActive,
      saveBakeSlots,
      saveClubPlans,
      saveReviews,
      saveFaqItems,
      recordOrder,
      updateOrderStatus,
      recordQuote,
      updateQuoteStatus,
      recordSubscriber,
      removeSubscriber,
      exportBackupJson,
      importBackupJson,
      resetAllToDefaults,
    }),
    [
      content,
      orders,
      quotes,
      subscribers,
      lastSavedAt,
      updateAnnouncement,
      updateCommerce,
      updateHero,
      updateMarqueeItems,
      updateStory,
      updateLocation,
      updateVisibility,
      updateTheme,
      saveProduct,
      deleteProduct,
      toggleProductActive,
      saveBakeSlots,
      saveClubPlans,
      saveReviews,
      saveFaqItems,
      recordOrder,
      updateOrderStatus,
      recordQuote,
      updateQuoteStatus,
      recordSubscriber,
      removeSubscriber,
      exportBackupJson,
      importBackupJson,
      resetAllToDefaults,
    ]
  );

  return (
    <SiteContentContext.Provider value={value}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent(): SiteContentContextValue {
  const ctx = useContext(SiteContentContext);
  if (!ctx) {
    throw new Error('useSiteContent must be used within SiteContentProvider');
  }
  return ctx;
}
