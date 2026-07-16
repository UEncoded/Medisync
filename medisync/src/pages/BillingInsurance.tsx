import React from 'react';
import { FileText, CheckCircle, Clock, Shield, Download, Plus, Search, Eye } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const invoices = [
  { id: 'INV-2025-0841', patient: 'James Okafor', date: 'Jun 25', amount: '₦84,500', method: 'Insurance (NHIS)', status: 'Processing', badge: 'badge-blue' },
  { id: 'INV-2025-0840', patient: 'Fatima Al-Hassan', date: 'Jun 24', amount: '₦42,500', method: 'Self-Pay', status: 'Outstanding', badge: 'badge-amber' },
  { id: 'INV-2025-0839', patient: 'Mrs. F. Adebayo', date: 'Jun 24', amount: '₦126,000', method: 'Insurance (AXA)', status: 'Approved', badge: 'badge-teal' },
  { id: 'INV-2025-0838', patient: 'Ngozi Eze', date: 'Jun 23', amount: '₦18,000', method: 'Self-Pay', status: 'Paid', badge: 'badge-green' },
  { id: 'INV-2025-0837', patient: 'Chukwu Dike', date: 'Jun 23', amount: '₦64,200', method: 'Insurance (Leadway)', status: 'Paid', badge: 'badge-green' },
  { id: 'INV-2025-0836', patient: 'Peter Nwofor', date: 'Jun 22', amount: '₦218,000', method: 'Insurance (NHIS)', status: 'Processing', badge: 'badge-blue' },
  { id: 'INV-2025-0835', patient: 'Grace Obi', date: 'Jun 21', amount: '₦32,000', method: 'Self-Pay', status: 'Overdue', badge: 'badge-red' },
];

const insuranceClaims = [
  { provider: 'NHIS', claims: '12 claims', amount: '₦1.24M', pct: 91 },
  { provider: 'AXA Mansard', claims: '8 claims', amount: '₦980K', pct: 94 },
  { provider: 'Leadway Assurance', claims: '11 claims', amount: '₦862K', pct: 86 },
  { provider: 'Hygeia HMO', claims: '7 claims', amount: '₦758K', pct: 89 },
];

const paymentMethods = [
  { name: 'Insurance', value: 45, color: '#2563eb' },
  { name: 'Self-Pay', value: 30, color: '#10b981' },
  { name: 'Corporate', value: 15, color: '#f59e0b' },
  { name: 'Credit', value: 10, color: '#8b5cf6' },
];

export const BillingInsurance: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Billing & Insurance</h1>
          <p className="text-slate-500 text-sm mt-1">Financial management · June 2025</p>
        </div>
        <div className="flex gap-3">
          <button className="btn-secondary flex items-center gap-2"><Download size={14} /> Export</button>
          <button className="btn-primary flex items-center gap-2"><Plus size={14} /> New Invoice</button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Invoiced', value: '₦8.47M', sub: 'June 2025', trend: '+14% vs May', Icon: FileText, iconBg: 'bg-blue-100', iconColor: 'text-blue-600' },
          { label: 'Collected', value: '₦6.12M', sub: '72.3% collection rate', trend: 'On track', Icon: CheckCircle, iconBg: 'bg-green-100', iconColor: 'text-green-600' },
          { label: 'Outstanding', value: '₦2.35M', sub: '124 pending invoices', trend: 'Review needed', Icon: Clock, iconBg: 'bg-amber-100', iconColor: 'text-amber-600' },
          { label: 'Insurance Claims', value: '₦3.84M', sub: '38 claims active', trend: '89% approval rate', Icon: Shield, iconBg: 'bg-teal-100', iconColor: 'text-teal-600' },
        ].map(({ label, value, sub, trend, Icon, iconBg, iconColor }) => (
          <div key={label} className="metric-card">
            <div className="flex items-start justify-between mb-3">
              <p className="text-sm text-slate-500">{label}</p>
              <div className={`w-10 h-10 ${iconBg} rounded-xl flex items-center justify-center`}><Icon size={18} className={iconColor} /></div>
            </div>
            <p className="text-2xl font-bold text-slate-900 mb-1">{value}</p>
            <p className="text-xs text-slate-400 mb-1">{sub}</p>
            <p className="text-xs font-semibold text-green-600">↗ {trend}</p>
          </div>
        ))}
      </div>

      {/* Recent Invoices */}
      <div className="section-card">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-bold text-slate-900 text-lg">Recent Invoices</h2>
          <div className="flex gap-3">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input className="input-field pl-8 w-44 py-2 text-sm" placeholder="Search invoices..." />
            </div>
            <select className="input-field w-36 py-2 text-sm">
              <option>All Status</option>
              <option>Paid</option>
              <option>Outstanding</option>
              <option>Overdue</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead><tr>
              {['Invoice #', 'Patient', 'Date', 'Amount', 'Method', 'Status', ''].map(h => (
                <th key={h} className="table-th pr-4">{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-50">
                  <td className="table-td pr-4 font-mono text-xs text-slate-500">{inv.id}</td>
                  <td className="table-td pr-4 font-bold text-slate-900">{inv.patient}</td>
                  <td className="table-td pr-4 text-slate-500">{inv.date}</td>
                  <td className="table-td pr-4 font-bold">{inv.amount}</td>
                  <td className="table-td pr-4 text-sm text-slate-500">{inv.method}</td>
                  <td className="table-td pr-4"><span className={`badge ${inv.badge}`}>{inv.status}</span></td>
                  <td className="table-td"><button className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors"><Eye size={15} className="text-slate-400" /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Insurance Claims */}
        <div className="section-card">
          <h2 className="font-bold text-slate-900 text-lg mb-5">Insurance Claims</h2>
          <div className="space-y-5">
            {insuranceClaims.map(({ provider, claims, amount, pct }) => (
              <div key={provider}>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">{provider}</p>
                    <p className="text-xs text-slate-400">{claims} · {amount}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-green-600">{pct}%</span>
                    <span className="text-xs text-slate-400">Approval Rate</span>
                  </div>
                </div>
                <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-teal-500 rounded-full transition-all" style={{ width: `${pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Methods */}
        <div className="section-card">
          <h2 className="font-bold text-slate-900 text-lg mb-5">Payment Methods</h2>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <ResponsiveContainer width={160} height={160}>
              <PieChart>
                <Pie data={paymentMethods} cx={75} cy={75} outerRadius={70} innerRadius={40} dataKey="value" paddingAngle={3}>
                  {paymentMethods.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(v: any) => [`${v}%`, '']} contentStyle={{ borderRadius: 12, border: 'none', fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-3">
              {paymentMethods.map(({ name, value, color }) => (
                <div key={name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: color }} />
                    <span className="text-sm text-slate-700">{name}</span>
                  </div>
                  <span className="text-sm font-bold text-slate-900">{value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
