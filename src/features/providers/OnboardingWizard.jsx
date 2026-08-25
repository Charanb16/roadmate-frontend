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
                className={`p-4 rounded-xl border text-left transition-all ${
                  formData.provider_type === 'ITI_GRADUATE'
                    ? 'bg-road-800 border-safety-500 shadow-glow-amber ring-1 ring-safety-500'
                    : 'bg-road-900 border-slate-800 hover:border-slate-700'
                }`}
              >
                <span className="text-xs font-mono font-bold text-safety-400 block mb-1">CERTIFIED TRADE</span>
                <h4 className="text-sm font-bold text-slate-100 mb-1">ITI Graduate Technician</h4>
                <p className="text-xs text-slate-400">Motor Mechanic, Diesel Mechanic, Auto Electrical or Equivalent Trade Diploma.</p>
              </button>

              <button
                type="button"
                onClick={() => setFormData({ ...formData, provider_type: 'FIELD_TESTED' })}
                className={`p-4 rounded-xl border text-left transition-all ${
                  formData.provider_type === 'FIELD_TESTED'
                    ? 'bg-road-800 border-cyan-500 shadow-glow-cyan ring-1 ring-cyan-500'
                    : 'bg-road-900 border-slate-800 hover:border-slate-700'
                }`}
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
                    className={`p-3 rounded-xl border text-left text-xs font-semibold flex items-center justify-between transition-all ${
                      isChecked
                        ? 'bg-safety-500/10 text-safety-300 border-safety-500/40'
                        : 'bg-road-900 text-slate-400 border-slate-800 hover:border-slate-700'
                    }`}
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
