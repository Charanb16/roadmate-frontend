import React, { useEffect, useState } from 'react';
import { serviceService } from '../../services/api/serviceService';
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
  const [services, setServices] = useState([]);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    serviceService.getServices().then(setServices).catch(() => setLoadError(true));
  }, []);

  // Names and prices come from the server; icons and safety tips stay local.
  const options = services.map((service) => {
    const extra = ASSISTANCE_CATEGORIES.find((c) => c.category === service.category) || {};
    return {
      ...extra,
      id: service.id,
      title: service.name,
      category: service.category,
      price: Number(service.base_price),
      parts: service.parts || []
    };
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-slate-100 mb-1">Step 2: What vehicle problem occurred?</h2>
        <p className="text-xs text-slate-400">The price shown is fixed. Parts cost extra only if fitted, at the listed price.</p>
        {loadError && <p className="text-xs text-rose-400 mt-2">Could not load prices. Check your connection and reload.</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {options.map((cat) => {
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
                    cat.category === 'Other' ? 'bg-slate-800 text-slate-300' :
                    cat.category === 'EV' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30' :
                    cat.color === 'emergency' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30' :
                    'bg-amber-500/10 text-safety-400 border border-amber-500/30'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-300 bg-road-950 px-2 py-0.5 rounded border border-slate-800">
                    {formatINR(cat.price)}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-slate-100 mb-1">{cat.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{cat.description}</p>
                {cat.parts.length > 0 && (
                  <p className="text-[11px] text-slate-400 mt-2">
                    Parts if needed: {cat.parts.map((p) => `${p.name} ${formatINR(Number(p.price))}`).join(', ')}
                  </p>
                )}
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
