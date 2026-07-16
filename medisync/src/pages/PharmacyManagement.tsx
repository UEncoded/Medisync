import React from 'react';
import { Clock, CheckCircle, AlertTriangle, DollarSign, Search, Plus, Package } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const revenueData = [
  { month: 'Jan', value: 150 }, { month: 'Feb', value: 162 }, { month: 'Mar', value: 155 },
  { month: 'Apr', value: 170 }, { month: 'May', value: 185 }, { month: 'Jun', value: 192 },
];

const prescriptions = [
  { patient: 'James Okafor', rx: 'RX-0281', doctor: 'Dr. Nwosu', meds: 'Amlodipine 5mg + Aspirin 81mg', time: '9:42 AM', priority: 'Urgent', priorityBadge: 'badge-red' },
  { patient: 'Ngozi Eze', rx: 'RX-0282', doctor: 'Dr. Bello', meds: 'Metformin 500mg × 60', time: '9:38 AM', priority: 'Routine', priorityBadge: 'badge-gray' },
  { patient: 'Chukwu Dike', rx: 'RX-0283', doctor: 'Dr. Adeyemi', meds: 'Amoxicillin 500mg × 21', time: '9:30 AM', priority: 'Routine', priorityBadge: 'badge-gray' },
  { patient: 'Amina Yusuf', rx: 'RX-0284', doctor: 'Dr. Nwosu', meds: 'Atorvastatin 20mg × 30', time: '9:18 AM', priority: 'Routine', priorityBadge: 'badge-gray' },
  { patient: 'Mrs. Adebayo', rx: 'RX-0285', doctor: 'Dr. Bello', meds: 'Insulin Glargine 10 units', time: '9:05 AM', priority: 'Urgent', priorityBadge: 'badge-red' },
];

const inventory = [
  { drug: 'Amlodipine 5mg', stock: 842, status: 'Normal', badge: 'badge-green' },
  { drug: 'Metformin 500mg', stock: 1240, status: 'Normal', badge: 'badge-green' },
  { drug: 'Lisinopril 10mg', stock: 156, status: 'Low', badge: 'badge-amber' },
  { drug: 'Atorvastatin 20mg', stock: 78, status: 'Critical', badge: 'badge-red' },
  { drug: 'Amoxicillin 500mg', stock: 480, status: 'Normal', badge: 'badge-green' },
  { drug: 'Insulin Glargine', stock: 24, status: 'Critical', badge: 'badge-red' },
  { drug: 'Aspirin 81mg', stock: 2100, status: 'Normal', badge: 'badge-green' },
  { drug: 'Omeprazole 20mg', stock: 310, status: 'Normal', badge: 'badge-green' },
  { drug: 'Ciprofloxacin 500mg', stock: 62, status: 'Low', badge: 'badge-amber' },
  { drug: 'Paracetamol 500mg', stock: 3400, status: 'Normal', badge: 'badge-green' },
];

const stockAlerts = [
  { drug: 'Atorvastatin 20mg', detail: 'Critical: 78 units left', type: 'critical' },
  { drug: 'Insulin Glargine', detail: 'Critical: 24 units left', type: 'critical' },
  { drug: 'Lisinopril 10mg', detail: 'Low: 156 units left', type: 'warning' },
  { drug: 'Ciprofloxacin 500mg', detail: 'Low: 62 units left', type: 'warning' },
];

export const PharmacyManagement: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Pharmacy Management</h1>
          <p className="text-slate-500 text-sm mt-1">General Hospital Pharmacy · 14 prescriptions pending</p>
        </div>
        <div className="flex gap-3">
          <button className="btn-secondary flex items-center gap-2"><Package size={14} /> Order Stock</button>
          <button className="btn-primary flex items-center gap-2"><Plus size={14} /> New Dispense</button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Pending Dispense', value: '14', sub: 'Awaiting preparation', Icon: Clock, iconBg: 'bg-amber-100', iconColor: 'text-amber-600' },
          { label: 'Dispensed Today', value: '62', sub: 'Completed prescriptions', Icon: CheckCircle, iconBg: 'bg-green-100', iconColor: 'text-green-600' },
          { label: 'Low Stock Alerts', value: '7', sub: 'Below threshold', Icon: AlertTriangle, iconBg: 'bg-red-100', iconColor: 'text-red-500' },
          { label: "Today's Revenue", value: '₦184K', sub: 'Target: ₦170K · 108%', Icon: DollarSign, iconBg: 'bg-blue-100', iconColor: 'text-blue-600' },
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

      {/* Prescription Queue */}
      <div className="section-card">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-bold text-slate-900 text-lg">Prescription Queue</h2>
          <span className="badge badge-amber px-3 py-1.5">14 Pending</span>
        </div>
        <div className="space-y-0 divide-y divide-slate-50">
          {prescriptions.map((rx, i) => (
            <div key={i} className="py-4 flex items-start justify-between hover:bg-slate-50 -mx-6 px-6 transition-colors">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <p className="font-bold text-slate-900">{rx.patient}</p>
                  <span className={`badge ${rx.priorityBadge}`}>{rx.priority}</span>
                </div>
                <p className="text-xs text-slate-400 mb-1">{rx.rx} · {rx.doctor}</p>
                <p className="text-sm text-slate-600">{rx.meds}</p>
                <p className="text-xs text-slate-400 mt-1">{rx.time}</p>
              </div>
              <button className="text-blue-600 text-sm font-semibold hover:underline whitespace-nowrap ml-4">Prepare →</button>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Inventory */}
        <div className="section-card">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-slate-900 text-lg">Inventory</h2>
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input className="input-field pl-8 w-36 py-2 text-sm" placeholder="Search drugs..." />
            </div>
          </div>
          <table className="w-full">
            <thead><tr>
              <th className="table-th pr-4">Drug</th>
              <th className="table-th pr-4">Stock</th>
              <th className="table-th">Status</th>
            </tr></thead>
            <tbody>
              {inventory.map(({ drug, stock, status, badge }) => (
                <tr key={drug} className="hover:bg-slate-50">
                  <td className="table-td pr-4 font-medium text-slate-700">{drug}</td>
                  <td className="table-td pr-4 font-semibold">{stock.toLocaleString()}</td>
                  <td className="table-td"><span className={`badge ${badge}`}>{status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-6">
          {/* Revenue Chart */}
          <div className="section-card">
            <h2 className="font-bold text-slate-900 text-lg mb-5">Monthly Revenue</h2>
            <ResponsiveContainer width="100%" height={160}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₦${v}K`} />
                <Tooltip formatter={(v: any) => [`₦${v}K`, 'Revenue']} contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12 }} />
                <Line type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={2.5} dot={{ fill: '#2563eb', r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Stock Alerts */}
          <div className="section-card">
            <h2 className="font-bold text-slate-900 text-lg mb-4">Stock Alerts</h2>
            <div className="space-y-3">
              {stockAlerts.map(({ drug, detail, type }) => (
                <div key={drug} className={`flex items-center gap-3 p-4 rounded-2xl border ${type === 'critical' ? 'bg-red-50 border-red-100' : 'bg-amber-50 border-amber-100'}`}>
                  <AlertTriangle size={16} className={type === 'critical' ? 'text-red-500' : 'text-amber-500'} />
                  <div className="flex-1">
                    <p className={`font-semibold text-sm ${type === 'critical' ? 'text-red-700' : 'text-amber-700'}`}>{drug}</p>
                    <p className={`text-xs ${type === 'critical' ? 'text-red-500' : 'text-amber-600'}`}>{detail}</p>
                  </div>
                  <button className="text-blue-600 text-sm font-semibold hover:underline">Order</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
