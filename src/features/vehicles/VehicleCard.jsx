import React from 'react';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { formatRegNumber } from '../../utils/formatters';
import { Car, Zap, Bike, Truck, ShieldCheck, MoreVertical, Edit2, Trash2 } from 'lucide-react';

export function VehicleCard({ vehicle, onEdit, onDelete, onSelect, isSelected = false }) {
  const getVehicleIcon = () => {
    switch (vehicle.vehicle_type) {
      case 'ev': return <Zap className="w-6 h-6 text-cyan-400" />;
      case 'motorcycle': return <Bike className="w-6 h-6 text-amber-400" />;
      case 'commercial': return <Truck className="w-6 h-6 text-emerald-400" />;
      default: return <Car className="w-6 h-6 text-safety-400" />;
    }
  };

  return (
    <Card
      variant={isSelected ? 'amber' : 'default'}
      className={`relative transition-all ${onSelect ? 'cursor-pointer hover:border-safety-500/60' : ''}`}
      onClick={() => onSelect && onSelect(vehicle)}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-road-800/90 border border-slate-700/60">
            {getVehicleIcon()}
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-100">{vehicle.make} {vehicle.model}</h4>
            <span className="font-mono text-xs text-safety-400 font-bold bg-road-950 px-2 py-0.5 rounded border border-slate-800 inline-block mt-0.5">
              {formatRegNumber(vehicle.registration_number)}
            </span>
          </div>
        </div>

        {vehicle.is_primary && (
          <Badge variant="verified" size="xs">
            <ShieldCheck className="w-3 h-3" /> Primary
          </Badge>
        )}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-xs text-slate-400">
        <div className="flex items-center gap-3">
          <span>{vehicle.year}</span>
          <span>•</span>
          <span className="uppercase font-semibold text-slate-300">{vehicle.fuel_type}</span>
          {vehicle.color && (
            <>
              <span>•</span>
              <span>{vehicle.color}</span>
            </>
          )}
        </div>

        {(onEdit || onDelete) && (
          <div className="flex items-center gap-1">
            {onEdit && (
              <button
                onClick={(e) => { e.stopPropagation(); onEdit(vehicle); }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-road-800"
                title="Edit Vehicle"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
            )}
            {onDelete && (
              <button
                onClick={(e) => { e.stopPropagation(); onDelete(vehicle); }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-road-800"
                title="Delete Vehicle"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}
