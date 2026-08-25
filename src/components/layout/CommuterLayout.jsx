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
                className={`p-4 rounded-xl border transition-colors cursor-pointer ${
                  n.is_read
                    ? 'bg-road-900/40 border-slate-800 text-slate-400'
                    : 'bg-road-850 border-slate-700/80 text-slate-200 shadow-md'
                }`}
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
              `flex flex-col items-center justify-center py-1 px-2 rounded-lg text-[10px] font-medium transition-colors ${
                isActive ? 'text-safety-400 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`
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
