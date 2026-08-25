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
