import React from 'react';
import { Users, Pill, Activity, AlertTriangle, Bell, CheckCircle, Clock } from 'lucide-react';

const patients = [
  { name: 'Mrs. F. Adebayo', bed: 'A-34', age: '62F', condition: 'Hypertensive Crisis', status: 'Critical', statusBadge: 'bg-red-100 text-red-700 border border-red-200', cardBorder: 'border-red-200 bg-red-50/30', bp: '178/104', hr: '98', temp: '37.1°', spo2: '95%', bpRed: true, med: 'Meds: 11:00 AM', medStatus: 'upcoming' },
  { name: 'James Okafor', bed: 'A-12', age: '42M', condition: 'Stable Angina', status: 'Monitor', statusBadge: 'bg-amber-100 text-amber-700 border border-amber-200', cardBorder: 'border-amber-200 bg-amber-50/20', bp: '148/92', hr: '88', temp: '36.8°', spo2: '96%', bpRed: false, med: 'Meds given ✓', medStatus: 'done' },
  { name: 'Ngozi Eze', bed: 'A-08', age: '35F', condition: 'Type 2 DM', status: 'Stable', statusBadge: 'bg-green-100 text-green-700 border border-green-200', cardBorder: 'border-slate-200', bp: '128/82', hr: '76', temp: '36.5°', spo2: '98%', bpRed: false, med: 'Meds: 2:00 PM', medStatus: 'upcoming' },
  { name: 'Chukwu Dike', bed: 'A-21', age: '55M', condition: 'Pneumonia', status: 'Monitor', statusBadge: 'bg-amber-100 text-amber-700 border border-amber-200', cardBorder: 'border-amber-200 bg-amber-50/20', bp: '134/86', hr: '94', temp: '38.4°', spo2: '93%', bpRed: false, med: 'Meds: 11:00 AM', medStatus: 'upcoming' },
  { name: 'Amina Yusuf', bed: 'A-03', age: '28F', condition: 'Iron Deficiency Anaemia', status: 'Stable', statusBadge: 'bg-green-100 text-green-700 border border-green-200', cardBorder: 'border-slate-200', bp: '110/70', hr: '88', temp: '36.6°', spo2: '99%', bpRed: false, med: 'Meds given ✓', medStatus: 'done' },
  { name: 'Mr. Peter N.', bed: 'A-17', age: '68M', condition: 'CHF Exacerbation', status: 'Critical', statusBadge: 'bg-red-100 text-red-700 border border-red-200', cardBorder: 'border-red-200 bg-red-50/30', bp: '154/96', hr: '102', temp: '36.9°', spo2: '92%', bpRed: false, med: 'Meds DUE NOW', medStatus: 'due' },
];

const alerts = [
  { patient: 'Mrs. F. Adebayo', detail: 'BP critically elevated — 178/104', type: 'critical' },
  { patient: 'Mr. Peter N.', detail: 'SpO2 dropping — 92%. Review oxygen.', type: 'critical' },
  { patient: 'Chukwu Dike', detail: 'Temperature elevated — 38.4°C', type: 'warning' },
];

const medSchedule = [
  { patient: 'Mrs. Adebayo', med: 'Hydralazine IV 20mg', time: '11:00 AM', status: 'due', icon: 'clock-red' },
  { patient: 'Chukwu Dike', med: 'Ceftriaxone IV 1g', time: '11:00 AM', status: 'upcoming', icon: 'clock' },
  { patient: 'Mr. Peter N.', med: 'Furosemide IV 40mg', time: 'Now', status: 'due', icon: 'clock-red' },
  { patient: 'Ngozi Eze', med: 'Metformin 500mg oral', time: '2:00 PM', status: 'upcoming', icon: 'clock' },
  { patient: 'James Okafor', med: 'Amlodipine 5mg oral', time: 'Done', status: 'done', icon: 'check' },
  { patient: 'Amina Yusuf', med: 'Ferrous Sulphate 200mg', time: 'Done', status: 'done', icon: 'check' },
];

