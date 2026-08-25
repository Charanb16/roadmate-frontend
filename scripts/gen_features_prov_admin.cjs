const fs = require('fs');
const path = require('path');

function write(relPath, content) {
  const fullPath = path.join(__dirname, '..', relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
  console.log('Wrote: ' + relPath);
}

// 1. AvailabilityToggle.jsx
write('src/features/providers/AvailabilityToggle.jsx', `
import React, { useState } from 'react';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { Radio, Power, CheckCircle2, PauseCircle, Slash } from 'lucide-react';

export function AvailabilityToggle({ status = 'AVAILABLE', onStatusChange, isLoading = false }) {
  const statuses = [
    { key: 'AVAILABLE', label: 'Online / Ready for Dispatch', icon: <CheckCircle2 className="w-4 h-4 text-emerald-400" />, desc: 'Receiving breakdown jobs within 35 km' },
    { key: 'BUSY', label: 'On Active Job / Busy', icon: <PauseCircle className="w-4 h-4 text-amber-400" />, desc: 'Currently attending a breakdown on highway' },
    { key: 'OFFLINE', label: 'Offline / Shift Ended', icon: <Slash className="w-4 h-4 text-slate-400" />, desc: 'No new dispatch requests will be sent' }
  ];

  return (
    <Card variant="default" className="p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Radio className="w-4 h-4 text-safety-400 animate-pulse" />
          <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">Dispatch Availability Status</h3>
        </div>
        <span className={\`text-xs font-mono font-bold px-2.5 py-1 rounded-full border \${
          status === 'AVAILABLE' ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30' :
          status === 'BUSY' ? 'bg-amber-500/10 text-amber-300 border-amber-500/30' :
          'bg-slate-800 text-slate-400 border-slate-700'
        }\`}>
          {status}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {statuses.map((s) => {
          const isSelected = status === s.key;
          return (
            <button
              key={s.key}
              type="button"
              disabled={isLoading}
              onClick={() => onStatusChange(s.key)}
              className={\`p-3.5 rounded-xl border text-left transition-all \${
                isSelected
                  ? 'bg-road-800 border-safety-500 shadow-glow-amber ring-1 ring-safety-500'
                  : 'bg-road-950/60 border-slate-800 hover:border-slate-700 text-slate-400'
              }\`}
            >
              <div className="flex items-center gap-2 mb-1">
                {s.icon}
                <span className={\`text-xs font-bold \${isSelected ? 'text-slate-100' : 'text-slate-300'}\`}>{s.label}</span>
              </div>
              <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">{s.desc}</p>
            </button>
          );
        })}
      </div>
    </Card>
  );
}
`);

// 2. IncomingJobAlert.jsx
write('src/features/providers/IncomingJobAlert.jsx', `
import React from 'react';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { formatINR, formatDistance, formatRegNumber } from '../../utils/formatters';
import { Wrench, MapPin, Navigation, Car, Check, X, Clock } from 'lucide-react';

export function IncomingJobAlert({ request, onAccept, onDecline, isLoading }) {
  if (!request) return null;

  return (
    <Card variant="amber" className="p-5 space-y-4 animate-in slide-in-from-top-4 duration-300">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-safety-400 animate-ping" />
          <h4 className="text-sm font-extrabold text-slate-100 uppercase tracking-wider">
            Incoming Highway Dispatch Request
          </h4>
        </div>
        <span className="text-xs font-mono font-bold text-slate-300 bg-road-950 px-2 py-0.5 rounded border border-slate-800">
          {request.request_number}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-xl bg-road-950 border border-slate-800 text-center">
        <div>
          <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Estimated Earnings</span>
          <span className="text-base font-extrabold text-emerald-400">{formatINR(request.amount || 450)}</span>
        </div>
        <div className="border-x border-slate-800">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Distance</span>
          <span className="text-base font-extrabold text-slate-200">{formatDistance(4.2)}</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Travel Time</span>
          <span className="text-base font-extrabold text-safety-400">14 mins</span>
        </div>
      </div>

      <div className="space-y-2 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-slate-400">Customer:</span>
          <span className="font-bold text-slate-200">{request.user_name || 'Charan Reddy'}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-400">Vehicle:</span>
          <span className="font-semibold text-slate-200">
            {request.vehicle_details?.make} {request.vehicle_details?.model} ({formatRegNumber(request.vehicle_details?.registration_number)})
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-400">Problem:</span>
          <span className="font-bold text-safety-400">{request.service_name || request.category}</span>
        </div>
        <div className="flex items-start gap-1.5 text-slate-400 pt-1">
          <MapPin className="w-3.5 h-3.5 text-safety-400 shrink-0 mt-0.5" />
          <span className="truncate">{request.address}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-2">
        <Button
          variant="secondary"
          size="md"
          onClick={() => onDecline(request.id)}
          leftIcon={<X className="w-4 h-4" />}
        >
          Decline
        </Button>
        <Button
          variant="safety"
          size="md"
          isLoading={isLoading}
          onClick={() => onAccept(request.id)}
          leftIcon={<Check className="w-4 h-4" />}
        >
          Accept & Dispatch
        </Button>
      </div>
    </Card>
  );
}
`);

// 3. ActiveJobController.jsx (Step progression for provider)
write('src/features/providers/ActiveJobController.jsx', `
import React, { useState } from 'react';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { LiveTrackingMap } from '../../components/map/LiveTrackingMap';
import { formatINR, formatRegNumber } from '../../utils/formatters';
import {
  Navigation,
  CheckCircle2,
  Phone,
  MessageSquare,
  Wrench,
  MapPin,
  Car,
  DollarSign,
  AlertOctagon
} from 'lucide-react';

export function ActiveJobController({
  job,
  onUpdateStatus,
  onCompleteJob,
  isLoading
}) {
  const [completeModalOpen, setCompleteModalOpen] = useState(false);
  const [finalAmount, setFinalAmount] = useState(job?.amount || 450);

  if (!job) return null;

  const getNextAction = () => {
    switch (job.status) {
      case 'ACCEPTED':
        return {
          label: 'Start Travelling to Location',
          nextStatus: 'TRAVELLING',
          variant: 'primary',
          icon: <Navigation className="w-4 h-4" />
        };
      case 'TRAVELLING':
        return {
          label: 'Mark as Arrived on Site',
          nextStatus: 'ARRIVED',
          variant: 'safety',
          icon: <CheckCircle2 className="w-4 h-4" />
        };
      case 'ARRIVED':
        return {
          label: 'Start Service / Diagnostics',
          nextStatus: 'IN_SERVICE',
          variant: 'safety',
          icon: <Wrench className="w-4 h-4" />
        };
      case 'IN_SERVICE':
        return {
          label: 'Complete Service & Bill',
          isComplete: true,
          variant: 'safety',
          icon: <DollarSign className="w-4 h-4" />
        };
      default:
        return null;
    }
  };

  const action = getNextAction();

  return (
    <div className="space-y-6">
      {/* Active Job Header HUD */}
      <Card variant="amber" className="p-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div>
            <span className="text-xs font-mono font-bold text-safety-400 bg-road-950 px-2 py-0.5 rounded border border-slate-800 mr-2">
              {job.request_number}
            </span>
            <span className="text-xs uppercase font-bold text-slate-300">Active Job In Progress</span>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
            Current Status: {job.status}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-xs">
          <div>
            <span className="text-slate-400 block mb-0.5">Customer & Phone:</span>
            <span className="text-sm font-bold text-slate-100">{job.user_name}</span>
            <p className="text-slate-400">{job.user_phone || '+91 98480 22338'}</p>
          </div>
          <div>
            <span className="text-slate-400 block mb-0.5">Vehicle:</span>
            <span className="text-sm font-bold text-slate-100">
              {job.vehicle_details?.make} {job.vehicle_details?.model}
            </span>
            <p className="font-mono text-safety-400">{formatRegNumber(job.vehicle_details?.registration_number)}</p>
          </div>
          <div>
            <span className="text-slate-400 block mb-0.5">Callout Fee:</span>
            <span className="text-sm font-bold text-emerald-400">{formatINR(job.amount)}</span>
          </div>
        </div>
      </Card>

      {/* Map & Turn-by-Turn GPS HUD */}
      <LiveTrackingMap
        commuterLocation={{ lat: job.latitude, lng: job.longitude }}
        specialistLocation={{ lat: 17.7215, lng: 83.2985 }}
        status={job.status}
        etaMinutes={12}
        distanceKm={3.8}
        providerName="You (Specialist)"
        className="h-80 w-full rounded-2xl overflow-hidden shadow-2xl"
      />

      {/* Provider Action Progression Controls */}
      <Card variant="glass" className="p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => alert(\`Dialing customer \${job.user_name} at \${job.user_phone || '+91 98480 22338'}\`)}
            leftIcon={<Phone className="w-4 h-4" />}
          >
            Call Customer
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => alert('Sending SMS: "Specialist is approaching your vehicle location."')}
            leftIcon={<MessageSquare className="w-4 h-4" />}
          >
            SMS
          </Button>
        </div>

        {action && (
          <Button
            variant={action.variant}
            size="lg"
            className="w-full sm:w-auto font-bold px-6"
            isLoading={isLoading}
            onClick={() => {
              if (action.isComplete) {
                onCompleteJob(job.id, finalAmount);
              } else {
                onUpdateStatus(action.nextStatus);
              }
            }}
            leftIcon={action.icon}
          >
            {action.label}
          </Button>
        )}
      </Card>
    </div>
  );
}
`);

// 4. OnboardingWizard.jsx (6 steps for ITI and Specialists)
write('src/features/providers/OnboardingWizard.jsx', `
import React, { useState } from 'react';
import { Card } from '../../components/common/Card';
import { Input } from '../../components/common/Input';
import { Select } from '../../components/common/Select';
import { Button } from '../../components/common/Button';
import { Alert } from '../../components/common/Alert';
import {
  User,
  ShieldCheck,
  Wrench,
  FileCheck,
  MapPin,
  CheckCircle2,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';

const SKILLS_LIST = [
  'Battery Jumpstart & Health Test',
  'OBD-II Scanner Diagnostics',
  'Puncture & Tubeless Tyre Plug',
  'Emergency Fuel Delivery & Bleeding',
  'Engine Overheating & Coolant Top-up',
  'EV 12V Auxiliary Diagnostics',
  'Hydraulic Flatbed Towing',
  'Alternator & Starter Repair'
];

export function OnboardingWizard({ onSubmit, isLoading }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    full_name: 'Rajesh Kumar',
    phone: '+91 98765 43210',
    provider_type: 'ITI_GRADUATE', // ITI_GRADUATE or FIELD_TESTED
    qualification_details: 'Government ITI Visakhapatnam - Mechanic Motor Vehicle (MMV) Trade Certificate',
    experience_years: 7,
    skills: ['Battery Jumpstart & Health Test', 'OBD-II Scanner Diagnostics', 'Puncture & Tubeless Tyre Plug'],
    service_vehicle: 'Mahindra Bolero Mobile Workshop (AP 31 TV 4410)',
    coverage_radius_km: 35,
    city: 'Visakhapatnam - NH16 Corridor',
    documents_uploaded: true
  });

  const toggleSkill = (s) => {
    if (formData.skills.includes(s)) {
      setFormData({ ...formData, skills: formData.skills.filter(k => k !== s) });
    } else {
      setFormData({ ...formData, skills: [...formData.skills, s] });
    }
  };

  const handleNext = () => {
    if (currentStep < 6) setCurrentStep(currentStep + 1);
    else onSubmit(formData);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {/* Step Indicator */}
      <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase tracking-wider pb-3 border-b border-slate-800">
        <span>Specialist Onboarding</span>
        <span className="text-safety-400">Step {currentStep} of 6</span>
      </div>

      <Card variant="default" className="p-6 space-y-6">
        {/* Step 1: Personal Info */}
        {currentStep === 1 && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-100">Step 1: Personal & Contact Information</h3>
            <Input
              label="Full Name"
              required
              value={formData.full_name}
              onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
            />
            <Input
              label="Mobile Number (Active SIM for Emergency Callouts)"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
            <Input
              label="Base City / District"
              required
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            />
          </div>
        )}

        {/* Step 2: Provider Type */}
        {currentStep === 2 && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-100">Step 2: Professional Qualification Type</h3>
            <p className="text-xs text-slate-400">Roadmate certifies both certified technical graduates and seasoned field veterans.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, provider_type: 'ITI_GRADUATE' })}
                className={\`p-4 rounded-xl border text-left transition-all \${
                  formData.provider_type === 'ITI_GRADUATE'
                    ? 'bg-road-800 border-safety-500 shadow-glow-amber ring-1 ring-safety-500'
                    : 'bg-road-900 border-slate-800 hover:border-slate-700'
                }\`}
              >
                <span className="text-xs font-mono font-bold text-safety-400 block mb-1">CERTIFIED TRADE</span>
                <h4 className="text-sm font-bold text-slate-100 mb-1">ITI Graduate Technician</h4>
                <p className="text-xs text-slate-400">Motor Mechanic, Diesel Mechanic, Auto Electrical or Equivalent Trade Diploma.</p>
              </button>

              <button
                type="button"
                onClick={() => setFormData({ ...formData, provider_type: 'FIELD_TESTED' })}
                className={\`p-4 rounded-xl border text-left transition-all \${
                  formData.provider_type === 'FIELD_TESTED'
                    ? 'bg-road-800 border-cyan-500 shadow-glow-cyan ring-1 ring-cyan-500'
                    : 'bg-road-900 border-slate-800 hover:border-slate-700'
                }\`}
              >
                <span className="text-xs font-mono font-bold text-cyan-400 block mb-1">PRACTICAL EXPERT</span>
                <h4 className="text-sm font-bold text-slate-100 mb-1">Field-Tested Specialist</h4>
                <p className="text-xs text-slate-400">3+ years verified highway recovery, garage work, or flatbed towing experience.</p>
              </button>
            </div>

            <Input
              label="Qualification / Workshop Details"
              value={formData.qualification_details}
              onChange={(e) => setFormData({ ...formData, qualification_details: e.target.value })}
            />
          </div>
        )}

        {/* Step 3: Skills */}
        {currentStep === 3 && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-100">Step 3: Diagnostic & Roadside Skills</h3>
            <p className="text-xs text-slate-400">Select all capabilities you are equipped to service on the highway.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {SKILLS_LIST.map((skill) => {
                const isChecked = formData.skills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    className={\`p-3 rounded-xl border text-left text-xs font-semibold flex items-center justify-between transition-all \${
                      isChecked
                        ? 'bg-safety-500/10 text-safety-300 border-safety-500/40'
                        : 'bg-road-900 text-slate-400 border-slate-800 hover:border-slate-700'
                    }\`}
                  >
                    <span>{skill}</span>
                    {isChecked && <CheckCircle2 className="w-4 h-4 text-safety-400" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 4: Experience & Service Vehicle */}
        {currentStep === 4 && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-100">Step 4: Experience & Mobile Vehicle</h3>
            <Input
              label="Years of Practical Experience"
              type="number"
              min="1"
              max="40"
              value={formData.experience_years}
              onChange={(e) => setFormData({ ...formData, experience_years: parseInt(e.target.value) || 1 })}
            />
            <Input
              label="Service Unit / Van Details"
              placeholder="e.g. Mahindra Bolero Mobile Workshop (AP 31 TV 4410)"
              value={formData.service_vehicle}
              onChange={(e) => setFormData({ ...formData, service_vehicle: e.target.value })}
            />
          </div>
        )}

        {/* Step 5: Document Upload Simulation */}
        {currentStep === 5 && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-100">Step 5: Identity & Trade Verification</h3>
            <p className="text-xs text-slate-400">Upload your government ID, ITI Trade Certificate, and Driving Licence for platform approval.</p>

            <div className="border-2 border-dashed border-slate-700 rounded-2xl p-6 text-center bg-road-950/40 space-y-2">
              <FileCheck className="w-10 h-10 text-emerald-400 mx-auto" />
              <h4 className="text-sm font-bold text-slate-200">Documents Attached (Simulated)</h4>
              <p className="text-xs text-slate-400">ITI_Motor_Mechanic_Certificate.pdf, Driving_Licence_Commercial.jpg</p>
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                Ready for Admin Review
              </span>
            </div>
          </div>
        )}

        {/* Step 6: Coverage & Final Review */}
        {currentStep === 6 && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-100">Step 6: Service Coverage Radius</h3>
            <Input
              label="Highway & City Service Radius (in Kilometers)"
              type="number"
              min="5"
              max="100"
              value={formData.coverage_radius_km}
              onChange={(e) => setFormData({ ...formData, coverage_radius_km: parseInt(e.target.value) || 35 })}
              helperText="Recommended: 35 km for rapid 15-minute average arrival."
            />

            <Alert variant="success" title="Verification Protocol">
              Once submitted, our fleet operations team will review your credentials within 2 hours. You can start receiving breakdown requests once approved.
            </Alert>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          <Button
            variant="secondary"
            disabled={currentStep === 1}
            onClick={() => setCurrentStep(currentStep - 1)}
            leftIcon={<ArrowLeft className="w-4 h-4" />}
          >
            Previous
          </Button>

          <Button
            variant="primary"
            size="lg"
            isLoading={isLoading}
            onClick={handleNext}
            rightIcon={currentStep === 6 ? <CheckCircle2 className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          >
            {currentStep === 6 ? 'Submit Application' : 'Next Step'}
          </Button>
        </div>
      </Card>
    </div>
  );
}
`);

// 5. KPIOverview.jsx (Admin)
write('src/features/admin/KPIOverview.jsx', `
import React from 'react';
import { Card } from '../../components/common/Card';
import { formatINR } from '../../utils/formatters';
import { Activity, ShieldCheck, Clock, CheckCircle2, DollarSign, AlertTriangle } from 'lucide-react';

export function KPIOverview({ analytics }) {
  if (!analytics) return null;

  const kpis = [
    { label: 'Active Requests', value: analytics.active_requests_count || 8, icon: <Activity className="w-5 h-5 text-safety-400" />, color: 'amber', sub: 'Across Highway Corridors' },
    { label: 'Available Fleet', value: analytics.available_providers_count || 24, icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />, color: 'emerald', sub: 'Ready for Instant Dispatch' },
    { label: 'Pending Verifications', value: analytics.pending_verifications_count || 5, icon: <Clock className="w-5 h-5 text-cyan-400" />, color: 'cyan', sub: 'ITI Specialist Reviews' },
    { label: 'Completed Jobs', value: analytics.completed_services_count || 1420, icon: <CheckCircle2 className="w-5 h-5 text-blue-400" />, color: 'blue', sub: '99.2% Success Rate' },
    { label: 'Platform Revenue', value: formatINR(analytics.platform_revenue || 684200), icon: <DollarSign className="w-5 h-5 text-emerald-400" />, color: 'emerald', sub: 'Direct Settlement Pool' },
    { label: 'Avg Response Time', value: \`\${analytics.avg_response_time_mins || 14.8} min\`, icon: <Clock className="w-5 h-5 text-safety-400" />, color: 'amber', sub: 'From Call to Arrival' }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
      {kpis.map((kpi, i) => (
        <Card key={i} variant="default" className="p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{kpi.label}</span>
            <div className="p-1.5 rounded-lg bg-road-800">{kpi.icon}</div>
          </div>
          <div className="text-xl font-extrabold text-slate-100">{kpi.value}</div>
          <p className="text-[10px] text-slate-400 truncate">{kpi.sub}</p>
        </Card>
      ))}
    </div>
  );
}
`);
