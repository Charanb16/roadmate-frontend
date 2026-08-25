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
