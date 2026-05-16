'use client';

import { useState, useEffect } from 'react';
import { MessageCircle, X, Search, HelpCircle } from 'lucide-react';
import faqs from '@/data/faq.json';

export default function FloatingFAQ() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const filteredFaqs = faqs.filter(
    (f) =>
      f.question.toLowerCase().includes(search.toLowerCase()) ||
      f.keywords.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fixed bottom-24 right-6 z-[100]">
      {isOpen ? (
        <div className="w-80 h-[500px] bg-white rounded-3xl shadow-2xl border border-gray-100 flex flex-col mb-4 overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
          <div className="p-4 bg-blue-600 text-white flex justify-between items-center">
            <h3 className="font-bold flex items-center gap-2">
              <HelpCircle className="w-4 h-4" />
              Quick Help
            </h3>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded-full transition">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-4 flex-grow overflow-y-auto space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search FAQs (case-insensitive)..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div className="space-y-3">
              {filteredFaqs.length > 0 ? (
                filteredFaqs.map((faq, i) => (
                  <details key={i} className="group border-b border-gray-50 pb-2">
                    <summary className="text-xs font-bold text-gray-700 cursor-pointer list-none flex justify-between items-center group-open:text-blue-600">
                      {faq.question}
                      <span className="group-open:rotate-180 transition">+</span>
                    </summary>
                    <p className="text-[10px] text-gray-500 mt-2 leading-relaxed">{faq.answer}</p>
                  </details>
                ))
              ) : (
                <p className="text-[10px] text-gray-400 text-center py-4">No results found.</p>
              )}
            </div>
          </div>
          <div className="p-3 bg-gray-50 text-center">
            <a href="/help" className="text-[10px] font-bold text-blue-600 hover:underline">View full Help Center</a>
          </div>
        </div>
      ) : null}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-xl shadow-blue-200 hover:scale-110 active:scale-95 transition-all group"
      >
        <MessageCircle className="w-8 h-8 group-hover:rotate-12 transition" />
      </button>
    </div>
  );
}
