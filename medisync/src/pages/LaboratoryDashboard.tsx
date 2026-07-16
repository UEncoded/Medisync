import React from 'react';
import { Clock, RefreshCw, CheckCircle, AlertTriangle, Plus } from 'lucide-react';

const testQueue = [
  { id: 'LAB-0041', patient: 'James Okafor', test: 'Lipid Panel', orderedBy: 'Dr. Nwosu', priority: 'Urgent', status: 'Processing', priorityBadge: 'badge-red', statusBadge: 'badge-blue' },
  { id: 'LAB-0042', patient: 'Ngozi Eze', test: 'FBC + ESR', orderedBy: 'Dr. Adeyemi', priority: 'Routine', status: 'Pending', priorityBadge: 'badge-gray', statusBadge: 'badge-amber' },
  { id: 'LAB-0043', patient: 'Mrs. Adebayo', test: 'HbA1c', orderedBy: 'Dr. Bello', priority: 'Urgent', status: 'Pending', priorityBadge: 'badge-red', statusBadge: 'badge-amber' },
  { id: 'LAB-0044', patient: 'Chukwu Dike', test: 'Urine M/C/S', orderedBy: 'Dr. Obi', priority: 'Routine', status: 'Processing', priorityBadge: 'badge-gray', statusBadge: 'badge-blue' },
  { id: 'LAB-0045', patient: 'Amina Yusuf', test: 'Thyroid Function', orderedBy: 'Dr. Bello', priority: 'Routine', status: 'Completed', priorityBadge: 'badge-gray', statusBadge: 'badge-green' },
  { id: 'LAB-0046', patient: 'Peter Nwofor', test: 'Troponin I', orderedBy: 'Dr. Nwosu', priority: 'Urgent', status: 'Processing', priorityBadge: 'badge-red', statusBadge: 'badge-blue' },
];

const equipment = [
  { name: 'Haematology Analyser', status: 'Online', pct: 85, barColor: 'bg-blue-500', badge: 'badge-green' },
  { name: 'Biochemistry Analyser', status: 'Online', pct: 70, barColor: 'bg-amber-400', badge: 'badge-green' },
  { name: 'Microbiology Cabinet', status: 'Online', pct: 50, barColor: 'bg-blue-500', badge: 'badge-green' },
  { name: 'PCR Machine', status: 'Maintenance', pct: 0, barColor: 'bg-slate-200', badge: 'badge-amber' },
  { name: 'ELISA Reader', status: 'Online', pct: 65, barColor: 'bg-blue-500', badge: 'badge-green' },
];

const trackingSteps = [
  { label: 'Sample Received', time: '9:04 AM', done: true },
  { label: 'Accessioned', time: '9:08 AM', done: true },
  { label: 'Centrifugation', time: '9:15 AM', done: true },
  { label: 'Analysis', time: 'In Progress', done: false, active: true },
  { label: 'QC Review', time: '—', done: false },
  { label: 'Result Published', time: '—', done: false },
];

export const LaboratoryDashboard: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Laboratory Dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">General Hospital — Central Lab</p>
        </div>
        <div className="flex gap-3">
          <span className="badge badge-red px-3 py-2 text-sm">12 Urgent</span>
          <button className="btn-primary flex items-center gap-2"><Plus size={15} /> New Sample</button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Pending Tests', value: '48', sub: 'Awaiting processing', Icon: Clock, iconBg: 'bg-amber-100', iconColor: 'text-amber-600' },
          { label: 'In Processing', value: '23', sub: 'Currently active', Icon: RefreshCw, iconBg: 'bg-blue-100', iconColor: 'text-blue-600' },
          { label: 'Completed Today', value: '87', sub: 'Results published', Icon: CheckCircle, iconBg: 'bg-green-100', iconColor: 'text-green-600' },
          { label: 'Urgent Cases', value: '12', sub: 'Priority queue', Icon: AlertTriangle, iconBg: 'bg-red-100', iconColor: 'text-red-500' },
        ].map(({ label, value, sub, Icon, iconBg, iconColor }) => (
          <div key={label} className="metric-card">
            <div className="flex items-start justify-between mb-3">
              <p className="text-sm text-slate-500">{label}</p>
              <div className={`w-10 h-10 ${iconBg} rounded-xl flex items-center justify-center`}>
                <Icon size={18} className={iconColor} />
              </div>
            </div>
            <p className="text-3xl font-bold text-slate-900 mb-1">{value}</p>
            <p className="text-xs text-slate-400">{sub}</p>
          </div>
        ))}
      </div>

      {/* Test Queue */}
      <div className="section-card">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-bold text-slate-900 text-lg">Test Queue</h2>
          <select className="input-field w-36 text-sm py-2">
            <option>All Tests</option>
            <option>Urgent</option>
            <option>Routine</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                {['Sample ID', 'Patient', 'Test', 'Ordered By', 'Priority', 'Status', ''].map(h => (
                  <th key={h} className="table-th pr-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {testQueue.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50">
                  <td className="table-td pr-4 font-mono text-xs text-slate-500">{row.id}</td>
                  <td className="table-td pr-4 font-semibold text-slate-900">{row.patient}</td>
                  <td className="table-td pr-4">{row.test}</td>
                  <td className="table-td pr-4 text-slate-500">{row.orderedBy}</td>
                  <td className="table-td pr-4"><span className={`badge ${row.priorityBadge}`}>{row.priority}</span></td>
                  <td className="table-td pr-4"><span className={`badge ${row.statusBadge}`}>{row.status}</span></td>
                  <td className="table-td">
                    {row.status === 'Completed' ? (
                      <button className="text-blue-600 text-xs font-semibold hover:underline">Publish →</button>
                    ) : (
                      <button className="text-blue-600 text-xs font-semibold hover:underline">Process →</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Equipment Status */}
        <div className="section-card">
          <h2 className="font-bold text-slate-900 text-lg mb-5">Equipment Status</h2>
          <div className="space-y-4">
            {equipment.map(({ name, status, pct, barColor, badge }) => (
              <div key={name}>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-slate-700">{name}</p>
                  <span className={`badge ${badge}`}>{status}</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full ${barColor} rounded-full transition-all`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sample Tracking */}
        <div className="section-card">
          <h2 className="font-bold text-slate-900 text-lg mb-5">Sample Tracking</h2>
          <p className="text-xs text-slate-400 font-mono mb-4">LAB-0041 · James Okafor · Lipid Panel</p>
          <div className="space-y-4">
            {trackingSteps.map(({ label, time, done, active }, i) => (
              <div key={label} className="flex items-start gap-4">
                <div className="flex flex-col items-center">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${done ? 'bg-green-500' : active ? 'bg-blue-100 border-2 border-blue-500' : 'bg-slate-100'}`}>
                    {done && <CheckCircle size={14} className="text-white" />}
                    {active && <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />}
                  </div>
                  {i < trackingSteps.length - 1 && <div className={`w-px flex-1 mt-1 min-h-5 ${done ? 'bg-green-300' : 'bg-slate-200'}`} />}
                </div>
                <div className="flex-1 flex items-center justify-between pb-2">
                  <p className={`text-sm font-medium ${done ? 'text-slate-900' : active ? 'text-blue-700' : 'text-slate-400'}`}>{label}</p>
                  <p className={`text-xs ${done ? 'text-slate-500' : active ? 'text-blue-500' : 'text-slate-300'}`}>{time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
