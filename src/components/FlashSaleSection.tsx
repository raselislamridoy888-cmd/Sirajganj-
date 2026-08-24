import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  Zap,
  ChevronRight,
  Flame,
  Clock,
  Sparkles,
  ShieldCheck,
  Heart
} from 'lucide-react';
import { Product } from '../types';

export const FlashSaleSection: React.FC = () => {
  const {
    products,
    setActiveProductModal,
    isProductSaved,
    toggleSaveProduct,
    lang,
    setFilters,
    openBkashOrder
  } = useApp();

  // Simulated countdown timer (HH:MM:SS)
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 28, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 6, minutes: 0, seconds: 0 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Filter 4-5 flash deal items
  const flashProducts = products.slice(0, 4);

  const formatDigit = (num: number) => num.toString().padStart(2, '0');

  // Realistic mock flash stats
  const flashStats: Record<string, { savePercent: number; originalPrice: number; soldCount: number }> = {
    prod_1: { savePercent: 20, originalPrice: 4800, soldCount: 42 },
    prod_2: { savePercent: 15, originalPrice: 210000, soldCount: 18 },
    prod_3: { savePercent: 25, originalPrice: 1950, soldCount: 86 },
    prod_4: { savePercent: 18, originalPrice: 63000, soldCount: 12 },
  };

  const handleShopMore = () => {
    setFilters(prev => ({ ...prev, urgentOnly: true }));
    const el = document.getElementById('listings-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm">
        {/* Flash Sale Header (Daraz Style) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="text-lg sm:text-xl font-black text-rose-600 dark:text-rose-500 tracking-tight flex items-center gap-1">
                <Zap className="w-5 h-5 fill-rose-600 text-rose-600 animate-bounce" />
                Fla⚡h Sale
              </span>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 ml-1">
                (ফ্ল্যাশ ডিল)
              </span>
            </div>

            {/* Countdown Badge */}
            <div className="flex items-center gap-1 text-xs font-mono font-bold bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 px-3 py-1 rounded-xl border border-rose-200 dark:border-rose-900">
              <Clock className="w-3.5 h-3.5 text-rose-500 mr-0.5" />
              <span>সময় বাকি:</span>
              <span className="bg-rose-600 text-white px-1.5 py-0.5 rounded font-black text-[11px]">
                {formatDigit(timeLeft.hours)}
              </span>
              <span>:</span>
              <span className="bg-rose-600 text-white px-1.5 py-0.5 rounded font-black text-[11px]">
                {formatDigit(timeLeft.minutes)}
              </span>
              <span>:</span>
              <span className="bg-rose-600 text-white px-1.5 py-0.5 rounded font-black text-[11px]">
                {formatDigit(timeLeft.seconds)}
              </span>
            </div>
          </div>

          <button
            onClick={handleShopMore}
            className="text-xs font-extrabold text-rose-600 dark:text-rose-400 hover:text-rose-700 flex items-center gap-0.5 self-start sm:self-auto group"
          >
            <span>{lang === 'bn' ? 'আরও দেখুন' : 'Shop More'}</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Flash Sale Product Row Grid (Daraz Style) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-4">
          {flashProducts.map(prod => {
            const stats = flashStats[prod.id] || { savePercent: 20, originalPrice: Math.round(prod.price * 1.25), soldCount: 35 };
            const saved = isProductSaved(prod.id);

            return (
              <div
                key={prod.id}
                onClick={() => setActiveProductModal(prod)}
                className="group relative bg-slate-50/70 dark:bg-slate-800/60 hover:bg-white dark:hover:bg-slate-800 rounded-2xl p-2.5 sm:p-3 border border-slate-200/80 dark:border-slate-700/80 hover:border-rose-400 dark:hover:border-rose-500/80 hover:shadow-lg transition-all duration-200 cursor-pointer flex flex-col justify-between"
              >
                {/* Save % Ribbon */}
                <div className="absolute top-2 left-2 z-10">
                  <span className="px-2 py-0.5 rounded-lg bg-rose-600 text-white text-[10px] sm:text-xs font-black shadow-md">
                    SAVE {stats.savePercent}%
                  </span>
                </div>

                {/* Bookmark Heart */}
                <button
                  type="button"
                  onClick={e => {
                    e.stopPropagation();
                    toggleSaveProduct(prod.id);
                  }}
                  className="absolute top-2 right-2 z-10 w-7 h-7 rounded-full bg-white/80 dark:bg-slate-900/80 backdrop-blur flex items-center justify-center text-slate-400 hover:text-rose-500 transition-colors shadow-sm"
                >
                  <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-rose-500 text-rose-500' : ''}`} />
                </button>

                {/* Image */}
                <div className="relative aspect-square rounded-xl overflow-hidden mb-2 bg-slate-200 dark:bg-slate-700">
                  <img
                    src={prod.images[0]}
                    alt={prod.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>

                {/* Content */}
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1 group-hover:text-rose-600 transition-colors">
                    {prod.title}
                  </h4>

                  {/* Price */}
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-sm sm:text-base font-black text-rose-600 dark:text-rose-500">
                      ৳ {prod.price.toLocaleString('bn-BD')}
                    </span>
                    <span className="text-[10px] sm:text-xs text-slate-400 line-through">
                      ৳ {stats.originalPrice.toLocaleString('bn-BD')}
                    </span>
                  </div>

                  {/* Sold Progress Bar (Daraz Style: "🔥 ৬৭ বিক্রি হয়েছে") */}
                  <div className="pt-1">
                    <div className="w-full bg-rose-100 dark:bg-rose-950/80 rounded-full h-4 overflow-hidden relative flex items-center px-1.5 border border-rose-200 dark:border-rose-900">
                      <div
                        className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-rose-500 to-amber-500 rounded-full opacity-85"
                        style={{ width: `${Math.min(stats.soldCount * 2, 90)}%` }}
                      />
                      <span className="relative z-10 text-[9px] font-extrabold text-slate-900 dark:text-white flex items-center gap-0.5">
                        <Flame className="w-2.5 h-2.5 fill-rose-600 text-rose-600" />
                        {stats.soldCount} টি বিক্রি হয়েছে
                      </span>
                    </div>
                  </div>

                  {/* bKash Quick Buy Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openBkashOrder(prod);
                    }}
                    className="w-full mt-2 py-1.5 rounded-xl bg-gradient-to-r from-[#D81B60] via-[#E2136E] to-[#C2185B] text-white font-extrabold text-[11px] flex items-center justify-center gap-1 shadow-sm hover:brightness-105 active:scale-95 transition-all"
                  >
                    <span className="w-3.5 h-3.5 rounded-full bg-white text-[#E2136E] flex items-center justify-center font-black text-[9px]">৳</span>
                    <span>বিকাশে কিনুন</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
