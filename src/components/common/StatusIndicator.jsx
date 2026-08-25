import React from 'react';

export function StatusIndicator({ status, label, showPulse = true, size = 'md' }) {
  const statusMap = {
    REQUESTED: { color: 'bg-slate-400', text: 'Requested', pulseColor: 'bg-slate-400/50' },
    SEARCHING: { color: 'bg-amber-400', text: 'Searching', pulseColor: 'bg-amber-400/50' },
    PROVIDER_FOUND: { color: 'bg-amber-500', text: 'Specialist Found', pulseColor: 'bg-amber-500/50' },
    ACCEPTED: { color: 'bg-cyan-400', text: 'Accepted', pulseColor: 'bg-cyan-400/50' },
    TRAVELLING: { color: 'bg-cyan-500', text: 'En Route', pulseColor: 'bg-cyan-500/50' },
    ARRIVED: { color: 'bg-emerald-400', text: 'Arrived', pulseColor: 'bg-emerald-400/50' },
    IN_SERVICE: { color: 'bg-emerald-500', text: 'In Service', pulseColor: 'bg-emerald-500/50' },
    COMPLETED: { color: 'bg-emerald-400', text: 'Completed', pulseColor: 'bg-emerald-400/50' },
    CANCELLED: { color: 'bg-rose-500', text: 'Cancelled', pulseColor: 'bg-rose-500/50' },
    AVAILABLE: { color: 'bg-emerald-500', text: 'Available', pulseColor: 'bg-emerald-500/50' },
    BUSY: { color: 'bg-amber-500', text: 'On Job / Busy', pulseColor: 'bg-amber-500/50' },
    OFFLINE: { color: 'bg-slate-500', text: 'Offline', pulseColor: 'bg-slate-500/50' }
  };

  const config = statusMap[status] || { color: 'bg-slate-400', text: status || 'Unknown', pulseColor: 'bg-slate-400/50' };
  const displayText = label || config.text;

  return (
    <div className="inline-flex items-center gap-2">
      <span className="relative flex h-2.5 w-2.5">
        {showPulse && status !== 'COMPLETED' && status !== 'CANCELLED' && status !== 'OFFLINE' && (
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${config.pulseColor}`} />
        )}
        <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${config.color}`} />
      </span>
      <span className="text-xs font-semibold tracking-wide text-slate-200">{displayText}</span>
    </div>
  );
}
