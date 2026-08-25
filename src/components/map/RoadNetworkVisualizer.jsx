import React, { useState, useEffect } from 'react';
import { Wrench, ShieldCheck, Zap, Radio, PhoneCall, CheckCircle2 } from 'lucide-react';

export function RoadNetworkVisualizer() {
  const [pulseIndex, setPulseIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPulseIndex((prev) => (prev + 1) % 4);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const nodes = [
    { id: 'highway_corridor', name: 'NH-16 Highway, Toll Sector 4', lat: '17.72° N', lng: '83.30° E', status: 'Specialist En Route', eta: '12 min', type: 'emergency' },
    { id: 'city_junction', name: 'Tech Park Expressway Gate 2', lat: '17.69° N', lng: '83.22° E', status: 'Battery Jumpstarted', eta: 'Completed', type: 'success' },
    { id: 'remote_road', name: 'Coastal Valley Ghat Road KM 18', lat: '17.79° N', lng: '83.35° E', status: 'Flatbed Towing Assigned', eta: '18 min', type: 'progress' },
    { id: 'ev_hub', name: 'Outer Ring Road Charging Node', lat: '17.65° N', lng: '83.18° E', status: 'EV Mobile Boost Active', eta: '8 min', type: 'telemetry' }
  ];

  return (
    <div className="relative w-full h-[420px] rounded-3xl bg-gradient-to-b from-road-900/90 to-road-950/90 border border-slate-800 p-6 overflow-hidden shadow-2xl">
      {/* Grid overlay & Highway lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1E293B15_1px,transparent_1px),linear-gradient(to_bottom,#1E293B15_1px,transparent_1px)] bg-[size:32px_32px]" />
      
      {/* Curved SVG Road Arteries */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40" preserveAspectRatio="none" viewBox="0 0 800 420">
        <path d="M 50 350 Q 250 80 450 220 T 750 120" fill="none" stroke="#334155" strokeWidth="6" />
        <path d="M 50 350 Q 250 80 450 220 T 750 120" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="10 10" className="animate-pulse" />
        
        <path d="M 120 50 Q 300 320 680 340" fill="none" stroke="#1E293B" strokeWidth="4" />
        <path d="M 120 50 Q 300 320 680 340" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeDasharray="6 6" />
      </svg>

      {/* Floating Radar Scanner Circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full border border-safety-500/20 pointer-events-none flex items-center justify-center">
        <div className="w-48 h-48 rounded-full border border-safety-500/30" />
        <div className="w-24 h-24 rounded-full bg-safety-500/5 animate-radar-ping" />
        <div className="absolute inset-0 rounded-full border-t border-safety-500/40 animate-radar" />
      </div>

      {/* Active Dispatch Cards */}
      <div className="relative z-10 flex flex-col justify-between h-full">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-road-900/90 border border-slate-700/80 shadow-md">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-xs font-mono font-bold text-slate-200">LIVE FLEET DISPATCH MATRIX</span>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 font-mono">
            <span>NH-16 & REGIONAL HIGHWAYS</span>
          </div>
        </div>

        {/* Live Dispatched Case Spotlight */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-auto">
          {nodes.map((node, i) => {
            const isSelected = i === pulseIndex;
            return (
              <div
                key={node.id}
                onClick={() => setPulseIndex(i)}
                className={`p-3.5 rounded-2xl border transition-all duration-300 cursor-pointer backdrop-blur-md ${
                  isSelected
                    ? 'bg-road-850/95 border-safety-500/60 shadow-glow-amber scale-[1.02]'
                    : 'bg-road-900/70 border-slate-800/80 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-bold text-slate-100 flex items-center gap-1.5">
                    {node.type === 'emergency' && <Wrench className="w-3.5 h-3.5 text-safety-400" />}
                    {node.type === 'success' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                    {node.type === 'progress' && <Radio className="w-3.5 h-3.5 text-amber-400" />}
                    {node.type === 'telemetry' && <Zap className="w-3.5 h-3.5 text-cyan-400" />}
                    {node.name}
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    node.type === 'success' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-safety-500/20 text-safety-300'
                  }`}>
                    {node.eta}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="font-mono">{node.lat}, {node.lng}</span>
                  <span className="text-slate-300 font-medium">{node.status}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
