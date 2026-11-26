import React, { useState } from 'react';
import { Heart, Sparkles, Leaf, Info, Droplet, Sun, Layers, Globe } from 'lucide-react';

export function PlantCard() {
  const [likes, setLikes] = useState<number>(42);
  const [liked, setLiked] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'info' | 'care'>('info');

  const handleLike = () => {
    if (liked) {
      setLikes(prev => prev - 1);
      setLiked(false);
    } else {
      setLikes(prev => prev + 1);
      setLiked(true);
    }
  };

  return (
    <div className="min-h-dvh flex items-center justify-center p-4 sm:p-6 bg-[#F4F7F5] text-[#2E5A44]" dir="rtl">
      <main className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-[#8FA99B]/30 transition-all duration-300">
        {/* Header */}
        <div className="p-6 pb-4 flex items-center justify-between border-b border-[#F4F7F5]">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl flex items-center justify-center shadow-inner bg-[#2E5A44] text-[#F4F7F5]">
              <Leaf className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-medium text-[#8FA99B] tracking-wider uppercase block">نمایشگاه گیاهان</span>
              <h1 className="text-2xl font-black tracking-tight text-[#2E5A44]">گلبرگ آزمایشی</h1>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#8FA99B]/20 text-[#2E5A44]">
            <Sparkles className="w-3.5 h-3.5" />
            طبیعت آرام
          </span>
        </div>

        {/* Catalog Image */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#8FA99B]/10">
          <img 
            src="/__l5e/assets-v1/68ceadfc-b580-4f18-8679-0088dddd218c/prototype-travel.jpg" 
            alt="نمای گیاه سرسبز گلبرگ"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-4">
            <div className="text-white">
              <span className="text-xs bg-emerald-800/80 px-2.5 py-1 rounded-md font-medium">ساکولنت و گیاه آپارتمانی</span>
              <h2 className="text-xl font-bold mt-1">سرخس جنگلی آرامش</h2>
              <p className="text-xs text-slate-200 italic font-serif">Nephrolepis exaltata</p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-100 bg-slate-50/50">
          <button
            onClick={() => setActiveTab('info')}
            className={`flex-1 py-3 text-sm font-bold transition-colors flex items-center justify-center gap-2 ${
              activeTab === 'info' 
                ? 'text-[#2E5A44] border-b-2 border-[#2E5A44] bg-white' 
                : 'text-slate-500 hover:text-[#2E5A44]'
            }`}
          >
            <Info className="w-4 h-4" />
            مشخصات گیاه
          </button>
          <button
            onClick={() => setActiveTab('care')}
            className={`flex-1 py-3 text-sm font-bold transition-colors flex items-center justify-center gap-2 ${
              activeTab === 'care' 
                ? 'text-[#2E5A44] border-b-2 border-[#2E5A44] bg-white' 
                : 'text-slate-500 hover:text-[#2E5A44]'
            }`}
          >
            <Droplet className="w-4 h-4" />
            شرایط نگهداری
          </button>
        </div>

        {/* Content Section */}
        <div className="p-6 space-y-4">
          {activeTab === 'info' ? (
            <div className="space-y-4 animate-fadeIn">
              <p className="text-sm leading-relaxed text-slate-600">
                این گیاه زیبا با برگ‌های لطیف و سرسبز خود طراوت و آرامش طبیعت را به خانه شما می‌آورد. مناسب برای فضاهای داخلی با نور غیرمستقیم.
              </p>
              
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 rounded-2xl bg-[#F4F7F5] border border-[#8FA99B]/30">
                  <span className="text-xs text-[#8FA99B] block font-medium">خاستگاه اصلی</span>
                  <span className="text-sm font-bold text-[#2E5A44] flex items-center gap-1.5 mt-0.5">
                    <Globe className="w-3.5 h-3.5 text-[#2E5A44]" />
                    جنگل‌های بارانی استوایی
                  </span>
                </div>
                <div className="p-3 rounded-2xl bg-[#F4F7F5] border border-[#8FA99B]/30">
                  <span className="text-xs text-[#8FA99B] block font-medium">خانواده گیاهی</span>
                  <span className="text-sm font-bold text-[#2E5A44] flex items-center gap-1.5 mt-0.5">
                    <Layers className="w-3.5 h-3.5 text-[#2E5A44]" />
                    سرخسیان
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3 animate-fadeIn">
              <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#F4F7F5] border border-[#8FA99B]/30">
                <div className="p-2 rounded-xl bg-[#2E5A44] text-[#F4F7F5] mt-0.5">
                  <Droplet className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#2E5A44] block">آبیاری</span>
                  <span className="text-xs text-slate-600">خاک همیشه مرطوب اما بدون غرق‌آبی (هفته‌ای ۲ بار)</span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#F4F7F5] border border-[#8FA99B]/30">
                <div className="p-2 rounded-xl bg-[#2E5A44] text-[#F4F7F5] mt-0.5">
                  <Sun className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#2E5A44] block">نور مناسب</span>
                  <span className="text-xs text-slate-600">نور غیرمستقیم متوسط تا زیاد (دور از تابش مستقیم آفتاب)</span>
                </div>
              </div>
            </div>
          )}

          {/* Action Bar */}
          <div className="pt-4 flex items-center justify-between border-t border-slate-100">
            <button
              onClick={handleLike}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-bold text-sm transition-all duration-200 ${
                liked 
                  ? 'bg-rose-50 text-rose-600 border border-rose-200 shadow-sm' 
                  : 'bg-[#F4F7F5] text-[#2E5A44] hover:bg-[#8FA99B]/20 border border-[#8FA99B]/30'
              }`}
              aria-label="پسندیدن گیاه"
            >
              <Heart className={`w-4 h-4 transition-transform active:scale-125 ${liked ? 'fill-rose-500 text-rose-500' : ''}`} />
              <span>{likes}</span>
            </button>

            <button
              onClick={() => alert('گیاه با موفقیت به سبد علاقه مندی‌های شما اضافه شد.')}
              className="px-5 py-2.5 rounded-2xl bg-[#2E5A44] text-[#F4F7F5] font-bold text-sm shadow-md hover:bg-[#2E5A44]/90 active:scale-95 transition-all"
            >
              افزودن به مجموعه
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
