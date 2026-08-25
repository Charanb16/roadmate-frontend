import React from 'react';

export function Card({
  children,
  className = '',
  variant = 'default',
  onClick,
  ...props
}) {
  const variantClasses = {
    default: 'bg-road-900/80 border border-slate-800/80 shadow-card-dark',
    elevated: 'bg-road-850 border border-slate-700/60 shadow-xl',
    glass: 'glass-panel shadow-2xl',
    amber: 'glass-panel-amber shadow-glow-amber',
    emergency: 'glass-panel-emergency shadow-glow-rose',
    interactive: 'bg-road-900/80 border border-slate-800 hover:border-safety-500/50 hover:bg-road-850/90 transition-all duration-200 cursor-pointer shadow-card-dark active:scale-[0.99]'
  };

  return (
    <div
      onClick={onClick}
      className={`rounded-2xl p-5 ${variantClasses[variant] || variantClasses.default} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
