import React, { useState } from 'react';
import { Screen } from './types';
import { Sidebar } from './components/Sidebar';
import { LandingPage } from './pages/LandingPage';
import { CommandCenter } from './pages/CommandCenter';
import { PatientDashboard } from './pages/PatientDashboard';
import { AppointmentsPage } from './pages/AppointmentsPage';
import { DoctorWorkspace } from './pages/DoctorWorkspace';
import { MedicalRecords } from './pages/MedicalRecords';
import { LaboratoryDashboard } from './pages/LaboratoryDashboard';
import { PharmacyManagement } from './pages/PharmacyManagement';
import { TelemedicinePage } from './pages/TelemedicinePage';
import { AnalyticsDashboard } from './pages/AnalyticsDashboard';
import { NurseStation } from './pages/NurseStation';
import { BillingInsurance } from './pages/BillingInsurance';
import { Menu } from 'lucide-react';

export default function App() {
  const [screen, setScreen] = useState<Screen>('landing');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const navigate = (s: Screen) => {
    setScreen(s);
    setMobileSidebarOpen(false);
  };

  if (screen === 'landing') {
    return <LandingPage onNavigate={navigate} />;
  }

  const renderPage = () => {
    switch (screen) {
      case 'command-center': return <CommandCenter />;
      case 'patient-dashboard': return <PatientDashboard />;
      case 'appointments': return <AppointmentsPage />;
      case 'doctor-workspace': return <DoctorWorkspace />;
      case 'medical-records': return <MedicalRecords />;
      case 'laboratory': return <LaboratoryDashboard />;
      case 'pharmacy': return <PharmacyManagement />;
      case 'telemedicine': return <TelemedicinePage />;
      case 'analytics': return <AnalyticsDashboard />;
      case 'nurse-station': return <NurseStation />;
      case 'billing': return <BillingInsurance />;
      default: return null;
    }
  };

  const isFullHeight = screen === 'telemedicine' || screen === 'doctor-workspace';

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/40 md:hidden" onClick={() => setMobileSidebarOpen(false)} />
      )}
      <div className={`fixed inset-y-0 left-0 z-50 md:static md:z-auto transition-transform duration-300 ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <Sidebar active={screen} onNavigate={navigate} collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      </div>
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="md:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-slate-100 sticky top-0 z-30">
          <button onClick={() => setMobileSidebarOpen(true)} className="p-2 hover:bg-slate-100 rounded-lg">
            <Menu size={20} className="text-slate-700" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-xs font-bold">M</span>
            </div>
            <span className="font-bold text-slate-900 text-sm">MediSync</span>
          </div>
          <div className="w-9" />
        </div>
        <main className={`flex-1 ${isFullHeight ? 'overflow-hidden' : 'overflow-y-auto'}`}>
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
