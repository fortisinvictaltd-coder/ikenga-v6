'use client';

import { useState, useEffect } from 'react';
import { User, Activity, Trophy, Shield, Clock, ExternalLink, Lock } from 'lucide-react';

const ALL_BADGES = [
  { id: 'first_creation', name: 'First Creation' },
  { id: 'getting_started', name: 'Getting Started' },
  { id: 'content_machine', name: 'Content Machine' },
  { id: 'consistency_king', name: 'Consistency King' },
  { id: 'promoter', name: 'Promoter' },
  { id: 'ambassador', name: 'Ambassador' },
];

export default function Dashboard() {
  const [actions, setActions] = useState<any[]>([]);
  const [earnedAchievements, setEarnedAchievements] = useState<string[]>([]);
  const [stats, setStats] = useState({ actions: 0, points: 0 });
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [actRes, achRes] = await Promise.all([
        fetch('/api/user/actions'),
        fetch('/api/user/achievements/check', { method: 'POST' })
      ]);
      const actData = await actRes.json();
      const achData = await achRes.json();
      
      setActions(actData);
      setEarnedAchievements(achData.earned.map((a: any) => a.achievementId));
      
      // Trust points logic
      let points = 10; // verified email (mock)
      if (achData.totalActions > 10) points += 10;
      points += 30; // no abuse (mock)
      setStats({ actions: achData.totalActions, points });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const getBadge = (pts: number) => {
    if (pts >= 50) return { label: 'Gold', color: 'text-yellow-600 bg-yellow-50 border-yellow-200' };
    if (pts >= 30) return { label: 'Silver', color: 'text-slate-500 bg-slate-50 border-slate-200' };
    return { label: 'Bronze', color: 'text-orange-600 bg-orange-50 border-orange-200' };
  };

  const badge = getBadge(stats.points);

  if (loading) return <div className="p-8 text-center font-bold text-gray-400 animate-pulse">Loading your world-class dashboard...</div>;

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
            <User className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tight">Hello, Chief!</h1>
            <p className="text-gray-400 text-sm font-medium">Joined May 2026 • Mock User</p>
          </div>
        </div>
        <div className={`px-6 py-3 rounded-2xl border-2 flex items-center gap-3 shadow-sm ${badge.color}`}>
          <Shield className="w-5 h-5" />
          <span className="font-black uppercase tracking-widest text-xs">Trust Badge: {badge.label}</span>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xl shadow-gray-100">
            <h3 className="font-black text-gray-300 text-[10px] uppercase tracking-widest mb-6 flex items-center gap-2">
              <Trophy className="w-4 h-4" />
              Achievements
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
              {ALL_BADGES.map((badge) => {
                const isEarned = earnedAchievements.includes(badge.id);
                return (
                  <div key={badge.id} className={`flex items-center gap-3 p-3 rounded-2xl border transition ${isEarned ? 'bg-green-50 border-green-100' : 'bg-gray-50 border-gray-100 opacity-40'}`}>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-sm ${isEarned ? 'bg-white text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                      {isEarned ? <Trophy className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
                    </div>
                    <span className={`text-xs font-bold ${isEarned ? 'text-green-800' : 'text-gray-400'}`}>{badge.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-8">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-50 bg-gray-50/50 flex items-center justify-between">
              <h3 className="font-black flex items-center gap-2 text-sm tracking-tight">
                <Activity className="w-4 h-4 text-blue-600" />
                Activity Timeline
              </h3>
              <span className="px-3 py-1 bg-white border border-gray-100 rounded-full text-[10px] font-black text-gray-400 uppercase tracking-widest shadow-sm">
                {stats.actions} actions logged
              </span>
            </div>
            <div className="divide-y divide-gray-50 max-h-[600px] overflow-y-auto">
              {actions.length > 0 ? actions.map((action) => (
                <div key={action.id} className="p-6 flex items-center justify-between hover:bg-gray-50/50 transition">
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 bg-white border border-gray-100 rounded-2xl flex items-center justify-center shadow-sm">
                      <Clock className="w-5 h-5 text-gray-300" />
                    </div>
                    <div>
                      <p className="text-sm font-black capitalize tracking-tight text-gray-800">{action.action.replace(/_/g, ' ')}</p>
                      <p className="text-[10px] font-bold text-gray-400 mt-0.5">{new Date(action.createdAt).toLocaleString()}</p>
                    </div>
                  </div>
                  <button className="w-10 h-10 flex items-center justify-center text-gray-200 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition">
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              )) : (
                <div className="p-20 text-center text-gray-400 space-y-3">
                  <Activity className="w-12 h-12 mx-auto opacity-10" />
                  <p className="font-bold text-sm">Your timeline is quiet. Time to make some noise!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
