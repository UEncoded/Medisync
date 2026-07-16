import React, { useState } from 'react';
import { Search, Video, Send, AlertTriangle, Calendar, FileText, Plus, X } from 'lucide-react';

const queue = [
  { name: 'James Okafor', id: '#4821', time: '9:00 AM', status: 'In Consultation', active: true },
  { name: 'Ngozi Eze', id: '#4822', time: '9:30 AM', status: 'Waiting', active: false },
  { name: 'Chukwu Dike', id: '#4823', time: '10:00 AM', status: 'Waiting', active: false },
  { name: 'Amina Yusuf', id: '#4824', time: '10:30 AM', status: 'Scheduled', active: false },
  { name: 'Peter Nwofor', id: '#4825', time: '11:00 AM', status: 'Scheduled', active: false },
  { name: 'Grace Obi', id: '#4826', time: '11:30 AM', status: 'Scheduled', active: false },
];

const tabs = ['Notes', 'History', 'Lab Requests', 'Prescriptions'];

const rxItems = [
  { name: 'Amlodipine 5mg', dose: 'Once daily, 30 days' },
  { name: 'Aspirin 81mg', dose: 'Once daily, 30 days' },
];

export const DoctorWorkspace: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Notes');
  const [notes, setNotes] = useState('Chest tightness and shortness of breath on exertion for 2 weeks. Worsens with physical activity. Relieved at rest.');
  const [prescriptions, setPrescriptions] = useState(rxItems);

  return (
    <div className="flex h-[calc(100vh-0px)] overflow-hidden">
      {/* Patient Queue */}
      <div className="w-56 flex-shrink-0 border-r border-slate-100 bg-white flex flex-col">
        <div className="p-4 border-b border-slate-100">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">Patient Queue</p>
          <div className="relative">
            <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input className="input-field pl-8 text-xs py-2" placeholder="Search..." />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          {queue.map((p, i) => (
            <div key={i} className={`p-3 rounded-xl cursor-pointer transition-all ${p.active ? 'bg-blue-50 border border-blue-200' : 'hover:bg-slate-50'}`}>
              <p className="font-semibold text-sm text-slate-900">{p.name}</p>
              <p className="text-xs text-slate-500">{p.id} · {p.time}</p>
              <p className={`text-xs font-medium mt-1 ${p.status === 'In Consultation' ? 'text-blue-600' : p.status === 'Waiting' ? 'text-amber-600' : 'text-slate-400'}`}>{p.status}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Main Panel */}
      <div className="flex-1 overflow-y-auto bg-slate-50">
        {/* Patient Header */}
        <div className="bg-white border-b border-slate-100 p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 text-blue-700 rounded-2xl flex items-center justify-center font-bold text-sm">JO</div>
              <div>
                <div className="flex items-center gap-3">
                  <h2 className="text-lg font-bold text-slate-900">James Okafor</h2>
                  <span className="badge badge-blue">In Consultation</span>
                </div>
                <p className="text-sm text-slate-500">ID: MED-4821 · Male, 42 yrs · Blood: O+ · Allergies: Penicillin, Sulfa</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button className="btn-secondary flex items-center gap-2 text-sm"><Video size={15} /> Video Call</button>
              <button className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors text-sm flex items-center gap-2"><Send size={14} /> Finalize</button>
            </div>
          </div>
        </div>

        <div className="p-5 grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Notes Area */}
          <div className="lg:col-span-2 space-y-4">
            {/* Vitals */}
            <div className="section-card">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">Patient Vitals</p>
              <div className="grid grid-cols-4 gap-3">
                {[['BP', '148/92', 'text-red-600'], ['HR', '88 bpm', 'text-slate-900'], ['SpO2', '96%', 'text-slate-900'], ['Temp', '36.8°C', 'text-slate-900']].map(([k, v, c]) => (
                  <div key={k} className="bg-slate-50 rounded-xl p-3 text-center">
                    <p className="text-xs text-slate-500 mb-1">{k}</p>
                    <p className={`text-lg font-bold ${c}`}>{v}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tabs */}
            <div className="section-card">
              <div className="flex border-b border-slate-100 mb-5 -mx-6 px-6 gap-1">
                {tabs.map(tab => (
                  <button key={tab} onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2.5 text-sm font-semibold rounded-t-xl transition-colors ${activeTab === tab ? 'bg-blue-600 text-white' : 'text-slate-500 hover:text-slate-700'}`}>
                    {tab}
                  </button>
                ))}
              </div>

              {activeTab === 'Notes' && (
                <div>
                  <p className="text-xs font-semibold text-slate-500 mb-2">Chief Complaint</p>
                  <textarea className="input-field min-h-[140px] resize-none text-sm leading-relaxed"
                    value={notes} onChange={e => setNotes(e.target.value)} />
                  <div className="flex gap-3 mt-4">
                    <button className="btn-primary text-sm">Save Notes</button>
                    <button className="btn-secondary text-sm flex items-center gap-2"><FileText size={14} /> Export</button>
                  </div>
                </div>
              )}

              {activeTab === 'History' && (
                <div className="space-y-4">
                  {[['Mar 2025', 'Hypertension review — BP 155/95, medication adjusted'],
                    ['Jan 2025', 'Annual checkup — all normal except elevated BP'],
                    ['Oct 2024', 'Chest pain evaluation — stress test normal']].map(([date, desc]) => (
                    <div key={date} className="flex gap-3">
                      <div className="flex flex-col items-center"><div className="w-2.5 h-2.5 rounded-full bg-blue-500 mt-1" /><div className="w-px flex-1 bg-slate-200 mt-1" /></div>
                      <div className="pb-4"><p className="text-xs font-bold text-slate-500 mb-1">{date}</p><p className="text-sm text-slate-700">{desc}</p></div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'Lab Requests' && (
                <div className="space-y-3">
                  {['ECG', 'Troponin I', 'Lipid Panel', 'Full Blood Count', 'HbA1c'].map(test => (
                    <label key={test} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl cursor-pointer hover:bg-blue-50 transition-colors">
                      <input type="checkbox" className="w-4 h-4 accent-blue-600" defaultChecked={['ECG', 'Troponin I'].includes(test)} />
                      <span className="text-sm text-slate-700 font-medium">{test}</span>
                    </label>
                  ))}
                  <button className="btn-primary mt-2">Send to Lab</button>
                </div>
              )}

              {activeTab === 'Prescriptions' && (
                <div>
                  <div className="space-y-2 mb-4">
                    {prescriptions.map((rx, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
                        <div className="flex-1">
                          <p className="font-semibold text-sm text-slate-900">{rx.name}</p>
                          <p className="text-xs text-slate-500">{rx.dose}</p>
                        </div>
                        <button onClick={() => setPrescriptions(p => p.filter((_, j) => j !== i))}><X size={14} className="text-slate-400 hover:text-red-500" /></button>
                      </div>
                    ))}
                  </div>
                  <button className="btn-secondary text-sm flex items-center gap-2 mb-4"><Plus size={14} /> Add Medication</button>
                  <button className="btn-primary text-sm">Send to Pharmacy</button>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-4">
            <div className="section-card">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">Quick Actions</p>
              <div className="space-y-2">
                {[
                  { label: 'Add to EMR', Icon: FileText, color: 'text-purple-600 bg-purple-50' },
                  { label: 'Start Telemedicine', Icon: Video, color: 'text-green-600 bg-green-50' },
                  { label: 'Flag as Urgent', Icon: AlertTriangle, color: 'text-red-600 bg-red-50' },
                  { label: 'Book Follow-up', Icon: Calendar, color: 'text-amber-600 bg-amber-50' },
                ].map(({ label, Icon, color }) => (
                  <button key={label} className="w-full flex items-center gap-3 p-3 hover:bg-slate-50 rounded-xl transition-colors text-sm font-medium text-slate-700">
                    <div className={`w-8 h-8 ${color} rounded-lg flex items-center justify-center`}><Icon size={15} /></div>
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="section-card">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">Allergies</p>
              <div className="flex flex-wrap gap-2">
                {['Penicillin', 'Sulfa'].map(a => (
                  <span key={a} className="badge badge-red px-3 py-1.5">{a}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
