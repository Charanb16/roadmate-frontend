import React, { forwardRef } from 'react';

export const Textarea = forwardRef(function Textarea({
  label,
  error,
  helperText,
  required,
  rows = 3,
  className = '',
  containerClassName = '',
  ...props
}, ref) {
  return (
    <div className={`w-full ${containerClassName}`}>
      {label && (
        <label className="block text-xs font-semibold text-slate-300 mb-1.5 tracking-wide uppercase">
          {label} {required && <span className="text-safety-500">*</span>}
        </label>
      )}
      <textarea
        ref={ref}
        rows={rows}
        className={`w-full bg-road-900/90 border rounded-xl px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-safety-500/50 focus:border-safety-500 ${
          error ? 'border-rose-500/80 focus:border-rose-500' : 'border-slate-800 hover:border-slate-700'
        } ${className}`}
        {...props}
      />
      {error && <p className="mt-1.5 text-xs text-rose-400">{error}</p>}
      {helperText && !error && <p className="mt-1.5 text-xs text-slate-400">{helperText}</p>}
    </div>
  );
});
