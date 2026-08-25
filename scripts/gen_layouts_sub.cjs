const fs = require('fs');
const path = require('path');

function write(relPath, content) {
  const fullPath = path.join(__dirname, '..', relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
  console.log('Wrote: ' + relPath);
}

// 1. CommuterLayout.jsx
write('src/components/layout/CommuterLayout.jsx', `
import React from 'react';
import { Outlet, NavLink, Link } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ToastContainer } from '../common/Toast';
import { Drawer } from '../common/Drawer';
import { useNotification } from '../../context/NotificationContext';
import {
  LayoutDashboard,
  Car,
  Clock,
  User,
  PhoneCall,
  CheckCircle2,
  AlertCircle,
  Info
} from 'lucide-react';

export function CommuterLayout() {
  const { isDrawerOpen, setIsDrawerOpen, notifications, markAsRead } = useNotification();

  const navItems = [
    { to: '/commuter', icon: <LayoutDashboard className="w-5 h-5" />, label: 'Dashboard', end: true },
    { to: '/commuter/assist', icon: <PhoneCall className="w-5 h-5 text-safety-400" />, label: 'Get Help' },
    { to: '/commuter/vehicles', icon: <Car className="w-5 h-5" />, label: 'My Vehicles' },
    { to: '/commuter/history', icon: <Clock className="w-5 h-5" />, label: 'History' },
    { to: '/commuter/profile', icon: <User className="w-5 h-5" />, label: 'Profile' }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-road-950 text-slate-100 pb-16 md:pb-0">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Outlet />
      </main>

      <Footer />
      <ToastContainer />

      {/* Notifications Drawer */}
      <Drawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title="Roadmate Notifications"
      >
        <div className="space-y-3">
          {notifications.length === 0 ? (
            <p className="text-xs text-slate-500 text-center py-8">No notifications at this time.</p>
          ) : (
            notifications.map((n) => (
              <div
                key={n.id}
                onClick={() => markAsRead(n.id)}
                className={\`p-4 rounded-xl border transition-colors cursor-pointer \${
                  n.is_read
                    ? 'bg-road-900/40 border-slate-800 text-slate-400'
                    : 'bg-road-850 border-slate-700/80 text-slate-200 shadow-md'
                }\`}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <span className="text-xs font-bold text-slate-100 flex items-center gap-1.5">
                    {n.type === 'SUCCESS' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                    {n.type === 'ALERT' && <AlertCircle className="w-3.5 h-3.5 text-amber-400" />}
                    {n.type === 'INFO' && <Info className="w-3.5 h-3.5 text-cyan-400" />}
                    {n.title}
                  </span>
                  {!n.is_read && <span className="w-2 h-2 rounded-full bg-safety-500" />}
                </div>
                <p className="text-xs text-slate-300 mb-2 leading-relaxed">{n.message}</p>
                {n.link && (
                  <Link
                    to={n.link}
                    onClick={() => setIsDrawerOpen(false)}
                    className="text-[11px] font-semibold text-safety-400 hover:underline inline-flex items-center gap-1"
                  >
                    View Details →
                  </Link>
                )}
              </div>
            ))
          )}
        </div>
      </Drawer>

      {/* Mobile Bottom Tab Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-road-950/95 border-t border-slate-800 backdrop-blur-lg px-2 py-1.5 flex items-center justify-around">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              \`flex flex-col items-center justify-center py-1 px-2 rounded-lg text-[10px] font-medium transition-colors \${
                isActive ? 'text-safety-400 font-bold' : 'text-slate-400 hover:text-slate-200'
              }\`
            }
          >
            {item.icon}
            <span className="mt-0.5">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </div>
  );
}
`);

// 2. ProviderLayout.jsx
write('src/components/layout/ProviderLayout.jsx', `
import React from 'react';
import { Outlet, NavLink, Link } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ToastContainer } from '../common/Toast';
import { useAuth } from '../../hooks/useAuth';
import {
  LayoutDashboard,
  Radio,
  Clock,
  DollarSign,
  UserCheck,
  FileCheck2,
  ShieldAlert
} from 'lucide-react';

export function ProviderLayout() {
  const { user } = useAuth();

  const sidebarLinks = [
    { to: '/provider', label: 'Operations Center', icon: <LayoutDashboard className="w-4 h-4" />, end: true },
    { to: '/provider/active', label: 'Active Job Dispatch', icon: <Radio className="w-4 h-4 text-cyan-400" /> },
    { to: '/provider/requests', label: 'Nearby Requests', icon: <Clock className="w-4 h-4" /> },
    { to: '/provider/earnings', label: 'Earnings & Ledger', icon: <DollarSign className="w-4 h-4 text-emerald-400" /> },
    { to: '/provider/profile', label: 'Specialist Profile', icon: <UserCheck className="w-4 h-4" /> },
    { to: '/provider/onboarding', label: 'Verification & ITI', icon: <FileCheck2 className="w-4 h-4" /> }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-road-950 text-slate-100">
      <Navbar />

      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Provider Sidebar */}
          <aside className="hidden lg:block lg:col-span-1 space-y-4">
            <div className="p-4 rounded-2xl bg-road-900/80 border border-slate-800">
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-800">
                <div className="w-12 h-12 rounded-xl bg-road-800 border border-slate-700 overflow-hidden flex items-center justify-center font-bold text-safety-400">
                  {user?.avatar_url ? (
                    <img src={user.avatar_url} alt={user.full_name} className="w-full h-full object-cover" />
                  ) : (
                    'P'
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-slate-100 truncate">{user?.full_name || 'Provider'}</h4>
                  <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 font-semibold">
                    <ShieldAlert className="w-3 h-3" /> ITI Specialist
                  </span>
                </div>
              </div>

              <nav className="space-y-1">
                {sidebarLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.end}
                    className={({ isActive }) =>
                      \`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors \${
                        isActive
                          ? 'bg-safety-500 text-road-950 font-bold shadow-sm'
                          : 'text-slate-300 hover:text-white hover:bg-road-800'
                      }\`
                    }
                  >
                    {link.icon}
                    <span>{link.label}</span>
                  </NavLink>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main Provider Content */}
          <div className="lg:col-span-3">
            <Outlet />
          </div>
        </div>
      </div>

      <Footer />
      <ToastContainer />
    </div>
  );
}
`);

// 3. AdminLayout.jsx
write('src/components/layout/AdminLayout.jsx', `
import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ToastContainer } from '../common/Toast';
import {
  LayoutDashboard,
  ShieldCheck,
  Layers,
  BarChart3,
  Sliders,
  Shield
} from 'lucide-react';

export function AdminLayout() {
  const adminLinks = [
    { to: '/admin', label: 'Operations Command', icon: <LayoutDashboard className="w-4 h-4" />, end: true },
    { to: '/admin/providers', label: 'Specialist Approvals', icon: <ShieldCheck className="w-4 h-4 text-emerald-400" /> },
    { to: '/admin/requests', label: 'Fleet Requests Ledger', icon: <Layers className="w-4 h-4" /> },
    { to: '/admin/analytics', label: 'Fleet Analytics', icon: <BarChart3 className="w-4 h-4 text-cyan-400" /> },
    { to: '/admin/settings', label: 'System Settings', icon: <Sliders className="w-4 h-4" /> }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-road-950 text-slate-100">
      <Navbar />

      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Admin Sidebar */}
          <aside className="hidden lg:block lg:col-span-1 space-y-4">
            <div className="p-4 rounded-2xl bg-road-900/80 border border-slate-800">
              <div className="flex items-center gap-2 px-2 py-2 mb-3 bg-rose-950/30 border border-rose-900/40 rounded-xl text-rose-300 text-xs font-bold">
                <Shield className="w-4 h-4 text-rose-400" />
                <span>Admin Operations Center</span>
              </div>

              <nav className="space-y-1">
                {adminLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.end}
                    className={({ isActive }) =>
                      \`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors \${
                        isActive
                          ? 'bg-rose-600 text-white font-bold shadow-glow-rose'
                          : 'text-slate-300 hover:text-white hover:bg-road-800'
                      }\`
                    }
                  >
                    {link.icon}
                    <span>{link.label}</span>
                  </NavLink>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main Admin Content */}
          <div className="lg:col-span-3">
            <Outlet />
          </div>
        </div>
      </div>

      <Footer />
      <ToastContainer />
    </div>
  );
}
`);
