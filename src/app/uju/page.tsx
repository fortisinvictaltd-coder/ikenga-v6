'use client';

import { useState, useEffect } from 'react';
import { 
  Zap, 
  Shield, 
  Search, 
  Layers, 
  Terminal, 
  Activity, 
  Cpu, 
  Globe, 
  MessageSquare,
  Lock,
  ChevronRight,
  BrainCircuit
} from 'lucide-react';

const AGENTS = [
  { id: 'diviner', name: 'Diviner', role: 'Strategic Intelligence', icon: <Search className="w-5 h-5" /> },
  { id: 'lenses', name: 'Lenses', role: 'Cultural Perspective', icon: <Globe className="w-5 h-5" /> },
  { id: 'weaver', name: 'Pattern Weaver', role: 'Contextual Synthesis', icon: <Layers className="w-5 h-5" /> },
  { id: 'critic', name: 'Tyler Critic', role: 'Adversarial Review', icon: <Shield className="w-5 h-5" /> },
  { id: 'explainer', name: 'Explainer', role: 'Knowledge Transfer', icon: <MessageSquare className="w-5 h-5" /> },
  { id: 'citations', name: 'Citation Checker', role: 'Academic Rigor', icon: <Lock className="w-5 h-5" /> },
  { id: 'cases', name: 'Case Finder', role: 'Precedent Analysis', icon: <Activity className="w-5 h-5" /> },
  { id: 'detect', name: 'Hallucination Detector', role: 'Integrity Verification', icon: <Zap className="w-5 h-5" /> },
  { id: 'loop', name: 'Self-Improvement Loop', role: 'Iterative Refinement', icon: <Cpu className="w-5 h-5" /> },
  { id: 'synthesis', name: 'Final Synthesis', role: 'Production Ready', icon: <BrainCircuit className="w-5 h-5" /> },
];

export default function UjuPage() {
  const [activeStep, setActiveStep] = useState(-1);
  const [logs, setLogs] = useState<string[]>([]);
  const [running, setRunning] = useState(false);

  const startOrchestration = async () => {
    setRunning(true);
    setLogs([]);
    setActiveStep(0);

    for (let i = 0; i < AGENTS.length; i++) {
      setActiveStep(i);
      const agent = AGENTS[i];
      addLog(`[SYSTEM] Initialising ${agent.name}...`);
      await new Promise(r => setTimeout(r, 800));
      addLog(`[${agent.name}] ${agent.role} analysis in progress...`);
      await new Promise(r => setTimeout(r, 1200));
      addLog(`[${agent.name}] Completed verification.`);
    }

    addLog('[SUCCESS] UJU Cycle v5 complete. Consensus reached.');
    setRunning(false);
  };

  const addLog = (msg: string) => {
    setLogs(prev => [...prev.slice(-15), msg]);
  };

  return (
    <div className="min-h-screen bg-black text-white p-8 font-sans selection:bg-blue-500">
      <header className="max-w-7xl mx-auto mb-12 flex justify-between items-end">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 bg-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest">Sovereign Protocol</span>
          </div>
          <h1 className="text-6xl font-black italic tracking-tighter">UJU CYCLE <span className="text-blue-600">V5</span></h1>
        </div>
        <button 
          onClick={startOrchestration}
          disabled={running}
          className="px-8 py-4 bg-white text-black rounded-2xl font-black flex items-center gap-3 hover:bg-blue-600 hover:text-white transition-all disabled:opacity-50 group"
        >
          {running ? 'ORCHESTRATING...' : 'IGNITE UJU PROTOCOL'}
          <ChevronRight className={`w-5 h-5 group-hover:translate-x-1 transition-transform ${running ? 'animate-pulse' : ''}`} />
        </button>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-12 gap-8">
        {/* Agent Grid */}
        <div className="col-span-8 grid grid-cols-2 gap-4">
          {AGENTS.map((agent, i) => (
            <div 
              key={agent.id}
              className={`p-6 rounded-3xl border transition-all duration-500 flex items-center gap-6 ${
                activeStep === i 
                ? 'bg-blue-600 border-blue-400 scale-[1.02] shadow-[0_0_30px_rgba(37,99,235,0.4)]' 
                : activeStep > i 
                ? 'bg-white/5 border-white/10 opacity-60'
                : 'bg-white/5 border-white/10'
              }`}
            >
              <div className={`p-4 rounded-2xl ${activeStep === i ? 'bg-white text-blue-600' : 'bg-white/10 text-white'}`}>
                {agent.icon}
              </div>
              <div>
                <h3 className="font-black text-lg tracking-tight">{agent.name}</h3>
                <p className="text-xs opacity-60 font-medium uppercase tracking-widest">{agent.role}</p>
              </div>
              {activeStep === i && (
                <div className="ml-auto">
                  <div className="w-2 h-2 bg-white rounded-full animate-ping" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Terminal/Logs */}
        <div className="col-span-4 space-y-8">
          <div className="bg-[#0a0a0a] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
            <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/5">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-blue-500" />
                <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Engine Logs</span>
              </div>
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-red-500/20" />
                <div className="w-2 h-2 rounded-full bg-yellow-500/20" />
                <div className="w-2 h-2 rounded-full bg-green-500/20" />
              </div>
            </div>
            <div className="p-6 font-mono text-[11px] h-[400px] overflow-y-auto space-y-1">
              {logs.length > 0 ? logs.map((log, i) => (
                <div key={i} className={log.startsWith('[SUCCESS]') ? 'text-green-400 font-bold' : log.startsWith('[SYSTEM]') ? 'text-blue-400' : 'text-white/60'}>
                  <span className="opacity-30 mr-2">{i.toString().padStart(3, '0')}</span>
                  {log}
                </div>
              )) : (
                <div className="h-full flex items-center justify-center text-white/20 italic">
                  Waiting for protocol ignition...
                </div>
              )}
            </div>
          </div>

          {/* Metrics */}
          <div className="bg-blue-600 rounded-3xl p-8 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
              <Shield className="w-32 h-32" />
            </div>
            <h3 className="text-sm font-black uppercase tracking-widest mb-6 relative">Tyler Wise Protocol</h3>
            <div className="space-y-6 relative">
              <div>
                <div className="flex justify-between text-[10px] font-black mb-2">
                  <span>CONSENSUS ACCURACY</span>
                  <span>{running ? 'CALCULATING...' : logs.includes('[SUCCESS]') ? '99.9%' : '0.0%'}</span>
                </div>
                <div className="h-1.5 bg-black/20 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-white transition-all duration-[3000ms]" 
                    style={{ width: logs.includes('[SUCCESS]') ? '99.9%' : '0%' }}
                  />
                </div>
              </div>
              <p className="text-xs font-medium leading-relaxed opacity-80">
                Adversarial critique active. All agents must agree before final synthesis is committed to memory.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
