import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Product,
  User,
  ProductReview,
  Conversation,
  FilterState,
  CategoryId,
  Condition,
  ChatMessage,
  Order,
  PaymentMethod,
  OrderStatus
} from '../types';
import {
  INITIAL_PRODUCTS,
  INITIAL_USERS,
  INITIAL_REVIEWS,
  INITIAL_CONVERSATIONS,
  SIRAJGANJ_AREAS
} from '../data/sirajganjData';

export interface RegisterUserData {
  name: string;
  username?: string;
  email?: string;
  phone: string;
  password?: string;
  areaId: string;
  isNidVerified?: boolean;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  user?: User;
}

export interface PlaceOrderInput {
  productId: string;
  productTitle: string;
  productPrice: number;
  productImage: string;
  sellerId: string;
  sellerName: string;
  sellerPhone: string;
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
  notes?: string;
}

interface AppContextType {
  // Theme & Language
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  lang: 'bn' | 'en';
  setLang: (lang: 'bn' | 'en') => void;

  // Auth & Users
  currentUser: User;
  allUsers: User[];
  setCurrentUser: (user: User) => void;
  switchUser: (userId: string) => void;
  registerUser: (
    nameOrData: string | RegisterUserData,
    phone?: string,
    areaId?: string,
    isNidVerified?: boolean,
    email?: string,
    password?: string,
    username?: string
  ) => User;
  loginUser: (identifier: string, password?: string) => AuthResponse;
  logoutUser: () => void;

  // Products
  products: Product[];
  addProduct: (productData: Omit<Product, 'id' | 'views' | 'createdAt' | 'sellerId' | 'sellerName' | 'sellerPhone' | 'sellerAvatar' | 'sellerRating' | 'sellerTotalReviews' | 'isSellerVerified'>) => Product;
  deleteProduct: (productId: string) => void;
  markAsSold: (productId: string) => void;
  incrementViews: (productId: string) => void;

  // bKash Orders
  orders: Order[];
  activeBkashOrderProduct: Product | null;
  setActiveBkashOrderProduct: (prod: Product | null) => void;
  openBkashOrder: (prod: Product) => void;
  placeOrder: (orderInput: PlaceOrderInput) => Order;
  cancelOrder: (orderId: string) => void;
  isOrdersModalOpen: boolean;
  setIsOrdersModalOpen: (open: boolean) => void;

  // Bookmarks / Saved
  savedProductIds: string[];
  toggleSaveProduct: (productId: string) => void;
  isProductSaved: (productId: string) => boolean;

  // Reviews
  reviews: ProductReview[];
  addReview: (sellerId: string, rating: number, comment: string) => void;
  getSellerReviews: (sellerId: string) => ProductReview[];

  // Conversations & Chat
  conversations: Conversation[];
  activeConversationId: string | null;
  setActiveConversationId: (id: string | null) => void;
  startOrOpenChat: (product: Product) => void;
  sendMessage: (conversationId: string, text: string, isOffer?: boolean, offerAmount?: number) => void;
  respondToOffer: (conversationId: string, messageId: string, status: 'accepted' | 'rejected') => void;
  totalUnreadChatCount: number;

  // Filters & Search
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  setCategory: (cat: CategoryId) => void;
  setArea: (areaId: string) => void;
  setSearchQuery: (query: string) => void;

  // Modals
  activeProductModal: Product | null;
  setActiveProductModal: (prod: Product | null) => void;
  isPostAdOpen: boolean;
  setIsPostAdOpen: (open: boolean) => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  isChatDrawerOpen: boolean;
  setIsChatDrawerOpen: (open: boolean) => void;
  viewingSellerProfile: User | null;
  setViewingSellerProfile: (seller: User | null) => void;
  isSafetyModalOpen: boolean;
  setIsSafetyModalOpen: (open: boolean) => void;
  isLocationRadarOpen: boolean;
  setIsLocationRadarOpen: (open: boolean) => void;
  isCategoryDrawerOpen: boolean;
  setIsCategoryDrawerOpen: (open: boolean) => void;
}

