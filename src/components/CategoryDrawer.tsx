import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES, SIRAJGANJ_AREAS } from '../data/sirajganjData';
import {
  X,
  LayoutGrid,
  Shirt,
  Smartphone,
  Bike,
  Milk,
  Building2,
  Wheat,
  Armchair,
  Wrench,
  Sparkles,
  ChevronRight,
  Filter,
  CheckCircle2,
  Package,
  Flame,
  ArrowRight
} from 'lucide-react';
import { CategoryId } from '../types';

const iconMap: Record<string, React.ElementType> = {
  LayoutGrid,
  Shirt,
  Smartphone,
  Bike,
  Milk,
  Building2,
  Wheat,
  Armchair,
  Wrench
};

const CATEGORY_SUBTAGS: Record<string, { tags: string[]; descBn: string; color: string; image: string }> = {
  all: {
    tags: ['সব আইটেম', 'জরুরি বিক্রয়', 'ভেরিফাইড বিক্রেতা', 'আলোচনা সাপেক্ষ'],
    descBn: 'সিরাজগঞ্জ সদর উপজেলার সকল ১৮+ এলাকার লাইভ বিজ্ঞাপন',
    color: 'from-emerald-500 to-teal-600',
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=300&auto=format&fit=crop&q=80'
  },
  tant_clothing: {
    tags: ['তসর সিল্ক জামদানি', 'সুতি তাঁত শাড়ি', '১০০ কাউন্ট লুঙ্গি', 'থ্রি-পিস', 'খোকশাবাড়ী তাঁত'],
    descBn: 'খোকশাবাড়ী ও কালিয়া হরিপুরের ঐতিহ্যবাহী সরাসরি তাঁতিদের পণ্য',
    color: 'from-purple-500 to-indigo-600',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300&auto=format&fit=crop&q=80'
  },
  electronics: {
    tags: ['স্মার্টফোন', 'iPhone', 'স্যামসাং ৪K টিভি', 'ল্যাপটপ', 'অরিজিনাল গ্যাজেট'],
    descBn: 'এস এস রোড ও বাজার স্টেশন মোড়ের বিশ্বস্ত মোবাইল ও ইলেকট্রনিক্স',
    color: 'from-blue-500 to-cyan-600',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&auto=format&fit=crop&q=80'
  },
  vehicles: {
    tags: ['Yamaha FZS', 'হোন্ডা বাইক', 'ডিজিটাল নাম্বার প্লেট', 'টেস্ট ড্রাইভ', 'বাইক এক্সেসরিজ'],
    descBn: 'সিরাজগঞ্জ মেট্রো রেজিস্ট্রেশন ও ফ্রেশ কন্ডিশন সেকেন্ড হ্যান্ড বাইক',
    color: 'from-amber-500 to-orange-600',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=300&auto=format&fit=crop&q=80'
  },
  cattle_dairy: {
    tags: ['খাঁটি গাওয়া ঘি', 'দেশি কুরবানি ষাঁড়', 'কাঁচা দুধ', 'খামারের ছাগল', 'শিয়ালকোল ডেইরি'],
    descBn: 'শিয়ালকোল ও বাঘবাটির ১০০% প্রাকৃতিক ও নির্ভেজাল ডেইরি খামার',
    color: 'from-emerald-500 to-green-600',
    image: 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=300&auto=format&fit=crop&q=80'
  },
  property: {
    tags: ['দোকান স্পেস', 'ফ্ল্যাট ভাড়া', 'কড্ডার মোড় শোরুম', 'অফিস স্পেস', 'বাসা ভাড়া'],
    descBn: 'কড্ডার মোড়, এস এস রোড ও বড়পুল সংলগ্ন বাণিজ্যিক ও আবাসিক স্থান',
    color: 'from-sky-500 to-blue-700',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=300&auto=format&fit=crop&q=80'
  },
  agriculture: {
    tags: ['মিনিকেট চাল', 'আমন ধানের বীজ', 'সরিষা', 'পাট', 'বাঘবাটির ফসল'],
    descBn: 'সরাসরি সিরাজগঞ্জের কৃষকদের খাঁটি ফসল ও প্রত্যয়িত বীজ',
    color: 'from-lime-500 to-emerald-600',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&auto=format&fit=crop&q=80'
  },
  home_furniture: {
    tags: ['সেগুন কাঠের ডাইনিং', 'খাট ও আলমারি', 'সোফা সেট', 'রায়পুর ফার্নিচার', 'অফিস টেবিল'],
    descBn: 'রায়পুর কাঠের মার্কেট ও লোকাল প্রস্তুতকারকদের দীর্ঘস্থায়ী আসবাবপত্র',
    color: 'from-stone-500 to-neutral-700',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=300&auto=format&fit=crop&q=80'
  },
  services: {
    tags: ['হোম ইলেকট্রিশিয়ান', 'সোলার সার্ভিস', 'প্লাম্বার', 'মোটর ওয়্যারিং', 'জরুরি মিস্ত্রি'],
    descBn: 'কাঠেরপুল ও সদর এলাকার অভিজ্ঞ হোম সার্ভিস ও দক্ষ কারিগর',
    color: 'from-teal-500 to-cyan-700',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=300&auto=format&fit=crop&q=80'
  }
};

