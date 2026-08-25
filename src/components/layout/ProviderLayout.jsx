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
                      `flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                        isActive
                          ? 'bg-safety-500 text-road-950 font-bold shadow-sm'
                          : 'text-slate-300 hover:text-white hover:bg-road-800'
                      }`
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
