import React from 'react';
import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react';

export function Alert({ variant = 'info', title, children, className = '' }) {
  const configs = {
    info: { bg: 'bg-cyan-950/40 border-cyan-500/30 text-cyan-200', icon: <Info className="w-5 h-5 text-cyan-400" /> },
    warning: { bg: 'bg-amber-950/40 border-amber-500/30 text-amber-200', icon: <AlertTriangle className="w-5 h-5 text-amber-400" /> },
    success: { bg: 'bg-emerald-950/40 border-emerald-500/30 text-emerald-200', icon: <CheckCircle2 className="w-5 h-5 text-emerald-400" /> },
    error: { bg: 'bg-rose-950/40 border-rose-500/30 text-rose-200', icon: <XCircle className="w-5 h-5 text-rose-400" /> }
  };

  const conf = configs[variant] || configs.info;

  return (
    <div className={`p-4 rounded-xl border flex items-start gap-3 ${conf.bg} ${className}`}>
      <div className="shrink-0 mt-0.5">{conf.icon}</div>
      <div className="flex-1 text-sm">
        {title && <h5 className="font-bold mb-1">{title}</h5>}
        <div className="text-slate-300 leading-relaxed">{children}</div>
      </div>
    </div>
  );
}
