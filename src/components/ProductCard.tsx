import React from 'react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';
import {
  MapPin,
  Star,
  ShieldCheck,
  Heart,
  Phone,
  MessageSquare,
  Sparkles,
  Eye
} from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const {
    lang,
    setActiveProductModal,
    isProductSaved,
    toggleSaveProduct,
    startOrOpenChat,
    incrementViews,
    openBkashOrder
  } = useApp();

  const isSaved = isProductSaved(product.id);

  const handleClick = () => {
    incrementViews(product.id);
    setActiveProductModal(product);
  };

  return (
    <div className="group relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 hover:border-emerald-500/50 dark:hover:border-emerald-500/40 shadow-sm hover:shadow-xl hover:shadow-slate-900/5 dark:hover:shadow-emerald-950/20 transition-all duration-300 flex flex-col overflow-hidden">
      {/* Product Image & Badges */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-800 cursor-pointer" onClick={handleClick}>
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Gradient Overlay on bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5 z-10">
          {product.isUrgent && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-600 text-white text-[11px] font-extrabold shadow-sm animate-pulse">
              <Sparkles className="w-3 h-3" />
              {lang === 'bn' ? 'জরুরি বিক্রয়' : 'Urgent'}
            </span>
          )}
          {product.isFeatured && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-bold shadow-sm">
              {lang === 'bn' ? 'ফিচার্ড' : 'Featured'}
            </span>
          )}
          {product.isSold && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-slate-900/90 text-white text-xs font-black">
              {lang === 'bn' ? 'বিক্রি হয়ে গেছে' : 'Sold Out'}
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleSaveProduct(product.id);
          }}
          aria-label="Save to favorites"
          className="absolute top-2.5 right-2.5 p-2 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur text-slate-700 dark:text-slate-200 hover:text-rose-500 hover:scale-110 active:scale-95 transition-all shadow-sm z-10"
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>

        {/* Location & Condition pill on image bottom */}
        <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[11px] text-white font-medium z-10">
          <span className="inline-flex items-center gap-1 bg-black/50 backdrop-blur-sm px-2 py-0.5 rounded-md truncate max-w-[70%]">
            <MapPin className="w-3 h-3 text-emerald-400 shrink-0" />
            <span className="truncate">{lang === 'bn' ? product.areaNameBn : product.areaNameEn}</span>
          </span>
          <span className="bg-black/50 backdrop-blur-sm px-2 py-0.5 rounded-md">
            {product.condition === 'new'
              ? (lang === 'bn' ? 'নতুন' : 'New')
              : product.condition === 'reconditioned'
              ? (lang === 'bn' ? 'রিকন্ডিশন' : 'Recon')
              : (lang === 'bn' ? 'ব্যবহৃত' : 'Used')}
          </span>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-4 flex-1 flex flex-col justify-between cursor-pointer" onClick={handleClick}>
        <div>
          {/* Price & Negotiation tag */}
          <div className="flex items-baseline justify-between gap-2 mb-1.5">
            <div className="text-lg sm:text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
              ৳ {product.price.toLocaleString('bn-BD')}
            </div>
            {product.isNegotiable ? (
              <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
                {lang === 'bn' ? 'দরদাম করা যাবে' : 'Negotiable'}
              </span>
            ) : (
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                {lang === 'bn' ? 'ফিক্সড রেট' : 'Fixed'}
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-2 mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug">
            {product.title}
          </h3>

          {/* Short Description */}
          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-3">
            {product.description}
          </p>
        </div>

        {/* Seller Info & Action Bar */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <div className="flex items-center gap-2 min-w-0">
              <img
                src={product.sellerAvatar}
                alt={product.sellerName}
                className="w-6 h-6 rounded-full object-cover shrink-0"
              />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">
                {product.sellerName}
              </span>
              {product.isSellerVerified && (
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              )}
            </div>

            <div className="flex items-center gap-1 text-xs font-bold text-amber-500 shrink-0">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{product.sellerRating}</span>
              <span className="text-[10px] text-slate-400">({product.sellerTotalReviews})</span>
            </div>
          </div>

          {/* Action Buttons: bKash Order & Details */}
          <div className="space-y-1.5" onClick={e => e.stopPropagation()}>
            <button
              onClick={() => openBkashOrder(product)}
              className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-[#D81B60] via-[#E2136E] to-[#C2185B] hover:brightness-105 active:scale-95 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shadow-pink-600/20"
            >
              <span className="w-4 h-4 rounded-full bg-white text-[#E2136E] flex items-center justify-center font-black text-[10px]">৳</span>
              <span>{lang === 'bn' ? 'বিকাশে কিনুন' : 'Buy with bKash'}</span>
            </button>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => startOrOpenChat(product)}
                className="py-1.5 px-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-[11px] flex items-center justify-center gap-1 transition-colors"
              >
                <MessageSquare className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                <span>{lang === 'bn' ? 'মেসেজ' : 'Chat'}</span>
              </button>

              <button
                onClick={handleClick}
                className="py-1.5 px-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:hover:bg-emerald-900 text-emerald-700 dark:text-emerald-300 font-bold text-[11px] flex items-center justify-center gap-1 transition-colors"
              >
                <Phone className="w-3 h-3" />
                <span>{lang === 'bn' ? 'বিস্তারিত' : 'Details'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
