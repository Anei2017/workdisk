import {
  Briefcase,
  CheckSquare,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Users,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Logo } from './Logo';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/dashboard/projects', label: 'Projects', icon: Briefcase, end: false },
  { to: '/dashboard/clients', label: 'Clients', icon: Users, end: false },
  { to: '/dashboard/tasks', label: 'Tasks', icon: CheckSquare, end: false },
  { to: '/dashboard/invoices', label: 'Invoices', icon: FileText, end: false },
  { to: '/dashboard/settings', label: 'Settings', icon: Settings, end: false },
];

export function Layout() {
  const { profile } = useApp();
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex min-h-screen bg-bg">
      <aside className="hidden w-64 flex-shrink-0 flex-col border-r border-border bg-card lg:flex">
        <SidebarContent profile={profile} onLogout={handleLogout} />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="relative z-50 flex h-full w-64 flex-col border-r border-border bg-card">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute right-3 top-4 rounded-lg p-1.5 text-text-secondary hover:text-text"
            >
              <X size={20} />
            </button>
            <SidebarContent profile={profile} onNavigate={() => setMobileOpen(false)} onLogout={handleLogout} />
          </aside>
        </div>
      )}

      <div className="flex flex-1 flex-col">
        <header className="flex items-center gap-4 border-b border-border bg-card/80 px-4 py-3 backdrop-blur-sm lg:px-8">
          <button
            onClick={() => setMobileOpen(true)}
            className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-border hover:text-text lg:hidden"
          >
            <Menu size={20} />
          </button>
          <div className="flex-1" />
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium text-text">{profile.displayName}</p>
              <p className="text-xs text-text-secondary">{profile.email}</p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/20 text-sm font-bold text-accent">
              {profile.displayName.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function SidebarContent({
  profile,
  onNavigate,
  onLogout,
}: {
  profile: { displayName: string };
  onNavigate?: () => void;
  onLogout: () => void;
}) {
  return (
    <>
      <div className="border-b border-border px-5 py-5">
        <Logo size="sm" showTagline linkTo="/dashboard" />
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-accent/10 text-accent shadow-[inset_3px_0_0_0_var(--color-accent)]'
                  : 'text-text-secondary hover:bg-border/40 hover:text-text'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="space-y-2 border-t border-border px-3 py-4">
        <div className="px-2">
          <p className="text-xs text-text-secondary">Signed in as</p>
          <p className="mt-0.5 truncate text-sm font-medium text-text">{profile.displayName}</p>
        </div>
        <button
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:bg-danger/10 hover:text-danger"
        >
          <LogOut size={18} />
          Log Out
        </button>
      </div>
    </>
  );
}
