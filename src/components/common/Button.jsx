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
      className={`${baseClasses} ${sizeClasses[size] || sizeClasses.md} ${variantClasses[variant] || variantClasses.primary} ${className}`}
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
