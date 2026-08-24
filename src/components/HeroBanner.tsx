import React from 'react';
import { useApp } from '../context/AppContext';
import { Search, MapPin, Sparkles, Shield, TrendingUp, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { SIRAJGANJ_AREAS } from '../data/sirajganjData';

export const HeroBanner: React.FC = () => {
  const {
    lang,
    filters,
    setFilters,
    setArea,
    setSearchQuery,
    resetFilters,
    products,
    setIsLocationRadarOpen,
  } = useApp();

  const totalListings = products.length;
  const activeUrgentCount = products.filter(p => p.isUrgent && !p.isSold).length;

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-emerald-50/70 via-slate-50 to-white dark:from-slate-900 dark:via-slate-900/80 dark:to-slate-950 border-b border-slate-200/80 dark:border-slate-800 transition-colors pt-8 pb-10">
      {/* Subtle decorative background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] opacity-15 dark:opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 text-xs font-bold mb-4 shadow-sm border border-emerald-200/60 dark:border-emerald-800">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>
              {lang === 'bn'
                ? 'সিরাজগঞ্জ সদর উপজেলার ১ নম্বর স্থানীয় অনলাইন বাজার'
                : 'Sirajganj Sadar #1 Verified Community Marketplace'}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight mb-3">
            {lang === 'bn' ? (
              <>
                সিরাজগঞ্জ সদরে সহজে <span className="text-emerald-600 dark:text-emerald-400">কেনাবেচা</span> করুন
              </>
            ) : (
              <>
                Buy & Sell Easily in <span className="text-emerald-600 dark:text-emerald-400">Sirajganj Sadar</span>
              </>
            )}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            {lang === 'bn'
              ? 'তাঁতের শাড়ি, মোবাইল, ব্যবহৃত বাইক, খামারের গরু-ঘি থেকে শুরু করে ফ্ল্যাট ভাড়া — সরাসরি স্থানীয় ক্রেতা-বিক্রেতার সাথে যোগাযোগ করুন।'
              : 'Handloom sarees, smartphones, bikes, pure dairy, cattle, property rentals and local services with direct contact.'}
          </p>
        </div>

        {/* Search and Area Filter Bar */}
        <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 rounded-2xl shadow-xl shadow-slate-900/5 dark:shadow-black/40 border border-slate-200 dark:border-slate-800 p-2.5 sm:p-3 transition-all">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
            {/* Search Input */}
            <div className="sm:col-span-6 relative flex items-center">
              <Search className="absolute left-3.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder={
                  lang === 'bn'
                    ? 'কি খুঁজছেন? (যেমন: তাঁত শাড়ি, FZS বাইক, গরু, আইফোন)'
                    : 'Search products in Sirajganj...'
                }
                value={filters.searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-3 py-2.5 bg-slate-50 dark:bg-slate-800/80 rounded-xl text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 border border-transparent focus:border-emerald-500 transition-all"
              />
            </div>

            {/* Location Selector */}
            <div className="sm:col-span-4 relative flex items-center">
              <MapPin className="absolute left-3.5 w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <select
                value={filters.areaId}
                onChange={e => setArea(e.target.value)}
                className="w-full pl-10 pr-8 py-2.5 bg-slate-50 dark:bg-slate-800/80 rounded-xl text-sm text-slate-900 dark:text-white appearance-none focus:outline-none focus:ring-2 focus:ring-emerald-500 border border-transparent focus:border-emerald-500 transition-all font-medium"
              >
                {SIRAJGANJ_AREAS.map(area => (
                  <option key={area.id} value={area.id}>
                    {lang === 'bn' ? area.nameBn : area.nameEn}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 pointer-events-none text-xs text-slate-400">▼</div>
            </div>

            {/* Area Explorer / Reset Action */}
            <div className="sm:col-span-2 flex items-center gap-1.5">
              <button
                onClick={() => setIsLocationRadarOpen(true)}
                className="w-full py-2.5 px-3 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:hover:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors border border-emerald-200 dark:border-emerald-800"
              >
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{lang === 'bn' ? 'ম্যাপ ভিউ' : 'Map'}</span>
              </button>

              {(filters.searchQuery || filters.areaId !== 'all' || filters.category !== 'all') && (
                <button
                  onClick={resetFilters}
                  title="ফিল্টার রিসেট করুন"
                  className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Quick Location Pills */}
          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 text-xs">
            <span className="text-slate-500 dark:text-slate-400 font-semibold shrink-0">
              {lang === 'bn' ? 'জনপ্রিয় এলাকা:' : 'Popular Areas:'}
            </span>
            {[
              { id: 'ss_road', label: 'এস এস রোড' },
              { id: 'bazar_station', label: 'বাজার স্টেশন' },
              { id: 'eliot_bridge', label: 'ইলিয়ট ব্রিজ' },
              { id: 'kodda_mor', label: 'কড্ডার মোড়' },
              { id: 'shialkol', label: 'শিয়ালকোল' },
              { id: 'khokshabari', label: 'খোকশাবাড়ী' },
            ].map(pill => (
              <button
                key={pill.id}
                onClick={() => setArea(pill.id)}
                className={`px-2.5 py-1 rounded-full shrink-0 transition-all font-medium text-xs ${
                  filters.areaId === pill.id
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Community Highlights */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-4xl mx-auto mt-6">
          <div className="p-3 bg-white/80 dark:bg-slate-900/60 rounded-xl border border-slate-200/80 dark:border-slate-800/80 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                {totalListings}+
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {lang === 'bn' ? 'সক্রিয় বিজ্ঞাপন' : 'Live Ads'}
              </div>
            </div>
          </div>

          <div className="p-3 bg-white/80 dark:bg-slate-900/60 rounded-xl border border-slate-200/80 dark:border-slate-800/80 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                {activeUrgentCount} টি
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {lang === 'bn' ? 'জরুরি বিক্রয়' : 'Urgent Deals'}
              </div>
            </div>
          </div>

          <div className="p-3 bg-white/80 dark:bg-slate-900/60 rounded-xl border border-slate-200/80 dark:border-slate-800/80 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-slate-900 dark:text-white">১০০% ফ্রি</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {lang === 'bn' ? 'লোকাল যোগাযোগ' : 'Direct Call & Chat'}
              </div>
            </div>
          </div>

          <div className="p-3 bg-white/80 dark:bg-slate-900/60 rounded-xl border border-slate-200/80 dark:border-slate-800/80 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-slate-900 dark:text-white">১৮+ এলাকা</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {lang === 'bn' ? 'সিরাজগঞ্জ সদর' : 'Sadar Coverage'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
