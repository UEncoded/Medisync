import React from 'react';
import { Users, Calendar, AlertTriangle, Building, UserCheck, Star, DollarSign, Clock, RefreshCw } from 'lucide-react';

const metrics = [
  { label: 'Total Patients', value: '2,847', sub: 'Across all wards', trend: '+8.2% vs last week', Icon: Users, iconBg: 'bg-blue-100', iconColor: 'text-blue-600', positive: true },
  { label: 'Appointments Today', value: '124', sub: '38 completed', trend: 'On schedule', Icon: Calendar, iconBg: 'bg-teal-100', iconColor: 'text-teal-600', positive: true },
  { label: 'Emergency Cases', value: '17', sub: '3 critical', trend: '-2 from yesterday', Icon: AlertTriangle, iconBg: 'bg-red-100', iconColor: 'text-red-500', positive: false },
  { label: 'Bed Occupancy', value: '78%', sub: '312 of 400 beds', trend: 'Stable', Icon: Building, iconBg: 'bg-amber-100', iconColor: 'text-amber-600', positive: true },
  { label: 'Staff Available', value: '184', sub: 'of 210 total', trend: 'Full coverage', Icon: UserCheck, iconBg: 'bg-green-100', iconColor: 'text-green-600', positive: true },
  { label: 'Patient Satisfaction', value: '4.7 / 5', sub: 'Based on 386 reviews', trend: '+0.2 this month', Icon: Star, iconBg: 'bg-purple-100', iconColor: 'text-purple-600', positive: true },
  { label: 'Revenue Today', value: '₦3.72M', sub: 'Target: ₦3.4M', trend: '109% of target', Icon: DollarSign, iconBg: 'bg-green-100', iconColor: 'text-green-600', positive: true },
  { label: 'Avg. Wait Time', value: '18 min', sub: 'Down from 24 min', trend: '-25% improvement', Icon: Clock, iconBg: 'bg-blue-100', iconColor: 'text-blue-600', positive: true },
];

const liveActivity = [
  { time: '09:42', text: 'Dr. Okafor admitted patient to ICU-2', color: 'bg-red-500' },
  { time: '09:38', text: 'Lab results published for James O. (ID: 4821)', color: 'bg-blue-500' },
  { time: '09:35', text: 'Pharmacy restocked Amoxicillin — 500 units', color: 'bg-green-500' },
  { time: '09:31', text: 'Emergency case #EMG-0047 resolved', color: 'bg-green-500' },
  { time: '09:27', text: 'Bed 204 sanitized and ready', color: 'bg-blue-500' },
  { time: '09:22', text: 'Critical alert: Mrs. Adebayo BP spike (Ward 3)', color: 'bg-red-500' },
  { time: '09:18', text: 'Telemedicine session started — Dr. Ibrahim', color: 'bg-blue-500' },
  { time: '09:14', text: 'New appointment booked: pediatrics (11:00 AM)', color: 'bg-blue-500' },
];

const wards = [
  { name: 'ICU-1', occ: '8/8', status: 'critical' },
  { name: 'ICU-2', occ: '6/8', status: 'high' },
  { name: 'Ward A', occ: '24/30', status: 'normal' },
  { name: 'Ward B', occ: '18/30', status: 'normal' },
  { name: 'Ward C', occ: '12/30', status: 'available' },
  { name: 'Ward D', occ: '21/30', status: 'normal' },
  { name: 'Pediatric', occ: '10/20', status: 'available' },
  { name: 'Maternity', occ: '14/20', status: 'normal' },
  { name: 'Surgery 1', occ: 'In Use', status: 'high' },
  { name: 'Surgery 2', occ: 'Prep', status: 'normal' },
  { name: 'Radiology', occ: '3 Queue', status: 'normal' },
  { name: 'Emergency', occ: '17 Active', status: 'high' },
];

const alerts = [
  { title: 'Critical BP — Ward 3', detail: 'Mrs. F. Adebayo, Bed 34. Immediate attention required.', time: '2 min ago', type: 'critical' },
  { title: 'Low Blood Inventory', detail: 'Blood type O− below threshold (< 5 units).', time: '14 min ago', type: 'warning' },
  { title: 'Equipment Maintenance Due', detail: 'CT Scanner 2 — scheduled service overdue by 3 days.', time: '1 hr ago', type: 'info' },
  { title: 'Medication Overdue', detail: 'Patient James O. (Room 108) — 10 AM dose not administered.', time: '22 min ago', type: 'warning' },
  { title: 'Staff Shortage', detail: 'Night shift — Pediatric ward needs 2 additional nurses.', time: '2 hr ago', type: 'info' },
];

