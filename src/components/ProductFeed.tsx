import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from './ProductCard';
import {
  SlidersHorizontal,
  Sparkles,
  ShieldCheck,
  RotateCcw,
  ArrowUpDown,
  Filter,
  Check,
  Heart,
  PackageSearch,
  PlusCircle
} from 'lucide-react';
import { SIRAJGANJ_AREAS, CATEGORIES } from '../data/sirajganjData';
import { Condition, CategoryId } from '../types';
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

export const ProductFeed: React.FC = () => {
  const {
    products,
    filters,
    setFilters,
    setCategory,
    resetFilters,
    savedProductIds,
    setIsPostAdOpen,
    setIsCategoryDrawerOpen,
    lang
  } = useApp();

  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [activeViewTab, setActiveViewTab] = useState<'all' | 'saved' | 'urgent'>('all');

  // Filter and Sort logic
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Sold status - keep sold products at the bottom unless activeViewTab
      // Saved tab filter
      if (activeViewTab === 'saved') {
        if (!savedProductIds.includes(product.id)) return false;
      }

      // Urgent tab filter
      if (activeViewTab === 'urgent') {
        if (!product.isUrgent) return false;
      }

      // Category filter
      if (filters.category !== 'all' && product.category !== filters.category) {
        return false;
      }

      // Area filter
      if (filters.areaId !== 'all' && product.areaId !== filters.areaId) {
        return false;
      }

      // Condition filter
      if (filters.condition !== 'all' && product.condition !== filters.condition) {
        return false;
      }

      // Urgent only filter
      if (filters.urgentOnly && !product.isUrgent) {
        return false;
      }

      // Verified seller only filter
      if (filters.verifiedSellerOnly && !product.isSellerVerified) {
        return false;
      }

      // Price range
      if (product.price < filters.minPrice || product.price > filters.maxPrice) {
        return false;
      }

      // Search query
      if (filters.searchQuery.trim()) {
        const query = filters.searchQuery.toLowerCase();
        const matchTitle = product.title.toLowerCase().includes(query);
        const matchDesc = product.description.toLowerCase().includes(query);
        const matchArea = product.areaNameBn.toLowerCase().includes(query) || product.areaNameEn.toLowerCase().includes(query);
        const matchTags = product.tags?.some(t => t.toLowerCase().includes(query));
        if (!matchTitle && !matchDesc && !matchArea && !matchTags) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (a.isSold && !b.isSold) return 1;
      if (!a.isSold && b.isSold) return -1;

      if (filters.sortBy === 'price_low') {
        return a.price - b.price;
      }
      if (filters.sortBy === 'price_high') {
        return b.price - a.price;
      }
      if (filters.sortBy === 'rating') {
        return b.sellerRating - a.sellerRating;
      }
      // Default: newest
      return 0;
    });
  }, [products, filters, activeViewTab, savedProductIds]);

  const activeArea = SIRAJGANJ_AREAS.find(a => a.id === filters.areaId);

  return (
    <section id="listings-section" className="max-w-7xl mx-auto px-4 sm:px-6 py-6 scroll-mt-20">
      {/* Top Section Header with View Tabs & Sort */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              {filters.areaId !== 'all'
                ? `${activeArea?.nameBn} এর পণ্যসমূহ`
                : (lang === 'bn' ? 'সিরাজগঞ্জ সদরে সাম্প্রতিক বিজ্ঞাপন' : 'Recent Listings in Sirajganj')}
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-extrabold">
              {filteredProducts.length} টি
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {lang === 'bn' ? 'সরাসরি বিক্রেতার সাথে ফোন বা চ্যাটে কথা বলুন' : 'Contact local sellers directly without middleman'}
          </p>
        </div>

        {/* Action Controls & Tabs */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Quick Tabs: All / Urgent / Saved */}
          <div className="p-1 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center text-xs font-bold">
            <button
              onClick={() => setActiveViewTab('all')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeViewTab === 'all'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              {lang === 'bn' ? 'সকল' : 'All'}
            </button>
            <button
              onClick={() => setActiveViewTab('urgent')}
              className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 ${
                activeViewTab === 'urgent'
                  ? 'bg-white dark:bg-slate-900 text-rose-600 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-rose-600'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'জরুরি' : 'Urgent'}</span>
            </button>
            <button
              onClick={() => setActiveViewTab('saved')}
              className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 ${
                activeViewTab === 'saved'
                  ? 'bg-white dark:bg-slate-900 text-rose-500 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-rose-500'
              }`}
            >
              <Heart className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'পছন্দ তালিকা' : 'Saved'} ({savedProductIds.length})</span>
            </button>
          </div>

          {/* Sort By Selector */}
          <div className="relative">
            <select
              value={filters.sortBy}
              onChange={e => setFilters(prev => ({ ...prev, sortBy: e.target.value as any }))}
              aria-label="সাজানোর ক্রম"
              className="py-2 pl-3 pr-8 bg-white dark:bg-slate-800 rounded-xl text-xs font-bold text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 appearance-none focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="newest">নতুন পণ্য আগে</option>
              <option value="price_low">দাম: কম থেকে বেশি</option>
              <option value="price_high">দাম: বেশি থেকে কম</option>
              <option value="rating">সর্বোচ্চ বিক্রেতা রেটিং</option>
            </select>
            <div className="absolute right-2.5 top-2.5 pointer-events-none text-xs text-slate-400">▼</div>
          </div>

          {/* Mobile Filters Toggle */}
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="lg:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center gap-1.5 text-xs font-bold"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>ফিল্টার</span>
          </button>
        </div>
      </div>

      {/* Sticky Daraz-style Categories Horizontal Scroll Bar on scroll */}
      <div className="sticky top-16 z-20 w-full max-w-full py-2.5 px-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 rounded-2xl mb-6 shadow-sm overflow-hidden">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full max-w-full">
          <button
            onClick={() => setIsCategoryDrawerOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-200/80 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-black shrink-0 hover:bg-emerald-600 hover:text-white transition-all shadow-sm"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>{lang === 'bn' ? 'সব ক্যাটাগরি ☰' : 'All Categories ☰'}</span>
          </button>

          {CATEGORIES.map(cat => {
            const IconComp = iconMap[cat.icon] || LayoutGrid;
            const isCurrent = filters.category === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id as CategoryId)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold shrink-0 transition-all ${
                  isCurrent
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/25 scale-[1.03]'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200/60 dark:border-slate-700'
                }`}
              >
                <IconComp className={`w-3.5 h-3.5 ${isCurrent ? 'text-white' : 'text-emerald-600 dark:text-emerald-400'}`} />
                <span>{lang === 'bn' ? cat.nameBn : cat.nameEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Layout: Filters Sidebar (Desktop) + Product Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Filter Sidebar (lg:col-span-3) */}
        <aside className={`lg:col-span-3 space-y-5 ${showMobileFilters ? 'block' : 'hidden lg:block'}`}>
          <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-5 shadow-sm sticky top-20">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <Filter className="w-4 h-4 text-emerald-600" />
                <span>ফিল্টার সেটিংস</span>
              </h3>
              <button
                onClick={resetFilters}
                className="text-xs text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                রিসেট
              </button>
            </div>

            {/* Condition Filter */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                পণ্যের কন্ডিশন
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { id: 'all', label: 'সব' },
                  { id: 'new', label: 'নতুন' },
                  { id: 'used', label: 'ব্যবহৃত' },
                  { id: 'reconditioned', label: 'রিকন্ডিশন' }
                ].map(c => (
                  <button
                    key={c.id}
                    onClick={() => setFilters(prev => ({ ...prev, condition: c.id as any }))}
                    className={`py-1.5 px-2 rounded-lg text-xs font-medium text-center transition-colors ${
                      filters.condition === c.id
                        ? 'bg-emerald-600 text-white font-bold'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  সর্বোচ্চ মূল্য
                </label>
                <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                  ৳ {filters.maxPrice.toLocaleString('bn-BD')}
                </span>
              </div>
              <input
                type="range"
                min={500}
                max={300000}
                step={1000}
                value={filters.maxPrice}
                onChange={e => setFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
                className="w-full accent-emerald-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>৳ ৫০০</span>
                <span>৳ ৩,০০,০০০+</span>
              </div>
            </div>

            {/* Toggle Badges: Urgent & Verified */}
            <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <label className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 cursor-pointer">
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-rose-500" />
                  কেবল জরুরি বিক্রয়
                </span>
                <input
                  type="checkbox"
                  checked={filters.urgentOnly}
                  onChange={e => setFilters(prev => ({ ...prev, urgentOnly: e.target.checked }))}
                  className="w-4 h-4 text-emerald-600 rounded"
                />
              </label>

              <label className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 cursor-pointer">
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  ভেরিফাইড বিক্রেতা
                </span>
                <input
                  type="checkbox"
                  checked={filters.verifiedSellerOnly}
                  onChange={e => setFilters(prev => ({ ...prev, verifiedSellerOnly: e.target.checked }))}
                  className="w-4 h-4 text-emerald-600 rounded"
                />
              </label>
            </div>
          </div>
        </aside>

        {/* Products Grid (lg:col-span-9) */}
        <main className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            /* Empty State */
            <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
              <PackageSearch className="w-16 h-16 mx-auto text-slate-300 dark:text-slate-700" />
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  {lang === 'bn' ? 'কোনো পণ্য খুঁজে পাওয়া যায়নি' : 'No Listings Found'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto mt-1">
                  {lang === 'bn'
                    ? 'আপনার ফিল্টার পরিবর্তন করে দেখুন অথবা এই ক্যাটাগরিতে প্রথম বিজ্ঞাপনটি আপনিই দিন।'
                    : 'Try clearing filters or be the first to post in this category.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  onClick={resetFilters}
                  className="py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs transition-colors"
                >
                  ফিল্টার রিসেট করুন
                </button>
                <button
                  onClick={() => setIsPostAdOpen(true)}
                  className="py-2.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-emerald-600/20"
                >
                  <PlusCircle className="w-4 h-4" />
                  নতুন বিজ্ঞাপন দিন
                </button>
              </div>
            </div>
          ) : (
            /* Product Cards */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>
    </section>
  );
};
