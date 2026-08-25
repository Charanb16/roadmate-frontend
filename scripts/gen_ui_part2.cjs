const fs = require('fs');
const path = require('path');

function write(relPath, content) {
  const fullPath = path.join(__dirname, '..', relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
  console.log('Wrote: ' + relPath);
}

write('src/components/common/Card.jsx', `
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
      className={\`rounded-2xl p-5 \${variantClasses[variant] || variantClasses.default} \${className}\`}
      {...props}
    >
      {children}
    </div>
  );
}
`);

write('src/components/common/Modal.jsx', `
import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export function Modal({ isOpen, onClose, title, children, maxWidth = 'max-w-lg' }) {
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-road-950/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />
      <div className={\`relative w-full \${maxWidth} bg-road-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200\`}>
        {title && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-road-900/50">
            <h3 className="text-lg font-bold text-slate-100">{title}</h3>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-road-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
`);

write('src/components/common/Drawer.jsx', `
import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export function Drawer({ isOpen, onClose, title, children, width = 'max-w-md' }) {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-road-950/75 backdrop-blur-sm transition-opacity" onClick={onClose} />
      <div className="fixed inset-y-0 right-0 pl-10 max-w-full flex">
        <div className={\`w-screen \${width} bg-road-900 border-l border-slate-800 shadow-2xl flex flex-col\`}>
          <div className="px-6 py-5 border-b border-slate-800 flex items-center justify-between bg-road-900/90">
            <h2 className="text-lg font-bold text-slate-100">{title}</h2>
            <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-white hover:bg-road-800 rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
`);

write('src/components/common/BottomSheet.jsx', `
import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export function BottomSheet({ isOpen, onClose, title, children }) {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="fixed inset-0 bg-road-950/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-road-900 border-t border-slate-700 rounded-t-3xl shadow-2xl p-6 z-10 max-h-[85vh] overflow-y-auto animate-in slide-in-from-bottom duration-300">
        <div className="w-12 h-1.5 bg-slate-700 rounded-full mx-auto mb-4" />
        {title && (
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
            <h3 className="text-base font-bold text-slate-100">{title}</h3>
            <button onClick={onClose} className="text-slate-400 hover:text-white p-1">
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
        <div>{children}</div>
      </div>
    </div>
  );
}
`);

write('src/components/common/Badge.jsx', `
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
    <span className={\`inline-flex items-center gap-1 font-medium rounded-full border \${sizeClasses[size] || sizeClasses.sm} \${variantClasses[variant] || variantClasses.slate} \${className}\`}>
      {children}
    </span>
  );
}
`);

write('src/components/common/StatusIndicator.jsx', `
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
          <span className={\`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 \${config.pulseColor}\`} />
        )}
        <span className={\`relative inline-flex rounded-full h-2.5 w-2.5 \${config.color}\`} />
      </span>
      <span className="text-xs font-semibold tracking-wide text-slate-200">{displayText}</span>
    </div>
  );
}
`);
