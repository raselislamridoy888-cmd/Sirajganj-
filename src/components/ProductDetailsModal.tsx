import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  MapPin,
  Star,
  ShieldCheck,
  Heart,
  Phone,
  MessageSquare,
  Share2,
  Calendar,
  Eye,
  CheckCircle2,
  Send,
  AlertTriangle,
  Sparkles,
  User,
  Trash2,
  CheckCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const ProductDetailsModal: React.FC = () => {
  const {
    activeProductModal,
    setActiveProductModal,
    lang,
    currentUser,
    startOrOpenChat,
    toggleSaveProduct,
    isProductSaved,
    setViewingSellerProfile,
    deleteProduct,
    markAsSold,
    allUsers,
    sendMessage,
    conversations,
    openBkashOrder
  } = useApp();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [offerInput, setOfferInput] = useState('');
  const [isOfferSent, setIsOfferSent] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  if (!activeProductModal) return null;

  const product = activeProductModal;
  const isOwner = currentUser.id === product.sellerId;
  const isSaved = isProductSaved(product.id);
  const fullSeller = allUsers.find(u => u.id === product.sellerId) || {
    id: product.sellerId,
    name: product.sellerName,
    phone: product.sellerPhone,
    avatar: product.sellerAvatar,
    rating: product.sellerRating,
    totalReviews: product.sellerTotalReviews,
    isVerified: product.isSellerVerified,
    memberSince: '২০২৩ সাল',
    locationArea: product.areaId,
  };

  const handleMakeOffer = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseInt(offerInput);
    if (!amount || amount <= 0) return;

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 }
    });

    startOrOpenChat(product);
    setIsOfferSent(true);
    setTimeout(() => {
      // Find the open conversation
      const currentConv = conversations.find(c => c.productId === product.id);
      if (currentConv) {
        sendMessage(
          currentConv.id,
          `ভাই, আমি আপনার পণ্যটির জন্য ৳${amount.toLocaleString('bn-BD')} অফার করছি। আপনি কি সম্মত আছেন?`,
          true,
          amount
        );
      }
    }, 300);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(product.sellerPhone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 md:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header Bar */}
        <div className="px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/70 dark:bg-slate-900/70">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
              {lang === 'bn' ? product.areaNameBn : product.areaNameEn}
            </span>
            <span className="text-xs text-slate-400 flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" />
              {product.views} ভিউ
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleSaveProduct(product.id)}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
              title="সংরক্ষণ করুন"
            >
              <Heart className={`w-5 h-5 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}`} />
            </button>
            <button
              onClick={() => setActiveProductModal(null)}
              className="p-2 rounded-xl text-slate-500 hover:text-slate-800 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* Main Grid: Gallery & Buying Details */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Left: Gallery (md:col-span-7) */}
            <div className="md:col-span-7 space-y-3">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-800">
                <img
                  src={product.images[activeImageIndex] || product.images[0]}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />

                {product.isUrgent && (
                  <div className="absolute top-3 left-3 px-3 py-1 bg-rose-600 text-white rounded-full text-xs font-extrabold flex items-center gap-1 shadow-md animate-pulse">
                    <Sparkles className="w-3.5 h-3.5" />
                    {lang === 'bn' ? 'জরুরি বিক্রয়' : 'Urgent Sale'}
                  </div>
                )}
                {product.isSold && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center">
                    <span className="px-4 py-2 bg-rose-600 text-white font-black text-lg rounded-xl">
                      {lang === 'bn' ? 'এই পণ্যটি বিক্রি হয়ে গেছে' : 'Sold Out'}
                    </span>
                  </div>
                )}
              </div>

              {/* Thumbnails if multiple images */}
              {product.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                        activeImageIndex === idx
                          ? 'border-emerald-600 ring-2 ring-emerald-500/20'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Specifications / Highlights */}
              {product.specifications && Object.keys(product.specifications).length > 0 && (
                <div className="mt-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2.5">
                    {lang === 'bn' ? 'পণ্যের প্রধান বৈশিষ্ট্য' : 'Key Specifications'}
                  </h4>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {Object.entries(product.specifications).map(([key, val]) => (
                      <div key={key} className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                        <span className="text-slate-500 dark:text-slate-400 block text-[10px]">{key}</span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right: Price, Title, Action, Seller (md:col-span-5) */}
            <div className="md:col-span-5 flex flex-col justify-between space-y-4">
              <div>
                {/* Price Display */}
                <div className="mb-3">
                  <div className="text-2xl sm:text-3xl font-black text-emerald-600 dark:text-emerald-400">
                    ৳ {product.price.toLocaleString('bn-BD')}
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                      {product.isNegotiable
                        ? (lang === 'bn' ? 'দরদাম করা যাবে' : 'Negotiable')
                        : (lang === 'bn' ? 'ফিক্সড রেট' : 'Fixed Price')}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {lang === 'bn' ? 'কন্ডিশন:' : 'Condition:'}{' '}
                      <strong className="text-slate-800 dark:text-slate-200">
                        {product.condition === 'new' ? 'নতুন' : product.condition === 'reconditioned' ? 'রিকন্ডিশন' : 'ব্যবহৃত'}
                      </strong>
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug mb-2">
                  {product.title}
                </h2>

                {/* Location & Time Info */}
                <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-xs text-slate-500 dark:text-slate-400 mb-4">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                    {lang === 'bn' ? product.areaNameBn : product.areaNameEn}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    {product.createdAt}
                  </span>
                </div>

                {/* Seller Mini Card */}
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-800 mb-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={product.sellerAvatar}
                        alt={product.sellerName}
                        className="w-11 h-11 rounded-full object-cover ring-2 ring-emerald-500/30 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-sm text-slate-900 dark:text-white truncate">
                            {product.sellerName}
                          </span>
                          {product.isSellerVerified && (
                            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                          )}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {fullSeller.memberSince} • {fullSeller.locationArea}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setViewingSellerProfile(fullSeller as any);
                      }}
                      className="px-2.5 py-1 text-xs font-bold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 bg-white dark:bg-slate-900 rounded-lg border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-50 shrink-0 transition-colors"
                    >
                      {lang === 'bn' ? 'প্রোফাইল' : 'Profile'}
                    </button>
                  </div>

                  <div className="mt-2.5 pt-2.5 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1 text-amber-500 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      {product.sellerRating} / ৫.০ ({product.sellerTotalReviews} টি রিভিউ)
                    </span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                      ১০০% রেসপন্স রেট
                    </span>
                  </div>
                </div>

                {/* Direct Call & WhatsApp Contact Actions */}
                <div className="space-y-2 mb-4">
                  {/* Primary bKash Buy Action Button */}
                  {!isOwner && (
                    <button
                      type="button"
                      onClick={() => openBkashOrder(product)}
                      className="w-full py-3.5 px-4 bg-gradient-to-r from-[#D81B60] via-[#E2136E] to-[#C2185B] hover:brightness-105 active:scale-95 text-white rounded-2xl font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-pink-600/30 transition-all text-center"
                    >
                      <span className="w-6 h-6 rounded-lg bg-white text-[#E2136E] flex items-center justify-center font-black text-sm">৳</span>
                      <span>বিকাশে এখনই অর্ডার করুন (৳{product.price.toLocaleString('bn-BD')})</span>
                    </button>
                  )}

                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={`tel:${product.sellerPhone}`}
                      className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white rounded-xl font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 transition-all text-center"
                    >
                      <Phone className="w-4 h-4" />
                      <span>{lang === 'bn' ? 'সরাসরি কল দিন' : 'Call Seller'}</span>
                    </a>

                    <a
                      href={`https://wa.me/88${product.sellerPhone.replace(/\D/g, '')}?text=${encodeURIComponent(`আসসালামু আলাইকুম, আমি আপনার "${product.title}" পণ্যটি কিনতে আগ্রহী।`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 px-4 bg-[#25D366] hover:bg-[#20ba5a] active:scale-95 text-white rounded-xl font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 transition-all text-center"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>{lang === 'bn' ? 'হোয়াটসঅ্যাপ' : 'WhatsApp'}</span>
                    </a>
                  </div>

                  {/* Copy Number & In-App Chat */}
                  <div className="flex gap-2">
                    <button
                      onClick={handleCopyPhone}
                      className="flex-1 py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                    >
                      {copiedPhone ? (
                        <>
                          <CheckCheck className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{lang === 'bn' ? 'নম্বর কপি হয়েছে!' : 'Copied!'}</span>
                        </>
                      ) : (
                        <>
                          <Phone className="w-3.5 h-3.5 text-slate-500" />
                          <span>{product.sellerPhone}</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => {
                        setActiveProductModal(null);
                        startOrOpenChat(product);
                      }}
                      className="flex-1 py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{lang === 'bn' ? 'ইন-অ্যাপ চ্যাট' : 'In-App Chat'}</span>
                    </button>
                  </div>
                </div>

                {/* Price Bargain / Offer submission tool */}
                {product.isNegotiable && !isOwner && (
                  <div className="p-3.5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/80">
                    <div className="flex items-center gap-1.5 mb-2 text-xs font-bold text-emerald-900 dark:text-emerald-300">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{lang === 'bn' ? 'অনলাইন দরদাম করুন (অফার পাঠান)' : 'Make a Price Offer'}</span>
                    </div>
                    <form onSubmit={handleMakeOffer} className="flex gap-2">
                      <div className="relative flex-1">
                        <span className="absolute left-3 top-2.5 text-xs font-bold text-slate-500">৳</span>
                        <input
                          type="number"
                          placeholder={Math.round(product.price * 0.9).toString()}
                          value={offerInput}
                          onChange={e => setOfferInput(e.target.value)}
                          className="w-full pl-7 pr-3 py-2 text-xs font-bold bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                      <button
                        type="submit"
                        className="py-2 px-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1 shrink-0"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{lang === 'bn' ? 'অফার পাঠান' : 'Send Offer'}</span>
                      </button>
                    </form>
                  </div>
                )}

                {/* Owner controls */}
                {isOwner && (
                  <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-between gap-2 mt-3">
                    <button
                      onClick={() => markAsSold(product.id)}
                      className="px-3 py-1.5 text-xs font-bold rounded-lg bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                    >
                      {product.isSold ? 'সক্রিয় করুন' : 'বিক্রি সম্পন্ন চিহ্নিত করুন'}
                    </button>
                    <button
                      onClick={() => deleteProduct(product.id)}
                      className="px-3 py-1.5 text-xs font-bold rounded-lg bg-rose-50 text-rose-600 border border-rose-200 hover:bg-rose-100 flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      মুছুন
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Full Description & Safe Trade notice */}
          <div className="border-t border-slate-100 dark:border-slate-800 pt-5 space-y-4">
            <div>
              <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white mb-2">
                {lang === 'bn' ? 'পণ্যের বিস্তারিত বিবরণ' : 'Description'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line bg-slate-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/60">
                {product.description}
              </p>
            </div>

            {/* Local Sirajganj Safety Checklist */}
            <div className="p-4 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/50 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <div className="text-xs text-amber-900 dark:text-amber-300">
                <span className="font-bold block mb-1">
                  {lang === 'bn' ? 'সিরাজগঞ্জ সদর নিরাপদ কেনাবেচার পরামর্শ:' : 'Safety Reminder:'}
                </span>
                {lang === 'bn'
                  ? 'পণ্যটি হাতে পেয়ে যাচাই করে তারপর মূল্য পরিশোধ করুন। এস এস রোড বা বাজার স্টেশনের মতো প্রকাশ্য স্থানে দেখা করুন। কখনো অগ্রিম টাকা পাঠাবেন না।'
                  : 'Meet in public areas like SS Road or Bazar Station. Verify before paying. Never pay in advance.'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
