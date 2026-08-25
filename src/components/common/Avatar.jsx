import React from 'react';
import { ShieldCheck } from 'lucide-react';

export function Avatar({ src, name, size = 'md', isVerified = false, className = '' }) {
  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-11 h-11 text-sm',
    lg: 'w-16 h-16 text-base font-bold',
    xl: 'w-20 h-20 text-xl font-bold'
  };

  const initials = (name || 'Roadmate')
    .split(' ')
    .map(p => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className="relative inline-block shrink-0">
      <div className={`rounded-full overflow-hidden border-2 border-slate-700 bg-road-800 flex items-center justify-center text-slate-200 ${sizeClasses[size] || sizeClasses.md} ${className}`}>
        {src ? (
          <img src={src} alt={name || 'Avatar'} className="w-full h-full object-cover" />
        ) : (
          <span>{initials}</span>
        )}
      </div>
      {isVerified && (
        <span className="absolute -bottom-1 -right-1 bg-emerald-500 text-road-950 p-0.5 rounded-full ring-2 ring-road-900" title="Verified Specialist">
          <ShieldCheck className="w-3.5 h-3.5" />
        </span>
      )}
    </div>
  );
}
