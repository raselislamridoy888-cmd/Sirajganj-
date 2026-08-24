export type Condition = 'new' | 'used' | 'reconditioned';

export type CategoryId =
  | 'all'
  | 'electronics'
  | 'tant_clothing'
  | 'vehicles'
  | 'cattle_dairy'
  | 'property'
  | 'agriculture'
  | 'home_furniture'
  | 'services';

export interface SirajganjArea {
  id: string;
  nameBn: string;
  nameEn: string;
  type: 'ward' | 'union' | 'landmark';
  popularFor?: string;
  lat?: number;
  lng?: number;
}

export interface User {
  id: string;
  name: string;
  username?: string;
  phone: string;
  email?: string;
  password?: string;
  locationArea: string; // Area ID or Name
  avatar: string;
  isVerified: boolean;
  memberSince: string;
  rating: number;
  totalReviews: number;
  badge?: 'verified_seller' | 'top_rated' | 'tant_artisan' | 'dairy_expert' | 'trusted_member';
  bio?: string;
}

export interface ProductReview {
  id: string;
  sellerId: string;
  productId?: string;
  reviewerId: string;
  reviewerName: string;
  reviewerAvatar: string;
  reviewerLocation: string;
  rating: number; // 1-5
  comment: string;
  createdAt: string;
}

export interface Product {
  id: string;
  title: string;
  titleEn?: string;
  category: CategoryId;
  price: number;
  isNegotiable: boolean;
  condition: Condition;
  images: string[];
  description: string;
  areaId: string;
  areaNameBn: string;
  areaNameEn: string;
  sellerId: string;
  sellerName: string;
  sellerPhone: string;
  sellerAvatar: string;
  sellerRating: number;
  sellerTotalReviews: number;
  isSellerVerified: boolean;
  isUrgent?: boolean;
  isFeatured?: boolean;
  isSold?: boolean;
  views: number;
  createdAt: string;
  tags?: string[];
  specifications?: { [key: string]: string };
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string;
  isOffer?: boolean;
  offerAmount?: number;
  offerStatus?: 'pending' | 'accepted' | 'rejected';
}

export interface Conversation {
  id: string;
  productId: string;
  productTitle: string;
  productPrice: number;
  productImage: string;
  sellerId: string;
  sellerName: string;
  sellerPhone: string;
  buyerId: string;
  buyerName: string;
  buyerPhone: string;
  unreadCount: number;
  lastMessage: string;
  lastTimestamp: string;
  messages: ChatMessage[];
}

export type PaymentMethod = 'bkash_online' | 'bkash_cash_on_delivery' | 'bkash_send_money';
export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  productId: string;
  productTitle: string;
  productPrice: number;
  productImage: string;
  sellerId: string;
  sellerName: string;
  sellerPhone: string;
  buyerId: string;
  buyerName: string;
  buyerPhone: string;
  buyerEmail?: string;
  deliveryAddress: string;
  deliveryAreaId: string;
  deliveryAreaName: string;
  quantity: number;
  subtotal: number;
  deliveryFee: number;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  bkashNumber?: string;
  bkashTrxId?: string;
  paymentStatus: 'paid' | 'advance_paid' | 'pending';
  orderStatus: OrderStatus;
  notes?: string;
  createdAt: string;
}

export interface FilterState {
  searchQuery: string;
  category: CategoryId;
  areaId: string;
  condition: 'all' | Condition;
  minPrice: number;
  maxPrice: number;
  sortBy: 'newest' | 'price_low' | 'price_high' | 'rating';
  urgentOnly: boolean;
  verifiedSellerOnly: boolean;
}
