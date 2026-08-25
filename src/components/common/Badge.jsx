import React from 'react';

export function Badge({ children, variant = 'slate', size = 'sm', className = '' }) {
  const variantClasses = {
    amber: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    cyan: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
    rose: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
    slate: 'bg-slate-800 text-slate-300 border-slate-700',
    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
    verified: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40 font-semibold'
  };

  const sizeClasses = {
    xs: 'px-2 py-0.5 text-[10px]',
    sm: 'px-2.5 py-1 text-xs',
    md: 'px-3 py-1.5 text-xs'
  };

  return (
    <span className={`inline-flex items-center gap-1 font-medium rounded-full border ${sizeClasses[size] || sizeClasses.sm} ${variantClasses[variant] || variantClasses.slate} ${className}`}>
      {children}
    </span>
  );
}