const defaultFilters: FilterState = {
  searchQuery: '',
  category: 'all',
  areaId: 'all',
  condition: 'all',
  minPrice: 0,
  maxPrice: 300000,
  sortBy: 'newest',
  urgentOnly: false,
  verifiedSellerOnly: false,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Theme state
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('sirajganj_theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return 'light'; // Default elegant light mode for marketplace
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('sirajganj_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  // Language state
  const [lang, setLang] = useState<'bn' | 'en'>('bn');

  // Users state
  const [allUsers, setAllUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('sirajganj_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [currentUser, setCurrentUser] = useState<User>(() => {
    const savedId = localStorage.getItem('sirajganj_current_user_id');
    if (savedId) {
      const found = allUsers.find(u => u.id === savedId);
      if (found) return found;
    }
    return INITIAL_USERS[0];
  });

  useEffect(() => {
    localStorage.setItem('sirajganj_users', JSON.stringify(allUsers));
  }, [allUsers]);

  useEffect(() => {
    localStorage.setItem('sirajganj_current_user_id', currentUser.id);
  }, [currentUser]);

  // Products state with automatic merge of new initial products
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('sirajganj_products');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const existingIds = new Set(parsed.map((p: Product) => p.id));
          const missing = INITIAL_PRODUCTS.filter(p => !existingIds.has(p.id));
          return [...parsed, ...missing];
        }
      } catch (e) {
        return INITIAL_PRODUCTS;
      }
    }
    return INITIAL_PRODUCTS;
  });

  useEffect(() => {
    localStorage.setItem('sirajganj_products', JSON.stringify(products));
  }, [products]);

  // Orders State (bKash & COD)
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('sirajganj_orders');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // fallback
      }
    }
    return [
      {
        id: 'SJ-BK-1082',
        productId: 'prod_1',
        productTitle: 'খাঁটি সিরাজগঞ্জের প্রিমিয়াম তসর সিল্ক জামদানি শাড়ি (হাতে বোনা)',
        productPrice: 3850,
        productImage: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&auto=format&fit=crop&q=80',
        sellerId: 'user_khadija',
        sellerName: 'মোসাঃ খাদিজা বেগম (তাঁত কুটির)',
        sellerPhone: '01823-456789',
        buyerId: 'user_rasel',
        buyerName: 'রাসেল আহমেদ',
        buyerPhone: '01712-345678',
        buyerEmail: 'rasel.sirajganj@gmail.com',
        deliveryAddress: 'বাসা #১২, লেন ৪, এস এস রোড, সিরাজগঞ্জ সদর',
        deliveryAreaId: 'ss_road',
        deliveryAreaName: 'এস এস রোড (সদর বাজার)',
        quantity: 1,
        subtotal: 3850,
        deliveryFee: 0,
        totalAmount: 3850,
        paymentMethod: 'bkash_online',
        bkashNumber: '01712-345678',
        bkashTrxId: 'BKH98234XZ1',
        paymentStatus: 'paid',
        orderStatus: 'confirmed',
        notes: 'জরুরি উপহারের জন্য কাল সন্ধ্যার মধ্যে পৌঁছাবেন।',
        createdAt: 'আজ সকাল ১১:২০'
      },
      {
        id: 'SJ-BK-1049',
        productId: 'prod_3',
        productTitle: 'শিয়ালকোল খামারের ১০০% প্রাকৃতিক গাওয়া ঘি (১ কেজি জার)',
        productPrice: 1450,
        productImage: 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=400&auto=format&fit=crop&q=80',
        sellerId: 'user_aminul',
        sellerName: 'আমিনুল ইসলাম (শিয়ালকোল ডেইরি)',
        sellerPhone: '01734-987654',
        buyerId: 'user_rasel',
        buyerName: 'রাসেল আহমেদ',
        buyerPhone: '01712-345678',
        buyerEmail: 'rasel.sirajganj@gmail.com',
        deliveryAddress: 'সিরাজগঞ্জ বাজার স্টেশন রোড, শোরুম #২',
        deliveryAreaId: 'bazar_station',
        deliveryAreaName: 'বাজার রেলওয়ে স্টেশন এলাকা',
        quantity: 2,
        subtotal: 2900,
        deliveryFee: 0,
        totalAmount: 2900,
        paymentMethod: 'bkash_online',
        bkashNumber: '01712-345678',
        bkashTrxId: 'BKH77120KA3',
        paymentStatus: 'paid',
        orderStatus: 'delivered',
        notes: 'কাঁচের জার সাবধানে ডেলিভারি করবেন।',
        createdAt: 'গতকাল দুপুর ৩:৪৫'
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('sirajganj_orders', JSON.stringify(orders));
  }, [orders]);

  // bKash Order Modals
  const [activeBkashOrderProduct, setActiveBkashOrderProduct] = useState<Product | null>(null);
  const [isOrdersModalOpen, setIsOrdersModalOpen] = useState(false);

  const openBkashOrder = (prod: Product) => {
    setActiveProductModal(null);
    setActiveBkashOrderProduct(prod);
  };

  const placeOrder = (input: PlaceOrderInput): Order => {
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const newOrder: Order = {
      id: `SJ-BK-${randomSuffix}`,
      productId: input.productId,
      productTitle: input.productTitle,
      productPrice: input.productPrice,
      productImage: input.productImage,
      sellerId: input.sellerId,
      sellerName: input.sellerName,
      sellerPhone: input.sellerPhone,
      buyerId: currentUser.id,
      buyerName: input.buyerName,
      buyerPhone: input.buyerPhone,
      buyerEmail: input.buyerEmail,
      deliveryAddress: input.deliveryAddress,
      deliveryAreaId: input.deliveryAreaId,
      deliveryAreaName: input.deliveryAreaName,
      quantity: input.quantity,
      subtotal: input.subtotal,
      deliveryFee: input.deliveryFee,
      totalAmount: input.totalAmount,
      paymentMethod: input.paymentMethod,
      bkashNumber: input.bkashNumber,
      bkashTrxId: input.bkashTrxId,
      paymentStatus: input.paymentStatus,
      orderStatus: 'confirmed',
      notes: input.notes,
      createdAt: 'এইমাত্র'
    };

    const updated = [newOrder, ...orders];
    setOrders(updated);
    localStorage.setItem('sirajganj_orders', JSON.stringify(updated));

    // Auto notification message in chat
    const product = products.find(p => p.id === input.productId);
    if (product) {
      // Create or locate conversation
      const existingConv = conversations.find(
        c => c.productId === product.id && (c.buyerId === currentUser.id || c.sellerId === currentUser.id)
      );
      const paymentBadge = input.paymentMethod === 'bkash_online'
        ? `[bKash Online Paid: TrxID ${input.bkashTrxId || 'BKH' + randomSuffix}]`
        : `[bKash COD Booked]`;

      const orderNote = `🛍️ নতুন বিকাশ অর্ডার এসেছে!\nঅর্ডার আইডি: ${newOrder.id}\nপরিমাণ: ${input.quantity} টি (৳${input.totalAmount.toLocaleString('bn-BD')})\nঠিকানা: ${input.deliveryAddress}, ${input.deliveryAreaName}\nপেমেন্ট: ${paymentBadge}\nমোবাইল: ${input.buyerPhone}`;

      if (existingConv) {
        sendMessage(existingConv.id, orderNote);
      } else {
        const newConv: Conversation = {
          id: `conv_${Date.now()}`,
          productId: product.id,
          productTitle: product.title,
          productPrice: product.price,
          productImage: product.images[0] || '',
          sellerId: product.sellerId,
          sellerName: product.sellerName,
          sellerPhone: product.sellerPhone,
          buyerId: currentUser.id,
          buyerName: currentUser.name,
          buyerPhone: currentUser.phone,
          unreadCount: 0,
          lastMessage: orderNote,
          lastTimestamp: 'এইমাত্র',
          messages: [
            {
              id: `msg_${Date.now()}`,
              senderId: currentUser.id,
              senderName: currentUser.name,
              text: orderNote,
              timestamp: 'এইমাত্র'
            }
          ]
        };
        setConversations(prev => [newConv, ...prev]);
      }
    }

    return newOrder;
  };

  const cancelOrder = (orderId: string) => {
    setOrders(prev =>
      prev.map(ord => (ord.id === orderId ? { ...ord, orderStatus: 'cancelled' as OrderStatus } : ord))
    );
  };

  // Saved Bookmarks
  const [savedProductIds, setSavedProductIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('sirajganj_saved_ids');
    return saved ? JSON.parse(saved) : ['prod_1', 'prod_3'];
  });

  useEffect(() => {
    localStorage.setItem('sirajganj_saved_ids', JSON.stringify(savedProductIds));
  }, [savedProductIds]);

  // Reviews state
  const [reviews, setReviews] = useState<ProductReview[]>(() => {
    const saved = localStorage.getItem('sirajganj_reviews');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  useEffect(() => {
    localStorage.setItem('sirajganj_reviews', JSON.stringify(reviews));
  }, [reviews]);

  // Conversations & Chat
  const [conversations, setConversations] = useState<Conversation[]>(() => {
    const saved = localStorage.getItem('sirajganj_conversations');
    return saved ? JSON.parse(saved) : INITIAL_CONVERSATIONS;
  });

  useEffect(() => {
    localStorage.setItem('sirajganj_conversations', JSON.stringify(conversations));
  }, [conversations]);

  // Filters state
  const [filters, setFilters] = useState<FilterState>(defaultFilters);

  // Modals state
  const [activeProductModal, setActiveProductModal] = useState<Product | null>(null);
  const [isPostAdOpen, setIsPostAdOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isChatDrawerOpen, setIsChatDrawerOpen] = useState(false);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [viewingSellerProfile, setViewingSellerProfile] = useState<User | null>(null);
  const [isSafetyModalOpen, setIsSafetyModalOpen] = useState(false);
  const [isLocationRadarOpen, setIsLocationRadarOpen] = useState(false);
  const [isCategoryDrawerOpen, setIsCategoryDrawerOpen] = useState(false);

  // User Actions
  const switchUser = (userId: string) => {
    const found = allUsers.find(u => u.id === userId);
    if (found) {
      setCurrentUser(found);
      localStorage.setItem('sirajganj_current_user_id', found.id);
    }
  };

  const registerUser = (
    nameOrData: string | RegisterUserData,
    phoneArg?: string,
    areaIdArg?: string,
    isNidVerifiedArg = false,
    emailArg?: string,
    passwordArg?: string,
    usernameArg?: string
  ): User => {
    let name: string;
    let username: string | undefined;
    let email: string;
    let phone: string;
    let password = 'password123';
    let areaId = 'ss_road';
    let isNidVerified = false;

    if (typeof nameOrData === 'object') {
      name = nameOrData.name;
      username = nameOrData.username || nameOrData.name.toLowerCase().replace(/\s+/g, '_');
      phone = nameOrData.phone;
      email = nameOrData.email || `${phone.replace(/\D/g, '')}@gmail.com`;
      password = nameOrData.password || 'password123';
      areaId = nameOrData.areaId || 'ss_road';
      isNidVerified = !!nameOrData.isNidVerified;
    } else {
      name = nameOrData;
      phone = phoneArg || '01700000000';
      areaId = areaIdArg || 'ss_road';
      isNidVerified = !!isNidVerifiedArg;
      email = emailArg || `${phone.replace(/\D/g, '')}@gmail.com`;
      password = passwordArg || 'password123';
      username = usernameArg || name.toLowerCase().replace(/\s+/g, '_');
    }

    const area = SIRAJGANJ_AREAS.find(a => a.id === areaId) || SIRAJGANJ_AREAS[1];
    const newUser: User = {
      id: `user_${Date.now()}`,
      name: name.trim(),
      username: username?.trim(),
      phone: phone.trim(),
      email: email.trim().toLowerCase(),
      password: password,
      locationArea: area.id,
      avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80`,
      isVerified: isNidVerified,
      memberSince: 'এইমাত্র যোগ দিয়েছেন',
      rating: 5.0,
      totalReviews: 0,
      badge: isNidVerified ? 'verified_seller' : 'trusted_member',
      bio: `সিরাজগঞ্জ সদর ${area.nameBn} এর নিবন্ধিত গ্রাহক ও ব্যবসায়ী।`,
    };

    const updated = [newUser, ...allUsers];
    setAllUsers(updated);
    setCurrentUser(newUser);
    localStorage.setItem('sirajganj_users', JSON.stringify(updated));
    localStorage.setItem('sirajganj_current_user_id', newUser.id);
    return newUser;
  };

  const loginUser = (identifier: string, password?: string): AuthResponse => {
    const cleanIdentifier = identifier.trim().toLowerCase();
    
    // Find by phone, email, or username
    const existing = allUsers.find(u => {
      const matchEmail = u.email && u.email.toLowerCase() === cleanIdentifier;
      const matchPhone = u.phone && (u.phone.replace(/\D/g, '') === cleanIdentifier.replace(/\D/g, '') || u.phone.includes(cleanIdentifier));
      const matchUsername = u.username && u.username.toLowerCase() === cleanIdentifier;
      return matchEmail || matchPhone || matchUsername;
    });

    if (existing) {
      if (password && existing.password && existing.password !== password) {
        return {
          success: false,
          message: 'প্রদত্ত পাসওয়ার্ডটি সঠিক নয়! অনুগ্রহ করে সঠিক পাসওয়ার্ড দিন।'
        };
      }
      setCurrentUser(existing);
      localStorage.setItem('sirajganj_current_user_id', existing.id);
      return {
        success: true,
        message: `স্বাগতম ${existing.name}! সফলভাবে লগইন হয়েছে।`,
        user: existing
      };
    }

    // If identifier looks like email or phone, auto register seamless guest
    const isEmail = cleanIdentifier.includes('@');
    const autoUser = registerUser({
      name: isEmail ? cleanIdentifier.split('@')[0] : 'সিরাজগঞ্জ সদর গ্রাহক',
      email: isEmail ? cleanIdentifier : `${cleanIdentifier.replace(/\D/g, '')}@gmail.com`,
      phone: isEmail ? '01712000000' : cleanIdentifier,
      password: password || 'password123',
      areaId: 'ss_road',
      isNidVerified: true
    });

    return {
      success: true,
      message: `স্বাগতম ${autoUser.name}! আপনার নতুন একাউন্ট সফলভাবে তৈরি হয়েছে।`,
      user: autoUser
    };
  };

  const logoutUser = () => {
    // Switch to first demo user or default
    if (allUsers.length > 0) {
      setCurrentUser(allUsers[0]);
      localStorage.setItem('sirajganj_current_user_id', allUsers[0].id);
    }
  };

  // Product Actions
  const addProduct = (
    productData: Omit<
      Product,
      | 'id'
      | 'views'
      | 'createdAt'
      | 'sellerId'
      | 'sellerName'
      | 'sellerPhone'
      | 'sellerAvatar'
      | 'sellerRating'
      | 'sellerTotalReviews'
      | 'isSellerVerified'
    >
  ) => {
    const newProd: Product = {
      ...productData,
      id: `prod_${Date.now()}`,
      sellerId: currentUser.id,
      sellerName: currentUser.name,
      sellerPhone: currentUser.phone,
      sellerAvatar: currentUser.avatar,
      sellerRating: currentUser.rating,
      sellerTotalReviews: currentUser.totalReviews,
      isSellerVerified: currentUser.isVerified,
      views: 1,
      createdAt: 'এইমাত্র প্রকাশিত',
    };
    setProducts(prev => [newProd, ...prev]);
    return newProd;
  };

  const deleteProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    if (activeProductModal?.id === productId) {
      setActiveProductModal(null);
    }
  };

  const markAsSold = (productId: string) => {
    setProducts(prev =>
      prev.map(p => (p.id === productId ? { ...p, isSold: !p.isSold } : p))
    );
  };

  const incrementViews = (productId: string) => {
    setProducts(prev =>
      prev.map(p => (p.id === productId ? { ...p, views: p.views + 1 } : p))
    );
  };

  // Bookmark actions
  const toggleSaveProduct = (productId: string) => {
    setSavedProductIds(prev =>
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  const isProductSaved = (productId: string) => savedProductIds.includes(productId);

  // Review Actions
  const addReview = (sellerId: string, rating: number, comment: string) => {
    const newRev: ProductReview = {
      id: `rev_${Date.now()}`,
      sellerId,
      reviewerId: currentUser.id,
      reviewerName: currentUser.name,
      reviewerAvatar: currentUser.avatar,
      reviewerLocation: 'সিরাজগঞ্জ সদর',
      rating,
      comment,
      createdAt: 'এইমাত্র',
    };

    const updatedReviews = [newRev, ...reviews];
    setReviews(updatedReviews);

    // Recalculate seller rating
    const sellerReviews = updatedReviews.filter(r => r.sellerId === sellerId);
    const avgRating =
      sellerReviews.reduce((acc, curr) => acc + curr.rating, 0) / sellerReviews.length;

    setAllUsers(prevUsers =>
      prevUsers.map(u =>
        u.id === sellerId
          ? {
              ...u,
              rating: Number(avgRating.toFixed(1)),
              totalReviews: sellerReviews.length,
            }
          : u
      )
    );

    // Update products seller info
    setProducts(prevProds =>
      prevProds.map(p =>
        p.sellerId === sellerId
          ? {
              ...p,
              sellerRating: Number(avgRating.toFixed(1)),
              sellerTotalReviews: sellerReviews.length,
            }
          : p
      )
    );
  };

  const getSellerReviews = (sellerId: string) => {
    return reviews.filter(r => r.sellerId === sellerId);
  };

  // Chat Actions
  const startOrOpenChat = (product: Product) => {
    // Check if conversation already exists between current user and seller for this product
    const existing = conversations.find(
      c =>
        c.productId === product.id &&
        ((c.buyerId === currentUser.id && c.sellerId === product.sellerId) ||
          (c.sellerId === currentUser.id && c.buyerId === product.sellerId))
    );

    if (existing) {
      setActiveConversationId(existing.id);
      setIsChatDrawerOpen(true);
      return;
    }

    const newConv: Conversation = {
      id: `conv_${Date.now()}`,
      productId: product.id,
      productTitle: product.title,
      productPrice: product.price,
      productImage: product.images[0],
      sellerId: product.sellerId,
      sellerName: product.sellerName,
      sellerPhone: product.sellerPhone,
      buyerId: currentUser.id,
      buyerName: currentUser.name,
      buyerPhone: currentUser.phone,
      unreadCount: 0,
      lastMessage: 'পণ্যটি নিয়ে আগ্রহ প্রকাশ করা হয়েছে',
      lastTimestamp: 'এইমাত্র',
      messages: [
        {
          id: `msg_${Date.now()}`,
          senderId: currentUser.id,
          senderName: currentUser.name,
          text: `আসসালামু আলাইকুম, আমি আপনার "${product.title}" পণ্যটি কিনতে আগ্রহী। পণ্যটি কি এখনো এভেইলেবল আছে?`,
          timestamp: 'এইমাত্র',
        },
      ],
    };

    setConversations(prev => [newConv, ...prev]);
    setActiveConversationId(newConv.id);
    setIsChatDrawerOpen(true);
  };

  const sendMessage = (
    conversationId: string,
    text: string,
    isOffer = false,
    offerAmount?: number
  ) => {
    const newMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      senderId: currentUser.id,
      senderName: currentUser.name,
      text,
      timestamp: 'এইমাত্র',
      isOffer,
      offerAmount,
      offerStatus: isOffer ? 'pending' : undefined,
    };

    setConversations(prev =>
      prev.map(c => {
        if (c.id === conversationId) {
          return {
            ...c,
            lastMessage: text,
            lastTimestamp: 'এইমাত্র',
            messages: [...c.messages, newMsg],
          };
        }
        return c;
      })
    );

    // Simulate smart local seller reply after 1.5 seconds if current user sent message
    setTimeout(() => {
      setConversations(currentConvs => {
        const conv = currentConvs.find(c => c.id === conversationId);
        if (!conv) return currentConvs;

        // Only reply if message came from buyer and seller is someone else
        const isBuyerCurrentUser = conv.buyerId === currentUser.id;
        const otherPartyId = isBuyerCurrentUser ? conv.sellerId : conv.buyerId;
        const otherPartyName = isBuyerCurrentUser ? conv.sellerName : conv.buyerName;

        let replyText = 'জি ভাই, পণ্যটি একদম প্রস্তুত আছে। আপনি সিরাজগঞ্জ এসে সরাসরি দেখে নিতে পারবেন।';
        if (isOffer && offerAmount) {
          replyText = `আপনার ৳${offerAmount.toLocaleString('bn-BD')} অফারটি বিবেচনা করলাম। কিছুটা সম্মান করে ৳${(offerAmount + 200).toLocaleString('bn-BD')} রাখা যাবে। ইলিয়ট ব্রিজে আসবেন?`;
        } else if (text.includes('কোথায়') || text.includes('লোকেশন')) {
          replyText = 'আমি সিরাজগঞ্জ সদর বাজার স্টেশন সংলগ্ন এলাকায় আছি। আপনার সুবিধাজনক সময়ে দেখা করতে পারেন।';
        }

        const autoReplyMsg: ChatMessage = {
          id: `msg_reply_${Date.now()}`,
          senderId: otherPartyId,
          senderName: otherPartyName,
          text: replyText,
          timestamp: 'এইমাত্র',
        };

        return currentConvs.map(c => {
          if (c.id === conversationId) {
            return {
              ...c,
              lastMessage: replyText,
              lastTimestamp: 'এইমাত্র',
              messages: [...c.messages, autoReplyMsg],
            };
          }
          return c;
        });
      });
    }, 1200);
  };

  const respondToOffer = (
    conversationId: string,
    messageId: string,
    status: 'accepted' | 'rejected'
  ) => {
    setConversations(prev =>
      prev.map(c => {
        if (c.id === conversationId) {
          const updatedMessages = c.messages.map(m => {
            if (m.id === messageId) {
              return { ...m, offerStatus: status };
            }
            return m;
          });
          const responseText =
            status === 'accepted'
              ? `✅ অফারটি গ্রহণ করা হয়েছে! যোগাযোগের জন্য কল দিন।`
              : `❌ দুঃখিত, এই দামে পণ্যটি দেওয়া সম্ভব হচ্ছে না।`;
          const statusMsg: ChatMessage = {
            id: `msg_status_${Date.now()}`,
            senderId: currentUser.id,
            senderName: currentUser.name,
            text: responseText,
            timestamp: 'এইমাত্র',
          };
          return {
            ...c,
            lastMessage: responseText,
            lastTimestamp: 'এইমাত্র',
            messages: [...updatedMessages, statusMsg],
          };
        }
        return c;
      })
    );
  };

  const totalUnreadChatCount = conversations.reduce((acc, c) => acc + (c.unreadCount || 0), 0);

  // Filter setters
  const resetFilters = () => setFilters(defaultFilters);
  const setCategory = (cat: CategoryId) => setFilters(prev => ({ ...prev, category: cat }));
  const setArea = (areaId: string) => setFilters(prev => ({ ...prev, areaId }));
  const setSearchQuery = (query: string) => setFilters(prev => ({ ...prev, searchQuery: query }));

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        lang,
        setLang,
        currentUser,
        allUsers,
        setCurrentUser,
        switchUser,
        registerUser,
        loginUser,
        logoutUser,
        products,
        addProduct,
        deleteProduct,
        markAsSold,
        incrementViews,
        orders,
        activeBkashOrderProduct,
        setActiveBkashOrderProduct,
        openBkashOrder,
        placeOrder,
        cancelOrder,
        isOrdersModalOpen,
        setIsOrdersModalOpen,
        savedProductIds,
        toggleSaveProduct,
        isProductSaved,
        reviews,
        addReview,
        getSellerReviews,
        conversations,
        activeConversationId,
        setActiveConversationId,
        startOrOpenChat,
        sendMessage,
        respondToOffer,
        totalUnreadChatCount,
        filters,
        setFilters,
        resetFilters,
        setCategory,
        setArea,
        setSearchQuery,
        activeProductModal,
        setActiveProductModal,
        isPostAdOpen,
        setIsPostAdOpen,
        isAuthModalOpen,
        setIsAuthModalOpen,
        isChatDrawerOpen,
        setIsChatDrawerOpen,
        viewingSellerProfile,
        setViewingSellerProfile,
        isSafetyModalOpen,
        setIsSafetyModalOpen,
        isLocationRadarOpen,
        setIsLocationRadarOpen,
        isCategoryDrawerOpen,
        setIsCategoryDrawerOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
