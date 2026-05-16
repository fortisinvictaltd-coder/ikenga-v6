'use client';

import { useState } from 'react';
import { Layers, Wand2, Calendar, Layout, Settings, Image as ImageIcon, Video, CheckCircle, RefreshCcw, AlertCircle } from 'lucide-react';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const DEFAULT_THEMES = [
  'Educational / How-to',
  'Inspirational / Vision',
  'Case Study / Success Story',
  'Promotional / Offer',
  'Behind-the-Scenes / Culture',
  'User-Generated / Testimonial',
  'Curated / News'
];

export default function BatchGenerator() {
  const [topic, setTopic] = useState('');
  const [mediaType, setMediaType] = useState('Carousel');
  const [variation, setVariation] = useState(50);
  const [themes, setThemes] = useState(DEFAULT_THEMES);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);

  const handleThemeChange = (index: number, val: string) => {
    const newThemes = [...themes];
    newThemes[index] = val;
    setThemes(newThemes);
  };

  const handleGenerate = async () => {
    setLoading(true);
    setProgress(5);
    setError(null);
    setResult(null);

    const interval = setInterval(() => {
      setProgress(p => Math.min(p + 3, 90));
    }, 600);

    try {
      const res = await fetch('/api/generate-batch', {
        method: 'POST',
        body: JSON.stringify({ topic, themes, mediaType, variation }),
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await res.json();
      
      clearInterval(interval);

      if (data.success === false) {
        setProgress(0);
        setError(data.error || 'Batch generation failed.');
      } else {
        setProgress(100);
        setResult(data.batch);
        fetch('/api/user/actions', {
          method: 'POST',
          body: JSON.stringify({ action: 'generate_batch', metadata: { topic, mediaType } }),
          headers: { 'Content-Type': 'application/json' },
        });
      }
    } catch (error) {
      clearInterval(interval);
      setProgress(0);
      setError('Network error. Check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-12">
      <header className="text-center space-y-4">
        <h1 className="text-4xl font-black tracking-tighter flex items-center justify-center gap-3">
          <Layers className="w-10 h-10 text-blue-600" />
          World-Class Batch Generator
        </h1>
        <p className="text-gray-500 max-w-2xl mx-auto">Generate 7 days of unique, varied content across all your platforms in one click.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400">Campaign Topic</label>
              <textarea
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., The future of AI in Nigerian fintech"
                className="w-full h-32 p-4 rounded-2xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 transition outline-none text-sm resize-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400">Media Type</label>
              <select 
                value={mediaType}
                onChange={(e) => setMediaType(e.target.value)}
                className="w-full p-4 rounded-2xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 transition outline-none text-sm font-bold appearance-none"
              >
                <option>Short Video</option>
                <option>Carousel</option>
                <option>Infographic</option>
                <option>Thumbnail</option>
                <option>Poster Image</option>
                <option>Campaign Image</option>
              </select>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400">Content Variation</label>
                <span className="text-xs font-black text-blue-600">{variation}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={variation}
                onChange={(e) => setVariation(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-[10px] font-black text-gray-300 uppercase tracking-widest">
                <span>Low</span>
                <span>Medium</span>
                <span>High</span>
              </div>
            </div>

            {loading && (
              <div className="space-y-3">
                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-600 transition-all duration-700" 
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-center text-[10px] font-black text-blue-600 uppercase tracking-widest animate-pulse">{progress}% Processing 7-Day Batch</p>
              </div>
            )}

            {error && (
              <div className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl space-y-3">
                <div className="flex items-center gap-2">
                   <AlertCircle className="w-4 h-4" />
                   <p className="text-xs font-bold">{error}</p>
                </div>
                <button 
                  onClick={handleGenerate}
                  className="w-full py-3 bg-white border border-red-200 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-red-50 transition"
                >
                  <RefreshCcw className="w-3 h-3" />
                  Retry Batch Generation
                </button>
              </div>
            )}

            {!loading && (
              <button
                onClick={handleGenerate}
                disabled={!topic}
                className="w-full flex items-center justify-center gap-2 py-5 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 disabled:opacity-50 transition shadow-xl shadow-blue-100"
              >
                <Wand2 className="w-5 h-5" />
                Generate 7-Day Batch
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
            <h3 className="font-black text-sm uppercase tracking-widest text-gray-400 mb-8 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Daily Angle Rotation
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {DAYS.map((day, i) => (
                <div key={day} className="space-y-1">
                  <label className="text-[10px] font-black text-gray-300 uppercase ml-2">{day}</label>
                  <input
                    type="text"
                    value={themes[i]}
                    onChange={(e) => handleThemeChange(i, e.target.value)}
                    className="w-full p-3 rounded-xl border border-gray-50 bg-gray-50/50 focus:bg-white text-xs font-bold transition outline-none"
                  />
                </div>
              ))}
            </div>
          </div>

          {result && (
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-xl tracking-tight flex items-center gap-2 text-green-600">
                  <CheckCircle className="w-6 h-6" />
                  Batch Ready (7 Days)
                </h3>
                <button onClick={() => window.location.href = '/campaigns'} className="px-4 py-2 bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-blue-100 transition">View in Calendar</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {result.map((day: any) => (
                  <div key={day.day} className="p-4 rounded-2xl border border-gray-50 bg-gray-50/30 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center font-black text-blue-600 text-xs shadow-sm flex-shrink-0">
                      D{day.day}
                    </div>
                    <div className="space-y-1 overflow-hidden">
                      <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 truncate">{day.theme}</p>
                      <div className="flex flex-wrap gap-1">
                        {Object.keys(day.platforms).map(p => (
                          <span key={p} className="px-1.5 py-0.5 bg-white border border-gray-100 rounded-md text-[8px] font-bold text-gray-500 uppercase">{p}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
