import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  PlusCircle,
  MessageSquare,
  Moon,
  Sun,
  ShieldAlert,
  MapPin,
  Heart,
  ChevronDown,
  UserCheck,
  LogOut,
  Users,
  Check,
  ShoppingBag,
  Receipt
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    theme,
    toggleTheme,
    lang,
    setLang,
    currentUser,
    allUsers,
    switchUser,
    setIsPostAdOpen,
    setIsAuthModalOpen,
    setIsChatDrawerOpen,
    setIsSafetyModalOpen,
    setIsLocationRadarOpen,
    setIsOrdersModalOpen,
    orders,
    totalUnreadChatCount,
    savedProductIds,
    setCategory,
    setArea,
    resetFilters
  } = useApp();

  const myOrdersCount = orders.filter(
    o => o.buyerId === currentUser.id || o.buyerPhone === currentUser.phone
  ).length;

  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full max-w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Zone 1: Brand Title (Single text element) */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0 min-w-0">
          <button
            onClick={() => {
              resetFilters();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg group"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-emerald-600 dark:bg-emerald-500 text-white flex items-center justify-center font-black text-base sm:text-lg shadow-sm shadow-emerald-600/20 group-hover:scale-105 transition-transform shrink-0">
              সি
            </div>
            <span className="font-extrabold text-lg sm:text-xl md:text-2xl tracking-tight text-slate-900 dark:text-white whitespace-nowrap truncate">
              {lang === 'bn' ? 'সিরাজগঞ্জ বাজার' : 'Sirajganj Haat'}
            </span>
          </button>
        </div>

        {/* Zone 2: Navigation links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
          <button
            onClick={() => resetFilters()}
            className="px-3 py-2 rounded-lg hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap transition-colors"
          >
            {lang === 'bn' ? 'সব পণ্য' : 'All Listings'}
          </button>
          <button
            onClick={() => {
              resetFilters();
              setCategory('tant_clothing');
            }}
            className="px-3 py-2 rounded-lg hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap transition-colors"
          >
            {lang === 'bn' ? 'তাঁত ও শাড়ি' : 'Sirajganj Tant'}
          </button>
          <button
            onClick={() => {
              resetFilters();
              setCategory('cattle_dairy');
            }}
            className="px-3 py-2 rounded-lg hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap transition-colors"
          >
            {lang === 'bn' ? 'ডেইরি ও গবাদিপশু' : 'Dairy & Cattle'}
          </button>
          <button
            onClick={() => setIsLocationRadarOpen(true)}
            className="px-3 py-2 rounded-lg hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap flex items-center gap-1.5 transition-colors text-emerald-700 dark:text-emerald-400 font-semibold"
          >
            <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            {lang === 'bn' ? 'সদর এরিয়া ম্যাপ' : 'Sadar Map'}
          </button>
          <button
            onClick={() => setIsSafetyModalOpen(true)}
            className="px-3 py-2 rounded-lg hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap flex items-center gap-1.5 transition-colors"
          >
            <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />
            {lang === 'bn' ? 'নিরাপদ লেনদেন' : 'Safety Guide'}
          </button>
        </nav>

        {/* Zone 3: Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Language Switcher */}
          <button
            onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
            aria-label="Toggle language"
            className="px-2 sm:px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            {lang === 'bn' ? 'EN' : 'বাং'}
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-1.5 sm:p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Desktop Orders Button */}
          <button
            onClick={() => setIsOrdersModalOpen(true)}
            aria-label="View bKash Orders"
            className="hidden sm:flex relative p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-pink-50 dark:hover:bg-pink-950/40 hover:text-[#E2136E] transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            {myOrdersCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#E2136E] text-white rounded-full text-[10px] font-bold flex items-center justify-center">
                {myOrdersCount}
              </span>
            )}
          </button>

          {/* Desktop Chat Messenger Button */}
          <button
            onClick={() => setIsChatDrawerOpen(true)}
            aria-label="Open messages"
            className="hidden sm:flex relative p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <MessageSquare className="w-5 h-5" />
            {totalUnreadChatCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-emerald-600 text-white rounded-full text-[10px] font-bold flex items-center justify-center animate-pulse">
                {totalUnreadChatCount}
              </span>
            )}
          </button>

          {/* User Account / Multi-user profile trigger */}
          <div className="relative" ref={userMenuRef}>
            <button
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              className="flex items-center gap-1.5 p-1 sm:p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
            >
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover ring-2 ring-emerald-500/40"
              />
              <div className="hidden md:block text-left">
                <div className="text-xs font-bold text-slate-900 dark:text-white max-w-[100px] truncate">
                  {currentUser.name}
                </div>
                <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                  {lang === 'bn' ? 'সক্রিয় একাউন্ট' : 'Active'}
                </div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-500 hidden sm:block" />
            </button>

            {/* Dropdown Menu */}
            {isUserMenuOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.name}
                      className="w-11 h-11 rounded-full object-cover ring-2 ring-emerald-500"
                    />
                    <div className="overflow-hidden">
                      <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                        {currentUser.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {currentUser.email || currentUser.phone}
                      </p>
                      <div className="flex items-center gap-1 mt-1">
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                          <UserCheck className="w-3 h-3" />
                          {currentUser.isVerified ? (lang === 'bn' ? 'ভেরিফাইড সদস্য' : 'Verified') : 'সদস্য'}
                        </span>
                        <span className="text-[11px] text-amber-500 font-bold ml-1">
                          ★ {currentUser.rating} ({currentUser.totalReviews})
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Switch Multi-User Profile for testing */}
                <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 px-2 mb-1.5">
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      {lang === 'bn' ? 'ব্যবহারকারী পরিবর্তন করুন' : 'Switch Active User'}
                    </span>
                    <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-slate-600 dark:text-slate-400">
                      {allUsers.length} জন
                    </span>
                  </div>
                  <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
                    {allUsers.map(user => (
                      <button
                        key={user.id}
                        onClick={() => {
                          switchUser(user.id);
                          setIsUserMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between p-2 rounded-xl text-left text-xs transition-colors ${
                          user.id === currentUser.id
                            ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 font-medium'
                            : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <img
                            src={user.avatar}
                            alt=""
                            className="w-6 h-6 rounded-full object-cover"
                          />
                          <div className="truncate">
                            <span className="font-semibold block truncate">{user.name}</span>
                            <span className="text-[10px] text-slate-400 truncate block">{user.email || user.phone}</span>
                          </div>
                        </div>
                        {user.id === currentUser.id && (
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-2 space-y-1">
                  <button
                    onClick={() => {
                      setIsUserMenuOpen(false);
                      setIsOrdersModalOpen(true);
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-pink-50 dark:hover:bg-pink-950/40 hover:text-[#E2136E] flex items-center justify-between transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <ShoppingBag className="w-4 h-4 text-[#E2136E]" />
                      <span>{lang === 'bn' ? 'আমার বিকাশ অর্ডারসমূহ' : 'My bKash Orders'}</span>
                    </span>
                    {myOrdersCount > 0 && (
                      <span className="px-1.5 py-0.2 bg-[#E2136E] text-white text-[10px] rounded-full font-bold">
                        {myOrdersCount}
                      </span>
                    )}
                  </button>

                  <button
                    onClick={() => {
                      setIsUserMenuOpen(false);
                      setIsAuthModalOpen(true);
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 transition-colors"
                  >
                    <PlusCircle className="w-4 h-4 text-emerald-600" />
                    {lang === 'bn' ? 'নতুন একাউন্ট তৈরি / লগইন' : 'Register / Login'}
                  </button>
                  <button
                    onClick={() => {
                      setIsUserMenuOpen(false);
                      setIsSafetyModalOpen(true);
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 transition-colors"
                  >
                    <ShieldAlert className="w-4 h-4 text-amber-500" />
                    {lang === 'bn' ? 'নিরাপদ কেনাবেচার নিয়ম' : 'Safety Rules'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Primary Action Button: Post Ad (Desktop) */}
          <button
            onClick={() => setIsPostAdOpen(true)}
            className="hidden sm:flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs sm:text-sm shadow-md shadow-emerald-600/20 active:scale-95 transition-all whitespace-nowrap"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{lang === 'bn' ? 'বিজ্ঞাপন দিন' : 'Post Ad'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
