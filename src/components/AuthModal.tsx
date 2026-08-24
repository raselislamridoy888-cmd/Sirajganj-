import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  UserCheck,
  Phone,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User as UserIcon,
  ShieldCheck,
  MapPin,
  Sparkles,
  Users,
  Check,
  AlertCircle,
  LogOut,
  AtSign,
  ShoppingBag
} from 'lucide-react';
import { SIRAJGANJ_AREAS } from '../data/sirajganjData';
import confetti from 'canvas-confetti';

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    setIsAuthModalOpen,
    registerUser,
    loginUser,
    logoutUser,
    allUsers,
    switchUser,
    currentUser,
    lang,
    setIsOrdersModalOpen
  } = useApp();

  const [mode, setMode] = useState<'register' | 'login' | 'profile' | 'switch'>('register');
  
  // Registration form state
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('017');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [areaId, setAreaId] = useState('ss_road');
  const [isNidVerified, setIsNidVerified] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Login form state
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Feedback/Error message state
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  if (!isAuthModalOpen) return null;

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Validation
    if (!name.trim()) {
      setErrorMessage('অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন।');
      return;
    }

    if (!phone || phone.trim().length < 11) {
      setErrorMessage('অনুগ্রহ করে সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)।');
      return;
    }

    if (email && !email.includes('@')) {
      setErrorMessage('অনুগ্রহ করে সঠিক জিমেইল / ইমেইল অ্যাড্রেস লিখুন (যেমন: name@gmail.com)।');
      return;
    }

    if (!password || password.length < 6) {
      setErrorMessage('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage('পাসওয়ার্ড দুটি মিলছে না! অনুগ্রহ করে একই পাসওয়ার্ড দিন।');
      return;
    }

    const finalEmail = email.trim() || `${phone.replace(/\D/g, '')}@gmail.com`;
    const finalUsername = username.trim() || name.toLowerCase().replace(/\s+/g, '_');

    registerUser({
      name: name.trim(),
      username: finalUsername,
      email: finalEmail,
      phone: phone.trim(),
      password: password,
      areaId: areaId,
      isNidVerified: isNidVerified
    });

    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 }
    });

    setSuccessMessage('আপনার একাউন্ট সফলভাবে তৈরি হয়েছে!');
    setTimeout(() => {
      setIsAuthModalOpen(false);
      setSuccessMessage(null);
    }, 1200);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!loginIdentifier.trim()) {
      setErrorMessage('অনুগ্রহ করে আপনার জিমেইল, মোবাইল নম্বর বা ইউজার নেম লিখুন।');
      return;
    }

    if (!loginPassword) {
      setErrorMessage('অনুগ্রহ করে পাসওয়ার্ড প্রদান করুন।');
      return;
    }

    const res = loginUser(loginIdentifier.trim(), loginPassword);
    if (!res.success) {
      setErrorMessage(res.message);
      return;
    }

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 }
    });

    setSuccessMessage(res.message);
    setTimeout(() => {
      setIsAuthModalOpen(false);
      setSuccessMessage(null);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 md:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col my-auto max-h-[92vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/90 dark:bg-slate-900/90 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold shadow-md shadow-emerald-600/20">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white leading-tight">
                {mode === 'register' && (lang === 'bn' ? 'নতুন একাউন্ট তৈরি করুন' : 'Create Account')}
                {mode === 'login' && (lang === 'bn' ? 'লগইন করুন' : 'Sign In')}
                {mode === 'profile' && (lang === 'bn' ? 'আমার একাউন্ট প্রোফাইল' : 'My Account Profile')}
                {mode === 'switch' && (lang === 'bn' ? 'সদস্য পরিবর্তন করুন' : 'Switch Active User')}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {mode === 'register' ? 'জিমেইল, পাসওয়ার্ড ও মোবাইল দিয়ে নিবন্ধন করুন' : 'সিরাজগঞ্জ হাটে আপনার কেনাবেচা পরিচালনা করুন'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsAuthModalOpen(false)}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switchers */}
        <div className="grid grid-cols-4 border-b border-slate-200 dark:border-slate-800 text-xs font-extrabold bg-slate-50 dark:bg-slate-950 shrink-0">
          <button
            onClick={() => { setMode('register'); setErrorMessage(null); }}
            className={`py-3 text-center transition-colors border-b-2 ${
              mode === 'register'
                ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400 bg-white dark:bg-slate-900 shadow-sm'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            রেজিস্ট্রেশন
          </button>
          <button
            onClick={() => { setMode('login'); setErrorMessage(null); }}
            className={`py-3 text-center transition-colors border-b-2 ${
              mode === 'login'
                ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400 bg-white dark:bg-slate-900 shadow-sm'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            লগইন
          </button>
          <button
            onClick={() => { setMode('profile'); setErrorMessage(null); }}
            className={`py-3 text-center transition-colors border-b-2 ${
              mode === 'profile'
                ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400 bg-white dark:bg-slate-900 shadow-sm'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            প্রোফাইল
          </button>
          <button
            onClick={() => { setMode('switch'); setErrorMessage(null); }}
            className={`py-3 text-center transition-colors border-b-2 ${
              mode === 'switch'
                ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400 bg-white dark:bg-slate-900 shadow-sm'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            সুইচ ইউজার
          </button>
        </div>

        {/* Modal Body with Scroll */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-4">
          {/* Alerts */}
          {errorMessage && (
            <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{errorMessage}</span>
            </div>
          )}

          {successMessage && (
            <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-2 animate-in fade-in">
              <Check className="w-4 h-4 shrink-0 text-emerald-600" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* 1. REGISTRATION FORM */}
          {mode === 'register' && (
            <form onSubmit={handleRegister} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    আপনার পূর্ণ নাম *
                  </label>
                  <div className="relative">
                    <UserIcon className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder="মোঃ রাসেল আহমেদ"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                    />
                  </div>
                </div>

                {/* Username */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    ইউজার নেম (Username)
                  </label>
                  <div className="relative">
                    <AtSign className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="rasel_sirajganj"
                      value={username}
                      onChange={e => setUsername(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                    />
                  </div>
                </div>
              </div>

              {/* Gmail / Email */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  জিমেইল / ইমেইল অ্যাড্রেস *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 w-4 h-4 text-emerald-600" />
                  <input
                    type="email"
                    required
                    placeholder="example@gmail.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                  />
                </div>
              </div>

              {/* Mobile Phone Number */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  মোবাইল নম্বর *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <input
                    type="tel"
                    required
                    placeholder="01712-345678"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono font-medium"
                  />
                </div>
              </div>

              {/* Passwords */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    গোপন পাসওয়ার্ড * (কমপক্ষে ৬ অক্ষর)
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      placeholder="******"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      className="w-full pl-9 pr-9 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    পাসওয়ার্ড নিশ্চিত করুন *
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      required
                      placeholder="******"
                      value={confirmPassword}
                      onChange={e => setConfirmPassword(e.target.value)}
                      className="w-full pl-9 pr-9 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Area Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  সিরাজগঞ্জ সদর এলাকা / ইউনিয়ন *
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-emerald-600" />
                  <select
                    value={areaId}
                    onChange={e => setAreaId(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                  >
                    {SIRAJGANJ_AREAS.filter(a => a.id !== 'all').map(a => (
                      <option key={a.id} value={a.id}>
                        {a.nameBn} ({a.popularFor || 'সদর এলাকা'})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Trust Badge */}
              <label className="flex items-start gap-2.5 p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/80 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isNidVerified}
                  onChange={e => setIsNidVerified(e.target.checked)}
                  className="w-4 h-4 text-emerald-600 rounded mt-0.5"
                />
                <div className="text-xs">
                  <span className="font-bold text-emerald-950 dark:text-emerald-300 block">
                    জাতীয় পরিচয়পত্র (NID) ও মোবাইল ভেরিফিকেশন সক্রিয় করুন
                  </span>
                  <span className="text-[11px] text-emerald-700 dark:text-emerald-400">
                    বিজ্ঞাপনে বিশ্বস্ত বিক্রেতার গ্রিন ভেরিফাইড ব্যাজ যুক্ত হবে
                  </span>
                </div>
              </label>

              <button
                type="submit"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white rounded-xl font-black text-xs sm:text-sm shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>নতুন একাউন্ট তৈরি সম্পন্ন করুন</span>
              </button>
            </form>
          )}

          {/* 2. LOGIN FORM */}
          {mode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  জিমেইল / মোবাইল নম্বর / ইউজার নেম *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="example@gmail.com বা 01712-345678"
                    value={loginIdentifier}
                    onChange={e => setLoginIdentifier(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    পাসওয়ার্ড *
                  </label>
                  <span className="text-[11px] text-emerald-600 font-semibold cursor-pointer hover:underline">
                    পাসওয়ার্ড ডেমো: password123
                  </span>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <input
                    type={showLoginPassword ? 'text' : 'password'}
                    required
                    placeholder="আপনার পাসওয়ার্ড দিন"
                    value={loginPassword}
                    onChange={e => setLoginPassword(e.target.value)}
                    className="w-full pl-9 pr-9 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword(!showLoginPassword)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white rounded-xl font-black text-xs sm:text-sm shadow-md shadow-emerald-600/20 transition-all flex items-center justify-center gap-2"
              >
                <UserCheck className="w-4 h-4" />
                <span>লগইন করুন</span>
              </button>

              <div className="pt-2 text-center">
                <p className="text-xs text-slate-500">
                  অ্যাকাউন্ট নেই?{' '}
                  <button
                    type="button"
                    onClick={() => { setMode('register'); setErrorMessage(null); }}
                    className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline"
                  >
                    নতুন একাউন্ট তৈরি করুন
                  </button>
                </p>
              </div>
            </form>
          )}

          {/* 3. CURRENT USER PROFILE */}
          {mode === 'profile' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-800 to-teal-900 text-white shadow-md">
                <div className="flex items-center gap-3.5">
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-14 h-14 rounded-full object-cover ring-2 ring-emerald-400"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-extrabold text-base truncate">{currentUser.name}</h4>
                      {currentUser.isVerified && (
                        <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-emerald-100/80 truncate">
                      {currentUser.email || `${currentUser.phone}@gmail.com`}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/20 text-white font-bold">
                        ★ {currentUser.rating} ({currentUser.totalReviews} রিভিউ)
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 space-y-2.5 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-200/60 dark:border-slate-700/60">
                  <span className="text-slate-500 font-semibold">মোবাইল নম্বর:</span>
                  <span className="font-bold text-slate-900 dark:text-white font-mono">{currentUser.phone}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200/60 dark:border-slate-700/60">
                  <span className="text-slate-500 font-semibold">জিমেইল / ইমেইল:</span>
                  <span className="font-bold text-slate-900 dark:text-white">{currentUser.email || 'নাই'}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200/60 dark:border-slate-700/60">
                  <span className="text-slate-500 font-semibold">ইউজার নেম:</span>
                  <span className="font-bold text-slate-900 dark:text-white">{currentUser.username || currentUser.name}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200/60 dark:border-slate-700/60">
                  <span className="text-slate-500 font-semibold">সিরাজগঞ্জ এলাকা:</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    {SIRAJGANJ_AREAS.find(a => a.id === currentUser.locationArea)?.nameBn || currentUser.locationArea}
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-500 font-semibold">সদস্য পদ:</span>
                  <span className="font-bold text-slate-900 dark:text-white">{currentUser.memberSince}</span>
                </div>
              </div>

              {/* View bKash Orders Button */}
              <button
                type="button"
                onClick={() => {
                  setIsAuthModalOpen(false);
                  setIsOrdersModalOpen(true);
                }}
                className="w-full py-3 rounded-xl bg-pink-50 hover:bg-pink-100 dark:bg-pink-950/40 dark:hover:bg-pink-900/60 border border-pink-200 dark:border-pink-900 text-[#E2136E] font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>আমার বিকাশ অর্ডারসমূহ ও ডেলিভারি হিস্ট্রি</span>
              </button>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setMode('switch')}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  অন্য একাউন্টে যান
                </button>
                <button
                  type="button"
                  onClick={() => {
                    logoutUser();
                    setIsAuthModalOpen(false);
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900 font-bold text-xs hover:bg-rose-100 transition-colors flex items-center justify-center gap-1"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>লগআউট</span>
                </button>
              </div>
            </div>
          )}

          {/* 4. SWITCH DEMO USER */}
          {mode === 'switch' && (
            <div className="space-y-2">
              <p className="text-xs text-slate-500 mb-2">
                যেকোনো নিবন্ধিত প্রোফাইলে সুইচ করে অ্যাপটি পরীক্ষা করুন:
              </p>
              {allUsers.map(u => (
                <button
                  key={u.id}
                  onClick={() => {
                    switchUser(u.id);
                    setIsAuthModalOpen(false);
                  }}
                  className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between transition-all ${
                    u.id === currentUser.id
                      ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 shadow-sm'
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={u.avatar}
                      alt=""
                      className="w-10 h-10 rounded-full object-cover ring-1 ring-slate-200"
                    />
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1">
                        <span>{u.name}</span>
                        {u.isVerified && (
                          <ShieldCheck className="w-3 h-3 text-emerald-600" />
                        )}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        {u.email || u.phone} • ★ {u.rating}
                      </div>
                    </div>
                  </div>
                  {u.id === currentUser.id ? (
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-100 dark:bg-emerald-900 px-2 py-0.5 rounded-full">
                      বর্তমান
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-slate-400">সুইচ করুন</span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