export const CategoryDrawer: React.FC = () => {
  const {
    isCategoryDrawerOpen,
    setIsCategoryDrawerOpen,
    filters,
    setCategory,
    setSearchQuery,
    products,
    lang
  } = useApp();

  const [activeSelectedCat, setActiveSelectedCat] = useState<CategoryId>(
    filters.category !== 'all' ? filters.category : 'tant_clothing'
  );

  if (!isCategoryDrawerOpen) return null;

  const getProductCount = (catId: string) => {
    if (catId === 'all') return products.filter(p => !p.isSold).length;
    return products.filter(p => p.category === catId && !p.isSold).length;
  };

  const handleSelectCategory = (catId: CategoryId, tag?: string) => {
    setCategory(catId);
    if (tag && tag !== 'সব আইটেম') {
      setSearchQuery(tag);
    }
    setIsCategoryDrawerOpen(false);
    // Smooth scroll down to listings
    setTimeout(() => {
      const element = document.getElementById('listings-section');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const currentCatInfo = CATEGORY_SUBTAGS[activeSelectedCat] || CATEGORY_SUBTAGS.all;
  const currentCatData = CATEGORIES.find(c => c.id === activeSelectedCat);
  const CurrentIcon = iconMap[currentCatData?.icon || 'LayoutGrid'] || LayoutGrid;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/70 backdrop-blur-sm flex justify-center items-end sm:items-center p-0 sm:p-4 animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[88vh] sm:max-h-[85vh]">
        {/* Top Header (Daraz Style) */}
        <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-black shadow-md shadow-emerald-600/20">
              <LayoutGrid className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-1.5">
                <span>{lang === 'bn' ? 'সকল ক্যাটাগরি ও সাব-ক্যাটাগরি' : 'All Categories & Sub-Tags'}</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold">
                  দারাজ স্টাইল
                </span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'bn' ? 'যেকোনো ক্যাটাগরিতে এক ক্লিকে ব্রাউজ করুন' : 'Browse categories with instant item counts'}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsCategoryDrawerOpen(false)}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 2-Column Daraz Category Layout (Left: Category list / Right: Subcategories & preview) */}
        <div className="flex-1 overflow-hidden grid grid-cols-12 min-h-[340px]">
          {/* Left Column: Categories Vertical Scroll List (4 cols) */}
          <div className="col-span-5 sm:col-span-4 bg-slate-50 dark:bg-slate-950/80 border-r border-slate-200 dark:border-slate-800 overflow-y-auto p-2 space-y-1">
            {CATEGORIES.map(cat => {
              const IconComp = iconMap[cat.icon] || LayoutGrid;
              const isCurrent = activeSelectedCat === cat.id;
              const count = getProductCount(cat.id);

              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveSelectedCat(cat.id as CategoryId)}
                  className={`w-full p-2.5 rounded-xl text-left flex items-center gap-2 transition-all group ${
                    isCurrent
                      ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 font-bold shadow-sm border border-slate-200/80 dark:border-slate-800 scale-[1.02]'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-white/60 dark:hover:bg-slate-900/60'
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                      isCurrent
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 group-hover:text-emerald-600'
                    }`}
                  >
                    <IconComp className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs truncate leading-tight">
                      {lang === 'bn' ? cat.nameBn : cat.nameEn}
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      {count} টি
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Detailed Subcategories, Tags & Direct Jump (7/8 cols) */}
          <div className="col-span-7 sm:col-span-8 p-4 sm:p-5 overflow-y-auto bg-white dark:bg-slate-900 space-y-4">
            {/* Category Banner Card */}
            <div className="relative rounded-2xl overflow-hidden p-4 text-white bg-gradient-to-r from-emerald-800 to-teal-900 shadow-md">
              <div className="relative z-10 space-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-white/20 backdrop-blur flex items-center justify-center">
                    <CurrentIcon className="w-4 h-4 text-white" />
                  </div>
                  <h4 className="font-extrabold text-sm sm:text-base text-white">
                    {lang === 'bn' ? currentCatData?.nameBn : currentCatData?.nameEn}
                  </h4>
                </div>
                <p className="text-xs text-emerald-100/90 line-clamp-2">
                  {currentCatInfo.descBn}
                </p>
                <div className="pt-1">
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-white/20 text-white inline-block">
                    {getProductCount(activeSelectedCat)} টি সক্রিয় পণ্য প্রস্তুত
                  </span>
                </div>
              </div>
            </div>

            {/* Popular Sub-Tags / Subcategories */}
            <div>
              <h5 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-rose-500" />
                <span>জনপ্রিয় সাব-ট্যাগ ও আইটেম</span>
              </h5>

              <div className="flex flex-wrap gap-2">
                {currentCatInfo.tags.map((tag, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectCategory(activeSelectedCat, tag)}
                    className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 border border-slate-200 dark:border-slate-700 hover:border-emerald-500 text-slate-800 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-emerald-300 text-xs font-medium transition-all text-left flex items-center gap-1 group"
                  >
                    <span>{tag}</span>
                    <ChevronRight className="w-3 h-3 text-slate-400 group-hover:translate-x-0.5 group-hover:text-emerald-600 transition-transform" />
                  </button>
                ))}
              </div>
            </div>

            {/* Apply & View All in this category */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => handleSelectCategory(activeSelectedCat)}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white rounded-xl font-bold text-xs sm:text-sm shadow-md shadow-emerald-600/25 transition-all flex items-center justify-center gap-2"
              >
                <Package className="w-4 h-4" />
                <span>
                  {currentCatData?.nameBn} এর সকল পণ্য দেখুন ({getProductCount(activeSelectedCat)} টি)
                </span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
