import React from 'react';
import { useApp } from '../context/AppContext';
import {
  MapPin,
  ShieldCheck,
  Heart,
  Phone,
  Mail,
  Sparkles,
  ArrowUp
} from 'lucide-react';
import { SIRAJGANJ_AREAS } from '../data/sirajganjData';

export const Footer: React.FC = () => {
  const { lang, setArea, setCategory, setIsSafetyModalOpen, setIsLocationRadarOpen, setIsPostAdOpen } = useApp();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 transition-colors">
      {/* Top Banner Call to Action */}
      <div className="border-b border-slate-800/80 bg-slate-950/60 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <h3 className="text-lg sm:text-xl font-extrabold text-white mb-1">
              {lang === 'bn' ? 'আপনার কি সিরাজগঞ্জে কোনো কিছু বিক্রির আছে?' : 'Have something to sell in Sirajganj?'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              {lang === 'bn' ? 'মাত্র ১ মিনিটে ছবি তুলে বিনামূল্যে বিজ্ঞাপন দিন এবং স্থানীয় ক্রেতা পান।' : 'Post free ad in 1 minute and connect with verified buyers.'}
            </p>
          </div>
          <button
            onClick={() => setIsPostAdOpen(true)}
            className="py-3 px-6 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs sm:text-sm shadow-lg shadow-emerald-600/20 active:scale-95 transition-all whitespace-nowrap"
          >
            {lang === 'bn' ? 'ফ্রি বিজ্ঞাপন প্রকাশ করুন' : 'Post Free Ad Now'}
          </button>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Col 1: About */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-black text-sm">
                সি
              </div>
              <span className="font-extrabold text-lg text-white">সিরাজগঞ্জ বাজার</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              সিরাজগঞ্জ সদর উপজেলার স্থানীয় পণ্য কেনাবেচা, তাঁতের শাড়ি, গবাদিপশু, বাইক এবং বাড়ি ভাড়ার নির্ভরযোগ্য প্ল্যাটফর্ম।
            </p>
            <div className="text-xs text-emerald-400 font-semibold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>১০০% সুরক্ষিত স্থানীয় মার্কেটপ্লেস</span>
            </div>
          </div>

          {/* Col 2: Popular Categories */}
          <div>
            <h4 className="font-bold text-sm text-white mb-3 uppercase tracking-wider">
              জনপ্রিয় ক্যাটাগরি
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => setCategory('tant_clothing')}
                  className="hover:text-emerald-400 transition-colors"
                >
                  সিরাজগঞ্জের তাঁত ও জামদানি শাড়ি
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCategory('cattle_dairy')}
                  className="hover:text-emerald-400 transition-colors"
                >
                  খাঁটি গাওয়া ঘি ও গবাদিপশু
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCategory('vehicles')}
                  className="hover:text-emerald-400 transition-colors"
                >
                  ব্যবহৃত মোটরসাইকেল ও সাইকেল
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCategory('electronics')}
                  className="hover:text-emerald-400 transition-colors"
                >
                  মোবাইল, ল্যাপটপ ও টিভি
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCategory('property')}
                  className="hover:text-emerald-400 transition-colors"
                >
                  দোকান ও ফ্ল্যাট বাসা ভাড়া
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Popular Areas in Sadar */}
          <div>
            <h4 className="font-bold text-sm text-white mb-3 uppercase tracking-wider">
              সদরের প্রধান এলাকাসমূহ
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => setArea('ss_road')}
                  className="hover:text-emerald-400 transition-colors"
                >
                  এস এস রোড (সদর বাজার)
                </button>
              </li>
              <li>
                <button
                  onClick={() => setArea('bazar_station')}
                  className="hover:text-emerald-400 transition-colors"
                >
                  বাজার রেলওয়ে স্টেশন এলাকা
                </button>
              </li>
              <li>
                <button
                  onClick={() => setArea('eliot_bridge')}
                  className="hover:text-emerald-400 transition-colors"
                >
                  ইলিয়ট ব্রিজ / বড়পুল মোড়
                </button>
              </li>
              <li>
                <button
                  onClick={() => setArea('kodda_mor')}
                  className="hover:text-emerald-400 transition-colors"
                >
                  কড্ডার মোড় (হাইওয়ে)
                </button>
              </li>
              <li>
                <button
                  onClick={() => setArea('khokshabari')}
                  className="hover:text-emerald-400 transition-colors"
                >
                  খোকশাবাড়ী তাঁত পল্লী
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Help & Contact */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-white mb-3 uppercase tracking-wider">
              সহায়তা ও নিরাপত্তা
            </h4>
            <button
              onClick={() => setIsSafetyModalOpen(true)}
              className="w-full text-left p-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 text-xs text-slate-200 transition-colors block"
            >
              <div className="font-bold text-emerald-400 mb-0.5">নিরাপদ লেনদেনের টিপস</div>
              <div className="text-[11px] text-slate-400">প্রতারণা এড়াতে নিয়মগুলো জেনে নিন</div>
            </button>
            <div className="text-xs text-slate-400 space-y-1">
              <div>যোগাযোগ: support@sirajganjbazar.com</div>
              <div>লোকেশন: এস এস রোড, সিরাজগঞ্জ সদর, সিরাজগঞ্জ</div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} সিরাজগঞ্জ বাজার (Sirajganj Haat). সর্বস্বত্ব সংরক্ষিত।
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
          >
            <span>উপরে যান</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
