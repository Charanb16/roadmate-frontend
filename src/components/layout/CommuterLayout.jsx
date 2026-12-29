import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ToastContainer } from '../common/Toast';
import { OfflineSms } from '../../features/assistance/OfflineSms';
import {
  LayoutDashboard,
  Car,
  Clock,
  User,
  PhoneCall
} from 'lucide-react';

export function CommuterLayout() {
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
        <div className="mb-4 empty:hidden"><OfflineSms /></div>
        <Outlet />
      </main>

      <Footer />
      <ToastContainer />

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
