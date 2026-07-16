import React, { useState } from 'react';
import { Search, Download, AlertTriangle } from 'lucide-react';

const tabs = ['Demographics', 'Diagnoses', 'Prescriptions', 'Lab Results', 'Imaging', 'Allergies', 'Vaccinations', 'Visit History'];

const diagnoses = [
  { name: 'Essential Hypertension', icd: 'I10', since: 'March 2025', status: 'Active', color: 'bg-red-50 border-red-100', textColor: 'text-red-700', badgeClass: 'badge-red' },
  { name: 'Type 2 Diabetes Mellitus', icd: 'E11', since: 'May 2025', status: 'Managed', color: 'bg-amber-50 border-amber-100', textColor: 'text-amber-700', badgeClass: 'badge-amber' },
];

const labResults = [
  { test: 'HbA1c', result: '7.2%', ref: '< 7.0%', date: 'Jun 20', status: 'High', badge: 'badge-amber' },
  { test: 'Total Cholesterol', result: '190 mg/dL', ref: '< 200', date: 'Jun 20', status: 'Normal', badge: 'badge-green' },
  { test: 'eGFR', result: '78 mL/min', ref: '> 60', date: 'Jun 15', status: 'Normal', badge: 'badge-green' },
  { test: 'Haemoglobin', result: '12.8 g/dL', ref: '12–16', date: 'Jun 15', status: 'Normal', badge: 'badge-green' },
  { test: 'LDL Cholesterol', result: '118 mg/dL', ref: '< 130', date: 'Jun 20', status: 'Normal', badge: 'badge-green' },
];

const prescriptions = [
  { name: 'Lisinopril 10mg', freq: 'Once daily (morning)', prescriber: 'Dr. Nwosu', date: 'Jun 10', status: 'Active', badge: 'badge-green' },
  { name: 'Metformin 500mg', freq: 'Twice daily with meals', prescriber: 'Dr. Bello', date: 'Jun 10', status: 'Active', badge: 'badge-green' },
  { name: 'Atorvastatin 20mg', freq: 'Once daily (night)', prescriber: 'Dr. Nwosu', date: 'Jun 10', status: 'Active', badge: 'badge-green' },
];

const allergies = [
  { name: 'Penicillin', reaction: 'Anaphylaxis', severity: 'Severe', badge: 'badge-red' },
  { name: 'Sulfa', reaction: 'Rash, itching', severity: 'Moderate', badge: 'badge-amber' },
];

const vaccinations = [
  { name: 'COVID-19 Booster', date: 'Mar 2025', badge: 'badge-green', status: 'Done' },
  { name: 'Hepatitis B', date: 'Jan 2024', badge: 'badge-green', status: 'Done' },
  { name: 'Yellow Fever', date: 'Feb 2024', badge: 'badge-green', status: 'Done' },
  { name: 'Influenza', date: '-', badge: 'badge-amber', status: 'Due Sep 2025' },
];

const visitHistory = [
  { date: 'Jun 28, 2025', reason: 'Cardiology consultation', doctor: 'Dr. Nwosu', upcoming: true },
  { date: 'Jun 18, 2025', reason: 'Hypertension review', doctor: 'Dr. Nwosu', upcoming: false },
  { date: 'Jun 5, 2025', reason: 'Diabetes follow-up', doctor: 'Dr. Bello', upcoming: false },
  { date: 'May 20, 2025', reason: 'Lab results review', doctor: 'Dr. Obi', upcoming: false },
];

