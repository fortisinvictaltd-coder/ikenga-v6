import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="py-20 bg-amber-50 border-t border-amber-100">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-amber-900 rounded-xl flex items-center justify-center text-white font-black">I</div>
              <span className="text-2xl font-black text-amber-950 tracking-tighter uppercase">IKENGA</span>
            </div>
            <p className="text-amber-800/60 font-bold max-w-sm">The World-Class Platform for Igbo Creative and Cultural Intelligence.</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-12">
            <div className="space-y-4">
              <h4 className="text-[10px] font-black text-amber-950 uppercase tracking-[0.2em]">Platform</h4>
              <nav className="flex flex-col gap-2 text-sm font-bold text-amber-800/60">
                <Link href="/dashboard" className="hover:text-amber-900 transition">Studio</Link>
                <Link href="/knowledge-hub" className="hover:text-amber-900 transition">Knowledge</Link>
                <Link href="/admin" className="hover:text-amber-900 transition">Admin</Link>
              </nav>
            </div>
            <div className="space-y-4">
              <h4 className="text-[10px] font-black text-amber-950 uppercase tracking-[0.2em]">Support</h4>
              <nav className="flex flex-col gap-2 text-sm font-bold text-amber-800/60">
                <Link href="/help" className="hover:text-amber-900 transition">Help Center</Link>
                <Link href="/pricing" className="hover:text-amber-900 transition">Pricing</Link>
              </nav>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-amber-100 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] font-black text-amber-900/30 uppercase tracking-[0.3em]">
          <p>© 2026 IKENGA GLOBAL LTD. ALL RIGHTS RESERVED. POWERED BY IKENGA ENGINE.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-amber-900">Twitter</a>
            <a href="#" className="hover:text-amber-900">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
