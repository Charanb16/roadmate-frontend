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