export const NurseStation: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Nurse Station — Ward A</h1>
          <p className="text-slate-500 text-sm mt-1">Shift: 8:00 AM – 4:00 PM · Nurse Joy Okonkwo</p>
        </div>
        <div className="flex gap-3">
          <span className="badge badge-blue px-3 py-2 text-sm">8 Patients Assigned</span>
          <button className="btn-primary flex items-center gap-2 bg-red-600 hover:bg-red-700">
            <Bell size={15} /> Alerts (3)
          </button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Assigned Patients', value: '8', sub: 'Ward A', Icon: Users, iconBg: 'bg-blue-100', iconColor: 'text-blue-600' },
          { label: 'Medications Due', value: '6', sub: 'Next: 11:00 AM', Icon: Pill, iconBg: 'bg-teal-100', iconColor: 'text-teal-600' },
          { label: 'Vitals Pending', value: '3', sub: 'Morning round', Icon: Activity, iconBg: 'bg-amber-100', iconColor: 'text-amber-600' },
          { label: 'Active Alerts', value: '3', sub: '2 urgent', Icon: AlertTriangle, iconBg: 'bg-red-100', iconColor: 'text-red-500' },
        ].map(({ label, value, sub, Icon, iconBg, iconColor }) => (
          <div key={label} className="metric-card">
            <div className="flex items-start justify-between mb-3">
              <p className="text-sm text-slate-500">{label}</p>
              <div className={`w-10 h-10 ${iconBg} rounded-xl flex items-center justify-center`}><Icon size={18} className={iconColor} /></div>
            </div>
            <p className="text-3xl font-bold text-slate-900 mb-1">{value}</p>
            <p className="text-xs text-slate-400">{sub}</p>
          </div>
        ))}
      </div>

      {/* Patient Cards */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-slate-900 text-lg">Assigned Patients</h2>
          <button className="btn-secondary text-sm flex items-center gap-2"><Activity size={14} /> Filter</button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {patients.map((p) => (
            <div key={p.name} className={`section-card border ${p.cardBorder}`}>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="font-bold text-slate-900">{p.name}</p>
                  <p className="text-xs text-slate-500">Bed {p.bed} · {p.age} · {p.condition}</p>
                </div>
                <span className={`badge ${p.statusBadge}`}>{p.status}</span>
              </div>
              <div className="grid grid-cols-4 gap-2 mb-3">
                {[['BP', p.bp, p.bpRed], ['HR', p.hr, false], ['Temp', p.temp, false], ['SpO2', p.spo2, false]].map(([k, v, red]) => (
                  <div key={String(k)} className="bg-slate-50 rounded-xl p-2 text-center">
                    <p className="text-[10px] text-slate-400 mb-0.5">{k}</p>
                    <p className={`text-sm font-bold ${red ? 'text-red-600' : 'text-slate-900'}`}>{v}</p>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <p className={`text-xs font-semibold flex items-center gap-1.5
                  ${p.medStatus === 'done' ? 'text-green-600' : p.medStatus === 'due' ? 'text-red-600' : 'text-blue-600'}`}>
                  {p.medStatus === 'done' && <CheckCircle size={12} />}
                  {p.med}
                </p>
                <button className="text-blue-600 text-xs font-semibold hover:underline">View →</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Alerts */}
      <div className="section-card">
        <h2 className="font-bold text-slate-900 text-lg mb-4">Active Alerts</h2>
        <div className="space-y-3">
          {alerts.map(({ patient, detail, type }) => (
            <div key={patient} className={`p-4 rounded-2xl border ${type === 'critical' ? 'bg-red-50 border-red-200' : 'bg-amber-50 border-amber-200'}`}>
              <p className={`font-bold text-sm ${type === 'critical' ? 'text-red-700' : 'text-amber-700'}`}>{patient}</p>
              <p className={`text-sm mt-0.5 ${type === 'critical' ? 'text-red-600' : 'text-amber-600'}`}>{detail}</p>
              <button className="text-blue-600 text-xs font-semibold mt-2 hover:underline">Acknowledge →</button>
            </div>
          ))}
        </div>
      </div>

      {/* Medication Schedule */}
      <div className="section-card">
        <h2 className="font-bold text-slate-900 text-lg mb-5">Medication Schedule</h2>
        <div className="space-y-4">
          {medSchedule.map(({ patient, med, time, status }, i) => (
            <div key={i} className="flex items-start gap-4 py-3 border-b border-slate-50 last:border-0">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${status === 'done' ? 'bg-green-100' : status === 'due' ? 'bg-red-100' : 'bg-slate-100'}`}>
                {status === 'done' ? <CheckCircle size={15} className="text-green-600" /> : <Clock size={15} className={status === 'due' ? 'text-red-600' : 'text-slate-500'} />}
              </div>
              <div className="flex-1">
                <p className={`text-sm font-semibold ${status === 'done' ? 'text-slate-400 line-through' : 'text-slate-900'}`}>{patient}</p>
                <p className={`text-xs mt-0.5 ${status === 'done' ? 'text-slate-300' : 'text-slate-500'}`}>{med}</p>
              </div>
              <p className={`text-xs font-bold whitespace-nowrap ${status === 'done' ? 'text-green-600' : status === 'due' ? 'text-red-600' : 'text-slate-500'}`}>{time}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
