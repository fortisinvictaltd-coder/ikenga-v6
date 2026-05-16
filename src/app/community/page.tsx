'use client';

import { useState } from 'react';
import { MessageSquare, ThumbsUp, MessageCircle, Share2, Search, Plus, Filter, ArrowLeft, Shield, Users } from 'lucide-react';
import Link from 'next/link';

export default function CommunityForum() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      user: 'Chinedu O.',
      role: 'Contributor',
      time: '3h ago',
      title: 'Oral History: The Founding of Nnewi',
      content: 'I have recorded a 30-minute interview with my grandfather about the migration patterns of our ancestors. Should I upload the full audio or a transcript?',
      type: 'HISTORY',
      likes: 24,
      replies: 8,
      verified: true
    },
    {
      id: 2,
      user: 'Amaka A.',
      role: 'Scholar',
      time: '5h ago',
      title: 'Correction needed for Ahiajoku 1982 entry',
      content: 'The citation for Prof. Echeruo should include the subtitle "Ahamefula". I have the original program here.',
      type: 'QUERY',
      likes: 12,
      replies: 3,
      verified: false
    },
    {
      id: 3,
      user: 'Ikenna N.',
      role: 'Member',
      time: '1d ago',
      title: 'Looking for Ofo symbolic meanings in Anioma',
      content: 'Does anyone have primary sources on how Ofo symbolism differs in Anioma vs the heartland?',
      type: 'QUERY',
      likes: 45,
      replies: 15,
      verified: false
    }
  ]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-80 bg-white border-r p-8 flex flex-col gap-8">
        <div>
          <Link href="/knowledge-hub" className="inline-flex items-center gap-2 text-slate-500 font-bold mb-6 hover:text-amber-900 transition text-sm">
            <ArrowLeft className="w-4 h-4" />
            Back to Hub
          </Link>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Village Square</h1>
          <p className="text-slate-500 text-sm font-medium">The digital forum for Igbo cultural intelligence.</p>
        </div>

        <button className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black flex items-center justify-center gap-2 shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition">
          <Plus className="w-5 h-5" />
          New Discussion
        </button>

        <nav className="space-y-1">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-4">Categories</p>
          {[
            { label: 'All Discussions', icon: <MessageSquare className="w-4 h-4" />, count: 154, active: true },
            { label: 'Oral Histories', icon: <MessageCircle className="w-4 h-4" />, count: 42 },
            { label: 'Academic Queries', icon: <Search className="w-4 h-4" />, count: 28 },
            { label: 'Genealogy', icon: <Users className="w-4 h-4" />, count: 89 },
          ].map((item, i) => (
            <button key={i} className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-bold transition ${
              item.active ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-50'
            }`}>
              <div className="flex items-center gap-3">
                {item.icon}
                <span className="text-sm">{item.label}</span>
              </div>
              <span className="text-xs bg-white border px-2 py-0.5 rounded-lg text-slate-400">{item.count}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto p-6 bg-slate-900 rounded-[2rem] text-white">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-emerald-400" />
            <p className="text-xs font-black uppercase tracking-widest">Moderated by Scholars</p>
          </div>
          <p className="text-[10px] text-slate-400 leading-relaxed font-medium">
            All historical claims are reviewed by the IKENGA Academic Board before being archived in the Knowledge Hub.
          </p>
        </div>
      </aside>

      {/* Main Feed */}
      <main className="flex-grow p-6 md:p-12 overflow-y-auto">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div className="relative flex-grow max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search discussions..." 
              className="w-full bg-white border border-slate-200 rounded-2xl pl-12 pr-6 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition shadow-sm"
            />
          </div>
          <button className="flex items-center gap-2 bg-white border border-slate-200 px-6 py-4 rounded-2xl font-black text-slate-600 hover:bg-slate-50 transition text-sm">
            <Filter className="w-4 h-4" />
            Filter
          </button>
        </header>

        <div className="space-y-6">
          {posts.map(post => (
            <div key={post.id} className="bg-white border border-slate-100 p-8 rounded-[2.5rem] shadow-sm hover:shadow-xl transition group">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center font-black text-slate-600">
                    {post.user[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                      {post.user}
                      {post.verified && <Shield className="w-3 h-3 text-emerald-500 fill-emerald-500" title="Verified Contributor" />}
                    </h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{post.role} • {post.time}</p>
                  </div>
                </div>
                <span className="text-[10px] font-black bg-slate-50 text-slate-500 px-3 py-1 rounded-full border border-slate-100">
                  {post.type}
                </span>
              </div>

              <h3 className="text-xl font-black text-slate-900 mb-4 group-hover:text-indigo-600 transition leading-tight">
                {post.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-8">
                {post.content}
              </p>

              <div className="flex items-center gap-6 pt-6 border-t border-slate-50">
                <button className="flex items-center gap-2 text-slate-400 hover:text-indigo-600 transition text-xs font-black uppercase tracking-tighter">
                  <ThumbsUp className="w-4 h-4" />
                  {post.likes} Votes
                </button>
                <button className="flex items-center gap-2 text-slate-400 hover:text-indigo-600 transition text-xs font-black uppercase tracking-tighter">
                  <MessageCircle className="w-4 h-4" />
                  {post.replies} Replies
                </button>
                <button className="ml-auto text-slate-400 hover:text-slate-600 transition">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
