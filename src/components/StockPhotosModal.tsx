'use client';

import { useState } from 'react';
import { Image as ImageIcon, Search, X, Check } from 'lucide-react';

export default function StockPhotosModal({ isOpen, onClose, onSelect }: any) {
  const [query, setQuery] = useState('');
  const [photos, setPhotos] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`/api/external/pexels?query=${encodeURIComponent(query)}`);
      const data = await res.json();
      setPhotos(data.photos || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-4xl max-h-[85vh] rounded-3xl overflow-hidden flex flex-col shadow-2xl">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-blue-600" />
            Stock Asset Search
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 bg-white flex-grow overflow-y-auto space-y-6">
          <form onSubmit={handleSearch} className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for world-class stock photos (e.g., 'tech', 'lagos')..."
              className="w-full pl-12 pr-24 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition shadow-sm"
            />
            <button
              type="submit"
              disabled={loading}
              className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 disabled:opacity-50 transition"
            >
              {loading ? 'Searching...' : 'Search'}
            </button>
          </form>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {photos.length > 0 ? photos.map((photo, i) => (
              <div
                key={i}
                onClick={() => onSelect(photo.src.medium)}
                className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer border-2 border-transparent hover:border-blue-500 transition shadow-sm"
              >
                <img
                  src={photo.src.medium}
                  alt={photo.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg">
                    <Check className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
              </div>
            )) : !loading && (
              <div className="col-span-full py-20 text-center text-gray-400">
                <ImageIcon className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>Search for something amazing.</p>
              </div>
            )}
          </div>
        </div>

        <div className="p-4 border-t border-gray-100 text-center text-[10px] text-gray-400 bg-gray-50/50">
          Powered by Pexels API • World-class assets for your project.
        </div>
      </div>
    </div>
  );
}
