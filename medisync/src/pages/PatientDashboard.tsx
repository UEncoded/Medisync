import React from 'react';
import { Calendar, Pill, Activity, DollarSign, Heart, Zap, TrendingUp, Phone, MessageSquare, AlertCircle } from 'lucide-react';

const appointments = [
  { initials: 'EN', name: 'Dr. Emeka Nwosu', specialty: 'Cardiologist', date: 'June 28, 2025 at 10:30 AM', type: 'In-Person', bg: 'bg-blue-100 text-blue-700' },
  { initials: 'AB', name: 'Dr. Aisha Bello', specialty: 'Endocrinologist', date: 'July 5, 2025 at 2:00 PM', type: 'Telemedicine', bg: 'bg-teal-100 text-teal-700' },
  { initials: 'SO', name: 'Dr. Samuel Obi', specialty: 'Lab Follow-up', date: 'July 12, 2025 at 11:15 AM', type: 'In-Person', bg: 'bg-purple-100 text-purple-700' },
];

const prescriptions = [
  { name: 'Lisinopril 10mg', freq: 'Once daily (morning)', status: 'active', days: '8 days left' },
  { name: 'Metformin 500mg', freq: 'Twice daily with meals', status: 'active', days: '22 days left' },
  { name: 'Atorvastatin 20mg', freq: 'Once daily (night)', status: 'active', days: '15 days left' },
];

const healthMetrics = [
  { label: 'Blood Pressure', value: '128/82 mmHg', status: 'Borderline', statusColor: 'badge-amber', Icon: Heart, iconColor: 'text-red-500' },
  { label: 'Blood Glucose', value: '6.4 mmol/L', status: 'Normal', statusColor: 'badge-green', Icon: Activity, iconColor: 'text-blue-500' },
  { label: 'Weight', value: '72 kg', status: 'Stable', statusColor: 'badge-blue', Icon: TrendingUp, iconColor: 'text-green-500' },
  { label: 'Heart Rate', value: '74 bpm', status: 'Normal', statusColor: 'badge-green', Icon: Zap, iconColor: 'text-purple-500' },
];

const messages = [
  { sender: 'Dr. Nwosu', time: '10 min ago', text: 'Your ECG results look good. Continue medication.', unread: true },
  { sender: 'Nurse Joy', time: '2 hr ago', text: 'Reminder: Blood test scheduled for Thursday 7 AM.', unread: true },
  { sender: 'Dr. Bello', time: 'Yesterday', text: 'Lab panel reviewed. Let\'s discuss at our next visit.', unread: false },
];

