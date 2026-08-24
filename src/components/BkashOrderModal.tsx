import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  MapPin,
  Phone,
  User as UserIcon,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Truck,
  Sparkles,
  ArrowRight,
  Copy,
  Check,
  Lock,
  RotateCcw,
  Receipt,
  MessageSquare,
  ChevronRight,
  ShoppingBag
} from 'lucide-react';
import { SIRAJGANJ_AREAS } from '../data/sirajganjData';
import { PaymentMethod, Order } from '../types';
import confetti from 'canvas-confetti';

export const BkashOrderModal: React.FC = () => {
  const {
    activeBkashOrderProduct,
    setActiveBkashOrderProduct,
    currentUser,
    placeOrder,
    lang,
    startOrOpenChat,
    setIsOrdersModalOpen
  } = useApp();

  const product = activeBkashOrderProduct;

  // Form states
  const [quantity, setQuantity] = useState(1);
  const [buyerName, setBuyerName] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [deliveryAreaId, setDeliveryAreaId] = useState('ss_road');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  
  // Payment step states: 'form' | 'bkash_gateway' | 'success'
  const [step, setStep] = useState<'form' | 'bkash_gateway' | 'success'>('form');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('bkash_online');
  
  // Simulated bKash Gateway states
  const [bkashWalletNumber, setBkashWalletNumber] = useState('');
  const [bkashOtp, setBkashOtp] = useState('');
  const [bkashPin, setBkashPin] = useState('');
  const [manualTrxId, setManualTrxId] = useState('');
  const [gatewayStep, setGatewayStep] = useState<'phone' | 'otp' | 'pin' | 'processing'>('phone');
  const [isCopiedNumber, setIsCopiedNumber] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Placed order receipt data
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (currentUser && activeBkashOrderProduct) {
      setBuyerName(currentUser.name || '');
      setBuyerPhone(currentUser.phone || '017');
      setBkashWalletNumber(currentUser.phone || '017');
      setDeliveryAreaId(currentUser.locationArea || 'ss_road');
      setDeliveryAddress('');
      setQuantity(1);
      setStep('form');
      setGatewayStep('phone');
      setConfirmedOrder(null);
      setErrorMessage(null);
    }
  }, [activeBkashOrderProduct, currentUser]);

  if (!product) return null;

  const areaObj = SIRAJGANJ_AREAS.find(a => a.id === deliveryAreaId) || SIRAJGANJ_AREAS[1];
  const subtotal = product.price * quantity;
  // Free delivery for orders above 3000 tk or products with discount, else flat 50 tk in Sirajganj Sadar
  const deliveryFee = subtotal >= 3000 ? 0 : 50;
  const totalAmount = subtotal + deliveryFee;

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!buyerName.trim()) {
      setErrorMessage('অনুগ্রহ করে আপনার পূর্ণ নাম প্রদান করুন।');
      return;
    }
    if (!buyerPhone || buyerPhone.trim().length < 11) {
      setErrorMessage('অনুগ্রহ করে সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন।');
      return;
    }
    if (!deliveryAddress.trim()) {
      setErrorMessage('অনুগ্রহ করে ডেলিভারির সম্পূর্ণ ঠিকানা (বাসা/রাস্তা/দোকান নং) লিখুন।');
      return;
    }

    if (paymentMethod === 'bkash_online') {
      setStep('bkash_gateway');
      setGatewayStep('phone');
    } else if (paymentMethod === 'bkash_send_money') {
      if (!manualTrxId.trim()) {
        setErrorMessage('বিকাশ সেন্ড মানি করার পর প্রাপ্ত TrxID লিখুন।');
        return;
      }
      finalizeOrder(manualTrxId.trim(), 'paid');
    } else {
      // Cash on delivery
      finalizeOrder('COD-PENDING', 'advance_paid');
    }
  };

  const handleGatewayPhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bkashWalletNumber || bkashWalletNumber.length < 11) {
      setErrorMessage('সঠিক বিকাশ ওয়ালেট নম্বর প্রদান করুন');
      return;
    }
    setErrorMessage(null);
    setGatewayStep('otp');
  };

  const handleGatewayOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bkashOtp || bkashOtp.length < 4) {
      setErrorMessage('অনুগ্রহ করে ৪ ডিজিটের ভেরিফিকেশন কোড দিন (ডেমো: 1234)');
      return;
    }
    setErrorMessage(null);
    setGatewayStep('pin');
  };

  const handleGatewayPinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bkashPin || bkashPin.length < 5) {
      setErrorMessage('৫ ডিজিটের বিকাশ পিন প্রদান করুন (ডেমো: ১২৩৪৫)');
      return;
    }
    setErrorMessage(null);
    setGatewayStep('processing');

    setTimeout(() => {
      const generatedTrxId = `BKH${Math.floor(10000000 + Math.random() * 90000000).toString(36).toUpperCase()}`;
      finalizeOrder(generatedTrxId, 'paid');
    }, 1200);
  };

  const finalizeOrder = (trxId: string, paymentStatus: 'paid' | 'advance_paid' | 'pending') => {
    const newOrd = placeOrder({
      productId: product.id,
      productTitle: product.title,
      productPrice: product.price,
      productImage: product.images[0] || '',
      sellerId: product.sellerId,
      sellerName: product.sellerName,
      sellerPhone: product.sellerPhone,
      buyerName: buyerName.trim(),
      buyerPhone: buyerPhone.trim(),
      buyerEmail: currentUser.email,
      deliveryAddress: deliveryAddress.trim(),
      deliveryAreaId: areaObj.id,
      deliveryAreaName: areaObj.nameBn,
      quantity: quantity,
      subtotal: subtotal,
      deliveryFee: deliveryFee,
      totalAmount: totalAmount,
      paymentMethod: paymentMethod,
      bkashNumber: bkashWalletNumber || buyerPhone,
      bkashTrxId: trxId,
      paymentStatus: paymentStatus,
      notes: orderNotes
    });

    confetti({
      particleCount: 80,
      spread: 80,
      origin: { y: 0.5 }
    });

    setConfirmedOrder(newOrd);
    setStep('success');
  };

  const handleCopySellerBkash = () => {
    navigator.clipboard.writeText(product.sellerPhone);
    setIsCopiedNumber(true);
    setTimeout(() => setIsCopiedNumber(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 md:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header with bKash Brand Header */}
        <div className="px-5 py-4 border-b border-pink-100 dark:border-slate-800 bg-gradient-to-r from-[#D81B60] via-[#E2136E] to-[#C2185B] text-white flex items-center justify-between shadow-md shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white text-[#E2136E] flex items-center justify-center font-black shadow-inner">
              <span className="text-xl leading-none">৳</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base sm:text-lg leading-tight">
                  {step === 'success' ? 'অর্ডার সফলভাবে সম্পন্ন হয়েছে!' : 'বিকাশ সিকিউর অর্ডার'}
                </h3>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-white/20 text-white">
                  bKash Pay
                </span>
              </div>
              <p className="text-xs text-pink-100">
                {step === 'success'
                  ? 'সিরাজগঞ্জ সদরে আপনার অর্ডারটি প্রক্রিয়াধীন রয়েছে'
                  : 'সিরাজগঞ্জ সদরের বিশ্বস্ত বিক্রেতার পণ্য সহজে কিনুন'}
              </p>
            </div>
          </div>

          <button
            onClick={() => setActiveBkashOrderProduct(null)}
            className="p-2 rounded-xl text-white/80 hover:text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scroll Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-5">
          
          {/* Error notice */}
          {errorMessage && (
            <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs font-bold flex items-center gap-2 animate-in fade-in">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* STEP 1: ORDER FORM & DELIVERY DETAILS */}
          {step === 'form' && (
            <form onSubmit={handleProceedToPayment} className="space-y-5">
              
              {/* Product Mini Preview */}
              <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 flex items-center gap-3.5">
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover ring-1 ring-slate-200 dark:ring-slate-700 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <h4 className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white line-clamp-2 leading-tight">
                    {product.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      ৳{product.price.toLocaleString('bn-BD')} / একক
                    </span>
                    <span className="text-[11px] text-slate-500">
                      সেলার: {product.sellerName}
                    </span>
                  </div>

                  {/* Quantity Stepper */}
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">পরিমাণ:</span>
                    <div className="flex items-center border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-2.5 py-1 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold"
                      >
                        -
                      </button>
                      <span className="px-3 py-1 text-xs font-bold text-slate-900 dark:text-white min-w-[28px] text-center">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity(quantity + 1)}
                        className="px-2.5 py-1 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Delivery Information Box */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-emerald-600" />
                    ডেলিভারির তথ্য ও যোগাযোগের ঠিকানা
                  </h4>
                  <span className="text-[11px] text-emerald-600 font-bold bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full">
                    সিরাজগঞ্জ সদর
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      আপনার নাম *
                    </label>
                    <div className="relative">
                      <UserIcon className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        required
                        placeholder="আপনার পূর্ণ নাম"
                        value={buyerName}
                        onChange={e => setBuyerName(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#E2136E] font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      মোবাইল নম্বর * (ডেলিভারি কনফার্মেশনের জন্য)
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                      <input
                        type="tel"
                        required
                        placeholder="01712-345678"
                        value={buyerPhone}
                        onChange={e => setBuyerPhone(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#E2136E] font-mono font-medium"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      সিরাজগঞ্জ সদর এলাকা *
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-emerald-600" />
                      <select
                        value={deliveryAreaId}
                        onChange={e => setDeliveryAreaId(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#E2136E] font-medium"
                      >
                        {SIRAJGANJ_AREAS.filter(a => a.id !== 'all').map(a => (
                          <option key={a.id} value={a.id}>
                            {a.nameBn}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      সম্পূর্ণ ডেলিভারি ঠিকানা * (বাসা/রোড নং)
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="যেমন: বাসা #৪৫, লেন #২, এস এস রোড"
                      value={deliveryAddress}
                      onChange={e => setDeliveryAddress(e.target.value)}
                      className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#E2136E] font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    অর্ডার নোট বা বিশেষ নির্দেশনা (ঐচ্ছিক)
                  </label>
                  <input
                    type="text"
                    placeholder="যেমন: বিকেল ৫ টার পর ডেলিভারি দিবেন বা নির্দিষ্ট সাইজ/রং"
                    value={orderNotes}
                    onChange={e => setOrderNotes(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#E2136E]"
                  />
                </div>
              </div>

              {/* Payment Methods Selection */}
              <div className="space-y-2.5">
                <h4 className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white">
                  পেমেন্ট মাধ্যম বেছে নিন:
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {/* Method 1: Instant bKash Pay */}
                  <div
                    onClick={() => setPaymentMethod('bkash_online')}
                    className={`p-3 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                      paymentMethod === 'bkash_online'
                        ? 'border-[#E2136E] bg-pink-50/50 dark:bg-pink-950/20 shadow-sm'
                        : 'border-slate-200 dark:border-slate-800 hover:border-pink-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="w-7 h-7 rounded-lg bg-[#E2136E] text-white flex items-center justify-center font-black text-xs">
                        ৳
                      </div>
                      {paymentMethod === 'bkash_online' && (
                        <CheckCircle2 className="w-4 h-4 text-[#E2136E]" />
                      )}
                    </div>
                    <div>
                      <span className="font-extrabold text-xs block text-slate-900 dark:text-white">
                        বিকাশ অনলাইন পে
                      </span>
                      <span className="text-[11px] text-pink-700 dark:text-pink-400 block mt-0.5">
                        ইনস্ট্যান্ট পেমেন্ট গেটওয়ে
                      </span>
                    </div>
                  </div>

                  {/* Method 2: COD + Delivery Fee */}
                  <div
                    onClick={() => setPaymentMethod('bkash_cash_on_delivery')}
                    className={`p-3 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                      paymentMethod === 'bkash_cash_on_delivery'
                        ? 'border-emerald-600 bg-emerald-50/50 dark:bg-emerald-950/20 shadow-sm'
                        : 'border-slate-200 dark:border-slate-800 hover:border-emerald-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-black text-xs">
                        🚚
                      </div>
                      {paymentMethod === 'bkash_cash_on_delivery' && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      )}
                    </div>
                    <div>
                      <span className="font-extrabold text-xs block text-slate-900 dark:text-white">
                        ক্যাশ অন ডেলিভারি
                      </span>
                      <span className="text-[11px] text-emerald-700 dark:text-emerald-400 block mt-0.5">
                        পণ্য হাতে পেয়ে মূল্য পরিশোধ
                      </span>
                    </div>
                  </div>

                  {/* Method 3: Send Money with TrxID */}
                  <div
                    onClick={() => setPaymentMethod('bkash_send_money')}
                    className={`p-3 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                      paymentMethod === 'bkash_send_money'
                        ? 'border-[#E2136E] bg-pink-50/50 dark:bg-pink-950/20 shadow-sm'
                        : 'border-slate-200 dark:border-slate-800 hover:border-pink-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="w-7 h-7 rounded-lg bg-slate-800 text-white flex items-center justify-center font-black text-xs">
                        📲
                      </div>
                      {paymentMethod === 'bkash_send_money' && (
                        <CheckCircle2 className="w-4 h-4 text-[#E2136E]" />
                      )}
                    </div>
                    <div>
                      <span className="font-extrabold text-xs block text-slate-900 dark:text-white">
                        বিকাশ সেন্ড মানি
                      </span>
                      <span className="text-[11px] text-slate-600 dark:text-slate-400 block mt-0.5">
                        সেলার নম্বরে TrxID দিয়ে
                      </span>
                    </div>
                  </div>
                </div>

                {/* Sub-form if Send Money selected */}
                {paymentMethod === 'bkash_send_money' && (
                  <div className="p-3.5 rounded-2xl bg-pink-50/70 dark:bg-pink-950/30 border border-pink-200 dark:border-pink-900 space-y-2 text-xs animate-in fade-in">
                    <p className="text-slate-700 dark:text-slate-300">
                      বিক্রেতার বিকাশ পার্সোনাল নম্বরে <strong>৳{totalAmount.toLocaleString('bn-BD')}</strong> সেন্ড মানি করুন:
                    </p>
                    <div className="flex items-center justify-between p-2 rounded-xl bg-white dark:bg-slate-900 border border-pink-200">
                      <span className="font-mono font-extrabold text-sm text-[#E2136E]">
                        {product.sellerPhone}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopySellerBkash}
                        className="px-2 py-1 rounded bg-pink-100 dark:bg-pink-900 text-[#E2136E] font-bold text-[11px] flex items-center gap-1"
                      >
                        {isCopiedNumber ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        <span>{isCopiedNumber ? 'কপি হয়েছে' : 'কপি করুন'}</span>
                      </button>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                        বিকাশ ট্রানজেকশন আইডি (TrxID) *
                      </label>
                      <input
                        type="text"
                        placeholder="যেমন: BKH987X29A"
                        value={manualTrxId}
                        onChange={e => setManualTrxId(e.target.value.toUpperCase())}
                        className="w-full px-3 py-1.5 uppercase font-mono font-bold text-xs rounded-lg border border-pink-300 dark:border-pink-800 bg-white dark:bg-slate-900"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Price Breakdown Bill */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>পণ্যের মূল্য ({quantity} টি)</span>
                  <span className="font-bold text-slate-900 dark:text-white">৳{subtotal.toLocaleString('bn-BD')}</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>সিরাজগঞ্জ সদর ডেলিভারি চার্জ</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {deliveryFee === 0 ? <span className="text-emerald-600 font-extrabold">ফ্রি ডেলিভারি</span> : `৳${deliveryFee}`}
                  </span>
                </div>
                <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex justify-between text-sm font-black text-slate-900 dark:text-white">
                  <span>মোট প্রদেয় টাকা:</span>
                  <span className="text-[#E2136E] text-base">৳{totalAmount.toLocaleString('bn-BD')}</span>
                </div>
              </div>

              {/* Action Button */}
              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-[#D81B60] via-[#E2136E] to-[#C2185B] hover:brightness-105 active:scale-95 text-white rounded-2xl font-black text-sm shadow-xl shadow-pink-600/25 transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>
                  {paymentMethod === 'bkash_online'
                    ? `বিকাশ গেটওয়েতে যান (৳${totalAmount.toLocaleString('bn-BD')})`
                    : `অর্ডার নিশ্চিত করুন (৳${totalAmount.toLocaleString('bn-BD')})`}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* STEP 2: AUTHENTIC BKASH ONLINE PAYMENT GATEWAY */}
          {step === 'bkash_gateway' && (
            <div className="space-y-4">
              
              {/* bKash Header Simulation */}
              <div className="bg-[#E2136E] text-white p-4 rounded-2xl shadow-lg flex items-center justify-between">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-pink-100 font-bold">মার্চেন্ট পেমেন্ট</div>
                  <div className="text-sm font-black">সিরাজগঞ্জ হাট অনলাইন মার্চেন্ট</div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] text-pink-100">প্রদেয় টাকা</div>
                  <div className="text-lg font-black font-mono">৳{totalAmount.toLocaleString('bn-BD')}</div>
                </div>
              </div>

              {/* Phone Step */}
              {gatewayStep === 'phone' && (
                <form onSubmit={handleGatewayPhoneSubmit} className="space-y-4 p-4 rounded-2xl border border-pink-100 dark:border-pink-900 bg-pink-50/30 dark:bg-pink-950/20">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1.5">
                      আপনার বিকাশ একাউন্ট নম্বর দিন
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-2.5 text-xs font-bold text-slate-400">🇧🇩 +88</span>
                      <input
                        type="tel"
                        required
                        placeholder="017XXXXXXXX"
                        value={bkashWalletNumber}
                        onChange={e => setBkashWalletNumber(e.target.value)}
                        className="w-full pl-16 pr-3 py-2.5 text-sm font-mono font-bold rounded-xl border border-pink-300 dark:border-pink-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#E2136E]"
                      />
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-500 leading-tight">
                    বিকাশ নম্বর প্রদানের পর আপনার মোবাইলে একটি ৪ ডিজিটের ভেরিফিকেশন কোড (OTP) পাঠানো হবে।
                  </p>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setStep('form')}
                      className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold"
                    >
                      বাতিল
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2.5 bg-[#E2136E] hover:bg-[#c2185b] text-white rounded-xl text-xs font-black shadow-md transition-all flex items-center justify-center gap-1.5"
                    >
                      <span>পরবর্তী (OTP কোড পাঠান)</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}

              {/* OTP Step */}
              {gatewayStep === 'otp' && (
                <form onSubmit={handleGatewayOtpSubmit} className="space-y-4 p-4 rounded-2xl border border-pink-100 dark:border-pink-900 bg-pink-50/30 dark:bg-pink-950/20">
                  <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{bkashWalletNumber} নম্বরে ওটিপি পাঠানো হয়েছে। ডেমো ওটিপি: <strong>1234</strong></span>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1.5">
                      ৪ ডিজিটের বিকাশ ভেরিফিকেশন কোড (OTP) দিন
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      required
                      placeholder="1234"
                      value={bkashOtp}
                      onChange={e => setBkashOtp(e.target.value)}
                      className="w-full text-center tracking-widest text-lg font-mono font-black py-2.5 rounded-xl border border-pink-300 dark:border-pink-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#E2136E]"
                    />
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setGatewayStep('phone')}
                      className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold"
                    >
                      পিছনে
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2.5 bg-[#E2136E] hover:bg-[#c2185b] text-white rounded-xl text-xs font-black shadow-md transition-all flex items-center justify-center gap-1.5"
                    >
                      <span>কোড নিশ্চিত করুন</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}

              {/* PIN Step */}
              {gatewayStep === 'pin' && (
                <form onSubmit={handleGatewayPinSubmit} className="space-y-4 p-4 rounded-2xl border border-pink-100 dark:border-pink-900 bg-pink-50/30 dark:bg-pink-950/20">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1.5 flex items-center justify-between">
                      <span>আপনার বিকাশ গোপন পিন (PIN) দিন</span>
                      <span className="text-[10px] text-pink-600 font-semibold">ডেমো পিন: ১২৩৪৫</span>
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                      <input
                        type="password"
                        maxLength={5}
                        required
                        placeholder="*****"
                        value={bkashPin}
                        onChange={e => setBkashPin(e.target.value)}
                        className="w-full pl-9 text-center tracking-widest text-lg font-mono font-black py-2 rounded-xl border border-pink-300 dark:border-pink-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#E2136E]"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setGatewayStep('otp')}
                      className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold"
                    >
                      পিছনে
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3 bg-[#E2136E] hover:bg-[#c2185b] text-white rounded-xl text-xs font-black shadow-lg shadow-pink-600/30 transition-all flex items-center justify-center gap-1.5"
                    >
                      <Lock className="w-4 h-4" />
                      <span>পেমেন্ট নিশ্চিত করুন (৳{totalAmount.toLocaleString('bn-BD')})</span>
                    </button>
                  </div>
                </form>
              )}

              {/* Processing Spinner */}
              {gatewayStep === 'processing' && (
                <div className="py-12 text-center space-y-3">
                  <div className="w-12 h-12 border-4 border-[#E2136E] border-t-transparent rounded-full animate-spin mx-auto" />
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                    বিকাশ পেমেন্ট প্রসেসিং হচ্ছে...
                  </h4>
                  <p className="text-xs text-slate-500">
                    অনুগ্রহ করে অপেক্ষা করুন, পেইজটি রিফ্রেশ করবেন না
                  </p>
                </div>
              )}
            </div>
          )}

          {/* STEP 3: ORDER SUCCESS RECEIPT */}
          {step === 'success' && confirmedOrder && (
            <div className="space-y-4 animate-in zoom-in-95 duration-200">
              
              {/* Receipt Header */}
              <div className="p-4 rounded-3xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-600/30">
                  <Check className="w-6 h-6 stroke-[3]" />
                </div>
                <h3 className="font-black text-base sm:text-lg text-emerald-950 dark:text-emerald-200">
                  অভিনন্দন! আপনার বিকাশ অর্ডার সম্পন্ন হয়েছে
                </h3>
                <p className="text-xs text-emerald-700 dark:text-emerald-400 max-w-md mx-auto">
                  বিক্রেতা <strong>{confirmedOrder.sellerName}</strong> এর কাছে আপনার অর্ডারের তথ্য ও ডেলিভারি মেসেজ চলে গেছে।
                </p>
              </div>

              {/* Memo Receipt Card */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-3 text-xs">
                
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-200 dark:border-slate-700">
                  <div>
                    <span className="text-slate-500 block text-[11px]">অর্ডার মেমো আইডি</span>
                    <span className="font-mono font-black text-sm text-slate-900 dark:text-white">
                      {confirmedOrder.id}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-500 block text-[11px]">পেমেন্ট স্ট্যাটাস</span>
                    <span className="inline-flex items-center gap-1 font-bold text-emerald-600 bg-emerald-100 dark:bg-emerald-900/60 px-2 py-0.5 rounded-full">
                      <ShieldCheck className="w-3 h-3" />
                      {confirmedOrder.paymentMethod === 'bkash_online' ? 'বিকাশ পেইড' : 'বিকাশ কনফার্মড'}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 py-1 border-b border-slate-200 dark:border-slate-700">
                  <div>
                    <span className="text-slate-500 block text-[11px]">ক্রেতার নাম ও ফোন</span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {confirmedOrder.buyerName} ({confirmedOrder.buyerPhone})
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[11px]">ডেলিভারি এলাকা</span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {confirmedOrder.deliveryAreaName}
                    </span>
                  </div>
                </div>

                <div className="py-1 border-b border-slate-200 dark:border-slate-700">
                  <span className="text-slate-500 block text-[11px]">ডেলিভারি ঠিকানা</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {confirmedOrder.deliveryAddress}
                  </span>
                </div>

                {confirmedOrder.bkashTrxId && (
                  <div className="flex justify-between py-1 border-b border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500">বিকাশ ট্রানজেকশন আইডি (TrxID)</span>
                    <span className="font-mono font-black text-[#E2136E]">
                      {confirmedOrder.bkashTrxId}
                    </span>
                  </div>
                )}

                <div className="flex justify-between pt-1 font-bold text-slate-900 dark:text-white">
                  <span>মোট পরিশোধিত টাকা</span>
                  <span className="text-emerald-600 text-sm font-black">
                    ৳{confirmedOrder.totalAmount.toLocaleString('bn-BD')}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveBkashOrderProduct(null);
                    setIsOrdersModalOpen(true);
                  }}
                  className="py-3 px-4 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-bold text-xs flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <Receipt className="w-4 h-4" />
                  <span>আমার বিকাশ অর্ডার লিস্ট দেখুন</span>
                </button>

                <a
                  href={`tel:${confirmedOrder.sellerPhone}`}
                  className="py-3 px-4 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-2 hover:bg-emerald-700 transition-colors text-center"
                >
                  <Phone className="w-4 h-4" />
                  <span>সেলারকে সরাসরি কল করুন</span>
                </a>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
