const fs = require('fs');
const path = require('path');

function write(relPath, content) {
  const fullPath = path.join(__dirname, '..', relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
  console.log('Wrote: ' + relPath);
}

// 1. Navbar.jsx
write('src/components/layout/Navbar.jsx', `
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useNotification } from '../../context/NotificationContext';
import { ApiModeToggle } from '../common/ApiModeToggle';
import {
  Wrench,
  Shield,
  Bell,
  LogOut,
  Car,
  User,
  Menu,
  X,
  PhoneCall,
  Activity,
  CheckCircle2,
  ChevronDown
} from 'lucide-react';

export function Navbar() {
  const { user, role, logout } = useAuth();
  const { unreadCount, setIsDrawerOpen } = useNotification();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  const getDashboardPath = () => {
    if (role === 'ADMIN') return '/admin';
    if (role === 'PROVIDER') return '/provider';
    return '/commuter';
  };

  const isLanding = location.pathname === '/';

  return (
    <header className="sticky top-0 z-40 w-full bg-road-950/80 backdrop-blur-xl border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link to={user ? getDashboardPath() : '/'} className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-safety-400 to-amber-500 flex items-center justify-center text-road-950 shadow-glow-amber group-hover:scale-105 transition-transform">
            <Wrench className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-extrabold tracking-tight text-white flex items-center gap-1">
              ROADMATE
              <span className="text-safety-500 text-xs font-mono px-1.5 py-0.2 rounded bg-safety-500/10 border border-safety-500/30">PROTOTYPE</span>
            </span>
            <span className="text-[10px] text-slate-400 -mt-1 font-medium hidden sm:inline">Everywhere Roadside Assistance</span>
          </div>
        </Link>

        {/* API Mode & Quick Role Switcher for Portfolio Reviewers */}
        <ApiModeToggle />

        {/* Navigation & Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {user ? (
            <>
              {/* Emergency SOS Banner Button */}
              {role === 'COMMUTER' && (
                <Link
                  to="/commuter/assist"
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl bg-emergency-600 hover:bg-emergency-500 text-white shadow-glow-rose transition-all animate-pulse"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>SOS Assistance</span>
                </Link>
              )}

              {/* Notification Bell */}
              <button
                onClick={() => setIsDrawerOpen(true)}
                className="relative p-2 rounded-xl text-slate-300 hover:text-white hover:bg-road-900 border border-slate-800 transition-colors"
                title="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-safety-500 text-road-950 rounded-full text-[10px] font-bold flex items-center justify-center animate-bounce">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* User Avatar & Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 pr-3 rounded-xl border border-slate-800 bg-road-900/80 hover:border-slate-700 transition-colors"
                >
                  <div className="w-7 h-7 rounded-lg overflow-hidden bg-road-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-safety-400">
                    {user.avatar_url ? (
                      <img src={user.avatar_url} alt={user.full_name} className="w-full h-full object-cover" />
                    ) : (
                      user.full_name?.charAt(0) || 'U'
                    )}
                  </div>
                  <div className="hidden md:flex flex-col text-left">
                    <span className="text-xs font-semibold text-slate-200 line-clamp-1">{user.full_name}</span>
                    <span className="text-[10px] text-slate-400 font-mono">{role}</span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {isUserDropdownOpen && (
                  <div
                    className="absolute right-0 mt-2 w-52 bg-road-900 border border-slate-700/80 rounded-2xl shadow-2xl py-2 z-50 animate-in fade-in zoom-in-95"
                    onClick={() => setIsUserDropdownOpen(false)}
                  >
                    <div className="px-4 py-2 border-b border-slate-800">
                      <p className="text-xs font-bold text-slate-100">{user.full_name}</p>
                      <p className="text-[11px] text-slate-400 truncate">{user.email}</p>
                    </div>

                    <Link
                      to={getDashboardPath()}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs text-slate-300 hover:bg-road-800 hover:text-white transition-colors"
                    >
                      <Activity className="w-4 h-4 text-safety-400" />
                      <span>{role} Dashboard</span>
                    </Link>

                    {role === 'COMMUTER' && (
                      <>
                        <Link
                          to="/commuter/vehicles"
                          className="flex items-center gap-2.5 px-4 py-2 text-xs text-slate-300 hover:bg-road-800 hover:text-white transition-colors"
                        >
                          <Car className="w-4 h-4 text-slate-400" />
                          <span>My Vehicles</span>
                        </Link>
                        <Link
                          to="/commuter/profile"
                          className="flex items-center gap-2.5 px-4 py-2 text-xs text-slate-300 hover:bg-road-800 hover:text-white transition-colors"
                        >
                          <User className="w-4 h-4 text-slate-400" />
                          <span>Account Settings</span>
                        </Link>
                      </>
                    )}

                    {role === 'PROVIDER' && (
                      <Link
                        to="/provider/profile"
                        className="flex items-center gap-2.5 px-4 py-2 text-xs text-slate-300 hover:bg-road-800 hover:text-white transition-colors"
                      >
                        <Shield className="w-4 h-4 text-slate-400" />
                        <span>Specialist Profile</span>
                      </Link>
                    )}

                    <div className="border-t border-slate-800 mt-1 pt-1">
                      <button
                        onClick={() => { logout(); navigate('/'); }}
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-xs text-rose-400 hover:bg-rose-950/30 transition-colors text-left"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-3.5 py-1.5 text-xs font-semibold rounded-xl text-slate-300 hover:text-white hover:bg-road-900 border border-slate-800 transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="px-4 py-1.5 text-xs font-bold rounded-xl bg-safety-500 hover:bg-safety-400 text-road-950 shadow-glow-amber transition-all"
              >
                Join Roadmate
              </Link>
            </div>
          )}

          {/* Mobile menu toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-road-900 border border-slate-800"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-slate-800 bg-road-950/95 px-4 py-4 space-y-2">
          {user ? (
            <>
              <Link
                to={getDashboardPath()}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-2 text-sm font-semibold text-slate-200 hover:text-safety-400"
              >
                {role} Dashboard
              </Link>
              {role === 'COMMUTER' && (
                <>
                  <Link
                    to="/commuter/assist"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-2 text-sm font-bold text-safety-400"
                  >
                    + Get Assistance Now
                  </Link>
                  <Link
                    to="/commuter/vehicles"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-2 text-sm text-slate-300"
                  >
                    My Vehicles
                  </Link>
                  <Link
                    to="/commuter/history"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-2 text-sm text-slate-300"
                  >
                    Assistance History
                  </Link>
                </>
              )}
              {role === 'PROVIDER' && (
                <>
                  <Link
                    to="/provider/active"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-2 text-sm font-bold text-cyan-400"
                  >
                    Active Job Dispatch
                  </Link>
                  <Link
                    to="/provider/earnings"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-2 text-sm text-slate-300"
                  >
                    Earnings & Ledger
                  </Link>
                </>
              )}
              {role === 'ADMIN' && (
                <>
                  <Link
                    to="/admin/providers"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-2 text-sm text-slate-300"
                  >
                    Provider Approvals
                  </Link>
                  <Link
                    to="/admin/requests"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-2 text-sm text-slate-300"
                  >
                    Fleet Requests Ledger
                  </Link>
                </>
              )}
              <div className="pt-2 border-t border-slate-800">
                <button
                  onClick={() => { logout(); setIsMobileMenuOpen(false); navigate('/'); }}
                  className="w-full text-left py-2 text-sm text-rose-400 font-semibold"
                >
                  Sign Out
                </button>
              </div>
            </>
          ) : (
            <div className="space-y-2">
              <Link
                to="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block w-full text-center py-2.5 rounded-xl border border-slate-700 text-sm font-semibold text-slate-200"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block w-full text-center py-2.5 rounded-xl bg-safety-500 text-road-950 font-bold text-sm"
              >
                Get Roadside Assistance
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
`);

// 2. Footer.jsx
write('src/components/layout/Footer.jsx', `
import React from 'react';
import { Link } from 'react-router-dom';
import { Wrench, ShieldCheck, MapPin, Phone, Github } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full bg-road-950 border-t border-slate-800/80 pt-12 pb-8 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-safety-500 flex items-center justify-center text-road-950">
                <Wrench className="w-4 h-4 stroke-[2.5]" />
              </div>
              <span className="text-base font-extrabold text-white tracking-tight">ROADMATE</span>
            </div>
            <p className="text-slate-400 leading-relaxed text-xs">
              On-demand roadside assistance connecting stranded motorists with certified technicians across city streets, expressways, and remote highways.
            </p>
            <div className="flex items-center gap-2 text-emerald-400 text-[11px] font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Verified ITI & Field-Tested Specialists</span>
            </div>
          </div>

          <div>
            <h4 className="text-slate-200 font-bold text-xs uppercase tracking-wider mb-3">Roadside Services</h4>
            <ul className="space-y-2">
              <li><Link to="/commuter/assist" className="hover:text-safety-400 transition-colors">Flat Tyre & Puncture</Link></li>
              <li><Link to="/commuter/assist" className="hover:text-safety-400 transition-colors">Battery Jumpstart</Link></li>
              <li><Link to="/commuter/assist" className="hover:text-safety-400 transition-colors">Engine & Won't Start Diagnostics</Link></li>
              <li><Link to="/commuter/assist" className="hover:text-safety-400 transition-colors">Emergency Fuel Delivery</Link></li>
              <li><Link to="/commuter/assist" className="hover:text-safety-400 transition-colors">EV Charging Assistance</Link></li>
              <li><Link to="/commuter/assist" className="hover:text-safety-400 transition-colors">Flatbed Towing</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-200 font-bold text-xs uppercase tracking-wider mb-3">Specialist Network</h4>
            <ul className="space-y-2">
              <li><Link to="/provider/onboarding" className="hover:text-safety-400 transition-colors">Become a Service Specialist</Link></li>
              <li><Link to="/provider/onboarding" className="hover:text-safety-400 transition-colors">ITI Graduate Verification</Link></li>
              <li><Link to="/provider/onboarding" className="hover:text-safety-400 transition-colors">Mobile Workshop Standards</Link></li>
              <li><Link to="/provider/earnings" className="hover:text-safety-400 transition-colors">Earnings & Call-out Rates</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-200 font-bold text-xs uppercase tracking-wider mb-3">Prototype Architecture</h4>
            <p className="text-slate-400 leading-relaxed mb-3">
              Built as a modern full-stack mobility prototype ready for Django REST Framework + PostgreSQL deployment.
            </p>
            <div className="flex flex-wrap gap-1.5">
              <span className="px-2 py-0.5 rounded bg-road-900 border border-slate-800 text-[10px] text-slate-300">React</span>
              <span className="px-2 py-0.5 rounded bg-road-900 border border-slate-800 text-[10px] text-slate-300">Django REST</span>
              <span className="px-2 py-0.5 rounded bg-road-900 border border-slate-800 text-[10px] text-slate-300">PostgreSQL</span>
              <span className="px-2 py-0.5 rounded bg-road-900 border border-slate-800 text-[10px] text-slate-300">JWT Auth</span>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500">
          <div>
            © {new Date().getFullYear()} Roadmate Technologies Inc. Portfolio Demonstration Prototype.
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <span>City. Highway. Remote road.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
`);
