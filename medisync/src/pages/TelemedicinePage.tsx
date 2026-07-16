import React, { useState, useEffect } from 'react';
import { Mic, Camera, MessageSquare, Download, PhoneOff, Send, Activity, Share2 } from 'lucide-react';

const timeline = [
  { time: '09:30', label: 'Session started' },
  { time: '09:33', label: 'Medical history reviewed' },
  { time: '09:38', label: 'BP readings discussed' },
  { time: '09:42', label: 'Treatment plan updated' },
  { time: '09:44', label: 'Lab test requested' },
];

export const TelemedicinePage: React.FC = () => {
  const [seconds, setSeconds] = useState(14 * 60 + 32);
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);

  useEffect(() => {
    const t = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="flex h-[calc(100vh-0px)] overflow-hidden bg-slate-900">
      {/* Video Area */}
      <div className="flex-1 flex flex-col">
        {/* Session Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-800/50 border-b border-slate-700/50">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-white font-semibold text-sm">Session Active</span>
            </div>
            <span className="text-slate-400 text-sm">·</span>
            <span className="text-white font-mono text-sm">{fmt(seconds)}</span>
            <span className="text-slate-400 text-sm">·</span>
            <span className="text-slate-400 text-xs">Session ID: TM-2025-0841</span>
          </div>
          <span className="bg-blue-600 text-white text-xs font-bold px-2.5 py-1 rounded-lg">HD</span>
        </div>

        {/* Main Video */}
        <div className="flex-1 relative bg-slate-800 flex items-center justify-center">
          <div className="text-center">
            <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-2xl font-bold">FA</span>
            </div>
            <p className="text-white text-xl font-bold">Fatima Al-Hassan</p>
            <p className="text-slate-400 text-sm mt-1">Patient · Camera Active</p>
          </div>

          {/* Self view PiP */}
          <div className="absolute bottom-6 right-6 w-32 h-22 bg-blue-700 rounded-2xl flex items-center justify-center border-2 border-slate-600 overflow-hidden">
            <div className="text-center py-4">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-1">
                <span className="text-white text-sm font-bold">DN</span>
              </div>
              <p className="text-white text-xs font-semibold">Dr. Nwosu</p>
              <p className="text-blue-300 text-[10px]">You</p>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-slate-800/80 py-5 px-6 flex items-center justify-center gap-4 border-t border-slate-700/50">
          <button onClick={() => setMicOn(!micOn)} className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${micOn ? 'bg-slate-600 hover:bg-slate-500' : 'bg-red-600'}`}>
            <Mic size={20} className="text-white" />
          </button>
          <button onClick={() => setCamOn(!camOn)} className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${camOn ? 'bg-slate-600 hover:bg-slate-500' : 'bg-red-600'}`}>
            <Camera size={20} className="text-white" />
          </button>
          <button className="w-12 h-12 bg-slate-600 hover:bg-slate-500 rounded-full flex items-center justify-center transition-all">
            <MessageSquare size={20} className="text-white" />
          </button>
          <button className="w-12 h-12 bg-slate-600 hover:bg-slate-500 rounded-full flex items-center justify-center transition-all">
            <Download size={20} className="text-white" />
          </button>
          <button className="w-14 h-14 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center transition-all shadow-lg shadow-red-900/40">
            <PhoneOff size={22} className="text-white" />
          </button>
          <button className="w-12 h-12 bg-slate-600 hover:bg-slate-500 rounded-full flex items-center justify-center transition-all">
            <Share2 size={20} className="text-white" />
          </button>
        </div>
      </div>

      {/* Right Panel */}
      <div className="w-72 flex-shrink-0 bg-white flex flex-col overflow-y-auto">
        {/* Patient Details */}
        <div className="p-5 border-b border-slate-100">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Patient Details</p>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-100 text-blue-700 rounded-xl flex items-center justify-center font-bold text-sm">FA</div>
            <div>
              <p className="font-bold text-slate-900 text-sm">Fatima Al-Hassan</p>
              <p className="text-xs text-slate-500">MED-2024-10847 · F, 37 yrs</p>
            </div>
          </div>
          <div className="space-y-2">
            {[['Blood Type', 'A+'], ['Allergies', 'Penicillin, Sulfa'], ['Last Visit', 'June 18, 2025'], ['GP', 'Dr. E. Nwosu']].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between">
                <span className="text-xs text-slate-400">{k}</span>
                <span className="text-xs font-semibold text-slate-900">{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Session Notes */}
        <div className="p-5 border-b border-slate-100">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Session Notes</p>
          <textarea className="w-full text-xs text-slate-700 bg-slate-50 rounded-xl p-3 resize-none border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 leading-relaxed" rows={5}
            defaultValue="Patient reports improvement in BP readings since starting Amlodipine. Occasional mild ankle swelling. No chest pain episodes since last visit." />
        </div>

        {/* Quick Actions */}
        <div className="p-5 border-b border-slate-100">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Quick Actions</p>
          <div className="space-y-2">
            {[
              { label: 'Send Prescription', Icon: Send, color: 'text-teal-600 bg-teal-50' },
              { label: 'Request Lab Test', Icon: Activity, color: 'text-blue-600 bg-blue-50' },
              { label: 'Share File', Icon: Download, color: 'text-purple-600 bg-purple-50' },
            ].map(({ label, Icon, color }) => (
              <button key={label} className="w-full flex items-center gap-3 p-3 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors text-sm font-medium text-slate-700">
                <div className={`w-7 h-7 ${color} rounded-lg flex items-center justify-center`}><Icon size={13} /></div>
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Session Timeline */}
        <div className="p-5">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Session Timeline</p>
          <div className="space-y-3">
            {timeline.map(({ time, label }, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="text-xs font-mono text-slate-400 w-10 flex-shrink-0 mt-0.5">{time}</span>
                <p className="text-xs text-slate-700">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
