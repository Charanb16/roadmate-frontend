import React, { useState } from 'react';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { Radio, Power, CheckCircle2, PauseCircle, Slash } from 'lucide-react';

export function AvailabilityToggle({ status = 'AVAILABLE', onStatusChange, isLoading = false }) {
  const statuses = [
    { key: 'AVAILABLE', label: 'Online / Ready for Dispatch', icon: <CheckCircle2 className="w-4 h-4 text-emerald-400" />, desc: 'Receiving breakdown jobs within 35 km' },
    { key: 'BUSY', label: 'On Active Job / Busy', icon: <PauseCircle className="w-4 h-4 text-amber-400" />, desc: 'Currently attending a breakdown on highway' },
    { key: 'OFFLINE', label: 'Offline / Shift Ended', icon: <Slash className="w-4 h-4 text-slate-400" />, desc: 'No new dispatch requests will be sent' }
  ];

  return (
    <Card variant="default" className="p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Radio className="w-4 h-4 text-safety-400 animate-pulse" />
          <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">Dispatch Availability Status</h3>
        </div>
        <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full border ${
          status === 'AVAILABLE' ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30' :
          status === 'BUSY' ? 'bg-amber-500/10 text-amber-300 border-amber-500/30' :
          'bg-slate-800 text-slate-400 border-slate-700'
        }`}>
          {status}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {statuses.map((s) => {
          const isSelected = status === s.key;
          return (
            <button
              key={s.key}
              type="button"
              disabled={isLoading}
              onClick={() => onStatusChange(s.key)}
              className={`p-3.5 rounded-xl border text-left transition-all ${
                isSelected
                  ? 'bg-road-800 border-safety-500 shadow-glow-amber ring-1 ring-safety-500'
                  : 'bg-road-950/60 border-slate-800 hover:border-slate-700 text-slate-400'
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                {s.icon}
                <span className={`text-xs font-bold ${isSelected ? 'text-slate-100' : 'text-slate-300'}`}>{s.label}</span>
              </div>
              <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">{s.desc}</p>
            </button>
          );
        })}
      </div>
    </Card>
  );
}