export const MedicalRecords: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Demographics');

  return (
    <div className="p-6 space-y-6">
      {/* Patient Header */}
      <div className="section-card">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 bg-blue-100 text-blue-700 rounded-2xl flex items-center justify-center font-bold text-lg">FH</div>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-xl font-bold text-slate-900">Fatima Al-Hassan</h1>
                <span className="badge badge-green">Active Patient</span>
              </div>
              <p className="text-sm text-slate-500">ID: MED-2024-10847 · DOB: March 14, 1988 (37 yrs)</p>
              <p className="text-sm text-slate-500">Female · Blood Type: A+ · Registered: Jan 2024</p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input className="input-field pl-8 w-44" placeholder="Search records..." />
            </div>
            <button className="btn-secondary flex items-center gap-2"><Download size={14} /> Export</button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto pb-1">
        {tabs.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${activeTab === tab ? 'bg-blue-600 text-white' : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'}`}>
            {tab}
          </button>
        ))}
      </div>

      {/* Demographics */}
      {activeTab === 'Demographics' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="section-card">
            <h2 className="font-bold text-slate-900 text-lg mb-5">Personal Information</h2>
            <div className="grid grid-cols-2 gap-4">
              {[['Full Name', 'Fatima Al-Hassan'], ['Date of Birth', 'March 14, 1988'], ['Gender', 'Female'], ['Nationality', 'Nigerian'], ['State of Origin', 'Sokoto'], ['Marital Status', 'Married'], ['Religion', 'Islam'], ['Occupation', 'Civil Servant']].map(([l, v]) => (
                <div key={l}><p className="text-xs text-slate-400 mb-1">{l}</p><p className="text-sm font-semibold text-slate-900">{v}</p></div>
              ))}
            </div>
          </div>
          <div className="section-card">
            <h2 className="font-bold text-slate-900 text-lg mb-5">Contact & Emergency</h2>
            <div className="grid grid-cols-2 gap-4">
              {[['Phone', '+234 802 xxx xxxx'], ['Email', 'fatima.h@email.com'], ['Address', '12 Ahmadu Bello Way, Abuja'], ['State', 'FCT, Abuja'], ['Emergency Contact', 'Khalid Al-Hassan (Spouse)'], ['Emergency Phone', '+234 803 xxx xxxx'], ['Referring Hospital', 'General Hospital Maitama'], ['GP', 'Dr. Emeka Nwosu']].map(([l, v]) => (
                <div key={l}><p className="text-xs text-slate-400 mb-1">{l}</p><p className="text-sm font-semibold text-slate-900">{v}</p></div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'Diagnoses' && (
        <div className="space-y-4">
          {diagnoses.map((d) => (
            <div key={d.name} className={`${d.color} border rounded-2xl p-5`}>
              <div className="flex items-center justify-between">
                <div><p className={`font-bold text-base ${d.textColor}`}>{d.name}</p><p className="text-sm text-slate-500 mt-1">ICD-10: {d.icd} · Since {d.since}</p></div>
                <span className={`badge ${d.badgeClass}`}>{d.status}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'Prescriptions' && (
        <div className="section-card">
          <table className="w-full">
            <thead><tr>{['Medication', 'Frequency', 'Prescriber', 'Date', 'Status'].map(h => <th key={h} className="table-th pr-4">{h}</th>)}</tr></thead>
            <tbody>
              {prescriptions.map((rx) => (
                <tr key={rx.name}>
                  <td className="table-td pr-4 font-semibold text-slate-900">{rx.name}</td>
                  <td className="table-td pr-4">{rx.freq}</td>
                  <td className="table-td pr-4">{rx.prescriber}</td>
                  <td className="table-td pr-4 text-slate-400">{rx.date}</td>
                  <td className="table-td"><span className={`badge ${rx.badge}`}>{rx.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'Lab Results' && (
        <div className="section-card">
          <table className="w-full">
            <thead><tr>{['Test', 'Result', 'Reference', 'Date', 'Status'].map(h => <th key={h} className="table-th pr-4">{h}</th>)}</tr></thead>
            <tbody>
              {labResults.map((r) => (
                <tr key={r.test}>
                  <td className="table-td pr-4 font-medium">{r.test}</td>
                  <td className="table-td pr-4 font-bold text-slate-900">{r.result}</td>
                  <td className="table-td pr-4 text-slate-400 text-xs">{r.ref}</td>
                  <td className="table-td pr-4 text-slate-400">{r.date}</td>
                  <td className="table-td"><span className={`badge ${r.badge}`}>{r.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'Allergies' && (
        <div className="space-y-3">
          {allergies.map(a => (
            <div key={a.name} className="section-card flex items-center gap-4">
              <AlertTriangle size={20} className="text-red-500 flex-shrink-0" />
              <div className="flex-1"><p className="font-bold text-slate-900">{a.name}</p><p className="text-sm text-slate-500">Reaction: {a.reaction}</p></div>
              <span className={`badge ${a.badge}`}>{a.severity}</span>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'Vaccinations' && (
        <div className="section-card">
          <div className="space-y-4">
            {vaccinations.map(v => (
              <div key={v.name} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                <div><p className="font-semibold text-slate-900">{v.name}</p><p className="text-xs text-slate-400 mt-0.5">{v.date}</p></div>
                <span className={`badge ${v.badge}`}>{v.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'Visit History' && (
        <div className="section-card">
          <div className="space-y-4">
            {visitHistory.map((v, i) => (
              <div key={i} className="flex gap-4 pb-4 border-b border-slate-50 last:border-0">
                <div className="flex flex-col items-center">
                  <div className={`w-3 h-3 rounded-full mt-1 ${v.upcoming ? 'bg-blue-500' : 'bg-slate-300'}`} />
                  {i < visitHistory.length - 1 && <div className="w-px flex-1 bg-slate-200 mt-1 min-h-6" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-slate-900 text-sm">{v.reason}</p>
                    {v.upcoming && <span className="badge badge-blue">Upcoming</span>}
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">{v.date} · {v.doctor}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'Imaging' && (
        <div className="section-card">
          <p className="text-slate-500 text-sm">No imaging records found.</p>
        </div>
      )}
    </div>
  );
};
