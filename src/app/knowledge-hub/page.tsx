'use client';

import { useState } from 'react';
import { BookOpen, Search, Filter, ShieldCheck, Download, ExternalLink, GraduationCap, Users } from 'lucide-react';
import legendsData from '@/data/legends.json';
import lecturesData from '@/data/lectures.json';

export default function KnowledgeHub() {
  const [activeTab, setActiveTab] = useState<'legends' | 'lectures' | 'nwunye'>('legends');
  const [search, setSearch] = useState('');

  const filteredLegends = legendsData.legends.filter(l => 
    l.name.toLowerCase().includes(search.toLowerCase()) || 
    l.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
              <BookOpen className="w-6 h-6" />
            </div>
            <span className="text-xs font-black uppercase tracking-widest text-indigo-600">Sovereign Intelligence</span>
          </div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tight mb-4">Knowledge Hub</h1>
          <p className="text-xl text-slate-500 max-w-2xl font-medium">The definitive archive of Igbo excellence, cultural lectures, and comparative scholarship.</p>
        </div>
      </header>

      <nav className="bg-white border-b sticky top-0 z-10 px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex gap-8">
            {[
              { id: 'legends', label: 'Igbo Legends', icon: <Users className="w-4 h-4" /> },
              { id: 'lectures', label: 'Lecture Series', icon: <GraduationCap className="w-4 h-4" /> },
              { id: 'nwunye', label: 'Nwunye Anyị', icon: <ShieldCheck className="w-4 h-4" /> },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-6 flex items-center gap-2 text-sm font-black uppercase tracking-widest border-b-2 transition ${
                  activeTab === tab.id ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400 hover:text-slate-600'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search library..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-600 transition"
            />
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-8 py-12">
        {activeTab === 'legends' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredLegends.map(legend => (
              <div key={legend.id} className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all overflow-hidden group">
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <span className="px-3 py-1 bg-slate-100 text-slate-500 rounded-lg text-[10px] font-black uppercase tracking-widest">
                      {legend.category}
                    </span>
                    <ShieldCheck className="w-5 h-5 text-indigo-600 opacity-20 group-hover:opacity-100 transition" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-2">{legend.name}</h3>
                  <p className="text-xs font-bold text-slate-400 mb-6">{legend.origin} • {legend.birth_year} - {legend.death_year || 'Present'}</p>
                  <p className="text-slate-600 text-sm leading-relaxed mb-8">{legend.contribution}</p>
                  
                  <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                    <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-indigo-600 hover:opacity-70 transition">
                      <Download className="w-3 h-3" />
                      Export Citation
                    </button>
                    <ExternalLink className="w-4 h-4 text-slate-200" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'lectures' && (
          <div className="space-y-6">
            {lecturesData.series.map((series, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between gap-8 hover:bg-slate-50/50 transition">
                <div className="flex items-center gap-8">
                  <div className="w-20 h-20 bg-indigo-50 rounded-2xl flex flex-col items-center justify-center text-indigo-600">
                    <span className="text-xs font-black">{series.year}</span>
                    <span className="text-[10px] font-bold uppercase opacity-60">Series</span>
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-widest text-indigo-600 mb-1">{series.series}</h4>
                    <h3 className="text-xl font-black text-slate-900 mb-2">{series.title}</h3>
                    <p className="text-sm font-medium text-slate-500">Lecturer: {series.lecturer}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="px-6 py-3 bg-white border border-slate-200 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-white transition">Full Script</button>
                  <button className="px-6 py-3 bg-indigo-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-indigo-700 transition shadow-lg shadow-indigo-100">Video</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'nwunye' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             {legendsData.nwunye_anyi.map((lady, i) => (
               <div key={i} className="bg-indigo-900 text-white p-10 rounded-[3rem] relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:rotate-12 transition-transform">
                   <ShieldCheck className="w-32 h-32" />
                 </div>
                 <h4 className="text-[10px] font-black uppercase tracking-widest mb-4 opacity-60">Sovereign Guardian</h4>
                 <h3 className="text-3xl font-black mb-4">{lady.name}</h3>
                 <p className="text-xs font-bold mb-8 text-indigo-300 uppercase tracking-widest">{lady.origin}</p>
                 <p className="text-lg font-medium leading-relaxed mb-8 opacity-90">{lady.contribution}</p>
                 <div className="flex gap-4">
                   <button className="px-6 py-3 bg-white text-indigo-900 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-50 transition">View Bio</button>
                   <button className="px-6 py-3 bg-indigo-800 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-700 transition">Works</button>
                 </div>
               </div>
             ))}
          </div>
        )}
      </main>
    </div>
  );
}
