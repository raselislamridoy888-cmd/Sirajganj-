import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  ShoppingBag,
  Clock,
  CheckCircle2,
  Truck,
  Phone,
  MessageSquare,
  ChevronRight,
  Receipt,
  RotateCcw,
  Ban,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { Order } from '../types';

export const MyOrdersModal: React.FC = () => {
  const {
    isOrdersModalOpen,
    setIsOrdersModalOpen,
    orders,
    cancelOrder,
    currentUser,
    startOrOpenChat,
    products,
    lang
  } = useApp();

  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'delivered'>('all');

  if (!isOrdersModalOpen) return null;

  // Filter orders related to current user (as buyer)
  const myOrders = orders.filter(
    ord => ord.buyerId === currentUser.id || ord.buyerPhone === currentUser.phone
  );

  const filteredOrders = myOrders.filter(ord => {
    if (activeTab === 'active') return ord.orderStatus === 'confirmed' || ord.orderStatus === 'processing' || ord.orderStatus === 'shipped';
    if (activeTab === 'delivered') return ord.orderStatus === 'delivered';
    return true;
  });

  const getStatusBadge = (status: Order['orderStatus']) => {
    switch (status) {
      case 'confirmed':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
            <CheckCircle2 className="w-3 h-3" />
            অর্ডার নিশ্চিত
          </span>
        );
      case 'processing':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
            <Clock className="w-3 h-3" />
            প্যাকিং চলছে
          </span>
        );
      case 'shipped':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
            <Truck className="w-3 h-3" />
            ডেলিভারিতে আছে
          </span>
        );
      case 'delivered':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            <ShieldCheck className="w-3 h-3" />
            ডেলিভারি সম্পন্ন
          </span>
        );
      case 'cancelled':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
            <Ban className="w-3 h-3" />
            বাতিলকৃত
          </span>
        );
      default:
        return (
          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            গৃহীত
          </span>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 md:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/80 dark:bg-slate-900/80">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-pink-100 dark:bg-pink-950/60 text-[#E2136E] flex items-center justify-center font-bold">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white leading-tight">
                আমার বিকাশ অর্ডারসমূহ
              </h3>
              <p className="text-xs text-slate-500">
                সিরাজগঞ্জ সদরে আপনার সকল কেনাকাটা ও ডেলিভারি হিস্ট্রি
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsOrdersModalOpen(false)}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Filters */}
        <div className="px-5 pt-3 pb-2 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2 bg-white dark:bg-slate-900">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              activeTab === 'all'
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            সকল অর্ডার ({myOrders.length})
          </button>
          <button
            onClick={() => setActiveTab('active')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              activeTab === 'active'
                ? 'bg-[#E2136E] text-white'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            চলমান অর্ডার ({myOrders.filter(o => o.orderStatus !== 'delivered' && o.orderStatus !== 'cancelled').length})
          </button>
          <button
            onClick={() => setActiveTab('delivered')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              activeTab === 'delivered'
                ? 'bg-emerald-600 text-white'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            ডেলিভারি সম্পন্ন ({myOrders.filter(o => o.orderStatus === 'delivered').length})
          </button>
        </div>

        {/* Orders List */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">
          {filteredOrders.length === 0 ? (
            <div className="py-14 text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-pink-50 dark:bg-pink-950/40 text-[#E2136E] flex items-center justify-center mx-auto">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">
                এই ক্যাটাগরিতে কোনো অর্ডার পাওয়া যায়নি
              </h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                যেকোনো পণ্যের ওপর "বিকাশে অর্ডার করুন" বাটনে ক্লিক করে সরাসরি বিকাশ বা ক্যাশ অন ডেলিভারিতে অর্ডার করতে পারেন।
              </p>
            </div>
          ) : (
            filteredOrders.map(order => {
              const matchedProduct = products.find(p => p.id === order.productId);

              return (
                <div
                  key={order.id}
                  className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/40 space-y-3 hover:border-pink-300 dark:hover:border-pink-800 transition-all shadow-sm"
                >
                  {/* Order Top Line */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-black text-xs sm:text-sm text-slate-900 dark:text-white">
                        {order.id}
                      </span>
                      <span className="text-[11px] text-slate-400">• {order.createdAt}</span>
                    </div>
                    <div>{getStatusBadge(order.orderStatus)}</div>
                  </div>

                  {/* Product Details & Amount */}
                  <div className="flex items-center gap-3.5">
                    <img
                      src={order.productImage}
                      alt={order.productTitle}
                      className="w-16 h-16 rounded-xl object-cover ring-1 ring-slate-200 dark:ring-slate-700 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <h4 className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white line-clamp-1">
                        {order.productTitle}
                      </h4>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 mt-0.5">
                        <span>সেলার: <strong className="text-slate-800 dark:text-slate-200">{order.sellerName}</strong></span>
                        <span>পরিমাণ: <strong className="text-slate-800 dark:text-slate-200">{order.quantity} টি</strong></span>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs font-black text-[#E2136E]">
                          মোট ৳{order.totalAmount.toLocaleString('bn-BD')}
                        </span>
                        {order.bkashTrxId && (
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-pink-50 dark:bg-pink-950 text-pink-700 dark:text-pink-300 font-bold">
                            TrxID: {order.bkashTrxId}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Delivery Location & Actions Bar */}
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs text-slate-500">
                      📍 ডেলিভারি: <span className="font-semibold text-slate-800 dark:text-slate-200">{order.deliveryAreaName}</span> ({order.deliveryAddress})
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={`tel:${order.sellerPhone}`}
                        className="px-2.5 py-1 text-xs font-bold rounded-lg bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:hover:bg-emerald-900 text-emerald-700 dark:text-emerald-300 flex items-center gap-1"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>কল দিন</span>
                      </a>

                      {matchedProduct && (
                        <button
                          onClick={() => {
                            setIsOrdersModalOpen(false);
                            startOrOpenChat(matchedProduct);
                          }}
                          className="px-2.5 py-1 text-xs font-bold rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 flex items-center gap-1"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>মেসেজ</span>
                        </button>
                      )}

                      {order.orderStatus === 'confirmed' && (
                        <button
                          onClick={() => cancelOrder(order.id)}
                          className="px-2.5 py-1 text-xs font-bold rounded-lg bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400"
                        >
                          বাতিল করুন
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
