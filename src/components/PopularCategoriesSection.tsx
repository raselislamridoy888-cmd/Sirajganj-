import React from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/sirajganjData';
import {
  ChevronRight,
  Sparkles,
  LayoutGrid,
  Shirt,
  Smartphone,
  Bike,
  Milk,
  Building2,
  Wheat,
  Armchair,
  Wrench,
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

const CATEGORY_IMAGES: Record<string, string> = {
  all: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=200&auto=format&fit=crop&q=80',
  tant_clothing: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=200&auto=format&fit=crop&q=80',
  electronics: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200&auto=format&fit=crop&q=80',
  vehicles: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=200&auto=format&fit=crop&q=80',
  cattle_dairy: 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=200&auto=format&fit=crop&q=80',
  property: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=200&auto=format&fit=crop&q=80',
  agriculture: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200&auto=format&fit=crop&q=80',
  home_furniture: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=200&auto=format&fit=crop&q=80',
  services: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=200&auto=format&fit=crop&q=80'
};

export const PopularCategoriesSection: React.FC = () => {
  const {
    lang,
    filters,
    setCategory,
    products,
    setIsCategoryDrawerOpen
  } = useApp();

  const getProductCount = (catId: string) => {
    if (catId === 'all') return products.filter(p => !p.isSold).length;
    return products.filter(p => p.category === catId && !p.isSold).length;
  };

  const handleCategorySelect = (catId: CategoryId) => {
    setCategory(catId);
    const el = document.getElementById('listings-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm">
        {/* Header: Exact Daraz style "Popular Categories For You" / "Scroll More >" */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">
          <div>
            <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white tracking-tight">
              Popular Categories For You
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'bn' ? 'আপনার জন্য জনপ্রিয় ক্যাটাগরি' : 'Handpicked local product collections'}
            </p>
          </div>

          <button
            onClick={() => setIsCategoryDrawerOpen(true)}
            className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 flex items-center gap-0.5 group"
          >
            <span>Scroll More</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Horizontally Scrollable Categories Row */}
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-2 pt-1">
          {CATEGORIES.map(cat => {
            const IconComp = iconMap[cat.icon] || LayoutGrid;
            const isSelected = filters.category === cat.id;
            const img = CATEGORY_IMAGES[cat.id] || CATEGORY_IMAGES.all;
            const count = getProductCount(cat.id);

            return (
              <button
                key={cat.id}
                onClick={() => handleCategorySelect(cat.id as CategoryId)}
                className={`flex-shrink-0 w-28 sm:w-32 flex flex-col items-center p-2.5 rounded-2xl text-center transition-all duration-200 border group ${
                  isSelected
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 shadow-md ring-2 ring-emerald-500/20'
                    : 'bg-slate-50/80 dark:bg-slate-800/60 hover:bg-emerald-50/40 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-700'
                }`}
              >
                {/* Circular image with icon badge */}
                <div className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-full overflow-hidden mb-2 ring-2 ring-slate-200 dark:ring-slate-700 group-hover:ring-emerald-500 transition-all shadow-sm">
                  <img
                    src={img}
                    alt={cat.nameBn}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                  <div className="absolute bottom-0.5 right-0.5 w-5 h-5 rounded-full bg-white dark:bg-slate-900 text-emerald-600 flex items-center justify-center shadow">
                    <IconComp className="w-3 h-3" />
                  </div>
                </div>

                <span className="text-[11px] sm:text-xs font-bold text-slate-800 dark:text-slate-200 leading-tight line-clamp-2 min-h-[28px] flex items-center justify-center">
                  {lang === 'bn' ? cat.nameBn : cat.nameEn}
                </span>

                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold mt-1">
                  {count} {lang === 'bn' ? 'টি পণ্য' : 'items'}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
