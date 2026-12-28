import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { getApiMode, DEMO_MODE } from '../../services/api/client';

export function ApiModeToggle() {
  const { role, switchDemoRole } = useAuth();
  const mode = getApiMode();

  if (!DEMO_MODE) return null;

  return (
    <div className="hidden lg:flex items-center gap-2 text-xs bg-road-900/90 border border-slate-800/90 rounded-xl px-3 py-1.5 backdrop-blur-md">
      <div className="flex items-center gap-1.5 pr-2 border-r border-slate-800">
        <span className={`w-2 h-2 rounded-full ${mode === 'LIVE_DRF_BACKEND' ? 'bg-emerald-400 animate-pulse' : 'bg-safety-400'}`} />
        <span className="text-[11px] font-mono text-slate-300">
          {mode === 'LIVE_DRF_BACKEND' ? 'DRF API: Live' : 'DRF Engine: Demo'}
        </span>
      </div>

      <span className="text-slate-500 text-[10px]">Switch Role:</span>
      <div className="flex items-center gap-1">
        <button
          onClick={() => switchDemoRole('COMMUTER')}
          className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors ${
            role === 'COMMUTER' ? 'bg-safety-500 text-road-950 font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Commuter
        </button>
        <button
          onClick={() => switchDemoRole('PROVIDER')}
          className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors ${
            role === 'PROVIDER' ? 'bg-cyan-500 text-road-950 font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Provider
        </button>
        <button
          onClick={() => switchDemoRole('ADMIN')}
          className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors ${
            role === 'ADMIN' ? 'bg-rose-500 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Admin
        </button>
      </div>
    </div>
  );
}
