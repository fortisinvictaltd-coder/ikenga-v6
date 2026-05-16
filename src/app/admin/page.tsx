'use client';

import { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Users, 
  BookOpen, 
  MessageSquare, 
  ShieldCheck, 
  AlertCircle, 
  Download, 
  ArrowLeft,
  Search,
  CheckCircle,
  XCircle
} from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/stats')
      .then(res => res.json())
      .then(data => {
        setStats(data);
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col hidden md:flex">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-8 h-8 bg-amber-400 rounded-lg flex items-center justify-center text-slate-900 font-black">I</div>
            <span className="font-black tracking-tight text-xl uppercase">IKENGA</span>
          </div>
          
          <nav className="space-y-2">
            {[
              { label: 'Overview', icon: <BarChart3 className="w-5 h-5" />, active: true },
              { label: 'Content', icon: <BookOpen className="w-5 h-5" /> },
              { label: 'Users', icon: <Users className="w-5 h-5" /> },
              { label: 'Community', icon: <MessageSquare className="w-5 h-5" /> },
              { label: 'Verification', icon: <ShieldCheck className="w-5 h-5" /> },
            ].map((item, i) => (
              <button key={i} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition ${
                item.active ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-white/5'
              }`}>
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>
        </div>
        
        <div className="mt-auto p-8 border-t border-white/5">
          <Link href="/" className="flex items-center gap-2 text-slate-500 font-bold hover:text-white transition">
            <ArrowLeft className="w-5 h-5" />
            Public View
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Platform Administration</h1>
            <p className="text-slate-500 font-medium">Monitoring cultural intelligence and community growth.</p>
          </div>
          
          <div className="flex gap-4">
            <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-6 py-3 rounded-xl font-bold hover:bg-slate-50 transition shadow-sm">
              <Download className="w-5 h-5" />
              Export CSV
            </button>
            <button className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg">
              <Plus className="w-5 h-5" />
              New Entry
            </button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Total Legends', val: stats.legends, icon: <Users className="text-blue-500" /> },
            { label: 'Community Posts', val: stats.communityPosts, icon: <MessageSquare className="text-purple-500" /> },
            { label: 'Active Users', val: stats.activeUsers, icon: <CheckCircle className="text-emerald-500" /> },
            { label: 'AI Diagnostic Queries', val: stats.aiQuestionsAsked, icon: <BarChart3 className="text-amber-500" /> }
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-slate-50 rounded-2xl">{stat.icon}</div>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">+12%</span>
              </div>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mb-1">{stat.label}</p>
              <p className="text-3xl font-black text-slate-900">{stat.val}</p>
            </div>
          ))}
        </div>

        {/* Pending Verifications */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-500" />
              Verification Queue
              <span className="ml-2 text-xs font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                {stats.pendingVerifications} Pending
              </span>
            </h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input type="text" placeholder="Search entries..." className="pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-600 transition" />
            </div>
          </div>
          
          <div className="divide-y divide-slate-100">
            {[
              { user: 'Obinna K.', type: 'Family Tree', content: 'Ancestry of Nzekwe family in Onitsha', time: '2h ago' },
              { user: 'Adaeze M.', type: 'Oral History', content: 'Recording of Nze ritual in Mbaise', time: '5h ago' },
              { user: 'Chidi E.', type: 'Legend Correction', content: 'Updating birth year for Prof. Victor Uchendu', time: '1d ago' }
            ].map((item, i) => (
              <div key={i} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50 transition">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center font-black">
                    {item.user[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{item.type}: {item.content}</h4>
                    <p className="text-xs text-slate-500 font-medium">by {item.user} • {item.time}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition" title="Approve">
                    <CheckCircle className="w-6 h-6" />
                  </button>
                  <button className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition" title="Reject">
                    <XCircle className="w-6 h-6" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="p-6 bg-slate-50 text-center">
            <button className="text-indigo-600 font-black text-sm uppercase tracking-widest hover:opacity-70 transition">
              View Full Queue
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
