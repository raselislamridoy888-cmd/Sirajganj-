import React from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  ShieldCheck,
  MapPin,
  Banknote,
  CheckCircle2,
  AlertTriangle,
  PhoneCall
} from 'lucide-react';
import { SAFETY_TIPS } from '../data/sirajganjData';

export const SafetyGuideModal: React.FC = () => {
  const { isSafetyModalOpen, setIsSafetyModalOpen, lang } = useApp();

  if (!isSafetyModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 md:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Top Header */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/80 dark:bg-slate-900/80">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-md shadow-amber-500/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white">
                {lang === 'bn' ? 'নিরাপদ কেনাবেচার গাইডলাইন' : 'Sirajganj Safe Trade Guide'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'bn' ? 'প্রতারণামুক্ত ও নিশ্চিন্ত কেনাবেচার সুবর্ণ নিয়মাবলী' : 'Golden rules for scam-free local buying & selling'}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsSafetyModalOpen(false)}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {SAFETY_TIPS.map(tip => (
              <div
                key={tip.id}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-1.5"
              >
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                    {lang === 'bn' ? tip.titleBn : tip.titleEn}
                  </h4>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pl-8">
                  {lang === 'bn' ? tip.descBn : tip.descBn}
                </p>
              </div>
            ))}
          </div>

          {/* Local Meetup Suggestions */}
          <div className="p-4 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/80">
            <h4 className="text-xs font-bold text-emerald-950 dark:text-emerald-200 mb-1.5 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-emerald-600" />
              সিরাজগঞ্জ সদরের নিরাপদ সাক্ষাতের স্থানসমূহ:
            </h4>
            <p className="text-xs text-emerald-900 dark:text-emerald-300 leading-relaxed">
              সদর বাজার এস এস রোড চত্বর, বাজার রেলওয়ে স্টেশন প্ল্যাটফর্ম এলাকা, ইলিয়ট ব্রিজ (বড়পুল) সংলগ্ন মোড়, অথবা কড্ডার মোড় মহাসড়ক চত্বর। যেকোনো নির্জন স্থানে দেখা করা থেকে বিরত থাকুন।
            </p>
          </div>

          {/* Emergency Alert */}
          <div className="p-4 rounded-2xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200/80 dark:border-rose-900/50 flex items-center justify-between">
            <div className="text-xs text-rose-900 dark:text-rose-300">
              <span className="font-bold block">জরুরি পুলিশ সহায়তা:</span>
              সিরাজগঞ্জ সদর থানা: <strong>০১৩২০-১২৩৪৫৬</strong> বা জাতীয় জরুরি সেবা: <strong>৯৯৯</strong>
            </div>
            <a
              href="tel:999"
              className="py-1.5 px-3 bg-rose-600 text-white rounded-xl text-xs font-bold shrink-0 hover:bg-rose-700 flex items-center gap-1"
            >
              <PhoneCall className="w-3.5 h-3.5" /> কল ৯৯৯
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
