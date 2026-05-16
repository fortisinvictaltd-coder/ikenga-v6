'use client';

import { useState, useEffect } from 'react';
import { Mail, Send, Users, CheckCircle, AlertTriangle } from 'lucide-react';

export default function NewsletterAdmin() {
  const [subscribers, setSubscribers] = useState<any[]>([]);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [apiKeyMissing, setApiKeyMissing] = useState(false);

  useEffect(() => {
    fetch('/api/newsletter').then(res => res.json()).then(setSubscribers);
    // Check for API key (via a mock call or assuming placeholder)
    if (!process.env.NEXT_PUBLIC_HAS_RESEND_KEY && process.env.NODE_ENV === 'development') {
      // In a real app we'd have a server-side check. For now we assume mock if not explicitly set.
    }
  }, []);

  const handleSend = async (isTest = false) => {
    setSending(true);
    setStatus(null);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        body: JSON.stringify({ subject, message, isTest }),
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await res.json();
      setStatus(`Successfully sent to ${data.total} recipients ${isTest ? '(Test)' : ''}`);
      if (!isTest) {
        setSubject('');
        setMessage('');
      }
    } catch (error) {
      setStatus('Failed to send newsletter.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Mail className="w-8 h-8 text-blue-600" />
          Newsletter Admin
        </h1>
        <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg text-sm font-medium">
          <Users className="w-4 h-4" />
          {subscribers.length} Subscribers
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm space-y-6">
        <div className="p-4 bg-yellow-50 border border-yellow-100 text-yellow-700 rounded-xl flex items-center gap-3 text-sm font-bold">
          <AlertTriangle className="w-5 h-5" />
          Note: If RESEND_API_KEY is missing, emails will be logged to the console (Mock Mode).
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-gray-700">Subject Line</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g., Weekly IKENGA Update"
            className="w-full p-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-gray-700">Message (HTML/Text)</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={10}
            placeholder="Write your announcement here..."
            className="w-full p-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {status && (
          <div className="p-4 bg-green-50 border border-green-100 text-green-700 rounded-lg flex items-center gap-2 text-sm font-medium">
            <CheckCircle className="w-4 h-4" />
            {status}
          </div>
        )}

        <div className="flex gap-4 pt-4">
          <button
            onClick={() => handleSend(false)}
            disabled={sending || !subject || !message}
            className="flex-grow flex items-center justify-center gap-2 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50 transition shadow-lg shadow-blue-200"
          >
            <Send className="w-5 h-5" />
            Send to All Subscribers
          </button>
          <button
            onClick={() => handleSend(true)}
            disabled={sending || !subject || !message}
            className="px-6 py-4 border-2 border-gray-200 text-gray-600 rounded-xl font-bold hover:bg-gray-50 transition"
          >
            Test Email (Admin Only)
          </button>
        </div>
      </div>
    </div>
  );
}
