import React, { useState } from 'react';
import { VehicleCard } from '../vehicles/VehicleCard';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { Plus, ArrowRight, Car } from 'lucide-react';

export function Step1Vehicle({ vehicles, selectedVehicle, onSelectVehicle, onAddNewVehicle, onNext }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-slate-100 mb-1">Step 1: Which vehicle needs help?</h2>
        <p className="text-xs text-slate-400">Select the vehicle stranded on the road or enter temporary vehicle details.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {vehicles.map((v) => (
          <VehicleCard
            key={v.id}
            vehicle={v}
            isSelected={selectedVehicle?.id === v.id}
            onSelect={() => onSelectVehicle(v)}
          />
        ))}

        <Card
          variant="interactive"
          onClick={onAddNewVehicle}
          className="flex flex-col items-center justify-center p-6 border-dashed border-slate-700 min-h-[140px] text-center"
        >
          <div className="p-3 rounded-full bg-road-800 text-safety-400 mb-2">
            <Plus className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold text-slate-200">Add Another Vehicle</span>
          <span className="text-[11px] text-slate-400">Motorcycle, EV, Car or Truck</span>
        </Card>
      </div>

      <div className="flex items-center justify-end pt-4 border-t border-slate-800">
        <Button
          variant="primary"
          size="lg"
          disabled={!selectedVehicle}
          onClick={onNext}
          rightIcon={<ArrowRight className="w-4 h-4" />}
        >
          Continue: Select Vehicle Issue
        </Button>
      </div>
    </div>
  );
}
