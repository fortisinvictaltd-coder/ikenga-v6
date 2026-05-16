import React from 'react';
import { FileText, Shield, Heart } from 'lucide-react';
import VerificationBadge from './VerificationBadge';

interface LegendCardProps {
  legend: {
    id: string;
    name: string;
    birthYear?: number;
    deathYear?: number;
    origin: string;
    category: string;
    contribution: string;
    keyWorks: string | string[];
    citation: string;
  };
}

export default function LegendCard({ legend }: LegendCardProps) {
  const copyBib = () => {
    const bib = `@misc{${legend.id},\n  author = {${legend.name}},\n  title = {${legend.contribution}},\n  year = {${legend.birthYear || 'n.d.'}},\n  note = {${legend.citation}}\n}`;
    navigator.clipboard.writeText(bib);
    alert('BibTeX citation copied!');
  };

  return (
    <div className="bg-white p-8 rounded-[2rem] border border-amber-100 shadow-sm hover:shadow-2xl transition-all group relative overflow-hidden">
      <div className="absolute top-0 right-0 p-6">
        <VerificationBadge />
      </div>
      
      <div className="mb-6">
        <span className="px-3 py-1 bg-amber-50 text-amber-700 text-[10px] font-black rounded-full uppercase tracking-widest border border-amber-100">
          {legend.category}
        </span>
      </div>

      <h3 className="text-2xl font-black text-amber-950 mb-1">{legend.name}</h3>
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs text-amber-600 font-bold uppercase tracking-tight">{legend.origin}</p>
        <p className="text-[10px] text-slate-400 font-bold italic">
          {legend.birthYear || '—'} {legend.deathYear ? `– ${legend.deathYear}` : (legend.birthYear ? '– Present' : '')}
        </p>
      </div>

      <p className="text-slate-600 text-sm leading-relaxed mb-6 line-clamp-4">
        {legend.contribution}
      </p>

      <div className="space-y-4">
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Key Works</p>
          <p className="text-xs text-slate-700 italic font-medium">
            {Array.isArray(legend.keyWorks) ? legend.keyWorks.join(', ') : legend.keyWorks}
          </p>
        </div>

        <div className="flex items-center justify-between pt-2">
          <button 
            onClick={copyBib}
            className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 text-xs font-black transition uppercase tracking-tighter"
          >
            <FileText className="w-4 h-4" />
            BibTeX Citation
          </button>
          
          {legend.category === 'Nwunye Anyị' && (
            <div className="flex items-center gap-1 text-rose-500">
              <Heart className="w-4 h-4 fill-current" />
              <span className="text-[10px] font-bold">Nwunye Anyị</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
