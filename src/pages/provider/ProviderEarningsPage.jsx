import React from 'react';
import { Card } from '../../components/common/Card';
import { formatINR } from '../../utils/formatters';
import { DollarSign, TrendingUp, Calendar, CreditCard, ArrowUpRight } from 'lucide-react';

export function ProviderEarningsPage() {
  const earningsList = [
    { id: 1, date: '2026-08-25', service: 'Battery Jumpstart & Health Test', customer: 'Charan Reddy', amount: 450, vehicle: 'Hyundai i20' },
    { id: 2, date: '2026-08-25', service: 'Flat Tyre / Tubeless Plug', customer: 'Sanjay Kumar', amount: 350, vehicle: 'Tata Punch' },
    { id: 3, date: '2026-08-24', service: 'Emergency Fuel Delivery (5L)', customer: 'Pooja Varma', amount: 450, vehicle: 'Kia Seltos' },
    { id: 4, date: '2026-08-24', service: 'Hydraulic Flatbed Towing (12 km)', customer: 'Venkatesh Rao', amount: 1200, vehicle: 'Mahindra Scorpio' }
  ];

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-slate-800">
        <h1 className="text-2xl font-extrabold text-white">Earnings & Settlements</h1>
        <p className="text-xs text-slate-400">Direct settlement ledger for completed roadside breakdown services.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card variant="amber" className="p-5 space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Today's Total</span>
          <div className="text-2xl font-extrabold text-emerald-400">{formatINR(2450)}</div>
          <span className="text-[11px] text-slate-300">Ready for instant UPI payout</span>
        </Card>

        <Card variant="default" className="p-5 space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">This Week's Volume</span>
          <div className="text-2xl font-extrabold text-slate-100">{formatINR(14800)}</div>
          <span className="text-[11px] text-emerald-400">+18% vs last week</span>
        </Card>

        <Card variant="default" className="p-5 space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Lifetime Revenue</span>
          <div className="text-2xl font-extrabold text-slate-100">{formatINR(182500)}</div>
          <span className="text-[11px] text-slate-400">348 completed callouts</span>
        </Card>
      </div>

      {/* Completed jobs ledger */}
      <Card variant="default" className="p-5 space-y-4">
        <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">Recent Payout Ledger</h3>
        <div className="divide-y divide-slate-800">
          {earningsList.map((item) => (
            <div key={item.id} className="py-3 flex items-center justify-between gap-4 text-xs">
              <div>
                <h5 className="font-bold text-slate-200">{item.service}</h5>
                <p className="text-slate-400">{item.customer} • {item.vehicle}</p>
              </div>
              <div className="text-right">
                <span className="text-sm font-extrabold text-emerald-400 block">{formatINR(item.amount)}</span>
                <span className="text-[10px] text-slate-500 font-mono">{item.date}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
