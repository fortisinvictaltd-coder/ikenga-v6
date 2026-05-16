'use client';

import { useState, useEffect } from 'react';
import { Image as ImageIcon, Video, Music, Search, Plus, Trash2, Tag, ExternalLink } from 'lucide-react';

export default function AssetsPage() {
  const [assets, setAssets] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchAssets = async () => {
    try {
      const res = await fetch('/api/assets');
      const data = await res.json();
      setAssets(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAssets();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this asset?')) return;
    try {
      await fetch(`/api/assets?id=${id}`, { method: 'DELETE' });
      fetchAssets();
    } catch (error) {
      console.error(error);
    }
  };

  const filteredAssets = assets.filter(a => 
    a.name.toLowerCase().includes(search.toLowerCase()) || 
    a.tags.toLowerCase().includes(search.toLowerCase())
  );

  const getIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'video': return <Video className="w-5 h-5" />;
      case 'audio': return <Music className="w-5 h-5" />;
      default: return <ImageIcon className="w-5 h-5" />;
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-12">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tighter">Multimedia Asset Library</h1>
          <p className="text-gray-500 font-medium mt-1">Manage and reuse your world-class content assets.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-black hover:bg-blue-700 transition shadow-lg shadow-blue-100">
          <Plus className="w-5 h-5" />
          Upload Asset
        </button>
      </header>

      <div className="relative max-w-2xl">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search by name or tags (e.g., 'logo', 'social')..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-100 shadow-xl shadow-gray-50 focus:ring-2 focus:ring-blue-500 transition outline-none"
        />
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className="aspect-square bg-gray-100 rounded-3xl animate-pulse" />
          ))}
        </div>
      ) : filteredAssets.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {filteredAssets.map((asset) => (
            <div key={asset.id} className="group relative bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-2xl transition duration-500">
              <div className="aspect-square bg-gray-50 relative overflow-hidden">
                <img 
                  src={asset.thumbnail || asset.url} 
                  alt={asset.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700" 
                />
                <div className="absolute top-3 left-3 px-2 py-1 bg-black/50 backdrop-blur-md text-white rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
                  {getIcon(asset.type)}
                  {asset.type}
                </div>
              </div>
              <div className="p-4 space-y-2">
                <p className="font-bold text-sm truncate tracking-tight">{asset.name}</p>
                <div className="flex items-center gap-1 overflow-hidden">
                  <Tag className="w-3 h-3 text-gray-300 flex-shrink-0" />
                  <p className="text-[10px] text-gray-400 truncate">{asset.tags || 'No tags'}</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col items-center justify-center gap-3 p-4">
                <button 
                  onClick={() => window.open(asset.url, '_blank')}
                  className="w-full py-2 bg-white text-black rounded-xl font-bold text-xs flex items-center justify-center gap-2 hover:bg-gray-100 transition"
                >
                  <ExternalLink className="w-4 h-4" />
                  View Original
                </button>
                <button 
                  onClick={() => handleDelete(asset.id)}
                  className="w-full py-2 bg-red-600 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 hover:bg-red-700 transition"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete Asset
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-20 text-center bg-gray-50 rounded-3xl border-2 border-dashed border-gray-100">
          <ImageIcon className="w-16 h-16 mx-auto text-gray-200 mb-4" />
          <p className="font-bold text-gray-400">No assets found matching your search.</p>
        </div>
      )}
    </div>
  );
}
