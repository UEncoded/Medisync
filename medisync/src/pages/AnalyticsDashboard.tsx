import React from 'react';
import { TrendingUp, DollarSign, Clock, Star, Download } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

const patientData = [
  { month: 'Jan', patients: 3100 }, { month: 'Feb', patients: 3250 }, { month: 'Mar', patients: 3080 },
  { month: 'Apr', patients: 3400 }, { month: 'May', patients: 3500 }, { month: 'Jun', patients: 3420 },
];

const revenueData = [
  { month: 'Jan', revenue: 2.85 }, { month: 'Feb', revenue: 3.1 }, { month: 'Mar', revenue: 2.95 },
  { month: 'Apr', revenue: 3.3 }, { month: 'May', revenue: 3.65 }, { month: 'Jun', revenue: 3.72 },
];

const bedOccData = [
  { ward: 'ICU', pct: 96 }, { ward: 'General', pct: 78 }, { ward: 'Pediatric', pct: 52 },
  { ward: 'Surgery', pct: 88 }, { ward: 'Emergency', pct: 72 },
];

const waitTimeData = [
  { day: 'Mon', min: 18 }, { day: 'Tue', min: 25 }, { day: 'Wed', min: 15 },
  { day: 'Thu', min: 32 }, { day: 'Fri', min: 28 }, { day: 'Sat', min: 11 }, { day: 'Sun', min: 9 },
];

const diagnosisData = [
  { name: 'Hypertension', value: 28, color: '#2563eb' },
  { name: 'Diabetes', value: 22, color: '#10b981' },
  { name: 'Infections', value: 18, color: '#f59e0b' },
  { name: 'Cardiac', value: 15, color: '#8b5cf6' },
  { name: 'Other', value: 17, color: '#ef4444' },
];

export const AnalyticsDashboard: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Healthcare Analytics</h1>
          <p className="text-slate-500 text-sm mt-1">Executive dashboard · June 2025</p>
        </div>
        <div className="flex gap-3">
          <select className="input-field w-40 py-2 text-sm"><option>This Quarter</option><option>This Month</option><option>YTD</option></select>
          <button className="btn-secondary flex items-center gap-2"><Download size={14} /> Export Report</button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Patient Growth', value: '+18.4%', sub: 'vs. last quarter', trend: 'Exceeding forecast', Icon: TrendingUp, iconBg: 'bg-green-100', iconColor: 'text-green-600', trendColor: 'text-green-600' },
          { label: 'Hospital Revenue', value: '₦21.4M', sub: 'Q2 2025', trend: '+12.8% vs Q1', Icon: DollarSign, iconBg: 'bg-blue-100', iconColor: 'text-blue-600', trendColor: 'text-green-600' },
          { label: 'Avg. Wait Time', value: '18 min', sub: 'Down from 28 min', trend: '-35% improvement', Icon: Clock, iconBg: 'bg-teal-100', iconColor: 'text-teal-600', trendColor: 'text-green-600' },
          { label: 'Patient Satisfaction', value: '4.7 / 5.0', sub: '386 responses', trend: '+0.4 pts this quarter', Icon: Star, iconBg: 'bg-amber-100', iconColor: 'text-amber-600', trendColor: 'text-green-600' },
        ].map(({ label, value, sub, trend, Icon, iconBg, iconColor, trendColor }) => (
          <div key={label} className="metric-card">
            <div className="flex items-start justify-between mb-3">
              <p className="text-sm text-slate-500">{label}</p>
              <div className={`w-10 h-10 ${iconBg} rounded-xl flex items-center justify-center`}><Icon size={18} className={iconColor} /></div>
            </div>
            <p className="text-2xl font-bold text-slate-900 mb-1">{value}</p>
            <p className="text-xs text-slate-400 mb-2">{sub}</p>
            <p className={`text-xs font-semibold ${trendColor}`}>↗ {trend}</p>
          </div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="section-card">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-slate-900 text-lg">Patient Volume</h2>
            <span className="badge badge-green">+18.4%</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={patientData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12 }} />
              <Line type="monotone" dataKey="patients" stroke="#0f8c6e" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="section-card">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-slate-900 text-lg">Revenue vs Target</h2>
            <span className="badge badge-blue">On Track</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={revenueData} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₦${v}M`} />
              <Tooltip formatter={(v: any) => [`₦${v}M`, 'Revenue']} contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12 }} />
              <Bar dataKey="revenue" fill="#bfdbfe" radius={[6, 6, 0, 0]}>
                {revenueData.map((_, i) => (
                  <Cell key={i} fill={i === revenueData.length - 1 ? '#2563eb' : '#bfdbfe'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="section-card">
          <h2 className="font-bold text-slate-900 text-lg mb-5">Bed Occupancy by Ward</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={bedOccData} layout="vertical" barSize={18}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
              <YAxis dataKey="ward" type="category" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} width={70} />
              <Tooltip formatter={(v: any) => [`${v}%`, 'Occupancy']} contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12 }} />
              <Bar dataKey="pct" fill="#0f8c6e" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="section-card">
          <h2 className="font-bold text-slate-900 text-lg mb-5">Avg. Wait Time (7 Days)</h2>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={waitTimeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}m`} />
              <Tooltip formatter={(v: any) => [`${v} min`, 'Wait time']} contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12 }} />
              <Line type="monotone" dataKey="min" stroke="#f59e0b" strokeWidth={2.5} dot={{ fill: '#f59e0b', r: 5 }} activeDot={{ r: 7 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Diagnosis Distribution */}
      <div className="section-card">
        <h2 className="font-bold text-slate-900 text-lg mb-5">Diagnosis Distribution</h2>
        <div className="flex flex-col sm:flex-row items-center gap-8">
          <PieChart width={200} height={200}>
            <Pie data={diagnosisData} cx={95} cy={95} innerRadius={55} outerRadius={90} paddingAngle={3} dataKey="value">
              {diagnosisData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
            </Pie>
          </PieChart>
          <div className="flex-1 space-y-3">
            {diagnosisData.map(({ name, value, color }) => (
              <div key={name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: color }} />
                  <span className="text-sm text-slate-700">{name}</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${value}%`, background: color }} />
                  </div>
                  <span className="text-sm font-bold text-slate-900 w-10 text-right">{value}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
