import React from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  MapPin,
  Compass,
  TrendingUp,
  Store,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { SIRAJGANJ_AREAS } from '../data/sirajganjData';

export const LocationRadar: React.FC = () => {
  const {
    isLocationRadarOpen,
    setIsLocationRadarOpen,
    setArea,
    products,
    lang
  } = useApp();

  if (!isLocationRadarOpen) return null;

  const getAreaListingCount = (areaId: string) => {
    if (areaId === 'all') return products.filter(p => !p.isSold).length;
    return products.filter(p => p.areaId === areaId && !p.isSold).length;
  };

  const handleSelectArea = (areaId: string) => {
    setArea(areaId);
    setIsLocationRadarOpen(false);
    // Smooth scroll down to listings
    const element = document.getElementById('listings-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 md:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/80 dark:bg-slate-900/80">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-600/20">
              <Compass className="w-5 h-5 animate-spin-slow" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                {lang === 'bn' ? 'সিরাজগঞ্জ সদর এরিয়া রেডার ও ম্যাপ' : 'Sirajganj Sadar Area Radar'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'bn' ? 'ইউনিয়ন ও ওয়ার্ড অনুযায়ী আপনার নিকতবর্তী পণ্য খুঁজুন' : 'Select union or ward to filter nearby products'}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsLocationRadarOpen(false)}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-800 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Radar Map Graphic & Area Grid */}
        <div className="overflow-y-auto p-6 space-y-6">
          {/* Visual Sirajganj Geographic Map Illustration */}
          <div className="relative rounded-2xl bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 p-6 text-white border border-emerald-900/40 overflow-hidden">
            <div className="absolute -right-10 -bottom-10 w-72 h-72 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
            <div className="absolute -left-10 -top-10 w-72 h-72 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />

            <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
              <div className="max-w-md space-y-2 text-center md:text-left">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                  <Sparkles className="w-3.5 h-3.5" />
                  যমুনা নদীর তীরে অবস্থিত সিরাজগঞ্জ সদর
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  {lang === 'bn' ? 'স্থানীয় কেনাবেচার সেরা হটস্পট' : 'Top Local Trade Hubs'}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {lang === 'bn'
                    ? 'এস এস রোড ও বাজার স্টেশন থেকে তাঁত পল্লী খোকশাবাড়ী এবং কড্ডার মোড় পর্যন্ত ১৮+ এরিয়ায় সরাসরি কেনাবেচা চলছে।'
                    : 'Real-time commerce across 18+ unions, wards and commercial corridors.'}
                </p>
              </div>

              {/* Quick Hotspot Badges */}
              <div className="grid grid-cols-2 gap-2.5 w-full md:w-auto">
                <button
                  onClick={() => handleSelectArea('ss_road')}
                  className="p-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur border border-white/15 text-left transition-all group"
                >
                  <div className="text-xs font-black text-white flex items-center justify-between">
                    <span>এস এস রোড</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform text-emerald-400" />
                  </div>
                  <div className="text-[10px] text-emerald-300 mt-0.5">
                    {getAreaListingCount('ss_road')} টি সক্রিয় পণ্য
                  </div>
                </button>

                <button
                  onClick={() => handleSelectArea('bazar_station')}
                  className="p-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur border border-white/15 text-left transition-all group"
                >
                  <div className="text-xs font-black text-white flex items-center justify-between">
                    <span>বাজার স্টেশন</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform text-emerald-400" />
                  </div>
                  <div className="text-[10px] text-emerald-300 mt-0.5">
                    {getAreaListingCount('bazar_station')} টি সক্রিয় পণ্য
                  </div>
                </button>

                <button
                  onClick={() => handleSelectArea('khokshabari')}
                  className="p-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur border border-white/15 text-left transition-all group"
                >
                  <div className="text-xs font-black text-white flex items-center justify-between">
                    <span>খোকশাবাড়ী (তাঁত)</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform text-emerald-400" />
                  </div>
                  <div className="text-[10px] text-emerald-300 mt-0.5">
                    {getAreaListingCount('khokshabari')} টি সক্রিয় পণ্য
                  </div>
                </button>

                <button
                  onClick={() => handleSelectArea('shialkol')}
                  className="p-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur border border-white/15 text-left transition-all group"
                >
                  <div className="text-xs font-black text-white flex items-center justify-between">
                    <span>শিয়ালকোল (ডেইরি)</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform text-emerald-400" />
                  </div>
                  <div className="text-[10px] text-emerald-300 mt-0.5">
                    {getAreaListingCount('shialkol')} টি সক্রিয় পণ্য
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Complete Area & Union Grid */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
              {lang === 'bn' ? 'সিরাজগঞ্জ সদরের সকল এলাকা ও ইউনিয়ন তালিকা' : 'All Sirajganj Sadar Wards & Unions'}
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {SIRAJGANJ_AREAS.map(area => {
                const count = getAreaListingCount(area.id);

                return (
                  <button
                    key={area.id}
                    onClick={() => handleSelectArea(area.id)}
                    className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 hover:bg-emerald-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-emerald-500 text-left transition-all flex items-center justify-between group"
                  >
                    <div className="min-w-0 pr-2">
                      <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 truncate">
                        {lang === 'bn' ? area.nameBn : area.nameEn}
                      </div>
                      {area.popularFor && (
                        <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                          {area.popularFor}
                        </div>
                      )}
                    </div>

                    <span className="shrink-0 px-2 py-1 rounded-full bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 text-xs font-bold border border-slate-200 dark:border-slate-700 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                      {count} টি
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
