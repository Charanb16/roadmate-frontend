import React from 'react';
import { useAssistanceProgression } from '../../hooks/useAssistanceProgression';
import { CheckCircle2, Clock, Circle } from 'lucide-react';

export function TimelineTracker({ status = 'ACCEPTED' }) {
  const { steps, currentStepIndex, isCompleted, isCancelled } = useAssistanceProgression(status);

  if (isCancelled) {
    return (
      <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-900/50 text-rose-300 text-xs font-semibold text-center">
        This assistance request has been cancelled.
      </div>
    );
  }

  return (
    <div className="w-full py-4">
      <div className="relative flex items-center justify-between">
        {/* Connecting Progress Line */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-road-800 w-full z-0" />
        <div
          className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-safety-500 transition-all duration-500 z-0"
          style={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
        />

        {steps.map((s, idx) => {
          const isDone = idx <= currentStepIndex;
          const isCurrent = idx === currentStepIndex;

          return (
            <div key={s.key} className="relative z-10 flex flex-col items-center group">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  isDone
                    ? 'bg-safety-500 border-safety-400 text-road-950 font-bold shadow-glow-amber'
                    : 'bg-road-900 border-slate-700 text-slate-500'
                } ${isCurrent ? 'ring-4 ring-safety-500/20 scale-110' : ''}`}
              >
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <span className="text-[10px]">{idx + 1}</span>
                )}
              </div>
              <span className={`text-[11px] font-semibold mt-2 text-center max-w-[70px] hidden sm:block ${
                isCurrent ? 'text-safety-400 font-bold' : isDone ? 'text-slate-200' : 'text-slate-500'
              }`}>
                {s.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
