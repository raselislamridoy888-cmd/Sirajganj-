import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Gift,
  Smartphone,
  BadgePercent,
  Truck,
  Sparkles,
  ShoppingBag,
  Tag,
  ShieldCheck,
  Milk,
  Compass,
  ArrowRight,
  Zap,
  Flame
} from 'lucide-react';
import { CategoryId } from '../types';

export const DarazChannels: React.FC = () => {
  const {
    lang,
    setCategory,
    setFilters,
    setIsLocationRadarOpen,
    setIsSafetyModalOpen,
    setIsCategoryDrawerOpen,
    setIsPostAdOpen
  } = useApp();

  const channels = [
    {
      id: 'tant',
      labelBn: 'সিরাজগঞ্জ তাঁত',
      labelEn: 'Tant Sarees',
      icon: Sparkles,
      gradient: 'from-amber-400 to-amber-600',
      badge: 'NEW',
      action: () => {
        setCategory('tant_clothing');
        scrollToFeed();
      }
    },
    {
      id: 'mobile',
      labelBn: 'অফিসিয়াল মোবাইল',
      labelEn: 'Official Mobile',
      icon: Smartphone,
      gradient: 'from-blue-500 to-indigo-600',
      action: () => {
        setCategory('electronics');
        scrollToFeed();
      }
    },
    {
      id: 'deals',
      labelBn: 'বেশি কিনুন সাশ্রয়',
      labelEn: 'Buy More Save',
      icon: BadgePercent,
      gradient: 'from-rose-500 to-red-600',
      badge: 'HOT',
      action: () => {
        setFilters(prev => ({ ...prev, urgentOnly: true }));
        scrollToFeed();
      }
    },
    {
      id: 'delivery',
      labelBn: 'ফাস্ট ডেলিভারি',
      labelEn: 'Fast Delivery',
      icon: Truck,
      gradient: 'from-teal-500 to-emerald-600',
      action: () => {
        scrollToFeed();
      }
    },
    {
      id: 'dairy',
      labelBn: 'খাঁটি ডেইরি ও ঘি',
      labelEn: 'Pure Dairy & Ghee',
      icon: Milk,
      gradient: 'from-emerald-500 to-green-700',
      action: () => {
        setCategory('cattle_dairy');
        scrollToFeed();
      }
    },
    {
      id: 'low_price',
      labelBn: 'বাজেট বাজার',
      labelEn: 'Low Price Deals',
      icon: Tag,
      gradient: 'from-yellow-400 to-amber-500',
      badge: 'CHOICE',
      action: () => {
        setFilters(prev => ({ ...prev, sortBy: 'price_low' }));
        scrollToFeed();
      }
    },
    {
      id: 'freebies',
      labelBn: 'ফ্রি বিজ্ঞাপন',
      labelEn: 'Free Post Ad',
      icon: Gift,
      gradient: 'from-purple-500 to-violet-700',
      badge: 'FREE',
      action: () => {
        setIsPostAdOpen(true);
      }
    },
    {
      id: 'verified_mall',
      labelBn: 'ভেরিফাইড হাট',
      labelEn: 'Verified Mall',
      icon: ShieldCheck,
      gradient: 'from-sky-500 to-blue-700',
      badge: '100%',
      action: () => {
        setFilters(prev => ({ ...prev, verifiedSellerOnly: true }));
        scrollToFeed();
      }
    },
    {
      id: 'safety',
      labelBn: 'নিরাপদ গাইড',
      labelEn: 'Safe Trade Guide',
      icon: ShoppingBag,
      gradient: 'from-pink-500 to-rose-600',
      action: () => {
        setIsSafetyModalOpen(true);
      }
    },
    {
      id: 'radar',
      labelBn: 'এরিয়া রেডার',
      labelEn: 'Sadar Radar',
      icon: Compass,
      gradient: 'from-emerald-600 to-teal-800',
      action: () => {
        setIsLocationRadarOpen(true);
      }
    },
  ];

  const scrollToFeed = () => {
    const el = document.getElementById('listings-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-2">
      {/* 10-Channel Icon Grid (Daraz 2 rows x 5 columns) */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div className="grid grid-cols-5 gap-y-4 gap-x-2 sm:gap-4">
          {channels.map(ch => {
            const Icon = ch.icon;

            return (
              <button
                key={ch.id}
                onClick={ch.action}
                className="flex flex-col items-center group focus:outline-none transition-transform active:scale-95 text-center"
              >
                <div className="relative">
                  <div
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-tr ${ch.gradient} text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-all duration-200`}
                  >
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2]" />
                  </div>
                  {ch.badge && (
                    <span className="absolute -top-1.5 -right-1 px-1.5 py-0.2 rounded-full bg-rose-600 text-white font-extrabold text-[9px] shadow-sm tracking-tighter uppercase ring-1 ring-white dark:ring-slate-900">
                      {ch.badge}
                    </span>
                  )}
                </div>
                <span className="text-[11px] sm:text-xs font-semibold text-slate-800 dark:text-slate-200 mt-1.5 leading-tight line-clamp-2 min-h-[28px] flex items-center justify-center">
                  {lang === 'bn' ? ch.labelBn : ch.labelEn}
                </span>
              </button>
            );
          })}
        </div>

        {/* Pagination Indicator Dot Bar */}
        <div className="flex items-center justify-center gap-1 mt-3">
          <div className="w-6 h-1.5 rounded-full bg-emerald-500" />
          <div className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700" />
        </div>
      </div>

      {/* Promotional Campaign Banner (Daraz Payday Sale Style) */}
      <div className="mt-4 relative rounded-2xl overflow-hidden bg-gradient-to-r from-amber-500 via-orange-500 to-rose-600 p-4 sm:p-5 text-white shadow-lg shadow-orange-500/10">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 bg-repeat bg-center" />
        
        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 text-center sm:text-left">
            <div className="w-11 h-11 rounded-2xl bg-white text-orange-600 flex items-center justify-center font-black text-xl shadow-md shrink-0">
              <Zap className="w-6 h-6 fill-orange-600 text-orange-600 animate-bounce" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[11px] font-extrabold backdrop-blur-sm mb-0.5">
                <Flame className="w-3.5 h-3.5 fill-white" />
                {lang === 'bn' ? 'সিরাজগঞ্জ সদর মেগা হাট মেলা' : 'Sirajganj Sadar Mega Sale'}
              </div>
              <h3 className="text-base sm:text-lg font-black tracking-tight text-white">
                {lang === 'bn'
                  ? 'সরাসরি স্থানীয় প্রস্তুতকারক থেকে কিনুন • সর্বোচ্চ ৫০% সাশ্রয়'
                  : 'Buy Direct from Local Makers • Up to 50% Savings'}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setIsCategoryDrawerOpen(true)}
              className="py-2 px-4 rounded-xl bg-white text-slate-900 font-extrabold text-xs shadow-md hover:bg-slate-100 active:scale-95 transition-all flex items-center gap-1.5"
            >
              <span>{lang === 'bn' ? 'অফার ক্যাটাগরি' : 'Explore Deals'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
