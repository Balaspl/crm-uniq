import React, { useRef, useState } from 'react';
import { useCRMStore } from '../store/crmStore';
import {
  LayoutDashboard,
  UserCheck,
  BarChart3,
  DatabaseBackup,
  History,
  X,
  LogOut,
  PencilLine,
  Check,
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onToggleAuditLogs: () => void;
}

const NAV_ITEMS = [
  { key: 'DASHBOARD', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'DIRECT_PLACEMENT', label: 'Direct Placement', icon: UserCheck },
  { key: 'REPORTS', label: 'Reports', icon: BarChart3 },
  { key: 'BACKUP', label: 'Backup', icon: DatabaseBackup },
] as const;

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, onToggleAuditLogs }) => {
  const { activeTab, setActiveTab, currentUser, setUserRole, updateCurrentUser } = useCRMStore();
  const [isProfileEditorOpen, setIsProfileEditorOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [profileForm, setProfileForm] = useState({
    full_name: currentUser.full_name,
    email: currentUser.email,
    phone: currentUser.phone,
    designation: currentUser.designation,
    location: currentUser.location,
    avatar: currentUser.avatar,
  });

  React.useEffect(() => {
    setProfileForm({
      full_name: currentUser.full_name,
      email: currentUser.email,
      phone: currentUser.phone,
      designation: currentUser.designation,
      location: currentUser.location,
      avatar: currentUser.avatar,
    });
  }, [currentUser]);

  const handleNavClick = (tab: typeof NAV_ITEMS[number]['key']) => {
    setActiveTab(tab);
    // Auto-close on small screens after picking a page, keep it open on desktop
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  // No backend auth exists in this demo — "logout" resets back to the
  // default Super Admin presenter identity, same as a fresh page load.
  const handleLogout = () => {
    const confirmed = window.confirm('Log out and return to the default demo identity?');
    if (confirmed) {
      setUserRole('SUPER_ADMIN', null);
      setActiveTab('DASHBOARD');
    }
  };

  const handleProfileImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please upload a valid image file.');
      return;
    }

    if (file.size > 6 * 1024 * 1024) {
      alert('Image must be 6MB or smaller.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result === 'string') {
        setProfileForm((prev) => ({ ...prev, avatar: result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleProfileSave = () => {
    updateCurrentUser({
      full_name: profileForm.full_name,
      email: profileForm.email,
      phone: profileForm.phone,
      designation: profileForm.designation,
      location: profileForm.location,
      avatar: profileForm.avatar,
    });
    setIsProfileEditorOpen(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <>
      {/* Mobile-only backdrop so tapping outside closes the drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-border-primary bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(244,236,228,0.97))] dark:bg-[linear-gradient(180deg,rgba(15,23,42,0.98),rgba(11,18,32,0.98))] dark:border-slate-700 text-text-primary shadow-[8px_0_30px_rgba(15,23,42,0.08)] dark:shadow-[8px_0_30px_rgba(0,0,0,0.35)] transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between gap-2 border-b border-border-primary bg-[linear-gradient(90deg,rgba(19,122,109,0.08),rgba(212,168,74,0.07),transparent)] dark:bg-[linear-gradient(90deg,rgba(110,231,183,0.10),rgba(212,168,74,0.10),transparent)] px-5 py-5">
          <div className="flex flex-col items-start gap-1">
            <div className="flex items-center gap-1 text-[22px] font-black leading-none tracking-[-0.18em] text-[#111827] dark:text-white">
              <span>u</span>
              <span className="mb-1 inline-block h-2.5 w-2.5 rounded-full bg-[#3b82f6]" />
              <span>n</span>
              <span className="mb-1 inline-block h-2.5 w-2.5 rounded-full bg-[#22c55e]" />
              <span>i</span>
              <span className="mb-1 inline-block h-2.5 w-2.5 rounded-full bg-[#ef4444]" />
              <span>q</span>
            </div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-black dark:text-slate-200">Uniq Placement Payment System</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-text-secondary hover:bg-bg-hover hover:text-text-primary"
            title="Hide sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Nav items */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {NAV_ITEMS.map(({ key, label, icon: Icon }) => {
            const isActive = activeTab === key;
            return (
              <button
                key={key}
                onClick={() => handleNavClick(key)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? 'border border-[#137a6d]/20 bg-[#137a6d]/8 text-text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]'
                    : 'text-text-secondary hover:bg-bg-hover hover:text-text-primary'
                }`}
              >
                <Icon className="h-4.5 w-4.5 shrink-0" />
                {label}
              </button>
            );
          })}

          <div className="my-3 border-t border-border-primary" />

          <button
            onClick={onToggleAuditLogs}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-text-secondary transition-all hover:bg-bg-hover hover:text-text-primary"
          >
            <History className="h-4.5 w-4.5 shrink-0" />
            Audit Logs
          </button>

        </nav>

        {/* Footer: current user + logout */}
        <div className="border-t border-border-primary px-3 py-3">
          <div className="flex items-center gap-2.5 rounded-xl border border-border-primary bg-bg-secondary/60 px-2 py-2">
            <img
              src={currentUser.avatar}
              alt={currentUser.full_name}
              className="h-10 w-10 rounded-full object-cover ring-2 ring-[#137a6d]/20"
            />
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-sm font-semibold text-text-primary">
                {currentUser.full_name}
              </p>
              <p className="truncate text-[10px] uppercase tracking-wide text-text-muted">
                {currentUser.designation}
              </p>
            </div>
          </div>

          <div className="mt-2 flex gap-2">
            <button
              onClick={() => setIsProfileEditorOpen(true)}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-border-primary bg-bg-secondary px-3 py-2 text-xs font-semibold text-text-secondary transition-all hover:text-text-primary"
            >
              <PencilLine className="h-3.5 w-3.5" />
              Edit Profile
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center justify-center rounded-lg px-3 py-2 text-xs font-semibold text-red-600 transition-all hover:bg-red-500/10"
              title="Logout"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>

          <p className="mt-2 px-2 text-[10px] text-text-muted">
            © 2026 UNIQ Placement Payment System
          </p>
        </div>
      </aside>

      {isProfileEditorOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-border-primary bg-bg-secondary p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">Profile</p>
                <h3 className="text-xl font-bold text-text-primary">Edit Account</h3>
              </div>
              <button
                onClick={() => setIsProfileEditorOpen(false)}
                className="rounded-lg p-2 text-text-secondary hover:bg-bg-hover"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 rounded-xl border border-border-primary bg-bg-primary p-3">
                <img
                  src={profileForm.avatar || currentUser.avatar}
                  alt="Profile preview"
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <label className="block text-[10px] font-bold uppercase tracking-[0.18em] text-text-muted">Profile photo</label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleProfileImageSelect}
                    className="mt-1 block w-full text-[10px] text-text-secondary file:mr-3 file:rounded-lg file:border-0 file:bg-[#137a6d] file:px-2 file:py-1.5 file:text-xs file:font-semibold file:text-white"
                  />
                  <p className="mt-1 text-[9px] text-text-muted">Optional. Accepted: JPG, PNG, WEBP. Max 6MB.</p>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.18em] text-text-muted">Full name</label>
                <input
                  value={profileForm.full_name}
                  onChange={(e) => setProfileForm({ ...profileForm, full_name: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-border-primary bg-bg-primary px-3 py-2 text-sm text-text-primary outline-none focus:border-[#137a6d]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.18em] text-text-muted">Designation</label>
                <input
                  value={profileForm.designation}
                  onChange={(e) => setProfileForm({ ...profileForm, designation: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-border-primary bg-bg-primary px-3 py-2 text-sm text-text-primary outline-none focus:border-[#137a6d]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.18em] text-text-muted">Phone</label>
                  <input
                    value={profileForm.phone}
                    onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-border-primary bg-bg-primary px-3 py-2 text-sm text-text-primary outline-none focus:border-[#137a6d]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.18em] text-text-muted">Location</label>
                  <input
                    value={profileForm.location}
                    onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-border-primary bg-bg-primary px-3 py-2 text-sm text-text-primary outline-none focus:border-[#137a6d]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.18em] text-text-muted">Email</label>
                <input
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-border-primary bg-bg-primary px-3 py-2 text-sm text-text-primary outline-none focus:border-[#137a6d]"
                />
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={() => setIsProfileEditorOpen(false)}
                className="rounded-xl border border-border-primary bg-bg-primary px-4 py-2 text-sm font-medium text-text-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handleProfileSave}
                className="rounded-xl bg-[#137a6d] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-[#137a6d]/20"
              >
                <span className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4" />
                  Save
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
