export type ProductCategory =
  | 'Todos'
  | 'Pães Artesanais'
  | 'Folhados & Confeitaria'
  | 'Cafeteria'
  | 'Salgados'
  | 'Cestas & Combos';

export type QuickFilterTag =
  | 'Mais Vendido'
  | 'Vegano'
  | 'Sem Lactose'
  | 'Quentinho';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export type AllergenType =
  | 'Contém Glúten'
  | 'Lactose'
  | 'Ovos'
  | 'Nozes & Sementes'
  | 'Opção Sem Lactose';

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'Todos'>;
  shortDescription: string;
  fullDescription: string;
  weight: string;
  price: number;
  image: string;
  tags: QuickFilterTag[];
  ingredients: string[];
  allergens: AllergenType[];
  pairingProductId: string;
  pairingText: string;
  prepOptions: string[];
  featuredRank: number;
  lowStockNotice?: string;
}

export interface CartItem {
  cartKey: string;
  productId: string;
  name: string;
  image: string;
  price: number;
  weight: string;
  quantity: number;
  prepOption: string;
  notes: string;
}

export type FulfillmentMode = 'retirada' | 'entrega';

export interface BakeSlot {
  id: string;
  hour: number;
  minute: number;
  timeLabel: string;
  title: string;
  itemsSummary: string;
  highlightProduct: string;
  productIds: string[];
}

export type BakeSlotState = 'baking-now' | 'next-up' | 'finished' | 'scheduled';

export interface ReviewItem {
  id: string;
  name: string;
  neighborhood: string;
  rating: number;
  favoriteProduct: string;
  quote: string;
  initials: string;
}

export interface InstagramPost {
  id: string;
  image: string;
  likes: number;
  caption: string;
  alt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ClubPlan {
  id: string;
  name: string;
  subtitle: string;
  priceWeekly: number;
  highlight?: boolean;
  badge?: string;
  items: string[];
  deliveryNote: string;
}

export interface CateringService {
  id: string;
  eventType: string;
  title: string;
  subtitle: string;
  description: string;
  startingLabel: string;
  image: string;
  highlights: string[];
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant?: 'success' | 'info' | 'warning';
}
