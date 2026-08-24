import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  Send,
  Phone,
  CheckCheck,
  Sparkles,
  ArrowLeft,
  DollarSign,
  CheckCircle2,
  XCircle,
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import confetti from 'canvas-confetti';

const QUICK_PHRASES = [
  'পণ্যটি কি এখনো এভেইলেবল আছে?',
  'দাম কি কিছুটা কমানো যাবে?',
  'ইলিয়ট ব্রিজের সামনে দেখা করতে পারবেন?',
  'বাজার স্টেশনের শোরুমে এসে কি দেখা যাবে?',
  'আপনার সঠিক লোকেশনটা একটু বলবেন?'
];

export const ChatDrawer: React.FC = () => {
  const {
    isChatDrawerOpen,
    setIsChatDrawerOpen,
    conversations,
    activeConversationId,
    setActiveConversationId,
    currentUser,
    sendMessage,
    respondToOffer,
    setActiveProductModal,
    products,
    lang
  } = useApp();

  const [inputText, setInputText] = useState('');
  const [offerAmount, setOfferAmount] = useState('');
  const [showOfferBox, setShowOfferBox] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeConv = conversations.find(c => c.id === activeConversationId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConv?.messages]);

  if (!isChatDrawerOpen) return null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeConv || !inputText.trim()) return;

    sendMessage(activeConv.id, inputText.trim());
    setInputText('');
  };

  const handleSendQuickPhrase = (phrase: string) => {
    if (!activeConv) return;
    sendMessage(activeConv.id, phrase);
  };

  const handleSendOffer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeConv || !offerAmount) return;
    const amount = Number(offerAmount);
    if (isNaN(amount) || amount <= 0) return;

    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.8 }
    });

    sendMessage(
      activeConv.id,
      `আমি ৳${amount.toLocaleString('bn-BD')} টাকা অফার করতে চাই।`,
      true,
      amount
    );
    setOfferAmount('');
    setShowOfferBox(false);
  };

  const handleOpenProduct = (productId: string) => {
    const found = products.find(p => p.id === productId);
    if (found) {
      setActiveProductModal(found);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm flex justify-end animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-white dark:bg-slate-900 h-full shadow-2xl flex flex-col border-l border-slate-200 dark:border-slate-800 animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="px-4 py-3.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/80 dark:bg-slate-900/80">
          <div className="flex items-center gap-3">
            {activeConv && (
              <button
                onClick={() => setActiveConversationId(null)}
                className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div>
              <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                {activeConv
                  ? (activeConv.sellerId === currentUser.id ? activeConv.buyerName : activeConv.sellerName)
                  : (lang === 'bn' ? 'সিরাজগঞ্জ বাজার চ্যাট' : 'Inbox Messages')}
              </h3>
              <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                {lang === 'bn' ? 'স্থানীয় নিরাপদ মেসেজিং' : 'Local Verified Messaging'}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsChatDrawerOpen(false)}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* View Mode: Conversation List vs Active Message Stream */}
        {!activeConv ? (
          /* Conversations List */
          <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
            {conversations.length === 0 ? (
              <div className="p-12 text-center text-slate-500 space-y-2">
                <MessageSquare className="w-10 h-10 mx-auto text-slate-300 dark:text-slate-700" />
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                  {lang === 'bn' ? 'কোনো বার্তা নেই' : 'No messages yet'}
                </p>
                <p className="text-xs">
                  {lang === 'bn'
                    ? 'যেকোনো পণ্যে "মেসেজ" বাটনে ক্লিক করে বিক্রেতার সাথে সরাসরি চ্যাট শুরু করুন।'
                    : 'Click "Chat" on any listing to negotiate with sellers.'}
                </p>
              </div>
            ) : (
              conversations.map(conv => {
                const isSellerMe = conv.sellerId === currentUser.id;
                const otherPartyName = isSellerMe ? conv.buyerName : conv.sellerName;

                return (
                  <button
                    key={conv.id}
                    onClick={() => setActiveConversationId(conv.id)}
                    className="w-full p-4 flex items-center gap-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors group"
                  >
                    <img
                      src={conv.productImage}
                      alt=""
                      className="w-12 h-12 rounded-xl object-cover ring-1 ring-slate-200 dark:ring-slate-700 shrink-0"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white truncate">
                          {otherPartyName}
                        </span>
                        <span className="text-[10px] text-slate-400 shrink-0">
                          {conv.lastTimestamp}
                        </span>
                      </div>

                      <div className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 truncate mb-1">
                        {conv.productTitle} • ৳{conv.productPrice.toLocaleString('bn-BD')}
                      </div>

                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {conv.lastMessage}
                      </p>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        ) : (
          /* Active Chat Stream */
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Product Summary Header inside chat */}
            <div className="px-4 py-2.5 bg-emerald-50/80 dark:bg-emerald-950/40 border-b border-emerald-100 dark:border-emerald-900/50 flex items-center justify-between gap-2">
              <div
                className="flex items-center gap-2.5 min-w-0 cursor-pointer"
                onClick={() => handleOpenProduct(activeConv.productId)}
              >
                <img
                  src={activeConv.productImage}
                  alt=""
                  className="w-10 h-10 rounded-lg object-cover ring-1 ring-emerald-500/30 shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-900 dark:text-white truncate flex items-center gap-1">
                    <span>{activeConv.productTitle}</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </div>
                  <div className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400">
                    ৳ {activeConv.productPrice.toLocaleString('bn-BD')}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => setShowOfferBox(!showOfferBox)}
                  className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-[11px] font-bold flex items-center gap-1 hover:bg-emerald-50 transition-colors"
                >
                  <DollarSign className="w-3 h-3" />
                  <span>{lang === 'bn' ? 'দরদাম' : 'Offer'}</span>
                </button>

                <a
                  href={`tel:${activeConv.sellerPhone}`}
                  className="p-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                  title="সরাসরি কল দিন"
                >
                  <Phone className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Offer negotiation popover */}
            {showOfferBox && (
              <form onSubmit={handleSendOffer} className="p-3 bg-amber-50 dark:bg-amber-950/50 border-b border-amber-200 dark:border-amber-900/60 flex items-center gap-2 animate-in slide-in-from-top-2">
                <span className="text-xs font-bold text-amber-900 dark:text-amber-200 shrink-0">
                  {lang === 'bn' ? 'প্রস্তাবিত দাম:' : 'Offer:'}
                </span>
                <div className="relative flex-1">
                  <span className="absolute left-2.5 top-1.5 text-xs text-slate-500 font-bold">৳</span>
                  <input
                    type="number"
                    placeholder="যেমন 3200"
                    value={offerAmount}
                    onChange={e => setOfferAmount(e.target.value)}
                    className="w-full pl-6 pr-3 py-1 text-xs font-bold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="py-1 px-3 bg-emerald-600 text-white rounded-lg text-xs font-bold hover:bg-emerald-700"
                >
                  {lang === 'bn' ? 'পাঠান' : 'Send'}
                </button>
              </form>
            )}

            {/* Message Bubble Stream */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50/50 dark:bg-slate-950/40">
              {activeConv.messages.map(msg => {
                const isMe = msg.senderId === currentUser.id;

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                  >
                    <div className="text-[10px] text-slate-400 mb-1 px-1">
                      {isMe ? 'আপনি' : msg.senderName} • {msg.timestamp}
                    </div>

                    <div
                      className={`max-w-[85%] rounded-2xl p-3 text-xs sm:text-sm ${
                        isMe
                          ? 'bg-emerald-600 text-white rounded-br-none shadow-sm'
                          : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-bl-none shadow-sm border border-slate-200/80 dark:border-slate-700/80'
                      }`}
                    >
                      {/* If message is a Price Offer */}
                      {msg.isOffer && msg.offerAmount && (
                        <div className="mb-2 p-2 rounded-xl bg-black/10 dark:bg-white/10 border border-white/20">
                          <div className="flex items-center gap-1 font-bold text-xs mb-1">
                            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                            <span>মূল্য প্রস্তাব: ৳ {msg.offerAmount.toLocaleString('bn-BD')}</span>
                          </div>

                          {msg.offerStatus === 'pending' && !isMe && (
                            <div className="flex items-center gap-2 mt-2">
                              <button
                                onClick={() => respondToOffer(activeConv.id, msg.id, 'accepted')}
                                className="py-1 px-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-bold flex items-center gap-1"
                              >
                                <CheckCircle2 className="w-3 h-3" />
                                গ্রহণ করুন
                              </button>
                              <button
                                onClick={() => respondToOffer(activeConv.id, msg.id, 'rejected')}
                                className="py-1 px-2.5 bg-rose-700 hover:bg-rose-800 text-white rounded-lg text-xs font-bold flex items-center gap-1"
                              >
                                <XCircle className="w-3 h-3" />
                                প্রত্যাখ্যান
                              </button>
                            </div>
                          )}

                          {msg.offerStatus === 'accepted' && (
                            <div className="text-[11px] font-bold text-emerald-200 flex items-center gap-1 mt-1">
                              <CheckCheck className="w-3.5 h-3.5" /> অফার গৃহীত হয়েছে!
                            </div>
                          )}
                        </div>
                      )}

                      <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Reply Pills */}
            <div className="px-3 py-2 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex gap-1.5 overflow-x-auto no-scrollbar">
              {QUICK_PHRASES.map((phrase, i) => (
                <button
                  key={i}
                  onClick={() => handleSendQuickPhrase(phrase)}
                  className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-emerald-100 hover:text-emerald-700 dark:hover:bg-emerald-950 dark:hover:text-emerald-300 whitespace-nowrap transition-colors shrink-0"
                >
                  {phrase}
                </button>
              ))}
            </div>

            {/* Message Input Box */}
            <form onSubmit={handleSend} className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
              <input
                type="text"
                placeholder={lang === 'bn' ? 'মেসেজ লিখুন...' : 'Type a message...'}
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                className="flex-1 px-3.5 py-2.5 bg-slate-100 dark:bg-slate-800 text-sm rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button
                type="submit"
                disabled={!inputText.trim()}
                className="p-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white rounded-xl transition-all shadow-sm"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
