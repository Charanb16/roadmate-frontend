const fs = require('fs');
const path = require('path');

function write(relPath, content) {
  const fullPath = path.join(__dirname, '..', relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
  console.log('Wrote: ' + relPath);
}

// 1. Step1Vehicle.jsx
write('src/features/assistance/Step1Vehicle.jsx', `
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
`);

// 2. Step2Problem.jsx
write('src/features/assistance/Step2Problem.jsx', `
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
              className={\`flex flex-col justify-between p-4 transition-all \${
                isSelected ? 'ring-2 ring-safety-500 shadow-glow-amber' : ''
              }\`}
            >
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <div className={\`p-2.5 rounded-xl \${
                    cat.id === 'unknown' ? 'bg-slate-800 text-slate-300' :
                    cat.id === 'ev' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30' :
                    cat.color === 'emergency' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30' :
                    'bg-amber-500/10 text-safety-400 border border-amber-500/30'
                  }\`}>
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
`);

// 3. Step3Describe.jsx
write('src/features/assistance/Step3Describe.jsx', `
import React from 'react';
import { Textarea } from '../../components/common/Textarea';
import { Button } from '../../components/common/Button';
import { Alert } from '../../components/common/Alert';
import { ArrowRight, ArrowLeft, ShieldAlert } from 'lucide-react';

export function Step3Describe({ problemData, description, onDescriptionChange, onNext, onBack }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-slate-100 mb-1">Step 3: Tell us what happened</h2>
        <p className="text-xs text-slate-400">Provide any specific symptoms or sounds to help the responding specialist pack the right tools.</p>
      </div>

      {problemData?.safetyTips && (
        <Alert variant="warning" title="Immediate Roadside Safety Guideline">
          {problemData.safetyTips}
        </Alert>
      )}

      <div className="bg-road-900/80 p-5 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between text-xs pb-3 border-b border-slate-800">
          <span className="text-slate-400">Selected Category:</span>
          <span className="font-bold text-safety-400">{problemData?.title}</span>
        </div>

        <Textarea
          label="Detailed Problem Symptoms"
          rows={4}
          required
          placeholder="e.g. Engine shut off while driving at 60 km/h, smoke from front grill, battery warning light came on..."
          value={description}
          onChange={(e) => onDescriptionChange(e.target.value)}
          helperText="Include any error codes, warning lights, or smells noticed."
        />

        {problemData?.symptoms && (
          <div>
            <p className="text-xs font-semibold text-slate-300 mb-2">Common Symptoms for {problemData.category}:</p>
            <div className="flex flex-wrap gap-2">
              {problemData.symptoms.map((symptom, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => onDescriptionChange((description ? description + ', ' : '') + symptom)}
                  className="px-2.5 py-1 rounded-lg bg-road-800 hover:bg-road-700 border border-slate-700 text-slate-300 text-xs transition-colors"
                >
                  + {symptom}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-800">
        <Button variant="secondary" onClick={onBack} leftIcon={<ArrowLeft className="w-4 h-4" />}>
          Back
        </Button>
        <Button
          variant="primary"
          size="lg"
          disabled={!description.trim()}
          onClick={onNext}
          rightIcon={<ArrowRight className="w-4 h-4" />}
        >
          Continue: Confirm Location
        </Button>
      </div>
    </div>
  );
}
`);

// 4. Step4Location.jsx
write('src/features/assistance/Step4Location.jsx', `
import React, { useState } from 'react';
import { LocationPickerMap } from '../../components/map/LocationPickerMap';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { Locate, MapPin, ArrowRight, ArrowLeft } from 'lucide-react';

export function Step4Location({ location, onLocationChange, onNext, onBack }) {
  const [landmark, setLandmark] = useState(location.address || '');

  const handleMapPin = (lat, lng) => {
    onLocationChange({
      ...location,
      latitude: lat,
      longitude: lng,
      address: \`GPS Pin (\${lat.toFixed(4)}, \${lng.toFixed(4)})\`
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-slate-100 mb-1">Step 4: Where is your vehicle stranded?</h2>
        <p className="text-xs text-slate-400">Roadmate connects you with specialists on city streets, expressways, and remote highways.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <LocationPickerMap
            location={location}
            onLocationSelect={handleMapPin}
            className="h-80 w-full rounded-2xl overflow-hidden shadow-xl"
          />
        </div>

        <div className="bg-road-900/80 p-5 rounded-2xl border border-slate-800 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-safety-400" />
              <span>Location Telemetry</span>
            </h4>

            <Input
              label="Highway Landmark / Street Address"
              placeholder="e.g. NH-16 Anandapuram Toll KM 42"
              value={landmark}
              onChange={(e) => {
                setLandmark(e.target.value);
                onLocationChange({ ...location, address: e.target.value });
              }}
              helperText="Add nearest milestone, toll plaza, bridge, or fuel station."
            />

            <div className="p-3 bg-road-950 rounded-xl border border-slate-800 space-y-1 font-mono text-[11px] text-slate-400">
              <div className="flex justify-between">
                <span>Latitude:</span>
                <span className="text-slate-200 font-semibold">{location.latitude?.toFixed(5)}</span>
              </div>
              <div className="flex justify-between">
                <span>Longitude:</span>
                <span className="text-slate-200 font-semibold">{location.longitude?.toFixed(5)}</span>
              </div>
              <div className="flex justify-between">
                <span>GPS Accuracy:</span>
                <span className="text-emerald-400 font-semibold">±{location.accuracy || 10} meters</span>
              </div>
            </div>
          </div>

          <div className="pt-2 text-xs text-slate-400 leading-relaxed">
            Specialists within a <b>35 km coverage radius</b> will receive your breakdown signal.
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-800">
        <Button variant="secondary" onClick={onBack} leftIcon={<ArrowLeft className="w-4 h-4" />}>
          Back
        </Button>
        <Button
          variant="primary"
          size="lg"
          onClick={onNext}
          rightIcon={<ArrowRight className="w-4 h-4" />}
        >
          Find Available Specialists
        </Button>
      </div>
    </div>
  );
}
`);

// 5. Step5Searching.jsx (Radar animated coverage expansion)
write('src/features/assistance/Step5Searching.jsx', `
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
          style={{ width: \`\${((phaseIndex + 1) / 3) * 100}%\` }}
        />
      </div>
    </div>
  );
}
`);

// 6. Step6ProviderFound.jsx
write('src/features/assistance/Step6ProviderFound.jsx', `
import React from 'react';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Avatar } from '../../components/common/Avatar';
import { Rating } from '../../components/common/Rating';
import { formatINR, formatDistance, formatETA } from '../../utils/formatters';
import { ShieldCheck, Navigation, Phone, Wrench, ArrowRight, CheckCircle2 } from 'lucide-react';

export function Step6ProviderFound({ provider, problemData, onRequestAssistance, isLoading }) {
  if (!provider) return null;

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold mb-2">
          <CheckCircle2 className="w-3.5 h-3.5" /> Specialist Ready to Dispatch
        </span>
        <h2 className="text-2xl font-extrabold text-slate-100">Roadside Specialist Matched</h2>
        <p className="text-xs text-slate-400">This certified technician has the exact tools & parts for your {problemData?.category || 'vehicle'} issue.</p>
      </div>

      <Card variant="amber" className="p-6 space-y-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
          <Avatar
            src={provider.avatar}
            name={provider.name}
            size="lg"
            isVerified={provider.is_verified}
          />
          <div className="flex-1 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
              <h3 className="text-lg font-extrabold text-slate-100">{provider.name}</h3>
              <Badge variant="verified" size="xs">
                <ShieldCheck className="w-3 h-3" /> {provider.provider_type_display || 'ITI Certified Specialist'}
              </Badge>
            </div>
            <p className="text-xs text-slate-300 mb-2">{provider.service_vehicle || 'Mobile Workshop Van'}</p>
            <div className="flex items-center justify-center sm:justify-start gap-4 text-xs">
              <Rating value={provider.rating} readonly size="sm" showCount count={provider.reviews_count} />
              <span className="text-slate-500">•</span>
              <span className="text-slate-300 font-semibold">{provider.completed_jobs}+ jobs completed</span>
            </div>
          </div>
        </div>

        {/* Telemetry & Callout Matrix */}
        <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-road-950 border border-slate-800 text-center">
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-0.5">Estimated ETA</span>
            <span className="text-sm sm:text-base font-extrabold text-safety-400">{formatETA(provider.eta_mins)}</span>
          </div>
          <div className="border-x border-slate-800">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-0.5">Distance</span>
            <span className="text-sm sm:text-base font-extrabold text-slate-200">{formatDistance(provider.distance_km)}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-0.5">Call-Out Fee</span>
            <span className="text-sm sm:text-base font-extrabold text-emerald-400">{formatINR(provider.callout_fee || 450)}</span>
          </div>
        </div>

        {/* Skills Tag Cloud */}
        {provider.skills && (
          <div>
            <span className="text-[11px] text-slate-400 font-semibold block mb-2">Equipped Capabilities:</span>
            <div className="flex flex-wrap gap-1.5">
              {provider.skills.map((skill, i) => (
                <span key={i} className="px-2.5 py-1 rounded-md bg-road-900 border border-slate-800 text-[11px] text-slate-300">
                  ✓ {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        <Button
          variant="safety"
          size="lg"
          className="w-full text-base py-4"
          isLoading={isLoading}
          onClick={onRequestAssistance}
          rightIcon={<ArrowRight className="w-5 h-5" />}
        >
          Confirm & Dispatch Specialist ({formatINR(provider.callout_fee || 450)})
        </Button>
      </Card>
    </div>
  );
}
`);
