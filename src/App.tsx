import React, { useState, useEffect } from 'react';
import { useCRMStore } from './store/crmStore';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { DevControlPanel } from './components/DevControlPanel';
import { AuditLogsDrawer } from './components/AuditLogsDrawer';
import { Dashboard } from './components/Dashboard';
import { DirectPlacement } from './components/DirectPlacement';
import { Reports } from './components/Reports';
import { BackupCenter } from './components/BackupCenter';
import { PublicForms } from './components/PublicForms';
import { Eye, Shield, Globe } from 'lucide-react';

const App: React.FC = () => {
  const { activeTab } = useCRMStore();
  const [isAuditLogsOpen, setIsAuditLogsOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [viewMode, setViewMode] = useState<'ADMIN' | 'PUBLIC'>('ADMIN');

  // Keep a single premium executive theme across the app and sync it to the document root.
  useEffect(() => {
    const htmlElement = document.documentElement;
    htmlElement.classList.toggle('dark', viewMode === 'ADMIN' ? useCRMStore.getState().currentTheme === 'command' : false);
  }, [viewMode]);

  useEffect(() => {
    const htmlElement = document.documentElement;
    htmlElement.classList.toggle('dark', useCRMStore.getState().currentTheme === 'command');
  }, [useCRMStore((state) => state.currentTheme)]);

  const renderActiveView = () => {
    if (viewMode === 'PUBLIC') {
      return (
        <PublicForms
          onBackToDashboard={() => {
            setViewMode('ADMIN');
            setIsSidebarOpen(true);
            useCRMStore.getState().setActiveTab('DASHBOARD');
          }}
        />
      );
    }

    switch (activeTab) {
      case 'DASHBOARD':
        return <Dashboard />;
      case 'DIRECT_PLACEMENT':
        return <DirectPlacement />;
      case 'REPORTS':
        return <Reports />;
      case 'BACKUP':
        return <BackupCenter />;
      default:
        return <Dashboard />;
    }
  };

  const sidebarShown = viewMode === 'ADMIN' && isSidebarOpen;

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary transition-all">

      {/* Left Sidebar Navigation (Admin only) */}
      {viewMode === 'ADMIN' && (
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          onToggleAuditLogs={() => setIsAuditLogsOpen(!isAuditLogsOpen)}
        />
      )}

      {/* Right Column: Banner + Topbar + Content — shifts right on desktop when sidebar is open */}
      <div
        className={`flex min-h-screen min-w-0 flex-col pb-24 transition-[margin] duration-300 ease-in-out ${
          sidebarShown ? 'lg:ml-64' : 'lg:ml-0'
        }`}
      >

        {/* 1. Presentation Mode Quick Switcher Header Banner */}
        <div className="w-full border-b border-[#1d2430]/10 bg-[linear-gradient(90deg,#0f172a_0%,#0d5d57_35%,#d4a84a_100%)] px-6 py-2.5 text-xs font-semibold text-[#f4f3ee] shadow-[0_12px_28px_rgba(15,23,42,0.14)]">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 sm:flex-row">
            <div className="flex items-center gap-2 text-[#f7f2ea]">
              <Eye className="h-4 w-4 text-[#f6d787] animate-pulse" />
              <span className="font-bold uppercase tracking-[0.18em] text-[#f8f5ee]">Executive View</span>
              <span className="text-[#e8f1ee]">Optimized for leadership decisions and placement oversight.</span>
            </div>

            <div className="flex rounded-xl border border-white/10 bg-white/10 p-0.5 shadow-sm backdrop-blur-sm">
              <button
                onClick={() => setViewMode('ADMIN')}
                className={`flex items-center gap-1 rounded-lg px-3 py-1.5 uppercase tracking-[0.14em] text-[10px] font-bold transition-all ${
                  viewMode === 'ADMIN'
                    ? 'bg-[#f4d796] text-[#111827] shadow-sm'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                <Shield className="h-3 w-3" />
                Admin View
              </button>

              <button
                onClick={() => setViewMode('PUBLIC')}
                className={`flex items-center gap-1 rounded-lg px-3 py-1.5 uppercase tracking-[0.14em] text-[10px] font-bold transition-all ${
                  viewMode === 'PUBLIC'
                    ? 'bg-white text-[#0f172a] shadow-sm'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                <Globe className="h-3 w-3" />
                Student Portal
              </button>
            </div>
          </div>
        </div>

        {/* 2. Admin Topbar */}
        {viewMode === 'ADMIN' && (
          <Navbar
            isSidebarOpen={isSidebarOpen}
            onToggleAuditLogs={() => setIsAuditLogsOpen(!isAuditLogsOpen)}
            onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          />
        )}

        {/* 3. Main Interface Viewport */}
        <main className="w-full max-w-7xl mx-auto py-2 px-2 sm:px-4">
          {renderActiveView()}
        </main>
      </div>

      {/* 4. Slide-out Audit Logs Sidebar Drawer */}
      <AuditLogsDrawer isOpen={isAuditLogsOpen} onClose={() => setIsAuditLogsOpen(false)} />

      {/* 5. Floating Dev Toggle Settings Widget */}
      <DevControlPanel />

    </div>
  );
};

export default App;
