'use client';

import { useState, useEffect } from 'react';
import { Settings, Shield, BadgeCheck, ToggleLeft, ToggleRight, Save } from 'lucide-react';

export default function SettingsPage() {
  const [watermarkDisabled, setWatermarkDisabled] = useState(false);
  const [isPro, setIsPro] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setWatermarkDisabled(localStorage.getItem('watermarkEnabled') === 'false');
    setIsPro(localStorage.getItem('ikenga_pro') === 'true');
  }, []);

  const handleSave = () => {
    localStorage.setItem('watermarkEnabled', watermarkDisabled ? 'false' : 'true');
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    // Log action
    fetch('/api/user/actions', {
      method: 'POST',
      body: JSON.stringify({ action: 'update_settings', metadata: { watermarkDisabled } }),
      headers: { 'Content-Type': 'application/json' },
    });
  };

  const togglePro = () => {
    const newStatus = !isPro;
    setIsPro(newStatus);
    localStorage.setItem('ikenga_pro', newStatus ? 'true' : 'false');
  };

  return (
    <div className="p-8 max-w-2xl mx-auto space-y-12">
      <div>
        <h1 className="text-4xl font-bold flex items-center gap-3 mb-2">
          <Settings className="w-10 h-10 text-gray-700" />
          Settings
        </h1>
        <p className="text-gray-500">Manage your world-class preferences.</p>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
        <div className="p-8 space-y-8">
          <div className="flex items-center justify-between gap-6">
            <div className="space-y-1">
              <h3 className="font-bold flex items-center gap-2">
                Remove Watermark
                {isPro && <BadgeCheck className="w-4 h-4 text-blue-600" />}
              </h3>
              <p className="text-sm text-gray-500">Remove 'IKENGA' overlay from exported media.</p>
            </div>
            {isPro ? (
              <button 
                onClick={() => setWatermarkDisabled(!watermarkDisabled)}
                className="text-blue-600 transition"
              >
                {watermarkDisabled ? <ToggleRight className="w-12 h-12" /> : <ToggleLeft className="w-12 h-12 text-gray-300" />}
              </button>
            ) : (
              <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-full text-xs font-bold text-gray-400">
                <Shield className="w-3 h-3" />
                PRO ONLY
              </div>
            )}
          </div>

          <hr className="border-gray-50" />

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h3 className="font-bold">Pro Status (Demo Mode)</h3>
              <p className="text-sm text-gray-500">{isPro ? 'Your account is active and premium.' : 'Upgrade to unlock world-class features.'}</p>
            </div>
            <button onClick={togglePro} className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition ${isPro ? 'bg-purple-100 text-purple-700' : 'bg-blue-600 text-white'}`}>
              {isPro ? 'Disable Pro' : 'Enable Pro'}
            </button>
          </div>
        </div>

        <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-end">
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-8 py-3 bg-black text-white rounded-xl font-bold hover:bg-gray-800 transition shadow-lg"
          >
            {saved ? <BadgeCheck className="w-5 h-5 text-green-400" /> : <Save className="w-5 h-5" />}
            {saved ? 'Saved!' : 'Save Settings'}
          </button>
        </div>
      </div>
    </div>
  );
}
