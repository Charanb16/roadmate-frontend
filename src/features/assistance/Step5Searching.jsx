import React, { useState, useEffect } from 'react';
import { Wrench, ShieldCheck, Navigation, Radio } from 'lucide-react';

export function Step5Searching({ onFound }) {
  const [phaseIndex, setPhaseIndex] = useState(0);

  const phases = [
    { title: 'Scanning Nearest Highway Specialists...', desc: 'Checking real-time GPS telemetry within 10 km corridor', radius: '10 km' },
    { title: 'Expanding Regional Coverage...', desc: 'Contacting certified mobile workshop vans & flatbed units', radius: '25 km' },
    { title: 'Matching Certified Automobile Specialist...', desc: 'Checking ITI qualifications and specialized diagnostic equipment', radius: '35 km' }
  ];

  useEffect(() => {
    const timer1 = setTimeout(() => setPhaseIndex(1), 1600);
    const timer2 = setTimeout(() => setPhaseIndex(2), 3200);
    const timer3 = setTimeout(() => onFound(), 4800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onFound]);

  return (
    <div className="py-12 flex flex-col items-center justify-center text-center max-w-lg mx-auto space-y-8">
      {/* Animated Multi-Ring Radar Graphic */}
      <div className="relative w-48 h-48 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border-2 border-safety-500/20 animate-ping" />
        <div className="w-36 h-36 rounded-full border border-safety-500/30 flex items-center justify-center">
          <div className="w-24 h-24 rounded-full bg-safety-500/10 border border-safety-500/50 flex items-center justify-center shadow-glow-amber">
            <Wrench className="w-8 h-8 text-safety-400 animate-spin-slow" />
          </div>
        </div>
        <div className="absolute inset-0 rounded-full border-t-2 border-safety-500 animate-radar" />
      </div>

      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-safety-400 bg-safety-500/10 px-3 py-1 rounded-full border border-safety-500/30">
          <Radio className="w-3.5 h-3.5 animate-pulse" /> SEARCH RADIUS: {phases[phaseIndex].radius}
        </span>
        <h3 className="text-xl font-extrabold text-slate-100 tracking-tight">
          {phases[phaseIndex].title}
        </h3>
        <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
          {phases[phaseIndex].desc}
        </p>
      </div>

      {/* Progress Track */}
      <div className="w-full max-w-xs bg-road-900 rounded-full h-2 overflow-hidden border border-slate-800">
        <div
          className="bg-gradient-to-r from-safety-500 to-amber-400 h-full transition-all duration-700"
          style={{ width: `${((phaseIndex + 1) / 3) * 100}%` }}
        />
      </div>
    </div>
  );
}
