const fs = require('fs');
const path = require('path');

function write(relPath, content) {
  const fullPath = path.join(__dirname, '..', relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
  console.log('Wrote: ' + relPath);
}

write('src/components/common/Button.jsx', `
import React from 'react';
import { Loader2 } from 'lucide-react';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  className = '',
  type = 'button',
  onClick,
  ...props
}) {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-road-950 disabled:opacity-50 disabled:cursor-not-allowed select-none active:scale-[0.98]';

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    md: 'px-4 py-2.5 text-sm gap-2',
    lg: 'px-6 py-3.5 text-base gap-2.5 font-semibold'
  };

  const variantClasses = {
    primary: 'bg-safety-500 hover:bg-safety-400 text-road-950 shadow-glow-amber focus:ring-safety-500 font-semibold',
    safety: 'bg-gradient-to-r from-safety-500 to-amber-500 hover:from-safety-400 hover:to-amber-400 text-road-950 shadow-glow-amber font-bold',
    emergency: 'bg-emergency-600 hover:bg-emergency-500 text-white shadow-glow-rose focus:ring-emergency-500 font-bold',
    secondary: 'bg-road-800 hover:bg-road-700 text-slate-100 border border-slate-700/60 focus:ring-road-600',
    outline: 'bg-transparent hover:bg-road-800/80 text-slate-200 border border-slate-700 focus:ring-road-600',
    ghost: 'bg-transparent hover:bg-road-800 text-slate-300 hover:text-white focus:ring-slate-700',
    danger: 'bg-rose-900/40 hover:bg-rose-900/60 text-rose-300 border border-rose-800/60 focus:ring-rose-600'
  };

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={\`\${baseClasses} \${sizeClasses[size] || sizeClasses.md} \${variantClasses[variant] || variantClasses.primary} \${className}\`}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin text-current" />
      ) : (
        leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>
      )}
      <span>{children}</span>
      {!isLoading && rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
    </button>
  );
}
`);

write('src/components/common/Input.jsx', `
import React, { forwardRef } from 'react';

export const Input = forwardRef(function Input({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  className = '',
  containerClassName = '',
  required,
  ...props
}, ref) {
  return (
    <div className={\`w-full \${containerClassName}\`}>
      {label && (
        <label className="block text-xs font-semibold text-slate-300 mb-1.5 tracking-wide uppercase">
          {label} {required && <span className="text-safety-500">*</span>}
        </label>
      )}
      <div className="relative rounded-xl shadow-sm">
        {leftIcon && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            {leftIcon}
          </div>
        )}
        <input
          ref={ref}
          className={\`w-full bg-road-900/90 border rounded-xl px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-safety-500/50 focus:border-safety-500 disabled:opacity-60 disabled:cursor-not-allowed \${
            leftIcon ? 'pl-10' : ''
          } \${rightIcon ? 'pr-10' : ''} \${
            error ? 'border-rose-500/80 focus:border-rose-500 focus:ring-rose-500/30' : 'border-slate-800 hover:border-slate-700'
          } \${className}\`}
          {...props}
        />
        {rightIcon && (
          <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400">
            {rightIcon}
          </div>
        )}
      </div>
      {error ? (
        <p className="mt-1.5 text-xs text-rose-400 font-medium flex items-center gap-1">
          <span>•</span> {error}
        </p>
      ) : helperText ? (
        <p className="mt-1.5 text-xs text-slate-400">{helperText}</p>
      ) : null}
    </div>
  );
});
`);

write('src/components/common/Select.jsx', `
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
    <div className={\`w-full \${containerClassName}\`}>
      {label && (
        <label className="block text-xs font-semibold text-slate-300 mb-1.5 tracking-wide uppercase">
          {label} {required && <span className="text-safety-500">*</span>}
        </label>
      )}
      <div className="relative rounded-xl">
        <select
          ref={ref}
          className={\`w-full appearance-none bg-road-900/90 border rounded-xl px-3.5 py-2.5 pr-10 text-sm text-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-safety-500/50 focus:border-safety-500 \${
            error ? 'border-rose-500/80' : 'border-slate-800 hover:border-slate-700'
          } \${className}\`}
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
`);

write('src/components/common/Textarea.jsx', `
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
    <div className={\`w-full \${containerClassName}\`}>
      {label && (
        <label className="block text-xs font-semibold text-slate-300 mb-1.5 tracking-wide uppercase">
          {label} {required && <span className="text-safety-500">*</span>}
        </label>
      )}
      <textarea
        ref={ref}
        rows={rows}
        className={\`w-full bg-road-900/90 border rounded-xl px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-safety-500/50 focus:border-safety-500 \${
          error ? 'border-rose-500/80 focus:border-rose-500' : 'border-slate-800 hover:border-slate-700'
        } \${className}\`}
        {...props}
      />
      {error && <p className="mt-1.5 text-xs text-rose-400">{error}</p>}
      {helperText && !error && <p className="mt-1.5 text-xs text-slate-400">{helperText}</p>}
    </div>
  );
});
`);

write('src/components/common/Search.jsx', `
import React from 'react';
import { Search as SearchIcon, X } from 'lucide-react';

export function Search({ value, onChange, onClear, placeholder = 'Search...', className = '' }) {
  return (
    <div className={\`relative w-full \${className}\`}>
      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
        <SearchIcon className="w-4 h-4" />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-road-900/90 border border-slate-800 rounded-xl pl-10 pr-9 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-safety-500 focus:ring-1 focus:ring-safety-500"
      />
      {value && (
        <button
          type="button"
          onClick={() => (onClear ? onClear() : onChange(''))}
          className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-200"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
`);
