import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  UploadCloud,
  Image as ImageIcon,
  CheckCircle,
  Plus,
  Trash2,
  Sparkles,
  MapPin,
  Tag,
  DollarSign
} from 'lucide-react';
import { SIRAJGANJ_AREAS, CATEGORIES } from '../data/sirajganjData';
import { CategoryId, Condition } from '../types';
import confetti from 'canvas-confetti';

const SAMPLE_IMAGE_PRESETS: { label: string; url: string; category: CategoryId }[] = [
  {
    label: 'তাঁত শাড়ি',
    url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&auto=format&fit=crop&q=80',
    category: 'tant_clothing'
  },
  {
    label: 'তাঁতের লুঙ্গি',
    url: 'https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=800&auto=format&fit=crop&q=80',
    category: 'tant_clothing'
  },
  {
    label: 'স্মার্টফোন / গ্যাজেট',
    url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80',
    category: 'electronics'
  },
  {
    label: 'মোটরসাইকেল',
    url: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800&auto=format&fit=crop&q=80',
    category: 'vehicles'
  },
  {
    label: 'খামারের গরু / ষাঁড়',
    url: 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?w=800&auto=format&fit=crop&q=80',
    category: 'cattle_dairy'
  },
  {
    label: 'খাঁটি ঘি / ডেইরি',
    url: 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=800&auto=format&fit=crop&q=80',
    category: 'cattle_dairy'
  },
  {
    label: 'বাড়ি / দোকান ভাড়া',
    url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop&q=80',
    category: 'property'
  },
  {
    label: 'সেগুন ফার্নিচার',
    url: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&auto=format&fit=crop&q=80',
    category: 'home_furniture'
  },
  {
    label: 'কৃষি ফসল / চাল',
    url: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800&auto=format&fit=crop&q=80',
    category: 'agriculture'
  }
];

