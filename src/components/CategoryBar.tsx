import React from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/sirajganjData';
import {
  LayoutGrid,
  Shirt,
  Smartphone,
  Bike,
  Milk,
  Building2,
  Wheat,
  Armchair,
  Wrench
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

export const CategoryBar: React.FC = () => {
  const { lang, filters, setCategory, products } = useApp();

  const getCount = (catId: string) => {
    if (catId === 'all') return products.filter(p => !p.isSold).length;
    return products.filter(p => p.category === catId && !p.isSold).length;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
          {lang === 'bn' ? 'ক্যাটাগরি অনুযায়ী খুঁজুন' : 'Browse by Category'}
        </h2>
        <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
          {lang === 'bn' ? 'সকল আইটেম স্থানীয়' : 'All local listings'}
        </span>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-2.5">
        {CATEGORIES.map(cat => {
          const IconComponent = iconMap[cat.icon] || LayoutGrid;
          const isSelected = filters.category === cat.id;
          const count = getCount(cat.id);

          return (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id as CategoryId)}
              className={`group flex flex-col items-center p-2.5 rounded-2xl text-center transition-all duration-200 border ${
                isSelected
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/20 scale-[1.02]'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-emerald-300 dark:hover:border-emerald-700 hover:bg-emerald-50/50 dark:hover:bg-slate-800'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center mb-1.5 transition-transform group-hover:scale-110 ${
                  isSelected
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-emerald-600 dark:text-emerald-400'
                }`}
              >
                <IconComponent className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold leading-tight line-clamp-2 min-h-[32px] flex items-center justify-center">
                {lang === 'bn' ? cat.nameBn : cat.nameEn}
              </span>
              <span
                className={`text-[10px] mt-1 px-1.5 py-0.5 rounded-full font-medium ${
                  isSelected
                    ? 'bg-emerald-700 text-emerald-100'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                }`}
              >
                {count} {lang === 'bn' ? 'টি' : 'items'}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
