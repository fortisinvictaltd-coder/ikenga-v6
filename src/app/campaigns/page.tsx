'use client';

import { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Eye, RefreshCcw, MoreHorizontal, Layout } from 'lucide-react';

const MOCK_CAMPAIGN = [
  { day: 1, date: 'May 12', theme: 'Educational / How-to', platform: 'LinkedIn', mediaUrl: 'https://pollinations.ai/p/edu-mock' },
  { day: 2, date: 'May 13', theme: 'Inspirational / Vision', platform: 'Instagram', mediaUrl: 'https://pollinations.ai/p/insp-mock' },
  { day: 3, date: 'May 14', theme: 'Case Study / Success', platform: 'Twitter', mediaUrl: 'https://pollinations.ai/p/case-mock' },
  { day: 4, date: 'May 15', theme: 'Promotional / Offer', platform: 'Facebook', mediaUrl: 'https://pollinations.ai/p/promo-mock' },
  { day: 5, date: 'May 16', theme: 'Behind-the-Scenes', platform: 'TikTok', mediaUrl: 'https://pollinations.ai/p/bts-mock' },
  { day: 6, date: 'May 17', theme: 'User-Generated', platform: 'LinkedIn', mediaUrl: 'https://pollinations.ai/p/ugc-mock' },
  { day: 7, date: 'May 18', theme: 'Curated / News', platform: 'Twitter', mediaUrl: 'https://pollinations.ai/p/news-mock' },
];

export default function CampaignCalendar() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [loading, setLoading] = useState<number | null>(null);

  const handleGenerateVariations = (dayId: number) => {
    setLoading(dayId);
    setTimeout(() => {
      alert('Generating 3 world-class variations for this post...');
      setLoading(null);
    }, 1500);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-12">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tighter flex items-center gap-3">
            <CalendarIcon className="w-10 h-10 text-blue-600" />
            Campaign Calendar
          </h1>
          <p className="text-gray-500 font-medium mt-1">Visualize and manage your scheduled content batch.</p>
        </div>
        <div className="flex items-center gap-2 bg-white p-1 rounded-2xl border border-gray-100 shadow-sm">
          <button className="p-3 hover:bg-gray-50 rounded-xl transition"><ChevronLeft className="w-5 h-5" /></button>
          <span className="px-4 font-black text-sm uppercase tracking-widest">May 2026</span>
          <button className="p-3 hover:bg-gray-50 rounded-xl transition"><ChevronRight className="w-5 h-5" /></button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
        {MOCK_CAMPAIGN.map((post) => (
          <div 
            key={post.day} 
            className="group relative bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-2xl transition duration-500 flex flex-col h-full"
            onMouseEnter={() => setHoveredId(post.day)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <div className="p-4 border-b border-gray-50 flex justify-between items-center">
              <span className="font-black text-xs text-gray-300">{post.date}</span>
              <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full text-[8px] font-black uppercase tracking-widest">{post.platform}</span>
            </div>
            
            <div className="aspect-[4/5] bg-gray-50 relative overflow-hidden">
              <img 
                src={post.mediaUrl} 
                alt={post.theme} 
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700" 
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col items-center justify-center gap-2">
                <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-blue-600 shadow-lg hover:scale-110 transition">
                  <Eye className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => handleGenerateVariations(post.day)}
                  className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-green-600 shadow-lg hover:scale-110 transition disabled:opacity-50"
                  disabled={loading === post.day}
                >
                  <RefreshCcw className={`w-5 h-5 ${loading === post.day ? 'animate-spin' : ''}`} />
                </button>
              </div>
            </div>

            <div className="p-4 flex-grow space-y-1">
              <p className="font-black text-[10px] uppercase tracking-widest text-gray-400">{post.theme}</p>
              <p className="text-xs font-bold text-gray-800 line-clamp-2">World-class {post.platform} post ready for publish...</p>
            </div>

            <div className="p-3 bg-gray-50/50 flex justify-end gap-2">
              <button className="text-[8px] font-black text-blue-600 uppercase tracking-widest hover:underline">Edit</button>
              <button className="text-gray-300 hover:text-black transition">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>

            {/* Hover Preview Overlay */}
            {hoveredId === post.day && (
              <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-[100] w-64 bg-white rounded-3xl shadow-2xl border border-gray-100 p-2 animate-in fade-in zoom-in-95 duration-200 pointer-events-none">
                <div className="aspect-square rounded-2xl overflow-hidden mb-3">
                  <img src={post.mediaUrl} className="w-full h-full object-cover" alt="Preview" />
                </div>
                <div className="px-3 pb-3 space-y-1">
                  <p className="font-black text-[10px] uppercase tracking-widest text-blue-600">{post.platform}</p>
                  <p className="text-xs font-bold text-gray-800 leading-tight">Click the refresh icon to generate 3 new variations of this post.</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      
      <div className="bg-blue-600 rounded-3xl p-10 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl shadow-blue-100 overflow-hidden relative">
         <div className="absolute top-0 right-0 p-10 opacity-10">
            <Layout className="w-64 h-64 rotate-12" />
         </div>
         <div className="space-y-2 relative z-10">
            <h2 className="text-3xl font-black tracking-tight leading-tight">Everything Scheduled. <br/>Nothing Repetitive.</h2>
            <p className="text-blue-100 font-medium max-w-md">IKENGA ensures your brand stays fresh with unique angles for every single day.</p>
         </div>
         <button className="px-8 py-4 bg-white text-blue-600 rounded-2xl font-black shadow-lg hover:scale-105 active:scale-95 transition relative z-10">
            Export Complete Batch
         </button>
      </div>
    </div>
  );
}
