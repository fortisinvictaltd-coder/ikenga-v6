'use client';

import { useState } from 'react';
import { Search, MessageCircle, HelpCircle } from 'lucide-react';
import faqs from '@/data/faq.json';

export default function HelpPage() {
  const [search, setSearch] = useState('');
  const [filteredFaqs, setFilteredFaqs] = useState(faqs);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value.toLowerCase();
    setSearch(term);
    const filtered = faqs.filter(
      (f) =>
        f.question.toLowerCase().includes(term) ||
        f.keywords.toLowerCase().includes(term)
    );
    setFilteredFaqs(filtered);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 flex justify-center items-center gap-3">
          <HelpCircle className="w-10 h-10 text-blue-600" />
          How can we help you?
        </h1>
        <div className="relative max-w-xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search for questions or keywords (e.g., 'pro', 'watermark')..."
            value={search}
            onChange={handleSearch}
            className="w-full pl-12 pr-4 py-4 rounded-full border border-gray-200 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          />
        </div>
      </div>

      <div className="space-y-6 mb-12">
        <h2 className="text-2xl font-semibold mb-4">Frequently Asked Questions</h2>
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq, i) => (
            <div key={i} className="p-6 bg-white rounded-xl border border-gray-100 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-2">{faq.question}</h3>
              <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
            </div>
          ))
        ) : (
          <div className="text-center py-12 text-gray-500">
            <p>No matches found for "{search}". Try another keyword.</p>
          </div>
        )}
      </div>

      <div className="p-8 bg-blue-600 rounded-2xl text-white flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-2xl font-bold mb-2">Still have questions?</h3>
          <p className="opacity-90">Our team is here to help you get the most out of IKENGA.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-lg font-bold hover:bg-gray-100 transition">
          <MessageCircle className="w-5 h-5" />
          Contact Support
        </button>
      </div>
    </div>
  );
}
