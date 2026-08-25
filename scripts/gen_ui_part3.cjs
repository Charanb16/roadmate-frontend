const fs = require('fs');
const path = require('path');

function write(relPath, content) {
  const fullPath = path.join(__dirname, '..', relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
  console.log('Wrote: ' + relPath);
}

write('src/components/common/Avatar.jsx', `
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
      <div className={\`rounded-full overflow-hidden border-2 border-slate-700 bg-road-800 flex items-center justify-center text-slate-200 \${sizeClasses[size] || sizeClasses.md} \${className}\`}>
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
`);

write('src/components/common/Rating.jsx', `
import React from 'react';
import { Star } from 'lucide-react';

export function Rating({
  value = 5,
  onChange,
  max = 5,
  size = 'md',
  showCount = false,
  count = 0,
  readonly = false
}) {
  const starSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-5 h-5',
    lg: 'w-7 h-7'
  };

  return (
    <div className="inline-flex items-center gap-1.5">
      <div className="flex items-center gap-1">
        {Array.from({ length: max }).map((_, i) => {
          const starVal = i + 1;
          const isFilled = starVal <= value;
          return (
            <button
              key={i}
              type="button"
              disabled={readonly}
              onClick={() => onChange && onChange(starVal)}
              className={\`\${readonly ? 'cursor-default' : 'cursor-pointer hover:scale-110 transition-transform'} text-amber-400 focus:outline-none\`}
            >
              <Star
                className={\`\${starSizes[size] || starSizes.md} \${isFilled ? 'fill-amber-400 text-amber-400' : 'text-slate-600'}\`}
              />
            </button>
          );
        })}
      </div>
      {showCount && (
        <span className="text-xs font-semibold text-slate-300">
          {Number(value).toFixed(1)} {count > 0 && <span className="text-slate-500 font-normal">({count})</span>}
        </span>
      )}
    </div>
  );
}
`);

write('src/components/common/Tabs.jsx', `
import React from 'react';

export function Tabs({ tabs, activeTab, onChange, className = '' }) {
  return (
    <div className={\`flex items-center gap-1 p-1 bg-road-900 border border-slate-800 rounded-xl \${className}\`}>
      {tabs.map(tab => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={\`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold transition-all \${
              isActive
                ? 'bg-safety-500 text-road-950 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-road-800/60'
            }\`}
          >
            {tab.icon && <span>{tab.icon}</span>}
            <span>{tab.label}</span>
            {tab.count !== undefined && (
              <span className={\`text-[10px] px-1.5 py-0.2 rounded-full \${isActive ? 'bg-road-950/30 text-road-950 font-bold' : 'bg-road-800 text-slate-400'}\`}>
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
`);

write('src/components/common/Toast.jsx', `
import React from 'react';
import { useNotification } from '../../context/NotificationContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export function ToastContainer() {
  const { toasts, removeToast } = useNotification();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map(t => (
        <div
          key={t.id}
          className={\`pointer-events-auto flex items-start gap-3 p-4 rounded-xl border shadow-2xl backdrop-blur-md animate-in slide-in-from-bottom-5 duration-200 \${
            t.type === 'success' ? 'bg-emerald-950/90 border-emerald-500/40 text-emerald-200' :
            t.type === 'error' ? 'bg-rose-950/90 border-rose-500/40 text-rose-200' :
            t.type === 'warning' ? 'bg-amber-950/90 border-amber-500/40 text-amber-200' :
            'bg-road-900/95 border-slate-700 text-slate-100'
          }\`}
        >
          <div className="shrink-0 mt-0.5">
            {t.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
            {t.type === 'error' && <AlertCircle className="w-5 h-5 text-rose-400" />}
            {t.type === 'warning' && <AlertCircle className="w-5 h-5 text-amber-400" />}
            {t.type === 'info' && <Info className="w-5 h-5 text-cyan-400" />}
          </div>
          <div className="flex-1 text-sm font-medium">{t.message}</div>
          <button onClick={() => removeToast(t.id)} className="text-slate-400 hover:text-white p-0.5">
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
`);

write('src/components/common/Alert.jsx', `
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
    <div className={\`p-4 rounded-xl border flex items-start gap-3 \${conf.bg} \${className}\`}>
      <div className="shrink-0 mt-0.5">{conf.icon}</div>
      <div className="flex-1 text-sm">
        {title && <h5 className="font-bold mb-1">{title}</h5>}
        <div className="text-slate-300 leading-relaxed">{children}</div>
      </div>
    </div>
  );
}
`);

write('src/components/common/ConfirmationDialog.jsx', `
import React from 'react';
import { Modal } from './Modal';
import { Button } from './Button';
import { AlertTriangle } from 'lucide-react';

export function ConfirmationDialog({
  isOpen,
  onClose,
  onConfirm,
  title = 'Are you sure?',
  message = 'This action cannot be undone.',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  isDanger = false,
  isLoading = false
}) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-md">
      <div className="text-center sm:text-left">
        <div className="flex items-center gap-3 mb-4">
          <div className={\`p-3 rounded-xl \${isDanger ? 'bg-rose-500/10 text-rose-400' : 'bg-amber-500/10 text-amber-400'}\`}>
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-100">{title}</h3>
          </div>
        </div>
        <p className="text-sm text-slate-300 mb-6 leading-relaxed">{message}</p>
        <div className="flex items-center justify-end gap-3">
          <Button variant="secondary" onClick={onClose} disabled={isLoading}>
            {cancelText}
          </Button>
          <Button
            variant={isDanger ? 'danger' : 'primary'}
            onClick={onConfirm}
            isLoading={isLoading}
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
`);

write('src/components/common/Table.jsx', `
import React from 'react';

export function Table({ columns, data = [], emptyMessage = 'No records found.', onRowClick }) {
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-slate-800 bg-road-900/60">
      <table className="w-full text-left text-sm text-slate-300">
        <thead className="bg-road-950/80 text-xs uppercase font-bold text-slate-400 tracking-wider border-b border-slate-800">
          <tr>
            {columns.map((col, idx) => (
              <th key={idx} className={\`px-5 py-3.5 \${col.className || ''}\`}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/80 font-normal">
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-5 py-8 text-center text-slate-500 italic">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, rowIdx) => (
              <tr
                key={row.id || rowIdx}
                onClick={() => onRowClick && onRowClick(row)}
                className={\`transition-colors \${
                  onRowClick ? 'hover:bg-road-800/50 cursor-pointer' : 'hover:bg-road-850/30'
                }\`}
              >
                {columns.map((col, colIdx) => (
                  <td key={colIdx} className={\`px-5 py-4 \${col.className || ''}\`}>
                    {col.render ? col.render(row) : row[col.accessor]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
`);

write('src/components/common/Pagination.jsx', `
import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function Pagination({ currentPage = 1, totalPages = 1, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-between px-2 py-3">
      <div className="text-xs text-slate-400">
        Page <span className="font-semibold text-slate-200">{currentPage}</span> of <span className="font-semibold text-slate-200">{totalPages}</span>
      </div>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          className="p-2 rounded-lg border border-slate-800 text-slate-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-road-800"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          className="p-2 rounded-lg border border-slate-800 text-slate-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-road-800"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
`);

write('src/components/common/Skeleton.jsx', `
import React from 'react';

export function Skeleton({ className = '' }) {
  return <div className={\`bg-road-800/80 rounded-xl animate-shimmer \${className}\`} />;
}
`);

write('src/components/common/EmptyState.jsx', `
import React from 'react';
import { Button } from './Button';

export function EmptyState({
  icon,
  title = 'No items found',
  description = 'There are no records to display at this moment.',
  actionLabel,
  onAction,
  className = ''
}) {
  return (
    <div className={\`flex flex-col items-center justify-center p-8 text-center rounded-2xl border border-dashed border-slate-800 bg-road-900/30 \${className}\`}>
      {icon && <div className="p-4 rounded-2xl bg-road-800/50 text-slate-400 mb-3">{icon}</div>}
      <h4 className="text-base font-bold text-slate-200 mb-1">{title}</h4>
      <p className="text-xs text-slate-400 max-w-sm mb-5 leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <Button variant="primary" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
`);

write('src/components/common/ErrorState.jsx', `
import React from 'react';
import { AlertOctagon, RefreshCw } from 'lucide-react';
import { Button } from './Button';

export function ErrorState({
  title = 'Unable to connect to Roadmate',
  message = 'We encountered an error communicating with the roadside assistance service.',
  onRetry
}) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center rounded-2xl border border-rose-900/40 bg-rose-950/20 my-4">
      <div className="p-3 bg-rose-900/30 rounded-2xl text-rose-400 mb-3">
        <AlertOctagon className="w-8 h-8" />
      </div>
      <h3 className="text-base font-bold text-slate-100 mb-1">{title}</h3>
      <p className="text-xs text-slate-400 max-w-md mb-4">{message}</p>
      {onRetry && (
        <Button variant="secondary" size="sm" onClick={onRetry} leftIcon={<RefreshCw className="w-3.5 h-3.5" />}>
          Retry Connection
        </Button>
      )}
    </div>
  );
}
`);

write('src/components/common/LoadingState.jsx', `
import React from 'react';
import { Loader2 } from 'lucide-react';

export function LoadingState({ message = 'Loading roadside assistance data...' }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] p-8 text-center">
      <div className="relative flex items-center justify-center w-14 h-14 mb-4">
        <div className="absolute inset-0 rounded-full border-2 border-safety-500/20 border-t-safety-500 animate-spin" />
        <Loader2 className="w-6 h-6 text-safety-500 animate-spin" />
      </div>
      <p className="text-sm font-semibold text-slate-300 tracking-wide">{message}</p>
    </div>
  );
}
`);

write('src/components/common/ApiModeToggle.jsx', `
import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { getApiMode } from '../../services/api/client';

export function ApiModeToggle() {
  const { role, switchDemoRole } = useAuth();
  const mode = getApiMode();

  return (
    <div className="hidden lg:flex items-center gap-2 text-xs bg-road-900/90 border border-slate-800/90 rounded-xl px-3 py-1.5 backdrop-blur-md">
      <div className="flex items-center gap-1.5 pr-2 border-r border-slate-800">
        <span className={\`w-2 h-2 rounded-full \${mode === 'LIVE_DRF_BACKEND' ? 'bg-emerald-400 animate-pulse' : 'bg-safety-400'}\`} />
        <span className="text-[11px] font-mono text-slate-300">
          {mode === 'LIVE_DRF_BACKEND' ? 'DRF API: Live' : 'DRF Engine: Demo'}
        </span>
      </div>

      <span className="text-slate-500 text-[10px]">Switch Role:</span>
      <div className="flex items-center gap-1">
        <button
          onClick={() => switchDemoRole('COMMUTER')}
          className={\`px-2 py-0.5 rounded text-[11px] font-medium transition-colors \${
            role === 'COMMUTER' ? 'bg-safety-500 text-road-950 font-bold' : 'text-slate-400 hover:text-slate-200'
          }\`}
        >
          Commuter
        </button>
        <button
          onClick={() => switchDemoRole('PROVIDER')}
          className={\`px-2 py-0.5 rounded text-[11px] font-medium transition-colors \${
            role === 'PROVIDER' ? 'bg-cyan-500 text-road-950 font-bold' : 'text-slate-400 hover:text-slate-200'
          }\`}
        >
          Provider
        </button>
        <button
          onClick={() => switchDemoRole('ADMIN')}
          className={\`px-2 py-0.5 rounded text-[11px] font-medium transition-colors \${
            role === 'ADMIN' ? 'bg-rose-500 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
          }\`}
        >
          Admin
        </button>
      </div>
    </div>
  );
}
`);
