import React from 'react';
import { Award, BookOpen, FileText } from 'lucide-react';

interface LectureCardProps {
  lecture: {
    year: number;
    lecturer: string;
    title: string;
    citation: string;
    keyPoints: string[];
    series: 'ahiajoku' | 'odenigbo';
  };
}

export default function LectureCard({ lecture }: LectureCardProps) {
  return (
    <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-xl transition-all">
      <div className="flex items-center justify-between mb-6">
        <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
          lecture.series === 'ahiajoku' 
            ? 'bg-amber-100 text-amber-800 border border-amber-200' 
            : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
        }`}>
          {lecture.series} {lecture.year}
        </div>
        <Award className={`w-5 h-5 ${lecture.series === 'ahiajoku' ? 'text-amber-500' : 'text-emerald-500'}`} />
      </div>

      <h3 className="text-2xl font-black text-slate-900 mb-2 leading-tight">{lecture.title}</h3>
      <p className="text-indigo-600 font-bold mb-6">by {lecture.lecturer}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
        <div>
          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
            <BookOpen className="w-3 h-3" />
            Key Points
          </h4>
          <ul className="space-y-2">
            {lecture.keyPoints.map((point, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed">
                <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                  lecture.series === 'ahiajoku' ? 'bg-amber-400' : 'bg-emerald-400'
                }`}></span>
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Academic Reference</h4>
          <p className="text-[10px] text-slate-500 font-mono bg-white p-3 rounded-lg border border-slate-200 leading-relaxed">
            {lecture.citation}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="flex items-center gap-2 text-indigo-600 font-black text-[10px] uppercase tracking-tighter hover:opacity-70 transition">
          <FileText className="w-4 h-4" />
          Export RIS
        </button>
        <button className="flex items-center gap-2 text-slate-400 font-black text-[10px] uppercase tracking-tighter hover:text-slate-600 transition">
          Full Text PDF
        </button>
      </div>
    </div>
  );
}