export const PostAdModal: React.FC = () => {
  const { isPostAdOpen, setIsPostAdOpen, addProduct, currentUser, lang } = useApp();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<CategoryId>('tant_clothing');
  const [price, setPrice] = useState<string>('');
  const [isNegotiable, setIsNegotiable] = useState(true);
  const [condition, setCondition] = useState<Condition>('new');
  const [areaId, setAreaId] = useState(currentUser.locationArea || 'ss_road');
  const [description, setDescription] = useState('');
  const [isUrgent, setIsUrgent] = useState(false);
  const [images, setImages] = useState<string[]>([
    'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&auto=format&fit=crop&q=80'
  ]);
  const [customTag, setCustomTag] = useState('');
  const [tags, setTags] = useState<string[]>(['সিরাজগঞ্জ সদর']);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isPostAdOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    for (let i = 0; i < fileList.length; i++) {
      const file = fileList.item(i);
      if (file) {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            setImages(prev => [reader.result as string, ...prev].slice(0, 5));
          }
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const handleAddPresetImage = (url: string, cat?: CategoryId) => {
    if (!images.includes(url)) {
      setImages(prev => [url, ...prev].slice(0, 5));
    }
    if (cat) {
      setCategory(cat);
    }
  };

  const handleRemoveImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleAddTag = () => {
    if (customTag.trim() && !tags.includes(customTag.trim())) {
      setTags([...tags, customTag.trim()]);
      setCustomTag('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !price || images.length === 0) {
      alert('অনুগ্রহ করে পণ্যের নাম, সঠিক মূল্য এবং কমপক্ষে একটি ছবি দিন।');
      return;
    }

    setIsSubmitting(true);
    const selectedArea = SIRAJGANJ_AREAS.find(a => a.id === areaId) || SIRAJGANJ_AREAS[1];

    const newProd = addProduct({
      title: title.trim(),
      category,
      price: Number(price),
      isNegotiable,
      condition,
      images,
      description: description.trim() || `${title} - সিরাজগঞ্জ সদর ${selectedArea.nameBn} থেকে বিক্রি হচ্ছে। সরাসরি যোগাযোগ করুন।`,
      areaId: selectedArea.id,
      areaNameBn: selectedArea.nameBn,
      areaNameEn: selectedArea.nameEn,
      isUrgent,
      isFeatured: false,
      tags,
      specifications: {
        'লোকেশন': selectedArea.nameBn,
        'কন্ডিশন': condition === 'new' ? 'নতুন' : condition === 'reconditioned' ? 'রিকন্ডিশন' : 'ব্যবহৃত',
        'বিক্রেতা': currentUser.name
      }
    });

    confetti({
      particleCount: 80,
      spread: 80,
      origin: { y: 0.6 }
    });

    setTimeout(() => {
      setIsSubmitting(false);
      setIsPostAdOpen(false);
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 md:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Top Header */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/80 dark:bg-slate-900/80">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              {lang === 'bn' ? 'সিরাজগঞ্জ সদরে ফ্রি বিজ্ঞাপন দিন' : 'Post Free Ad in Sirajganj'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'bn' ? 'সরাসরি হাজারো স্থানীয় ক্রেতার কাছে আপনার পণ্য পৌঁছে দিন' : 'Reach thousands of local buyers instantly'}
            </p>
          </div>
          <button
            onClick={() => setIsPostAdOpen(false)}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-800 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-6">
          {/* Section 1: Photo Upload */}
          <div>
            <label className="block text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">
              {lang === 'bn' ? '১. পণ্যের ছবি যোগ করুন (সর্বোচ্চ ৫টি)' : '1. Upload Product Photos'}
            </label>

            {/* Image Preview & Add box */}
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mb-3">
              {images.map((img, idx) => (
                <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 group bg-slate-100 dark:bg-slate-800">
                  <img src={img} alt="Product" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(idx)}
                    className="absolute top-1.5 right-1.5 p-1 rounded-full bg-black/60 text-white hover:bg-rose-600 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  {idx === 0 && (
                    <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black/60 text-[9px] text-white font-bold">
                      প্রধান ছবি
                    </span>
                  )}
                </div>
              ))}

              {images.length < 5 && (
                <label className="aspect-square rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-emerald-500 dark:hover:border-emerald-500 flex flex-col items-center justify-center cursor-pointer bg-slate-50 dark:bg-slate-800/40 hover:bg-emerald-50/30 transition-all p-2 text-center">
                  <UploadCloud className="w-6 h-6 text-emerald-600 dark:text-emerald-400 mb-1" />
                  <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                    ছবি আপলোড
                  </span>
                  <span className="text-[9px] text-slate-400">ডিভাইস থেকে</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            {/* Quick Presets for Demo */}
            <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
              <span className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-1.5">
                {lang === 'bn' ? 'বা দ্রুত ডেমো ছবি নির্বাচন করুন:' : 'Or pick instant demo photo:'}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {SAMPLE_IMAGE_PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleAddPresetImage(preset.url, preset.category)}
                    className="px-2.5 py-1 text-xs rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors font-medium"
                  >
                    + {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Section 2: Basic Info */}
          <div className="space-y-4">
            <label className="block text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              {lang === 'bn' ? '২. পণ্যের মৌলিক তথ্য' : '2. Listing Details'}
            </label>

            {/* Title */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {lang === 'bn' ? 'বিজ্ঞাপনের শিরোনাম *' : 'Ad Title *'}
              </label>
              <input
                type="text"
                required
                placeholder={lang === 'bn' ? 'যেমন: প্রিমিয়াম তাঁত জামদানি শাড়ি অথবা FZS V3 বাইক' : 'e.g. Authentic Tant Saree or Yamaha Bike'}
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Category & Condition */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {lang === 'bn' ? 'ক্যাটাগরি *' : 'Category *'}
                </label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value as CategoryId)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                >
                  {CATEGORIES.filter(c => c.id !== 'all').map(cat => (
                    <option key={cat.id} value={cat.id}>
                      {lang === 'bn' ? cat.nameBn : cat.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {lang === 'bn' ? 'কন্ডিশন / অবস্থা *' : 'Condition *'}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'new', label: 'নতুন' },
                    { id: 'used', label: 'ব্যবহৃত' },
                    { id: 'reconditioned', label: 'রিকন্ডিশন' }
                  ].map(c => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setCondition(c.id as Condition)}
                      className={`py-2 rounded-xl text-xs font-bold border transition-colors ${
                        condition === c.id
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Price & Negotiable */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {lang === 'bn' ? 'মূল্য (টাকা) *' : 'Price (BDT) *'}
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-2.5 text-sm font-bold text-slate-400">৳</span>
                  <input
                    type="number"
                    required
                    min={0}
                    placeholder="3500"
                    value={price}
                    onChange={e => setPrice(e.target.value)}
                    className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="flex items-end pb-1">
                <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-pointer w-full">
                  <input
                    type="checkbox"
                    checked={isNegotiable}
                    onChange={e => setIsNegotiable(e.target.checked)}
                    className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
                  />
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {lang === 'bn' ? 'দরদাম আলোচনা সাপেক্ষ' : 'Price Negotiable'}
                  </span>
                </label>
              </div>
            </div>

            {/* Sirajganj Location Selection */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {lang === 'bn' ? 'সিরাজগঞ্জ সদরের নির্দিষ্ট এলাকা / ইউনিয়ন *' : 'Sirajganj Sadar Location *'}
              </label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-2.5 w-4 h-4 text-emerald-600" />
                <select
                  value={areaId}
                  onChange={e => setAreaId(e.target.value)}
                  className="w-full pl-10 pr-8 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {SIRAJGANJ_AREAS.filter(a => a.id !== 'all').map(area => (
                    <option key={area.id} value={area.id}>
                      {area.nameBn} ({area.popularFor || 'আবাসিক'})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {lang === 'bn' ? 'পণ্যের বিবরণ' : 'Description'}
              </label>
              <textarea
                rows={3}
                placeholder={
                  lang === 'bn'
                    ? 'পণ্যের গুণমান, বুনন/মডেল, কতদিন ব্যবহার করা হয়েছে এবং কোথায় এসে দেখতে পারবে বিস্তারিত লিখুন...'
                    : 'Describe product condition, usage and meetup details...'
                }
                value={description}
                onChange={e => setDescription(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Urgent Tag Toggle */}
            <div className="p-3.5 rounded-2xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200/80 dark:border-rose-900/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-rose-600" />
                <div>
                  <span className="text-xs font-bold text-rose-950 dark:text-rose-200 block">
                    {lang === 'bn' ? 'জরুরি বিক্রয় (Urgent Sale) ব্যাজ যুক্ত করুন' : 'Urgent Sale Badge'}
                  </span>
                  <span className="text-[10px] text-rose-700 dark:text-rose-400">
                    {lang === 'bn' ? 'বিজ্ঞাপনটি দ্রুত বিক্রি হতে শীর্ষে দেখাবে' : 'Highlight ad for faster response'}
                  </span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={isUrgent}
                onChange={e => setIsUrgent(e.target.checked)}
                className="w-5 h-5 text-rose-600 rounded focus:ring-rose-500"
              />
            </div>
          </div>

          {/* Section 3: Contact verification summary */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 space-y-1">
            <span className="font-bold text-slate-900 dark:text-white block">
              {lang === 'bn' ? 'বিক্রেতার পরিচিতি:' : 'Seller Contact:'}
            </span>
            <div>নাম: <strong className="text-slate-800 dark:text-slate-200">{currentUser.name}</strong></div>
            <div>মোবাইল নম্বর: <strong className="text-slate-800 dark:text-slate-200">{currentUser.phone}</strong></div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setIsPostAdOpen(false)}
              className="py-2.5 px-5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {lang === 'bn' ? 'বাতিল' : 'Cancel'}
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="py-2.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-extrabold text-xs sm:text-sm shadow-md shadow-emerald-600/20 transition-all flex items-center gap-2"
            >
              <CheckCircle className="w-4 h-4" />
              <span>{isSubmitting ? (lang === 'bn' ? 'প্রকাশ হচ্ছে...' : 'Publishing...') : (lang === 'bn' ? 'বিজ্ঞাপন প্রকাশ করুন' : 'Publish Ad Now')}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
