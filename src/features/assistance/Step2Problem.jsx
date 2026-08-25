import React from 'react';
import { ASSISTANCE_CATEGORIES } from '../../constants/assistanceTypes';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { formatINR } from '../../utils/formatters';
import {
  CircleDot,
  Zap,
  AlertTriangle,
  Gauge,
  Flame,
  Fuel,
  Cpu,
  BatteryCharging,
  Truck,
  HelpCircle,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';

const iconMap = {
  CircleDot: CircleDot,
  Zap: Zap,
  AlertTriangle: AlertTriangle,
  Gauge: Gauge,
  Flame: Flame,
  Fuel: Fuel,
  Cpu: Cpu,
  BatteryCharging: BatteryCharging,
  Truck: Truck,
  HelpCircle: HelpCircle
};

export function Step2Problem({ selectedProblem, onSelectProblem, onNext, onBack }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-slate-100 mb-1">Step 2: What vehicle problem occurred?</h2>
        <p className="text-xs text-slate-400">Select the issue closest to your situation. If unsure, choose diagnostic inspection.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {ASSISTANCE_CATEGORIES.map((cat) => {
          const Icon = iconMap[cat.icon] || HelpCircle;
          const isSelected = selectedProblem?.id === cat.id;

          return (
            <Card
              key={cat.id}
              variant={isSelected ? 'amber' : 'interactive'}
              onClick={() => onSelectProblem(cat)}
              className={`flex flex-col justify-between p-4 transition-all ${
                isSelected ? 'ring-2 ring-safety-500 shadow-glow-amber' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <div className={`p-2.5 rounded-xl ${
                    cat.id === 'unknown' ? 'bg-slate-800 text-slate-300' :
                    cat.id === 'ev' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30' :
                    cat.color === 'emergency' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30' :
                    'bg-amber-500/10 text-safety-400 border border-amber-500/30'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-300 bg-road-950 px-2 py-0.5 rounded border border-slate-800">
                    Est. {formatINR(cat.estimatedCost)}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-slate-100 mb-1">{cat.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">{cat.description}</p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                <span>{cat.category}</span>
                {isSelected && <span className="text-safety-400 font-bold">Selected ✓</span>}
              </div>
            </Card>
          );
        })}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-800">
        <Button variant="secondary" onClick={onBack} leftIcon={<ArrowLeft className="w-4 h-4" />}>
          Back
        </Button>
        <Button
          variant="primary"
          size="lg"
          disabled={!selectedProblem}
          onClick={onNext}
          rightIcon={<ArrowRight className="w-4 h-4" />}
        >
          Continue: Describe Issue
        </Button>
      </div>
    </div>
  );
}
