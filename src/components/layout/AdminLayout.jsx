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
                      `flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                        isActive
                          ? 'bg-rose-600 text-white font-bold shadow-glow-rose'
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
