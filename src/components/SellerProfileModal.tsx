import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  Star,
  ShieldCheck,
  MapPin,
  Calendar,
  Phone,
  MessageSquare,
  Sparkles,
  Send,
  CheckCircle,
  Package
} from 'lucide-react';
import { ProductCard } from './ProductCard';

export const SellerProfileModal: React.FC = () => {
  const {
    viewingSellerProfile,
    setViewingSellerProfile,
    lang,
    getSellerReviews,
    addReview,
    products,
    currentUser,
    startOrOpenChat,
    setActiveProductModal
  } = useApp();

  const [activeTab, setActiveTab] = useState<'listings' | 'reviews'>('listings');
  const [ratingStars, setRatingStars] = useState<number>(5);
  const [reviewComment, setReviewComment] = useState<string>('');
  const [submittedMessage, setSubmittedMessage] = useState<boolean>(false);

  if (!viewingSellerProfile) return null;

  const seller = viewingSellerProfile;
  const sellerReviews = getSellerReviews(seller.id);
  const sellerProducts = products.filter(p => p.sellerId === seller.id);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;

    addReview(seller.id, ratingStars, reviewComment.trim());
    setReviewComment('');
    setSubmittedMessage(true);
    setTimeout(() => setSubmittedMessage(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 md:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header Cover & Profile */}
        <div className="relative bg-gradient-to-r from-emerald-700 via-teal-700 to-emerald-900 p-6 text-white">
          <button
            onClick={() => setViewingSellerProfile(null)}
            className="absolute top-4 right-4 p-2 rounded-xl bg-black/30 hover:bg-black/50 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
            <img
              src={seller.avatar}
              alt={seller.name}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover ring-4 ring-white/30 shadow-lg shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
                <h2 className="text-xl sm:text-2xl font-black">{seller.name}</h2>
                {seller.isVerified && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/90 text-white shadow-sm">
                    <ShieldCheck className="w-3.5 h-3.5" /> ভেরিফাইড বিক্রেতা
                  </span>
                )}
              </div>

              <p className="text-xs sm:text-sm text-emerald-100/90 mb-2 leading-relaxed">
                {seller.bio || 'সিরাজগঞ্জ সদর এলাকার বিশ্বস্ত বিক্রেতা ও ব্যবসায়ী।'}
              </p>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs text-emerald-100/80">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-300" />
                  সিরাজগঞ্জ সদর
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-emerald-300" />
                  যোগদান: {seller.memberSince}
                </span>
                <span className="flex items-center gap-1 text-amber-300 font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-300" />
                  {seller.rating} / ৫.০ ({seller.totalReviews} রিভিউ)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 px-6">
          <button
            onClick={() => setActiveTab('listings')}
            className={`py-3 px-4 font-bold text-xs sm:text-sm border-b-2 flex items-center gap-2 transition-colors ${
              activeTab === 'listings'
                ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400'
                : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>বিক্রির বিজ্ঞাপন ({sellerProducts.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('reviews')}
            className={`py-3 px-4 font-bold text-xs sm:text-sm border-b-2 flex items-center gap-2 transition-colors ${
              activeTab === 'reviews'
                ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400'
                : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <Star className="w-4 h-4" />
            <span>রেটিং ও মতামত ({sellerReviews.length})</span>
          </button>
        </div>

        {/* Tab Contents */}
        <div className="overflow-y-auto p-6 flex-1 space-y-6">
          {activeTab === 'listings' ? (
            sellerProducts.length === 0 ? (
              <div className="p-8 text-center text-slate-500">
                <Package className="w-12 h-12 mx-auto text-slate-300 dark:text-slate-700 mb-2" />
                <p className="text-sm font-bold">বর্তমানে কোনো সক্রিয় বিজ্ঞাপন নেই</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {sellerProducts.map(prod => (
                  <ProductCard key={prod.id} product={prod} />
                ))}
              </div>
            )
          ) : (
            <div className="space-y-6">
              {/* Submit Review Box */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  বিক্রেতার জন্য রেটিং ও রিভিউ দিন
                </h3>

                <form onSubmit={handleReviewSubmit} className="space-y-3">
                  {/* 5-Star Picker */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-slate-500 mr-2">রেটিং নির্বাচন করুন:</span>
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRatingStars(star)}
                        className="p-1 hover:scale-125 transition-transform"
                      >
                        <Star
                          className={`w-5 h-5 ${
                            star <= ratingStars
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-300 dark:text-slate-600'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-xs font-bold text-amber-600 ml-2">
                      ({ratingStars} স্টার)
                    </span>
                  </div>

                  <textarea
                    rows={2}
                    required
                    placeholder="পণ্য ও বিক্রেতার ব্যবহার সম্পর্কে আপনার অভিজ্ঞতা সংক্ষেপে লিখুন..."
                    value={reviewComment}
                    onChange={e => setReviewComment(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />

                  <div className="flex items-center justify-between">
                    {submittedMessage && (
                      <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5" />
                        আপনার রিভিউ যুক্ত হয়েছে!
                      </span>
                    )}
                    <button
                      type="submit"
                      className="ml-auto py-2 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>রিভিউ পোস্ট করুন</span>
                    </button>
                  </div>
                </form>
              </div>

              {/* Reviews List */}
              <div className="space-y-3">
                {sellerReviews.length === 0 ? (
                  <p className="text-xs text-slate-500 text-center py-4">
                    এখনো কোনো রিভিউ দেওয়া হয়নি। প্রথম রিভিউটি আপনি দিন!
                  </p>
                ) : (
                  sellerReviews.map(rev => (
                    <div
                      key={rev.id}
                      className="p-3.5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <img
                            src={rev.reviewerAvatar}
                            alt=""
                            className="w-7 h-7 rounded-full object-cover"
                          />
                          <div>
                            <div className="text-xs font-bold text-slate-900 dark:text-white">
                              {rev.reviewerName}
                            </div>
                            <div className="text-[10px] text-slate-400">
                              {rev.reviewerLocation} • {rev.createdAt}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-0.5">
                          {[...Array(rev.rating)].map((_, i) => (
                            <Star
                              key={i}
                              className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                            />
                          ))}
                        </div>
                      </div>

                      <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed pl-9">
                        {rev.comment}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
