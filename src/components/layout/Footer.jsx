import React from 'react';

export function Footer() {
  return (
    <footer className="w-full border-t border-slate-800/80 py-6 text-center text-xs text-slate-500">
      © {new Date().getFullYear()} Roadmate • Two-wheeler roadside assistance
    </footer>
  );
}