export const PatientDashboard: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      {/* Hero Banner */}
      <div className="bg-blue-600 rounded-2xl p-6 flex items-center justify-between">
        <div>
          <p className="text-blue-200 text-sm font-medium mb-1">Good morning</p>
          <h1 className="text-2xl font-bold text-white">Fatima Al-Hassan</h1>
          <p className="text-blue-200 text-sm mt-1">Patient ID: MED-2024-10847 · Last visit: June 18, 2025</p>
        </div>
        <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
          <span className="text-white text-xl font-bold">FA</span>
        </div>
      </div>

      {/* Quick Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Next Appointment', value: 'Jun 28', sub: 'Dr. Nwosu, 10:30 AM', Icon: Calendar, iconBg: 'bg-blue-100', iconColor: 'text-blue-600' },
          { label: 'Active Prescriptions', value: '3', sub: 'Next refill in 8 days', Icon: Pill, iconBg: 'bg-teal-100', iconColor: 'text-teal-600' },
          { label: 'Pending Results', value: '2', sub: 'Blood panel, Lipid test', Icon: Activity, iconBg: 'bg-amber-100', iconColor: 'text-amber-600' },
          { label: 'Outstanding Bill', value: '₦42,500', sub: 'Due Aug 1, 2025', Icon: DollarSign, iconBg: 'bg-red-100', iconColor: 'text-red-500' },
        ].map(({ label, value, sub, Icon, iconBg, iconColor }) => (
          <div key={label} className="metric-card">
            <div className="flex items-start justify-between mb-3">
              <p className="text-sm text-slate-500">{label}</p>
              <div className={`w-9 h-9 ${iconBg} rounded-xl flex items-center justify-center`}>
                <Icon size={16} className={iconColor} />
              </div>
            </div>
            <p className="text-2xl font-bold text-slate-900">{value}</p>
            <p className="text-xs text-slate-400 mt-1">{sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Appointments */}
        <div className="section-card">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-slate-900 text-lg">Upcoming Appointments</h2>
            <button className="btn-primary text-xs px-4 py-2">+ Book New</button>
          </div>
          <div className="space-y-4">
            {appointments.map((apt, i) => (
              <div key={i} className="flex items-center gap-4 py-3 border-b border-slate-50 last:border-0">
                <div className={`w-10 h-10 ${apt.bg} rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0`}>{apt.initials}</div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-900 text-sm">{apt.name}</p>
                  <p className="text-xs text-slate-500">{apt.specialty} · {apt.date}</p>
                </div>
                <span className={`badge ${apt.type === 'Telemedicine' ? 'badge-teal' : 'badge-blue'} whitespace-nowrap`}>{apt.type}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Active Prescriptions */}
        <div className="section-card">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-slate-900 text-lg">Active Prescriptions</h2>
            <button className="text-blue-600 text-sm font-medium">View All</button>
          </div>
          <div className="space-y-4">
            {prescriptions.map((rx, i) => (
              <div key={i} className="flex items-center gap-3 py-3 border-b border-slate-50 last:border-0">
                <div className="w-9 h-9 bg-teal-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Pill size={15} className="text-teal-600" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-slate-900 text-sm">{rx.name}</p>
                  <p className="text-xs text-slate-500">{rx.freq}</p>
                </div>
                <div className="text-right">
                  <span className="badge badge-green block mb-1">{rx.status}</span>
                  <span className="text-xs text-slate-400">{rx.days}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Health Metrics */}
      <div className="section-card">
        <h2 className="font-bold text-slate-900 text-lg mb-5">Health Metrics</h2>
        <div className="space-y-3">
          {healthMetrics.map(({ label, value, status, statusColor, Icon, iconColor }) => (
            <div key={label} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
              <Icon size={20} className={iconColor} />
              <div className="flex-1">
                <p className="text-xs text-slate-500 font-medium">{label}</p>
                <p className="text-base font-bold text-slate-900">{value}</p>
              </div>
              <span className={`badge ${statusColor}`}>{status}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className="section-card">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-bold text-slate-900 text-lg flex items-center gap-2">
            Messages <span className="badge badge-blue">2 unread</span>
          </h2>
          <MessageSquare size={18} className="text-slate-400" />
        </div>
        <div className="space-y-3">
          {messages.map((msg, i) => (
            <div key={i} className={`p-4 rounded-2xl border ${msg.unread ? 'bg-blue-50 border-blue-100' : 'bg-slate-50 border-slate-100'}`}>
              <div className="flex items-center justify-between mb-1">
                <p className={`font-semibold text-sm ${msg.unread ? 'text-blue-700' : 'text-slate-700'}`}>{msg.sender}</p>
                <span className="text-xs text-slate-400">{msg.time}</span>
              </div>
              <p className="text-sm text-slate-600">{msg.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Emergency */}
      <div className="section-card border border-red-100 bg-red-50/30">
        <div className="flex items-center gap-2 mb-2">
          <AlertCircle size={18} className="text-red-500" />
          <p className="font-semibold text-red-700">Emergency Contact</p>
        </div>
        <p className="text-sm text-red-600 mb-4">Mrs. Zainab Al-Hassan (Spouse) · +234 802 xxx xxxx</p>
        <button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-colors">
          <Phone size={18} /> Call Emergency
        </button>
      </div>
    </div>
  );
};
