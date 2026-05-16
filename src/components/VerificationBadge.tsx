import React from 'react';
import { Shield } from 'lucide-react';

export default function VerificationBadge() {
  return (
    <div className="flex items-center gap-1 bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-100 shadow-sm animate-pulse">
      <Shield className="w-3 h-3 fill-emerald-500" />
      <span className="text-[10px] font-black uppercase tracking-tighter">Verified Scholar</span>
    </div>
  );
}
