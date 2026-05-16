'use client';

import { useState, useEffect, useRef } from 'react';
import { Layout, Wand2, Image as ImageIcon, Save, ShieldCheck, AlertCircle, RefreshCcw, Database, ChevronLeft, ChevronRight } from 'lucide-react';
import StockPhotosModal from '@/components/StockPhotosModal';
import AssetsModal from '@/components/AssetsModal';
import { ALL_PLATFORMS } from '@/lib/ai-client';

export default function Studio() {
  const [isStockOpen, setIsStockOpen] = useState(false);
  const [isLibraryOpen, setIsLibraryOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [isPro, setIsPro] = useState(false);
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [topic, setTopic] = useState('');
  const [generatedContent, setGeneratedContent] = useState<Record<string, string> | null>(null);
  const [activePlatform, setActivePlatform] = useState(ALL_PLATFORMS[0]);
  
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsPro(localStorage.getItem('ikenga_pro') === 'true');
  }, []);

  const handleSelect = (url: string) => {
    setImageUrl(url);
    setIsStockOpen(false);
    setIsLibraryOpen(false);
    fetch('/api/user/actions', {
      method: 'POST',
      body: JSON.stringify({ action: 'select_visual_asset', metadata: { url } }),
      headers: { 'Content-Type': 'application/json' },
    });
  };

  const handleGenerate = async () => {
    if (!isPro && items.length >= 10) {
      alert('Free tier limit reached (10 pieces). Please upgrade to Pro for unlimited generation.');
      return;
    }
    
    setLoading(true);
    setProgress(10);
    setError(null);

    const interval = setInterval(() => {
      setProgress(p => Math.min(p + 5, 90));
    }, 400);

    try {
      const res = await fetch('/api/generate-studio', { 
        method: 'POST', 
        body: JSON.stringify({ topic, platforms: ALL_PLATFORMS }),
        headers: { 'Content-Type': 'application/json' }
      });
      const result = await res.json();
      
      clearInterval(interval);
      
      if (result.success === false) {
        setProgress(0);
        setError(result.error || 'Generation failed. AI might be overloaded.');
      } else {
        setProgress(100);
        setGeneratedContent(result.content);
        const newItem = { id: Date.now(), content: result.content };
        setItems([...items, newItem]);
        fetch('/api/user/actions', {
          method: 'POST',
          body: JSON.stringify({ action: 'generate_content', metadata: { count: items.length + 1 } }),
          headers: { 'Content-Type': 'application/json' },
        });
      }
    } catch (err) {
      clearInterval(interval);
      setProgress(0);
      setError('Network error. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    const watermarkRemoved = localStorage.getItem('watermarkEnabled') === 'false' && isPro;
    if (watermarkRemoved) {
      console.log('Watermark removed (demo mode)');
      alert(`Exporting ${activePlatform} content... (Demo: Watermark removed)`);
    } else {
      alert(`Exporting ${activePlatform} content... (IKENGA Watermark included)`);
    }
  };

  const scrollPlatforms = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 200;
      scrollRef.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="p-4 bg-white border-b flex justify-between items-center px-8 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="p-2 bg-blue-600 rounded-lg text-white">
            <Layout className="w-5 h-5" />
          </div>
          <h1 className="font-bold tracking-tight text-gray-800 text-lg">IKENGA Studio</h1>
          {isPro && (
            <span className="flex items-center gap-1 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-[10px] font-black uppercase tracking-widest">
              <ShieldCheck className="w-3 h-3" />
              Pro features enabled (demo)
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-50 transition">
            <Save className="w-4 h-4" />
            Drafts
          </button>
          <button 
            onClick={handleExport}
            className="flex items-center gap-2 px-6 py-2 text-sm font-bold bg-black text-white rounded-lg hover:bg-gray-800 transition shadow-lg"
          >
            Export {activePlatform}
          </button>
        </div>
      </header>

      <main className="flex-grow grid grid-cols-12 overflow-hidden">
        <aside className="col-span-3 p-8 border-r bg-white space-y-10 overflow-y-auto">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400">Content Prompt</label>
              {!isPro && (
                <span className="text-[10px] font-bold text-orange-500 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {items.length}/10 limit
                </span>
              )}
            </div>
            <textarea
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="What are we creating today?"
              className="w-full h-40 p-4 rounded-2xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 transition outline-none text-sm resize-none"
            />

            {loading && (
              <div className="space-y-2">
                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-600 transition-all duration-500" 
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-center text-[10px] font-black text-blue-600 uppercase tracking-widest">{progress}% Engine Processing</p>
              </div>
            )}

            {error && (
              <div className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl space-y-3">
                <p className="text-xs font-bold">{error}</p>
                <button 
                  onClick={handleGenerate}
                  className="w-full py-2 bg-white border border-red-200 rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-red-50 transition"
                >
                  <RefreshCcw className="w-3 h-3" />
                  Retry Generation
                </button>
              </div>
            )}

            {!loading && (
              <button 
                onClick={handleGenerate}
                disabled={!topic}
                className="w-full flex items-center justify-center gap-2 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50 transition shadow-lg shadow-blue-100"
              >
                <Wand2 className="w-4 h-4" />
                Generate for 18 Platforms
              </button>
            )}
          </div>

          <div className="space-y-4">
            <label className="text-xs font-black uppercase tracking-widest text-gray-400">Visual Asset</label>
            <div className="grid grid-cols-1 gap-2">
              <div className="w-full h-48 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-2 bg-gray-50 overflow-hidden relative group">
                {imageUrl ? (
                  <img src={imageUrl} className="w-full h-full object-cover" alt="Selected" />
                ) : (
                  <>
                    <ImageIcon className="w-8 h-8 text-gray-300" />
                    <p className="text-xs font-bold text-gray-400">No image selected</p>
                  </>
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-2">
                   <button onClick={() => setIsStockOpen(true)} className="p-2 bg-white rounded-lg shadow-lg hover:scale-110 transition"><ImageIcon className="w-4 h-4 text-blue-600" /></button>
                   <button onClick={() => setIsLibraryOpen(true)} className="p-2 bg-white rounded-lg shadow-lg hover:scale-110 transition"><Database className="w-4 h-4 text-purple-600" /></button>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setIsStockOpen(true)}
                  className="flex-grow flex items-center justify-center gap-2 py-2 bg-white border border-gray-200 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-50 transition shadow-sm"
                >
                  <ImageIcon className="w-3 h-3" />
                  Stock Search
                </button>
                <button
                  onClick={() => setIsLibraryOpen(true)}
                  className="px-4 py-2 bg-gray-100 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-200 transition"
                  title="Open Library"
                >
                  <Database className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        </aside>

        <section className="col-span-9 flex flex-col bg-gray-100/50">
          {/* Platform Selector */}
          <div className="bg-white border-b px-8 py-4 flex items-center gap-4">
            <button onClick={() => scrollPlatforms('left')} className="p-1 hover:bg-gray-100 rounded-full transition">
              <ChevronLeft className="w-5 h-5 text-gray-400" />
            </button>
            <div 
              ref={scrollRef}
              className="flex-grow flex gap-2 overflow-x-auto no-scrollbar scroll-smooth"
            >
              {ALL_PLATFORMS.map(platform => (
                <button
                  key={platform}
                  onClick={() => setActivePlatform(platform)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest transition ${
                    activePlatform === platform 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-50 text-gray-400 hover:bg-gray-100'
                  }`}
                >
                  {platform}
                </button>
              ))}
            </div>
            <button onClick={() => scrollPlatforms('right')} className="p-1 hover:bg-gray-100 rounded-full transition">
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          <div className="flex-grow p-12 flex items-center justify-center relative">
            <div className="w-full max-w-4xl aspect-video bg-white rounded-3xl shadow-2xl border border-gray-100 flex items-center justify-center relative overflow-hidden group">
              {imageUrl ? (
                <img src={imageUrl} className="w-full h-full object-cover" alt="Preview" />
              ) : (
                <div className="text-center space-y-4 px-12">
                  <div className="w-20 h-20 bg-gray-50 rounded-3xl mx-auto flex items-center justify-center border border-gray-100 shadow-inner">
                    <Layout className="w-10 h-10 text-gray-200" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-gray-400 font-black italic tracking-tighter text-3xl">Preview Canvas</p>
                    <p className="text-xs text-gray-300 font-medium">Generate content for 18 platforms to start visualizing.</p>
                  </div>
                </div>
              )}
              
              {/* Content Overlay Mock */}
              {generatedContent && generatedContent[activePlatform] && (
                 <div className="absolute inset-0 p-12 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/20 to-transparent">
                    <div className="max-w-2xl space-y-4">
                      <div className="inline-block px-3 py-1 bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest rounded-lg">
                        {activePlatform} Preview
                      </div>
                      <p className="text-white text-2xl font-black leading-tight tracking-tight drop-shadow-xl">
                        {generatedContent[activePlatform]}
                      </p>
                    </div>
                 </div>
              )}

              {/* Watermark Mock */}
              {(!isPro || localStorage.getItem('watermarkEnabled') !== 'false') && (
                <div className="absolute top-8 left-8 text-white font-black text-xl opacity-40 select-none pointer-events-none tracking-tighter mix-blend-overlay">
                  IKENGA
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <StockPhotosModal
        isOpen={isStockOpen}
        onClose={() => setIsStockOpen(false)}
        onSelect={handleSelect}
      />
      
      <AssetsModal
        isOpen={isLibraryOpen}
        onClose={() => setIsLibraryOpen(false)}
        onSelect={handleSelect}
      />
      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
