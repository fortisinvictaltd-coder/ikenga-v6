'use client';

import { useState, useRef, useEffect } from 'react';
import { Bot, Send, User, Sparkles, BookOpen, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function DiagnosticAI() {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<{role: 'user' | 'ai', content: string, sources?: string[]}[]>([]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const askAI = async (q?: string) => {
    const text = q || question;
    if (!text.trim()) return;

    setMessages(prev => [...prev, { role: 'user', content: text }]);
    setQuestion('');
    setLoading(true);

    try {
      const res = await fetch('/api/diagnostic-ai', {
        method: 'POST',
        body: JSON.stringify({ question: text }),
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'ai', content: data.answer, sources: data.sources }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', content: "I'm sorry, I encountered a diagnostic error. Please try again later." }]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b h-16 flex items-center px-6 sticky top-0 z-20">
        <Link href="/knowledge-hub" className="p-2 hover:bg-slate-100 rounded-full transition mr-4">
          <ArrowLeft className="w-5 h-5 text-slate-500" />
        </Link>
        <div className="flex items-center gap-2">
          <Bot className="w-6 h-6 text-indigo-600" />
          <h1 className="font-black text-slate-900 tracking-tight">IKENGA DIAGNOSTIC AI</h1>
        </div>
      </header>

      <main className="flex-grow max-w-4xl w-full mx-auto p-6 flex flex-col gap-6">
        {messages.length === 0 && (
          <div className="mt-20 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-indigo-100">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Ask anything about Igbo Culture.</h2>
            <p className="text-slate-500 mb-12 max-w-md mx-auto">
              The IKENGA Diagnostic AI uses our verified knowledge hub to provide accurate cultural information.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "Who was Dr. Remy Ilona?",
                "What is the Igbo word for knowledge?",
                "Tell me about Ahiajoku Lectures",
                "How many Igbo legends are recorded?"
              ].map(q => (
                <button 
                  key={q}
                  onClick={() => askAI(q)}
                  className="p-4 bg-white border border-slate-200 rounded-2xl text-left font-bold text-slate-700 hover:border-indigo-600 hover:text-indigo-600 transition shadow-sm"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-6 pb-32">
          {messages.map((m, i) => (
            <div key={i} className={`flex gap-4 animate-in fade-in duration-300 ${m.role === 'ai' ? '' : 'flex-row-reverse'}`}>
              <div className={`w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center ${
                m.role === 'ai' ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'
              }`}>
                {m.role === 'ai' ? <Bot className="w-6 h-6" /> : <User className="w-6 h-6" />}
              </div>
              <div className={`max-w-[80%] p-6 rounded-2xl ${
                m.role === 'ai' ? 'bg-white border border-slate-100 shadow-sm' : 'bg-indigo-600 text-white'
              }`}>
                <p className="leading-relaxed whitespace-pre-wrap">{m.content}</p>
                {m.sources && m.sources.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-slate-50">
                    <p className={`text-[10px] font-black uppercase tracking-widest mb-2 ${m.role === 'ai' ? 'text-slate-400' : 'text-indigo-200'}`}>Verified Sources</p>
                    <div className="flex flex-wrap gap-2">
                      {m.sources.map(s => (
                        <span key={s} className={`text-[10px] font-bold px-2 py-1 rounded flex items-center gap-1 ${
                          m.role === 'ai' ? 'bg-slate-100 text-slate-600' : 'bg-indigo-500 text-white'
                        }`}>
                          <BookOpen className="w-3 h-3" />
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex gap-4 animate-pulse">
              <div className="w-10 h-10 bg-slate-200 rounded-xl"></div>
              <div className="w-64 h-24 bg-white rounded-2xl border border-slate-100"></div>
            </div>
          )}
          <div ref={scrollRef} />
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-slate-50 via-slate-50 to-transparent pt-12 pb-8 px-6">
        <div className="max-w-4xl mx-auto relative">
          <input
            type="text"
            placeholder="Type your question..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && askAI()}
            className="w-full bg-white border border-slate-200 rounded-[2rem] pl-8 pr-16 py-5 shadow-2xl focus:outline-none focus:ring-2 focus:ring-indigo-600 transition"
          />
          <button 
            onClick={() => askAI()}
            disabled={loading || !question.trim()}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center hover:bg-indigo-700 transition disabled:opacity-50"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
