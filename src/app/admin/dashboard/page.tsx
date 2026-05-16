'use client';

import { useState, useEffect } from 'react';
import { Activity, AlertTriangle, CheckCircle, RefreshCcw, Shield, Terminal } from 'lucide-react';

type HealthCheck = {
  service: string;
  status: 'ok' | 'fail';
  error?: string;
};

type DiagnosticResult = {
  alarmLevel: 1 | 2 | 3;
  dynamicSOP: string[];
};

export default function AdminDashboard() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [history, setHistory] = useState<any[]>([]);

  const runDiagnostics = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/health-check', { method: 'POST' });
      const data = await res.json();
      setResult(data);
      fetchAlarms();
    } catch (error) {
      console.error('Failed to run diagnostics:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAlarms = async () => {
    try {
      const res = await fetch('/api/admin/alarms');
      const data = await res.json();
      setHistory(data);
    } catch (error) {
      console.error('Failed to fetch alarms:', error);
    }
  };

  useEffect(() => {
    fetchAlarms();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
              <Shield className="w-8 h-8 text-blue-600" />
              IKENGA ADMIN
            </h1>
            <p className="text-gray-500 font-medium">Diagnostic AI & System Integrity</p>
          </div>
          <button
            onClick={runDiagnostics}
            disabled={loading}
            className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-xl font-bold hover:bg-gray-800 transition disabled:opacity-50"
          >
            <RefreshCcw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
            Run AI Diagnostics
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <div className="flex items-center gap-4 mb-4 text-blue-600">
              <Activity className="w-6 h-6" />
              <h2 className="font-bold">System Health</h2>
            </div>
            <div className="flex items-end justify-between">
              <p className="text-4xl font-black">98.2%</p>
              <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">Optimal</span>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <div className="flex items-center gap-4 mb-4 text-orange-600">
              <AlertTriangle className="w-6 h-6" />
              <h2 className="font-bold">Active Alarms</h2>
            </div>
            <div className="flex items-end justify-between">
              <p className="text-4xl font-black">{history.filter(a => !a.resolved).length}</p>
              <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded">Pending SOP</span>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <div className="flex items-center gap-4 mb-4 text-green-600">
              <CheckCircle className="w-6 h-6" />
              <h2 className="font-bold">Last Diagnostic</h2>
            </div>
            <div className="flex items-end justify-between">
              <p className="text-sm font-bold text-gray-500">
                {history[0] ? new Date(history[0].createdAt).toLocaleString() : 'Never'}
              </p>
            </div>
          </div>
        </div>

        {result && (
          <div className={`mb-12 p-8 rounded-2xl border-2 ${
            result.alarmLevel === 3 ? 'border-red-500 bg-red-50' : 
            result.alarmLevel === 2 ? 'border-orange-500 bg-orange-50' : 
            'border-green-500 bg-green-50'
          }`}>
            <div className="flex items-center gap-4 mb-6">
              <div className={`p-3 rounded-xl ${
                result.alarmLevel === 3 ? 'bg-red-500 text-white' : 
                result.alarmLevel === 2 ? 'bg-orange-500 text-white' : 
                'bg-green-500 text-white'
              }`}>
                <AlertTriangle className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-2xl font-black">Level {result.alarmLevel} Diagnostic Result</h3>
                <p className="font-medium opacity-70">Generated Dynamic SOP</p>
              </div>
            </div>
            <div className="bg-black text-white p-6 rounded-xl font-mono text-sm space-y-2">
              <div className="flex items-center gap-2 text-gray-500 mb-2 border-b border-gray-800 pb-2">
                <Terminal className="w-4 h-4" />
                <span>AI_DIAGNOSTIC_OUTPUT_STREAM</span>
              </div>
              {result.dynamicSOP.map((step, i) => (
                <div key={i} className={step.startsWith('CRITICAL') ? 'text-red-400 font-bold' : ''}>
                  {`> ${step}`}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-xl font-black">Alarm History & Logs</h2>
          </div>
          <div className="divide-y">
            {history.length === 0 ? (
              <div className="p-12 text-center text-gray-500 italic">
                No diagnostic history found. Run a check to begin.
              </div>
            ) : (
              history.map((alarm) => (
                <div key={alarm.id} className="p-6 flex items-start justify-between hover:bg-gray-50 transition">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className={`w-2 h-2 rounded-full ${
                        alarm.level === 3 ? 'bg-red-500' : alarm.level === 2 ? 'bg-orange-500' : 'bg-blue-500'
                      }`} />
                      <h4 className="font-bold text-lg">{alarm.title}</h4>
                      <span className="text-xs font-bold bg-gray-100 px-2 py-0.5 rounded text-gray-500 uppercase tracking-wider">
                        Level {alarm.level}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-4">{alarm.message}</p>
                    <div className="text-xs font-bold text-gray-400 flex items-center gap-4">
                      <span>{new Date(alarm.createdAt).toLocaleString()}</span>
                      <span className={alarm.resolved ? 'text-green-600' : 'text-orange-600'}>
                        {alarm.resolved ? 'RESOLVED' : 'UNRESOLVED'}
                      </span>
                    </div>
                  </div>
                  {!alarm.resolved && alarm.level === 3 && (
                    <button className="text-xs font-black bg-red-100 text-red-600 px-4 py-2 rounded-lg hover:bg-red-200 transition">
                      ACKNOWLEDGE
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
