import type {
  BakeSlot,
  CateringService,
  ClubPlan,
  FaqItem,
  FulfillmentMode,
  InstagramPost,
  Product,
  ReviewItem,
} from './bakery';

export type OrderStatus =
  | 'novo'
  | 'preparando'
  | 'pronto'
  | 'entregue'
  | 'cancelado';

export type QuoteStatus = 'novo' | 'em-contato' | 'fechado' | 'arquivado';

export type BakeOverrideStatus = 'auto' | 'baking-now' | 'sold-out';

export interface ManagedProduct extends Product {
  active: boolean;
}

export interface ManagedBakeSlot extends BakeSlot {
  manualStatus: BakeOverrideStatus;
}

export interface AnnouncementConfig {
  enabled: boolean;
  prefixText: string;
  suffixText: string;
}

export interface CommerceSettings {
  couponCode: string;
  couponDiscountPercent: number;
  freeDeliveryThreshold: number;
  deliveryFee: number;
  whatsappNumber: string;
}

export interface HeroContent {
  headlineBefore: string;
  headlineItalic: string;
  headlineAfter: string;
  subtitle: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  heroImage: string;
  ratingValue: string;
  reviewCountLabel: string;
  socialCaption: string;
}

export interface StoryContent {
  eyebrow: string;
  headlineBefore: string;
  headlineItalic: string;
  headlineAfter: string;
  paragraph1: string;
  paragraph2: string;
  quote: string;
  quoteAuthor: string;
  metrics: { value: string; label: string }[];
}

export interface LocationContent {
  brandName: string;
  subtitle: string;
  addressLine1: string;
  addressLine2: string;
  phoneDisplay: string;
  email: string;
  instagramHandle: string;
  instagramUrl: string;
  googleMapsUrl: string;
  hours: { days: string; time: string }[];
  amenities: string[];
}

export interface SectionVisibility {
  announcement: boolean;
  marquee: boolean;
  bento: boolean;
  bakeSchedule: boolean;
  menu: boolean;
  story: boolean;
  breadClub: boolean;
  catering: boolean;
  socialProof: boolean;
  faq: boolean;
  location: boolean;
}

export interface ThemeSettings {
  accentPrimary: string;
  accentHover: string;
  accentSecondary: string;
}

export interface SiteContentState {
  announcement: AnnouncementConfig;
  commerce: CommerceSettings;
  hero: HeroContent;
  marqueeItems: string[];
  products: ManagedProduct[];
  bakeSchedule: ManagedBakeSlot[];
  story: StoryContent;
  clubPlans: ClubPlan[];
  cateringServices: CateringService[];
  reviews: ReviewItem[];
  instagramPosts: InstagramPost[];
  faqItems: FaqItem[];
  location: LocationContent;
  visibility: SectionVisibility;
  theme: ThemeSettings;
}

export interface StoreOrderItem {
  productId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  prepOption: string;
  notes: string;
}

export interface StoreOrder {
  id: string;
  code: string;
  customerName: string;
  customerPhone: string;
  createdAt: string;
  status: OrderStatus;
  fulfillment: FulfillmentMode;
  addressOrPickup: string;
  items: StoreOrderItem[];
  couponCode: string | null;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
}

export interface QuoteRequest {
  id: string;
  createdAt: string;
  name: string;
  eventType: string;
  eventDate: string;
  guests: number;
  notes: string;
  status: QuoteStatus;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  subscribedAt: string;
  source: string;
}

export interface DailyMetricPoint {
  dayLabel: string;
  revenue: number;
  orders: number;
}

export type AdminTab =
  | 'dashboard'
  | 'orders'
  | 'products'
  | 'bakes'
  | 'page-editor'
  | 'leads'
  | 'settings';
