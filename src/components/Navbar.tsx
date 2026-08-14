import React, { useState } from 'react';
import { useCRMStore } from '../store/crmStore';
import { Bell, History, Check, Trash, Menu, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  isSidebarOpen: boolean;
  onToggleAuditLogs: () => void;
  onToggleSidebar: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isSidebarOpen, onToggleAuditLogs, onToggleSidebar }) => {
  const {
    activeTab,
    currentUser,
    notifications,
    markNotificationAsRead,
    clearNotifications,
    isSyncing,
    currentTheme,
    setTheme
  } = useCRMStore();

  const [showNotifications, setShowNotifications] = useState(false);

  const unreadCount = notifications.filter(n => !n.is_read).length;

  // Page title driven by the active sidebar tab
  const getPageTitle = () => {
    switch (activeTab) {
      case 'DIRECT_PLACEMENT':
        return 'Direct Placement';
      case 'REPORTS':
        return 'Reports';
      case 'BACKUP':
        return 'Backup';
      default:
        return 'Dashboard';
    }
  };

  const isDarkMode = currentTheme === 'command';

  return (
    <header className={`sticky top-0 z-30 w-full border-b transition-all backdrop-blur-xl shadow-[0_14px_26px_rgba(15,23,42,0.12)] border-[#d7c7af] dark:border-slate-700 bg-[linear-gradient(90deg,rgba(10,24,26,0.98),rgba(8,92,84,0.96),rgba(22,36,49,0.96))] dark:bg-gradient-to-r dark:from-slate-900 dark:via-slate-800 dark:to-slate-900`}>
      <div className="flex h-16 items-center justify-between px-4 sm:px-6">
        
        {/* Left Side: Sidebar toggle + Page title */}
        <div className="flex items-center gap-3">
          {!isSidebarOpen && (
            <button
              onClick={onToggleSidebar}
              className={`rounded-xl border p-2 transition-all shadow-sm ${
                isDarkMode
                  ? 'border-slate-600 bg-slate-800/80 text-slate-100 hover:bg-slate-700/80'
                  : 'border-white/15 bg-white/10 text-white/90 hover:bg-white/15 hover:text-white'
              }`}
              title="Toggle menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          )}
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-emerald-300 via-amber-300 to-cyan-300 shadow-[0_0_18px_rgba(62,202,173,0.9)]" />
            <span className={`text-lg font-bold tracking-tight drop-shadow-[0_1px_0_rgba(0,0,0,0.15)] ${isDarkMode ? 'text-white' : 'text-white'}`}>
              {getPageTitle()}
            </span>
          </div>
          {isSyncing && (
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 animate-pulse border border-amber-200 dark:border-amber-900/50">
              Syncing...
            </span>
          )}
        </div>

        {/* Right Side: Quick Actions & Profile */}
        <div className="flex items-center space-x-3">
          
          {/* Audit Logs Sidebar Toggle */}
          <button
            onClick={onToggleAuditLogs}
            className={`relative rounded-full p-2 transition-all ${
              isDarkMode
                ? 'text-slate-200 hover:bg-slate-700/70 hover:text-white'
                : 'text-white/80 hover:bg-white/10 hover:text-white'
            }`}
            title="System Change Logs"
          >
            <History className="h-5 w-5" />
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className={`relative rounded-full p-2 transition-all ${
                isDarkMode
                  ? 'text-slate-200 hover:bg-slate-700/70 hover:text-white'
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
              title="Notifications"
            >
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-orange opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent-orange"></span>
                </span>
              )}
            </button>

            {/* Notification Menu */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 rounded-xl border border-border-primary bg-bg-card p-4 shadow-xl text-text-primary text-left z-50 fade-in">
                <div className="flex items-center justify-between border-b border-border-secondary pb-2 mb-2">
                  <h4 className="font-semibold text-xs uppercase tracking-wider text-text-secondary">Notifications</h4>
                  {notifications.length > 0 && (
                    <button
                      onClick={clearNotifications}
                      className="text-[10px] text-red-500 hover:underline flex items-center gap-1"
                    >
                      <Trash className="h-3 w-3" /> Clear all
                    </button>
                  )}
                </div>

                <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
                  {notifications.length === 0 ? (
                    <div className="text-center py-4 text-xs text-text-muted">No notifications.</div>
                  ) : (
                    notifications.map(notif => (
                      <div
                        key={notif.id}
                        className={`p-2.5 rounded-lg border text-xs relative transition-all ${
                          notif.is_read
                            ? 'border-border-secondary bg-bg-card/50 opacity-60'
                            : notif.type === 'error'
                            ? 'border-red-200 bg-red-50/50 dark:border-red-900/50 dark:bg-red-950/20'
                            : notif.type === 'warning'
                            ? 'border-amber-200 bg-amber-50/50 dark:border-amber-900/50 dark:bg-amber-950/20'
                            : 'border-blue-200 bg-blue-50/50 dark:border-blue-900/50 dark:bg-blue-950/20'
                        }`}
                      >
                        <div className="font-semibold pr-4">{notif.title}</div>
                        <div className="text-text-secondary mt-0.5 text-[11px] leading-relaxed">{notif.message}</div>
                        <div className="text-[9px] text-text-muted mt-1">
                          {new Date(notif.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                        
                        {!notif.is_read && (
                          <button
                            onClick={() => markNotificationAsRead(notif.id)}
                            className="absolute top-2 right-2 p-0.5 hover:bg-bg-hover rounded text-text-muted hover:text-text-primary"
                            title="Mark as read"
                          >
                            <Check className="h-3 w-3" />
                          </button>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Profile display */}
          <div className={`flex items-center gap-2 rounded-full border px-2 py-1.5 pr-3 shadow-[0_6px_14px_rgba(0,0,0,0.10)] backdrop-blur-sm ${
            isDarkMode
              ? 'border-slate-600 bg-slate-800/85'
              : 'border-white/15 bg-white/10'
          }`}>
            <img
              src={currentUser.avatar}
              alt={currentUser.full_name}
              className="h-8 w-8 rounded-full object-cover ring-2 ring-white/30"
            />
            <div className="hidden min-w-0 sm:block">
              <div className="truncate text-[11px] font-semibold text-white">{currentUser.full_name}</div>
              <div className="truncate text-[9px] uppercase tracking-[0.18em] text-[#dfeae8]">{currentUser.designation}</div>
            </div>
          </div>

          <button
            onClick={() => setTheme(currentTheme === 'sunny' ? 'command' : 'sunny')}
            className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] transition-all shadow-sm ${
              isDarkMode
                ? 'border-slate-600 bg-slate-800 text-slate-100 hover:bg-slate-700'
                : 'border-white/15 bg-white/10 text-white hover:bg-white/15'
            }`}
            title="Toggle dark mode"
          >
            {isDarkMode ? <Sun className="h-3.5 w-3.5 text-amber-400" /> : <Moon className="h-3.5 w-3.5 text-sky-400" />}
            {isDarkMode ? 'Light' : 'Dark'}
          </button>

        </div>
      </div>
    </header>
  );
};