const wardColors: Record<string, string> = {
  critical: 'bg-red-50 border border-red-200 text-red-700',
  high: 'bg-amber-50 border border-amber-200 text-amber-700',
  normal: 'bg-slate-50 border border-slate-200 text-slate-700',
  available: 'bg-green-50 border border-green-200 text-green-700',
};

const alertStyles: Record<string, string> = {
  critical: 'bg-red-50 border-red-200 text-red-800',
  warning: 'bg-amber-50 border-amber-200 text-amber-800',
  info: 'bg-slate-50 border-slate-200 text-slate-700',
};

export const CommandCenter: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Hospital Command Center</h1>
          <p className="text-slate-500 text-sm mt-1">Real-time operations overview — General Hospital, Lagos</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="badge badge-green flex items-center gap-1.5 px-3 py-1.5">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Live
          </span>
          <button className="btn-secondary flex items-center gap-2"><RefreshCw size={14} /> Refresh</button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map(({ label, value, sub, trend, Icon, iconBg, iconColor, positive }) => (
          <div key={label} className="metric-card">
            <div className="flex items-start justify-between mb-3">
              <p className="text-sm text-slate-500 font-medium">{label}</p>
              <div className={`w-10 h-10 ${iconBg} rounded-xl flex items-center justify-center`}>
                <Icon size={18} className={iconColor} />
              </div>
            </div>
            <p className="text-2xl font-bold text-slate-900 mb-1">{value}</p>
            <p className="text-xs text-slate-400 mb-2">{sub}</p>
            <p className={`text-xs font-semibold ${positive ? 'text-green-600' : 'text-red-500'}`}>↗ {trend}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Live Activity */}
        <div className="section-card">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-slate-900 text-lg">Live Activity</h2>
            <span className="flex items-center gap-1.5 text-xs text-green-600 font-semibold">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Live
            </span>
          </div>
          <div className="space-y-3">
            {liveActivity.map((item, i) => (
              <div key={i} className="flex items-start gap-3 py-2 border-b border-slate-50 last:border-0">
                <span className="text-xs text-slate-400 font-mono w-10 flex-shrink-0 mt-0.5">{item.time}</span>
                <span className={`w-2 h-2 rounded-full ${item.color} flex-shrink-0 mt-1.5`} />
                <span className="text-sm text-slate-700">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Hospital Map */}
        <div className="section-card">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-slate-900 text-lg">Hospital Map</h2>
            <button className="text-blue-600 text-sm font-medium">Full View</button>
          </div>
          <div className="grid grid-cols-4 gap-2 mb-4">
            {wards.map(({ name, occ, status }) => (
              <div key={name} className={`${wardColors[status]} rounded-xl p-2.5 text-center cursor-pointer hover:opacity-90 transition-opacity`}>
                <div className="font-semibold text-xs">{name}</div>
                <div className="text-xs opacity-75 mt-0.5">{occ}</div>
              </div>
            ))}
          </div>
          <div className="flex gap-4 flex-wrap">
            {[['bg-red-400', 'Critical'], ['bg-amber-400', 'High Load'], ['bg-slate-300', 'Normal'], ['bg-green-400', 'Available']].map(([c, l]) => (
              <div key={l} className="flex items-center gap-1.5 text-xs text-slate-600">
                <span className={`w-2.5 h-2.5 rounded-full ${c}`} /> {l}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Alerts */}
      <div className="section-card">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-bold text-slate-900 text-lg">Alerts</h2>
          <span className="badge badge-red px-3 py-1">5 Active</span>
        </div>
        <div className="space-y-3">
          {alerts.map((alert, i) => (
            <div key={i} className={`${alertStyles[alert.type]} border rounded-2xl p-4`}>
              <div className="flex items-center justify-between">
                <p className="font-semibold text-sm">{alert.title}</p>
                <span className="text-xs opacity-60">{alert.time}</span>
              </div>
              <p className="text-sm opacity-80 mt-1">{alert.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
