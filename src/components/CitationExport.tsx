'use client';

import React from 'react';
import { Download, FileCode, FileText, ClipboardCheck } from 'lucide-react';

export default function CitationExport() {
  const formats = [
    { name: 'BibTeX', ext: '.bib', icon: <FileCode className="w-4 h-4" /> },
    { name: 'EndNote (RIS)', ext: '.ris', icon: <FileText className="w-4 h-4" /> },
    { name: 'APA 7th', ext: 'Text', icon: <ClipboardCheck className="w-4 h-4" /> },
    { name: 'MLA 9th', ext: 'Text', icon: <ClipboardCheck className="w-4 h-4" /> },
    { name: 'Chicago', ext: 'Text', icon: <ClipboardCheck className="w-4 h-4" /> }
  ];

  return (
    <div className="bg-slate-900 rounded-[2.5rem] p-12 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="max-w-xl text-center lg:text-left">
          <h2 className="text-4xl font-black mb-4 tracking-tight">Academic Citation Center</h2>
          <p className="text-slate-400 text-lg">
            Export the complete IKENGA bibliography for your research. 
            Supported by global academic standards.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {formats.map((format) => (
            <button 
              key={format.name}
              className="flex items-center gap-3 bg-white/10 hover:bg-white/20 border border-white/10 px-6 py-4 rounded-2xl transition group"
            >
              <div className="text-amber-400 group-hover:scale-110 transition">
                {format.icon}
              </div>
              <div className="text-left">
                <p className="text-xs font-black uppercase tracking-widest leading-none mb-1">{format.name}</p>
                <p className="text-[10px] text-slate-500 font-bold">Download {format.ext}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
