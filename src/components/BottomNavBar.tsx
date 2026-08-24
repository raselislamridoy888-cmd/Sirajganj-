import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Home,
  LayoutGrid,
  PlusCircle,
  MessageSquare,
  User,
  Sparkles,
  ShoppingBag
} from 'lucide-react';

export const BottomNavBar: React.FC = () => {
  const {
    lang,
    filters,
    resetFilters,
    setIsCategoryDrawerOpen,
    setIsPostAdOpen,
    setIsChatDrawerOpen,
    setIsAuthModalOpen,
    totalUnreadChatCount,
    savedProductIds
  } = useApp();

  const handleHomeClick = () => {
    resetFilters();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isHomeActive = filters.category === 'all' && !filters.searchQuery && filters.areaId === 'all';

  return (
    <nav
      aria-label="নিচের নেভিগেশন বার"
      className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 shadow-[0_-4px_25px_rgba(0,0,0,0.08)] py-1.5 px-3 transition-colors"
    >
      <div className="max-w-md md:max-w-lg mx-auto grid grid-cols-5 items-center">
        {/* 1. Home */}
        <button
          onClick={handleHomeClick}
          className={`flex flex-col items-center justify-center py-1 transition-all group ${
            isHomeActive
              ? 'text-emerald-600 dark:text-emerald-400 font-bold scale-105'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <div className="relative">
            <Home className="w-5 h-5 transition-transform group-hover:scale-110" />
            {isHomeActive && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-emerald-600 dark:bg-emerald-400" />
            )}
          </div>
          <span className="text-[11px] mt-0.5 whitespace-nowrap">
            {lang === 'bn' ? 'হোম' : 'Home'}
          </span>
        </button>

        {/* 2. Categories (Daraz Style) */}
        <button
          onClick={() => setIsCategoryDrawerOpen(true)}
          className={`flex flex-col items-center justify-center py-1 transition-all group ${
            filters.category !== 'all'
              ? 'text-emerald-600 dark:text-emerald-400 font-bold scale-105'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <div className="relative">
            <LayoutGrid className="w-5 h-5 transition-transform group-hover:scale-110" />
            {filters.category !== 'all' && (
              <span className="absolute -top-1 -right-1.5 w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            )}
          </div>
          <span className="text-[11px] mt-0.5 whitespace-nowrap">
            {lang === 'bn' ? 'ক্যাটাগরি' : 'Categories'}
          </span>
        </button>

        {/* 3. Center Action: Post Ad / Sell */}
        <button
          onClick={() => setIsPostAdOpen(true)}
          className="flex flex-col items-center justify-center -mt-4 group focus:outline-none"
        >
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center shadow-lg shadow-emerald-600/30 group-hover:scale-110 active:scale-95 transition-all">
            <PlusCircle className="w-6 h-6 stroke-[2.5]" />
          </div>
          <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 mt-1 whitespace-nowrap">
            {lang === 'bn' ? 'বিজ্ঞাপন' : 'Sell Ad'}
          </span>
        </button>

        {/* 4. Chat / Messages */}
        <button
          onClick={() => setIsChatDrawerOpen(true)}
          className="flex flex-col items-center justify-center py-1 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all group relative"
        >
          <div className="relative">
            <MessageSquare className="w-5 h-5 transition-transform group-hover:scale-110" />
            {totalUnreadChatCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white text-[10px] font-black flex items-center justify-center shadow-sm animate-bounce">
                {totalUnreadChatCount}
              </span>
            )}
          </div>
          <span className="text-[11px] mt-0.5 whitespace-nowrap">
            {lang === 'bn' ? 'মেসেজ' : 'Messages'}
          </span>
        </button>

        {/* 5. Account / Profile */}
        <button
          onClick={() => setIsAuthModalOpen(true)}
          className="flex flex-col items-center justify-center py-1 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all group"
        >
          <div className="relative">
            <User className="w-5 h-5 transition-transform group-hover:scale-110" />
            {savedProductIds.length > 0 && (
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-amber-500" />
            )}
          </div>
          <span className="text-[11px] mt-0.5 whitespace-nowrap">
            {lang === 'bn' ? 'একাউন্ট' : 'Account'}
          </span>
        </button>
      </div>
    </nav>
  );
};
