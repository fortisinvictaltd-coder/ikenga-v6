'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTranslation } from 'react-i18next';
import { 
  Globe, 
  Layout, 
  User, 
  Crown, 
  Settings as SettingsIcon, 
  Layers, 
  Calendar, 
  Image as ImageIcon, 
  Book, 
  Shield, 
  Sparkles,
  MessageSquare,
  Users
} from 'lucide-react';
import '@/i18n';

export default function Navbar() {
  const { t, i18n } = useTranslation('common');

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'en' ? 'ig' : 'en';
    i18n.changeLanguage(nextLang);
    localStorage.setItem('i18nextLng', nextLang);
    document.cookie = `i18next=${nextLang}; path=/; max-age=31536000`;
  };

  return (
    <nav className="h-20 bg-amber-900 text-white border-b border-amber-800 sticky top-0 z-[60] px-8 flex items-center justify-between shadow-xl">
      <div className="flex items-center gap-10">
        <Link href="/" className="flex items-center gap-3 hover:scale-105 transition">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-amber-900 font-black text-xl shadow-inner">I</div>
          <span className="text-xl font-black tracking-tighter uppercase">IKENGA</span>
        </Link>
        
        <div className="hidden xl:flex items-center gap-6">
          <Link href="/dashboard" className="text-xs font-black uppercase tracking-widest text-amber-200/60 hover:text-white transition flex items-center gap-2">
            <Layout className="w-4 h-4" />
            Creative OS
          </Link>
          <div className="h-4 w-px bg-amber-800"></div>
          <Link href="/knowledge-hub" className="text-xs font-black uppercase tracking-widest text-amber-200/60 hover:text-white transition flex items-center gap-2">
            <Book className="w-4 h-4" />
            Knowledge Hub
          </Link>
          <Link href="/diagnostic-ai" className="text-xs font-black uppercase tracking-widest text-amber-200/60 hover:text-white transition flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            AI
          </Link>
          <Link href="/community" className="text-xs font-black uppercase tracking-widest text-amber-200/60 hover:text-white transition flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            Community
          </Link>
          <Link href="/family-tree" className="text-xs font-black uppercase tracking-widest text-amber-200/60 hover:text-white transition flex items-center gap-2">
            <Users className="w-4 h-4" />
            Genealogy
          </Link>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button
          onClick={toggleLanguage}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition text-[10px] font-black uppercase tracking-widest"
        >
          <Globe className="w-4 h-4 text-amber-400" />
          {i18n.language === 'en' ? 'English' : 'Asụsụ Igbo'}
        </button>
        
        <Link href="/admin" className="p-2 hover:bg-white/5 rounded-xl transition text-amber-400">
          <Shield className="w-5 h-5" />
        </Link>
        
        <Link href="/settings" className="p-2 hover:bg-white/5 rounded-xl transition text-amber-200/60">
          <SettingsIcon className="w-5 h-5" />
        </Link>
      </div>
    </nav>
  );
}
