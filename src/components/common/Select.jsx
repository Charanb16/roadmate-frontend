import React, { forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';

export const Select = forwardRef(function Select({
  label,
  options = [],
  error,
  helperText,
  required,
  className = '',
  containerClassName = '',
  placeholder = 'Select an option',
  ...props
}, ref) {
  return (
    <div className={`w-full ${containerClassName}`}>
      {label && (
        <label className="block text-xs font-semibold text-slate-300 mb-1.5 tracking-wide uppercase">
          {label} {required && <span className="text-safety-500">*</span>}
        </label>
      )}
      <div className="relative rounded-xl">
        <select
          ref={ref}
          className={`w-full appearance-none bg-road-900/90 border rounded-xl px-3.5 py-2.5 pr-10 text-sm text-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-safety-500/50 focus:border-safety-500 ${
            error ? 'border-rose-500/80' : 'border-slate-800 hover:border-slate-700'
          } ${className}`}
          {...props}
        >
          {placeholder && <option value="" className="bg-road-900 text-slate-400">{placeholder}</option>}
          {options.map((opt) => (
            <option key={opt.value || opt.id} value={opt.value || opt.id} className="bg-road-900 text-slate-100">
              {opt.label || opt.name}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
          <ChevronDown className="w-4 h-4" />
        </div>
      </div>
      {error && <p className="mt-1.5 text-xs text-rose-400">{error}</p>}
      {helperText && !error && <p className="mt-1.5 text-xs text-slate-400">{helperText}</p>}
    </div>
  );
});
