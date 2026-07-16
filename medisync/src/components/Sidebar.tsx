import React from 'react';
import { Screen } from '../types';
import {
  Globe, Layers, Heart, Calendar, Stethoscope, FileText,
  Activity, Pill, Video, BarChart2, Users, DollarSign,
  Settings, ChevronLeft, ChevronRight
} from 'lucide-react';

interface SidebarProps {
  active: Screen;
  onNavigate: (s: Screen) => void;
  collapsed: boolean;
  onToggle: () => void;
}

const groups = [
  {
    label: 'OVERVIEW',
    items: [
      { label: 'Landing Page', screen: 'landing' as Screen, Icon: Globe },
      { label: 'Command Center', screen: 'command-center' as Screen, Icon: Layers },
    ],
  },
  {
    label: 'PATIENT PORTAL',
    items: [
      { label: 'Patient Dashboard', screen: 'patient-dashboard' as Screen, Icon: Heart },
      { label: 'Appointments', screen: 'appointments' as Screen, Icon: Calendar },
    ],
  },
  {
    label: 'CLINICAL',
    items: [
      { label: 'Doctor Workspace', screen: 'doctor-workspace' as Screen, Icon: Stethoscope },
      { label: 'Medical Records', screen: 'medical-records' as Screen, Icon: FileText },
      { label: 'Laboratory', screen: 'laboratory' as Screen, Icon: Activity },
      { label: 'Pharmacy', screen: 'pharmacy' as Screen, Icon: Pill },
      { label: 'Telemedicine', screen: 'telemedicine' as Screen, Icon: Video },
    ],
  },
  {
    label: 'ADMINISTRATION',
    items: [
      { label: 'Analytics', screen: 'analytics' as Screen, Icon: BarChart2 },
      { label: 'Nurse Station', screen: 'nurse-station' as Screen, Icon: Users },
      { label: 'Billing & Insurance', screen: 'billing' as Screen, Icon: DollarSign },
    ],
  },
];

export const Sidebar: React.FC<SidebarProps> = ({ active, onNavigate, collapsed, onToggle }) => {
  return (
    <aside className={`${collapsed ? 'w-16' : 'w-64'} flex-shrink-0 bg-white border-r border-slate-100 flex flex-col h-screen sticky top-0 transition-all duration-300 z-30`}>
      <div className="flex items-center justify-between px-4 py-5 border-b border-slate-100">
        {!collapsed && (
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
              <Heart size={18} className="text-white fill-white" />
            </div>
            <div>
              <div className="font-bold text-slate-900 text-sm leading-none">MediSync</div>
              <div className="text-xs text-slate-500 mt-0.5">Healthcare Platform</div>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center mx-auto">
            <Heart size={18} className="text-white fill-white" />
          </div>
        )}
        <button onClick={onToggle} className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors ml-auto">
          {collapsed ? <ChevronRight size={14} className="text-slate-500" /> : <ChevronLeft size={14} className="text-slate-500" />}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {groups.map((group) => (
          <div key={group.label}>
            {!collapsed && (
              <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1.5 px-2">{group.label}</p>
            )}
            <div className="space-y-0.5">
              {group.items.map(({ label, screen, Icon }) => (
                <button
                  key={screen}
                  onClick={() => onNavigate(screen)}
                  className={`sidebar-link w-full ${active === screen ? 'active' : ''} ${collapsed ? 'justify-center px-0' : ''}`}
                  title={collapsed ? label : undefined}
                >
                  <Icon size={18} className="flex-shrink-0" />
                  {!collapsed && <span>{label}</span>}
                </button>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {!collapsed && (
        <div className="px-3 pb-4">
          <button className="sidebar-link w-full">
            <Settings size={18} />
            <span>Settings</span>
          </button>
        </div>
      )}
    </aside>
  );
};
