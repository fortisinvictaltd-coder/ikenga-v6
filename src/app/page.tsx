import Link from 'next/link';
import Image from 'next/image';
import legendsData from '@/data/legends.json';
import { 
  Book, 
  Users, 
  Award, 
  Globe, 
  Shield, 
  ArrowRight, 
  Download, 
  MessageSquare, 
  Plus, 
  Layout,
  Zap,
  Sparkles
} from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-amber-50 selection:bg-amber-200 selection:text-amber-900">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-amber-950 via-amber-900 to-amber-800 text-white py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-200 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-200 text-xs font-bold uppercase tracking-widest mb-8">
            <Shield className="w-4 h-4" />
            Verified Unified Platform
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter uppercase">
            IKENGA <span className="text-amber-400">UNIFIED</span>
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto text-amber-100/80 font-medium leading-relaxed mb-12">
            The world-class gateway to Igbo Creative Intelligence and Cultural Heritage. 
            One ecosystem for content creation and historical preservation.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/dashboard" className="bg-amber-400 text-amber-950 px-10 py-5 rounded-[2rem] font-black text-xl hover:bg-amber-300 transition shadow-2xl flex items-center gap-3">
              <Layout className="w-6 h-6" />
              Creative OS
            </Link>
            <Link href="/knowledge-hub" className="bg-white text-amber-950 px-10 py-5 rounded-[2rem] font-black text-xl hover:bg-amber-100 transition shadow-2xl flex items-center gap-3">
              <Book className="w-6 h-6" />
              Knowledge Hub
            </Link>
          </div>
        </div>
      </section>

      {/* Dual Core Sections */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Creative OS Card */}
            <div className="p-12 rounded-[3rem] bg-slate-50 border border-slate-100 flex flex-col justify-between group hover:shadow-2xl transition-all">
              <div>
                <div className="w-16 h-16 bg-blue-600 rounded-[1.5rem] flex items-center justify-center text-white mb-8 group-hover:scale-110 transition">
                  <Zap className="w-8 h-8" />
                </div>
                <h2 className="text-4xl font-black text-slate-900 mb-6 tracking-tight">IKENGA Creative OS</h2>
                <p className="text-slate-500 text-lg leading-relaxed mb-8">
                  World-class content generation, multimedia studio, and regenerative infrastructure management. 
                  Build the future of Igbo digital media.
                </p>
                <ul className="space-y-4 mb-10">
                  {['High-speed multimedia engine', '7-day theme-based batch generation', 'Enterprise-grade asset management'].map((f, i) => (
                    <li key={i} className="flex items-center gap-3 font-bold text-slate-700">
                      <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <Link href="/dashboard" className="text-blue-600 font-black text-lg flex items-center gap-2 group-hover:gap-4 transition-all">
                Launch Dashboard
                <ArrowRight className="w-6 h-6" />
              </Link>
            </div>

            {/* Knowledge Hub Card */}
            <div className="p-12 rounded-[3rem] bg-amber-50/50 border border-amber-100 flex flex-col justify-between group hover:shadow-2xl transition-all">
              <div>
                <div className="w-16 h-16 bg-amber-900 rounded-[1.5rem] flex items-center justify-center text-white mb-8 group-hover:scale-110 transition">
                  <Book className="w-8 h-8" />
                </div>
                <h2 className="text-4xl font-black text-amber-950 mb-6 tracking-tight">IKENGA Knowledge Hub</h2>
                <p className="text-amber-800 text-lg leading-relaxed mb-8">
                  Academic-ready archive of legends, lectures, and living traditions. 
                  Pioneering the preservation of Igbo cultural intelligence.
                </p>
                <ul className="space-y-4 mb-10">
                  {['Ahiajoku & Odenigbo lecture series', 'Linguistic & Hebrew comparative modules', 'Lineage & community forums'].map((f, i) => (
                    <li key={i} className="flex items-center gap-3 font-bold text-amber-900">
                      <div className="w-2 h-2 rounded-full bg-amber-900"></div>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <Link href="/knowledge-hub" className="text-amber-900 font-black text-lg flex items-center gap-2 group-hover:gap-4 transition-all">
                Explore Archives
                <ArrowRight className="w-6 h-6" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Shared Services */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-black mb-6 tracking-tight">Ecosystem Intelligence</h2>
            <p className="text-slate-400 text-lg font-medium">Unified tools that power both content creation and cultural research.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-white/5 rounded-3xl border border-white/10 text-center">
              <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-4">Diagnostic AI</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">Ask anything about Igbo heritage or platform operations.</p>
              <Link href="/diagnostic-ai" className="text-indigo-400 font-black text-xs uppercase tracking-widest">Chat Now</Link>
            </div>

            <div className="p-8 bg-white/5 rounded-3xl border border-white/10 text-center">
              <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-4">Multi-Language</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">Full support for English and Asụsụ Igbo across the platform.</p>
              <button className="text-emerald-400 font-black text-xs uppercase tracking-widest">Switch Lang</button>
            </div>

            <div className="p-8 bg-white/5 rounded-3xl border border-white/10 text-center">
              <div className="w-12 h-12 bg-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Download className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-4">Citation Center</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">Export bibliography and media metadata in standard formats.</p>
              <Link href="/knowledge-hub" className="text-amber-400 font-black text-xs uppercase tracking-widest">View Formats</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-amber-50 border-t border-amber-100">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-16">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-amber-900 rounded-xl flex items-center justify-center text-white font-black">I</div>
                <span className="text-2xl font-black text-amber-950 tracking-tighter uppercase">IKENGA</span>
              </div>
              <p className="text-amber-800/60 font-bold max-w-sm">The Unified Platform for Igbo Creative and Cultural Intelligence.</p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-12">
              <div className="space-y-4">
                <h4 className="text-[10px] font-black text-amber-950 uppercase tracking-[0.2em]">Platform</h4>
                <nav className="flex flex-col gap-2 text-sm font-bold text-amber-800/60">
                  <Link href="/dashboard" className="hover:text-amber-900 transition">Creative OS</Link>
                  <Link href="/knowledge-hub" className="hover:text-amber-900 transition">Knowledge Hub</Link>
                  <Link href="/diagnostic-ai" className="hover:text-amber-900 transition">Diagnostic AI</Link>
                </nav>
              </div>
              <div className="space-y-4">
                <h4 className="text-[10px] font-black text-amber-950 uppercase tracking-[0.2em]">Community</h4>
                <nav className="flex flex-col gap-2 text-sm font-bold text-amber-800/60">
                  <Link href="/community" className="hover:text-amber-900 transition">Forum</Link>
                  <Link href="/family-tree" className="hover:text-amber-900 transition">Genealogy</Link>
                  <Link href="/help" className="hover:text-amber-900 transition">Support</Link>
                </nav>
              </div>
              <div className="space-y-4">
                <h4 className="text-[10px] font-black text-amber-950 uppercase tracking-[0.2em]">Legal</h4>
                <nav className="flex flex-col gap-2 text-sm font-bold text-amber-800/60">
                  <Link href="/pricing" className="hover:text-amber-900 transition">Pricing</Link>
                  <Link href="/admin" className="hover:text-amber-900 transition">Admin</Link>
                </nav>
              </div>
            </div>
          </div>
          
          <div className="pt-12 border-t border-amber-100 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] font-black text-amber-900/30 uppercase tracking-[0.3em]">
            <p>© 2026 FORTIS INVICTA LTD. ALL RIGHTS RESERVED. POWERED BY IKENGA ENGINE.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-amber-900">Twitter</a>
              <a href="#" className="hover:text-amber-900">LinkedIn</a>
              <a href="#" className="hover:text-amber-900">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
